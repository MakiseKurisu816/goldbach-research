'use strict';
const K=10n**24n, ceil=(a,b)=>(a+b-1n)/b;
const ok=(f,m)=>{if(!f)throw Error(m)};
function logRatio(n){
 let lo=0n,hi=0n,M=52n;
 for(let i=0n;i<M;++i){
  const d=(2n*i+1n)*n**(2n*i+1n);
  lo+=2n*K/d;hi+=ceil(2n*K,d);
 }
 hi+=ceil(2n*K*n*n,(2n*M+1n)*n**(2n*M+1n)*(n*n-1n));
 return [lo,hi];
}
const m=4096n,[l2,u2]=logRatio(3n);let hL=0n,hU=0n;
for(let d=1n;d<=m;++d){hL+=K/d;hU+=ceil(K,d)}
const gL=hL-12n*u2-ceil(K,2n*m)+K/(12n*m*m)-ceil(K,120n*m**4n);
const gU=hU-12n*l2-K/(2n*m)+ceil(K,12n*m*m);
function expMinus(x){
 let lo=K,hi=K,f=1n;
 for(let i=1n;i<=36n;++i){
  f*=i;const a=x**i,d=f*K**(i-1n);
  if(i%2n){lo-=ceil(a,d);hi-=a/d}else{lo+=a/d;hi+=ceil(a,d)}
 }
 return [lo-1n,hi]; // the first omitted magnitude, <1 tick, is negative
}
const [le,he]=[expMinus(gU)[0],expMinus(gL)[1]];
const [la,ha]=logRatio(11n);
const markL=125n*le*la/(6n*K),markU=ceil(125n*he*ha,6n*K);
ok(markL>2132628480000000000000000n&&markU<2132628490000000000000000n,'directed mark');
const x=53n,a=279n,z=664n,m0=1000n;
const jNum=60n*x*a*z*(2n*(x*x+a*a+z*z)-m0*m0),jDen=m0**5n;
ok(jNum*40n>jDen,'strict .025 genuine J3');
const dmax=4000000n, vmax=2n, epsDen=10n**9n;
ok(1000n**3n<=dmax*256n&&3n*10n**6n<=27n*dmax&&(2000n<=4n*dmax),'bounded angular pushforwards');
ok(2n*dmax*vmax*1000n===16n*epsDen,'same parity correction 0.016');
ok(2n*6n*2n*16n*16n*10n**9n/epsDen===6144n,'scalar allowance at 1e9');
ok(1000n-279n-325n===396n&&1000n-396n>600n,'marked guard');
console.log(JSON.stringify({markTicks:[markL,markU].map(String),J3:[jNum,jDen].map(String),
 dmax:String(dmax), correctionPerThousand:16,scalarPerBillion:6144,markedGuard:604}));
