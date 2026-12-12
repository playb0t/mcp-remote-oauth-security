The observations for all seven original records were retained in the repeated default scenarios on mcp-remote 0.18.3.

# mcp-remote 0.18.3 assessment

12 December 2026. Research by Alex Gercog. This assessment compares the saved 0.18.3 run with the [0.18.1 assessment](../research-2026-12-09/README.md). The independent readback checked the package comparison and the saved results; the bench was not run a second time. F-04 and F-11 retain their hardening classification.

## Releases

npm published 0.18.2 and 0.18.3 on 11 December 2026, at 21:12:32 and 21:23:30 UTC, one commit each. The [0.18.2 static package assessment](../research-2026-12-12-0182/README.md) covers the first: it raises the lower bounds of two runtime dependencies and changes no code of the package. The 0.18.3 release note reads "exit when the host closes stdin while a sign-in is pending". Registry integrity matched for both tarballs. The main bundle of 0.18.3 is byte-identical to 0.18.1 outside the version line, and the bundled MCP SDK client and core lie in that bundle. In the published package the change of 0.18.3 is in the proxy entry file: on a start that would sign in through the callback port, the proxy starts watching standard input when Node reports it as a FIFO or a socket, and exits when the host closes it before the proxy is running. The bench ran on 0.18.3. [0.18.3 release](https://github.com/punkpeye/mcp-remote/releases/tag/v0.18.3) · [Upstream change](https://github.com/punkpeye/mcp-remote/pull/419) · [Tag comparison](https://github.com/punkpeye/mcp-remote/compare/v0.18.2...v0.18.3)

## Recorded observations

All 22 paired series completed with exit code 0 on both versions: sixteen against the package and six bench self-checks. The recorded verdicts matched case by case. PASS, FAIL and INCONCLUSIVE refer to the bench criteria for each case.

| Record | Evidence on 0.18.3 | Boundary |
| --- | --- | --- |
| F-01 | The verdicts matched for all 18 cases in the shared comparison series. | The series covers the repeated default cases. |
| F-02 | The shared series returned 13 PASS, 2 FAIL and 3 INCONCLUSIVE. The two supplementary series returned 2 FAIL and 1 INCONCLUSIVE, and 2 FAIL and 1 PASS, respectively. | These counts describe the three stored series. |
| F-04 | The component verdict remained FAIL. The environment pair and three registration checks matched. | The hardening classification remains in place. |
| F-08 | Two full-CLI cases recorded an event and the control case recorded none on both versions. After normalization, only the captured stderr tails differed: on 0.18.3 the two recorded cases end with two diagnostic lines that the 0.18.1 tails lack, and the saved data do not establish why. | The component result retains its fixture limitation. |
| F-09 | The repeat recorded the same successful write and read under one OS principal. | The observation covers the same-principal case. |
| F-10 | The two metadata redirect cases retained their outcomes. In the same-origin control the second origin again received no request. | The result covers the three recorded comparison cases. |
| F-11 | All four rows of the original transport procedure matched after normalization. No cross-origin Bearer transfer was observed in those rows. | The hardening classification remains in place. The result covers the tested transport. |

## Proactive refresh in cache-r4-scope

This series exercises the provider's proactive refresh path. Each of the three cases sent two requests to the token endpoint. The per-case verdicts (FAIL, FAIL and PASS) and the counts of recorded policy violations (4, 4 and 0) matched 0.18.1.

The sign-in fallback added in 0.17.3 handles refusals on the SDK-coordinated refresh path. The proactive series bypasses that handler, so its matching results leave that sign-in behavior unmeasured.

## Runtime dependencies

0.18.2 raised the declared lower bound of undici to 7.30.1 and of express to 4.22.3. The installed tree of the 9 December run held undici 7.30.0, below the new bound, so the tree of this run holds undici 7.30.5, the highest version the registry listed in the new range on the day of the run. Its express, 4.22.3, already met the new bound. The 0.18.1 baseline was recorded with undici 7.30.0. The comparison therefore covers two actual configurations and does not separate the effect of the package from the effect of the dependency.

## Standard input watch

The exit that 0.18.3 adds did not run in this bench, and no saved log carries its shutdown line. The bench runs on Windows with Node 24.20.0, where the watch does not start; a [separate entry of the same day](../research-2026-12-12-stdin-watch/README.md) measures that. In the three F-08 full-CLI cases the bench also keeps the client's standard input open until it stops the process. The ten full-CLI cases of the shared series sign in with `--client-credentials` or `--device-code`, which the release leaves unwatched.

## Limits

The evidence covers the saved default-scenario repetitions on 0.18.3 with the installed dependencies named above. 0.18.2 was not run on the bench. Cookie handling and the `--header-command` and `--no-oauth` options were measured on 0.18.1 and 0.18.0 in the [run of 11 December](../research-2026-12-11/README.md) and were not repeated on 0.18.3. The `--header-command-timeout` option, the entry points that run without OAuth and an HTTP server URL on the IPv6 loopback address were outside this comparison. The SDK sign-in fallback, modern response-stream cancellation, the optional flags of earlier releases, sign-in midway through a session and the pending-browser-tab limit were outside it too. npm provenance attestations were not verified; each tarball is tied to its commit by the registry gitHead matching the tag. The published CVE version ranges were outside the assessment.

[Machine-readable summary](SUMMARY.json) · [File manifest](MANIFEST.json)
