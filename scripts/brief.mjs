import {readFileSync} from 'node:fs';
const rows=JSON.parse(readFileSync('briefs/episodes.json','utf8'));
const id=process.argv[2]?.toUpperCase();
const row=rows.find(r=>r.id===id);
if(!row)throw Error('Pakai npm run brief -- E14 (atau ID yang ada dalam briefs/episodes.json)');
console.log(JSON.stringify(row,null,2));
console.log('Bandingkan dengan episode terdahulu di antrean akun ini:');
console.table(rows.filter(r=>r.account===row.account&&r.filename<row.filename).slice(-3).map(({id,title,visual})=>({id,title,visual})));
