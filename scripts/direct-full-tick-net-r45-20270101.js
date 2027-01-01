'use strict';
// GPT and ZL. Exact full tick signed net. Input D rows [lo_tick,surplus_L,surplus_U] from four directed atlas TSV chunks, numerators Q=10^24.
const Q=10n**24n,Z=20000,ZZ=BigInt(Z);
function floor(n,d){if(n<0n)throw Error("positive expected");return n/d;}
function ceil(n,d){if(n<0n)throw Error("positive expected");return (n+d-1n)/d;}
function fdiv(n,d){return n>=0n?n/d:-((-n+d-1n)/d);}function cdiv(n,d){return -fdiv(-n,d);}
function min(a,b){return a<b?a:b;}function max(a,b){return a>b?a:b;}
function factorial(n){let f=1n;for(let j=2n;j<=n;j++)f*=j;return f;}
function sourceI(at){
 const L=new Array(Z+1).fill(Q),U=new Array(Z+1).fill(Q),fat=new Map();
 for(let i=at;i<Z;i++){
  const den=BigInt(i),d1=BigInt(i+1),dl=L[i]*den-U[i-at],du=U[i]*d1-L[i+1-at];
  L[i+1]=max(0n,fdiv(dl,den));U[i+1]=min(U[i],cdiv(du,d1));
  const k=Math.floor((i+1)/at);if(!fat.has(k))fat.set(k,ceil(Q,factorial(BigInt(k))));U[i+1]=min(U[i+1],fat.get(k));
  if(L[i+1]<0n||U[i+1]<L[i+1]||U[i+1]>Q)throw Error("Dickman enclosure");
 }
 const PL=new Array(Z).fill(0n),PU=new Array(Z).fill(0n),LP=new Array(Z+1).fill(0n),UP=new Array(Z+1).fill(0n),pmax=ceil(Q*ZZ,BigInt(at));
 for(let i=0;i<Z;i++){
  if(i>=at){let hi=i-at,lo=Q*ZZ+LP[hi],up=Q*ZZ+UP[hi]+PU[hi];PL[i]=floor(lo,BigInt(i+1));PU[i]=min(pmax,ceil(up,BigInt(i)));if(PL[i]<0n||PU[i]<PL[i])throw Error("Buchstab enclosure");}
  LP[i+1]=LP[i]+PL[i];UP[i+1]=UP[i]+PU[i];
 }
 let IL=0n,IU=0n,den=Q*ZZ**4n;function F(j){let b=BigInt(j);return 3n*b*b*ZZ-2n*b**3n;}
 for(let i=Z/2;i<Z;i++){let j=Z-i-1;if(j<at)continue;let gl=floor(L[i+1-at]*ZZ,BigInt(i+1)),gu=ceil(U[i-at]*ZZ,BigInt(i));if(gl<0n||gu<gl)throw Error("g bounds");IL+=floor(gl*PL[j]*F(j),den);IU+=ceil(gu*PU[j]*F(j+1),den);}
 if(IL<0n||IU<IL)throw Error("I bounds");return [IL,IU];
}
function edgeI(a){if(a<=350)return [0n,ceil(15n*Q,factorial(13n))];return sourceI(a*2);}


function fullTickNet(D){
 if(D.length!==2473)throw Error("surplus length");
 for(let j=0;j<D.length;j++){if(+D[j][0]!==j+2||BigInt(D[j][1])<=0n||BigInt(D[j][2])<BigInt(D[j][1]))throw Error("surplus data");}
 const I=[];for(let a=2;a<=2475;a++){let [L,U]=edgeI(a);I.push([a,L,U]);}
 let totalL=0n,totalU=0n,varU=0n,maxErr=0n,maxErrA=0,terms=[];
 const ab=x=>x<0n?-x:x;
 for(let i=0;i<I.length;i++){
  let [a,il,iu]=I[i],cl,cu;
  if(i===0){cl=-BigInt(D[0][2]);cu=-BigInt(D[0][1]);}
  else if(i===I.length-1){cl=BigInt(D.at(-1)[1]);cu=BigInt(D.at(-1)[2]);}
  else{cl=BigInt(D[i-1][1])-BigInt(D[i][2]);cu=BigInt(D[i-1][2])-BigInt(D[i][1]);}
  if(cl>cu||il<0n||iu<il)throw Error("interval");
  let v=[cl*il,cl*iu,cu*il,cu*iu],L=fdiv(v.reduce(min),Q),U=cdiv(v.reduce(max),Q);
  totalL+=L;totalU+=U;varU+=max(ab(cl),ab(cu));if(U-L>maxErr){maxErr=U-L;maxErrA=a;}
  terms.push([a,il.toString(),iu.toString(),cl.toString(),cu.toString(),L.toString(),U.toString()]);
 }
 if(totalL!==32264702560727880699402n||totalU!==33319467529348295126762n||varU!==7855189676277670579724293n||maxErrA!==2475||maxErr!==27534159600605247439n)throw Error("full tick net receipt");
 return {lower:totalL.toString(),upper:totalU.toString(),variationUpper:varU.toString(),maxErrA,maxErr:maxErr.toString(),terms};
}
