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
// Directed exact normalized linear sieve on the actual geometric cap.
const Q=10n**30n,T=1200000n,H=24000n,C=120000n,D0=685020n,Dold=599760n;
const Delta=T/k,aEnd=255780n,bEnd=305280n;
const ceil=(a,b)=>(a+b-1n)/b;
function logRatio(n,d,up){
  const a=n-d,b=n+d,a2=a*a,b2=b*b;
  let w=up?ceil(Q*a,b):Q*a/b,s=0n;
  for(let j=0n;j<70n;j++){
    const k=2n*j+1n;
    s+=up?ceil(2n*w,k):2n*w/k;
    w=up?ceil(w*a2,b2):w*a2/b2;
  }
  if(up)s+=ceil(2n*w*b2,141n*(b2-a2));
  return s;
}
const m=41004,low=[0n],hi=[0n]; // K evaluated at j/H.
let oldL=0n;
for(let j=1;j<=m;j++){
  const x=BigInt(j), left=2n*H+x-1n,right=left+1n;
  const l=logRatio(H+x,H,false),u=logRatio(H+x,H,true);
  low.push(low[j-1]+2n*oldL/right);
  hi.push(hi[j-1]+ceil(2n*u,left));
  oldL=l;
}
let numerator=2n*logRatio(D0-C,C,false);
for(let j=0;j<m;j++)numerator+=low[j]/(3n*H+BigInt(j)+1n);
const base=numerator*T/D0;
let marked=0n,per=[0n,0n,0n];
for(let i=12n*Delta;i<47n*Delta;i++){
  const band=i<aEnd?0:i<bEnd?1:2;
  function den2(x){
    if(band===0)return 2n*D0-2n*x;
    if(band===1)return 2n*(1068750n-60n)-5n*x;
    return 2n*Dold-2n*x;
  }
  const d=den2(i),d1=den2(i+1n);
  const j=d>6n*C?ceil((d-6n*C)*H,2n*C):0n;
  if(j>BigInt(m)||d<=0n||d1<=2n*C)throw Error("linear sieve level range");
  const V=2n*Q+hi[Number(j)];
  const v0=i*d,v1=(i+1n)*d1,v=v0<v1?v0:v1;
  const z=i/Delta,rem=i%Delta,w=getW(Number(z))*(Delta-rem)+getW(Number(z+1n))*rem;
  const curr=ceil(2n*T*w*V,S*Delta*v);
  per[band]+=curr;marked+=curr;
}
const ans=A*base/S-marked;
function equal(a,b){if(a!==b)throw Error("receipt: "+a+" vs "+b);}
equal(count.join(","),"0,0,49,631,3169,7166,7760,4011,919,73,1");
equal(minMarg,1868800000n);
equal(low[m],653606004028441522563067866428n);
equal(hi[m],653646766582136404164008096062n);
equal(base,5613204630622878865974274894958n);
equal(per[0],1512778700450355363794475423756n);
equal(per[1],205211643435820127386924123701n);
equal(per[2],264902029938370036513791036455n);
equal(marked,1982892373824545527695190583912n);
equal(ans,3470451949765296265504977164801n);
console.log("vertices",count.join(","),String(minMarg));
console.log("head",String(base),"debits",per.map(String).join(","));
console.log("lower",String(ans),"prime credit",String(S-A));
