"use strict";const E=1000000n,Q=10n**24n,a=157330n,s=100n;
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const F=x=>30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;
const ce=(x,d)=>(x+d-1n)/d;
let H2=0n,H3=0n;
for(let x=a;x<E/2n;x+=s){const X=min(x+s,E/2n);H2+=F(x)*(X-x)*Q/(E**4n*X*(E-X));}
for(let x=a;3n*x<=E;x+=s){const X=min(x+s,E/3n+1n);
 for(let y=x;2n*y+x<=E;y+=s){const Y=y+s,z=E-X-Y;
  const r=max(0n,E*E-2n*(x*x+y*y+z*z));
  H3+=ce(60n*r*(X-x)*(Y-y)*Q,E**4n);
 }
}
const receipt=[H2,H3,H2-H3].map(String).join(" ");
if(receipt!=="1347887368789346799854476 336005619378486264192000 1011881749410860535662476")throw Error("directed angular replay disagrees");
console.log(receipt);