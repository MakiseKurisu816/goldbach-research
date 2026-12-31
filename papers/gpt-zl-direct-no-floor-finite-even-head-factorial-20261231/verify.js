"use strict";
const Q=10n**72n,K=3391366285n*Q/1000000000n,half=Q/2n;
const cu=(n,d)=>(n+d-1n)/d, mul=(a,b)=>cu(a*b,Q), fac=n=>n>1?BigInt(n)*fac(n-1):1n;
function ser(p,r){let res=0n,a=p,b=r;for(let j=0n;j<90n;j++){res+=cu(2n*Q*a,(2n*j+1n)*b);a*=p*p;b*=r*r;}return res+cu(2n*Q*a*r*r,181n*b*(r*r-p*p));}
const l2=ser(1n,3n);
function logUp(n,d){let k=0n;while(n>=2n*d){d*=2n;k++;}return k*l2+ser(n-d,n+d)}
function fmt(x){const s=x.toString().padStart(73,"0");return s.slice(0,-72)+"."+s.slice(-72)}
for(const e of [3,6,9,12,18,30]){
 const d=Q/10n**BigInt(e),u=3n*d/2n,s0=half-d,s1=half-d/2n,L=logUp(Q-s0,u);
 const B=cu(3n*d*Q*Q,4n*s0*(Q-s0)), S=cu(u*Q*Q,(s0-u)*(Q-u-s1)), terms=[];
 terms.push(mul(K-Q,B));
 for(let r=4;r<=20;r+=2){
   const n=BigInt(r-2),k=r<=10?K:4n*Q;
   const bulk=cu(B*2n**(n-1n)*L**n,fac(r-2)*Q**n);
   let E=0n;for(let j=0;j<=r-3;j++){const j0=BigInt(j);E+=cu(Q*L**j0,fac(j)*Q**j0)}
   const small=mul(S,2n**BigInt(r-4)*E);terms.push(mul(k,bulk+small));
 }
 let g=0n;for(let j=0;j<terms.length;j++){g+=terms[j];if([2,3,4,5,10].includes(j+1))console.log("d=1e-"+e+"; r<="+(2*(j+1))+"; absolute upper "+fmt(g))}
}
