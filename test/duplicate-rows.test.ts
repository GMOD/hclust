// Rows a distance of exactly zero apart are folded into one cluster before the
// merge loop starts (PHASE_DEDUPE in src/wasm/distance.c). These pin what that
// pass must leave behind: the tree the merge loop alone used to give.
import { describe, expect, it } from 'vitest'

import { clusterData } from '../src/cluster.ts'

import type { ClusterNode } from '../src/types.ts'

function depth(node: ClusterNode): number {
  return node.children ? 1 + Math.max(...node.children.map(depth)) : 0
}

function leaves(node: ClusterNode): string[] {
  return node.children ? node.children.flatMap(leaves) : [node.name]
}

function heights(node: ClusterNode): number[] {
  return node.children
    ? [node.height, ...node.children.flatMap(heights)].sort((a, b) => a - b)
    : []
}

// The deepest node holding every leaf of `names` and nothing else.
function cladeOf(node: ClusterNode, names: string[]): ClusterNode | undefined {
  const want = [...names].sort().join(',')
  const here = [...leaves(node)].sort().join(',')
  if (here === want) {
    return node
  }
  return node.children
    ?.map(c => cladeOf(c, names))
    .find(found => found !== undefined)
}

// A clade draws as one block of rows, so its members sit together in `order`,
// wherever the balanced-subtree-left rule puts the block.
function contiguous(order: number[], members: number[]) {
  const at = members.map(m => order.indexOf(m)).sort((a, b) => a - b)
  return at.every((position, i) => i === 0 || position === at[i - 1]! + 1)
}

function identicalRows(count: number, value: number[]) {
  return Array.from({ length: count }, () => [...value])
}

describe('rows a distance of zero apart', () => {
  it('draws identical rows as one clade, every merge inside it at height 0', async () => {
    const { tree, order } = await clusterData({
      data: [...identicalRows(5, [0, 0]), [8, 0], [9, 0]],
      sampleLabels: ['a', 'b', 'c', 'd', 'e', 'far1', 'far2'],
    })
    const clade = cladeOf(tree, ['a', 'b', 'c', 'd', 'e'])
    expect(clade).toBeDefined()
    expect(heights(clade!)).toEqual([0, 0, 0, 0])
    expect(contiguous(order, [0, 1, 2, 3, 4])).toBe(true)
  })

  it('pairs them up rather than chaining one growing cluster', async () => {
    const { tree } = await clusterData({ data: identicalRows(8, [1, 2, 3]) })
    // Eight tied singletons merge smallest-pair-first, so the clade is a
    // balanced binary tree: depth 3, not a caterpillar's 7.
    expect(depth(tree)).toBe(3)
    expect(heights(tree)).toEqual([0, 0, 0, 0, 0, 0, 0])
  })

  it('leaves the group a mean distance from the rest, not one member away', async () => {
    // The group's rows are equal, so each is 9 from the far row and the mean
    // is 9 exactly; a representative row rather than a mean would give the
    // same number here, and the matrix case below is where they part.
    const { tree } = await clusterData({
      data: [...identicalRows(3, [0]), [9]],
    })
    expect(tree.height).toBeCloseTo(9, 6)
  })

  it('a supplied matrix averages the group, as the merge loop does one member at a time', async () => {
    // Rows 0, 1 and 2 are mutually zero, and 1 unit, 4 and 7 from row 3: a
    // matrix, so the triangle inequality is the producer's business. UPGMA's
    // distance to the group is the mean over its members, (1+4+7)/3 = 4,
    // whichever order they joined in.
    const { tree } = await clusterData({
      distances: new Float32Array([
        0, 0, 0, 1, 0, 0, 0, 4, 0, 0, 0, 7, 1, 4, 7, 0,
      ]),
    })
    expect(tree.height).toBeCloseTo(4, 6)
    expect(heights(tree)).toEqual([0, 0, 4])
  })

  // A supplied matrix need not obey the triangle inequality, so zero need not
  // be transitive in it, and only a matching of its zero pairs can merge at
  // height 0 — folding one of them would destroy the rest. Each of these
  // three must come back as the tree the merge loop alone gives, which is
  // what the numbers below are: they were read off 6.0.2.
  it('leaves a group whole where the rows zero from one are not zero from each other', async () => {
    const { tree, order } = await clusterData({
      distances: new Float32Array([
        0, 0, 0, 5, 0, 0, 5, 5, 0, 5, 0, 5, 5, 5, 5, 0,
      ]),
    })
    expect(heights(tree)).toEqual([0, 2.5, 5])
    expect(order).toEqual([3, 2, 0, 1])
  })

  it('leaves a clique whole where a row outside it is zero from a member', async () => {
    // Rows 0, 2 and 3 are mutually zero, and row 1 is zero from 3 alone, at 6
    // and 7 from the other two. Collecting only the rows zero from 0 finds
    // that clique and misses row 1, whose own zero pair the fold would then
    // merge at 3.25 — so the whole component stands down. Two pairs at height
    // 0 is the answer, not one triple.
    const { tree, order } = await clusterData({
      distances: new Float32Array([
        0, 6, 0, 0, 6, 0, 7, 0, 0, 7, 0, 0, 0, 0, 0, 0,
      ]),
    })
    expect(heights(tree)).toEqual([0, 0, 3.25])
    expect(order).toEqual([0, 2, 1, 3])
  })

  it('reads a matrix holding one foldable group and one that is not', async () => {
    // Rows 0 and 1 are a clique 8 from everything else; rows 2, 3 and 4 are
    // zero from 2 and 5 apart. One component folds and the other is left
    // whole, in the same pass.
    const { tree, order } = await clusterData({
      distances: new Float32Array([
        0, 0, 8, 8, 8, 0, 0, 8, 8, 8, 8, 8, 0, 0, 0, 8, 8, 0, 0, 5, 8, 8, 0, 5,
        0,
      ]),
    })
    expect(heights(tree)).toEqual([0, 0, 2.5, 8])
    expect(order).toEqual([0, 1, 4, 2, 3])
  })

  it('folds nothing where a supplied matrix holds a negative distance', async () => {
    // Zero is not the smallest distance in it, so a zero pair is no longer
    // first to merge and the phase stands down whole. The -1 pair merges
    // first, at 0, where the monotonicity clamp puts it.
    const { tree, order } = await clusterData({
      distances: new Float32Array([
        0, 0, 2, 3, 0, 0, 2, 3, 2, 2, 0, -1, 3, 3, -1, 0,
      ]),
    })
    expect(heights(tree)).toEqual([0, 0, 2.5])
    expect(order).toEqual([0, 1, 2, 3])
  })

  it('clusters rows that are all identical', async () => {
    const { tree, order } = await clusterData({ data: identicalRows(6, [4]) })
    expect(heights(tree)).toEqual([0, 0, 0, 0, 0])
    expect([...order].sort((a, b) => a - b)).toEqual([0, 1, 2, 3, 4, 5])
  })

  it('reads a group of two, where the fold is one merge', async () => {
    const { tree, order } = await clusterData({ data: [[1], [1], [5]] })
    expect(heights(tree)).toEqual([0, 4])
    expect(contiguous(order, [0, 1])).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual([0, 1, 2])
  })

  it('gives a matrix input the tree its rows give, duplicates included', async () => {
    const data = [
      ...identicalRows(4, [0, 0]),
      ...identicalRows(3, [3, 0]),
      [10, 0],
    ]
    const n = data.length
    const distances = new Float32Array(n * n)
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        distances[i * n + j] = Math.abs(data[i]![0]! - data[j]![0]!)
      }
    }
    const fromRows = await clusterData({ data })
    const fromMatrix = await clusterData({ distances })
    expect(fromMatrix.tree).toEqual(fromRows.tree)
    expect(fromMatrix.order).toEqual(fromRows.order)
  })
})
