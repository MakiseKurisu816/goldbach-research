"use strict";
// Positive integer sieve enclosures, following the pinned normalized director.


// Receiver check of the three directed entries of the previously verified
// mesh-6000 linear-sieve director (immutable source identified in README).
const J=96000,S=10n**20n,bi=BigInt;
const up=(a,b)=>(a+b-1n)/b, min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const RR=up(5n*S,12n*bi(J)**3n), OO=up(S,6n*bi(J)**3n);
let a0=[],a1=[],o0=[],o1=[],b0=S,b1=S;
for(let i=0;i<=650000;i++){
 if(i<=J){a0[i]=a1[i]=S}else{
 let aa=a0[i-J-1]*bi(J)/bi(i-1),ab=a0[i-J]*bi(J)/bi(i),
     ba=up(a1[i-J-1]*bi(J),bi(i-1)),bb=up(a1[i-J]*bi(J),bi(i));
 a0[i]=max(0n,a0[i-1]-up(ba+bb,2n*bi(J))-RR);
 a1[i]=min(S,a1[i-1]-(aa+ab)/(2n*bi(J))+RR);
 }
 if(i<J){o0[i]=o1[i]=0n}else{
 if(i>2*J){b0=max(S,b0+(o0[i-J-1]+o0[i-J])/(2n*bi(J))-OO);
 b1+=up(o1[i-J-1]+o1[i-J],2n*bi(J))+OO;}
 o0[i]=b0*bi(J)/bi(i);o1[i]=min(S,up(b1*bi(J),bi(i)));
 }
}
const f=j=>max(0n,o0[j]-up(a1[j-J]*bi(J),bi(j)));
const F=j=>j<2*J?up(2n*S*bi(J),bi(j)):min(S,o1[j]+up(a1[j-J]*bi(J),bi(j)));

const H=1000000n,Z=85000n,Y=317400n,D=499700n,step=20n,dx=500n,Q=10n**18n;
const ceil=(a,b)=>(a+b-1n)/b;
const su=t=>Number(t*bi(J)/Z);
function logUp(n,d){if(n<=d)return 0n;const v=ceil((n-d)*Q,n+d),u=ceil(v*v,Q);let power=v,acc=0n;for(let j=0;j<10;j++){acc+=ceil(power,bi(2*j+1));power=ceil(power*u,Q);}
return 2n*(acc+ceil(power*Q,21n*(Q-u)));}
let totals=[0n,0n],band=[],diff=0n;const ks=[4010000000000000000n,3391366285000000000n];
for(let x=48000n;x<60000n;x+=dx){let a=H-x,xb=x+dx;const root=f(su(D-xb))*H*Q/(S*Z);let B=0n,C=0n;
for(let t=Z;t<Y;t+=step){const tr=t+step,j=su(D-xb-tr);if(j<=J)throw Error("index");B+=ceil(step*F(j)*H*Q,S*Z*t);const A=a-t;const ln=logUp(A-Y,Y);C+=ceil(step*H*ln,t*A);}
for(let k=0;k<2;k++){const lo=root-ceil(B,2n)-ceil(ks[k]*C,2n*Q);if(lo>0n)totals[k]+=lo*dx/xb;if(k===0 || k===1&&x%2000n===0n)band.push([String(x),k,String(lo)]);}
}
console.log("floored benchmark and WZS disjunctions at scale 1e18",totals.map(String).join(" "));if(totals[0]!==484144306231571n ||totals[1]!==28876260717229607n) throw Error('disjunction');
const e0=2n*48000n**2n*(H-2n*48000n)**2n*Q/H**4n;
console.log("rank-two floor times disjunctions",String(e0),...totals.map(c=>String(c*e0/Q)));

if(e0!==3765731328000000n ||totals[1]*e0/Q!==108740239618367n)throw Error('conditional new coupon');
