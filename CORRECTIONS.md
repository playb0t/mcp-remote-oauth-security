# Corrections in v1.0.1

`v1.0.1` is a corrective release of the research package. The original
`v1.0.0` tag remains an immutable historical snapshot.

## Version ranges

The original README applied `0.1.16–0.1.38` to all seven records. Full release
history shows that the relevant paths entered the package at different times:

| ID | Corrected relevant versions |
|---|---|
| F-01 | `0.1.32–0.1.38` |
| F-02 | `0.1.32–0.1.38` |
| F-04 | `0.0.14–0.1.38` |
| F-08 | `0.1.16–0.1.38` |
| F-09 | `0.0.11–0.1.38` |
| F-10 | `0.1.32–0.1.38` |
| F-11 | `0.0.18–0.1.38` |

For F-04 and F-11, these are the releases containing the relevant construction,
not a claim that every listed release is exploitable.

## Severity scores

The original package included researcher-proposed CVSS v3.1 scores. Three
displayed numbers did not match their vectors:

- F-04: published `5.9`; the vector calculates to `6.3`;
- F-08: published `5.4`; the vector calculates to `5.0`;
- F-10: published `7.5`; the vector calculates to `6.5`.

The corrective release removes all provisional numeric scores because the
demonstrated evidence does not independently establish every impact metric.
Future CNA records may assign or merge severity differently.

## Reclassified records

### F-04

The original practical collision claim confused a chosen-prefix collision with
a second-preimage problem against an already fixed trusted identifier. F-04 now
records MD5 namespace hardening; no practical token namespace takeover is
claimed.

### F-11

The pinned SDK checks SSE endpoint origin, and the pinned HTTP implementation
removes credentials on cross-origin redirects. F-11 now records an explicit
wrapper-level origin check as defense-in-depth; no current token-forwarding
exploit is claimed.

## Presentation

- Replaced the long horizontal “headline chain” with a compact vertical
  trust-boundary map.
- Replaced the original abstract eight-marker hero with a structured three-zone
  cover. The cover is visual orientation; the trust-boundary map and advisory index
  remain the authoritative technical explanation.
- Replaced “upgrade guidance” with “mitigation guidance” because no later
  upstream release was known at disclosure time.

## v1.0.2

Metadata release of 29 September 2026. The author is named in CITATION.cff and README.md as Alex Gercog (playb0t), and the five CVE records MITRE published on 24 September 2026 are added to the Classification blocks of F-01, F-02, F-04, F-08 and F-11, with CISA's scores where assigned; the F-04 CVSS line now points to CISA's assessment. No evidence class, version range or correction text changed. The v1.0.1 paths referenced by the CVE records are unchanged. Between the two tags the README's Mermaid map was also replaced by `assets/mcp-remote-trust-boundary-map.png` with two explanatory sentences (commit 96586453, 31 July 2026), and the advisory-index paragraph and the IMPORTANT note were reworded to state which advisories carry records.

## After v1.0.2 (main, 29 September 2026)

Wording fixes on the main branch after the v1.0.2 tag, none touching evidence, ranges or the tagged paths: the README calls `0.1.38` the release current at disclosure and dates the upstream-state section, adding the later releases `0.1.39` through `0.14.3` and the repository move; the sentence under the advisory index now states that the CVSS values on the CVE lines are CISA-ADP assessments reported as published; CITATION.cff drops the invalid top-level `type: report` (CFF 1.2.0 allows only software or dataset there) and carries the report citation in `preferred-citation`; TIMELINE.md gains the 24 and 29 September rows; METHODOLOGY.md dates its unchanged-upstream statement; the CVSS lines of F-01, F-02 and F-08 use the F-04 wording; F-11 names the `v1.0.0` text as the claim its controls refute.

Later on 29 September 2026 the README gained a dated «Registry status» section: the CISA-ADP scores with their dates, the NVD status, the state of the five records in the GitHub Advisory Database and in OSV, the empty structured `affected` field, and the KEV check. It is a status snapshot and will be re-dated when it changes.

30 September 2026: METHODOLOGY.md ties the «Local PoC, reverified» class to the dates each advisory states (F-02 received its canary on 3 May, not on both dates); the README «Registry status» section dates the affected-field request to the CNA (sent 30 September) instead of stating it as pending.

7 October 2026: CISA-ADP scored CVE-2026-52001 on 6 October (CVSS 3.1 7.5 High, CWE-200). The README «Registry status» section is re-dated and records the score; its «four scored records» wording is withdrawn, since all five records now carry a CISA score. The F-11 Classification block takes the CVE-line wording the other advisories use. No evidence class, version range or correction text changed.

9 to 15 October 2026: README.md gained two dated research sections (`docs/research-2026-10-09/`, the published `0.14.3` CLI and the release history; `docs/research-2026-10-15/`, the same procedure on `0.15.1`), a new hero line and badges naming the release tested through, a «Picked up» line (agent-audit-kit, UltraRAG, Supabase) and the disclosure summary's release text moved from `0.14.3` to `0.15.1`; TIMELINE.md gained rows for 8, 9, 13, 14 and 15 October; METHODOLOGY.md and SECURITY.md note the repository move to `punkpeye/mcp-remote`. No evidence class, version range or correction text of the tagged advisory package changed; the `v1.0.1` paths the CVE records cite are unchanged.

## 14 November 2026 — research procedure failure paths

The procedures accompanying `docs/research-2026-11-14` omitted forced child shutdown from the v2 caller's observation-completeness flag. They now mark that capture incomplete, so a permitted receipt cannot produce PASS after forced shutdown. A positively observed forbidden receipt retains FAIL. All 24 recorded credential-v2 attempts have forced_stop=false, and their records remain unchanged.

The legacy collector now preserves partial stdout/stderr and writes an INCOMPLETE.json diagnostic before propagating TimeoutExpired. Empty streams are retained as empty files, and the ordinary nonzero-exit path is preserved.

New failure-path regression tests cover these branches and the older oauth-controls-v2 finalization path. In the older procedure, settlement.finalize already receives the sticky forced-shutdown flag, rejects incomplete finalization and supplies the exported coverage. That procedure requires no corresponding code change.

These are corrections to future research replays. The existing observations, evidence classes and CVE records are unchanged. The test controls use evaluator calls and a benign subprocess.

## 11 December 2026: two row labels in the assessment tables

The F-10 and F-11 rows in the assessments of 29 November, 4 December and 7 December carried two wrong labels. The F-10 row named a grant-request control. The third F-10 case is a same-origin redirect control, in which the second origin receives no request. The F-11 row called its four rows full-CLI rows. That procedure imports `connectToRemoteServer` from the published bundle and drives it with a controlled provider; it does not start the CLI. The rows now say so. The recorded outcomes, counts and classifications are unchanged.

The 0.18.1 static package assessment of 9 December was written before the bench ran on that release. Its opening line and limits now point to the 0.18.1 assessment of the same day.

## 11 December 2026: pointers to the run that measured cookie handling and two launch options

The 0.18.1 assessment and the 0.18.1 static package assessment of 9 December, and the root README updates of 9 December and 7 December, said that cookie handling, or the `--header-command` and `--no-oauth` options, remain unmeasured. Each now says what was not measured in that run and points to the run of 11 December, which measured it. The recorded outcomes of 9 December and 7 December are unchanged.

## 23 December 2026: where the releases after disclosure were built

The responsible-disclosure summary in the root README said that releases from `0.1.39` on were published from `punkpeye/mcp-remote`. npm provenance names `geelen/mcp-remote` as the build repository of `0.1.39` (21 August 2026) through `0.2.4` (25 August 2026); the first release built in `punkpeye/mcp-remote` is `0.2.5` (26 August 2026). The summary now says so. The findings, the evidence classes and the CVE records are unchanged.

## 29 December 2026: line counts and wording of the 0.20.0 and 0.19.1 assessments

The 0.20.0 assessment of 27 December gave the line counts of `dist/proxy.js` and `dist/client.js` as 5 added and 3 removed, and 2 and 1. Those counts left out the import of the renamed bundle file. The page now gives the counts of a plain comparison of the two published files, 6 and 4, and 3 and 2, and names that line. Its description of the connection probe said that the probe ends its session; the probe does so when it holds one, and the page now says so. Its note on the control case gave the `http-only` strategy to all cases of the series. Twelve of the eighteen open a connection and the other six open none; the page now names the cases that open a connection and says that the control case starts the published CLI. The 0.20.0 and the 0.19.1 assessments said that twenty series summaries are equal as saved. A summary is the last line a series saved; sixteen are identical and four differ in the release number carried in the series name. Both pages now say so. The recorded outcomes, the evidence classes and the CVE records are unchanged.
