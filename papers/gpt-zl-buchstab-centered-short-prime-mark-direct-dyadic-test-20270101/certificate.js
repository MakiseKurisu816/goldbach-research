"use strict";
// Directed rational certificate, no floating point arithmetic.
const H=100000, m=463000, S=10n**21n;
const lo=new Array(m+1), hi=new Array(m+1);
function ceil(a,b){return (a+b-1n)/b;}
for(let i=H;i<=2*H;i++)lo[i]=hi[i]=S;
for(let i=2*H+1;i<=m;i++){
 const j=i-H-1;
 lo[i]=lo[i-1]+lo[j]/BigInt(j+1);
 hi[i]=hi[i-1]+ceil(hi[j+1],BigInt(j));
}
let A=0n,B=0n;
for(let j=m/2;j<m-H;j++){
 A+=BigInt(m)*lo[j]/(BigInt(j+1)*BigInt(m-j));
 B+=ceil(BigInt(m)*hi[j+1],BigInt(j)*BigInt(m-j-1));
}
const kapLo=A*S/hi[m],kapHi=ceil(B*S,lo[m]);
// log(m/(2H)-1)=2 sum_{j>=0} z^(2j+1)/(2j+1), z=(m−4H)/m.
const zn=BigInt(m-4*H),zd=BigInt(m);
let ell=0n;
for(let k=1;k<=39;k+=2)ell+=2n*S*zn**BigInt(k)/(BigInt(k)*zd**BigInt(k));
const C=4n*ell*(S-kapHi)/S;
console.log([lo[m],hi[m],A,B,kapLo,kapHi,ell,C].map(String).join("\n"));