'use strict';
// Exact angular microticks, 10^-24 main-term ticks.
'use strict';
// Run in Node.js. Unit angular ticks: 10^-6; main-term integer ticks: 10^-24.
const E=1000000,b=249980,eta=5,Q=10n**24n,D0=570900;
const up=(a,b)=>(a+b-1n)/b;
const LW=(()=>{const Q=10n**24n,S=20000n,N=Number(15n*S);
const min=(...v)=>v.reduce((a,b)=>a<b?a:b),max=(...v)=>v.reduce((a,b)=>a>b?a:b),ce=(a,b)=>(a+b-1n)/b;
const vL=Array(N+1).fill(Q),vU=Array(N+1).fill(Q),rL=Array(N+1).fill(Q),rU=Array(N+1).fill(Q);
for(let i=Number(S+1n);i<=N;i++){const k=BigInt(i),j=k-S;rL[i]=max(0n,rL[i-1]-ce(rU[i-1-Number(S)],k-1n));rU[i]=rU[i-1]-rL[i-Number(S)]/k;
 if(i>Number(2n*S)){vL[i]=vL[i-1]+vL[i-1-Number(S)]/j;vU[i]=vU[i-1]+ce(vU[i-Number(S)],j-1n);}}
function fLow(n,d){const s=S*n/d;if(s<=2n*S)return 0n;if(s>15n*S)throw Error('delay overflow');return max(0n,S*(vL[Number(s)]-rU[Number(s-S)])/s);}
function FUp(n,d){const s=S*n/d;if(s<=S)throw Error('bad upper level');if(s<=3n*S)return ce(2n*Q*d,n);
if(s>15n*S)throw Error('delay overflow');return ce(S*(vU[Number(s)]+rU[Number(s-S)]),s);}

function fUp(n,d){const s=ce(S*n,d);if(s<=2n*S)return 0n;if(s>15n*S)throw Error('delay overflow');return max(0n,ce(S*(vU[Number(s)]-rL[Number(s-S)]),s));}
return {fLow,fUp,S};})();

const min=(...a)=>Math.min(...a);
const V=x=>Number([BigInt(E+x)/2n,(32n*BigInt(E)-34n*BigInt(x))/39n,(57n*BigInt(E)-96n*BigInt(x))/64n].reduce((a,b)=>a<b?a:b));
const cap=(x,X)=>min(597400,V(x)-25,V(X)-25);
const g=1;
let new1=0n,same=0n,countNew=0,countSame=0;
for(let x=141900;x<197912;x+=g){
 const X=min(x+g,197912),D=cap(x,X),x0=BigInt(x),X0=BigInt(X);
 if(x<190300 && D<=D0)throw Error('no strictly monotone root increase');
 if(D<=3*X)continue;
 const newF=LW.fLow(BigInt(D-X),X0);
 const oldF=x<190300?LW.fUp(BigInt(D0-x),x0):0n;
 if(newF<=oldF)continue;
 const v=(newF-oldF)*BigInt(E)*BigInt(X-x)/(X0**2n);
 if(x<190300){same+=v;countSame++;}else{new1+=v;countNew++;}
}

let charge=0n,nCh=0;
const cut=111150,Lp=141900,U=213050,step=100,c0=106525;
for(let x=c0;x<Lp;){
 const X=min(x+step,x<cut?cut:Lp);
 const AD=x>=cut?min(D0,cap(x,X)):0;
 for(let y=c0;y<X;y+=step){
  const Y=min(y+step,X);
  for(let z=U-Y;z<Y;z+=step){
   const Z=min(z+step,Y);
   if(x+y+3*z>=D0)continue;
   const oldF=LW.fUp(BigInt(D0-x-y-z),BigInt(z));
   const newF=AD&&X+Y+3*Z<AD?LW.fLow(BigInt(AD-X-Y-Z),BigInt(Z)):0n;
   if(newF>oldF)throw Error('same charge suffix wrong ordering');
   charge+=up((oldF-newF)*BigInt(E)*BigInt(X-x)*BigInt(Y-y)*BigInt(Z-z),
             BigInt(x)*BigInt(y)*BigInt(z)**2n);
   nCh++;
  }
 }
 x=X;
}
const base=up(2n*BigInt(E)*Q,BigInt(D0)),c=base+charge-new1-same,th=up(c*c-2n*c*Q,Q);
const rec=[countSame,countNew,nCh,same,new1,charge,base,c,th].map(String);
const expect=["48400","7608","7538428","60999074125226912256757","13404634070826233917046","1876202549784888453536","3503240497460150639341391","3430712991813882381621124","4908365648572795037967377"];
if(JSON.stringify(rec)!==JSON.stringify(expect))throw Error('directed receipt mismatch');
console.log(JSON.stringify(rec));
