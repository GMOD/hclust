## [6.1.0](https://github.com/GMOD/hclust/compare/v6.0.2...v6.1.0) (2026-12-30)

### Chores

- Take @gmod/newick 1.1.0 -> 1.2.0 and check our own packages in preversion ([f6d6326](https://github.com/GMOD/hclust/commit/f6d63269eb72d38aef44abcc01e2d8b374a8f388))

### Performance Improvements

- Clustering 5008 haplotypes over a 2 kb window took 94 s, because a group of identical rows rescanned on every merge inside it ([cd547bb](https://github.com/GMOD/hclust/commit/cd547bb3ab28bc190b48af5821a21d0e9c0f5a04))

## [6.0.2](https://github.com/GMOD/hclust/compare/v6.0.1...v6.0.2) (2026-12-26)

### Bug Fixes

- FromNewick threw "Maximum call stack size exceeded" on a tree of more than about 125,000 nodes; it now finds the deepest leaf in a loop ([3e2fef8](https://github.com/GMOD/hclust/commit/3e2fef87bf36c1d3eb131f25c40d10a66e12a5b6))

### Documentation

- Npm trust needs --allow-publish and npm 11.15 ([d19e0f3](https://github.com/GMOD/hclust/commit/d19e0f3d3cb4d052415c7706e65029763e1dd6b4))

## [6.0.1](https://github.com/GMOD/hclust/compare/v6.0.0...v6.0.1) (2026-12-06)

### Chores

- Fail when the committed wasm bundle is stale; pin emscripten in one file ([4d3a8ad](https://github.com/GMOD/hclust/commit/4d3a8ad8c3aef109ad0f78ecc63f15fbd0eb2096))
- Drop the vitest benchmark ([7d5b2ae](https://github.com/GMOD/hclust/commit/7d5b2ae433d0ab30666a056fc23c474a0a3d1aa0))
- Drop persisted checkout credentials and the publish job's cache ([144e022](https://github.com/GMOD/hclust/commit/144e022da18b9d21bcf3cabe410d29ef01a85e45))
- Emmalloc and a 16MB initial heap shrink the wasm bundle ([be8550f](https://github.com/GMOD/hclust/commit/be8550fc53a9338af12412ac8cf5dc6ce76a5b12))

### Documentation

- Trim README and list docs/ near the bottom ([1775824](https://github.com/GMOD/hclust/commit/1775824999c475e027ea7f7f49ee77fc00a4c2ea))
- Quote real-genotype speedups instead of 20-column sine data ([97e3a7d](https://github.com/GMOD/hclust/commit/97e3a7d3d62c2aeab8a139edf9bc8af19cd37438))
- Fix Title Case headings, clefts, and figures of speech in prose ([92e79ca](https://github.com/GMOD/hclust/commit/92e79ca7a563132ab6fcadaecd4bf7ec34dbcb04))
- Say the round trip preserves heights rather than claiming exactness ([75521bc](https://github.com/GMOD/hclust/commit/75521bc64b277fbce38df72defd887a43fb6b4c1))
- Trusted publishing adds provenance without a --provenance flag ([e88d8ee](https://github.com/GMOD/hclust/commit/e88d8eec17722685691d0b3efc357d541e88cf16))

### Other Changes

- Run greenelab and the C generations on real genotypes ([3e5a6bc](https://github.com/GMOD/hclust/commit/3e5a6bc02d46b93d052ece92f7527ef99aa523d2))
- Rewrite AI-writing tropes in docs ([c3abf2a](https://github.com/GMOD/hclust/commit/c3abf2a8a52389f970c0c00eba4800a1bf374bdf))
- Restore claims changed by the tropes rewrite ([b6a110d](https://github.com/GMOD/hclust/commit/b6a110d749abf8d3be874aaf6e95b8308344b354))
- Fold short verdict sentences into their neighbours ([15baead](https://github.com/GMOD/hclust/commit/15baead6d6cb82292ab13ab903b3d3f6c73ece60))
- Fix doc errors found in the tropes audit ([8118f26](https://github.com/GMOD/hclust/commit/8118f2697bcb98db021f6c3e0072ecf87202e43d))
- Restore wording the tropes rewrite changed without a trope ([4e6ecee](https://github.com/GMOD/hclust/commit/4e6eceed2042f6ab89e8b6cd6446beade9bbc86c))
- State the section's finding in vague headings ([9b9d81e](https://github.com/GMOD/hclust/commit/9b9d81ee9174472d95a9581086092898e6c1c95a))
- Bump deps, drop unused dev deps and stale ignores ([900af25](https://github.com/GMOD/hclust/commit/900af2594166969b01f28199141f7ebfa3566ec1))

## [6.0.0](https://github.com/GMOD/hclust/compare/v5.3.0...v6.0.0) (2026-09-15)

### Features

- **BREAKING** Cancel with an AbortSignal, in 50ms slices that free on abort ([2e8a90e](https://github.com/GMOD/hclust/commit/2e8a90e55d02f838fc229d6a62c8d0c392fa96f0))

## [5.3.0](https://github.com/GMOD/hclust/compare/v5.2.0...v5.3.0) (2026-09-07)

### Bug Fixes

- Refuse what the 2GB heap cannot hold up front, and fill it row by row ([78e0da5](https://github.com/GMOD/hclust/commit/78e0da584ab7344209f5f0fd66e4c9b6300f2b76))

## [5.2.0](https://github.com/GMOD/hclust/compare/v5.1.0...v5.2.0) (2026-09-07)

### Documentation

- The merge loop tiers up on the first call, and why ([8696cb1](https://github.com/GMOD/hclust/commit/8696cb1e9dd8ce9c33e760384e0f1ffe6f249021))

### Features

- ClusterData takes a precomputed distance matrix ([1dc718f](https://github.com/GMOD/hclust/commit/1dc718f6c4d9be9c79fd0a18f5cec8538a144ff8))

### Performance Improvements

- The merge loop tiers up on the first call ([b522efa](https://github.com/GMOD/hclust/commit/b522efa5e0dc831fdb2be24e7edbf038dc165978))

## [5.1.0](https://github.com/GMOD/hclust/compare/v5.0.0...v5.1.0) (2026-08-24)

### Documentation

- Add speedup factors to the optimization history, and tighten it ([5db183e](https://github.com/GMOD/hclust/commit/5db183e1218d447a91410224b753fa70706999a5))

### Other Changes

- Make both optimization-history tables regenerable ([673f6c4](https://github.com/GMOD/hclust/commit/673f6c40aab737a54de674019d8ffe17e973f37e))
- Cluster real genotypes at JBrowse's widths, first call included ([7287229](https://github.com/GMOD/hclust/commit/72872293b51d321bcf9fc5ff3b6a674780272b0f))
- Let bench:real dump its matrices so another distance build can be timed on them ([42987db](https://github.com/GMOD/hclust/commit/42987db7a60a5a8c4de2c863888a2871c1db0d1a))

### Performance Improvements

- Do the distance build in a per-row function so V8 tiers it up ([b5138b8](https://github.com/GMOD/hclust/commit/b5138b89fce3469a9cae2dde4596fa9cb460958d))
- F32x4 differences and squares, f64x2 accumulation every 16 elements ([a18f9f6](https://github.com/GMOD/hclust/commit/a18f9f608ecd9620b6637375f6e023ff63c34895))

## [5.0.0](https://github.com/GMOD/hclust/compare/v4.1.1...v5.0.0) (2026-08-17)

### Features

- **BREAKING** Write merge heights as `:` branch lengths ([f0cbcf6](https://github.com/GMOD/hclust/commit/f0cbcf69c778bbbe92f0516974a4a80c0da71f86))

## [4.1.1](https://github.com/GMOD/hclust/compare/v4.1.0...v4.1.1) (2026-08-16)

### Documentation

- Put the prose in the active voice ([49eafa1](https://github.com/GMOD/hclust/commit/49eafa17cfd20b8c0d37d11fd677697160023fae))
- Correct the release command in CONTRIBUTING, and its voice ([a875ebb](https://github.com/GMOD/hclust/commit/a875ebb1494c3c16418f23121c2c54753a2c0a25))

### Refactoring

- Parse newick via @gmod/newick, and stop recursing ([b3f77e1](https://github.com/GMOD/hclust/commit/b3f77e1be1a0499540c23462c96ee5da6330b630))

## [4.1.0](https://github.com/GMOD/hclust/compare/v4.0.4...v4.1.0) (2026-08-15)

### Bug Fixes

- Import siblings by their real .ts extension so the source can be type-stripped ([0030541](https://github.com/GMOD/hclust/commit/003054173f0f9ddfc0f2708947b52f9ac0989492))

### Chores

- Render only the commit subject, and link the commit ([d3b4dc9](https://github.com/GMOD/hclust/commit/d3b4dc94fe3c292bdac1d800c8d90b656cf10d6c))
- Create a GitHub release for each published tag ([6f26c3a](https://github.com/GMOD/hclust/commit/6f26c3a2f51bc824c07df60993c53468bebca50d))
- Bring tsconfig in line with the other gmod repos ([2b61814](https://github.com/GMOD/hclust/commit/2b61814557a4ad50e39f8b39e522e4a231e27dde))
- Keep agent worktrees out of the toolchain's way ([c74503b](https://github.com/GMOD/hclust/commit/c74503b525f490807e76053b2c81b9e484a4ac6f))

### Documentation

- Document the full result shape and the remaining exports ([2afd8b2](https://github.com/GMOD/hclust/commit/2afd8b24942d936cc8173ae24794dd197bb4381f))
- Refresh DEVELOPMENT.md, drop the yarn lockfile ([650e59c](https://github.com/GMOD/hclust/commit/650e59c6bfe1d418963c2438d3cddfdfbb67c7d7))
- Record how the clustering got from 71s to 0.16s ([5f715bb](https://github.com/GMOD/hclust/commit/5f715bbbc28cd17fd6bea5a59edf26f2c1d8d719))
- Add the progress-callback cost to the optimization history ([19a48c2](https://github.com/GMOD/hclust/commit/19a48c2ab0d8b1c43953e5b4291606b0964403b0))

### Performance Improvements

- Build clustersGivenK on first access ([d51749e](https://github.com/GMOD/hclust/commit/d51749e34db555d5e518e5a2af901f02e1a3a5b5))
- Cache each cluster's nearest neighbour instead of rescanning all pairs ([e6ed69e](https://github.com/GMOD/hclust/commit/e6ed69e97da9ab7bf15556bc240d1bce684fa8cf))
- Stop reading the clock once per distance pair ([ac57be9](https://github.com/GMOD/hclust/commit/ac57be9a7f02b1998c855c5dd3ab781046493cb0))

### Tests

- Assert the packed artifact clusters through both entry points ([c594380](https://github.com/GMOD/hclust/commit/c594380163990ec4153fe45b7c2a3fd9dfcbf815))
- Benchmark the callback path, and correct the SIMD note ([570bf35](https://github.com/GMOD/hclust/commit/570bf35d6d7e146df0c836f1894a9b0a9f9b5e05))

## [4.0.4](https://github.com/GMOD/hclust/compare/v4.0.3...v4.0.4) (2026-08-10)

### Bug Fixes

- Track the wasm bundle where its siblings do, not a copy of it

### Chores

- Type-check the tests and enforce prettier, as @gmod/bam does
- Let npm publish stop auto-correcting repository.url
- Exempt our own packages from the release quarantine
- Bump pnpm/action-setup to v6.0.10 and setup-emsdk to v16
- Align the workflow with the shape every other gmod repo uses
- Emscripten 5.0.0 -> 6.0.6, bundle rebuilt
- Gate preversion on format:check, as CI does
- Gate preversion on typecheck too, as CI does
- Converge package.json on the shape its siblings use

## [4.0.3](https://github.com/GMOD/hclust/compare/v4.0.2...v4.0.3) (2026-08-04)

### Bug Fixes

- Format the generated changelog, so a release can reach publish

## [4.0.2](https://github.com/GMOD/hclust/compare/v4.0.1...v4.0.2) (2026-08-04)

### Bug Fixes

- Quote node names in toNewick, and read quoted labels in fromNewick

### Chores

- Add git-cliff for changelog generation

### Documentation

- Mark breaking changes in the generated changelog

### Other Changes

- Backfill changelog

## [4.0.1](https://github.com/GMOD/hclust/compare/v4.0.0...v4.0.1) (2026-07-25)

### Chores

- Set pnpm minimumReleaseAge to 3 days
- Sha-pin actions, take pnpm version from packageManager, node 24
- Pin pnpm, declare sideEffects, drop yarn from scripts

## [4.0.0](https://github.com/GMOD/hclust/compare/v3.0.14...v4.0.0) (2026-07-17)

### Chores

- Ban TS parameter properties for type-strippable output

### Features

- Report progress as structured counts instead of a preformatted string

## [3.0.14](https://github.com/GMOD/hclust/compare/v3.0.13...v3.0.14) (2026-05-19)

### Chores

- Rename merged workflow back to publish.yml for npm OIDC trust

## [3.0.13](https://github.com/GMOD/hclust/compare/v3.0.12...v3.0.13) (2026-05-19)

### Chores

- Merge publish into ci workflow, gate on test job success

## [3.0.12](https://github.com/GMOD/hclust/compare/v3.0.11...v3.0.12) (2026-05-08)

### Features

- Accept ArrayLike<number> for cluster data rows

### Other Changes

- Format

## [3.0.11](https://github.com/GMOD/hclust/compare/v3.0.10...v3.0.11) (2026-04-28)

### Other Changes

- Improve numerical stability of UPGMA distance computations

- Accumulate Euclidean squared sum in double across four partials to avoid
  catastrophic cancellation on long vectors
- Compute Lance-Williams weights and multiply-add in double so n-1 chained
  merges don't accumulate float32 rounding error in the distance matrix
- Clamp merge heights to be non-decreasing along root-ward paths, removing rare
  negative branch lengths from float drift on near-tied data
- Reject non-finite input up front instead of silently producing a wrong tree

## [3.0.10](https://github.com/GMOD/hclust/compare/v3.0.9...v3.0.10) (2026-04-28)

### Other Changes

- Replace v3.0.4 dev-dependency with snapshot fixtures ([e39b43c](https://github.com/GMOD/hclust/commit/e39b43c581e765fbe99b5484aa90d2e0295271be))

## [3.0.9](https://github.com/GMOD/hclust/compare/v3.0.8...v3.0.9) (2026-04-28)

### Other Changes

- Fix find-min tie-breaking that produced caterpillar trees on sparse data ([d002291](https://github.com/GMOD/hclust/commit/d002291405394bb11fe2c6f447b39bc6c4d663a0))

## [3.0.8](https://github.com/GMOD/hclust/compare/v3.0.7...v3.0.8) (2026-04-28)

### Other Changes

- Switch the native progress-check clock from `clock()` (CPU time, which under
  Emscripten doesn't advance the way wall-clock time does) to
  `emscripten_get_now()` (wall-clock milliseconds), so the 100ms
  progress-callback interval in `hierarchicalCluster`'s distance-matrix and
  merge loops actually fires on a real-time cadence

## [3.0.7](https://github.com/GMOD/hclust/compare/v3.0.6...v3.0.7) (2026-04-28)

### Other Changes

- Add LICENSE file
- Restore v3.0.4 dendrogram shape; remove linked-list order tracking ([c77072f](https://github.com/GMOD/hclust/commit/c77072f1af39b243f3bd0c91cbe42eb3a7d857ef))

## [3.0.6](https://github.com/GMOD/hclust/compare/v3.0.5...v3.0.6) (2026-04-27)

### Other Changes

- Correctness, simplicity, and test coverage improvements

- Fix clustersGivenK to have N elements (was N+1 with a trailing empty array)
- Avoid intermediate array allocations in clustersGivenK building; mutate
  membership arrays in place
- Remove {} as ClusterNode typecasts in fromNewick via newNode() helper,
  eliminating the fillDefaults post-pass entirely
- Simplify treeToJSON to return ClusterNode directly
- Add explicit case ';' in fromNewick switch
- Add integration tests: K=3 partition, order permutation, progress callbacks,
  equal-distance determinism, clusterObject label propagation
- Fix README Algorithm section (was describing old O(n³) pure-JS version;
  current C code uses Lance-Williams recurrence, same as R hclust)
- Add UPGMA and Lance-Williams citations to distance.c and README

## [3.0.5](https://github.com/GMOD/hclust/compare/v3.0.4...v3.0.5) (2026-04-27)

### Other Changes

- Performance optimizations for hierarchical clustering

- Lance-Williams UPGMA update replaces per-pair member enumeration, making
  distance maintenance O(n) per merge instead of O(cluster_size²)
- Active-index list (swap-with-last removal) replaces flag array so the
  find-minimum loop iterates only live clusters, ~3x fewer comparisons
- Distance matrix computed over upper triangle only and mirrored, halving
  initial pairwise computation
- Linked list tracks leaf order in O(1) per merge, replacing index array copies
- clock() check moved outside inner distance-matrix loop (was called n² times)
- rebuildTree rewritten with stable slot IDs, O(n) with no array splices
- clustersGivenK rebuilt using active Set + membership map for stable slot IDs
- Remove unused dummy Float32Array distances allocation and field from
  ClusterResult
- Add integration tests covering known inputs end-to-end through real WASM
- Replace eslint-plugin-import with eslint-plugin-import-x (modern fork, better
  performance, fewer dependencies) and update lint config
- Update README.md, bump devDependencies, apply formatting

## [3.0.4](https://github.com/GMOD/hclust/compare/v3.0.3...v3.0.4) (2026-03-29)

### Other Changes

- Add clusterObject() API for label-keyed input

- Add clusterObject() that accepts Record<string, number[]> — labels double as
  the object keys instead of a parallel sampleLabels array — and re-exports it
  plus the new ClusterObjectOptions type from the package entry point
- Update README with algorithm description and cancellation docs
- Update tests for new behavior, add clusterObject and roundtrip tests

## [3.0.3](https://github.com/GMOD/hclust/compare/v3.0.2...v3.0.3) (2026-03-29)

### Other Changes

- Halve distance-matrix computation, fix getModule() promise caching, fix
  fromNewick height parsing

- Compute the distance matrix over the upper triangle only and mirror it,
  halving pairwise distance calculations; fix totalDistanceCalcs to
  numSamples \* (numSamples - 1) so progress reporting matches the actual (now
  off-diagonal-only) work
- Cache getModule()'s WASM-init promise instead of its resolved value, and clear
  the cache on rejection — a failed first call no longer wedges every later
  clusterData() call into rethrowing the same rejected promise
- Fix fromNewick parsing a numeric token immediately after ')' as the node's
  height instead of its name
- Add numSamples < 2 guard in hierarchicalClusterWasm to prevent WASM memory
  corruption on degenerate input
- Simplify flatData initialization with Float32Array.set
- Remove the C-side clock()-interval cancellation checks from
  hierarchicalCluster's loops (cancellation is handled by the JS-side
  checkCancellation callback since v2.0.1) and the now-dead
  Cluster.leftChild/rightChild struct fields
- Add -msimd128 to the Emscripten build flags for WASM SIMD vectorization
- Update README algorithm section to describe the current Lance-Williams/ UPGMA
  C implementation (was still describing the original pure-JS version)

## [3.0.2](https://github.com/GMOD/hclust/compare/v3.0.1...v3.0.2) (2026-03-29)

No code changes — republish after a failed publish attempt.

## [3.0.1](https://github.com/GMOD/hclust/compare/v3.0.0...v3.0.1) (2026-03-29)

### Other Changes

- Install Emscripten (mymindstorm/setup-emsdk) in the publish workflow so
  `pnpm build` can compile the WASM module before `npm publish`; source
  `$EMSDK/emsdk_env.sh` (falling back to `~/emsdk`) instead of hardcoding the
  emsdk path in scripts/build_wasm.sh

## [3.0.0](https://github.com/GMOD/hclust/compare/v2.0.1...v3.0.0) (2026-03-29)

### Other Changes

- Make checkCancellation return void (throws on cancel) (#1)

`checkCancellation` changes from `() => boolean` to `() => void`; instead of
returning true to cancel, the callback is expected to throw. The WASM
progress-callback shim no longer inspects a return value to decide whether to
abort the C loop.

- Add a GitHub Actions publish workflow (npm trusted publishing/provenance)
- Add CONTRIBUTING.md
- Simplify CI: drop the Node version matrix

## [2.0.1](https://github.com/GMOD/hclust/compare/v1.0.7...v2.0.1) (2026-03-19)

_(v2.0.0 was tagged from a commit later rewritten out of this branch's history,
so it has no separate entry here — its changes are the same ones listed below.)_

### Other Changes

- Add a `checkCancellation` callback option to `clusterData`/`ClusterOptions`,
  falling back to the legacy `stopToken`-based synchronous-XHR check when no
  callback is given
- Remove the legacy `stopToken`/XHR cancellation path entirely —
  `checkCancellation` is now the only way to cancel a running cluster; drop the
  now-unused `stopToken.ts` module and its web-worker XHR polling

## [1.0.7](https://github.com/GMOD/hclust/compare/v1.0.6...v1.0.7) (2025-11-22)

### Other Changes

- Strip the `import.meta.url` script-name reference from the compiled Emscripten
  output (`sed` to `""` post-build) so the inlined-WASM bundle doesn't depend on
  `import.meta` at runtime

## [1.0.6](https://github.com/GMOD/hclust/compare/v1.0.5...v1.0.6) (2025-11-21)

### Other Changes

- Rename the cancellation error message from "Clustering cancelled" to "aborted"

## [1.0.5](https://github.com/GMOD/hclust/compare/v1.0.4...v1.0.5) (2025-11-21)

### Other Changes

- Export `fromNewick` from the package entry point (was internal-only)

## [1.0.4](https://github.com/GMOD/hclust/compare/v1.0.3...v1.0.4) (2025-11-21)

### Other Changes

- Add `fromNewick()` to parse a Newick-format string back into a `ClusterNode`
  tree, filling in default name/height for nodes that omit them — the read-side
  counterpart to the existing `toNewick()`

## [1.0.3](https://github.com/GMOD/hclust/compare/v1.0.2...v1.0.3) (2025-11-21)

### Other Changes

- Remove source maps from the tsconfig build output

## [1.0.2](https://github.com/GMOD/hclust/compare/v1.0.1...v1.0.2) (2025-11-21)

### Other Changes

- Add `allowJs` to tsconfig.json so the compiled WASM wrapper `.js` is picked up
  by tsc (type-checked and emitted to `dist`/`esm`) instead of being invisible
  to the build

## [1.0.1](https://github.com/GMOD/hclust/compare/v1.0.0...v1.0.1) (2025-11-21)

### Other Changes

- Remove the redundant `coverage` npm script (`vitest run --coverage`)

## [1.0.0](https://github.com/GMOD/hclust/compare/...v1.0.0) (2025-11-21)

### Other Changes

- Extract the clustering package from the `jbrowse-components` monorepo
  (`packages/clustering`) into the standalone `GMOD/hclust` repo: `clusterData`,
  Newick/tree utilities, the Emscripten-compiled UPGMA C core, and
  `stopToken`-based cancellation
- Point `repository`/drop the monorepo `bugs` URL at `GMOD/hclust`, replace the
  tsconfig's `extends` of the monorepo config with a self-contained one, add a
  flat ESLint config (typescript-eslint strict + import plugin), and drop the
  jbrowse-components-specific `example.js`
- Switch the test runner from the monorepo's Jest to vitest; add unit tests for
  `cluster.ts`, `stopToken.ts`, `tree-utils.ts`, and `wasm-wrapper.ts`
- Add a CI GitHub Actions workflow; move test files from `src/` to `test/`
- Add `preversion`/`postversion` npm lifecycle scripts (lint + test + build,
  then `git push --follow-tags`); simplify the CI workflow and tsconfig
