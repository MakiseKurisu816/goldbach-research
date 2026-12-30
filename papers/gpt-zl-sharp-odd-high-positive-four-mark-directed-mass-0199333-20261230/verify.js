"use strict";
// Exact rational directed four-mark ordinary positive-mass enclosure.
// All Number arithmetic is on small integers, with corrected integer division;
// aggregate products and final sums use BigInt.
const N=128,m=N*16,S=3*10**7,T=32,imax=(T+5)*m;
function ceil(a,b){if(!(Number.isSafeInteger(a)&&Number.isSafeInteger(b)&&a>=0&&b>0&&a+b<Number.MAX_SAFE_INTEGER))throw Error("unsafe "+a+" "+b);let q=Math.floor(a/b);if(q*b<a)q++;if((q-1)*b>=a)q--;return q}
const E=new Float64Array(imax+1),O3=E.slice(),E4=E.slice(),E2=E.slice();
for(let i=2*m+1;i<=imax;i++){let j=i-m;E[i]=E[i-1]+ceil(S+O3[j],j-1);O3[i]=O3[i-1]+ceil(E[j],j-1);E4[i]=E4[i-1]+ceil(O3[j],j-1);E2[i]=E2[i-1]+ceil(S,j-1)}
const mul=(a,b)=>ceil(a*b,S);
function den(arr,l,h,start,cap){if(h<=start*N)return 0;l=Math.max(l,start*N);return Math.min(cap,ceil(arr[h*m/N]*N,l))}
const H=2*N,Acount=3*N,J7=new Uint32Array(H*Acount),Jhi=J7.slice(),Jall=J7.slice();
const xbins=[];for(let x=N;x<T*N;){let y=x+(x<8*N?1:4);xbins.push([x,y]);x=y}
const tailAll=ceil(S*284*288625,1000*1000000);
const tail7=ceil(S*110,1000*32);
let check=0;
for(let h=0;h<H;h++){
 const pp=xbins.map(([x,y])=>{let y0=x+2*h, y1=y+2*(h+1), o1=ceil(S*N,x), o3=den(O3,x,y,3,S), o=Math.min(S,o1+o3), ee=den(E,y0,y1,2,284*S/1000),e2=den(E2,y0,y1,2,284*S/1000),e4=den(E4,y0,y1,4,284*S/1000);let p7=mul(o1,e2),pa=mul(o,ee),ph=Math.min(pa,mul(o3,ee)+mul(o1,e4));return [p7,ph,pa]});
 for(let ai=0;ai<Acount;ai++){let C=N+ai+2*h,a=ceil(tail7*N,2*T*N+C),b=ceil(tailAll*N,2*T*N+C),c=b;for(let k=0;k<xbins.length;k++){let [x,y]=xbins[k],[p7,ph,pa]=pp[k],v=ceil(S*2*(y-x)*N,(2*x+C)*(2*y+C));a+=mul(p7,v);b+=mul(ph,v);c+=mul(pa,v)}if(![a,b,c].every(Number.isSafeInteger))throw Error("J unsafe");J7[h*Acount+ai]=a;Jhi[h*Acount+ai]=b;Jall[h*Acount+ai]=c;check=Math.max(check,c)}
}
const cbp=x=>x>0?x*x*x:0;
function numA(q,u,v){let t=q+(u+v)/2;return cbp(t)-cbp(t-u)-cbp(t-v)+cbp(t-u-v)}
const s7=Array(N).fill(0n),shi=s7.slice(),sa=s7.slice();
for(let k=1;k<N;k++)for(let j=0;j<=k;j++)for(let i=0;i<=j;i++){let ai=i+j+k, u=4*i+2,v=4*j+2,de=24*u*v,lim=Math.min(H,Math.ceil((N+i+j+k+3)/2)),a=0,b=0,c=0,rm=2*k-2,rp=2*(k+1)+2;
for(let h=0;h<lim;h++){let z0=2*N-4*h,z1=z0-4;
let U=numA(z0+rp,u,v)-numA(z1+rp,u,v)-numA(z0-rp,u,v)+numA(z1-rp,u,v);
let y0=2*N+4*h,y1=y0+4,L=rm>0?numA(y1+rm,u,v)-numA(y0+rm,u,v)-numA(y1-rm,u,v)+numA(y0-rm,u,v):0;
let w=ceil(S*Math.min(de,Math.max(0,U-L)),de);
a+=w*J7[h*Acount+ai];b+=w*Jhi[h*Acount+ai];c+=w*Jall[h*Acount+ai];}
if(![a,b,c].every(Number.isSafeInteger))throw Error("cell sum unsafe");
let rep=i===k?1:i===j||j===k?3:6;s7[k]+=BigInt(a)*BigInt(rep);shi[k]+=BigInt(b)*BigInt(rep);sa[k]+=BigInt(c)*BigInt(rep)}
const P=10n**24n,up=(x,y)=>(x+y-1n)/y;let u7=0n,uh=0n,ua=0n;for(let k=1;k<N;k++){let d=6n*BigInt(S)**2n*BigInt(N)**3n*BigInt(k);u7+=up(8n*P*s7[k],d);uh+=up(8n*P*shi[k],d);ua+=up(8n*P*sa[k],d)}
const tiny=up(8n*284n*P,1000n*3n*6n*BigInt(N)**3n),all=ua+tiny,total=u7+uh+tiny;
const old3=3439766819310933246570186n,r5=1940994692555748264453088n,hi=2921686087754630816875462n,tuned3=1720922058321343571443450n;
const loss1=2n*up(all*(old3+r5+hi),P),loss75=8n*up(all*(tuned3+r5+hi),P);
const out={N,check,tailAll,xbins:xbins.length,u7:String(u7),uh:String(uh),ua:String(ua),tiny:String(tiny),total:String(total),all:String(all),loss1:String(loss1),loss75:String(loss75),threshold75:String(20n*P-loss75)};
const expected={check:732764,tailAll:2459085,xbins:1664,u7:"14014101674657919681393",uh:"6013381831063358510107",ua:"19933280306187190951837",tiny:"60187445746527778",total:"20027543693167024719278",all:"19933340493632937479615",loss1:"330991029867594173499688",loss75:"1049865576458355766850528",threshold75:"18950134423541644233149472"};
for(const k in expected)if(out[k]!==expected[k])throw Error("receipt "+k);
console.log(JSON.stringify(out));
