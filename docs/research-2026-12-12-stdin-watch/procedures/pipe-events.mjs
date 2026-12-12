// What Node reports for a child process whose stdin is a pipe held by its parent, and whether the end of that
// pipe reaches the child: fstat type predicates, the format bits of the mode, the class of process.stdin, and the
// 'end' / 'close' events after the parent closes its side. A fourth child has stdin ignored (the null device).
//
//   node pipe-events.mjs <output directory>
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = resolve(process.argv[2] ?? '.');
mkdirSync(out, { recursive: true });
const describe = `const {fstatSync}=require('node:fs');const s=fstatSync(0);
const out={format:(s.mode&0o170000).toString(8),isFIFO:s.isFIFO(),isSocket:s.isSocket(),isCharacterDevice:s.isCharacterDevice(),isFile:s.isFile(),stdinClass:process.stdin.constructor.name,isTTY:!!process.stdin.isTTY};`;
const watch = describe + `const t0=performance.now();let bytes=0;process.stdin.on('data',c=>bytes+=c.length);
const done=ev=>{out.event=ev;out.ms=Math.round(performance.now()-t0);out.bytes=bytes;process.stdout.write(JSON.stringify(out));process.exit(0)};
process.stdin.once('end',()=>done('end'));process.stdin.once('close',()=>done('close'));setTimeout(()=>done('none-in-4s'),4000);`;
const only = describe + `process.stdout.write(JSON.stringify(out));`;
const run = (label, stdin, code, act) => new Promise((ok) => {
  const child = spawn(process.execPath, ['-e', code], { stdio: [stdin, 'pipe', 'pipe'], windowsHide: true });
  let stdout = '';
  child.stdout.on('data', (d) => { stdout += d; });
  child.on('close', (exit) => ok({ label, exit, child: stdout ? JSON.parse(stdout) : null }));
  act?.(child);
});
const results = [
  await run('pipe; the parent writes one line and closes its side 300 ms after the spawn', 'pipe', watch, (c) => { c.stdin.write('{"jsonrpc":"2.0","id":1}\n'); setTimeout(() => c.stdin.end(), 300); }),
  await run('pipe; the parent closes its side at once', 'pipe', watch, (c) => c.stdin.end()),
  await run('pipe; the parent keeps its side open for 5 s', 'pipe', watch, (c) => setTimeout(() => c.stdin.end(), 5000)),
  await run('stdin ignored (null device)', 'ignore', only),
];
const name = `pipe-events-${process.platform}-node${process.versions.node.split('.')[0]}.json`;
writeFileSync(join(out, name), JSON.stringify({ runtime: { node: process.version, platform: process.platform, arch: process.arch }, procedure: { 'pipe-events.mjs': createHash('sha256').update(readFileSync(fileURLToPath(import.meta.url))).digest('hex') }, results }, null, 2) + '\n');
console.log('written', name);
