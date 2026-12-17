import React from 'react';
import {AbsoluteFill, Composition, Easing, interpolate, registerRoot, useCurrentFrame, Audio, staticFile} from 'remotion';
import '@fontsource/dm-sans/latin-500.css';
import '@fontsource/dm-sans/latin-700.css';
import '@fontsource/fraunces/latin-600.css';
import cues from './cues.json';

const ink='#142f30', paper='#fbf4dd', red='#b7351f';
const slide=(f:number,a:number,b:number)=>interpolate(f,[a,b],[0,1],{
 extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.bezier(.2,.85,.25,1)
});
const serif='Fraunces, serif';
const Label=({x,y,children,color=ink}:{x:number;y:number;children:React.ReactNode;color?:string})=>
 <text x={x} y={y} fill={color} fontSize={26} fontWeight={700} letterSpacing={3}>{children}</text>;

// Each punched mark represents one visitor. Only the first ten are filled.
const Ticket=({b,f}:{b:boolean;f:number})=>{
 const total=b?200:100, color=b?'#a5dad2':'#ffbd62';
 const t=f-(b?12:0), arrival=slide(t,-24,26), unfold=slide(f,136,192);
 const reveal=slide(f,b?315:242,b?336:263), rate=slide(f,b?493:431,b?511:449);
 const x=(b?539:103)+(1-arrival)*(b?500:-500);
 const y=567+(1-unfold)*(b?83:13)+Math.sin(t*.046)*3*(1-unfold);
 const rot=(b?7:-7)*(1-unfold)+(b?16:-16)*(1-arrival);
 const emphasis=slide(f,620,636);
 const pulse=(start:number,end:number)=>slide(f,start,start+12)-slide(f,end-12,end);
 const focus=pulse(b?315:242,b?375:315)+pulse(b?493:431,b?546:493);
 const scan=slide(f,383,402)-slide(f,412,431);
 return <g transform={`translate(${x-8*focus} ${y-21*focus}) scale(${1+focus*.04}) rotate(${rot} 201 325)`}>
  <path fill={color} d="M0 0H404V203a19 19 0 0 0 0 38V780H0V241a19 19 0 0 0 0-38Z"/>
  <path d="M25 222H379" stroke={ink} strokeWidth={2} strokeDasharray="7 9"/>
  <Label x={32} y={55}>PROMOSI {b?'B':'A'}</Label>
  <text x={29} y={178} fontFamily={serif} fontSize={128}>10</text>
  <text x={194} y={173} fontSize={34} fontWeight={500}>pendaftar</text>
  <g opacity={reveal}>
   <rect x={24} y={252} width={355*emphasis} height={61} fill={ink}/>
   <text x={37} y={296} fontSize={37} fill={emphasis>.42?paper:ink} fontWeight={700}>{total} pengunjung</text>
  </g>
  <rect x={27} y={328} height={32} width={350*scan} fill={paper}/>
  {Array.from({length:total},(_,i)=>{
    const col=i%10,row=Math.floor(i/10);
    const v=i<10?slide(t,22+i*2,32+i*2):slide(f,(b?315:242)+row*1.3+col*.45,(b?315:242)+row*1.3+col*.45+12);
    const gap=32-16*unfold;
    return <circle key={i} cx={49+col*34} cy={344+row*gap} r={(i<10?7:5.3)*v}
      fill={i<10?ink:'none'} stroke={ink} strokeWidth={v*1.7}/>;
  })}
  <g opacity={1-reveal}><text x={201} y={561} textAnchor="middle" fontSize={132} fontFamily={serif}>?</text></g>
  {!b&&<g opacity={slide(f,340,358)-slide(f,422,434)}>
   <path d="M68 543q-22 63 28 73h176l-16 -16m16 16l-16 16" strokeWidth={4} stroke={ink} fill="none" pathLength={1} strokeDasharray="1" strokeDashoffset={1-slide(f,338,365)}/>
   <text x={89} y={584} fontSize={28} fontWeight={700}>B punya 2× lipat</text>
  </g>}
  <path d="M32 672H372" stroke={ink} strokeWidth={2}/>
  <g opacity={rate} transform={`translate(0 ${20*(1-rate)})`}>
   <text x={32} y={743} fontSize={35} fontWeight={500}>10 / {total}</text>
   <text x={367} textAnchor="end" y={751} fontSize={76} fontWeight={700}>{1000/total}%</text>
  </g>
 </g>
};
const titles=[
 [0,'Sama-sama','sepuluh.'],[102,'Sama bagus','juga?'],[164,'Mari buka','datanya.'],[242,'Siapa yang','datang?'],[375,'Berapa','persennya?'],[546,'Dua hasil','berbeda.'],[620,'Cek dulu','pembaginya.']
] as const;
const Film=()=>{
 const f=useCurrentFrame();
 const [start,line1,line2]=[...titles].reverse().find(([s])=>s<=f)!;
 const cue=[...cues].reverse().find(c=>Number(c[0])<=f)!;
 const accent=slide(f,start+5,start+22);
 return <AbsoluteFill style={{background:paper,fontFamily:'DM Sans, sans-serif',color:ink}}>
  <Audio src={staticFile('paper.wav')}/>
  <svg viewBox="0 0 1080 1920" fill={ink} style={{width:'100%',height:'100%'}}>
   <defs><pattern id="p" width={9} height={9} patternUnits="userSpaceOnUse"><circle cx={3} cy={3} r={.8} fill={ink} opacity={.09}/></pattern></defs>
   <rect width={1080} height={1920} fill="url(#p)"/>
   <path d="M94 161h852" stroke={ink} strokeWidth={3}/>
   <Label x={96} y={139}>MEKARA  /  BUSINESS 101</Label><Label x={809} y={139}>VOL. 14</Label>
   {[line1,line2].map((line,i)=>{
     const v=start===0?1:slide(f,start+i*2-4,start+8+i*2);
     return <text key={i} x={87} y={332+i*126+26*(1-v)} fontSize={line.length>11?119:132} fontFamily={serif} fontWeight={600} letterSpacing={-5} opacity={v} fill={i?red:ink}>{line}</text>;
   })}
   <path d="M97 512 Q270 495 441 508" fill="none" pathLength={1} stroke={red} strokeWidth={7} strokeDasharray="1" strokeDashoffset={1-accent} strokeLinecap="round"/>
   <Ticket f={f} b={false}/><Ticket f={f} b/>
   <g opacity={slide(f,186,208)}><circle cx={122} cy={1407} r={9}/><text x={146} y={1418} fontSize={30}>Mendaftar</text>
   <circle cx={369} cy={1407} r={8} stroke={ink} strokeWidth={2} fill="none"/><text x={393} y={1418} fontSize={30}>Tidak mendaftar</text>
   <Label x={755} y={1417}>ILUSTRASI</Label></g>
   <path d="M98 1672h839" stroke={ink} strokeOpacity={.2} strokeWidth={3}/>
   <path d={`M98 1672h${839*f/719}`} stroke={red} strokeWidth={5}/>
  </svg>
  <div style={{position:'absolute',top:1490,left:80,width:860,textAlign:'center',fontSize:48,lineHeight:1.23,fontWeight:700}}>{cue[1]}<br/>{cue[2]}</div>
 </AbsoluteFill>
};
const Root=()=> <Composition id="Mekara-E14" component={Film} width={1080} height={1920} fps={30} durationInFrames={720}/>;
registerRoot(Root);
