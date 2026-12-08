This static assessment compares the published mcp-remote 0.17.5 package with 0.17.4. The package was inspected without a separate runtime run.

# mcp-remote 0.17.5 static package assessment

7 December 2026. Research by Alex Gercog. The baseline is the published [0.17.4 assessment](../research-2026-12-04/README.md). The [0.18.0 assessment](../research-2026-12-07/README.md) covers the next release and its saved runtime observations.

## Published package

npm published 0.17.5 on 7 December 2026 at 09:33:18 UTC. Its registry gitHead matches tag v0.17.5 at e6e7722c3763d5bef94451b6bfc2f0907a90012a. The tarball's SHA-512 matched registry integrity. Its SHA-256 is 62e62894b8ef3de29df05d5f1bfb95dd709b93ef326e05fe8af5d51a94e63157. The 0.18.0 tag follows this commit by two commits. [GitHub release](https://github.com/punkpeye/mcp-remote/releases/tag/v0.17.5) · [npm metadata](https://registry.npmjs.org/mcp-remote/0.17.5)

## Comparison with 0.17.4

The release adds one upstream commit. Its release note reads "cancel a native 2026-07-28 client request by closing its stream". The source change touches two files, `src/lib/utils.ts` and `src/lib/protocol-era.ts`, and one test file. In the published package, the main JavaScript bundle is the only file whose code differs. The two entry files change only the import path of the renamed bundle, and package.json changes only its version. The twelve selected helper bodies matched byte for byte. [Upstream change](https://github.com/punkpeye/mcp-remote/pull/415) · [Tag comparison](https://github.com/punkpeye/mcp-remote/compare/v0.17.4...v0.17.5)

## Limits

The evidence establishes package identity and static code continuity. It supplies no runtime verdicts for the seven original records on 0.17.5. The bench ran on 0.18.0, which contains this commit. Request cancellation by stream close remained unmeasured. Published CVE version ranges were outside this assessment. [Runtime coverage on 0.18.0](../research-2026-12-07/README.md#recorded-observations)

[Machine-readable summary](SUMMARY.json) · [File manifest](MANIFEST.json)
