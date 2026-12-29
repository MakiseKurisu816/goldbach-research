"use strict";
const E=1000000n,rho=499800n,h=374770n,zero=0n;
const max=(a,b)=>a>b?a:b;
const rows=[[501000n,598000n,100000n],[515000n,593500n,109000n],[536000n,585000n,121500n]];
const got=[];
for(const [X,Y,L] of rows){
 const U=X/2n+100n,delta=X+Y-E;
 const g=64n*(X+Y)-128n*E+192n*U+128n*max(E/4n-U,zero);
 const e1=g+64n*max(3n*X+Y-2n*E-U,zero)+14n*(U-delta);
 const e2=g+128n*max(X-E/2n,zero);
 const wei=2n*L+3n*Y-2n*E;
 const kap=rho+L-Y,sep=L-delta;
 if(!(rho-h>L&&2n*L<U&&2n*U>X&&rho>U&&sep>0n&&kap>0n&&wei<0n&&e1<0n&&e2<0n))throw Error("physical wing");
 got.push([X,Y,L,U,sep,kap,e1,e2,wei].map(String));
}
console.log(JSON.stringify(got));