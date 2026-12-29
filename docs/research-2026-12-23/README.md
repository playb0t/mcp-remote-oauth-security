The observations for all seven original records were retained in the repeated default scenarios on mcp-remote 0.19.1.

# mcp-remote 0.19.1 assessment

23 December 2026. Research by Alex Gercog. This assessment compares a saved run of the release with the [0.18.4 and 0.19.0 assessment](../research-2026-12-17/README.md). Two independent readbacks checked the package, the procedures and the saved results; neither ran the bench. F-04 and F-11 retain their hardening classification.

## Release

npm published 0.19.1 on 23 December 2026 at 02:43:15 UTC. Registry integrity matched the tarball, and the registry gitHead matches the tag.

The release carries two changes.

- **Refresh lease.** A lease is written whole to a temporary file and hard-linked into place, so the lease file appears with its contents. Where the temporary file or the link fails for a reason other than an existing lease, the release creates the lease as 0.19.0 did. The writer reads its lease back, looking up to five times, and a stale lease is deleted only while its one-time value still matches. [Upstream change](https://github.com/punkpeye/mcp-remote/pull/428)
- **Client metadata URL.** A `--client-metadata-url` value is ignored with a warning when it carries a username, a password, a fragment or `.` and `..` path segments. [Upstream change](https://github.com/punkpeye/mcp-remote/pull/425)

[Release](https://github.com/punkpeye/mcp-remote/releases/tag/v0.19.1) · [Tag comparison](https://github.com/punkpeye/mcp-remote/compare/v0.19.0...v0.19.1)

All twelve helper bodies compared are byte-identical in 0.19.0 and 0.19.1. The main bundle changes in two first-party sections, `src/lib/mcp-auth-config.ts` and `src/lib/utils.ts`, and in the version string: 32 lines added and 8 removed. The bundled MCP SDK client and core stay at 2.4.0. The release note and the two pull requests name none of the five published CVE records.

## Recorded observations

All 22 paired series completed with exit code 0: sixteen against the package and six bench self-checks. The recorded verdicts matched 0.19.0 case by case. PASS, FAIL and INCONCLUSIVE refer to the bench criteria for each case.

| Record | Evidence on 0.19.1 | Boundary |
| --- | --- | --- |
| F-01 | The verdicts matched for all 18 cases in the shared comparison series. | The series covers the repeated default cases. |
| F-02 | The shared series returned 13 PASS, 2 FAIL and 3 INCONCLUSIVE. The two supplementary series returned 2 FAIL and 1 INCONCLUSIVE, and 2 FAIL and 1 PASS, respectively. | These counts describe the three stored series. |
| F-04 | The component verdict remained FAIL. The environment pair and three registration checks matched. | The hardening classification remains in place. |
| F-08 | Two full-CLI cases recorded an event and the control case recorded none. The recorded addresses and the request lists matched after normalization. With process ids and ports also masked, the loopback stderr tail matched 0.19.0, the link-local tail holds one more line of the same log, and the control tail starts one character later. | The component result retains its fixture limitation. |
| F-09 | The repeat recorded the same successful write and read under one OS principal. | The observation covers the same-principal case. |
| F-10 | The two metadata redirect cases retained their outcomes. In the same-origin control the second origin again received no request. | The result covers the three recorded comparison cases. |
| F-11 | All four rows of the original transport procedure matched after normalization. No cross-origin Bearer transfer was observed in those rows. | The hardening classification remains in place. The result covers the tested transport. |

The comparison counts a series as matching only when both runs hold a result for it. All 22 series hold one on both sides. Twenty summaries, the last line each series saved, are equal as saved, four of them apart from the release number in the series name; the two original procedures, F-08 and F-11, differ in ports and version strings and are compared after normalization in the table.

## The stderr tail in F-08

The [17 December assessment](../research-2026-12-17/README.md) left open why the link-local tail on 0.19.0 lacked three lines of the 0.18.3 tail. The procedure offers an explanation that fits the records. It stops the client as soon as the launch record appears, looking for the record every 50 ms, and keeps the last 2,500 characters of stderr; the three link-local tails are shorter than that, so each holds all the client printed. Before the stop the client had printed 17 lines of the same log on 0.18.3, 14 on 0.19.0 and 15 on 0.19.1. The outcomes, the recorded addresses and the request lists are equal on all three. The time at which each line appeared was not recorded.

## Proactive refresh in cache-r4-scope

This series exercises the provider's proactive refresh path. Each of the three cases again sent two requests to the token endpoint. The per-case verdicts (FAIL, FAIL and PASS) and the counts of recorded policy violations (4, 4 and 0) matched 0.19.0. The series refreshes a token in one process, so the lease that the release rewrites was never contended.

## Limits

The evidence covers the saved default-scenario repetitions on Windows with Node 24.20.0 and undici 7.30.5, the dependency tree of the 0.18.3 run; a clean install of the release was not run. The two changes of the release were not measured: no case sets two processes to contend for one lease, and no case sets `--client-metadata-url`. How the callback server handles an authorization code, the `--instructions-file` option, the -32602 answer and the byte order mark change remain unmeasured, as on 17 December. The standard input watch, cookie handling and the `--header-command` and `--no-oauth` options were measured on earlier releases and were not repeated. The `--header-command-timeout` option and the other optional flags of earlier releases, the entry points that run without OAuth, an HTTP server URL on the IPv6 loopback address, the sign-in fallback after a refused refresh, modern response-stream cancellation, sign-in midway through a session and the pending-browser-tab limit were outside this comparison. npm provenance attestations were not verified; the tarball is tied to its commit by the registry gitHead matching the tag. The published CVE version ranges were outside the assessment.

[Machine-readable summary](SUMMARY.json) · [File manifest](MANIFEST.json)
