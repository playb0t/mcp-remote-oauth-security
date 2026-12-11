The observations for all seven original records were retained in the repeated default scenarios on mcp-remote 0.18.1.

# mcp-remote 0.18.1 assessment

9 December 2026. Research by Alex Gercog. This assessment compares the saved 0.18.1 run with the [0.18.0 assessment](../research-2026-12-07/README.md). The independent readback checked the package comparison and the saved results; the bench was not run a second time. F-04 and F-11 retain their hardening classification.

## Release

npm published 0.18.1 on 8 December 2026 at 21:28:37 UTC. It adds one commit. Its release note reads "keep cookies with the same name on different paths apart". Registry integrity matched for the tarball. Outside the version line and the cookie store, the main bundle is byte-identical to 0.18.0, and the bundled MCP SDK client and core lie in that identical part. The [static package assessment](../research-2026-12-09-0181/README.md) of the same day covers the package comparison. The bench ran on 0.18.1. [0.18.1 release](https://github.com/punkpeye/mcp-remote/releases/tag/v0.18.1)

## Recorded observations

All 22 paired series completed with exit code 0 on both versions: sixteen against the package and six bench self-checks. The recorded verdicts matched case by case. PASS, FAIL and INCONCLUSIVE refer to the bench criteria for each case.

| Record | Evidence on 0.18.1 | Boundary |
| --- | --- | --- |
| F-01 | The verdicts matched for all 18 cases in the shared comparison series. | The series covers the repeated default cases. |
| F-02 | The shared series returned 13 PASS, 2 FAIL and 3 INCONCLUSIVE. The two supplementary series returned 2 FAIL and 1 INCONCLUSIVE, and 2 FAIL and 1 PASS, respectively. | These counts describe the three stored series. |
| F-04 | The component verdict remained FAIL. The environment pair and three registration checks matched. | The hardening classification remains in place. |
| F-08 | Two full-CLI cases recorded an event and the control case recorded none on both versions. After normalization, only the captured stderr tails differed: on 0.18.1 the two recorded cases end two diagnostic lines earlier, and the saved data do not establish why. | The component result retains its fixture limitation. |
| F-09 | The repeat recorded the same successful write and read under one OS principal. | The observation covers the same-principal case. |
| F-10 | The two metadata redirect cases retained their outcomes. In the same-origin control the second origin again received no request. | The result covers the three recorded comparison cases. |
| F-11 | All four rows of the original transport procedure matched after normalization. No cross-origin Bearer transfer was observed in those rows. | The hardening classification remains in place. The result covers the tested transport. |

## Proactive refresh in cache-r4-scope

This series exercises the provider's proactive refresh path. Each of the three cases sent two requests to the token endpoint. The per-case verdicts (FAIL, FAIL and PASS) and the counts of recorded policy violations (4, 4 and 0) matched 0.18.0.

The sign-in fallback added in 0.17.3 handles refusals on the SDK-coordinated refresh path. The proactive series bypasses that handler, so its matching results leave that sign-in behavior unmeasured.

## Cookie store

0.18.1 changes how the cookie store keys cookies. Apart from the definition of one helper function, the changed statements execute only after a server has sent a Set-Cookie header. No fixture of this run sends one. The run repeated the default scenarios on the 0.18.1 package and therefore did not execute the change itself; cookie handling remained unmeasured in that run. The [run of 11 December](../research-2026-12-11/README.md) measured it.

## Limits

The evidence covers the saved default-scenario repetitions on 0.18.1. Cookie handling, including the change in this release, was outside this comparison. So were the `--header-command`, `--header-command-timeout` and `--no-oauth` options, the entry points that run without OAuth and an HTTP server URL on the IPv6 loopback address. The SDK sign-in fallback, modern response-stream cancellation, the optional flags of earlier releases, sign-in midway through a session and the pending-browser-tab limit were outside it too. npm provenance attestations were not verified; the tarball is tied to the commit by the registry gitHead matching the tag. The published CVE version ranges were outside the assessment.

[Machine-readable summary](SUMMARY.json) · [File manifest](MANIFEST.json)
