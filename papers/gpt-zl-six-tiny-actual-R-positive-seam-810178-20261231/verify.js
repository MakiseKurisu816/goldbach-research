"use strict";
// All arithmetic rational. Witnesses, not prime pairs.
const abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
function R(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d}const g=gcd(n,d);return[n/g,d/g]}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>mul(a,R(b[1],b[0])),pow=(a,k)=>R(a[0]**BigInt(k),a[1]**BigInt(k)),lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
function logLower(n,k=35){const z=R(n-1,n+1),z2=pow(z,2);let v=z,s=R(0);for(let j=0;j<k;j++){s=add(s,div(v,R(2*j+1)));v=mul(v,z2)}return mul(R(2),s)}
const t=R(1,2000000),v=R(1,10000),s1=R(999,2000),delta=R(1,2000),c=R(568,1000);
const l3=logLower(3),l8=mul(R(3),logLower(2));
const u=div(t,delta),kernel=mul(div(delta,s1),add(sub(mul(R(5,2),pow(u,4)),mul(R(3),pow(u,5))),pow(u,6)));
const labels=div(pow(l8,6),R(720)),budget=sub(div(l3,R(2)),div(mul(R(336),mul(pow(c,2),t)),mul(v,l8)));
const intensity=div(mul(labels,budget),v),weighted=mul(intensity,kernel),count=mul(intensity,div(t,s1));
const floor=(x,k)=>String(x[0]*(10n**BigInt(k))/x[1]);const expleft=add(add(s1,mul(R(48),t)),mul(R(4),v));
if(!lt(expleft,R(1,2)))throw Error("level");
const e=R(568,1000);let epart=R(1),esum=epart;for(let j=1;j<=8;j++){epart=div(mul(epart,e),R(j));esum=add(esum,epart)}
if(!lt(R(1),mul(e,esum)))throw Error("Buchstab tangent");
console.log("lower remaining fraction scale 1e12",floor(budget,12),"weighted lower at 1e24",floor(weighted,24),"positive true count lower at 1e12",floor(count,12),"level",expleft.map(String).join("/"));
if(floor(weighted,24)!=="810178046234"||floor(count,12)!=="324460441")throw Error("receipts");
