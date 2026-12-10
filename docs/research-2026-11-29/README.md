The observations for all seven original records were retained in the repeated default scenarios on mcp-remote 0.17.2.

# mcp-remote 0.17.2 assessment

29 November 2026. Research by Alex Gercog. The default scenario set of the 27 November assessment was repeated on 0.17.2. This assessment follows the [0.17.1 assessment](../research-2026-11-27/README.md). F-04 and F-11 retain their hardening classification. Published CVE version ranges were outside the assessment.

## Release

npm published `mcp-remote@0.17.2` on 28 November 2026 at 07:53:11 UTC. Its `gitHead` matches tag `v0.17.2` at `edf15ef30b86492b598a437ed9967abb3ca58e80`. The change from `v0.17.1` is one commit. It reports an error to the client when a pending request's response stream ends before an answer arrives. The npm dependency declaration and upstream lockfile are unchanged. [Release](https://github.com/punkpeye/mcp-remote/releases/tag/v0.17.2) · [Upstream change](https://github.com/punkpeye/mcp-remote/pull/406) · [npm metadata](https://registry.npmjs.org/mcp-remote/0.17.2)

## Recorded observations

The assessment contains 22 completed pairs. Four earlier attempts stopped before measurement because of a directory-layout error. All four series were rerun.

| Record | Evidence on 0.17.2 | Boundary |
| --- | --- | --- |
| F-01 | The verdicts matched for all 18 cases in the shared comparison series. | The series covers the repeated default cases. |
| F-02 | The shared series again returned 13 PASS, 2 FAIL and 3 INCONCLUSIVE. The two supplementary series again returned 2 FAIL and 1 INCONCLUSIVE, and 2 FAIL and 1 PASS. | These counts describe the three stored series, with inconclusive outcomes retained. |
| F-04 | The component verdict remained FAIL. The environment pair and three registration checks also matched. | The hardening classification remains in place. |
| F-08 | Both releases recorded two full-CLI observations. The third case had no recording in either release. The compared request sequences and process termination matched after normalization. | The component result retains its fixture limitation. |
| F-09 | The repeat recorded the same successful write and read under one OS principal. | The observation covers the same-principal case. |
| F-10 | The two metadata redirect cases retained their recorded outcomes. In the same-origin control the second origin again received no request. | The result covers the three recorded comparison cases. |
| F-11 | All four comparison rows of the original transport procedure matched after environment normalization. | The hardening classification remains in place and the observation covers the tested transport. |

## F-08 log differences

The three saved full-CLI pairs each had the same recording outcome and process termination in both releases. Two cases recorded an event and the control case did not. The recorded request sequences matched after normalizing environment-specific fields.

The two decoded log entries differ in per-run PKCE challenge and state values and in local port assignments. The one-character length difference in the second entry comes from a port value. The saved stderr tails contain one initialization message and one waiting message for each release. Those messages appeared in different captured rows. The other diagnostic lines matched after scoped normalization. The field-level comparison preserves the bounded F-08 observation. The component result retains its documented fixture limitation.

## Limits

The evidence covers the saved repetitions of default scenarios. Optional flags, a sign-in midway through a session, and the new response-stream behavior under load remain outside this comparison. The five published CNA descriptions name historical version ranges ending at `0.1.38`.

[Machine-readable summary](SUMMARY.json) · [File manifest](MANIFEST.json)
