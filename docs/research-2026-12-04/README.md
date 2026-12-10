The observations for all seven original records were retained in the repeated default scenarios on mcp-remote 0.17.4.

# mcp-remote 0.17.4 assessment

4 December 2026. Research by Alex Gercog. This assessment compares the saved 0.17.4 run with the [0.17.2 assessment](../research-2026-11-29/README.md). The independent readback checked the published packages, the inputs used by the bench and the saved results. F-04 and F-11 retain their hardening classification.

## Releases

npm published 0.17.3 and 0.17.4 on 3 December 2026 at 19:55:42 and 20:00:33 UTC. Each release adds one commit. In 0.17.3, the bridge can fall back to a new sign-in after the authorization server refuses a token refresh on the SDK path. In 0.17.4, the proxy cancels a modern request by closing its response stream. The 0.17.4 tag directly follows the 0.17.3 tag. Registry integrity matched for all three tarballs, and the ten checked helper bodies matched across all three versions. The [separate 0.17.3 assessment](../research-2026-12-04-0173/README.md) covers the package statically. The bench ran on 0.17.4. [0.17.3 release](https://github.com/punkpeye/mcp-remote/releases/tag/v0.17.3) · [0.17.4 release](https://github.com/punkpeye/mcp-remote/releases/tag/v0.17.4)

## Recorded observations

All 22 paired series completed with exit code 0 on both versions. The recorded verdicts matched case by case. PASS, FAIL and INCONCLUSIVE refer to the bench criteria for each case.

| Record | Evidence on 0.17.4 | Boundary |
| --- | --- | --- |
| F-01 | The verdicts matched for all 18 cases in the shared comparison series. | The series covers the repeated default cases. |
| F-02 | The shared series returned 13 PASS, 2 FAIL and 3 INCONCLUSIVE. The two supplementary series returned 2 FAIL and 1 INCONCLUSIVE, and 2 FAIL and 1 PASS, respectively. | These counts describe the three stored series. |
| F-04 | The component verdict remained FAIL. The environment pair and three registration checks matched. | The hardening classification remains in place. |
| F-08 | Two full-CLI cases recorded an event and the control case recorded none on both versions. After normalization, only the captured stderr tails differed. | The component result retains its fixture limitation. |
| F-09 | The repeat recorded the same successful write and read under one OS principal. | The observation covers the same-principal case. |
| F-10 | The two metadata redirect cases retained their outcomes. In the same-origin control the second origin again received no request. | The result covers the three recorded comparison cases. |
| F-11 | All four rows of the original transport procedure matched after normalization. No cross-origin Bearer transfer was observed in those rows. | The hardening classification remains in place. The result covers the tested transport. |

## Proactive refresh in cache-r4-scope

This series exercises the provider's proactive refresh path. Each of the three cases sent two refresh requests, first with a scope and then without one. The provider returned the stored access token, and the token file remained unchanged. No request reached the authorization endpoint. The per-case verdicts and the counts of recorded policy violations (4, 4 and 0) matched 0.17.2.

The new sign-in fallback in 0.17.3 handles refusals on the SDK-coordinated refresh path. The proactive series bypasses that handler, so its matching results leave the new sign-in behavior unmeasured.

## Limits

The evidence covers the saved default-scenario repetitions on 0.17.4. The new SDK sign-in fallback, modern response-stream cancellation, optional flags, sign-in midway through a session and the pending-browser-tab limit were outside this comparison. The published CVE version ranges were outside the assessment.

[Machine-readable summary](SUMMARY.json) · [File manifest](MANIFEST.json)
