<p align="center">
  <img src="assets/mcp-remote-trust-boundaries.png"
       alt="Stylized OAuth trust-boundary cover for mcp-remote security research"
       width="100%">
</p>

<h1 align="center">mcp-remote OAuth Trust-Boundary Security Advisories</h1>

<p align="center">
  <strong>Five published CVE records, all scored by CISA-ADP, up to 9.8 Critical.<br>
  In the 1 January 2027 runs, the observations for all seven original records were retained in the repeated default scenarios on mcp-remote <code>0.21.2</code>, <code>0.21.3</code> and <code>0.21.4</code>.</strong>
</p>

<p align="center">
  <a href="#advisory-index"><img alt="CVE records" src="https://img.shields.io/badge/CVE_records-5-b91c1c"></a>
  <a href="#advisory-index"><img alt="CISA-ADP score" src="https://img.shields.io/badge/CISA--ADP-up_to_9.8_Critical-f59e0b"></a>
  <a href="docs/research-2027-01-01/README.md"><img alt="Default scenarios assessed" src="https://img.shields.io/badge/default_scenarios-0.21.4_(1_Jan_2027)-8b5cf6"></a>
  <a href="CORRECTIONS.md"><img alt="Latest release" src="https://img.shields.io/badge/release-v1.0.2-58a6ff"></a>
  <a href="https://playb0t.com"><img alt="Impact record" src="https://img.shields.io/badge/impact_record-playb0t.com-0f766e"></a>
</p>

<p align="center">
  <a href="docs/research-2026-10-09/RESEARCH_DOSSIER.md">Research dossier, 9 October 2026</a> ·
  <a href="docs/research-2026-10-15/README.md">0.15.1 follow-up, 15 October 2026</a> · <a href="docs/research-2026-11-03/README.md">0.15.2 / 0.16.0 follow-up, 3 November 2026</a> · <a href="docs/research-2026-11-07/README.md">0.16.3 / 0.16.4 / 0.16.5 follow-up, 7 November 2026</a> · <a href="docs/research-2026-11-14/README.md">0.16.6 assessment, 14 November 2026</a> · <a href="docs/research-2026-11-19/README.md">0.16.7 assessment, 19 November 2026</a> · <a href="docs/research-2026-11-07-v2/README.md">Procedure v2 and seven-version backfill, 7 November 2026</a> ·
  <a href="docs/research-2026-11-27/README.md">0.17.1 default-scenario assessment, 27 November 2026</a> ·
  <a href="docs/research-2026-11-29/README.md">0.17.2 default-scenario assessment, 29 November 2026</a> ·
  <a href="docs/research-2026-12-04-0173/README.md">0.17.3 static package assessment, 4 December 2026</a> ·
  <a href="docs/research-2026-12-04/README.md">0.17.4 default-scenario assessment, 4 December 2026</a> ·
  <a href="docs/research-2026-12-07-0175/README.md">0.17.5 static package assessment, 7 December 2026</a> ·
  <a href="docs/research-2026-12-07/README.md">0.18.0 default-scenario assessment, 7 December 2026</a> ·
  <a href="docs/research-2026-12-09-0181/README.md">0.18.1 static package assessment, 9 December 2026</a> ·
  <a href="docs/research-2026-12-09/README.md">0.18.1 default-scenario assessment, 9 December 2026</a> ·
  <a href="docs/research-2026-12-11/README.md">Cookie store and launch options on 0.18.1 and 0.18.0, 11 December 2026</a> ·
  <a href="docs/research-2026-12-12-0182/README.md">0.18.2 static package assessment, 12 December 2026</a> ·
  <a href="docs/research-2026-12-12/README.md">0.18.3 default-scenario assessment, 12 December 2026</a> ·
  <a href="docs/research-2026-12-12-stdin-watch/README.md">Standard input watch of 0.18.3 on Windows, 12 December 2026</a> ·
  <a href="docs/research-2026-12-17/README.md">0.18.4 and 0.19.0 default-scenario assessment, 17 December 2026</a> ·
  <a href="docs/research-2026-12-22-f01-versions/README.md">F-01 across 0.1.32 to 0.19.0, release by release, 22 December 2026</a> ·
  <a href="docs/research-2026-12-23/README.md">0.19.1 default-scenario assessment, 23 December 2026</a> ·
  <a href="docs/research-2026-12-27/README.md">0.20.0 default-scenario assessment, 27 December 2026</a> ·
  <a href="docs/research-2026-12-30/README.md">0.20.1, 0.20.2, 0.21.0 and 0.21.1 default-scenario assessment, 30 December 2026</a> ·
  <a href="docs/research-2027-01-01/README.md">0.21.2, 0.21.3 and 0.21.4 default-scenario assessment, 1 January 2027</a> ·
  <a href="https://github.com/playb0t/mcp-host-matrix">MCP Host Matrix, 25 October 2026</a> ·
  <a href="#advisory-index">Advisory index</a> ·
  <a href="https://playb0t.com">Impact ledger</a>
</p>

## Research update: 1 January 2027

The observations for all seven original records were retained in the repeated default scenarios on mcp-remote 0.21.2, published on 31 December, and on 0.21.3 and 0.21.4, published on 1 January. Each release carries one change: 0.21.2 escapes an environment value substituted into a JSON `--static-oauth-client-info` argument, 0.21.3 replaces a repeated header whose name differs only in case, and 0.21.4 reads two more forms of a 401 answer as unauthorized. The procedure holds no case of its own for any of the three, so none was measured. All twelve helper bodies compared are byte-identical to 0.21.1. The saved release notes and pull requests name none of the five published CVE records. [Assessment, results and limits](docs/research-2027-01-01/README.md).

## Research update: 30 December 2026

The observations for all seven original records were retained in the repeated default scenarios on mcp-remote 0.20.1, 0.20.2, 0.21.0 and 0.21.1, all published on 29 December. Three of the releases change what the proxy does when the server replaces a session: 0.20.1 repeats refused requests on the new session, 0.20.2 repeats resource subscriptions and the log level there, and 0.21.1 closes the notification stream of the old one. In the modern protocol mode over HTTP, 0.21.0 copies tool arguments marked with `x-mcp-header` into `Mcp-Param-` request headers. The saved records hold no replaced session, and the fixtures define no tool, so none of the four changes was measured. All twelve helper bodies compared are byte-identical to 0.20.0. The four release notes name none of the five published CVE records. [Assessment, results and limits](docs/research-2026-12-30/README.md).

## Research update: 27 December 2026

The observations for all seven original records were retained in the repeated default scenarios on mcp-remote 0.20.0, published on 26 December. The release adds the `--negotiate` and `--negotiate-spn` options for Kerberos sign-in, ends the remote session on shutdown, closes the connection probe once it has connected and tries to reopen the notification stream once the SDK stops reconnecting it. The run set neither option and has no case that isolates the other three changes. All twelve helper bodies compared are byte-identical to 0.19.1. The release note names none of the five published CVE records. [Assessment, results and limits](docs/research-2026-12-27/README.md).

## Research update: 23 December 2026

The observations for all seven original records were retained in the repeated default scenarios on mcp-remote 0.19.1, published on 23 December. The release changes how a refresh lease is written and which `--client-metadata-url` values are accepted; no case sets two processes to contend for one lease and no case sets `--client-metadata-url`, so neither change was measured. All twelve helper bodies compared are byte-identical to 0.19.0. The release note names none of the five published CVE records. [Assessment, results and limits](docs/research-2026-12-23/README.md).

## F-01 release by release: 22 December 2026

The published evidence for CVE-2026-51994 is brought into one table. The request path was observed at run time in 77 of the 84 stable releases from 0.1.32 to 0.19.0. In the other seven, 0.16.8 and 0.17.0 among them, the compared functions on the path are byte-identical to a release that ran. For this path the evidence-supported interval is `>=0.1.32, <=0.19.0`. The official records keep their published text and ranges. [Table, comparison data and limits](docs/research-2026-12-22-f01-versions/README.md).

## Research update: 17 December 2026

The observations for all seven original records were retained in the repeated default scenarios on mcp-remote 0.18.4 and 0.19.0, both published on 17 December. 0.18.4 moves the OAuth callback server from express to `node:http` and drops express from the runtime dependencies; 0.19.0 adds the `--instructions-file` option. The bench saw the new callback server start and sends it no authorization code, so how it handles a code was not measured. Neither release note names any of the five published CVE records. [Assessment, results and limits](docs/research-2026-12-17/README.md).

## Research update: 12 December 2026

The observations for all seven original records were retained in the repeated default scenarios on mcp-remote 0.18.3. Two releases appeared on 11 December. 0.18.2 raises the lower bounds of express and undici and changes no code of the package; the [0.18.2 static package assessment](docs/research-2026-12-12-0182/README.md) covers it. 0.18.3 adds an exit for a host that closes standard input during a pending sign-in. Outside the version line its main bundle is byte-identical to 0.18.1. The run used undici 7.30.5 to meet the new bound, while the 0.18.1 baseline was recorded with 7.30.0. Neither release note names any of the five published CVE records. [Assessment, results and limits](docs/research-2026-12-12/README.md).

## Standard input watch: 12 December 2026

The exit that 0.18.3 adds was measured separately with the full CLI. On Linux under WSL2 the proxy exited with code 0 when its standard input was closed during a pending sign-in, and a second instance then requested its own browser launch. On Windows the watch did not start: the process stayed, as on 0.18.1, and a second instance logged that another instance was running the sign-in and requested no launch. The release starts the watch only when Node's FIFO or socket predicate is true for standard input, and on Windows Node answers false for both. This is a separate record about one release and adds no verdict to the seven original records. [Runs, procedures and limits](docs/research-2026-12-12-stdin-watch/README.md).

## Research update: 11 December 2026

Cookie handling and the `--header-command` and `--no-oauth` options were measured on mcp-remote 0.18.1 and 0.18.0 with the full CLI against loopback fixtures. On the pair of paths tested, 0.18.1 sent both cookies that share a name, as its release note says; on 0.18.0 only the cookie set second arrived. In both versions a cookie went back only to the origin that set it, a redirect to another origin was not followed, and `--no-oauth` started no sign-in after a 401 answer. A header from `--header-command` stayed on the MCP server's origin. In this fixture a header set with `--header` reached the authorization server's origin on one metadata request per sign-in, which extends the [static Bearer comparison of 9 November](docs/research-2026-11-09-static-bearer/README.md) to these two releases. The run is a separate profile and adds no verdict to the seven original records. [Run, results and limits](docs/research-2026-12-11/README.md).

## Research update: 9 December 2026

The observations for all seven original records were retained in the repeated default scenarios on mcp-remote 0.18.1. The release of 8 December changes the cookie store. Apart from the version string and the generated bundle filename, the rest of the published code is byte-identical to 0.18.0. No fixture of the run sends a Set-Cookie header, so the changed cookie handling did not run, and cookie handling remained unmeasured in that run. The [run of 11 December](docs/research-2026-12-11/README.md) measured it. The release note names none of the five published CVE records. [Assessment, results and limits](docs/research-2026-12-09/README.md). The [0.18.1 static package assessment](docs/research-2026-12-09-0181/README.md) covers the package comparison.

## Research update: 7 December 2026

The observations for all seven original records were retained in the repeated default scenarios on mcp-remote 0.18.0. The [0.17.5 static package assessment](docs/research-2026-12-07-0175/README.md) covers the preceding release. 0.18.0 adds the `--header-command` and `--no-oauth` options; the run set neither, and both remained unmeasured in that run. The [run of 11 December](docs/research-2026-12-11/README.md) measured both. [Assessment, results and limits](docs/research-2026-12-07/README.md).

## Research update: 4 December 2026

The observations for all seven original records were retained in the repeated default scenarios on mcp-remote 0.17.4. The [0.17.3 static package assessment](docs/research-2026-12-04-0173/README.md) covers the preceding release. The cache-r4-scope series exercised proactive refresh and left the new SDK sign-in fallback unmeasured. [Assessment, results and limits](docs/research-2026-12-04/README.md).

## Research update: 29 November 2026

The observations for all seven original records were retained in the repeated default scenarios on mcp-remote 0.17.2. The release is one upstream commit: the proxy now answers the client with an error when a response stream ends before the answer. [Assessment, results and limits](docs/research-2026-11-29/README.md).

## Research update: 27 November 2026

The observations for all seven original records were retained in the repeated default scenarios on mcp-remote 0.17.1. In a separate refresh series, requests per case rose from one to two after HTTP 400 `invalid_request`, with the same recipient and credential types. [Assessment, results and limits](docs/research-2026-11-27/README.md).

## Research update: 19 November 2026

All seven original findings remain in their recorded states and evidence classes on mcp-remote 0.16.7. The eleven credential-destination scenarios retain 9 PASS / 2 FAIL, and the initial/cache-r2/cache-r3 counts match 0.16.6, including the known fixture/postcondition errors. The release separates cache namespaces by expanded header value and retains portless loopback registrations. In a parser-to-provider control with B metadata supplied directly, the retained registration permits B to receive the client secret and refresh token assigned to A; the wrong-port control removes it on both versions. Both F-11 transport repeats observe no cross-origin Bearer transfer; F-04 and F-11 retain their hardening classifications. [Results, redacted traces and limits](docs/research-2026-11-19/README.md). The [full-CLI addendum](docs/research-2026-11-19/FULL-CLI-ADDENDUM.md) confirms actual discovery, refresh credential receipt at B and a returned MCP initialize result for the portless 0.16.7 case. Its missing query channel is explicitly qualified: three direct FAIL and four INCONCLUSIVE.

## Static-header update: 9 November 2026

In the static Bearer profile, published CLI 0.14.3 and 0.16.5 followed 401-selected metadata to a second loopback origin and, after the MCP POST was challenged, repeated the metadata requests carrying the configured Bearer. The no-resource_metadata controls did not contact the selected endpoints. [Two-version static-header results](docs/research-2026-11-09-static-bearer/README.md) are separate from earlier client-credentials profiles and do not change official CVE ranges.

## Vendor response: WinCC OA, 9 November 2026

WinCC OA revised its assessment of CVE-2026-51995, published v1.5.3 documentation and closed issue #40 after release. The bridge remains pinned to 0.14.3 until a verified upstream fix; **this vendor-case closure does not mean mcp-remote is fixed**. [Vendor statements, release and limits](docs/vendor-responses/winccoa-2026-11-09/README.md).

## Executive summary

`mcp-remote` bridges stdio-only MCP clients to remote MCP servers and runs OAuth discovery on their behalf. That makes remote-server metadata a security boundary: a server-selected URL, redirect or credential destination must not become trusted because it appeared during discovery.

Seven advisories document the review of the release current at disclosure, `0.1.38`: two localhost-canary reproductions, three bounded source reviews, two hardening records corrected in `v1.0.1`. The private report went to the maintainer on 17 February 2026; the public disclosure followed on 31 July after no acknowledgement; MITRE published five CVE records on 24 September 2026, and CISA-ADP scored all five. On 9 October 2026 the published `0.14.3` CLI, run in full in three local stdio scenarios, reproduced the F-01 / F-02 request path, HTTP 302 redirect included, and the discovery helpers executed in all 58 stable releases from `0.1.32` to `0.14.3`. Between the private report and 7 October 2026 npm served 19,060,907 downloads of the package. The five follow-up releases `0.16.1` to `0.16.5` do not name the five records or announce a release addressing them; the ten selected first-party helpers are unchanged in the source comparisons, and `0.16.5` was compared in source/distribution and run through the original procedure, with all three CLI attempts stopping at its unchanged assertion. Release `0.16.6` of 11 November constrained credential-bearing grant redirects. Release `0.16.7` of 19 November names none of the five research records; in the 19 November runs all seven original findings remain in their recorded evidence classes. Its two cache changes are measured in the [0.16.7 assessment](docs/research-2026-11-19/README.md), including the separately bounded portless-registration path. On 14 October 2026 the maintainer published four releases, `0.14.4` through `0.15.1`; none of them names a record. On 15 October the 9 October procedure was repeated on `0.15.1`. It recorded the same F-01 / F-02 request paths. In the full trace it also recorded a token request, carrying an Authorization header, to the authorization server named by the server's own metadata, as it does in `0.14.3` runs under the same environment.

From 7 November 2026, [procedure v2](docs/research-2026-11-07-v2/README.md) is the primary local regression procedure. It checks credentials against a predeclared issuer and receiver policy after the trace is settled, with OAuth client authentication separate from resource Bearer. The seven-version backfill preserves the original procedure and its stops, and records execution outcomes separately from credential-destination verdicts.

[Methodology](METHODOLOGY.md) · [Disclosure timeline](TIMELINE.md) · [Corrections](CORRECTIONS.md) · [Trust-boundary map](assets/mcp-remote-trust-boundary-map.png)

## Advisory index

The `F-*` identifiers are stable research IDs. Ranges are those of the original advisories; scores are the published **CISA-ADP CVSS 3.1** assessments, reported as published. The research asserts no numeric score of its own, and its evidence classes stay separate from the official severity.

| Advisory | CVE record | CISA-ADP | Relevant versions | Evidence |
|---|---|---|---|---|
| [F-01 · SSRF via unvalidated `resource_metadata` URL](advisories/F-01-resource-metadata-ssrf.md) | [CVE-2026-51994](https://www.cve.org/CVERecord?id=CVE-2026-51994) | 9.1 Critical | `0.1.32–0.1.38` | Local PoC, reverified |
| [F-02 · Blind SSRF via `authorization_servers[]`](advisories/F-02-authorization-server-ssrf.md) | [CVE-2026-51995](https://www.cve.org/CVERecord?id=CVE-2026-51995) | 7.5 High | `0.1.32–0.1.38` | Local PoC, reverified |
| [F-04 · MD5-based storage namespace hardening](advisories/F-04-md5-token-isolation.md) | [CVE-2026-51996](https://www.cve.org/CVERecord?id=CVE-2026-51996) | 9.8 Critical | `0.0.14–0.1.38` | Defense-in-depth / corrected |
| [F-08 · Internal-address validation before browser launch](advisories/F-08-browser-url-validation.md) | [CVE-2026-51997](https://www.cve.org/CVERecord?id=CVE-2026-51997) | 8.8 High | `0.1.16–0.1.38` | Source review |
| [F-09 · OAuth credentials stored in cleartext](advisories/F-09-cleartext-token-storage.md) | — | — | `0.0.11–0.1.38` | Source review |
| [F-10 · Redirect following bypasses one-time URL validation](advisories/F-10-redirect-validation-bypass.md) | — | — | `0.1.32–0.1.38` | Source review |
| [F-11 · Explicit token-origin binding as transport hardening](advisories/F-11-sse-token-origin-scope.md) | [CVE-2026-52001](https://www.cve.org/CVERecord?id=CVE-2026-52001) | 7.5 High | `0.0.18–0.1.38` | Defense-in-depth / corrected |

Each advisory names its CVE record in its Classification block. F-09 and F-10 carry no public record; two further identifiers, CVE-2026-51998 and CVE-2026-51999, remain RESERVED.

<!-- research-2026-10-09 -->
## Research update: 9 October 2026

Researcher: Alex Gercog (playb0t). The [research dossier](docs/research-2026-10-09/RESEARCH_DOSSIER.md) adds three results:

- **Published CLI 0.14.3.** The unchanged CLI completed three local stdio scenarios with 43 HTTP events, a controlled HTTP 302 redirect included: it followed the server-selected `resource_metadata` destination of [F-01](advisories/F-01-resource-metadata-ssrf.md) (CVE-2026-51994) and made the subsequent authorization-server metadata request of [F-02](advisories/F-02-authorization-server-ssrf.md) (CVE-2026-51995). The fixture used `http-only` transport, `client-credentials` mode and synthetic static client information; a real OAuth login and desktop UI were not tested.
- **Release history.** Selected first-party discovery helpers were traced and executed across 58 stable releases, `0.1.32` through `0.14.3`, in 74 integrity-checked archives, recording 290 local HTTP events. The file entered upstream in commit `d20f5958`, published as `0.1.32` on 17 December 2025.
- **Code distribution.** The [distribution map](docs/research-2026-10-09/CODE_DISTRIBUTION.md) records selected code and namespace signatures under 12 other npm names (8 with reference-function matches, 4 namespace-only) and in 8 other Git repositories, inside bundles above the 350 KiB indexing limit of GitHub code search. The [download snapshot](docs/research-2026-10-09/DOWNLOAD_SNAPSHOT_AND_CODE_FOOTPRINT.md) records 19,060,907 npm downloads between 17 February and 7 October 2026.

The selected metadata path is classified as CWE-918 / Missing Defense. These runs establish the recorded request behavior under the stated fixture conditions; they do not by themselves establish disclosure of sensitive information or change the published CVE ranges, and they identify no fixed release.

[Evidence and accounting](docs/research-2026-10-09/EVIDENCE.md) · [Recorded procedures](docs/research-2026-10-09/REPRODUCIBILITY.md) · [Data and checksums](docs/research-2026-10-09/README.md)
<!-- /research-2026-10-09 -->

<!-- research-2026-10-15 -->
## Research update: 15 October 2026

Researcher: Alex Gercog (playb0t). The [0.15.1 follow-up](docs/research-2026-10-15/README.md) repeats the 9 October procedure on the release published the day before.

- **Upstream moved.** On 14 October 2026 the maintainer published `0.14.4`, `0.14.5`, `0.15.0` and `0.15.1` between 18:27 and 22:36 UTC. They are the first releases since `0.14.3` of 21 September. They carry five contributor pull requests and one commit of his own, all on the OAuth callback, the coordination and the credential store. One of them fixes a callback XSS reported by another researcher. No release note, commit or pull request names any of the five records. No fixed release is stated.
- **Published CLI 0.15.1.** The unchanged 9 October procedure ran on the SRI-verified `0.15.1` package. It gave the same three scenario snapshots as `0.14.3`: 43 HTTP events, 15 canary events, a controlled HTTP 302 followed. The client fetched the server-selected `resource_metadata` destination of [F-01](advisories/F-01-resource-metadata-ssrf.md) (CVE-2026-51994) and made the authorization-server metadata request of [F-02](advisories/F-02-authorization-server-ssrf.md) (CVE-2026-51995). The full trace of the run also holds a `POST /token` carrying an `Authorization` header to the loopback canary, the authorization server the server's metadata named. The same event appears in `0.14.3` runs; it sits outside the 9 October snapshot. Twelve runs across the five versions are kept. Three of them were stopped by the procedure's own no-Authorization assertion.
- **Code and SDK.** The ten helper functions behind the five records are byte-identical between `0.14.3` and `0.15.1`. The 24 helper-level checks pass. The bundle still carries `@modelcontextprotocol/client` 2.0.0. The issuer-binding change of client 2.2.0 and the redirect policy of client 2.3.0 are absent from it.

F-08 is confirmed in source only, F-11 in source plus the executed endpoint listener; neither by a full run. A third distinct origin in the redirect chain was not measured. The follow-up establishes that these request paths are present in `0.15.1` under the stated fixture. It does not extend any official affected range, and it identifies no fixed release.

[Follow-up report, data and checksums](docs/research-2026-10-15/README.md)
<!-- /research-2026-10-15 -->

<!-- research-2026-10-25 -->
## Research update: 25 October 2026

Researcher: Alex Gercog (playb0t). [MCP Host Matrix](https://github.com/playb0t/mcp-host-matrix), a separate repository, compares what MCP hosts document with what they do on a bench. It covers five native hosts (VS Code, Claude Code, Cursor, Zed, Cascade) and the `mcp-remote` bridge across six directions. Pinned versions, controls and limits sit beside every result.

- **Disconnecting.** Selected disconnect actions did not revoke in 12 of 12 base windows. No revocation request reached the provider, and the prior refresh token still worked in a separate replay with the client's own credentials. Claude Code logout and Clear authentication did revoke.
- **Updating.** Prior authority survived a build replacement in 8 of 8 cells. In the bridge rows, 0.1.38 to 0.15.2, the launch selection changed before access expiry. The new version asked for a new authorization. The old grant stayed alive at the provider.
- **The bridge, 0.15.2.** Three more directions were measured on the bridge. Credentials stayed usable after `claude mcp remove` deleted the configuration entry (R02). An authorization URL reached an executable boundary (R04). An HTTP 307 carried the refresh body to a second origin (R05).

The matrix assigns no severity and extends no CVE record. The records on the package stay here.

[R01 to R06 evidence](https://github.com/playb0t/mcp-host-matrix/blob/main/matrix/MATRIX.en.md) · [Disconnection page](https://github.com/playb0t/mcp-host-matrix/blob/main/disconnect/MATRIX.en.md) · [Connectivity page](https://github.com/playb0t/mcp-host-matrix/blob/main/hosts/MATRIX.en.md)
<!-- /research-2026-10-25 -->

## Registries and pickup

<details>
<summary><strong>Registry status, 7 October 2026</strong> — a dated snapshot, kept as history</summary>

- **CVE records.** Five records published by MITRE as the CNA on 2026-09-24: CVE-2026-51994 (F-01), CVE-2026-51995 (F-02), CVE-2026-51996 (F-04), CVE-2026-51997 (F-08) and CVE-2026-52001 (F-11). Two further identifiers reserved for this request remain unpublished.
- **CISA-ADP CVSS 3.1.** CVE-2026-51996 9.8 Critical (added 2026-09-29), CVE-2026-51994 9.1 Critical, CVE-2026-51997 8.8 High (user interaction required), CVE-2026-51995 7.5 High, CVE-2026-52001 7.5 High (added 2026-10-06). The values are reported as published.
- **NVD.** All five records are in status Deferred; NVD displays CISA's metrics as secondary and holds none of its own.
- **GitHub Advisory Database.** The five records appear as unreviewed entries without a package mapping, so Dependabot does not alert on them; the only reviewed advisory mapped to the npm package `mcp-remote` is CVE-2025-6514 (2025-07-09).
- **OSV.** OSV derives version ranges from the description text and lists `0.1.38` as fixed; the commit it names as the fix is the `0.1.38` release itself, and the records include `0.1.38`. The records' structured `affected` field reads `n/a`; a request to populate it with the ranges from the descriptions was sent to the CNA on 30 September 2026.
- **CISA KEV.** None of the five records is listed in the Known Exploited Vulnerabilities catalog as of 2026-10-04 (catalog of 1,734 entries); CISA's SSVC on all five records reads exploitation: none.

</details>

**Registry status, 22 December 2026.** On 21 December GitHub reviewed three of the five advisories in the GitHub Advisory Database: [GHSA-8rrr-xx35-4q6h](https://github.com/advisories/GHSA-8rrr-xx35-4q6h) (CVE-2026-51994), [GHSA-5wmf-76f4-cg47](https://github.com/advisories/GHSA-5wmf-76f4-cg47) (CVE-2026-51995) and [GHSA-4gh6-j99c-x6g2](https://github.com/advisories/GHSA-4gh6-j99c-x6g2) (CVE-2026-52001). The review took the package mappings proposed in pull requests [#10204](https://github.com/github/advisory-database/pull/10204), [#10205](https://github.com/github/advisory-database/pull/10205) and [#10208](https://github.com/github/advisory-database/pull/10208). Each advisory names the researcher as analyst, and each range ends at `0.1.38`. The reviewed GHSA-8rrr-xx35-4q6h lists the package under PyPI; pull request [#13057](https://github.com/github/advisory-database/pull/13057) proposes npm. On 22 December npm audit, OSV and deps.dev listed the two npm-mapped advisories for `0.1.38`, GitLab's package page listed both records, and GHSA-8rrr-xx35-4q6h appeared in none of these sources. The advisories of CVE-2026-51996 and CVE-2026-51997 remain unreviewed, with [#10206](https://github.com/github/advisory-database/pull/10206) and [#10207](https://github.com/github/advisory-database/pull/10207) open.

Picked up: [agent-audit-kit v0.6.18](https://github.com/sattyamjjain/agent-audit-kit/releases/tag/v0.6.18) added CVE-2026-52001 to its mcp-remote rule within eight hours of the issue and credited the report. [UltraRAG](https://github.com/OpenBMB/UltraRAG/pull/538) fixed the remote-MCP launch reported in issue #537 within 27 hours and credited the report; the fixed path starts an unpinned `npx -y mcp-remote`, and [issue #541](https://github.com/OpenBMB/UltraRAG/issues/541) put the five records to the project the same day. [Supabase](https://github.com/supabase/supabase/pull/51646) merged the pull request that moves its Devin preset off the bridge to the client's native HTTP path, seven hours from opening to merge; the records went to the thread after the merge.

## Responsible-disclosure summary

The private advisory was submitted on 17 February 2026 and the findings revalidated on 3 May 2026 after no maintainer response or new release; the reviewed and revalidated commit is `02619aff36e79803d7c894e8c8ae7b34b2d11f8c` (`0.1.38`). Public disclosure on 31 July 2026 followed an extended coordination period. Since disclosure, releases `0.1.39` (21 August 2026) through `0.21.4` (1 January 2027) were published. npm provenance names `geelen/mcp-remote` as the build repository through `0.2.4` (25 August 2026) and `punkpeye/mcp-remote` from `0.2.5` (26 August 2026), where the repository moved; the CVE records name it `geelen mcp-remote`, and the `geelen` URLs redirect. The earlier [CVE-2025-6514](https://nvd.nist.gov/vuln/detail/CVE-2025-6514) fixed command injection in the browser-launch path in `0.1.16`; this repository documents the adjacent trust-boundary findings.

The latest default-scenario assessment covers `0.21.2`, `0.21.3` and `0.21.4` on 1 January 2027. [Assessment, results and limits](docs/research-2027-01-01/README.md). The [19 November assessment](docs/research-2026-11-19/README.md) documents the two cache changes measured on `0.16.7`.

[Full timeline](TIMELINE.md) · [Scope and version corrections](CORRECTIONS.md) · [Publication corrections and upstream routing](SECURITY.md)

## Use and citation

Discovered and reported by **Alex Gercog ([playb0t](https://github.com/playb0t))**. Defenders, maintainers and vulnerability databases may cite the stable advisory URLs in this repository; when citing a finding, preserve its ID, version range, evidence class and limitations. Machine-readable citation metadata: [`CITATION.cff`](CITATION.cff).

Text and data are licensed under [CC BY 4.0](LICENSE). The research tools, the `*.py`, `*.js`, `*.cjs` and `*.mjs` files under `docs/`, are licensed under [MIT](LICENSE-CODE). Third-party code excerpts in `docs/research-2026-10-09/procedures/screening/references/` keep their original licenses, listed in its [notices](docs/research-2026-10-09/procedures/screening/references/THIRD-PARTY-NOTICES.md).

Articles: [Nobody Calls Pan Am: The AI Industry's Self-Printed Badge Problem](https://www.linkedin.com/pulse/nobody-calls-pan-am-ai-industrys-self-printed-badge-problem-gercog-vmhxc/) (3 November 2026, LinkedIn; [its table of 131 vendors](docs/vendors-131-20261031/README.md)) · [Five mcp-remote CVE records, five CISA scores, no stated fix](docs/article-2026-10-08.md) (8 October 2026, second edition) · [The Server Named the URL, the Client Went](docs/article-2026-09-30.md) (30 September 2026, first edition).
