
"use strict";
const N=128,C=32,f=N/C,m=N*16,S=3*10**7,T=32,imax=(T+5)*m;
const bands=[[4100,4284],[4170,4350],[4270,4368],[3950,4175],[3750,4050],[3650,4000]];
function ceil(a,b){if(!(Number.isSafeInteger(a)&&Number.isSafeInteger(b)&&a>=0&&b>0&&a+b<Number.MAX_SAFE_INTEGER))throw Error("unsafe "+a+" "+b);let q=Math.floor(a/b);if(q*b<a)q++;if((q-1)*b>=a)q--;return q}
const fl=(a,b)=>a>=0?Math.floor(a/b):-ceil(-a,b);
const ce=(a,b)=>a>=0?ceil(a,b):-Math.floor(-a/b);
const E=new Float64Array(imax+1),O3=E.slice();
for(let i=2*m+1;i<=imax;i++){let j=i-m;E[i]=E[i-1]+ceil(S+O3[j],j-1);O3[i]=O3[i-1]+ceil(E[j],j-1)}
const mul=(a,b)=>ceil(a*b,S);
function den(arr,l,h,start,cap){if(h<=start*N)return 0;l=Math.max(l,start*N);return Math.min(cap,ceil(arr[h*m/N]*N,l))}
const H=2*N,Acount=3*N;
const xbins=[];for(let x=N;x<T*N;){let y=x+(x<8*N?1:4);xbins.push([x,y]);x=y}
const NB=xbins.length,tailAll=ceil(S*284*288625,1000*1000000);
const pref=new Uint32Array(Acount*(NB+1)),tail=new Uint32Array(Acount);
function makeJ(h){
 const pp=xbins.map(([x,y])=>{let y0=x+2*h, y1=y+2*(h+1), o1=ceil(S*N,x), o3=den(O3,x,y,3,S),o=Math.min(S,o1+o3),ee=den(E,y0,y1,2,284*S/1000);return mul(o,ee)});
 for(let ai=0;ai<Acount;ai++){
  let C0=N+ai+2*h,g=0,off=ai*(NB+1);pref[off]=0;tail[ai]=ceil(tailAll*N,2*T*N+C0);
  for(let k=0;k<NB;k++){let [x,y]=xbins[k],v=ceil(S*2*(y-x)*N,(2*x+C0)*(2*y+C0));g+=mul(pp[k],v);pref[off+k+1]=g}
 }
}
const smallMasks=[0,15,8,7,4,11,2,13,1,14,12,3];
const choose=[];
for(let mask of smallMasks){for(let cc=0;cc<4;cc++)if(cc===1||cc===2||(mask===15&&cc===0)||(mask===0&&cc===3))choose.push([mask,cc&1,(cc>>1)&1]);}
const merge=xs=>{if(!xs.length)return [];xs.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let y=[xs[0].slice()];for(let i=1;i<xs.length;i++){let [l,r]=xs[i],z=y[y.length-1];if(l<=z[1]+1){if(r>z[1])z[1]=r}else y.push([l,r])}return y;};
const subtract=(xs,covered)=>{let out=[];for(let [l,r] of xs){for(let [a,b] of covered){if(b<l)continue;if(a>r)break;if(a>l)out.push([l,a-1]);l=Math.max(l,b+1);if(l>r)break}if(l<=r)out.push([l,r])}return out};
function selector(i,j,k,hc){
 let Alo=N+f*(i+j+k),Ahi=Alo+3*f,hlo=hc*f,hhi=hlo+f;
 if(2*hlo>Ahi)return [];
 const vals=[i*f,j*f,k*f,N],wid=[f,f,f,0],cands=choose.map(([mask,ad,ae])=>{let L=0,U=0;for(let b=0;b<4;b++)if(mask>>b&1){L+=vals[b];U+=vals[b]+wid[b]}return [L,U,ad+ae,ae]});
 let covered=[],out=[];
 for(let b=0;b<bands.length;b++){
  let [al,ah]=bands[b],xs=[];
  for(let [L,U,c,e] of cands)for(let seg=0;seg<2;seg++){
   let st=seg?8*N:N,en=seg?T*N-4:8*N-1,step=seg?4:1,off=seg?7*N:0;
   let A1=10000*c-2*al,B1=al*(Ahi+2*step+2*hhi)-10000*(L+2*e*hlo);
   let A2=2*ah-10000*c,B2=10000*(U+c*step+2*e*hhi)-ah*(Alo+2*hlo);
   let lo=st,hi=en;
   if(A1>0)lo=Math.max(lo,ce(B1,A1));else if(A1<0)hi=Math.min(hi,fl(-B1,-A1));else if(B1>0)continue;
   if(A2>0)lo=Math.max(lo,ce(B2,A2));else if(A2<0)hi=Math.min(hi,fl(-B2,-A2));else if(B2>0)continue;
   if(lo>hi)continue;let a=ce(lo-st,step)+off,z=fl(hi-st,step)+off;if(a<=z)xs.push([a,z]);
  }
  let actual=subtract(merge(xs),covered);if(actual.length){for(let x of actual)out.push([x[0],x[1],b]);covered=merge(covered.concat(actual));}
  if(covered.length===1&&covered[0][0]===0&&covered[0][1]===NB-1)break;
 }
 return out;
}
const cbp=x=>x>0?x*x*x:0;
function numA(q,u,v){let t=q+(u+v)/2;return cbp(t)-cbp(t-u)-cbp(t-v)+cbp(t-u-v)}
const mass=Array.from({length:bands.length+1},()=>Array(N).fill(0n));
let srcCells=0,posCells=0,nbsel=0,coarseSel=0;
for(let hc=0;hc<2*C;hc++){
 const sel=new Map();
 function getSel(i,j,k){let key=i+C*(j+C*k);if(sel.has(key))return sel.get(key);let a=selector(i,j,k,hc);sel.set(key,a);coarseSel++;return a}
 for(let h=hc*f;h<(hc+1)*f;h++){
  makeJ(h);
  for(let k=1;k<N;k++)for(let j=0;j<=k;j++)for(let i=0;i<=j;i++){
   let ai=i+j+k,lim=Math.min(H,Math.ceil((N+i+j+k+3)/2));if(h>=lim)continue;
   let u=4*i+2,v=4*j+2,de=24*u*v,rm=2*k-2,rp=2*(k+1)+2;
   let z0=2*N-4*h,z1=z0-4,U=numA(z0+rp,u,v)-numA(z1+rp,u,v)-numA(z0-rp,u,v)+numA(z1-rp,u,v);
   let y0=2*N+4*h,y1=y0+4,L=rm>0?numA(y1+rm,u,v)-numA(y0+rm,u,v)-numA(y1-rm,u,v)+numA(y0-rm,u,v):0;
   let w=ceil(S*Math.min(de,Math.max(0,U-L)),de);srcCells++;if(!w)continue;posCells++;
   let off=ai*(NB+1), total=pref[off+NB]+tail[ai], by=Array(bands.length).fill(0),rests=total,rep=i===k?1:i===j||j===k?3:6;
   let sels=getSel(Math.floor(i/f),Math.floor(j/f),Math.floor(k/f));for(let [l,r,b] of sels){let z=pref[off+r+1]-pref[off+l];if(z<0)throw Error("prefix");by[b]+=z;rests-=z;nbsel++}
   if(rests<0)throw Error("overlap");
   const rr=BigInt(rep);
   mass[bands.length][k]+=BigInt(rests*w)*rr;
   for(let b=0;b<bands.length;b++){mass[b][k]+=BigInt(by[b]*w)*rr}
  }
 }
 if(hc%8===0)console.log("progress "+hc+" coarse "+coarseSel+" selected "+nbsel);
}
const P=10n**24n,up=(x,y)=>(x+y-1n)/y;let ints=Array(bands.length+1).fill(0n);
for(let k=1;k<N;k++){let d=6n*BigInt(S)**2n*BigInt(N)**3n*BigInt(k);for(let b=0;b<ints.length;b++)ints[b]+=up(8n*P*mass[b][k],d)}
const tiny=up(8n*284n*P,1000n*3n*6n*BigInt(N)**3n);ints[bands.length]+=tiny;
console.log(JSON.stringify({N,C,bands,choose:choose.length,srcCells,posCells,nbsel,coarseSel,ints:ints.map(String),total:String(ints.reduce((a,b)=>a+b,0n)),tiny:String(tiny)}))

const expected=[4127164956050839401656n,1912636899180927382026n,217775635120874415210n,2514043428839969376832n,3164288064127104072752n,1493105346927612421144n,6504326163385610410356n];
for(let i=0;i<ints.length;i++)if(ints[i]!==expected[i])throw Error("category "+i+" "+ints[i]);if(srcCells!==57599294||posCells!==56682307||nbsel!==1054075119||coarseSel!==241959||choose.length!==26||tiny!==60187445746527778n||ints.reduce((a,b)=>a+b,0n)!==19933340493632937479976n)throw Error("receipt");
