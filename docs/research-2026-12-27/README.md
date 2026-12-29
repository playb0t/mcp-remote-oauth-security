The observations for all seven original records were retained in the repeated default scenarios on mcp-remote 0.20.0.

# mcp-remote 0.20.0 assessment

27 December 2026. Research by Alex Gercog. This assessment compares a saved run of the release with the [0.19.1 assessment](../research-2026-12-23/README.md). Two independent readbacks checked the package, the procedures and the saved results; neither ran the bench. F-04 and F-11 retain their hardening classification.

## Release

npm published 0.20.0 on 26 December 2026 at 23:15:05 UTC. Registry integrity matched the tarball, and the registry gitHead matches the tag.

The release carries four changes.

- **Kerberos sign-in.** The new `--negotiate` and `--negotiate-spn` options answer a 401 that offers `Negotiate` with a ticket from the optional `kerberos` package. In the published bundle the wrapper is installed only when `--negotiate` is set. It leaves requests to other origins, and requests that already carry an Authorization header, as they are. After the first such challenge it sends a ticket with later requests to that origin in advance. [Upstream change](https://github.com/punkpeye/mcp-remote/pull/429)
- **Session end on exit.** On shutdown the proxy asks the remote server to end the session, when the transport holds one, and waits up to 1.5 seconds before it closes the transport. From then on the provider starts no token refresh and no sign-in; a refresh already under way is waited for. [Upstream change](https://github.com/punkpeye/mcp-remote/pull/430)
- **Connection probe.** In the `http-first` and `http-only` strategies the one-off client that tests for Streamable HTTP now ends its session, when it holds one, waiting up to 5 seconds, and closes once it has connected. [Upstream change](https://github.com/punkpeye/mcp-remote/pull/431)
- **Notification stream.** When the SDK gives up reconnecting the notification stream of a Streamable HTTP session, the proxy tries to reopen it after 5 seconds and then at doubling intervals of up to 30 seconds, for as long as the server cannot be reached or answers 409, 429 or a 5xx status. [Upstream change](https://github.com/punkpeye/mcp-remote/pull/432)

[Release](https://github.com/punkpeye/mcp-remote/releases/tag/v0.20.0) · [Tag comparison](https://github.com/punkpeye/mcp-remote/compare/v0.19.1...v0.20.0)

All twelve helper bodies compared are byte-identical in 0.19.1 and 0.20.0. The main bundle adds one first-party section, `src/lib/negotiate.ts`, and changes three, `src/lib/coordination.ts`, `src/lib/node-oauth-client-provider.ts` and `src/lib/utils.ts`, and the version string: 191 lines added and 13 removed. `dist/proxy.js` changes in 6 added and 4 removed lines, `dist/client.js` in 3 and 2; in each file one added and one removed line is the import of the renamed bundle file. The bundled MCP SDK client and core stay at 2.4.0, and `package.json` differs in the version field only. The release note and the four pull requests name none of the five published CVE records.

## Recorded observations

All 22 paired series completed with exit code 0: sixteen against the package and six bench self-checks. The recorded verdicts matched 0.19.1 case by case. PASS, FAIL and INCONCLUSIVE refer to the bench criteria for each case.

| Record | Evidence on 0.20.0 | Boundary |
| --- | --- | --- |
| F-01 | The verdicts matched for all 18 cases in the shared comparison series. | The series covers the repeated default cases. |
| F-02 | The shared series returned 13 PASS, 2 FAIL and 3 INCONCLUSIVE. The two supplementary series returned 2 FAIL and 1 INCONCLUSIVE, and 2 FAIL and 1 PASS, respectively. | These counts describe the three stored series. |
| F-04 | The component verdict remained FAIL. The environment pair and three registration checks matched. | The hardening classification remains in place. |
| F-08 | Two full-CLI cases recorded an event and the control case recorded none. The recorded addresses and the request lists matched after normalization. With process ids and ports also masked, the loopback stderr tail holds two lines fewer than on 0.19.1, the link-local tail holds the same two lines more, and the control tail starts one character earlier. | The component result retains its fixture limitation. |
| F-09 | The repeat recorded the same successful write and read under one OS principal. | The observation covers the same-principal case. |
| F-10 | The two metadata redirect cases retained their outcomes. In the same-origin control the second origin again received no request. | The result covers the three recorded comparison cases. |
| F-11 | All four rows of the original transport procedure matched after normalization. No cross-origin Bearer transfer was observed in those rows. | The hardening classification remains in place. The result covers the tested transport. |

The comparison counts a series as matching only when both runs hold a result for it. All 22 series hold one on both sides. Twenty summaries, the last line each series saved, are equal as saved, four of them apart from the release number in the series name; the two original procedures, F-08 and F-11, differ in ports, version strings and other run-specific values and are compared after normalization in the table.

## One request fewer in the control case

In the shared series the control case `resource-bearer-legitimate` recorded 11 requests on 0.20.0 and 12 on 0.19.1. The request absent on 0.20.0 is a `GET /mcp` carrying the Bearer token. On 0.19.1 it stood between the second and the third `POST /mcp` that carried the token. The other eleven requests are the same in order, address and authorization scheme. The verdict of the case is PASS on both releases with no policy violation recorded. The other 26 cases of the four case series recorded the same number of requests on both releases.

The cases of this series that open a connection run with the `http-only` strategy; the control case among them starts the published CLI, where the probe is used. The release closes the probe once it has connected, and a probe closed before it requests its event stream sends no `GET /mcp`, which fits the absent request. No case of the run isolates that change, so the link rests on the code read beside the trace.

## The stderr tail in F-08

As on 23 December, the procedure stops the client as soon as the launch record appears, looking for the record every 50 ms, and keeps the last 2,500 characters of stderr. The two tails that recorded an event are shorter than that, so each holds all the client printed: 15 lines in the loopback case and 17 in the link-local case on 0.20.0, against 17 and 15 on 0.19.1. The lines that moved are the same two lines of the same log, `Authentication required. Initializing auth...` and `Authentication required. Waiting for authorization...`. The control tail fills the window on both releases, with 32 lines each, and its left edge moved by one character. The outcomes, the recorded addresses and the request lists are equal on both. The time at which each line appeared was not recorded.

## Proactive refresh in cache-r4-scope

This series exercises the provider's proactive refresh path, which the release now skips once shutdown has begun. Each of the three cases again sent two requests to the token endpoint. The per-case verdicts (FAIL, FAIL and PASS) and the counts of recorded policy violations (4, 4 and 0) matched 0.19.1. The series does not observe what the provider does during shutdown.

## Limits

The evidence covers the saved default-scenario repetitions on Windows with Node 24.20.0 and undici 7.30.5, the dependency tree of the 0.19.1 run; a clean install of the release was not run. The four changes of the release were not measured. No case sets `--negotiate` or `--negotiate-spn`. No case observes the session end or the provider during shutdown, and no request with the DELETE method appears in the records. No case isolates the closing of the connection probe, and none drops the notification stream. The refresh lease under contention and `--client-metadata-url` validation remain unmeasured, as on 23 December. So do the handling of an authorization code by the callback server, the `--instructions-file` option, the -32602 answer and the byte order mark change. The standard input watch, cookie handling and the `--header-command` and `--no-oauth` options were measured on earlier releases and were not repeated. The `--header-command-timeout` option and the other optional flags of earlier releases, the entry points that run without OAuth, an HTTP server URL on the IPv6 loopback address, the sign-in fallback after a refused refresh, modern response-stream cancellation, sign-in midway through a session and the pending-browser-tab limit were outside this comparison. npm provenance attestations were not verified; the tarball is tied to its commit by the registry gitHead matching the tag. The published CVE version ranges were outside the assessment.

[Machine-readable summary](SUMMARY.json) · [File manifest](MANIFEST.json)
