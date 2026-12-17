The observations for all seven original records were retained in the repeated default scenarios on mcp-remote 0.18.4 and 0.19.0.

# mcp-remote 0.18.4 and 0.19.0 assessment

17 December 2026. Research by Alex Gercog. This assessment compares saved runs of both releases with the [0.18.3 assessment](../research-2026-12-12/README.md). The independent readback checked the packages, the procedures and the saved results; the bench was not run a second time. F-04 and F-11 retain their hardening classification.

## Releases

npm published both releases on 17 December 2026, 0.18.4 at 06:44:28 and 0.19.0 at 06:54:18 UTC. Registry integrity matched for both tarballs, and each registry gitHead matches its tag.

- **0.18.4** carries three changes. The server that receives the OAuth callback moves from express to `node:http`, and express leaves the runtime dependencies. A call to a tool hidden with `--ignore-tool` is answered with -32602. A byte order mark at the start of a header file or a JSON argument file is ignored. [Release](https://github.com/punkpeye/mcp-remote/releases/tag/v0.18.4) · [Callback server change](https://github.com/punkpeye/mcp-remote/pull/423) · [Tag comparison](https://github.com/punkpeye/mcp-remote/compare/v0.18.3...v0.18.4)
- **0.19.0** adds the `--instructions-file` option, which puts local text ahead of the server's instructions in the handshake result. [Release](https://github.com/punkpeye/mcp-remote/releases/tag/v0.19.0) · [Upstream change](https://github.com/punkpeye/mcp-remote/pull/424) · [Tag comparison](https://github.com/punkpeye/mcp-remote/compare/v0.18.4...v0.19.0)

Of the twelve helper bodies compared across 0.18.3, 0.18.4 and 0.19.0, eleven are byte-identical in all three. The twelfth, `setupOAuthCallbackServerWithLongPoll`, changes in 0.18.4 and is identical in 0.18.4 and 0.19.0. The bundled MCP SDK client and core stay at 2.4.0. The release notes and the four pull requests name none of the five published CVE records.

## Recorded observations

All 22 paired series completed with exit code 0 on each release: sixteen against the package and six bench self-checks. The recorded verdicts matched 0.18.3 case by case on both. PASS, FAIL and INCONCLUSIVE refer to the bench criteria for each case.

| Record | Evidence on 0.18.4 and 0.19.0 | Boundary |
| --- | --- | --- |
| F-01 | The verdicts matched for all 18 cases in the shared comparison series. | The series covers the repeated default cases. |
| F-02 | On each release the shared series returned 13 PASS, 2 FAIL and 3 INCONCLUSIVE. The two supplementary series returned 2 FAIL and 1 INCONCLUSIVE, and 2 FAIL and 1 PASS, respectively. | These counts describe the three stored series. |
| F-04 | The component verdict remained FAIL. The environment pair and three registration checks matched. | The hardening classification remains in place. |
| F-08 | Two full-CLI cases recorded an event and the control case recorded none. The recorded addresses and the request lists matched after normalization. With process ids and ports also masked, the captured stderr tails matched on 0.18.4. On 0.19.0 the link-local tail lacks the last three diagnostic lines of the 0.18.3 tail, and the control tail starts one character earlier; the saved data do not establish why the lines are missing. | The component result retains its fixture limitation. |
| F-09 | The repeat recorded the same successful write and read under one OS principal. | The observation covers the same-principal case. |
| F-10 | The two metadata redirect cases retained their outcomes. In the same-origin control the second origin again received no request. | The result covers the three recorded comparison cases. |
| F-11 | All four rows of the original transport procedure matched after normalization. No cross-origin Bearer transfer was observed in those rows. | The hardening classification remains in place. The result covers the tested transport. |

## Proactive refresh in cache-r4-scope

This series exercises the provider's proactive refresh path. On each release each of the three cases sent two requests to the token endpoint. The per-case verdicts (FAIL, FAIL and PASS) and the counts of recorded policy violations (4, 4 and 0) matched 0.18.3.

## The rewritten callback server

The saved logs show the new callback server starting in the two recorded F-08 full-CLI cases on both releases. No case of this bench sends an authorization code to it: the ten full-CLI cases of the shared series sign in with `--client-credentials` or `--device-code`, and the F-08 procedure stops the client once the browser address is recorded; the F-08 control case records no address and exits on its own. How the rewritten server receives and handles a code was not measured.

## Limits

The evidence covers the saved default-scenario repetitions on Windows with Node 24.20.0 and undici 7.30.5, the dependency tree of the 0.18.3 run. That tree still holds express 4.22.3, which neither release declares or imports; a clean install of either release was not run. The `--instructions-file` option, the -32602 answer and the byte order mark change were not measured. The standard input watch, cookie handling and the `--header-command` and `--no-oauth` options were measured on earlier releases and were not repeated. The `--header-command-timeout` option and the other optional flags of earlier releases, the entry points that run without OAuth, an HTTP server URL on the IPv6 loopback address, the sign-in fallback after a refused refresh, modern response-stream cancellation, sign-in midway through a session and the pending-browser-tab limit were outside this comparison. npm provenance attestations were not verified; each tarball is tied to its commit by the registry gitHead matching the tag. The published CVE version ranges were outside the assessment.

[Machine-readable summary](SUMMARY.json) · [File manifest](MANIFEST.json)
