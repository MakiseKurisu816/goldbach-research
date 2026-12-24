"use strict";
const T=10n**24n,E=1000n,a=5266n,ce=(n,d)=>(n+d-1n)/d;
function expUp(x){
  let t=T,s=t;
  for(let j=1n;j<=36n;j++){t=ce(t*x,E*j);s+=t;}
  const n=ce(t*x,37n*E);
  return s+ce(n*38n,36n);
}
let high=0n,bin=-1;
for(let i=0n;i<200n;i++){
  const l=10n*i,u=l+10n,s=a+2n*E-u;
  const ex=expUp(2n*E-l);
  const val=ce(4n*ex*E**2n*((a+2n*E)*u*s*(a+E)**2n+(a+2n*E)**2n*E*(s-E)**2n),
    s*s*(s-E)**2n*(a+E)**2n*E);
  if(val>high){high=val;bin=Number(i);}
}
const tail=ce(4n*expUp(2n*E)*E**2n,(a+E)**2n);
const answer=[high,bin,tail].join(",");
if(answer!=="835737180431472836359320,90,752780176606109894805189")throw Error(answer);
console.log(answer);
