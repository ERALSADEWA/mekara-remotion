import fs from 'node:fs';
import assert from 'node:assert/strict';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const episodes=read('briefs/episodes.json');
assert.equal(episodes.length,70);
for(const k of ['id','filename','voice','title'])assert.equal(new Set(episodes.map(e=>e[k])).size,70,k);
for(const e of episodes){
 const [m,s]=e.at.split(':').map(Number);
 const url=new URL(e.url);
 assert.equal(url.searchParams.get('t'),(m*60+s)+'s',e.id);
 assert.equal(url.searchParams.get('v'),e.source==='Meta Technology Intro'?'DaB6yg1c94M':'qoyQVbIXThk');
 assert.equal(e.producer,e.account==='Roby'?'Eral':e.account);
 assert(e.filename.startsWith(e.account+' '));
 assert(!/morarepublic|re:connect|mora pulse|myrepublic|kick.off|bizmate|xlsmart/i.test(e.voice),e.id);
}
const cues=read('src/cues.json');
let last=-1;
for(const [f,a,b] of cues){
 assert(f>last&&f<720&&Number.isInteger(f));
 assert(Math.max(a.length,b.length)<=35);
 last=f;
}
assert.equal(cues[0][0],0);
assert.equal(cues.flatMap(c=>c.slice(1)).filter(Boolean).join(' '),episodes.find(r=>r.id==='E14').voice);
console.log('70 unique briefs, sources, assignments and E14 caption text OK. Visual review still required.');
