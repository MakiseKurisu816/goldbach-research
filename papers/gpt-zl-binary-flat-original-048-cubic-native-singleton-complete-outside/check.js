"use strict";
const T=10n**26n,E=1000000n,A=200000n,B=249825n,step=25n,K=3391366285n;
const min=(...z)=>z.reduce((a,b)=>a<b?a:b);
const max=(...z)=>z.reduce((a,b)=>a>b?a:b);
const ce=(a,b)=>(a+b-1n)/b;
const h=x=>30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;
const C=x=>{const r=E-2n*x;return 5n*r**3n*E**2n-3n*r**5n;};
const v=x=>min((E+x)/2n,(32n*E-34n*x)/39n,(57n*E-96n*x)/64n);
let mass=0n,H=0n,def=0n,n=0,m=0,mingap=E,maxs=0n,mins=E;
for(let x=A;x<B;x+=step){const X=min(x+step,B),D=min(v(x),v(X))-51n,gap=D-X;
 if(D<=2n*X||gap<=A||D-x>=2n*A)throw Error("actual singleton marked support");
 mingap=min(mingap,D-2n*X);maxs=max(maxs,D-x);mins=min(mins,gap);
 const w=max(0n,h(X)-x*E**4n);
 H+=ce(2n*T*w*(X-x),E**4n*x*gap);
 mass+=ce(T*w*(X-x),E**5n*x);n++;
 for(let y=x;y<B;y+=step){const Y=min(y+step,B);
   const z=E-X-Y;
   if(z<=Y||x+y<2n*A)throw Error("true two-small geometry");
   def+=ce(T*C(x+y)*(X-x)*(Y-y),2n*E**4n*x*y*z*(x===y?2n:1n));m++;
 }
}
const defect=ce(K*def,10n**9n),prev=76893130492781465526424540n,all=H+defect,gain=prev-all;
const Aup=100351942128200271394940600n, PC=186749888663194377239700520n, PCold=184200385556578498388496190n;
const pDN=PC-all,pD=pDN-Aup,pDOld=PCold-all-Aup;
const ans=[n,m,mingap,maxs,mins,mass,H,def,defect,all,gain,pD,pDN,pDOld].map(String).join(",");
if(ans!=="1993,1987021,16186,390536,266011,9589570057631195657788385,59193309460324341763524292,17598609576373238897603,59683331180190334973582,59252992791504532098497874,17640137701276933427926666,27144953743489573746262046,127496895871689845141202646,24595450636873694895057716")throw Error("literal native singleton and two-small cubic complement");
console.log(ans);
