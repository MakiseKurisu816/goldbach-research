"use strict";
const Q=10n**24n,E=1000000n,a=157330n,c=499750n;
const ce=(n,d)=>(n+d-1n)/d;
const min=(...z)=>z.reduce((u,v)=>u<v?u:v),max=(...z)=>z.reduce((u,v)=>u>v?u:v),pos=x=>max(0n,x);
function root(n){if(n<=1n)return n;let x=1n<<BigInt((n.toString(2).length+1)>>1);for(;;){let y=(x+n/x)/2n;if(y>=x)return x;x=y;}}
function logUp(n,d){let s=0n;for(let j=1n;j<=31n;j+=2n)s+=ce(2n*Q*n**j,j*d**j);
return s+ce(2n*Q*n**33n,33n*d**31n*(d*d-n*n));}
const right=[0n,0n,0n];
for(let s=333333n;s<c;s+=100n){let S=min(c,s+100n),T0=E-s,T=E-S,ee0=max(a,c-s),ee=max(a,c-S);
  let H=(E-S)*(3n*S-E),v=S-2n*a,poly=v*v<=H?ce((3n*H*v-v**3n)*Q,6n*E**3n):ce(H*(root(H)+1n)*Q,3n*E**3n);
  let B=ce(60n*T0*poly,E);
  if(T0>2n*ee){let A=ce(E*logUp(T0-2n*ee,T0),T);right[0]+=ce(B*A*(S-s),Q*E);}
  for(let k=3n;k<=4n;k++){let vpol=pos(T0-k*ee);if(!vpol) continue;
    let d=min(T0-(k-1n)*ee0,T-(k-1n)*ee);
    if(d<=0n)throw new Error("cofactor reciprocal");
    let A=ce(E*Q*vpol**(k-1n),(k===3n?12n:144n)*ee**(k-1n)*d);
    right[k-2n]+=ce(B*A*(S-s),Q*E);}
}
const rfneg=right.reduce((a,b)=>a+b);
const Ig=84918859567168866478783n,A3=662019384973581615000000n,K=3391366285000000000000000n;
const debit=ce(K*(Ig+rfneg),Q);
for(const x of [...right,rfneg,Ig+rfneg,debit,A3-debit]) console.log(String(x));
