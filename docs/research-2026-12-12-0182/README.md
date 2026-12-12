This static assessment compares the published mcp-remote 0.18.2 package with 0.18.1. The package was inspected without a separate bench run; the bench ran on 12 December on 0.18.3, the release that followed it, and the [0.18.3 assessment](../research-2026-12-12/README.md) records that run.

# mcp-remote 0.18.2 static package assessment

12 December 2026. Research by Alex Gercog. The baseline is the published [0.18.1 assessment](../research-2026-12-09/README.md), where the observations for all seven original records were retained on 9 December.

## Published package

npm published 0.18.2 on 11 December 2026 at 21:12:32 UTC. Its registry gitHead matches tag v0.18.2 at 4793ecf50cad5631575814324e617bac12cab52c. The tarball's SHA-512 matched registry integrity. Its SHA-256 is e634c91e3adb0e8a033551b97410bbc66a05c3c915b0f6e2372ae95cb529176f. The 0.18.2 tag follows the 0.18.1 tag by one commit. [GitHub release](https://github.com/punkpeye/mcp-remote/releases/tag/v0.18.2) · [npm metadata](https://registry.npmjs.org/mcp-remote/0.18.2)

## Comparison with 0.18.1

The release adds one upstream commit. Its release note reads "raise express, undici, vitest and oxfmt past known advisories". The source change touches the two package manifests and their lockfiles and no file under `src/`. In the published package the declared runtime dependencies change: express from `^4.21.2` to `^4.22.3` and undici from `^7.12.0` to `^7.30.1`. Two development dependencies, vitest and oxfmt, change as well. The main JavaScript bundle differs from 0.18.1 in the version string and nothing else, and the two entry files differ only in the generated bundle filename they import. The identical part covers the twelve helper bodies compared across 0.18.1, 0.18.2 and 0.18.3, and the bundled MCP SDK client and core. The release note and the pull request name none of the five published CVE records. [Upstream change](https://github.com/punkpeye/mcp-remote/pull/418) · [Tag comparison](https://github.com/punkpeye/mcp-remote/compare/v0.18.1...v0.18.2)

## Limits

The evidence establishes package identity and static code continuity. It supplies no runtime verdicts. The new dependency ranges change which express and undici releases an installation may hold; which releases a given installation holds depends on its own lock state and was not measured here. The bench ran on 0.18.3 with undici 7.30.5 and express 4.22.3, and the [0.18.3 assessment](../research-2026-12-12/README.md) records that run. Published CVE version ranges were outside this assessment. [Runtime coverage on 0.18.3](../research-2026-12-12/README.md#recorded-observations)

[Machine-readable summary](SUMMARY.json) · [File manifest](MANIFEST.json)
