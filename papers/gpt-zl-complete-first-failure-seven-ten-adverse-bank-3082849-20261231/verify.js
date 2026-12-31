"use strict";
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function f(a,b=1n){a=BigInt(a);b=BigInt(b);const g=gcd(a,b);return[a/g,b/g]}
const add=(x,y)=>f(x[0]*y[1]+x[1]*y[0],x[1]*y[1]),neg=x=>f(-x[0],x[1]),sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>f(x[0]*y[0],x[1]*y[1]),inv=x=>f(x[1],x[0]),div=(x,y)=>mul(x,inv(y)),pow=(x,n)=>f(x[0]**BigInt(n),x[1]**BigInt(n)),fac=n=>{let q=1n;for(let i=2;i<=n;i++)q*=BigInt(i);return f(q)};
const q0=f(499,1000),q1=f(501,1000),t0=f(597280,1000000),t1=f(597655,1000000),b0=div(sub(t0,q1),f(2)),area=f(3,2000),D=10n**30n;
function floor(x){if(x[0]<0n)throw Error("positive only");return x[0]*D/x[1]}
function ceil(x){return(x[0]*D+x[1]-1n)/x[1]}
const arr={};
for(let k of [7,8,9,10]){
 const p=f(k+2,2),m=f(k,2),V0=sub(mul(p,q0),mul(m,t1)),V1=sub(mul(p,q1),mul(m,t0));
 const a=mul(fac(k),fac(k-1));
 const L=mul(area,mul(div(mul(pow(V0,k-1),pow(div(f(k),q1),k)),a),mul(p,sub(div(f(k-1),V1),inv(b0)))));
 const U=mul(area,mul(div(pow(V1,k-1),mul(a,mul(pow(b0,k-1),add(b0,V0)))),add(div(mul(f(k-1),p),V0),div(f(k,2),b0))));
 arr[k]=[floor(L),ceil(U)];
 console.log(k,...arr[k].map(String));
}
const net=arr[7][0]+arr[9][0]-arr[8][1]-arr[10][1],cap=arr[7][1]+arr[9][1]-arr[8][0]-arr[10][0];
if(net<=0n)throw Error("no bank");console.log("net",String(net),String(cap),"per 10^30");
if(net!==30828491741499646969532053n||cap!==794854370779842544911034779n)throw Error("receipt mismatch");
