This static assessment compares the published mcp-remote 0.18.1 package with 0.18.0. It covers the package inspection; the bench run of the same day is recorded in the [0.18.1 assessment](../research-2026-12-09/README.md).

# mcp-remote 0.18.1 static package assessment

9 December 2026. Research by Alex Gercog. The baseline is the published [0.18.0 assessment](../research-2026-12-07/README.md), where the observations for all seven original records were retained on 7 December. The opening line and the limits were updated on 11 December 2026 to point to the bench run of 9 December and to the run of 11 December.

## Published package

npm published 0.18.1 on 8 December 2026 at 21:28:37 UTC. Its registry gitHead matches tag v0.18.1 at 794ad8c2c40d924bc03660e7ef09d0995a946e14. The tarball's SHA-512 matched registry integrity. Its SHA-256 is d5530db54e8d69ac67cfe165851e84fb9bab2cb75b6208fa4e78c3d41e1ef025. The 0.18.1 tag follows the 0.18.0 tag by one commit. [GitHub release](https://github.com/punkpeye/mcp-remote/releases/tag/v0.18.1) · [npm metadata](https://registry.npmjs.org/mcp-remote/0.18.1)

## Comparison with 0.18.0

The release adds one upstream commit. Its release note reads "keep cookies with the same name on different paths apart". The source change touches one file, `src/lib/cookie-jar.ts`, and its test file. In the published package, the main JavaScript bundle is the only file that differs after accounting for the package version and the generated bundle filename, and inside it the difference is the version string and the cookie store. The store now keys a cookie by name and path, and a Cookie header lists the longer path first. It still keeps a separate set of cookies for each origin. Every other line of the main bundle is byte-identical to 0.18.0. That covers the helper bodies checked in the 0.18.0 assessment, the function on the path from a 401 response to authorization, and the bundled MCP SDK client and core. The release note names none of the five published CVE records. [Upstream change](https://github.com/punkpeye/mcp-remote/pull/417) · [Tag comparison](https://github.com/punkpeye/mcp-remote/compare/v0.18.0...v0.18.1)

## Limits

The evidence establishes package identity and static code continuity. It supplies no runtime verdicts. The bench ran on 0.18.1 the same day, and the [0.18.1 assessment](../research-2026-12-09/README.md) records that run. Apart from the definition of one helper function, the changed statements of the cookie store execute only after a server has sent a Set-Cookie header, and no fixture of the bench sends one. Cookie handling and the `--header-command` and `--no-oauth` options were not measured on 9 December; the [run of 11 December](../research-2026-12-11/README.md) measured them. The other items listed in the [limits of the 0.18.1 assessment](../research-2026-12-09/README.md#limits) were outside this assessment too. Published CVE version ranges were outside this assessment. [Runtime coverage on 0.18.1](../research-2026-12-09/README.md#recorded-observations)

[Machine-readable summary](SUMMARY.json) · [File manifest](MANIFEST.json)
