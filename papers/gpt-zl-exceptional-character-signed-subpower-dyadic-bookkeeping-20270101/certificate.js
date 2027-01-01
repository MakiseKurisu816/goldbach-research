"use strict";
const H=100000, m=463000, S=10n**21n;
const capLo=840836413906529808617n,capHi=840855343611220408013n;
const lo=new Array(m+1),hi=new Array(m+1);
const up=(a,b)=>(a+b-1n)/b;
for(let j=H;j<=2*H;j++)lo[j]=hi[j]=S;
for(let i=2*H+1;i<=m;i++){
 const j=i-H-1;
 lo[i]=lo[i-1]-up(hi[j],BigInt(j));
 if(lo[i]<0n)lo[i]=0n;
 hi[i]=hi[i-1]-lo[j+1]/BigInt(j+1);
}
let bot=0n,top=0n;
for(let j=m/2;j<m-H;j++){
 bot+=BigInt(m)*lo[j+1]/(BigInt(j+1)*BigInt(m-j));
 top+=up(BigInt(m)*hi[j],BigInt(j)*BigInt(m-j-1));
}
const parityLo=bot+capLo*lo[m]/S,parityHi=top+up(capHi*hi[m],S);
console.log([lo[m],hi[m],bot,top,parityLo,parityHi,up(parityHi,3n)].map(String).join("\n"));