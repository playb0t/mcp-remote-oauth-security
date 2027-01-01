The observations for all seven original records were retained in the repeated default scenarios on mcp-remote 0.21.2, 0.21.3 and 0.21.4.

# mcp-remote 0.21.2, 0.21.3 and 0.21.4 assessment

1 January 2027. Research by Alex Gercog. This assessment compares a saved run of each release with the saved run of the release before it, starting from the [0.21.1 assessment](../research-2026-12-30/README.md). Two independent readbacks checked the packages, the procedures and the saved results; neither ran the bench. F-04 and F-11 retain their hardening classification.

## Releases

npm published 0.21.2 on 31 December 2026 at 15:06:09 UTC, and 0.21.3 and 0.21.4 on 1 January 2027 at 01:14:57 and 02:19:12 UTC. Registry integrity matched for all three tarballs, and each registry gitHead matches its tag. Each release carries one change.

- **0.21.2** takes a client secret that holds a quote or a backslash from the environment as it was set. When the text given to `--static-oauth-client-info` is itself a JSON object, the value of an environment variable substituted into it is now escaped for a JSON string before the text is parsed. [Release](https://github.com/punkpeye/mcp-remote/releases/tag/v0.21.2) · [Upstream change](https://github.com/punkpeye/mcp-remote/pull/437) · [Tag comparison](https://github.com/punkpeye/mcp-remote/compare/v0.21.1...v0.21.2)
- **0.21.3** replaces a repeated header whose name differs only in case. A header read from `--header`, from `--header-file` or from the output of `--header-command` now removes one set earlier under the same name in another case before it is stored. [Release](https://github.com/punkpeye/mcp-remote/releases/tag/v0.21.3) · [Upstream change](https://github.com/punkpeye/mcp-remote/pull/438) · [Tag comparison](https://github.com/punkpeye/mcp-remote/compare/v0.21.2...v0.21.3)
- **0.21.4** recognizes a refused request in two more forms. The check that reads an answer as unauthorized now also takes an SSE transport error with code 401 and a plain error whose text begins `Error POSTing to endpoint (HTTP 401)`; the pull request names the message shown with `--no-oauth` as the purpose. [Release](https://github.com/punkpeye/mcp-remote/releases/tag/v0.21.4) · [Upstream change](https://github.com/punkpeye/mcp-remote/pull/439) · [Tag comparison](https://github.com/punkpeye/mcp-remote/compare/v0.21.3...v0.21.4)

All twelve helper bodies compared are byte-identical in 0.21.1 and in each of the three releases. Every release changes the first-party section `src/lib/utils.ts` and the version string, and 0.21.3 also changes `src/lib/header-command.ts`. In a plain comparison of the published files the main bundle gains 16 lines and loses 6 in 0.21.2, 15 and 6 in 0.21.3, and 3 and 2 in 0.21.4. `dist/proxy.js` and `dist/client.js` differ from the release before only in the name of the main bundle file they import. The bundled MCP SDK client and core stay at 2.4.0, and on every step `package.json` differs in the version field only. The 0.21.2 package also changes its README. The saved release notes and pull requests of the three releases name none of the five published CVE records.

## Recorded observations

All 22 paired series completed with exit code 0 on each release: sixteen against the package and six bench self-checks. On every step the recorded verdicts matched the release before case by case, so they match 0.21.1 on all three. PASS, FAIL and INCONCLUSIVE refer to the bench criteria for each case.

| Record | Evidence on the three releases | Boundary |
| --- | --- | --- |
| F-01 | The verdicts matched for all 18 cases in the shared comparison series. | The series covers the repeated default cases. |
| F-02 | On each release the shared series returned 13 PASS, 2 FAIL and 3 INCONCLUSIVE. The two supplementary series returned 2 FAIL and 1 INCONCLUSIVE, and 2 FAIL and 1 PASS, respectively. | These counts describe the three stored series. |
| F-04 | The component verdict remained FAIL. The environment pair and three registration checks matched. | The hardening classification remains in place. |
| F-08 | Two full-CLI cases recorded an event and the control case recorded none. The recorded addresses and the request lists matched after normalization. With process ids and ports also masked, the loopback stderr tail on 0.21.2 holds two lines fewer than on 0.21.1; the link-local and control tails matched. On 0.21.3 and 0.21.4 all three tails matched the release before. | The component result retains its fixture limitation. |
| F-09 | The repeat recorded the same successful write and read under one OS principal. | The observation covers the same-principal case. |
| F-10 | The two metadata redirect cases retained their outcomes. In the same-origin control the second origin again received no request. | The result covers the three recorded comparison cases. |
| F-11 | All four rows of the original transport procedure matched after normalization. No cross-origin Bearer transfer was observed in those rows. | The hardening classification remains in place. The result covers the tested transport. |

The comparison counts a series as matching only when both runs hold a result for it. All 22 series hold one on both sides of every step. On each step sixteen summaries, the last line each series saved, are identical to the release before as saved. Four more, the environment pair and the three registration checks, are equal apart from the release number they carry. The two original procedures, F-08 and F-11, differ in ports, version strings and other run-specific values and are compared after normalization in the table.

## The shared series, byte for byte

The standard output that the shared comparison series saved, one line per case, is byte-identical on 0.21.1 and on each of the three releases.

## The stderr tail in F-08

As on 30 December, the procedure stops the client as soon as the launch record appears, looking for the record every 50 ms, and keeps the last 2,500 characters of stderr. On 0.21.2 the loopback tail holds 15 lines against 17 on 0.21.1. The two lines it no longer holds are `Authentication required. Initializing auth...` and `Authentication required. Waiting for authorization...`, the same two lines that the tail gained on 0.20.1. The link-local tail holds 17 lines on both and the control tail 32 on both. On 0.21.3 and 0.21.4 the three tails hold 15, 17 and 32 lines and equal the release before once process ids and ports are masked. The outcomes, the recorded addresses and the request lists are equal on every step. The time at which each line appeared was not recorded.

## Proactive refresh in cache-r4-scope

This series exercises the provider's proactive refresh path. On each release each of the three cases sent two requests to the token endpoint. The per-case verdicts (FAIL, FAIL and PASS) and the counts of recorded policy violations (4, 4 and 0) matched 0.21.1.

## Limits

The evidence covers the saved default-scenario repetitions on Windows with Node 24.20.0 and undici 7.30.5, the dependency tree of the 0.19.1 run; a clean install of none of the three releases was run. The three changes were not measured: the procedure holds no case of its own for the escaped secret of 0.21.2, for the repeated header of 0.21.3 or for the 401 answer over SSE of 0.21.4. The 0.21.3 pull request says that configurations without a repeated header keep their credential cache key; what the change does to the key of a configuration with one was not measured. The four changes of 0.20.1 to 0.21.1 and the four changes of 0.20.0 remain unmeasured as on 30 December, and so do the refresh lease under contention, `--client-metadata-url` validation, the handling of an authorization code by the callback server, the `--instructions-file` option, the -32602 answer and the byte order mark change. The standard input watch, cookie handling and the `--header-command` and `--no-oauth` options were measured on earlier releases and were not repeated. The `--header-command-timeout` option and the other optional flags of earlier releases, the entry points that run without OAuth, an HTTP server URL on the IPv6 loopback address, the sign-in fallback after a refused refresh, modern response-stream cancellation, sign-in midway through a session and the pending-browser-tab limit were outside this comparison. npm provenance attestations were not verified; each tarball is tied to its commit by the registry gitHead matching the tag. The published CVE version ranges were outside the assessment.

[Machine-readable summary](SUMMARY.json) · [File manifest](MANIFEST.json)
