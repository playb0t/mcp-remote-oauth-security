The observations for all seven original records were retained in the repeated default scenarios on mcp-remote 0.18.0.

# mcp-remote 0.18.0 assessment

7 December 2026. Research by Alex Gercog. This assessment compares the saved 0.18.0 run with the [0.17.4 assessment](../research-2026-12-04/README.md). The independent readback of 8 December checked the published packages, the inputs used by the bench and the saved results. F-04 and F-11 retain their hardening classification.

## Releases

npm published 0.17.5 and 0.18.0 on 7 December 2026 at 09:33:18 and 09:35:53 UTC. 0.17.5 adds one commit. Its release note reads "cancel a native 2026-07-28 client request by closing its stream". 0.18.0 adds two commits: the bridge accepts an HTTP server URL on the IPv6 loopback address, and it gains the `--header-command` and `--no-oauth` options. Registry integrity matched for all three tarballs, and the twelve checked helper bodies matched across all three versions. The bundled MCP SDK client and core remained at 2.4.0. The [separate 0.17.5 assessment](../research-2026-12-07-0175/README.md) covers that package statically. The bench ran on 0.18.0. [0.17.5 release](https://github.com/punkpeye/mcp-remote/releases/tag/v0.17.5) · [0.18.0 release](https://github.com/punkpeye/mcp-remote/releases/tag/v0.18.0)

## Change on the authorization path

This section is a static reading of the published package. In the main bundle, 0.18.0 changes one function on the path from a 401 response to authorization, `connectToRemoteServer`. With `--no-oauth` set, a 401 response ends the connection attempt and no authorization starts. The transport's fetch functions now pass through a wrapper for `--header-command`, and the wrapper returns the original fetch function when no header command is configured. The two entry files gain entry points that run without OAuth. Their check for an authorization challenge takes its headers through a helper that returns them unchanged when no header command is configured. In the published bundle, the sections for protected-resource metadata, authorization-server metadata, the OAuth provider and the browser launch are byte-identical to 0.17.4. The default scenarios ran with neither option set.

## Recorded observations

All 22 paired series completed with exit code 0 on both versions. The recorded verdicts matched case by case. PASS, FAIL and INCONCLUSIVE refer to the bench criteria for each case.

| Record | Evidence on 0.18.0 | Boundary |
| --- | --- | --- |
| F-01 | The verdicts matched for all 18 cases in the shared comparison series. | The series covers the repeated default cases. |
| F-02 | The shared series returned 13 PASS, 2 FAIL and 3 INCONCLUSIVE. The two supplementary series returned 2 FAIL and 1 INCONCLUSIVE, and 2 FAIL and 1 PASS, respectively. | These counts describe the three stored series. |
| F-04 | The component verdict remained FAIL. The environment pair and three registration checks matched. | The hardening classification remains in place. |
| F-08 | Two full-CLI cases recorded an event and the control case recorded none on both versions. After normalization, only the captured stderr tails differed. | The component result retains its fixture limitation. |
| F-09 | The repeat recorded the same successful write and read under one OS principal. | The observation covers the same-principal case. |
| F-10 | The two metadata redirect cases retained their outcomes. In the same-origin control the second origin again received no request. | The result covers the three recorded comparison cases. |
| F-11 | All four rows of the original transport procedure matched after normalization. No cross-origin Bearer transfer was observed in those rows. | The hardening classification remains in place. The result covers the tested transport. |

## Proactive refresh in cache-r4-scope

This series exercises the provider's proactive refresh path. Each of the three cases sent two requests to the token endpoint. The per-case verdicts (FAIL, FAIL and PASS) and the counts of recorded policy violations (4, 4 and 0) matched 0.17.4.

The sign-in fallback added in 0.17.3 handles refusals on the SDK-coordinated refresh path. The proactive series bypasses that handler, so its matching results leave that sign-in behavior unmeasured.

## Limits

The evidence covers the saved default-scenario repetitions on 0.18.0. The `--header-command`, `--header-command-timeout` and `--no-oauth` options, the entry points that run without OAuth and an HTTP server URL on the IPv6 loopback address were outside this comparison. So were the SDK sign-in fallback, modern response-stream cancellation, the optional flags of earlier releases, sign-in midway through a session and the pending-browser-tab limit. 0.17.5 was not run separately. The published CVE version ranges were outside the assessment.

[Machine-readable summary](SUMMARY.json) · [File manifest](MANIFEST.json)
