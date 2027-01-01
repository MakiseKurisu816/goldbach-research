"use strict";
// Exact deterministic integer sanity replay of general balanced even-rank formula; no half ties (S odd).
let S=1000003n,seed=1234567n,rng=()=>{seed=(1103515245n*seed+12345n)%2147483648n;return seed;},test=0,mmax=9,rows=[];
for(let m=2;m<=mmax;m++){
 let n=2*m,nn=BigInt(n),nn1=nn+1n,epsilon=m%2?-1n:1n,den=2n*(nn-1n)*(nn-3n);
 for(let z=0;z<8;z++){
  let a=(S+nn1-1n)/nn1,L=S-nn*a,raw=Array.from({length:n},()=>rng()%100000n+1n),tot=raw.reduce((p,q)=>p+q,0n),x=raw.map(v=>a+L*v/tot);
  x[n-1]+=S-x.reduce((p,q)=>p+q,0n);
  let ss=[0n],pc=[0],X=0n,D=0n,h=0n;
  for(let mask=1;mask<1<<n;mask++){
   let bit=mask&-mask,i=31-Math.clz32(bit),p=mask^bit,s=ss[p]+x[i],j=pc[p]+1;
   ss.push(s);pc.push(j);
   if(2n*s<S)X+=BigInt(j%2?1:-1)*(3n*S*s*s-2n*s**3n);
   if(j===m&&(mask&1)){let d=2n*s-S;if(d<0n)d=-d;D+=3n*d*S*S-d**3n;h++;}
  }
  let P=x.reduce((p,v)=>p+3n*S*v*v-2n*v**3n,0n);
  if(4n*den*epsilon*X!==4n*h*(-3n*BigInt(m-1)*S**3n+BigInt(m)*P)+den*D||epsilon*X>=0n)throw Error(`m${m} z${z}`);
  test++;
 }
 rows.push([n,test]);
}
if(test!==64)throw Error("count");
console.log(JSON.stringify({test,rows}));
