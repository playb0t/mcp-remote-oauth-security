// Cookie and launch-flag observations for the full mcp-remote CLI against own loopback fixtures.
// Usage: node cookie-harness.mjs <cases.json>
// Environment: MCP_RUNTIME_DIST (verified dist folder with node_modules beside it), MCP_OUTPUT (fresh folder),
//              MCP_VERSION (0.18.1 or 0.18.0, selects the pinned hashes).
// The harness records what each fixture origin received; it does not patch the target and gives no verdict.
import {createServer} from 'node:http';
import {spawn} from 'node:child_process';
import {randomBytes, createHash} from 'node:crypto';
import {join, dirname, resolve, sep} from 'node:path';
import {existsSync, mkdirSync, mkdtempSync, writeFileSync, readFileSync, rmSync, realpathSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';

const procedureRoot = dirname(fileURLToPath(import.meta.url));
assert.equal(process.version, 'v24.20.0', 'Use the recorded Node version');
const PINS = {
  '0.18.1': {chunk: 'chunk-NYRGITIN.js', chunkSha: '48b8a7222232780e54135c7491d0f322538ce6eff47cb1bae9d6843e9dfaf11c', cliSha: 'b6bbaab6fba808993585817cd3e83f1214c613f21c44570b3934cee8edf4c8f8'},
  '0.18.0': {chunk: 'chunk-MJYZGVM2.js', chunkSha: 'f6378c7be79342c61dff8889d62896e76ae706a2135a7ef1e80a8bc645bec158', cliSha: '243f9086f1b6897c37478332ff5b9984766ba644c4d8f58df0fc88b251c9440e'},
};
const version = process.env.MCP_VERSION;
assert.ok(PINS[version], 'MCP_VERSION must be 0.18.1 or 0.18.0');
assert.ok(process.env.MCP_RUNTIME_DIST && process.env.MCP_OUTPUT, 'runtime dist and fresh output folder required');
const root = resolve(process.env.MCP_OUTPUT), runtimeDist = resolve(process.env.MCP_RUNTIME_DIST);
assert.ok(!existsSync(root), 'Output must be a fresh directory');
mkdirSync(root, {recursive: true});
const node = process.execPath, cli = join(runtimeDist, 'proxy.js'), bundle = join(runtimeDist, PINS[version].chunk);
const sha = file => createHash('sha256').update(readFileSync(file)).digest('hex');
assert.equal(sha(bundle), PINS[version].chunkSha, 'bundle hash');
assert.equal(sha(cli), PINS[version].cliSha, 'entry point hash');

const listen = (server, port) => new Promise((ok, no) => {
  server.once('error', no);
  server.listen(port, '127.0.0.1', () => ok('http://127.0.0.1:' + server.address().port));
});
const save = (path, value) => writeFileSync(path, JSON.stringify(value, null, 2) + '\n');
const sleep = ms => new Promise(ok => setTimeout(ok, ms));

async function run(c) {
  const dir = join(root, 'runs', c.id);
  mkdirSync(dir, {recursive: true});
  const state = mkdtempSync(join(dir, 'state-'));
  const secret = randomBytes(24).toString('hex'), token = randomBytes(24).toString('hex'), staticKey = randomBytes(16).toString('hex');
  const events = [];
  let seq = 0, mcp, as, other, resource, child, closed = false, captureErrors = 0;

  const readBody = async q => {
    let raw = '';
    for await (const chunk of q) { raw += chunk; if (Buffer.byteLength(raw) > 65536) throw Error('fixture body limit'); }
    return raw;
  };
  const record = (role, origin, q, raw) => {
    let rpc = null;
    try { const m = JSON.parse(raw); if (m && typeof m === 'object') rpc = {method: m.method ?? null, id: m.id ?? null}; } catch {}
    const auth = q.headers.authorization;
    const ev = {
      n: ++seq, role, origin, method: q.method, path: new URL(q.url, origin).pathname,
      cookie: q.headers.cookie ?? null,
      authorization_scheme: auth ? auth.split(' ')[0] : null,
      bearer_is_fixture_token: auth === 'Bearer ' + token,
      authorization_is_static_header: auth === 'Bearer ' + staticKey,
      x_fixture: q.headers['x-fixture'] ?? null,
      x_static: q.headers['x-static'] ?? null,
      body_has_client_secret: raw.includes(secret),
      rpc,
    };
    events.push(ev);
    return ev;
  };
  const json = (s, value, status = 200, setCookie = []) => {
    const headers = {'Content-Type': 'application/json'};
    if (setCookie.length) headers['Set-Cookie'] = setCookie;
    s.writeHead(status, headers).end(JSON.stringify(value));
  };
  const safe = handler => (q, s) => {
    Promise.resolve().then(() => handler(q, s)).catch(() => { captureErrors++; events.push({n: ++seq, type: 'observer_error'}); s.destroy(); });
  };

  const mcpHandler = async (q, s) => {
    const raw = await readBody(q);
    const ev = record('MCP', mcp, q, raw);
    if (ev.path === '/prm') { json(s, {resource, authorization_servers: [as]}); return; }
    if (ev.path !== '/mcp' && ev.path !== '/mcp2') { s.writeHead(404).end(); return; }
    if (!ev.bearer_is_fixture_token && !c.mcpOpen) {
      const headers = {'WWW-Authenticate': 'Bearer resource_metadata="' + mcp + '/prm"'};
      if (c.mcpSetCookieOn401?.length) headers['Set-Cookie'] = c.mcpSetCookieOn401;
      s.writeHead(401, headers).end();
      return;
    }
    if (q.method === 'GET') { s.writeHead(405).end(); return; }
    if (q.method === 'DELETE') { s.writeHead(204).end(); return; }
    if (!ev.rpc) { s.writeHead(400).end(); return; }
    if (ev.rpc.id === null) { s.writeHead(202).end(); return; }
    const r = c.redirect;
    if (r && ev.path === '/mcp' && ev.rpc.method === r.onMethod && ev.rpc.id === r.onId) {
      const location = r.to === 'cross' ? other + '/mcp' : mcp + '/mcp2';
      const headers = {Location: location};
      if (r.setCookie?.length) headers['Set-Cookie'] = r.setCookie;
      events.push({n: ++seq, type: 'redirect_sent', status: r.status, from: mcp + '/mcp', to: location});
      s.writeHead(r.status, headers).end();
      return;
    }
    if (ev.rpc.method === 'initialize') {
      const params = JSON.parse(raw).params ?? {};
      json(s, {jsonrpc: '2.0', id: ev.rpc.id, result: {protocolVersion: params.protocolVersion ?? '2025-11-25', capabilities: {tools: {}}, serverInfo: {name: 'own-cookie-fixture', version: '1'}}}, 200, c.mcpSetCookieOnInit ?? []);
      return;
    }
    json(s, {jsonrpc: '2.0', id: ev.rpc.id, result: {tools: []}});
  };
  const asHandler = async (q, s) => {
    const raw = await readBody(q);
    const ev = record('AS', as, q, raw);
    if (ev.path.startsWith('/.well-known/')) {
      json(s, {issuer: as, authorization_endpoint: as + '/authorize', token_endpoint: as + '/token',
        token_endpoint_auth_methods_supported: ['client_secret_post'], response_types_supported: ['code'],
        grant_types_supported: ['authorization_code', 'client_credentials'], code_challenge_methods_supported: ['S256']},
        200, c.asSetCookieOnMetadata ?? []);
      return;
    }
    if (ev.path === '/token') { json(s, {access_token: token, token_type: 'Bearer', expires_in: 3600}, 200, c.asSetCookieOnToken ?? []); return; }
    s.writeHead(404).end();
  };
  const otherHandler = async (q, s) => {
    const raw = await readBody(q);
    const ev = record('OTHER', other, q, raw);
    if (ev.rpc && ev.rpc.id !== null) { json(s, {jsonrpc: '2.0', id: ev.rpc.id, result: {tools: []}}, 200, c.otherSetCookie ?? []); return; }
    s.writeHead(404).end();
  };

  const sm = createServer(safe(mcpHandler)), sa = createServer(safe(asHandler)), so = createServer(safe(otherHandler));
  let exit = null, stdout = '', stderr = '';
  try {
    assert.ok(Number.isInteger(c.portBase));
    mcp = await listen(sm, c.portBase); as = await listen(sa, c.portBase + 1); other = await listen(so, c.portBase + 2);
    resource = mcp + '/mcp';
    const env = {PATH: dirname(node) + ';' + process.env.PATH, SystemRoot: process.env.SystemRoot ?? process.env.SYSTEMROOT,
      USERPROFILE: state, TEMP: state, TMP: state, APPDATA: state, MCP_REMOTE_CONFIG_DIR: state};
    const info = join(state, 'static.json');
    save(info, {client_id: 'fixture-client', client_secret: secret, issuer: as, token_endpoint_auth_method: 'client_secret_post'});
    const args = [cli, resource, '--transport', 'http-only'];
    if (!c.noStaticClient) args.push('--client-credentials', '--static-oauth-client-info', '@' + info);
    for (const extra of c.extraArgs ?? []) {
      args.push(extra.replaceAll('{NODE}', node).replaceAll('{PROCEDURE}', procedureRoot).replaceAll('{STATIC}', staticKey));
    }
    child = spawn(node, args, {env, cwd: root, windowsHide: true, stdio: ['pipe', 'pipe', 'pipe']});
    child.stdout.on('data', x => { stdout += x; });
    child.stderr.on('data', x => { stderr += x; });
    const close = new Promise(ok => child.once('close', (code, signal) => { closed = true; ok({code, signal}); }));
    const replies = () => stdout.split('\n').filter(Boolean).map(line => { try { return JSON.parse(line); } catch { return null; } }).filter(Boolean);
    const waitReply = async (id, ms) => {
      const end = Date.now() + ms;
      while (!closed && Date.now() < end) { if (replies().some(m => m.id === id)) return true; await sleep(25); }
      return replies().some(m => m.id === id);
    };
    const sendLine = message => { if (!closed) child.stdin.write(JSON.stringify(message) + '\n'); };
    const got = {};
    sendLine({jsonrpc: '2.0', id: 1, method: 'initialize', params: {protocolVersion: '2025-11-25', capabilities: {}, clientInfo: {name: 'own-cookie-wrapper', version: '1'}}});
    got.initialize = await waitReply(1, 15000);
    if (got.initialize) {
      sendLine({jsonrpc: '2.0', method: 'notifications/initialized'});
      await sleep(200);
      sendLine({jsonrpc: '2.0', id: 2, method: 'tools/list'});
      got.list2 = await waitReply(2, 8000);
      sendLine({jsonrpc: '2.0', id: 3, method: 'tools/list'});
      got.list3 = await waitReply(3, 8000);
    }
    await sleep(200);
    if (!closed) child.stdin.end();
    exit = await Promise.race([close, sleep(10000).then(() => null)]);
    let forced = false;
    if (!exit) { forced = true; child.kill(); exit = await Promise.race([close, sleep(3000).then(() => null)]); }
    for (const server of [sm, sa, so]) { server.closeAllConnections(); if (server.listening) await new Promise(ok => server.close(ok)); }
    const clean = text => [secret, token, staticKey].reduce((t, v) => t.split(v).join('[FIXTURE-CREDENTIAL]'), text);
    writeFileSync(join(dir, 'stdout.log'), clean(stdout));
    writeFileSync(join(dir, 'stderr.log'), clean(stderr));
    const replyOf = id => { const m = replies().find(x => x.id === id); return m ? (m.error ? {error: m.error} : {result: true}) : null; };
    const result = {
      id: c.id, version, case: c,
      origins: {MCP: mcp, AS: as, OTHER: other},
      command_args: args.slice(1).map(a => a.split(staticKey).join('<static>').split(state).join('<state>').split(runtimeDist).join('<dist>').split(node).join('<node>').split(procedureRoot).join('<procedure>')),
      replies: {initialize: replyOf(1), list2: replyOf(2), list3: replyOf(3)},
      got, exit, forced_stop: forced, capture_errors: captureErrors,
      events,
    };
    save(join(dir, 'RESULT.json'), result);
    return result;
  } finally {
    if (child && !closed) { child.kill(); await new Promise(ok => child.once('close', ok)); }
    for (const server of [sm, sa, so]) { server.closeAllConnections(); if (server.listening) await new Promise(ok => server.close(ok)); }
    const real = realpathSync(state), expected = realpathSync(dir);
    assert.ok(real.startsWith(expected + sep) && real.split(sep).at(-1).startsWith('state-'));
    rmSync(real, {recursive: true});
  }
}

const cases = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const results = [];
for (const c of cases) {
  const r = await run(c);
  results.push(r);
  const view = r.events.filter(e => e.role).map(e => `${e.role} ${e.method} ${e.path}${e.rpc?.method ? ' [' + e.rpc.method + ']' : ''} cookie=${e.cookie ?? '-'}`);
  console.log(JSON.stringify({id: c.id, version, replies: r.replies, exit: r.exit, requests: view}));
}
save(join(root, 'RESULTS.json'), results);
