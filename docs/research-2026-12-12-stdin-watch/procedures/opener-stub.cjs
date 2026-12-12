'use strict';
// Preload for the CLI under test (node --require opener-stub.cjs dist/proxy.js ...).
// It replaces child_process.spawn so that no browser or shell is started: every spawn request is written to the
// file named by STDIN_PROBE_OPENED and answered with an inert object. It also prints what fstat reports for fd 0.
const fs = require('node:fs');
const cp = require('node:child_process');
const mod = require('node:module');
const { EventEmitter } = require('node:events');
const path = require('node:path');

let type;
try {
  const s = fs.fstatSync(0);
  type = { isFIFO: s.isFIFO(), isSocket: s.isSocket(), format: (s.mode & 0o170000).toString(8) };
} catch (e) {
  type = { error: String((e && e.code) || e) };
}
process.stderr.write('STDIN-TYPE ' + JSON.stringify(type) + '\n');

cp.spawn = (file, args = []) => {
  const list = Array.isArray(args) ? args.map(String) : [];
  const at = list.indexOf('-EncodedCommand');
  const text = at >= 0 && list[at + 1] ? Buffer.from(list[at + 1], 'base64').toString('utf16le') : list.join(' ');
  const url = (text.match(/https?:\/\/[^\s"'?]+/) || [null])[0];
  fs.writeFileSync(process.env.STDIN_PROBE_OPENED, JSON.stringify({ program: path.basename(String(file)), target: url }));
  const child = new EventEmitter();
  Object.assign(child, { pid: 0, stdin: null, stdout: null, stderr: null, unref() {}, ref() {}, kill() { return true; } });
  process.nextTick(() => child.emit('spawn'));
  return child;
};
mod.syncBuiltinESMExports();
