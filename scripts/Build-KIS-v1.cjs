// Run from the original Windows project root with Node.js 24.
// Builds in a temporary directory and exports binaries under the user profile.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {createHash} = require('node:crypto');
const {execFileSync} = require('node:child_process');
const assert = require('node:assert/strict');
const read = f => fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'');
const json = f => JSON.parse(read(f));
const cli = path.resolve('node_modules/@tauri-apps/cli/tauri.js');
assert(fs.existsSync(cli),'Run from timeline-app with the local Tauri CLI installed.');
const cfgPath = 'src-tauri/tauri.conf.json';
const cfg = json(cfgPath);
assert.equal(json('package.json').name,'timeline-app');
assert.equal(json('package.json').version,'1.0.0');
assert.equal(cfg.version,'1.0.0');
assert.equal(cfg.build.frontendDist,'../src');
assert(cfg.app.windows[0].title.includes('(summertime)'));
const html = read('src/index.html');
assert(html.includes('ver. 1.0'));
const pattern = /time:\s*"(\d\d:\d\d)"/g;
const slots = s => Array.from(s.matchAll(pattern),m => m[1]);
const summer = slots(read('src/index [summertime].html'));
const winter = slots(read('src/index [wintertime].html'));
assert.deepEqual(slots(html),summer);
assert.equal(summer.length,8);
assert.deepEqual(winter,summer.map(s => String(Number(s.slice(0,2))-1).padStart(2,'0')+s.slice(2)));
const base=fs.mkdtempSync(path.join(os.tmpdir(),'KIS-v1-'));
const work=path.join(base,'work'), out=path.join(os.homedir(),path.basename(base)+'-release');
fs.mkdirSync(work);fs.mkdirSync(out);
console.log('Build directory:',base);
for(const name of ['src','src-tauri','package.json','package-lock.json']){
  fs.cpSync(name,path.join(work,name),{recursive:true,filter: f=>{
    if(['target','gen','.git','node_modules'].includes(path.basename(f)))return false;
    assert(!fs.lstatSync(f).isSymbolicLink(),'Unexpected link: '+f);
    return true;
  }});
}
const target=path.join(base,'target');
const sums=[];
for(const [label,times] of [['Summer',summer],['Winter',winter]]){
  let i=0;
  const page=html.replace(pattern,()=> 'time: "'+times[i++]+'"');
  assert.deepEqual(slots(page),times);
  fs.writeFileSync(path.join(work,'src/index.html'),page);
  const config=structuredClone(cfg);
  config.app.windows[0].title=cfg.app.windows[0].title.replace('(summertime)','('+label.toLowerCase()+'time)');
  fs.writeFileSync(path.join(work,cfgPath),JSON.stringify(config,null,2));
  console.log(label,times.join(' '));
  execFileSync(process.execPath,[cli,'build','--no-bundle'],{
    cwd:work,stdio:'inherit',env:{...process.env,CARGO_TARGET_DIR:target}
  });
  const exe=path.join(target,'release','timeline-app.exe');
  const name='KIS-Timeline-v1.0.0-'+label+'.exe';
  const bytes=fs.readFileSync(exe);
  assert.equal(bytes.subarray(0,2).toString(),'MZ');
  const hash=createHash('sha256').update(bytes).digest('hex');
  assert(!sums.some(x=>x.startsWith(hash)),'Both binaries are identical. Check the build.');
  fs.copyFileSync(exe,path.join(out,name),fs.constants.COPYFILE_EXCL);
  sums.push(hash+'  '+name);
}
fs.writeFileSync(path.join(out,'SHA256SUMS.txt'),sums.join('\r\n')+'\r\n');
console.log(sums.join('\n'));
console.log('BUILD OK:',out);
