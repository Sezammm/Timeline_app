// Windows, Node.js 24. Run npm.cmd ci before the first build.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const root = path.resolve(__dirname, '..');
const pkg = require(path.join(root, 'package.json'));
const cfg = require(path.join(root, 'src-tauri/tauri.conf.json'));
if (pkg.name !== 'timeline-app' || !pkg.version.startsWith('2.') || cfg.version !== pkg.version)
  throw new Error('Expected matching Timeline v2 versions.');
if (!fs.existsSync(path.join(root, 'node_modules/.bin/tauri.cmd')))
  throw new Error('Run npm.cmd ci in the repository root first.');
const target = path.resolve(process.argv[2] || path.join(root, 'src-tauri/target'));
const tmp = path.join(target, 'temp');
fs.mkdirSync(tmp, {recursive:true});
execFileSync('cmd.exe', ['/d','/c','npm.cmd run tauri build -- --no-bundle'], {
  cwd: root, stdio:'inherit',
  env:{...process.env, CARGO_TARGET_DIR:target, TEMP:tmp, TMP:tmp, TMPDIR:tmp}
});
const exe = path.join(target,'release','timeline-app.exe');
const bytes = fs.readFileSync(exe);
if (bytes.subarray(0,2).toString() !== 'MZ') throw new Error('Invalid executable');
console.log('BUILD OK:', exe);
console.log('SHA256:', createHash('sha256').update(bytes).digest('hex'));
