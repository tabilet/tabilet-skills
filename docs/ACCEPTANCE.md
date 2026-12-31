# v2.38.0 acceptance and publication

The companion pins canonical `tabilet/skills` v2.38.0 at commit
`455cd4e4e57117ed39a268171887175263bd7cae` with verified payload hashes,
moving on from v2.31.0. Muse distribution moved to the canonical
repository; this companion is DSH-only. The dashboard remains read-only.

| Gate | Result |
|---|---|
| Local verification | `npm run verify` passed with Node 24.14.1: typecheck, build, 84 unit/packed tests, 12 native Web/headless tests and 12 mixed-launcher tests in disposable profiles. Web tests used cached Chromium 1243 via `TABILET_CHROMIUM` because Playwright 1.56.1 cannot download its Chromium 1194 build on this Ubuntu 26.04 host. |
| Packed artifact | `tabilet-skills-2.38.0.tgz`, 662,498 bytes, SHA-256 `3641a7c456ce5bf3a04394680648a512871ac54c7af9adf72647aca0b660a9fb`. Two packs matched byte for byte. |
| Publication | [v2.38.0 release](https://github.com/tabilet/tabilet-skills/releases/tag/v2.38.0). Anonymous archive and checksum downloads match the tested files. |
| Hosted verification | Release-commit [main](https://github.com/tabilet/tabilet-skills/actions/runs/52885745744) (in_progress/) and [tag](https://github.com/tabilet/tabilet-skills/actions/runs/52885774522) (in_progress/) runs are recorded at their current state. |
| Catalog | [PR #28448](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/28448) updates the archive URL. Local entry validation passed with `node scripts/generate-readme.mjs --check`; hosted checks and maintainer acceptance are pending. |
| Runtime boundary | Locked DSH rc.2 components and isolated rc.1 launcher. No paid model-quality claim. |

# v2.31.0 acceptance and publication

The companion pins canonical `tabilet/skills` v2.31.0 at commit
`a58071cc27cab115aacec56faf24c6c2a838e94d` with verified payload hashes.
Muse distribution moved to the canonical repository; this companion is
DSH-only. The dashboard remains read-only.

| Gate | Result |
|---|---|
| Local verification | `npm run verify` passed with Node 24.14.1, including typecheck, build, unit/packed tests, 12 native Web/headless tests and 12 mixed-launcher tests in disposable profiles. |
| Packed artifact | `tabilet-skills-2.31.0.tgz`, 682,051 bytes, SHA-256 `e0dfe93527001f7e1474f7eea7d5327aa7b541d8fb43d5e7d7c927c77651e7da`. Two packs matched byte for byte. |
| Publication | [v2.31.0 release](https://github.com/tabilet/tabilet-skills/releases/tag/v2.31.0). Anonymous archive and checksum downloads match the tested files. |
| Hosted verification | Release-commit [main](https://github.com/tabilet/tabilet-skills/actions/runs/50785297706) and [tag](https://github.com/tabilet/tabilet-skills/actions/runs/50785297994) runs are in progress. |
| Catalog | [PR #25240](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/25240) updates the archive URL. Local entry validation passed with `node scripts/generate-readme.mjs`; hosted checks and maintainer acceptance are pending. |
| Runtime boundary | Locked DSH rc.2 components and isolated rc.1 launcher. No paid model-quality claim. |

# v2.29.0 acceptance and publication

The companion pins canonical `tabilet/skills` v2.29.0 at commit
`ad792d0ff170e4b6d2db9e5aacb02e5473894927` with verified payload hashes.

| Gate | Result |
|---|---|
| Local verification | `npm run verify` passed with Node 24.14.1 and local Chrome, including packed-loader tests and 12 native plus 12 mixed-launcher Web/headless tests in disposable profiles. |
| Packed artifact | `tabilet-skills-2.29.0.tgz`, 664,214 bytes, SHA-256 `d3dd478387a305e4aed92e364308c53103476f1993a277886162d36b1415e03f`. |
| Publication | [v2.29.0 release](https://github.com/tabilet/tabilet-skills/releases/tag/v2.29.0). Anonymous archive and checksum downloads match the tested files. |
| Hosted verification | Release commit main and tag runs are in progress. |
| Catalog | [PR #21690](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/21690) updates the archive URL. Local entry validation passed; hosted checks and maintainer acceptance are pending. |
| Runtime boundary | Locked DSH rc.2 components and isolated rc.1 launcher. No paid model-quality claim. |

# v2.24.0 acceptance and publication

The companion pins canonical `tabilet/skills` v2.24.0 at immutable commit
`4f0895382040410e0f52d526d3d658001843b06e` and verifies every payload hash. The
dashboard's TypeScript reader gains the canonical owner review dispositions and
catches up with the canonical task-table rules (declared `State` column, review
tables, notes columns), which six pinned parity fixtures exposed. The dashboard
stays read-only. Personal DSH installations and project records were not changed.

| Gate | Result |
|---|---|
| Local verification | `npm run verify` passed: typecheck, build, 84 unit/packed-loader tests, 12 native Web/headless tests and 12 mixed rc.1 launcher/rc.2 component tests. Tests used disposable profiles and a local fixture provider. |
| Packed artifact | `tabilet-skills-2.24.0.tgz`, 508,324 bytes, SHA-256 `c3b9871d1d45997b6238ec57696bf8383341781b2ff48a0c9aeb1fbf20df8b64`. Two further packs matched the tested archive byte for byte. It contains all seven skills, including the Propose cleanup reference. |
| Publication | [v2.24.0 release](https://github.com/tabilet/tabilet-skills/releases/tag/v2.24.0), tag commit `778cfea92ca426c9b688bb9a4379f470a3355fd9`. Anonymous downloads of the archive and checksum match the tested files. |
| Hosted verification | The release commit passed on [main](https://github.com/tabilet/tabilet-skills/actions/runs/46619886893) and on the [tag](https://github.com/tabilet/tabilet-skills/actions/runs/46620545133). |
| Catalog | [PR #20356](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/20356) changes only the archive URL. Local entry and submission checks and the hosted PR check passed; maintainer acceptance remains pending. |
| Runtime boundary | Linux, Node 24.14.1 and the locked DSH rc.2 graph plus isolated rc.1 launcher; no paid model-quality claim. |

# v2.16.2 acceptance and publication

The companion pins the canonical `tabilet/skills` v2.16.2 tag. The upstream
history compatibility changes apply to its separately installed runner and
SQLite toolkit; dashboard behavior and project records are unchanged.

| Gate | Result |
|---|---|
| Local verification | `npm run verify` passed: typecheck, build, 69 unit/packed-loader tests, 12 native Web/headless tests and 12 mixed rc.1 launcher/rc.2 component tests. Tests used disposable profiles and a local fixture provider. |
| Packed artifact | `tabilet-skills-2.16.2.tgz`, 414,571 bytes, SHA-256 `ca89e62a4677cad41dc9d9e26bb73e3310190eca3483d1320e748b739beefe13`. Two repeated packs matched the tested archive byte for byte. |
| Publication | [v2.16.2 release](https://github.com/tabilet/tabilet-skills/releases/tag/v2.16.2), tag commit `c7f5de0b3e8a7ec46b986b6ce74d54d51e45d919`. Anonymous downloads of the archive and checksum match the tested files. |
| Hosted verification | Release-commit main and tag checks are running. |
| Catalog | [PR #10799](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/10799) now targets v2.16.2. Local submission checks pass; hosted checks and maintainer acceptance remain pending. |

# v2.16.1 acceptance and publication

The companion pins canonical `tabilet/skills` v2.16.1 at immutable commit
`66b8c1e7fdfd4b99f5eda4bd3b30f3561fa8592d`. It supports extended root and child
IDs and retains read-only project access. Existing nonconforming frozen history
is not rewritten. Personal DSH installations and project records are not changed.

| Gate | Result |
|---|---|
| Canonical source | Published Git tag [v2.16.1](https://github.com/tabilet/skills/tree/v2.16.1); payload generated from the commit and hash-verified. |
| Local verification | `npm run verify` passed: typecheck, build, 69 unit/packed-loader tests, 12 native Web/headless tests and 12 mixed rc.1 launcher/rc.2 component tests. Tests used disposable profiles and a local fixture provider. |
| Packed artifact | `tabilet-skills-2.16.1.tgz`, 414,568 bytes, SHA-256 `dfa3368ab3c67e2debe398d344a183fe29526c0fd2e222fa806f66db38d67ade`. Two repeated packs matched the tested archive byte for byte; packed-loader tests covered all seven skills. |
| Publication | [v2.16.1 release](https://github.com/tabilet/tabilet-skills/releases/tag/v2.16.1), tag commit `38c123a0e615f5c8c29910c4c2a1ccc9ed1a70b7`. Anonymous downloads of the archive and checksum match the tested local files. |
| Hosted verification | Both release-commit [main](https://github.com/tabilet/tabilet-skills/actions/runs/41160155677) and [tag](https://github.com/tabilet/tabilet-skills/actions/runs/41160155633) checks passed. |
| Catalog | [PR #10799](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/10799) updates the archive URL; local entry and submission checks pass. Maintainer acceptance is pending. |
| Runtime boundary | Linux, Node 24.14.1 and the locked DSH rc.2 graph plus isolated rc.1 launcher; no paid model-quality claim. |

# v2.15.0 acceptance and publication

The companion pins canonical `tabilet/skills` v2.15.0 at immutable commit
`9659b63dc771d35147e9ae2e09f1122515c462c4` and verifies every payload hash.
The dashboard reads root/amendment/option records; workflow previews never execute
or approve work. The seven bundles include the updated goal identity and option
policies. Personal DSH installations and project records were not changed.

| Gate | Result |
|---|---|
| Canonical source | Published Git tag [v2.15.0](https://github.com/tabilet/skills/tree/v2.15.0). All 45 local repository checks pass. The upstream registry check exposed unpublished historical v2.13.2/v2.13.3 tags; their existing refs were pushed without moving any tag. A fresh clone reproduces the registry exactly and [hosted re-verification](https://github.com/tabilet/skills/actions/runs/40159867605) passes. |
| Local verification | `npm run verify` passed: TypeScript, build, 66 unit/packed-loader tests, 12 native Web/headless tests, and 12 isolated mixed rc.1 launcher/rc.2 component tests. Six child-retirement fixtures match the canonical Python parser; negative cases cover malformed IDs, missing/duplicate parents, shared child-number collisions and invalid rowless retirement. |
| Packed artifact | `tabilet-skills-2.15.0.tgz`, 392,595 bytes, SHA-256 `c592c9679d38ca961cd893537709dfae1f57718182cca561b1ac97a715006945`. Repeated packing produced identical bytes. Final packed-loader tests pass. All runtime/payload bytes match the browser-tested archive; only README installation guidance changed afterward. Two focused native child/Goal and headless checks also pass. The archive contains all seven complete skills, with no install hooks, bundled DSH runtime, credentials or bytecode. |
| Runtime boundary | Linux, Node 24.14.1 and the locked DSH 0.1.5-rc.2 graph, plus an isolated rc.1 launcher. This does not certify a full 0.2.x component graph, paid model quality or automatic workflow approval. Existing rc.2 activation and Zod peer compatibility remain. |
| Publication | [v2.15.0 GitHub release](https://github.com/tabilet/tabilet-skills/releases/tag/v2.15.0), tag commit `a738cc6ce5170fb865df5cea27f3b3f4367d2fc8`. Both public assets downloaded anonymously and match the tested local files byte-for-byte. |
| Hosted verification | Companion [main](https://github.com/tabilet/tabilet-skills/actions/runs/40167479399) and [tag](https://github.com/tabilet/tabilet-skills/actions/runs/40167479362) packed verification both pass. |
| Catalog | [PR #9296](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/9296) changes only Tabilet's source YAML and targets the verified public archive. Local entry/submission checks pass; hosted catalog checks and maintainer merge remain pending. The previous v2.13.0 PR #6423 has merged. |

# v2.13.0 acceptance and publication

The companion pins canonical `tabilet/skills` v2.13.0 at commit
`e314ebc7ac34d4d7f810ad2930708660c437a5a4` with verified file hashes in `upstream.lock.json`.
The package contains complete protocol registries, opt-in model-policy references
and the hardened approval-email helpers. The dashboard remains read-only.

| Gate | Result |
|---|---|
| Canonical release | [v2.13.0](https://github.com/tabilet/skills/releases/tag/v2.13.0). All 44 repository checks, strict MkDocs and DSH compatibility passed; hosted Docker, audit-platform, DSH, explorer and documentation checks passed. |
| Local typecheck, build, unit and packed-loader acceptance | `npm run verify` passed: TypeScript, build, 55 unit/packed-loader tests, 11 native Web/headless tests, and 11 isolated mixed rc.1 launcher/rc.2 component tests. Tests use disposable profiles and a local fixture provider, with no paid or live model calls. |
| Published archive | [v2.13.0](https://github.com/tabilet/tabilet-skills/releases/tag/v2.13.0), tag commit `29073c5726f253c9f5a6ad56f85a255d9251ba0a`. `tabilet-skills-2.13.0.tgz`, 358,782 bytes, SHA-256 `ea1537907d6cbac622d0383e656680cf04d0e48651d2864eac3ada802baa9f3b`. Packing twice produced identical bytes. All seven skills and their locked resources are included; no install scripts, DSH runtime, credentials or bytecode are bundled. |
| Release boundary | The locked test graph remains DSH 0.1.5-rc.2, plus the isolated rc.1 launcher. The 0.2.0-rc.2 activation fix is retained; this run does not certify a full 0.2.x graph or real-model workflow quality. No personal DSH installation was changed. |
| Public download | The archive and release-specific `SHA256SUMS` downloaded anonymously and match the tested local files byte for byte. |
| Hosted verification | Both [main](https://github.com/tabilet/tabilet-skills/actions/runs/38705476359) and [tag](https://github.com/tabilet/tabilet-skills/actions/runs/38705476280) packed-verification runs passed on the release commit. |
| Catalog | [PR #6423](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/6423) targets the v2.13.0 public archive and changes only Tabilet's source YAML. The entry validator and local submission check pass. Live availability still requires maintainer merge. |

# v2.11.0 acceptance and publication

The companion pins canonical `tabilet/skills` v2.11.0 at commit
`3d91f346067757e7cb201bb746a89c9225ca6638` with verified file hashes in `upstream.lock.json`.
The read-only SQLite sidebar, Stages view, and all seven canonical skill bundles are retained.
Plugin activation across DSH 0.1.5-rc.1 and 0.2.0-rc.2 launchers is preserved.

| Gate | Result |
|---|---|
| Local typecheck, build, unit, and packed DSH acceptance | `npm run verify` passed: TypeScript, build, 54 unit and packed-loader tests, 11 native Web/headless tests, and 11 isolated mixed rc.1 launcher/rc.2 component tests. Both Web runs installed the packed archive into disposable profiles and made no model requests. |
| Published archive | [v2.11.0](https://github.com/tabilet/tabilet-skills/releases/tag/v2.11.0). The `tabilet-skills-2.11.0.tgz` archive is 277,774 bytes, SHA-256 `d452bafd0bf90b7bf5c9f218e65def1eabe5795a6b1785532c3e98967b4c573d`; packing twice produced the identical hash, and the archive contains all seven canonical skills. |
| Catalog | [PR #6423](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/6423) is updated to the v2.11.0 archive and changes only Tabilet's source YAML. |

# v2.10.3 acceptance and publication

Companion-only fix for activation on the DSH 0.2.0-rc.2 launcher. The canonical
pin stays at v2.10.1 (commit `f410fed2013a8815eb8e6baef861060b1e2d8dad`).

| Gate | Result |
|---|---|
| Local typecheck, build, unit, and packed DSH acceptance | TypeScript, build, unit and packed-loader tests, 11 native Web/headless tests, and 11 isolated mixed rc.1 launcher/rc.2 component tests passed. |
| rc.2 launcher activation | The packed archive installed without a version exemption into a disposable profile on `@deepseek-ai/dsh@0.2.0-rc.2`; headless Chromium loaded the Web UI with no "Failed to load plugins". The Memory Bank panel was not exercised in that profile, and the repo suites still run on the pinned 0.1.5-rc.2 graph (a 0.2.x test graph remains open). |
| Published archive | [v2.10.3](https://github.com/tabilet/tabilet-skills/releases/tag/v2.10.3). `tabilet-skills-2.10.3.tgz` is 252,853 bytes, SHA-256 `d0202938d3633f11a54283ffa26d305769b8e085d3757fc864b4241254bb83ac`; packing twice produced the identical archive. |
| Catalog | [PR #6423](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/6423) is updated to the v2.10.3 archive and changes only Tabilet's source YAML. |

# v2.10.2 acceptance and publication

The companion reads the selected project's `tabilet/audit.sqlite3`, resolved
with the canonical path contract, and validates its project binding without
creating or changing storage. It pins canonical v2.10.1 (commit
`f410fed2013a8815eb8e6baef861060b1e2d8dad`), including the shared
`tests/fixtures/project-storage.json` fixture. The canonical repository stays at
v2.10.1; only the companion version changes.

| Gate | Result |
|---|---|
| Local typecheck, build, unit, and packed DSH acceptance | TypeScript, build, 53 unit and packed-loader tests, 11 native Web/headless tests, and 11 isolated mixed rc.1 launcher/rc.2 component tests passed. |
| Published archive | [v2.10.2](https://github.com/tabilet/tabilet-skills/releases/tag/v2.10.2). The `tabilet-skills-2.10.2.tgz` archive is 252,801 bytes, SHA-256 `9ee6dbb86ce9c0db81043018ec7a4a5b13950093a29119a9e85bad015fcf2c5f`; packing twice produced the identical hash, and the archive contains all seven canonical skills. |
| Catalog | [PR #6423](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/6423) points to the v2.10.2 archive and changes only Tabilet's source YAML. |

# v2.10.1 acceptance and publication

The companion pins canonical `tabilet/skills` v2.10.1 at commit
`f410fed2013a8815eb8e6baef861060b1e2d8dad` with verified file hashes in `upstream.lock.json`.
The read-only SQLite sidebar, Stages view, and all seven canonical skill bundles are retained.

Canonical v2.9.0 and v2.10.0 are not published as separate DSH releases. This
release carries both, and it is pinned to v2.10.1 rather than v2.10.0 because
v2.10.0 shipped `memory-bank-init` front matter that is not valid YAML. The
companion's own packed test caught it: DSH's strict loader dropped the skill and
loaded six of seven. v2.10.1 quotes that `argument-hint` and adds a front-matter
lint to the canonical repository check.

| Gate | Result |
|---|---|
| Local typecheck, build, unit, and packed DSH acceptance | `npm run verify` gates passed: TypeScript, build, 47 unit and packed-loader tests, 11 native Web tests, and 11 isolated mixed rc.1 launcher/rc.2 component Web tests. Both Web runs installed the packed archive into disposable profiles and made no model requests. |
| Published archive | [v2.10.1](https://github.com/tabilet/tabilet-skills/releases/tag/v2.10.1). The `tabilet-skills-2.10.1.tgz` archive is 251,601 bytes, SHA-256 `b7d91f35794c7131e2c3c59e79a12060cfa642a6b13b4d2d85ab11a692d259db`; packing twice produced the identical hash, and the archive contains all seven canonical skills. |
| Catalog | [PR #6423](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/6423) points to the v2.10.1 archive and changes only Tabilet's source YAML. |

# v2.8.0 acceptance and publication

The companion pins canonical `tabilet/skills` v2.8.0 at commit
`297179d3fa93d89cdb54f87a9f173ef0b43f813f` with verified file hashes in `upstream.lock.json`.
The read-only SQLite sidebar, Stages view, and all seven canonical skill bundles are retained.

| Gate | Result |
|---|---|
| Local typecheck, build, unit, and packed DSH acceptance | `npm run verify` passed: TypeScript, build, 47 unit and packed-loader tests, 11 native Web tests, and 11 isolated mixed rc.1 launcher/rc.2 component Web tests. Both Web runs installed the packed archive into disposable profiles and exercised the dashboard without model calls or project writes. |
| Published archive | [v2.8.0](https://github.com/tabilet/tabilet-skills/releases/tag/v2.8.0). The public `tabilet-skills-2.8.0.tgz` is 245,783 bytes, SHA-256 `def09d3f785fa8eb24d7f131b2344cddc7cee03cdc2bb1b1a7094e469f73e2da`; its public `SHA256SUMS` verifies, and the download matches the locally tested archive byte for byte. |
| Catalog | [PR #6423](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/6423) points to the public v2.8.0 archive and changes only Tabilet's source YAML. |

# v2.7.0 acceptance and publication

The companion pins canonical `tabilet/skills` v2.7.0 at commit
`91c73fdf89f7a0c520a4f21fec325f4f5b20cfb0` with verified file hashes in `upstream.lock.json`.
The read-only SQLite sidebar, Stages view, and all seven canonical skill bundles are retained.

| Gate | Result |
|---|---|
| Local typecheck, build, unit, and packed DSH acceptance | `npm run verify` passed: TypeScript, build, 46 unit and packed-loader tests, 11 native Web tests, and 11 isolated mixed rc.1 launcher/rc.2 component Web tests. Both Web runs installed the packed archive into disposable profiles and exercised the dashboard without model calls or project writes. |
| Published archive | [v2.7.0](https://github.com/tabilet/tabilet-skills/releases/tag/v2.7.0). The public `tabilet-skills-2.7.0.tgz` is 222,976 bytes, SHA-256 `120eb0b160aef0d50268d9d3a67ea442a80b69a7ad1921064c3f30eaddf472f9`; its public `SHA256SUMS` verifies, and the download matches the locally tested archive byte for byte. |
| Catalog | [PR #6423](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/6423) points to the public v2.7.0 archive and changes only Tabilet's source YAML. |

# v2.4.0 SQLite browser acceptance and publication

The optional SQLite tab now reads the selected project's external database
through the DSH host, using Node 24's read-only SQLite connection. It pages
audit runs, run events, indexed Markdown documents, and search hits. The
session's project root is resolved by the host, not accepted from the browser.
It labels the index snapshot's freshness and diagnostics, and links to the
separately installed local Explorer. The canonical seven-skill payload pins
`tabilet/skills` v2.4.0 at commit `6d75e9a038821e789dca9ed72eb5de54d860f3c6`
with 38 verified file hashes in `upstream.lock.json`.

| Gate | Result |
|---|---|
| Local typecheck, build, unit, and packed DSH acceptance | `npm run verify` passed: TypeScript, build, 46 unit and packed-loader tests, 11 native Web tests, and 11 isolated mixed rc.1 launcher/rc.2 component Web tests. Both Web runs installed the packed archive into disposable profiles and exercised the SQLite browser without model calls or project writes. |
| External database isolation | Disposable two-project fixture covers run, event, document, and search scoping; source database bytes and modification time remain unchanged. |
| Existing database compatibility | Read-only host calls against the existing apitools v4 database returned project-scoped overview, runs, and indexed documents. No database refresh or personal DSH installation was performed. |
| Published archive | [v2.4.0](https://github.com/tabilet/tabilet-skills/releases/tag/v2.4.0) tags commit `2e416971447f275bc040e42060b1aacb537029f5`. The public `tabilet-skills-2.4.0.tgz` is 212,581 bytes, SHA-256 `3773a3b7407b2a0dcc353e139b3d19b21ce6f181fd49a39f8a62674a8658d931`; its public `SHA256SUMS` verifies, and the download matches the locally tested and hosted CI archives byte for byte. |
| Hosted verification | All five [canonical v2.4.0 checks](https://github.com/tabilet/skills/actions) passed. Companion [main](https://github.com/tabilet/tabilet-skills/actions/runs/37193340919) and [tag](https://github.com/tabilet/tabilet-skills/actions/runs/37193341038) checks passed against `2e416971447f275bc040e42060b1aacb537029f5`. |
| Catalog | [PR #6423](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/6423) points to the public v2.4.0 archive and changes only Tabilet's source YAML. Its [catalog check](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/actions/runs/37193422305) and [submission gate](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/runs/111411073721) passed; the live listing remains v2.1.0 until maintainer merge. No personal DSH installation was changed. |

# v2.3.1 peer compatibility correction

The v2.1.0 and v2.3.0 companions declared `zod: ^4.6.4`, while the supported
DSH rc.2 dependency graph and the reported Web profile resolve Zod 4.6.2.
The v2.3.1 package widens only this peer range to `^4.6.2`; its canonical
skill pin remains `80114ea2829263516b25056dd8b4570959206f24` and its
dashboard and request behavior are unchanged. The source remote schemas
parsed valid and invalid samples against Zod 4.6.2 from the locked DSH graph.

| Gate | Result |
|---|---|
| Published archive | [v2.3.1](https://github.com/tabilet/tabilet-skills/releases/tag/v2.3.1) tags commit `139e1ef3f51d76770d41f28d70b904cb004b27e6`. Its public `tabilet-skills-2.3.1.tgz` is 208,422 bytes, SHA-256 `bc73a853b4bcc96238f83cfcf1ea9d261e4d39df435530ef266086fe10f026c6`; the release-specific public `SHA256SUMS`, local archive, and hosted CI artifact agree. Both public assets downloaded without credentials. |
| Verification | `npm ci` and `npm run verify` passed: TypeScript, build, all 44 unit and packed-loader tests, 11 native Web/headless tests on rc.2, and 11 isolated mixed rc.1/rc.2 tests. Both browser runs installed the packed archive into disposable profiles. The [main hosted run](https://github.com/tabilet/tabilet-skills/actions/runs/37047784939) and [v2.3.1 tag run](https://github.com/tabilet/tabilet-skills/actions/runs/37048200383) passed. |
| Catalog | At this release, [PR #6423](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/6423) pointed to the v2.3.1 public archive and changed only Tabilet's source YAML. Its [catalog check](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/actions/runs/37048272325) passed; the PR was later updated to v2.4.0. No personal DSH profile was changed. |

# v2.3.0 acceptance and publication record

The companion pins canonical `tabilet/skills` commit
`80114ea2829263516b25056dd8b4570959206f24` and verifies the hash of every
packaged skill resource. The plugin and package manifests both declare 2.3.0.
Its sidebar reads optional stage direction without turning it into executable
work, and Propose previews can target a stage ID or the stages overview.
Completed legacy retirement envelopes are accepted under the canonical
conditions; invalid or incomplete records remain visible as errors.

| Gate | Result |
|---|---|
| Canonical source | Combined `api` and `stage` release at [v2.3.0](https://github.com/tabilet/skills/releases/tag/v2.3.0), commit `80114ea2829263516b25056dd8b4570959206f24`: 38 repository checks and strict MkDocs passed locally. Earlier candidate acceptance also passed 13 DSH compatibility tests, 5 Docker acceptance tests, and 2 browser tests. The hosted [DSH compatibility](https://github.com/tabilet/skills/actions/runs/37025816182) and [Docker acceptance](https://github.com/tabilet/skills/actions/runs/37025816095) checks passed on the tag. |
| Companion unit and packed loader | `npm run verify` passed TypeScript checking and build plus all 44 unit, parser, reader, request, profile, and packed-loader tests. The packed tests checked the full upstream hash inventory and the actual DSH skill loader. |
| Native DSH Web and headless | `npm run verify` passed all 11 tests on the locked rc.2 graph and all 11 with the isolated rc.1 launcher and rc.2 components. The stage view, explicit stage-target request, unchanged project files during browsing, and user-controlled submission were exercised in disposable profiles. |
| Prebuilt archive | `tabilet-skills-2.3.0.tgz`, 208,371 bytes, SHA-256 `8be8149bbd4962a1489ce15dd407f3b3f780584bd6998070c95a0a6a29714085`. The matching line is in `SHA256SUMS`; no install script or DSH runtime is bundled. |
| Companion tag and release | [v2.3.0](https://github.com/tabilet/tabilet-skills/releases/tag/v2.3.0) points to `8366be96905191eff2832fe9f71d241f78b7a210`. Both hosted packed-verification runs passed: [tag](https://github.com/tabilet/tabilet-skills/actions/runs/37026816323) and [main](https://github.com/tabilet/tabilet-skills/actions/runs/37026816166). |
| Public archive | The 208,371-byte [archive](https://github.com/tabilet/tabilet-skills/releases/download/v2.3.0/tabilet-skills-2.3.0.tgz) and release-specific [SHA256SUMS](https://github.com/tabilet/tabilet-skills/releases/download/v2.3.0/SHA256SUMS) downloaded without credentials. The public archive matched the locally tested archive byte-for-byte, SHA-256 `8be8149bbd4962a1489ce15dd407f3b3f780584bd6998070c95a0a6a29714085`. |
| DSH catalog | [PR #6423](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/6423) initially updated only the source plugin YAML to v2.3.0. Its [check and submission gate](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/actions/runs/37026941413) passed; later revisions superseded the proposed archive. npm publication is optional. |

No paid model acceptance was run. The dashboard and request preparation never
authorize a plan or perform a model request; the native suite uses a local
fixed-response provider only when a test explicitly sends a request.

The canonical tag's hosted [repository check](https://github.com/tabilet/skills/actions/runs/37025815587)
failed because disposable test repositories relied on a global Git author
identity unavailable on GitHub Actions. A test-only follow-up on `main`
(`befb665bfd3450fccb9d9ab350f36a785760a997`) configured local fixture
identities. All 38 checks then passed with global Git configuration disabled,
and the hosted [main check](https://github.com/tabilet/skills/actions/runs/37026627117)
passed. The pinned skill payload and v2.3.0 release tag were not changed.

# v2.1.0 acceptance and publication record

The published companion pins canonical `tabilet/skills` v2.1.0 at
`f9820713b6e69928f71ec00dc634100010239e44`. It adds an optional SQLite view
to the Memory Bank sidebar. The view documents the database path, audit and
index commands, and canonical guide; it explicitly states that the dashboard
does not open or modify the external database. It distinguishes the standalone
CLI's default path from API-runner auditing, which remains off until explicitly
enabled. The catalog preview uses the v2.1.0 archive URL and a description of
this limited functionality.

## Candidate verification

| Gate | Result |
|---|---|
| Canonical payload hashes | Generated from the immutable v2.1.0 pin and verified by the build and packed-resource tests. |
| TypeScript, unit and packed DSH acceptance | `npm run verify` passed: TypeScript, build, 41 unit tests, 11 packed Web tests, and 11 mixed-runtime Web tests. The Web suite includes the packed headless profile. |
| Prebuilt archive | `tabilet-skills-2.1.0.tgz`, 202,248 bytes, SHA-256 `9eadcee4ddf89ea4a42f1236025f7a9f1bb6ce35b2f155e4b85802bd63939163`. It contains the prebuilt sidebar and exact pinned canonical skill resources, with no DSH runtime or install scripts. |
| Companion main and tag | Published at commit `fda7065330b412892e39ce890c7d76ac935141f2`; both hosted verification runs passed: [main](https://github.com/tabilet/tabilet-skills/actions/runs/36157038723) and [v2.1.0 tag](https://github.com/tabilet/tabilet-skills/actions/runs/36157059837). |
| Public release assets | [v2.1.0 release](https://github.com/tabilet/tabilet-skills/releases/tag/v2.1.0) serves the tested 202,248-byte archive and `SHA256SUMS`. The public archive was downloaded and matched byte-for-byte; SHA-256 is `9eadcee4ddf89ea4a42f1236025f7a9f1bb6ce35b2f155e4b85802bd63939163`. |
| DSH catalog update | [PR #5907](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/5907) merged on 2026-09-25. The catalog's source entry and public `plugins.json` now name the v2.1.0 archive. |

npm publication was optional for the GitHub-archive route and was not needed
for the catalog listing. No paid model acceptance was run.

# v2.0.0 acceptance and release preparation

The v2 companion release pins canonical commit
`35eaf54ae9db738f16036728ef4d2b0ecc519533` in `upstream.lock.json`.
The canonical plugin, companion package, and DSH manifest all declare `2.0.0`.
Canonical and companion `main` remained on the v1.5.0 line during development.
The companion `v2` branch includes the later v1.5.0 release-record commit;
both repositories advanced `main` to their tested v2 branches by fast-forward.

- Canonical: `python3 check.py` passed 33 checks, including migration and API
  runner tests. The separate DSH suite passed 13 tests after `npm ci`, and
  `mkdocs build --strict` passed. Migration acceptance covered ordinary,
  all-retired, archive-only, optional-goal, and customized projects; frozen
  hashes, task notes, clean-baseline gates, mixed layouts, symlinks, interruption,
  tamper rejection, resume, and repeat no-op behavior were checked. A copied
  v1.5.0 template produces the exact v2 stock `GOAL.md`; customized goal text
  remains byte-for-byte intact with an explicit manual-review notice. Customized
  relative links and goal input stay valid; unexplained partial v2 layouts stop.
- Companion: `npm run verify` passed TypeScript, build, and all 41 unit, parser,
  reader, request, profile, and packed-artifact tests. The packed artifact passed
  11 native Web/headless tests on the locked rc.2 graph and 11 with the isolated
  rc.1 launcher and rc.2 components. Tests covered v2 paths, old frozen source
  metadata, v1.5.0 read-only display with hidden workflow controls, new-project
  Init, Goal preview, source navigation, guarded drafts, and no project writes
  during browsing. No paid model acceptance was run.
- Release artifact: `tabilet-skills-2.0.0.tgz`, 196,755 bytes, SHA-256
  `c08e393d8bda8ba68393aa847183d35d814f15c4dc5daad2c45078c9a7d0c320`.
  The matching line is in `SHA256SUMS`. The archive contains prebuilt output,
  exact pinned canonical skill resources, and the explicit migration CLI; it
  bundles no DSH runtime or install script.

## Publication verification (2026-09-18)

| Gate | Result |
|---|---|
| Canonical tag and release | [v2.0.0](https://github.com/tabilet/skills/releases/tag/v2.0.0) points to `35eaf54ae9db738f16036728ef4d2b0ecc519533`; `main` and `v2` reached the same commit. The public source archive contains the seven-skill v2 manifest, Propose, migration CLI, and matching `tabilet/GOAL.md`. |
| Canonical hosted checks | Tag and `main` check and DSH compatibility runs passed. The `main` [check](https://github.com/tabilet/skills/actions/runs/35398348908), [DSH suite](https://github.com/tabilet/skills/actions/runs/35398348923), and [strict website deploy](https://github.com/tabilet/skills/actions/runs/35398348916) all passed. |
| Companion tag and release | [v2.0.0](https://github.com/tabilet/tabilet-skills/releases/tag/v2.0.0) points to `9279c90129a8c4a238e1db7b1dd8c2d97f63d3a1`; `main` and `v2` reached the same commit before this publication record. The [tag](https://github.com/tabilet/tabilet-skills/actions/runs/35397901889) and [main](https://github.com/tabilet/tabilet-skills/actions/runs/35398260998) packed CI runs passed, including native Web/headless acceptance on both runtime graphs. |
| Public companion download | The release archive downloaded without credentials and matched the locally tested tarball byte-for-byte: SHA-256 `c08e393d8bda8ba68393aa847183d35d814f15c4dc5daad2c45078c9a7d0c320`. The attached, release-specific `SHA256SUMS` contains that exact line and also downloaded without credentials. |
| Live website and README | The [home](https://tabilet.github.io/skills/), [Propose](https://tabilet.github.io/skills/propose/), [installation](https://tabilet.github.io/skills/installation/), and [migration](https://tabilet.github.io/skills/upgrade/) pages returned HTTP 200 with v2 content after deployment. The public `main` README includes the Propose section and v2 project paths. |
| DSH catalog update | [PR #5411](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/5411) merged with the v2.0.0 archive URL. The current [catalog entry](https://awesome-dsh-plugin.com/p/tabilet/tabilet-skills/) offers v2.0.0. npm publication is optional for this GitHub-archive route and was not performed. No paid model acceptance was run. |

# v1.5.0 acceptance and release record

The companion pins canonical commit
`bfd617a51fca028790f182142fe106f7f0ee7052`, its seven complete skill
bundles, and every payload hash in `upstream.lock.json`. The prebuilt GitHub
archive is released at [v1.5.0](https://github.com/tabilet/tabilet-skills/releases/tag/v1.5.0).
No paid model acceptance was run. npm publication and catalog listing are
separate gates; neither is established by the GitHub release.

The tested archive is `tabilet-skills-1.5.0.tgz`, SHA-256
`f2e81e97ee02b38db0e4596d2737aba1c0af3a5bebf074469680e211216f7f55`.
Its release assets include `SHA256SUMS`. The archive contains prebuilt code,
all seven complete canonical bundles, and the immutable upstream lock.

## Local verification

- Canonical: `python3 check.py` passed 32 checks; the credential-free DSH
  compatibility suite passed 13 tests; `mkdocs build --strict` passed.
  Rendered website checks found the Propose navigation entry and loaded banner
  at 1440 and 390 pixel viewports with no horizontal overflow.
- Companion: TypeScript check and build passed. All 38 unit, parser, reader,
  request, profile, and packed loader tests passed. The packed artifact includes
  all seven canonical bundles and exact pinned hashes.
- Native DSH: all 10 tests passed on locked rc.2 components and all 10 passed
  with the isolated rc.1 launcher and rc.2 components. Disposable Web and
  headless profiles used a local fixed-response provider. Propose coverage
  includes empty-input validation, multiline preview, no preparation request,
  guarded draft insertion, seven-skill catalog loading, and user-controlled
  model-free submission. Project before/after hashes stayed equal.

## Publication verification

| Gate | Result |
|---|---|
| Canonical tag and release | [v1.5.0](https://github.com/tabilet/skills/releases/tag/v1.5.0), commit `bfd617a51fca028790f182142fe106f7f0ee7052`; published 2026-09-18 19:45:55 UTC. The public source archive contains seven skills and a v1.5.0 manifest. |
| Companion tag and release | [v1.5.0](https://github.com/tabilet/tabilet-skills/releases/tag/v1.5.0), commit `c25567077c2b15f47df0a3bc47cbcf3a7b3daa06`; published 2026-09-18 19:46:02 UTC with the tested archive and `SHA256SUMS`. |
| Public archive download | Downloaded without credentials; SHA-256 matches `f2e81e97ee02b38db0e4596d2737aba1c0af3a5bebf074469680e211216f7f55` and the local tested tarball byte-for-byte. Seven bundled skills and the canonical commit pin match. Installed into fresh disposable Web and headless profiles. |
| Hosted checks and site | Canonical check, DSH compatibility, and docs deployment passed. The website serves the v1.5.0 installation command. Both companion packed verification runs passed. |
| npm | Not published; `npm whoami` reports `ENEEDAUTH` in this environment. |
| Catalog | Listing and market visibility have not been verified for v1.5.0. |

## Isolated planning contract review

The skill and shared references were reviewed against these project states:

| Scenario | Required planning result |
|---|---|
| Ordinary feature | Schedule by approved priority and dependencies without defect severity. |
| Small addition to a pending owner | Concise proposal for that row and acceptance; no new milestone ceremony. |
| Candidate promotion | Recheck trigger, obtain a fresh scheduling decision, and remove duplicate candidate work after approval. |
| All-retired ledger | Treat it as initialized; reserve historical IDs and create new active work. |
| Duplicate request | Point to the adequate pending owner; create no second row. |
| Stale or interrupted approval | Re-read affected files and worktree changes, compare the existing diff with approval, and ask again on material drift or collision. |

This is a structural and instruction review, not a model behavior benchmark.
Autonomous planning quality and task acceptance remain unproven without a
separately authorized evaluation. The companion prepares requests only and
never approves or writes a plan.

# v1.4.0 acceptance and release record

Implementation is complete. Publication and catalog gates are tracked separately.
No paid model acceptance was run; skill semantics are unchanged from v1.3.0.

## Release gates

| Gate | Status |
| --- | --- |
| Canonical harness v1.4.0 commit/tag | Published: `603d963529d2b8e67e2a2a8ae79d59d4489f7907` |
| Canonical GitHub release page | [Published](https://github.com/tabilet/skills/releases/tag/v1.4.0): 2026-09-13 21:24:41 UTC |
| Companion GitHub commit/tag | Published: `v1.4.0` |
| Companion GitHub release page/archive | [Published](https://github.com/tabilet/tabilet-skills/releases/tag/v1.4.0): 2026-09-13 21:24:56 UTC |
| Public GitHub archive download and clean install | Passed: exact hash and all payload hashes; disposable Web and headless profiles |
| npm v1.4.0 | Pending: `npm whoami` still reports `ENEEDAUTH` as of 2026-09-13 21:24 UTC |
| Public npm artifact download and clean install | Pending npm publication |
| Repository `dsh-plugin` topic | Added and verified |
| Catalog submission | [PR #5379](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/5379) submitted and merged 2026-09-18 |
| Catalog automated checks | Passed: PR check and Submission gate, 2026-09-18 |
| Listed in catalog and market | Absent at 10:50 UTC; later listed with the v1.4.0 archive after PR #5379 merged at 13:58 UTC. |

Companion repository creation: 2026-09-13 16:27:47 UTC. Under the current
[one-day catalog rule](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/blob/main/contributing.md),
eligibility began **2026-09-14 16:27:47 UTC**. The single
entry in [catalog-entry.yml](catalog-entry.yml) was submitted as
`data/plugins/tabilet__tabilet-skills.yml` on 2026-09-18. The catalog's entry
validation and submission checker passed locally. A fresh public archive download
matched the tested SHA-256 below and declared the expected installable bundle.
The submission uses the prebuilt GitHub archive; npm is optional for listing.
A submitted pull request does not establish listing: catalog acceptance and
market visibility remain unverified.

The hosted [PR check](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/actions/runs/35334092562)
completed successfully at 10:27:10 UTC on 2026-09-18, including lint, regression
tests, and the site build. The
[Submission gate](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/runs/105567022269)
passed at 10:27:32 UTC. At 10:50 UTC, GitHub still reported the PR as open with no
merge commit, the entry was absent from the catalog's default branch, and the
[public catalog](https://awesome-dsh-plugin.com/plugins.json) had no matching entry.
That observation records the earlier pending state; PR #5379 merged later at
13:58 UTC and the public catalog now offers its v1.4.0 archive.

## Components and artifact identity

- Linux, Node **24.14.1**; local acceptance ran on Ubuntu 26.04 with Chromium
  selected through `TABILET_CHROMIUM`. CI uses Ubuntu 24.04 and Playwright's
  installed Chromium. Playwright is **1.56.1**.
- **235 DSH component package entries** locked at **0.1.5-rc.2**, verified against
  installed package versions. The explicit `dsh-launcher-rc1` alias is
  **0.1.5-rc.1**, reproduced with rc.2 dependencies in an isolated module tree.
- Cordis **4.0.2**, React **18.3.1**, TypeScript **5.9.3**, esbuild **0.25.12**,
  pnpm **11.22.0**. `package-lock.json` records transitive integrity.
- `upstream.lock.json` pins canonical **1.4.0** at the full commit above and the
  SHA-256 of every complete skill resource, shared fixture, and canonical license.
  Release staging verifies the Git tree and all hashes before packing.
- The release artifact is `tabilet-skills-1.4.0.tgz`; its identity and final test
  summaries are recorded in [acceptance-v1.4.0.json](acceptance-v1.4.0.json). Git source checkouts require a build to generate payload;
  npm and the GitHub release archive include prebuilt code and complete payload.

## Verification

Canonical repository: all **30** checks in `python3 check.py` passed at the tagged
commit. [GitHub CI](https://github.com/tabilet/skills/actions/runs/34772505453) also passed. The retained credential-free all-rc.1 DSH suite passed all **13** tests.
The Python parser verifies **21** shared conformance cases.

Companion: strict TypeScript checking, build, and **38** parser, reader, request,
packaging, profile lifecycle, and runtime tests passed. The packed artifact is
extracted and every pinned payload hash checked. Actual DSH registry tests load
all six skills, preserve override precedence and supporting resources, and
unregister the bundled provider on disposal. CLI tests install, update using an
isolated synthetic version, disable, and remove the package while preserving
unrelated settings and a user skill.

The final packed artifact passed **9 native Playwright Web/headless tests on
rc.2** and **9 tests on the rc.1 launcher with rc.2 components**, with no skipped
or flaky tests. The tests cover:

- Native right-sidebar rendering, six views, task search and complete notes,
  explicit review counters, winning sources, keyboard controls, narrow layout,
  source navigation, and session switching.
- A synthetic project with **120 status files across 17 lanes**; six markers,
  legacy input, retired identities, cancelled records, and history bodies that
  are never read until opened. Parser/reader tests additionally cover completed
  and superseded envelopes, escaped pipes, fenced examples, literal CRLF,
  permanent IDs, invalid markers, duplicate identities, stale goal references,
  interrupted relocation, denied access, large/truncated input, and cancellation.
- External project edits and linked canonical storage edits becoming visible
  within **10 seconds** without restarting DSH.
- All six workflow previews, explicit Goal policies, existing drafts and
  attachments, revision guards, and user-controlled send. A local fixed-response
  HTTP provider proves the prepared request and loaded full skill reach DSH only
  after the test clicks the native Send button. Separate headless submission
  proves the complete skill loads without the Web UI.
- Before/after project hashes and provider request counts show **zero project
  writes and zero model requests while browsing or preparing requests**. Explicit
  test fixture setup and user-send tests contact only the isolated local provider.
  No request is forwarded to a paid provider.

All DSH profiles, session databases, provider logs, generated projects, and raw
browser evidence are outside the shipped payload. The running personal DSH
installation was not changed. Reproduce with `npm run verify`; CI uploads the
per-runtime JSON reports, browser evidence, and packed archive.

## Final review

Review 1 found and corrected missing-file reporting during interrupted
retirement, browser dependencies unavailable through DSH's module loader,
prototype-like marker names, and loss of literal CRLF in retired envelopes.
Regression checks cover these findings. Native submission exposed a DSH
completion-insertion event that reported success without changing an empty draft;
the adapter now uses the public synchronous draft setter after checking session,
revision, plain-text state, attachments, references, and ownership claim. Native
acceptance verifies the resulting request reaches the local provider.

Review 2 inspected the complete host/provider, remote contract, parser, readers,
client lifecycle, workflow guards, build, packed payload, and isolation scripts.
Clipboard absence now falls back to selecting preview text; missing composer and
Goal capabilities are visible. All identified P1/P2-or-higher findings are
resolved. Review 3 additionally found duplicate counting when an indexed absolute
path and directory discovery named one file. The reader now deduplicates by the
host's file identity; distinct files reusing an ID still warn. Both a focused
regression and the native 120-file fixture cover this case. Initial GitHub CI
exposed a race in attachment fixture setup after clearing DSH's contenteditable;
that independent case now uses a separate session and asserts an empty draft
before uploading. Reloading alone was insufficient because DSH persists drafts. All **38 automated tests** and **18 native runtime tests**
passed after the reader correction. No P1/P2-or-higher implementation findings remain open. A subsequent CI run
exposed DSH’s delayed Internal Testing Notice blocking test navigation; the test
harness now dismisses that specific notice through Playwright’s locator handler.
These test-only follow-ups passed the complete CI suite at
`7fc77ffddbb63c9540496b98edbd51aec8e9fa68` and leave the immutable release
archive unchanged. The published v1.4.0 Git tag remains at
`26360edd3275365129cd705b09323ef8c9a54bce`; its full CI run also passed.

## Retained limits

- Historical bodies are validated only when opened. A clean active read does not
  certify unopened frozen records or establish milestone acceptance.
- DSH's public skill catalog reports winners. The panel identifies a shadowed
  bundled copy, but cannot enumerate every other losing provider entry.
- Host permissions can deny linked files and outside-workspace directory
  discovery; the panel reports failures and still attempts indexed files. Some
  DSH configurations deny final symlinks. No permissions are changed.
- Per-file dashboard cap: **2 MiB**. Partial, oversized, and unstable reads stay
  incomplete; source navigation remains available.
- The locked Linux targets are the acceptance boundary. Other runtime versions
  and operating systems are not certified by this release.

## Final tested artifact

- SHA-256: `e78445a1cb1cf4f8503b397bab194cd5336e4d40281671048b0de771ee837a42`.
- npm integrity: `sha512-N3idn9yTHBEvP3iCNhIROEYSgLoQWJxdUBaDJSPY7RYjYFjP//hJTlmD9oFsyE6hSuMv4r0Q/P+g+2++IOhiPg==`.
- Archive: **187,678 bytes**, **33 entries**, **1,025,174 unpacked bytes**.
- Reviewed implementation commit: `9f1ebafd7680ee8b3aaa39586c8098a9e1786aad`.
  Subsequent acceptance-record and CI artifact-upload changes do not alter the npm payload.
- [GitHub CI](https://github.com/tabilet/tabilet-skills/actions/runs/34773489964)
  passed all 38 automated tests and both sets of 9 native tests. Its downloaded
  archive has the **same SHA-256 as the local tested artifact**. The workflow
  explicitly includes the selected JSON reports under the hidden evidence folder.
- [Publication continuation](PUBLISHING.md) records the exact remaining operations.
  The public npm download/install gate cannot pass before npm publication.

## Public GitHub artifact verification

The public release archive was downloaded without authentication on
2026-09-13 at 21:25 UTC. Its SHA-256 matches the tested and CI-built archive; all
**23 pinned payload files** match `upstream.lock.json`. The downloaded archive
installed through the DSH CLI into fresh disposable **Web and headless profiles**,
each containing all six complete skills. No personal DSH profile was changed.
[Download and installation evidence](public-github-v1.4.0.json) records the URL,
identity, and completed checks. This does not substitute for the separate public
npm download/install gate, which remains pending npm authentication and publication.
