# Coordinated disclosure timeline

| Date | Event |
|---|---|
| 2026-02-05 | Upstream published `mcp-remote 0.1.38`, commit `02619aff36e79803d7c894e8c8ae7b34b2d11f8c`. |
| 2026-02-17 | Source review and initial localhost-only validation completed. |
| 2026-02-17 | Private advisory submitted to the upstream GitHub security channel. |
| 2026-05-03 | Clean-clone reverification completed after no maintainer acknowledgement or new release. |
| 2026-05-03 | F-02 promoted from source-review evidence to localhost-PoC verified; F-08 through F-11 added. |
| 2026-05-06 | Coordination request submitted to CERT/CC (VRF#26-05-BQXRZ); automated acknowledgement received, no further response. |
| 2026-05-18 | Original 90-day disclosure window elapsed. |
| 2026-07-17 | MITRE, acting as CNA, asked the author to verify the submitted details; the author confirmed them. |
| 2026-07-31 | Upstream release and commit checked again; public disclosure package `v1.0.0` published. |
| 2026-07-31 | Post-publication audit corrected affected ranges, provisional severity data, F-04/F-11 classifications, and the README diagram for `v1.0.1`. |
| 2026-09-24 | MITRE published CVE-2026-51994, CVE-2026-51995, CVE-2026-51996, CVE-2026-51997 and CVE-2026-52001, each referencing the `v1.0.1` advisory paths. |
| 2026-09-29 | Metadata release `v1.0.2`: author named, published records added to the advisories. |
| 2026-09-30 | Article published: "The Server Named the URL, the Client Went: Five mcp-remote CVE Records" (LinkedIn, Alex Gercog); mirrored in `docs/article-2026-09-30.md`. |
| 2026-09-30 | Update request sent to the CNA: researcher credit, the status of the two reserved identifiers, and structured affected data for the five records. |
| 2026-10-06 | CISA-ADP scored CVE-2026-52001 (CVSS 3.1 7.5 High, CWE-200); all five records now carry a CISA score. |
| 2026-10-08 | Second edition of the article published on LinkedIn: "Five mcp-remote CVE records, five CISA scores, no stated fix"; LinkedIn had removed the 30 September edition, citing its inclusion of IP addresses. Mirrored in `docs/article-2026-10-08.md`. |
| 2026-10-09 | Research continuation published in `docs/research-2026-10-09/`: the published `0.14.3` CLI tested in full in three local stdio scenarios (the F-01 / F-02 request path, CVE-2026-51994 / CVE-2026-51995), selected discovery helpers executed across 58 stable releases (`0.1.32` through `0.14.3`), and a code distribution map of matching fragments under other package names; see the [research dossier](docs/research-2026-10-09/RESEARCH_DOSSIER.md). No fixed release identified; published CVE ranges unchanged. |
| 2026-10-13 | UltraRAG merged PR #538, fixing the remote HTTP MCP launch reported in issue #537 (12 October), with credit to the researcher. The fixed path starts an unpinned `npx -y mcp-remote`; issue #541 put the five records to the project the same day. |
| 2026-10-14 | Supabase merged the researcher's PR #51646, moving its Devin MCP preset from the bridge to a native HTTP connection; the records were posted to the merged thread. Upstream published `0.14.4`, `0.14.5`, `0.15.0` and `0.15.1` between 18:27 and 22:36 UTC, the first releases since 21 September; none names a record, no fixed release is stated. |
| 2026-10-15 | The 9 October procedure repeated on `0.15.1` (`docs/research-2026-10-15/`): the same F-01 / F-02 request paths recorded, a token request with an Authorization header to the server-named authorization server in the full trace, the ten helper functions byte-identical to `0.14.3`, the bundled SDK still client 2.0.0. Published CVE ranges unchanged; no fixed release identified. |
| 2026-10-26 | [MCP Host Matrix](https://github.com/playb0t/mcp-host-matrix) published as a separate repository, evidence snapshot of 25 October. It covers five native hosts and `mcp-remote` 0.15.2 across six directions. Selected disconnect actions did not revoke in 12 of 12 base windows; Claude Code logout and Clear authentication revoked. Prior authority survived a build replacement in 8 of 8 cells. On the bridge, credentials stayed usable after configuration removal. An authorization URL reached an executable boundary, and an HTTP 307 carried the refresh body to a second origin. No CVE range changed. |
| 2026-11-07 | [0.16.3 / 0.16.4 / 0.16.5 follow-up](docs/research-2026-11-07/README.md): nine original CLI attempts retained, three complete and six original-assertion stops. The three 0.16.5 attempts record 16/7/1,16/7/1 and 35/17/2 HTTP/canary/Authorization; no full three-scenario 0.16.5 pass. Selected F-01/F-02 request paths and token POSTs remain observed before stops. Helper 84/84, 36 on three targets. F-08 reaches the controlled recorder on all three releases. F-11 follows cross-origin SSE 302 without bearer on 0.16.3, refuses it before canary on 0.16.4/0.16.5. Official record ranges unchanged. |
| 2026-11-07 | [Procedure v2 and seven-version backfill](docs/research-2026-11-07-v2/README.md): the primary local procedure now checks predeclared credential recipients on settled traces, with body and redirect controls. Fresh v1 replay retains 7 complete attempts and 14 original assertion stops; v2 records 63 credential-destination PASS cases and 11 separate schema stops. The separate 77-case OAuth series records 44 PASS, 31 FAIL and 2 INCONCLUSIVE. Detector validation and product observations remain separate; official record ranges unchanged. |
| 2026-11-19 | [0.16.7 assessment](docs/research-2026-11-19/README.md): all seven original findings retain their recorded evidence classes; eleven credential-destination cases remain 9 PASS / 2 FAIL and all three cache-series counts match 0.16.6, including known fixture/postcondition defects. Expanded header values now separate cache namespaces. A portless loopback registration is retained and, in a parser-to-provider control with B metadata supplied directly, B receives the client secret and refresh token assigned to A. Both F-11 transport repeats observe no cross-origin Bearer transfer. Official CVE ranges are not reassessed. |
| 2026-11-27 | [0.17.1 default-scenario assessment](docs/research-2026-11-27/README.md): observations retained for the seven original records. In a separate refresh series, requests per case rose from one to two after HTTP 400 `invalid_request`, with the same recipient and credential types. The unchanged F-08 component run was inconclusive. |
| 2026-11-29 | [0.17.2 default-scenario assessment](docs/research-2026-11-29/README.md): observations retained for the seven original records. The release is one upstream commit. The F-08 full-CLI logs differ from 0.17.1 in per-run values and in the placement of two diagnostic lines; the recorded result is the same. |
| 2026-12-04 | [0.17.3 static package assessment](docs/research-2026-12-04-0173/README.md): the published package adds an SDK refresh-refusal fallback. Ten checked helper bodies matched 0.17.2. Runtime behavior was outside this assessment. |
| 2026-12-04 | [0.17.4 default-scenario assessment](docs/research-2026-12-04/README.md): observations retained for the seven original records. The proactive refresh comparison leaves the new SDK sign-in fallback unmeasured. |
| 2026-12-07 | [0.17.5 static package assessment](docs/research-2026-12-07-0175/README.md): the published package changes how the proxy cancels a client request. Twelve checked helper bodies matched 0.17.4. Runtime behavior was outside this assessment. |
| 2026-12-07 | [0.18.0 default-scenario assessment](docs/research-2026-12-07/README.md): observations retained for the seven original records. The new `--header-command` and `--no-oauth` options were not set in the run and remain unmeasured. |
| 2026-12-09 | [0.18.1 static package assessment](docs/research-2026-12-09-0181/README.md): the published package changes how the cookie store keys cookies. Outside the cookie store and the version string, the main bundle is byte-identical to 0.18.0. Runtime behavior was outside this assessment. |
| 2026-12-09 | [0.18.1 default-scenario assessment](docs/research-2026-12-09/README.md): observations retained for the seven original records. No fixture sends a Set-Cookie header, so the changed cookie handling did not run, and cookie handling remains unmeasured. |
| 2026-12-11 | [Cookie store and launch options on 0.18.1 and 0.18.0](docs/research-2026-12-11/README.md): 0.18.1 keeps cookies with one name on different paths apart; in both versions cookies stayed on the origin that set them and `--no-oauth` started no sign-in. In this fixture a header set with `--header` reached the authorization server's origin on a repeated metadata request, the behavior the comparison of 9 November recorded for 0.14.3 and 0.16.5. A separate profile; no verdict is added to the seven original records. |
| 2026-12-12 | [0.18.2 static package assessment](docs/research-2026-12-12-0182/README.md): the published package raises the lower bounds of express and undici. The main bundle differs from 0.18.1 in the version string only. Runtime behavior was outside this assessment. |
| 2026-12-12 | [0.18.3 default-scenario assessment](docs/research-2026-12-12/README.md): observations retained for the seven original records. The run used undici 7.30.5 to meet the bound raised in 0.18.2; the baseline was recorded with 7.30.0. |
| 2026-12-12 | [Standard input watch of 0.18.3](docs/research-2026-12-12-stdin-watch/README.md): the exit added for a host that closes standard input during a pending sign-in ran on Linux under WSL2 and did not run on Windows, where the watch does not start. A separate record; no verdict is added to the seven original records. |
| 2026-12-17 | [0.18.4 and 0.19.0 default-scenario assessment](docs/research-2026-12-17/README.md): observations retained for the seven original records on both releases. 0.18.4 rewrites the OAuth callback server; the bench saw it start and sent it no authorization code, so its handling of a code was not measured. |
| 2026-12-21 | GitHub reviewed three of the five advisories in the GitHub Advisory Database from the researcher's package mappings: GHSA-8rrr-xx35-4q6h (CVE-2026-51994), GHSA-5wmf-76f4-cg47 (CVE-2026-51995) and GHSA-4gh6-j99c-x6g2 (CVE-2026-52001). Each range ends at `0.1.38`. The reviewed GHSA-8rrr-xx35-4q6h lists the package under PyPI; pull request [#13057](https://github.com/github/advisory-database/pull/13057) of 22 December proposes npm. The advisories of CVE-2026-51996 and CVE-2026-51997 remain unreviewed. |
| 2026-12-22 | [F-01 across 0.1.32 to 0.19.0](docs/research-2026-12-22-f01-versions/README.md): the published evidence for CVE-2026-51994 in one table, release by release. The request path was observed at run time in 77 of the 84 stable releases. In the other seven, 0.16.8 and 0.17.0 among them, the compared functions on the path are byte-identical to a release that ran. |
| 2026-12-23 | [0.19.1 default-scenario assessment](docs/research-2026-12-23/README.md): observations retained for the seven original records. The release changes how a refresh lease is written and which `--client-metadata-url` values are accepted; neither change was measured. |
| 2026-12-27 | [0.20.0 default-scenario assessment](docs/research-2026-12-27/README.md): observations retained for the seven original records. The release adds the `--negotiate` options and changes how the proxy ends a session, closes its connection probe and reopens the notification stream; the run set neither option and isolates none of the other three changes. |
| 2026-12-30 | [0.20.1, 0.20.2, 0.21.0 and 0.21.1 default-scenario assessment](docs/research-2026-12-30/README.md): observations retained for the seven original records on all four releases, published on 29 December. Three of them change how the proxy recovers when the server replaces a session, and 0.21.0, in the modern protocol mode over HTTP, copies annotated tool arguments into `Mcp-Param-` request headers; none of the four changes was measured. |

## Coordination status

- Maintainer acknowledgement: none received before disclosure.
- Fixed release: none known before disclosure.
- Current version at disclosure: `0.1.38`.
- Exploitation in the wild: not known.

The extended interval beyond the original 90-day window was used for CVE
coordination and publication preparation. Disclosure is intended to help users
evaluate exposure while giving upstream a concrete remediation baseline.

## 9 November 2026 — static Bearer profile

Published CLI 0.14.3 retained evidence and a new 0.16.5 run show initial metadata requests without Authorization followed, after MCP POST/401, by requests to the selected second origin carrying the configured Bearer. No-resource_metadata controls made no selected-origin requests. [Profile, traces and limits](docs/research-2026-11-09-static-bearer/README.md).

## 9 November 2026 — WinCC OA documentation closeout

WinCC OA states that notification 236904 maps to CVE-2026-51995 and no longer treats it as resolved; CVE-2026-51994 is outside that notification. PR #41/v1.5.3 delivered revised guidance and OSS status, and issue #40 closed after release. The mcp-remote pin remains 0.14.3 pending a verified upstream repair. [Source-backed vendor record](docs/vendor-responses/winccoa-2026-11-09/README.md).

## 14 November 2026 — mcp-remote 0.16.6 assessment

All seven original findings remain in their recorded states and evidence classes. The eleven OAuth cases record 9 PASS / 2 FAIL, compared with 7 / 4 on 0.16.5, with two cross-origin 307 credential-body cases now stopped before the foreign recipient. Separate synthetic legacy-cache observations and retained fixture/postcondition errors accompany the series. Paired F-11 transport checks observe no Bearer transfer on 0.1.38 or 0.16.6; the F-08 full-CLI repeat reaches the inert recorder for internal HTTP destinations and records earlier SDK scheme rejection. [Results, redacted traces and limits](docs/research-2026-11-14/README.md).

## 19 November 2026 — full CLI follow-up

The [0.16.7 full-CLI addendum](docs/research-2026-11-19/FULL-CLI-ADDENDUM.md) records seven cases with actual HTTP discovery and saved-registration reuse. Portless 0.16.7 sends matched synthetic issuer-A client secret and refresh token to B and returns MCP initialize; portless 0.16.6 removes the registration and reaches controlled DCR refusal. Exact-port cases reach B on both versions. Original raw 3 FAIL / 4 PASS are retained; absent query-string observations give a channel-qualified 3 FAIL / 4 INCONCLUSIVE. This is additional local evidence and does not change official CVE ranges.
