
"use strict";
const B=BigInt,Z=10n**10n,EPS=100n,RAD=1n,TH=7n*Z/32n,STEP=5000n;
function ck(x,m){if(!x)throw Error(m)}
const RHO=5976500000n,V=1953125000n,DEFAULT=5976600000n;
const units=(RHO-V)/STEP;
ck((RHO-V)%STEP===0n&&units===804675n,"integer lattice");
let den=[],s=0n;
for(let t=1n;s+t<=units;t*=2n){den.push(t);s+=t}
const rem=units-s;if(rem>0n){den.push(rem);s+=rem}
ck(den.length===20&&rem===280388n&&s===units,"lattice shape");
let prefix=0n;
for(let t of den){ck(t>0n&&t<=prefix+1n,"no holes in the lattice");prefix+=t}
ck(prefix===units,"total");
const total=RHO+BigInt(den.length+1)*RAD;
ck(total<DEFAULT&&RHO*256n<153n*Z,"strict whole cap");
const lo=1034000000n,hi=4001500000n;
ck(lo>2n*STEP&&hi<=RHO-V,"all real a below complement cap");
// True subset: choose floor((a-STEP)/STEP)*STEP <= a-STEP,
// with actual gap in [STEP,2STEP]. At most 20 labels on either side.
const d=2n*STEP;
const w1=STEP-20n*RAD-EPS;
const w2=Z-8n*EPS-(2n*RHO-V+2n*d+41n*RAD);
const w3=2n*Z-15n*EPS-(TH+2n*RHO+3n*V+d+65n*RAD);
// Fourth wall times 32, outward radius bound 32*20+146+78*20
const w4=32n*(2n*Z-15n*EPS)-(46n*d+78n*RHO+68n*V+(32n*20n+146n+78n*20n)*RAD);
ck(w1>0n&&w2>0n&&w3>0n&&w4>0n,"all strict factor walls");
// Long source, exact c20b two-free walls, x=full opposite stride, y=left frozen.
const x=DEFAULT,y=3915500000n;
const long=[547n*Z-696n*x-334n*y,364n*Z-401n*x-295n*y];
ck(long.every(a=>a>0n),"long walls");
const two=2n*Z-2n*1034650000n-3n*x;
ck(two>0n,"two actual long interval error margin");
// Literal right j=5 word. q2 assigned to first signed A0.
const D=rem*STEP,As=[V,262144n*STEP,131072n*STEP,65536n*STEP,32768n*STEP],V1=16384n*STEP,V2=8192n*STEP;
const vp=den.slice(0,13).map(t=>t*STEP),V3=vp.reduce((a,b)=>a+b,0n);
const profile=D+As.reduce((a,b)=>a+b,0n)+V1+V2+V3;
ck(As.every(t=>t<Z/5n)&&D<Z/2n&&vp.length===13&&profile===RHO,"true right labels");
ck(new Set(vp.map(String)).size===vp.length&&vp[0]>2n*RAD,"genuine distinct prime bands");
const out={rho:RHO,v:V,units,rem,den,rad:RAD,eps:EPS,step:STEP,covered:[lo,hi],physicalUpper:total,wallMargins:[w1,w2,w3,w4],long,two,D,As,V1,V2,V3,vp,free:Z-profile};
console.log(JSON.stringify(out,(k,x)=>typeof x==="bigint"?String(x):x));
function same(x,y){ck(String(x)===String(y),"receipt "+x+" != "+y)}
same(total,"5976500021");same(w1,"4880");same(w2,"104159");same(w3,"113435");
same(w4,"41019989654");same(long[0],"2509400000");same(long[1],"88310900000");same(two,"900000");same(D,"1401940000");same(V3,"40955000");same(Z-profile,"4023500000");
