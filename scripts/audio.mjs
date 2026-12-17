import {writeFileSync} from 'node:fs';
const rate=24000, n=rate*24, buf=Buffer.alloc(44+n*2);
buf.write('RIFF');buf.writeUInt32LE(buf.length-8,4);buf.write('WAVEfmt ',8);buf.writeUInt32LE(16,16);
[1,1].forEach((x,i)=>buf.writeUInt16LE(x,20+i*2));
buf.writeUInt32LE(rate,24);buf.writeUInt32LE(rate*2,28);buf.writeUInt16LE(2,32);buf.writeUInt16LE(16,34);
buf.write('data',36);buf.writeUInt32LE(n*2,40);
let seed=951;
const hit=(frame,hz,amp,life,noise=0)=>{
 for(let i=0;i<life*rate*6;i++){
  const k=Math.round(frame/30*rate)+i;if(k>=n)break;
  seed=(1664525*seed+1013904223)>>>0;
  const t=i/rate,x=2*Math.PI*t*hz;
  const v=amp*Math.min(t/.004,1)*Math.exp(-t/life)*(.76*Math.sin(x)+.18*Math.sin(2.01*x)+noise*(seed/2147483648-1));
  const j=44+k*2;buf.writeInt16LE(Math.round(Math.max(-32000,Math.min(32000,buf.readInt16LE(j)+v*30000))),j);
 }
};
for(const f of [2,14,102,164,242,315,375,546,620])hit(f,170,.15,.039,1);
for(const f of [242,315])for(let i=0;i<10;i++)hit(f+i*2,430+i*39,.047,.023,.5);
for(const [f,h] of [[26,330],[38,494],[109,370],[168,247],[247,330],[320,494],[432,660],[494,494],[552,370],[626,330],[688,247],[692,494]])hit(f,h,.165,.195);
writeFileSync('public/paper.wav',buf);
