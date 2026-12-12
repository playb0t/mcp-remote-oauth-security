# The standard input watch of mcp-remote 0.18.3 does not start on Windows

Research by Alex Gercog (playb0t), 12 December 2026.

mcp-remote 0.18.3 adds a watch on standard input. The case is a host that closes its end of the pipe while a first sign-in is still pending. The proxy is then meant to exit, so that it does not stay behind as the instance that "is running the sign-in". In the runs recorded here the published 0.18.3 CLI does this on Linux and does not do it on Windows. On Windows the process stayed alive in every run in which standard input was closed, exactly as 0.18.1 did, and a second instance started for the same server requested no browser launch of its own.

This entry is a separate record about one release. It describes a functional defect on one platform. It is not one of the seven original records and adds no verdict to them.

## What the release changed

The release note of 0.18.3 reads "exit when the host closes stdin while a sign-in is pending". The published `dist/proxy.js` gains a `watchStdinClose` function, called once in `runProxy` on a start that would sign in through the callback port, that is, a start without `--device-code`, `--client-credentials` or `--no-oauth`. The watch starts only when this check of the process's own standard input passes:

```js
function isHostPipe() {
  try {
    const stats = fstatSync(0);
    return stats.isFIFO() || stats.isSocket();
  } catch {
    return false;
  }
}
```

When the check fails the function returns an inert object and installs no listener. The description of the upstream change states its own boundary: "Checked on macOS only. `fstat(0).isFIFO()` for a Windows named pipe is not verified here." [Upstream change](https://github.com/punkpeye/mcp-remote/pull/419) · [0.18.3 release](https://github.com/punkpeye/mcp-remote/releases/tag/v0.18.3)

## Results

The unmodified published CLI was started with a pipe on standard input against two loopback fixtures, one for the MCP resource and one for the authorization server. A preloaded stub recorded the browser launch instead of performing it, and no sign-in was completed. Every run writes one `initialize` request to the pipe at start; in the early case the pipe is closed immediately after that write, 0 to 1 ms after the spawn. Each cell is three runs, and the three agreed in every cell. The CLI arguments are the resource URL, `--transport http-only` and `--static-oauth-client-info` with a synthetic client id. "Stays" means the process was still running at the end of the observation window; "exits 0" means it ended on its own with exit code 0.

| Platform and Node | Version | stdin kept open | stdin closed after the browser launch was requested | stdin closed at start, after the `initialize` line | Second instance after the close |
|---|---|---|---|---|---|
| Windows, Node 24.20.0 | 0.18.1 | Stays. | Stays. | Stays, launch requested. | Reports another instance, no launch. |
| Windows, Node 24.20.0 | 0.18.3 | Stays. | Stays. | Stays, launch requested. | Reports another instance, no launch. |
| Windows, Node 26.15.0 | 0.18.1 | Stays. | Stays. | Stays, launch requested. | Reports another instance, no launch. |
| Windows, Node 26.15.0 | 0.18.3 | Stays. | Stays. | Stays, launch requested. | Reports another instance, no launch. |
| Linux under WSL2, Node 24.22.2 | 0.18.1 | Stays. | Stays. | Stays, launch requested. | Reports another instance, no launch. |
| Linux under WSL2, Node 24.22.2 | 0.18.3 | Stays. | Exits 0. | Exits 0, no launch requested. | Requests its own launch. |
| Linux under WSL2, Node 26.8.1 | 0.18.1 | Stays. | Stays. | Stays, launch requested. | Reports another instance, no launch. |
| Linux under WSL2, Node 26.8.1 | 0.18.3 | Stays. | Exits 0. | Exits 0, no launch requested. | Requests its own launch. |

96 runs in all, twelve per row. On Linux every 0.18.3 exit carried the line "The host closed standard input before the proxy was running; shutting down". The exits after a late close came 6 to 8 ms after the close. On Windows that line appeared in none of the 24 runs of 0.18.3.

The last column is the visible effect. The first instance has its standard input closed once its browser launch was requested. Two seconds later a second instance is started for the same server with the same configuration directory. Where the first instance is still running, the second logs "Another instance is running the sign-in for this server" with the callback port and requests no browser launch. That is the outcome on 0.18.1 on both platforms and on 0.18.3 on Windows. On 0.18.3 on Linux the first instance is gone and the second requests its own launch.

[Per-run records](data/) · [Summary](SUMMARY.json)

## Why the watch does not start on Windows

The preloaded stub prints what `fstat` reports for descriptor 0 in the CLI process itself. For the same kind of pipe:

| Platform | `isFIFO()` | `isSocket()` | Format bits of `mode` |
|---|---|---|---|
| Windows, Node 24.20.0 and 26.15.0 | false | false | `010000` |
| Linux under WSL2, Node 24.22.2 and 26.8.1 | false | true | `140000` |

The records print the octal value without its leading zero. On Linux Node hands the child a socket, so the second predicate is true and the watch starts. On Windows both predicates are false although the format bits are those of a FIFO. Node's own source explains the difference. On Windows `Stats` answers false for the FIFO, block-device and socket predicates before it looks at the mode. Its comment there reads "Some types are not available on Windows" ([`lib/internal/fs/utils.js`, v24.20.0](https://github.com/nodejs/node/blob/v24.20.0/lib/internal/fs/utils.js)); the same lines are in v26.15.0. The check in 0.18.3 therefore fails for a pipe on Windows under these Node builds, and the watch was installed in no Windows run.

The missing piece is the classification, not the event. A [second procedure](procedures/pipe-events.mjs) starts a plain Node child with a pipe on standard input and closes the parent's side. On Windows the child's `process.stdin` emitted `end` in both closing cases on both Node builds, and nothing within four seconds while the pipe stayed open, as on Linux. With standard input ignored (the null device) the format bits were `020000` on both platforms. [Pipe-event records](data/)

## Identity and reproduction

Both packages are the registry tarballs, checked against the registry's SHA-512 integrity values. Every result file records the SHA-256 of `dist/proxy.js` and of the main bundle. 0.18.1 ran with undici 7.30.0 and 0.18.3 with undici 7.30.5. These are the installed trees of the [0.18.1](../research-2026-12-09/README.md) and [0.18.3](../research-2026-12-12/README.md) assessments. express, open and strict-url-sanitise were the same in both. The Linux runs used copies of the same two trees made inside each Linux distribution. All 96 CLI runs used one revision of the procedure, and the pipe-event runs one revision of theirs. Each record carries the SHA-256 of the procedure that wrote it. The [run logs](logs/) name the two Linux distributions.

To replay with your own installed copy of a published release:

```sh
node procedures/stdin-close.mjs 0.18.3 /path/to/mcp-remote/dist/proxy.js ./local-output
node procedures/pipe-events.mjs ./local-output
```

The procedures start only loopback HTTP servers they own, use an isolated temporary directory as the home and configuration directory of the CLI, and launch no browser. The CLI binaries and `node_modules` are not bundled here.

## Limits

The Windows runs are one host, Windows build 10.0.26300, with Node 24.20.0 and 26.15.0; other Node lines were not run. Each pipe-event case ran once per Node build. The Linux runs are Ubuntu 22.04 and 26.04 under WSL2 on the same host. A Linux system outside WSL2 and macOS were not run. The host is this procedure, not an MCP client application. No sign-in was completed, so what happens to a sign-in that the person finishes after the host is gone was not measured. The observation windows are 3 s with standard input open, 5 s after a late close and 8 s from the start for an early close. The second instance was observed for 6 s. A process counted as staying was not observed beyond its window. Sign-ins with `--device-code` and `--client-credentials`, which the release leaves unwatched, a terminal and a redirected file on standard input were outside these runs. An independent readback, made before this series, measured the Windows classification on the published function under both Node builds and the Linux exit on Ubuntu 22.04 with Node 24.22.2 in runs of its own. It did not read the runs tabled here, and its records are not part of this entry.

No CVE identifier or score is assigned or implied. The [0.18.3 assessment](../research-2026-12-12/README.md) of the same day covers the seven original records on this release.

[Machine-readable summary](SUMMARY.json) · [File manifest](MANIFEST.json)
