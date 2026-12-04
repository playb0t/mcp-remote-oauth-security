This static assessment compares the published mcp-remote 0.17.3 package with 0.17.2. The package was inspected without a separate runtime run.

# mcp-remote 0.17.3 static package assessment

4 December 2026. Research by Alex Gercog. The baseline is the published [0.17.2 assessment](../research-2026-11-29/README.md). The [0.17.4 assessment](../research-2026-12-04/README.md) covers the next release and its saved runtime observations.

## Published package

npm published 0.17.3 on 3 December 2026 at 19:55:42 UTC. Its registry gitHead matches tag v0.17.3 at 02e855d914f644a508ab96812a86fff67fb015e3. The tarball's SHA-512 matched registry integrity. Its SHA-256 is 63cafc6880a1d9fde2a1adb3c9f3f0f3e2a0defc405ef9f9f6f8f76bc1495639. The 0.17.4 tag directly follows this commit. [GitHub release](https://github.com/punkpeye/mcp-remote/releases/tag/v0.17.3) · [npm metadata](https://registry.npmjs.org/mcp-remote/0.17.3)

## Comparison with 0.17.2

The release adds one upstream commit. It allows the bridge to ask for a new sign-in after the authorization server refuses certain token refresh requests on the SDK-coordinated path. The source change is in the OAuth provider and its tests. In the published package, the main JavaScript bundle is the only file that differs after accounting for the package version and the generated bundle filename. The ten selected helper bodies from the earlier assessment matched byte for byte. [Upstream change](https://github.com/punkpeye/mcp-remote/pull/410) · [Tag comparison](https://github.com/punkpeye/mcp-remote/compare/v0.17.2...v0.17.3)

## Limits

The evidence establishes package identity and static code continuity. It supplies no runtime verdicts for the seven original records on 0.17.3. The later cache-r4-scope series ran on 0.17.4 and exercised proactive refresh. Interactive sign-in after a refused SDK refresh remained unmeasured. Published CVE version ranges were outside this assessment. [Runtime coverage on 0.17.4](../research-2026-12-04/README.md#proactive-refresh-in-cache-r4-scope)

[Machine-readable summary](SUMMARY.json) · [File manifest](MANIFEST.json)
