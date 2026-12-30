"use strict";
const ceil=(n,d)=>(n+d-1n)/d, eq=(v,w)=>{if(v!==w)throw Error(v+" != "+w)};
if(32n*(1957n*4410n+720n)>=87n*720n*4410n)throw Error("e enclosure");
const piL=157n,piLd=50n,piU=22n,piUd=7n;
const sibN=piU*18n*600n*piLd**3n*piUd**4n -piL**3n*600n*piUd**5n+piU**5n*18n*piLd**3n;
const sibD=18n*600n*piLd**3n*piUd**5n;
if(sibN>=2n*sibD)throw Error("Si(π) enclosure");
if(11n**7n>=6n**4n*4n**7n)throw Error("log 6 > 7/4");
if(87n**6n>=404n*32n**6n||87n**8n>=15n**3n*32n**8n||87n**4n>=4n**3n*32n**4n||87n**3n>=21n*32n**3n)throw Error("exponential brackets");
const fac=[1n,1n,2n,6n,24n], g=[0n,0n,2n,8n,8n], q=3n;
let H=Array(5).fill(0n),K=Array(5).fill(0n);
function part(j,m,arr,J,M){
 if(j===0){
  if(m)return;
  let den=1n, div=1n, ns=0n;
  for(const v of arr){den*=fac[v];div*=BigInt(v);ns+=BigInt(v);}
  const amp=fac[M]/den*g[M];
  H[J]+=24n*amp/div;K[J]+=24n*amp*ns/div;
  return;
 }
 for(let v=1;v<=m-(j-1);v++)part(j-1,m-v,[...arr,v],J,M);
}
for(let j=1;j<=4;j++)for(let m=Math.max(2,j);m<=4;m++)part(j,m,[],j,m);
const hc=H.map(String).join(","),kc=K.map(String).join(",");
eq(hc,"0,136,1472,4608,4608");eq(kc,"0,432,5120,17280,18432");
let sum=0n;for(let j=1;j<=4;j++)sum+=(K[j]+2n*q*H[j])*q**BigInt(j)/fac[j];
eq(sum/24n,17676n);
const scale=10n**30n, br=8093354927222295538109283480777n;
function est(R,invdelta){
 const a=1351n*3n**BigInt(R-1), b=4n**BigInt(R-1);
 const c=17676n*1100n*(50n*invdelta)**4n, d=3n**BigInt(R);
 return [ceil(scale*a,b),ceil(scale*c,d),ceil(br*(a*d+c*b),b*d)];
}
const r80=est(80,10000n),r100=est(100,1000000n);
eq(r80.join(","),"182177675744032481936550,8221599513472999359565,1540968912544886090126393");
eq(r100.join(","),"577724020326721553696,235793171241533249006,6584083370758979106099");
console.log(JSON.stringify({H:hc,K:kc,sum:String(sum/24n),r80:r80.map(String),r100:r100.map(String)}));

const r172=est(172,10n**13n);
eq(r172[2],851813291630569n);
console.log(JSON.stringify({sameFixedTaperRank172:r172.map(String)}));
