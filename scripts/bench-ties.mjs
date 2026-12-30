// Clusters narrow phased windows, where most haplotypes are duplicates of
// another, and reports how many distinct rows each window holds beside the
// time. This is the table in docs/optimizations.md step 8: the zero-distance
// fold is worth most where the distinct count is lowest, and nothing at all
// where every row differs.
//
// Usage: pnpm bench:ties [vcf.gz]
import { execFileSync } from 'node:child_process'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { defaultVcf, loadMatrixFor, tiedCases } from './real-matrices.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const vcf =
  process.argv.find((a, i) => i >= 2 && !a.startsWith('--')) ?? defaultVcf

const caseArg = process.argv.find(a => a.startsWith('--case='))
if (caseArg) {
  const index = Number(caseArg.slice('--case='.length))
  const spec = tiedCases[index]
  const data = loadMatrixFor(spec, vcf)
  const distinct = new Set(data.map(row => row.join(','))).size
  const { clusterData } = await import(join(root, 'src/index.ts'))
  const start = performance.now()
  await clusterData({ data, onProgress: () => {} })
  const ms = performance.now() - start
  console.log(
    `| ${spec.label} | ${data.length} × ${data[0].length} | ${distinct} | ${(ms / 1000).toFixed(2)} s |`,
  )
} else {
  console.log('| Case | N × V | distinct rows | seconds |')
  console.log('| --- | --- | ---: | ---: |')
  tiedCases.forEach((_, i) => {
    execFileSync(
      process.execPath,
      [fileURLToPath(import.meta.url), vcf, `--case=${i}`],
      { stdio: 'inherit', maxBuffer: 1 << 30 },
    )
  })
}
