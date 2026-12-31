"use strict";
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a,R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<=0n)throw Error("denominator");let k=gcd(a,b);return[a/k,b/k]};
const plus=(u,v)=>R(u[0]*v[1]+v[0]*u[1],u[1]*v[1]),minus=(u,v)=>R(u[0]*v[1]-v[0]*u[1],u[1]*v[1]),times=(u,v)=>R(u[0]*v[0],u[1]*v[1]),over=(u,v)=>times(u,R(v[1],v[0])),pow=(u,n)=>R(u[0]**n,u[1]**n),lt=(u,v)=>u[0]*v[1]<v[0]*u[1],floor=(u,k)=>u[0]*10n**BigInt(k)/u[1];
function logCap(n,d,upper){const z=R(n-d,n+d),z2=pow(z,2n);let f=R(0),p=z;for(let j=0n;j<22n;j++){f=plus(f,over(p,R(2n*j+1n)));p=times(p,z2)}if(upper) f=plus(f,over(p,times(R(45),minus(R(1),z2))));return times(R(2),f)}
const l3=logCap(3,1,false),l8=times(R(3),logCap(2,1,false));let harm=R(0);for(let j=1;j<=100;j++)harm=plus(harm,R(1,j));
const gammaL=minus(harm,plus(logCap(101,64,true),times(R(6),logCap(2,1,true))));if(!lt(R(57,100),gammaL))throw Error("Euler lower");
let sum=R(1),term=sum;for(let j=1;j<=11;j++){term=times(over(term,R(j)),R(114,100));sum=plus(sum,term)}
if(!lt(R(25,8),sum))throw Error("Euler exponential");
const K=R(28,10),c=R(568,1000),s1=R(999,2000),d=R(1,2000),up=R(11,100000),a=R(242,1000);
if(!lt(over(R(32,100),times(R(95,100),times(R(1,2),minus(a,up)))),K))throw Error("two sieve constant");
const lo=over(l3,R(2)),t1=R(1,2000000),v1=R(1,10000),t2=R(7,2500000),v2=up;
const D1=minus(lo,over(times(K,times(c,times(R(84),t1))),times(v1,l8)));
const D2=minus(lo,over(times(K,times(c,times(R(132,10),t2))),v2));
const y1=over(pow(l8,6n),R(720)),y2=over(pow(R(1,5),6n),R(720)),i1=over(t1,s1),i2=over(times(R(11,100),t2),s1);
const z=over(t1,d),ih=times(over(d,s1),plus(minus(times(R(5,2),pow(z,4n)),times(R(3),pow(z,5n))),pow(z,6n)));
const ct1=over(times(D1,times(y1,i1)),v1),ch1=over(times(D1,times(y1,ih)),v1),ct2=over(times(D2,times(y2,i2)),v2),ch2=times(ct2,R(53479008997708376124n,125000n**5n));
console.log("unconditional simple upper, relative positive and negative reserves at 1e18:",String(floor(D1,18)),String(floor(D2,18)));
console.log("distinct positive and negative true count lower, both at 1e30:",String(floor(ct1,30)),String(floor(ct2,30)));
console.log("positive and negative actual weighted R-magnitude banks, both at 1e30:",String(floor(ch1,30)),String(floor(ch2,30)));
if(floor(ch1,30)!==640163586743002454n||floor(ch2,30)!==13038086181124n)throw Error("receipt");
