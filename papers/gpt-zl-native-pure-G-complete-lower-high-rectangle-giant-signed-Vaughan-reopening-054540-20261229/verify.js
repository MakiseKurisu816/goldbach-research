"use strict";
const Q=1000000n,D=128n*Q,lo=525900n,zero=0n;
function margin(C,L,U,esU){
 let deltaMin=2n*lo-Q,deltaMax=2n*C-Q,kapMin=lo+L-C,cut=4n*C-2n*Q;
 if(!(L>deltaMax&&kapMin>0n&&2n*U>C&&2n*L<=U&&lo>U&&C/2n<U&&L<lo-L&&cut<Q/4n))throw Error("support");
 let exc=14n*(esU-deltaMin);
 let first=[
 128n*(3n*C-1750000n)+exc,
 128n*(C-625000n)+exc
 ];
 if(esU>Q/4n)first.push(128n*(C-Q)+192n*esU+exc);
 let second=[128n*(2n*C-1125000n)];
 if(esU>Q/4n)second.push(128n*(2n*C-1500000n)+192n*esU);
 const all=[...first,...second];
 if(all.some(e=>e>=zero))throw Error("spectral wall");
 return {deltaMin,deltaMax,kapMin,diag:L-deltaMax,cut,giantFloor:lo-L,cap:2n*L,first,second,esMax:all.reduce((a,b)=>a>b?a:b)};
}
const narrow=margin(545400n,91000n,272750n,272750n),wide=margin(562400n,125000n,291500n,250000n);
const pLo=249800n,pHi=291500n,C=562400n;
const P1=4n*C-pLo-2n*Q,P2=2n*C+3n*pHi-2n*Q,MQ=2n*C-pLo,Ma=C-pLo;
if(!(pLo<250000n&&P1<0n&&P2<0n&&MQ<Q&&Ma<lo&&pHi<lo))throw Error("Pouly conditional wall");
if(narrow.esMax!==-9600n||wide.esMax!==-25600n||P1!==-200n||P2!==-700n)throw Error("receipt");
for(const [k,v]of Object.entries({narrow,wide,P1,P2,MQ,Ma,D}))console.log(k,JSON.stringify(v,(_,x)=>typeof x==="bigint"?x.toString():x));