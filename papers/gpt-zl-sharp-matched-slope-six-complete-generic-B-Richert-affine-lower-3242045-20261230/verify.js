"use strict";
const K=120, h=12, S=1000000000n, A=971520670n;
const coeff=[496320680,466585533,438150926,410973805,385012038,360224422,336570680,317313832,298902585,281274673,264376852,248153801,232560379,217551447,203083257,189108816,175599885,162514333,149829244,137502489,125521104,113856386,102486112,91391764,80560379,69980382,59641127,49531964,39652894,29997203,20570680,14881829,9604630,4723805,225000,0].map(BigInt);
const getW=(u)=>coeff[u-h]||0n;
for (let j=0;j+1<coeff.length;j++) if(coeff[j]<coeff[j+1])throw Error("not decreasing");
const k=BigInt(K), k2=k*k, k4=k2*k2, count=Array(11).fill(0);
let minMarg=null;
function visit(r, rem, m, picked){
  if(r===1){
    if(rem<m)return;
    const pts=[...picked,rem],rank=pts.length;
    count[rank]++;
    const pro=pts.reduce((s,x)=>s*BigInt(x),1n);
    let val=rank===2?6n*pro*k2-8n*pro*pro:rank===3?24n*pro*k:rank===4?96n*pro:0n;
    const right=A-pts.reduce((s,x)=>s+getW(x),0n);
    const gap=val*S-right*k4;
    if(gap<0n)throw Error("pointwise negative: "+pts+" by "+gap);
    if(minMarg===null||gap<minMarg)minMarg=gap;
    return;
  }
  for(let x=m;x*r<=rem;x++)visit(r-1,rem-x,x,[...picked,x]);
}
for(let r=2;r<=10;r++)visit(r,K,h,[]);
if(A<0n||A>S)throw Error("prime atom");
const Q=10n**30n, T=1200000n, TH=599760n, C=120000n, Delta=T/k;
const ceil=(a,b)=>(a+b-1n)/b;
let up=0n;
for(let i=12n*Delta;i<47n*Delta;i++){
  const j=i/Delta, rem=i%Delta;
  const w=getW(Number(j))*(Delta-rem)+getW(Number(j+1n))*rem;
  const e=TH-i-3n*C, v=e>0n?e:0n;
  const d=i*(TH-i), d1=(i+1n)*(TH-i-1n), dm=d<d1?d:d1;
  up+=ceil(Q*T*w*(4n*C*C+v*v),2n*C*C*S*Delta*dm);
}
let log=0n;
const X=1499n,Y=2499n;
for(let j=0n;j<60n;j++){
  const s=2n*j+1n;
  log+=2n*Q*X**s/(s*Y**s);
}
const base=2n*5000n*log/2499n;
const lo=A*base/S-up;
console.log(count.join(","),minMarg.toString());
console.log("log",log.toString(),"base",base.toString(),"upper",up.toString(),"lower",lo.toString());
