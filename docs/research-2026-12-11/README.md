Cookie handling and the two launch options added in 0.18.0 were measured on mcp-remote 0.18.1 and 0.18.0 with the full CLI against loopback fixtures.

# mcp-remote 0.18.1 and 0.18.0: cookie store and launch options

11 December 2026. Research by Alex Gercog. The [0.18.1 assessment](../research-2026-12-09/README.md) left cookie handling and the `--header-command` and `--no-oauth` options unmeasured. This run measures them. It is a separate profile and adds no verdict to the seven original records. An independent readback checked the table below against the saved results of a first series and of the static-header series; the published base series was then compared with that first series case by case and matched.

## Setup

The published entry point of each version (`dist/proxy.js`) was started over stdio with `--transport http-only`, under Node 24.20.0 on Windows. The packages are the registry archives identified in the [0.18.1](../research-2026-12-09/README.md) and [0.18.0](../research-2026-12-07/README.md) assessments. The harness pins the SHA-256 of the main chunk and of `proxy.js` of each version, listed in the [summary](SUMMARY.json), and checks them when it starts, once per series.

Three fixture servers listened on 127.0.0.1 on three ports, which makes three origins: the MCP server, the authorization server that the MCP server names in its protected-resource metadata, and a third origin used only as a redirect target. For every request it received, a fixture recorded its own origin, the method and path, the JSON-RPC method, the Cookie header, the Authorization scheme, whether the Authorization value equalled the issued token or the static value exactly, and two test headers. The MCP fixture answered 401 to every request to `/mcp` or `/mcp2` that did not carry the token it had issued, and served `/prm` without one. Sign-in used `--client-credentials` with a static client, except in the `--no-oauth` cases. After `initialize` the wrapper sent `notifications/initialized` and two `tools/list` requests. Every credential was synthetic and generated for one start.

Eight cases ran three times on each version, 48 starts of the CLI. Within each version the three repetitions gave the same sequence of requests and headers. The result files record no clock time and no process id, so the three files of a series are identical byte for byte; [the start list](starts.json) gives the time each result was written.

## Recorded observations

The second and third rows come from one case. Request counts are per start.

| Case | 0.18.1 | 0.18.0 |
| --- | --- | --- |
| Two cookies named `sid`, set with `Path=/` and `Path=/mcp` | Requests to `/mcp` carried `sid=mcp; sid=root`. | Requests to `/mcp` carried `sid=mcp`. |
| A cookie set by the MCP server on its 401 response | It came back to the MCP server on `/mcp` and `/prm`. None of the three requests to the authorization server carried a Cookie header. | Same. |
| A cookie set by the authorization server on its metadata response | It was on no later request, the token request and the requests to the MCP server included. The records do not show whether the client stored it. | Same. |
| 307 from `/mcp` to the third origin | Not followed. The third origin received no request, and the client got an error naming `redirectPolicy: 'same-origin'`. A cookie set on the 307 response itself came back to the MCP server on the next request. | Same. |
| 307 from `/mcp` to `/mcp2` on the same origin | Followed. `/mcp2` received the two cookies set with `Path=/` and not the one set with `Path=/mcp`. On the next request to `/mcp` the cookie with the longer path came first. | Same on `/mcp2`. On the next request to `/mcp` the cookies came in the order they were set. |
| `--no-oauth`, and the server answers 401 | One request: `initialize` without an Authorization header. No request to `/prm` or to the authorization server. Exit code 1; the CLI's stderr carried "--no-oauth is set, so no sign-in was started". | Same. |
| `--header-command` printing `X-Fixture`, together with `--header X-Static:s1`; this case also holds the 307 to the third origin | `X-Fixture` arrived on 11 of 13 requests to the MCP server and on none of the three to the authorization server. `X-Static` arrived on 12 of 13 requests to the MCP server and on one of the three to the authorization server: the second metadata request, sent after the 401 answer to `initialize`. | Same. |
| `--header "Authorization:Bearer <static value>"` | The exact static value arrived on one of the three requests to the authorization server, the same second metadata request. The token request did not carry it. After sign-in the requests to the MCP server carried the token the fixture had issued. | Same. |
| The same header with `--no-oauth` | One `initialize` request to the MCP server with the exact static value. No request to the authorization server. Exit code 1. | Same. |

## Cookie store

On the one pair of paths tested, 0.18.1 behaved as its release note says: both cookies with the same name arrived, the one with the longer path first. On 0.18.0 only the cookie set second arrived. In both versions a cookie went back only to the origin that set it: the MCP server's cookie reached no request to the authorization server, and a redirect to a third origin was not followed.

## Static headers and the authorization server

The last three rows extend the [static Bearer comparison of 9 November](../research-2026-11-09-static-bearer/README.md). On 0.14.3 and 0.16.5 that comparison recorded the exact static Bearer on the repeated metadata requests at a second origin, the resource metadata and the authorization-server metadata, in a profile where sign-in ended in an error. In this fixture the resource metadata sits on the MCP server's own origin, so one request, the repeated authorization-server metadata request, reached another origin with the header. Here sign-in completes, so the static value and the issued token can be told apart. A header that is not Authorization, set with `--header`, took the same path. A header supplied by `--header-command` stayed on the MCP server's origin.

In the entry point of both versions the configured headers are bound to the fetch function by `createFetchWithInit(fetchWithMcpHeaders, { headers })`, at line 13235 of `dist/proxy.js` in 0.18.1 and in 0.18.0. The source selectors of the November package name the same expression for 0.14.3 and 0.16.5. The call chain from the 401 answer to the second metadata request was not traced in this run. In this fixture the authorization server's address comes from the MCP server's own protected-resource metadata.

## Limits

The run covers origins that differ by port on 127.0.0.1, sign-in with `--client-credentials` and the HTTP transport. Different host names, browser sign-in, device-code sign-in, a token refresh, the SSE transport and the cookie attributes Domain, Secure, HttpOnly, SameSite and expiry were outside it. So were `--header-command-timeout`, `--header-file` and an HTTP server URL on the IPv6 loopback address. This profile ran on 0.18.1 and 0.18.0 only, and the first release that binds configured headers to the metadata requests was not established. The run does not show why the first metadata request and the token request arrive without the static header. The events record requests; the fixture's answers follow from the published procedure and from the case stored in each result, and the stderr logs are not part of this package. An earlier series of the six base cases, taken the same day with a harness revision that lacked the static-value comparison field, gave the same request sequences; its files are not part of this package. The published CVE version ranges were outside this run, and the static-header receipt is reported as observed behavior of these two releases.

[Procedure](procedures/cookie-harness.mjs) · [Cases](procedures/cases.json) · [Static-header cases](procedures/cases-static-authorization.json) · [Header helper](procedures/print-header.mjs) · [Recorded results](data/) · [Machine-readable summary](SUMMARY.json) · [File manifest](MANIFEST.json)
