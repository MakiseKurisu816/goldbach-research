"use strict";
// Exact odd-native sign convention and T_m formula; odd total excludes half-ties.
let S=1000003n,seed=9876543n,rng=()=>{seed=(1103515245n*seed+12345n)%2147483648n;return seed;};
function choose(n,k){let c=1n;for(let i=1;i<=k;i++)c=c*BigInt(n-i+1)/BigInt(i);return c;}
let test=0,rows=[];
for(let m=2;m<=8;m++){
 let n=2*m+1,nn=BigInt(n),B=choose(2*m,m-1),H=choose(2*m,m)/2n,eps=m%2?-1n:1n;
 let a=(S+nn+1n)/(nn+2n),L=S-nn*a,tn=0,tx=0;
 for(let z=0;z<10;z++){
  let x=Array(n).fill(a);
  if(z===0){x[n-1]+=L;} else if(z===1){for(let j=1;j<n;j++)x[j]+=L/BigInt(n-1);x[n-1]+=S-x.reduce((p,q)=>p+q,0n);}else{let raw=Array.from({length:n},()=>rng()%100000n+1n),tot=raw.reduce((p,q)=>p+q,0n);x=raw.map(v=>a+L*v/tot);x[n-1]+=S-x.reduce((p,q)=>p+q,0n);}
  let ss=[0n],pc=[0],X=0n,T=0n,E=1n;
  for(let mask=1;mask<1<<n;mask++){
   let bit=mask&-mask,i=31-Math.clz32(bit),p=mask^bit,s=ss[p]+x[i],j=pc[p]+1;ss.push(s);pc.push(j);
   if(2n*s<S){let sign=j%2?-1n:1n;X+=sign*(3n*S*s*s-2n*s**3n);E+=sign;}
   else if(j===m)T++;
  }
  if(T>B||X!==eps*(H-T)*S**3n||2n*X!==E*S**3n||z===0&&T!==B||z===1&&T!==0n)throw Error(`m${m} z${z}`);
  if(T===0n)tn++;if(T===B)tx++;test++;
 }
 rows.push([n,tn,tx,String(B)]);
}
if(test!==70)throw Error("count");
console.log(JSON.stringify({test,rows}));
