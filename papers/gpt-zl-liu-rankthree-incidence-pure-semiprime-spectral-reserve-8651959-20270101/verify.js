"use strict";
// Rank-three incidence intensity certificate, GPT and ZL, Jan. 1, 2027.
// All quantities are rational; no numerical coefficient vector from Liu is used.
const Q=10n**24n, S=4579895055222975500843294n, U=261784151416577478666577817996091866800n, Ud=10n**39n;
const K=6439606252062497000n,Kd=10n**18n;
const Mnum=437n,Mden=200n;
const ceil=(n,d)=>(n+d-1n)/d;
const min=(a,b)=>a<b?a:b;
const max=(a,b)=>a>b?a:b;
function logI(a,b){
  a=BigInt(a); b=BigInt(b); if(a<b||b<=0n)throw Error("log domain");
  const z=a-b,w=a+b,z2=z*z,w2=w*w;
  let p=z,q=w,lo=0n,hi=0n;
  for(let j=0;j<32;j++){
    const n=2n*Q*p,d=BigInt(2*j+1)*q;
    lo+=n/d;hi+=ceil(n,d);p*=z2;q*=w2;
  }
  hi+=ceil(2n*Q*p*w2,65n*q*(w2-z2));
  return [lo,hi];
}
const W=[],A=[],D=[],n=310;
for(let i=0;i<n;i++){
 const a=BigInt(55+i),b=a+1n;
 W[i]=logI(b*(1000n-a),a*(1000n-b));
 A[i]=(635n-b>365n)?logI(635n-b,365n)[0]:0n;
 D[i]=max(0n,ceil(W[i][1]*Mden,Mnum)-A[i]*W[i][0]/Q);
}
const demand=D.reduce((a,b)=>a+b,0n);
const E=[];
for(let i=0;i<n;i++)for(let j=i;j<n;j++)if(55+i+1+55+j+1<=635)E.push([i,j]);
E.sort((a,b)=>(b[0]+b[1])-(a[0]+a[1])||a[0]-b[0]);
let cost=0n,used=0;
for(const [i,j]of E){
 const a=BigInt(55+i),b=BigInt(55+j),divisor=i===j?2n:1n;
 const cap=W[i][0]*W[j][0]*(1000n-a)*(1000n-b)/(Q*1000n*(1000n-a-b)*divisor);
 const v=min(cap,min(D[i]/divisor,D[j]/divisor));
 if(v>0n)used++;
 D[i]-=v;D[j]-=v;cost+=v;
 if(D[i]<0n||D[j]<0n)throw Error("negative residual");
}
const rem=D.reduce((a,b)=>a+b,0n);
if(2n*cost+rem!==demand)throw Error("demand conservation");
const Ihi=logI(635n,365n)[1]+ceil(Mnum*(ceil(U*Q,Ud)+cost+rem),Mden);
const Clo=(S*Kd*Ud-K*U*Q)/(2n*Kd*Ud);
const Rlo=Clo*Q/Ihi;
if(Rlo<=86519n*Q/100000n)throw Error("positive reserve margin");
console.log({cells:E.length,used,demand:String(demand),cost:String(cost),residual:String(rem),Ihi:String(Ihi),Clo:String(Clo),Rlo:String(Rlo),scale:String(Q)});