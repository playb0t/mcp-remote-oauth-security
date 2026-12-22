The F-01 request path of CVE-2026-51994 was observed at run time in 77 of the 84 stable mcp-remote releases from 0.1.32 to 0.19.0. In the other seven the functions on the path are byte-identical to a release that ran.

# F-01 across mcp-remote 0.1.32 to 0.19.0

22 December 2026. Research by Alex Gercog. This entry puts the published evidence for one record into one table, release by release. It adds a static comparison of the seven releases that had no run, two of which no earlier page covered. F-01 is the request the client sends to a `resource_metadata` URL that a remote MCP server names in its `WWW-Authenticate` header. [F-01 advisory](../../advisories/F-01-resource-metadata-ssrf.md)

## Evidence by release

Selected helpers were executed in 58 releases, the full CLI ran in 12, and the repeated default scenarios ran in 7.

| Releases | Count | Evidence | Source |
| --- | ---: | --- | --- |
| 0.1.32 through 0.14.3 | 58 | Selected first-party discovery helpers of each release executed against a local fixture. Full CLI on 0.14.3. | [9 October](../research-2026-10-09/README.md) |
| 0.14.4, 0.14.5, 0.15.0, 0.15.1 | 4 | Full CLI. | [15 October](../research-2026-10-15/README.md) |
| 0.15.2, 0.16.0 | 2 | Full CLI. | [3 November](../research-2026-11-03/README.md) |
| 0.16.1, 0.16.2 | 2 | Static: byte-identical to 0.16.3. | this entry |
| 0.16.3, 0.16.4 | 2 | Full CLI. | [7 November](../research-2026-11-07/README.md) |
| 0.16.5 | 1 | Full CLI: the request path was observed and no run completed. | [7 November](../research-2026-11-07/README.md) |
| 0.16.6 | 1 | Full CLI. | [14 November](../research-2026-11-14/README.md) |
| 0.16.7 | 1 | Full CLI. | [19 November](../research-2026-11-19/README.md) |
| 0.16.8 | 1 | Static: byte-identical to 0.16.7. | this entry |
| 0.17.0 | 1 | Static: byte-identical to 0.17.1. | this entry |
| 0.17.1 | 1 | Full CLI. | [27 November](../research-2026-11-27/README.md) |
| 0.17.2 | 1 | Default scenarios repeated. | [29 November](../research-2026-11-29/README.md) |
| 0.17.3 | 1 | Static: byte-identical to 0.17.2 and 0.17.4. | this entry |
| 0.17.4 | 1 | Default scenarios repeated. | [4 December](../research-2026-12-04/README.md) |
| 0.17.5 | 1 | Static: byte-identical to 0.17.4. | this entry |
| 0.18.0 | 1 | Default scenarios repeated. | [7 December](../research-2026-12-07/README.md) |
| 0.18.1 | 1 | Default scenarios repeated. | [9 December](../research-2026-12-09/README.md) |
| 0.18.2 | 1 | Static: byte-identical to 0.18.1 and 0.18.3. | this entry |
| 0.18.3 | 1 | Default scenarios repeated. | [12 December](../research-2026-12-12/README.md) |
| 0.18.4, 0.19.0 | 2 | Default scenarios repeated. | [17 December](../research-2026-12-17/README.md) |

On the seven releases with a default-scenario row, the F-01 verdicts matched the baseline run for all 18 cases of the shared series. One row per release, with its npm publication time and its source page: [data/versions.csv](data/versions.csv).

## The seven releases without a run

Earlier pages compared five of these releases as source tags or by a selected helper set: [0.16.1 and 0.16.2](../research-2026-11-07/README.md), [0.17.3](../research-2026-12-04-0173/README.md), [0.17.5](../research-2026-12-07-0175/README.md) and [0.18.2](../research-2026-12-12-0182/README.md). The [0.17.1 assessment](../research-2026-11-27/README.md) left 0.16.8 and 0.17.0 outside its comparison. This entry compares all seven one way.

On 22 December sixteen tarballs were taken from the npm registry: the seven releases and the nine releases with a run that stand next to them. Each SHA-512 matched registry integrity. The main bundles were read as text and nothing was executed. Thirteen functions were compared. Eleven sit in the bundled MCP SDK client. They carry the path from the `WWW-Authenticate` header to the metadata request: `handleOAuthUnauthorized`, `auth`, `authInternal`, `extractWWWAuthenticateParams`, `extractFieldFromWwwAuth`, `discoverOAuthProtectedResourceMetadata`, `discoverMetadataWithFallback`, `tryMetadataDiscovery`, `fetchWithCorsRetry`, `selectResourceURL` and `discoverOAuthServerInfo`. Two are first-party. One is `parseWWWAuthenticateHeader`. The other is `connectToRemoteServer`, which the [0.18.0 assessment](../research-2026-12-07/README.md) names on the path from a 401 response to authorization.

In each of the seven releases all thirteen are byte-identical to the releases named in the table. `connectToRemoteServer` changes in 0.17.0 and in 0.18.0, so 0.16.8, 0.17.0 and 0.17.5 are tied to one side only. In eleven of the twelve steps compared, the bundle sections that change are first-party files and the package version. The twelfth step is 0.16.0 to 0.16.1, where the release rebuilt the bundle on a newer zod. Six of the thirteen functions differ there in one generated variable name and are equal once that name is normalized. 0.16.1 and 0.16.2 are therefore tied to 0.16.3 alone.

For 0.16.8 and 0.17.0 the registry gitHead equals the commit of the tags v0.16.8 and v0.17.0, and their release notes name none of the five published CVE records. [Comparison data](data/static-chains.json) · [Tags and release notes](data/upstream-0168-0170.json) · [Comparison procedure](procedures/fetch_and_compare.py) · [Data assembly](procedures/build_entry.py)

## Interval

For this request path the evidence-supported interval of stable releases is `>=0.1.32, <=0.19.0`. The lower bound comes from the 9 October dossier. The sixteen earlier releases it inspected, 0.1.16 through 0.1.31, do not contain the selected first-party helper set, and the dossier left other SDK paths in those releases unevaluated. The upper bound is 0.19.0, the release the registry listed as latest on 22 December. The interval describes the measured request path of this one record. The official records keep their published text and ranges.

## Limits

The run-time rows show the request being issued to a server-named address on local fixtures. Selected helpers issue it in the first row, runs of the published package in the others. The source pages state the limits of their measurements: two loopback origins with no third origin measured, no response exfiltration shown, and no private or cloud endpoint contacted. The helper executions used a fetch wrapper limited to the fixture's local origin. 0.14.4, 0.14.5 and 0.15.0 have two samples each. The static rows establish that the compared code equals that of a release that ran, and they supply no runtime verdict of their own. Optional launch flags, prereleases and the other six records were outside this entry.

[Machine-readable summary](SUMMARY.json) · [File manifest](MANIFEST.json)
