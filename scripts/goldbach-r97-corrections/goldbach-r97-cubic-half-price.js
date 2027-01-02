"use strict";
const fs=require("fs"),crypto=require("crypto"),src=fs.readFileSync('goldbach-r79-rank6-exact-cubic-chord-worker.js','utf8');
const get=n=>JSON.parse(src.match(new RegExp('\\b'+n+'=("(?:(?:\\\\.)|[^"\\\\])*")'))[1]);
const score=get('score').replace('g<1000||v>1667','g<S/10||v>Math.ceil(S/6)');
const vol=get('vol');
let c=get('chord').split('let Z=')[0];
c=c.replace('const S=10000n','const S=BigInt(SCALE)').replace('{length:10001}','{length:SCALE+1}').replace('gg=10000-n*g,vv=10000-n*v','gg=SCALE-n*g,vv=SCALE-n*v').replace('let h=BigInt(tick)','let h=BigInt(tick*SCALE/10000)').replace('score(EE,g,v,10000,volume)','score(EE,g,v,SCALE,volume)');
if(c.includes('10000-n*')||c.includes('g,v,10000,volume')||c.includes('length:10001'))throw Error('remaining scale literals');
const api=new Function('scoreCode','volumeCode','CUT','BASE','END','SCALE',c+`
function price(g,v,E){
 let q=moments(E,g,v,6);
 if(!q||!q.up)return [0n,0n,0n,1n,0n,1n];
 const {lo,up,d,pdMin,pdMax,den}=q;
 const k=6n;
 let [xl,xu]=X6(g,v);
 xl=max(xl,conditionalXL(BigInt(g),q.q,q.xmax));
 xu=min(xu,conditionalXU(BigInt(g),BigInt(v),q.q,q.phiMin,q.phiDen)+longCorrection(BigInt(g)));
 if(xl>xu)throw Error('score crossing');
 let L=xl<0n?floor(xl*up*S**k,d*pdMin):floor(xl*lo*den,d*pdMax),U=xu<0n?ceil(xu*lo*den,d*pdMax):ceil(xu*up*S**k,d*pdMin);
 L+=q.layer;U-=q.layerU;
 if(!q.exact) {
   // A scaled slice can have fewer surviving mark endpoints than its parent after clipping.
   // Use the exact same uniform score formula irrespective of endpoint count.
   const EE=E.map(([x,c])=>[x,c]).reduce((a,x,i,all)=>{if(i%2===0){let u=Math.min(all[i+1][0],Number(S)-5*g);if(x[0]<u){a.push(x,[u,1]);}}return a},[]);
   q.exact=score(EE,g,v,SCALE,volume);
 }
 let [jln,jld,jun,jud,vn,vd]=q.exact;
 if(jln*jud!==jun*jld)throw Error('nonexact');
 let Jmin=xl*vn,Jmax=xu*vn,Jden=T*vd;
 if(jln*Jden<Jmin*jld||jun*Jden>Jmax*jud)throw Error('J exact outside bounds');
 let vl=max(L,xl<0n?floor(xl*vn*S**k,vd*pdMin):floor(xl*vn*den,vd*pdMax));
 let vu=min(U,xu<0n?ceil(xu*vn*den,vd*pdMax):ceil(xu*vn*S**k,vd*pdMin));
 let l=vl,u=vu,ln=den,ld=pdMax,un=S**k,ud=pdMin,delta=un*ld-ln*ud;
 if(delta<0n)throw Error('density bounds');
 let bl=floor(ln*jln*T,ld*jld),bu=ceil(ln*jun*T,ld*jud);
 if(xl>=0n){l=max(l,bl);u=min(u,ceil(un*jun*T,ud*jud));}
 else if(xu<=0n){l=max(l,floor(un*jln*T,ud*jld));u=min(u,bu);}
 else{let PN=xu*(jun*T*vd-xl*vn*jud),NN=(-xl)*(xu*vn*jld-jln*T*vd),DDu=(xu-xl)*jud*vd,DDl=(xu-xl)*jld*vd;l=max(l,bl-ceil(delta*NN,ud*ld*DDl));u=min(u,bu+ceil(delta*PN,ud*ld*DDu));}
 if(l>u)throw Error('exact price crossing');
 return [l,u,jln,jld,vn,vd];
}
return {price,signed,max,min};
`);
const o=api(score,vol,6,1000,1112,10000),d=api(score,vol,6,1000,1112,20000);
const j=0,file=fs.readFileSync('shards1000/merged-s0.json'),rows=JSON.parse(file).rows;rows.sort((a,b)=>{let x=BigInt(a[2])-BigInt(a[3]),y=BigInt(b[2])-BigInt(b[3]);if(x<0n)x=-x;if(y<0n)y=-y;return x>y?-1:x<y?1:a[0]<b[0]?-1:1});
let receipts=[],total=[0n,0n],strict=0,broad=0,short=0;const toStr=x=>x.map(String);
for(let idx=0;idx<rows.length&&(broad<20||short<6);idx++){
 let [hex,el,eu,ol,ou]=rows[idx],bits=BigInt('0x'+hex).toString(2),E=[];
 let hl=BigInt(el)-BigInt(ou),hu=BigInt(eu)-BigInt(ol);
 for(let a=0;a<bits.length;){let b=a+1;while(b<bits.length&&bits[b]===bits[a])++b;
 let g=1000+bits.length-b,v=1000+bits.length-a;
 if(bits[a]==='1'){E.push([g,-1],[v,1]);}
 else if((v=Math.min(v,1112))>g&&E.length>6&&((v===g+1&&short<6)||(v>g+1&&broad<20))){
  const p=o.price(g,v,E),E2=E.map(([x,c])=>[2*x,c]),w=d.price(2*g,2*v,E2),mid=g+v;
  if(!p[4]){a=b;continue;}
  for(let k of [2,4])if(p[k]*w[k+1]!==w[k]*p[k+1])throw Error('scale exact');
  if(p[0]!==w[0]||p[1]!==w[1])throw Error('scale tariff');
  let l=d.price(2*g,mid,E2),r=d.price(mid,2*v,E2);
  for(let k of [2,4])if(w[k]*l[k+1]*r[k+1]!==w[k+1]*(l[k]*r[k+1]+r[k]*l[k+1]))throw Error('additivity');
  let L=o.max(p[0],l[0]+r[0]),U=o.min(p[1],l[1]+r[1]);if(L>U)throw Error('intersection');
  let old=o.signed(hl,hu,p[0],p[1]),fresh=o.signed(hl,hu,L,U),delta=[fresh[0]-old[0],old[1]-fresh[1]];
  if(delta[0]<0n||delta[1]<0n)throw Error('monotonicity');
  total=total.map((x,i)=>x+delta[i]);strict+=Number(delta.some(x=>x>0n));v===g+1?short++:broad++;
  receipts.push({idx,hex,g,v,mid,E:E.slice(),whole:toStr(p),double:toStr(w),left:toStr(l),right:toStr(r),intersect:toStr([L,U]),oldSigned:toStr(old),newSigned:toStr(fresh),delta:toStr(delta)});
 }
 a=b;
 }
}
console.log(JSON.stringify({scope:'actual s0 trial only; not booked',input_sha256:crypto.createHash('sha256').update(file).digest('hex'),short,broad,strict,total:toStr(total),receipts}));
