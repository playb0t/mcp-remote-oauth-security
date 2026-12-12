// What the published mcp-remote CLI does when its host closes standard input while a first sign-in is pending.
//
//   node stdin-close.mjs <version> <path to the package's dist/proxy.js> <output directory>
//
// The CLI runs unmodified from an installed copy of the published package. Two loopback HTTP servers of this
// script play the MCP resource and the authorization server; no sign-in is completed. opener-stub.cjs, preloaded
// into the CLI process, records the browser launch instead of performing it. stdin of the CLI is a pipe held by
// this script. Four cases, three runs each:
//   kept-open        stdin stays open; the process is observed for 3 s after the browser launch was requested
//   close-late       stdin is closed once the browser launch was requested; observed for 5 s after the close
//   close-early      stdin is closed right after the initialize line; observed for 8 s from the start
//   second-instance  as close-late; 2 s after the close a second instance is started for the same server with
//                    the same configuration directory and observed for 6 s
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { release, tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const [version, cliArg, outArg] = process.argv.slice(2);
if (!version || !cliArg || !outArg) throw new Error('usage: node stdin-close.mjs <version> <dist/proxy.js> <output directory>');
const cli = resolve(cliArg);
const out = resolve(outArg);
const stub = fileURLToPath(new URL('./opener-stub.cjs', import.meta.url));
mkdirSync(out, { recursive: true });
const sha256 = (file) => createHash('sha256').update(readFileSync(file)).digest('hex');
const dist = dirname(cli);
const chunk = readdirSync(dist).filter((n) => /^chunk-.*\.js$/.test(n)).map((n) => [n, readFileSync(join(dist, n)).length]).sort((a, b) => b[1] - a[1])[0][0];
// A dependency sits beside dist/ in a copied tree and beside the package folder in an ordinary installation.
const dependency = (name) => {
  for (const base of [join(dist, '..', 'node_modules'), join(dist, '..', '..')]) {
    try {
      return JSON.parse(readFileSync(join(base, name, 'package.json'), 'utf8')).version;
    } catch {}
  }
  return null;
};
const now = () => Math.round(performance.now());
const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));
const listen = (server) => new Promise((ok, no) => { server.once('error', no); server.listen(0, '127.0.0.1', () => ok(`http://127.0.0.1:${server.address().port}`)); });
const json = (res, body) => { res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(body)); };
const INITIALIZE = JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-11-25', capabilities: {}, clientInfo: { name: 'synthetic', version: '1' } } }) + '\n';

function start(state, url, opened) {
  const env = { PATH: dirname(process.execPath) + (process.platform === 'win32' ? ';' : ':/usr/bin:/bin'), HOME: state, USERPROFILE: state, APPDATA: state, LOCALAPPDATA: state, TEMP: state, TMP: state, TMPDIR: state, MCP_REMOTE_CONFIG_DIR: state, STDIN_PROBE_OPENED: opened };
  if (process.platform === 'win32') env.SYSTEMROOT = process.env.SYSTEMROOT ?? process.env.SystemRoot;
  const child = spawn(process.execPath, ['--require', stub, cli, url, '--transport', 'http-only', '--static-oauth-client-info', JSON.stringify({ client_id: 'synthetic-browser-client' })], { cwd: state, env, windowsHide: true, stdio: ['pipe', 'pipe', 'pipe'] });
  const run = { child, stderr: '', exit: null, t0: now(), opened };
  child.stderr.on('data', (d) => { run.stderr += d; });
  child.stdout.on('data', () => {});
  child.stdin.on('error', () => {});
  run.closed = new Promise((ok) => child.once('close', (code, signal) => { run.exit = { code, signal, ms: now() - run.t0 }; ok(); }));
  child.stdin.write(INITIALIZE);
  return run;
}

async function stop(run) {
  if (!run.exit) { run.child.kill(); await Promise.race([run.closed, sleep(2000)]); }
}

async function once(kind, n) {
  let resourceOrigin, asOrigin;
  const requests = [];
  const state = mkdtempSync(join(tmpdir(), 'stdin-close-'));
  const resource = createServer((req, res) => {
    requests.push({ role: 'resource', method: req.method, path: req.url });
    if (req.url === '/mcp') { res.writeHead(401, { 'WWW-Authenticate': `Bearer resource_metadata="${asOrigin}/prm"` }).end(); return; }
    res.writeHead(404).end();
  });
  const as = createServer((req, res) => {
    requests.push({ role: 'as', method: req.method, path: req.url });
    if (req.url === '/prm') { json(res, { resource: resourceOrigin + '/mcp', authorization_servers: [asOrigin] }); return; }
    if (req.url.startsWith('/.well-known/')) {
      json(res, { issuer: asOrigin, authorization_endpoint: asOrigin + '/authorize', token_endpoint: asOrigin + '/token', response_types_supported: ['code'], grant_types_supported: ['authorization_code'] });
      return;
    }
    res.writeHead(404).end();
  });
  resourceOrigin = await listen(resource);
  asOrigin = await listen(as);
  const first = start(state, resourceOrigin + '/mcp', join(state, 'opened-1.json'));
  let stdinClosedAtMs = null, openedAtMs = null;
  const closeStdin = () => { stdinClosedAtMs = now() - first.t0; first.child.stdin.end(); };
  if (kind === 'close-early') closeStdin();
  // In the second-instance case the wait runs its full 2 s after the close even when the first instance has exited.
  while ((!first.exit || (kind === 'second-instance' && stdinClosedAtMs !== null)) && now() - first.t0 < 30000) {
    const at = now() - first.t0;
    if (openedAtMs === null && existsSync(first.opened)) { openedAtMs = at; if (kind === 'close-late' || kind === 'second-instance') closeStdin(); }
    if (kind === 'kept-open' && openedAtMs !== null && at - openedAtMs >= 3000) break;
    if (kind === 'close-late' && stdinClosedAtMs !== null && at - stdinClosedAtMs >= 5000) break;
    if (kind === 'second-instance' && stdinClosedAtMs !== null && at - stdinClosedAtMs >= 2000) break;
    if (kind === 'close-early' && at >= 8000) break;
    await sleep(20);
  }
  if (openedAtMs === null && existsSync(first.opened)) openedAtMs = now() - first.t0;
  let second = null;
  if (kind === 'second-instance') {
    const firstAlive = first.exit === null;
    const run = start(state, resourceOrigin + '/mcp', join(state, 'opened-2.json'));
    while (!run.exit && now() - run.t0 < 6000) await sleep(20);
    const launch2 = existsSync(run.opened) ? JSON.parse(readFileSync(run.opened, 'utf8')) : null;
    const line = run.stderr.split(/\r?\n/).find((l) => /another instance/i.test(l)) ?? null;
    second = {
      first_alive_when_second_started: firstAlive, started_ms_after_stdin_close: run.t0 - first.t0 - stdinClosedAtMs,
      browser_launch_requested: launch2 !== null,
      launch_target_is_fixture_authorize: launch2 ? launch2.target === asOrigin + '/authorize' : null,
      reports_another_instance: line !== null, another_instance_line: line ? line.replace(/^\[\d+\]\s*/, '') : null,
      exited_on_its_own: run.exit !== null, own_exit: run.exit ? { ...run.exit } : null,
    };
    await stop(run);
  }
  const ownExit = first.exit ? { ...first.exit } : null;
  const observedMs = now() - first.t0;
  await stop(first);
  for (const server of [resource, as]) { server.closeAllConnections(); await new Promise((ok) => server.close(ok)); }
  const launch = existsSync(first.opened) ? JSON.parse(readFileSync(first.opened, 'utf8')) : null;
  const type = (first.stderr.match(/^STDIN-TYPE (.*)$/m) || [null, null])[1];
  return {
    case: kind, run: n, stdin_type: type ? JSON.parse(type) : null,
    browser_launch_requested: launch !== null, launch_program: launch?.program ?? null,
    launch_target_is_fixture_authorize: launch ? launch.target === asOrigin + '/authorize' : null,
    browser_launch_at_ms: openedAtMs, stdin_closed_at_ms: stdinClosedAtMs,
    exited_on_its_own: ownExit !== null, own_exit: ownExit, observed_ms: observedMs,
    shutdown_line: /host closed standard input/.test(first.stderr), second_instance: second, requests_to_fixtures: requests.length,
  };
}

const results = [];
for (const kind of ['kept-open', 'close-late', 'close-early', 'second-instance']) {
  for (const n of [1, 2, 3]) {
    const row = await once(kind, n);
    results.push(row);
    console.log(JSON.stringify(row));
  }
}
const record = {
  package: { name: 'mcp-remote', version, proxy_js_sha256: sha256(cli), main_chunk: chunk, main_chunk_sha256: sha256(join(dist, chunk)) },
  dependencies: Object.fromEntries(['express', 'open', 'strict-url-sanitise', 'undici'].map((name) => [name, dependency(name)])),
  runtime: { node: process.version, platform: process.platform, arch: process.arch, release: release() },
  procedure: { 'stdin-close.mjs': sha256(fileURLToPath(import.meta.url)), 'opener-stub.cjs': sha256(stub), clock: 'performance.now(), milliseconds from the start of each instance' },
  scope: 'Unmodified published CLI started with a pipe on stdin; loopback fixtures for the MCP resource and the authorization server; the browser launch is recorded by a preloaded stub and not performed; no sign-in is completed.',
  results,
};
const name = `results-${version}-${process.platform}-node${process.versions.node.split('.')[0]}.json`;
writeFileSync(join(out, name), JSON.stringify(record, null, 2) + '\n');
console.log('written', name);
