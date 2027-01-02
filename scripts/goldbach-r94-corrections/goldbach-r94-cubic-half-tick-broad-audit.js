'use strict';
const fs=require('fs'),crypto=require('crypto');
const s=fs.readFileSync('goldbach-r79-rank6-exact-cubic-chord-worker.js','utf8');
const get=n=>JSON.parse(s.match(new RegExp('\\b'+n+'=("(?:[^"\\\\]|\\\\.)*")'))[1]);
const sc=get('score'),vol=get('vol'),scaled=sc.replace("g<1000||v>1667","g<S/10||v>Math.ceil(S/6)");
if(sc===scaled)throw Error('validate scaled range');
const score=new Function('E','g','v','S','volume',sc),scaledscore=new Function('E','g','v','S','volume',scaled),volume=new Function('E','g','v','S','n',vol);
const eq=(a,b,c,d)=>a*d===b*c;
const j=0,file=fs.readFileSync('shards1000/merged-s0.json'),rows=JSON.parse(file).rows;rows.sort((a,b)=>{let x=BigInt(a[2])-BigInt(a[3]),y=BigInt(b[2])-BigInt(b[3]);if(x<0n)x=-x;if(y<0n)y=-y;return x>y?-1:x<y?1:a[0]<b[0]?-1:1;});
let receipts=[];
for(let idx=0;idx<rows.length&&receipts.length<20;idx++){
 let h=rows[idx][0],bits=BigInt('0x'+h).toString(2),E=[];
 for(let a=0;a<bits.length;){let b=a+1;while(b<bits.length&&bits[b]===bits[a])++b;
 let g=1000+bits.length-b,v=1000+bits.length-a;
 if(bits[a]==='1'){E.push([g,-1],[v,1]);}
 else if((v=Math.min(v,1112))>g&&E.length>6&&receipts.length<20){
  const s0=score(E,g,v,10000,volume),E2=E.map(([x,c])=>[2*x,c]),w=scaledscore(E2,2*g,2*v,20000,volume),l=scaledscore(E2,2*g,2*g+1,20000,volume),r=scaledscore(E2,2*g+1,2*v,20000,volume);
  if(!eq(s0[0],s0[1],w[0],w[1])||!eq(s0[4],s0[5],w[4],w[5]))throw Error('scale mismatch');
  if(!eq(w[0],w[1],l[0]*r[1]+r[0]*l[1],l[1]*r[1])||!eq(w[4],w[5],l[4]*r[5]+r[4]*l[5],l[5]*r[5]))throw Error('additivity mismatch');
  if(l[4]<=0n||r[4]<=0n)throw Error('empty slices');
  receipts.push({idx,h,g,v,E:E.slice(),whole:s0.map(String),double:w.map(String),left:l.map(String),right:r.map(String)});
 }
 a=b;
 }
}
console.log(JSON.stringify({scope:'actual merged shard 0, first 20 positive E>6 gaps, cut at g+1/2',input_sha256:crypto.createHash('sha256').update(file).digest('hex'),count:receipts.length,receipts}));
