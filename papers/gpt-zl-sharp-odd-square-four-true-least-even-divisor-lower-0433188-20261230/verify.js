"use strict";
const S=10n**24n,B=BigInt,MM=(...x)=>Math.max(...x),NN=(...x)=>Math.min(...x);
const up=(a,b)=>{if(a<0n||b<=0n)throw Error("ceil"); return (a+b-1n)/b};
const nUp=(a,b)=>up(S*B(a),B(b));
const q=(a,b)=>up(S*B(a),B(b));
const mul=(a,b)=>up(a*b,S);
function logUpper(a,b){
 let n=B(a-b),d=B(a+b),pn=n,pd=d,s=0n;
 for(let j=0n;j<100n;j++){s+=up(2n*S*pn,pd*(2n*j+1n));pn*=n*n;pd*=d*d;}
 return s+up(2n*S*pn*d*d,pd*201n*(d*d-n*n));
}
for(const [a,b,cap,den] of [[5,4,225,1000],[3,2,815,2000],[7,4,561,1000],[2,1,696,1000]])if(logUpper(a,b)>q(cap,den))throw Error("even-density chord");
const G=220, M=12*G, G2=B(G)**2n;
const step=12;
function evenCap(D,K,j){
 if(j===2)return 284;
 if(4*D<=9*K)return 100;
 if(2*D<=5*K)return 163;
 if(4*D<=11*K)return 204;
 if(D<=3*K)return 232;
 return 284;
}
function high(mode,j) {
 const F=4**j,W=j===2?4:1,Z=j===2?3:1;
 const isC=mode==="C",isH=mode==="H";
 const dT=(isC?6:isH?4:5)*F*Z;
 const span=isC?6:isH?1.5:9,
 A=(isC?3:isH?2:2.5)*F*M,nU=mode==="M"?2*G:G;
 let sum=0n,ct=0, kZero=0;
 for(let i=0;i<nU;i++)for(let k=0;k<span*G;k++){
  const u0=step*i,u1=u0+step,v0=step*k,v1=v0+step,Dp=A-v0;
  let Klo,Khi,Clo, Rlo,wNum,wDen;
  if(isC){
   const l=MM(u0,M/4,v0/3-u1,v0-u1-Dp),h=NN(M,(2*v1-u0)/3,Dp/2);
   if(h<l)continue;
   Klo=MM(l,(v0-u1-h)/2);Khi=NN(Dp/2,v1,2*(u1+h)-l,2*v1-u0-2*l);
   if(Khi<Klo)continue;
   Clo=l;Rlo=MM(v0-u1,l);wNum=NN(h,MM(0,2*v1-u0-2*l-Klo));wDen=1;
   // h and l are normalized y bounds, hence coefficient 16*T*wNum*M/(d c * G²).
  }else if(!isH){
   const h0=u0,h1=u1;
   const l=MM(h0/2,M/4,(v0-3*h1)/3,v0-h1-Dp/2,2*h0-Dp/2,2*h0-v1);
   const h=NN(M,v1-h0/2,Dp/2,v1);
   if(h<l)continue;
   Klo=MM(l,(v0-h1)/2,v0-h1-h,2*h0-h,h0);Khi=NN(Dp/2,v1,2*(h1+h),2*v1-h0-l);
   if(Khi<Klo)continue;
   Clo=l;Rlo=MM(v0-h1,l/2);
   const delta=MM(0,2*v1-h0-l-Klo);
   wNum=h1*(h0===0?1:NN(h0,2*delta));wDen=2*(h0||1);
   // actual ordered first-two length h1/2 times directed Lipschitz factor.
  }else{
   const h0=u0/2,h1=u1/2;
   Klo=MM(M/4,2*h0,v0-h1);Khi=NN(M,2*v1-h0,Dp/2,v1);
   if(Khi<Klo)continue;
   Clo=Klo;Rlo=MM(v0-h1,Klo/4);
   wNum=h1;wDen=8; // true triple ordered slice h/4, then dh=du/2.
  }
  ct++;if(wNum===0){kZero++;continue}
  // outward geometry endpoints are dyadic/small rational; use only directed integer ticks.
  const kk=Math.floor(Klo),cc=Math.floor(NN(Rlo,3*Clo)),wn=Math.ceil(wNum);
  if(!(kk>0&&cc>0&&wDen>0))throw Error("outward denominator "+mode);
  const ec=evenCap(Dp,kk,j);
  sum+=up(S*B(16*W)*B(wn)*B(M)*B(ec),1000n*B(dT)*B(wDen)*G2*B(kk)*B(cc));
 }
 return {mode,j,ct,kZero,sum};
}
const all=[];for(const mode of ["C","M","H"])for(let j=0;j<3;j++)all.push(high(mode,j));
const hNon=all.reduce((s,x)=>s+x.sum,0n);
let unit=0n,Uct=0; // angles h,z use mesh 1/420000; combine h span 1/3..3/7, z .1..~.1667.
// Larger mesh stride (420 ticks) in h and z; globally safe directed boxes.
const A=420000,U=420;
for(let h= A/3;h<3*A/7;h+=U){
 const h1=NN(h+U,3*A/7);
 for(let z=A/10;z<A/6;z+=U){
  const z1=NN(z+U,A/6);
  if(z1<h/3||z>(A-h)/4)continue;
  const vol=MM(0,(h1-z)/2-MM(0,h-2*z1));
  if(vol===0)continue;
  unit+=up(S*B(16)*B(Math.ceil(vol))*B(h1-h)*B(z1-z),B(A)*B(z)*B(A/2-h1));Uct++;
 }
}
// Rank five: exact positive box on x+y<.5 and actual domain x<=y, x+4y<=1.
let r5=up(16n*S,3000n),r5ct=0; // y<.001, directly integrate 16/3 dy.
const N=1000;
for(let j=1;j<N/4;j++){
 const y=j,yy=j+1;
 for(let i=0;i<yy;i++){
  const x=i,xx=i+1;
  if(x>yy||x+4*y>N)continue;
  const a=NN(xx+yy,2*N/5); 
  r5+=up(16n*S,B(N)*B(NN(N/2-a,3*y)));r5ct++;
 }
}
const oldK3=3439766819310933246570186n;
const hi=hNon+unit;
const pos=26087988804326045144292n;
const loss1=2n*up(pos*(oldK3+r5+hi),S);
const K3ThreeQuarters=q(125*125,2187*9)+up(212389380530973451327434n,4n)+up(5n*1398387955469488830450799n,8n);
const lossL=8n*mul(pos,K3ThreeQuarters+r5+hi);
const threshold1=24n*S-4n*loss1, thresholdThreeQuarters=20n*S-lossL;

console.log(JSON.stringify({all,hNon,unit,Uct,hi,r5,r5ct,loss1,K3ThreeQuarters,lossL,threshold1,thresholdThreeQuarters},(k,x)=>typeof x==="bigint"?String(x):x));
function ck(a,b){if(String(a)!==String(b))throw Error("receipt "+a+" != "+b)}
for(const [i,x,n,z] of [
[0,38136,138,"1092671660362154889440017"],[1,168065,192,"642417184714950246718382"],[2,168065,192,"214139061571650082295229"],
[3,27986,43,"337697331436060107913112"],[4,293330,115,"366140647928258476514177"],[5,442379,115,"148905028642048696886349"],
[6,12657,0,"31666981202324889449799"],[7,35309,0,"17606124387825515862762"],[8,35309,0,"5868708129275171966017"]]){ck(all[i].ct,x);ck(all[i].kZero,n);ck(all[i].sum,z);}
ck(unit,64573359380082739829618n);ck(Uct,2760);ck(hi,2921686087754630816875462n);ck(r5,1940994692555748264453088n);ck(r5ct,25249);
ck(K3ThreeQuarters,1720922058321343571443450n);ck(loss1,433188320054848886751210n);ck(lossL,1374023657170828407857864n);
ck(threshold1,22267246719780604452995160n);ck(thresholdThreeQuarters,18625976342829171592142136n);
console.log("All exact receipts passed.");
