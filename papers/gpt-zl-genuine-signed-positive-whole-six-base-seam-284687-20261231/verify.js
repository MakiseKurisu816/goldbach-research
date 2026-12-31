"use strict";
const abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
function R(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>mul(a,R(b[1],b[0])),pow=(a,k)=>R(a[0]**BigInt(k),a[1]**BigInt(k)),lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
function logBounds(n){let z=R(n-1,n+1),z2=pow(z,2),q=z,ss=R(0);for(let j=0;j<45;j++){ss=add(ss,div(q,R(2*j+1)));q=mul(q,z2)}let lo=mul(R(2),ss);return [lo,add(lo,div(mul(R(2),q),mul(R(91),sub(R(1),z2))))]}
const [l2,u2]=logBounds(2),[l3,u3]=logBounds(3),D=R(1,2000),s0=R(499,1000),s1=R(999,2000),T=R(3,6250000),t=div(T,R(2)),v=R(123,1000000),c=R(568,1000),ce=R(56826,100000);
const J=k=>div(sub(pow(T,k+1),pow(t,k+1)),R(k+1));
const ih=div(add(sub(div(mul(R(10),J(3)),pow(D,3)),div(mul(R(15),J(4)),pow(D,4))),div(mul(R(6),J(5)),pow(D,5))),s1);
let B=div(mul(mul(ih,pow(l2,6)),l3),mul(R(1440),v));
let A=div(mul(mul(R(480),pow(u2,2)),J(4)),pow(D,3));
A=add(A,div(mul(mul(R(1440),u2),J(5)),pow(D,4)));
A=add(A,div(mul(R(1440),J(6)),pow(D,5)));
A=div(mul(mul(R(2),mul(c,ce)),A),mul(R(720),mul(pow(v,2),sub(s1,T))));
const net=sub(B,A);const scale=10n**30n,fl=u=>u[0]*scale/u[1],cu=u=>(u[0]*scale+u[1]-1n)/u[1];
const lev=add(add(s1,mul(R(11),T)),mul(R(4),v));
if(!lt(lev,R(1,2))||!lt(div(v,sub(s0,mul(R(12),T))),sub(ce,c)))throw Error("budget");
console.log('base lower; adverse upper; net lower at 1e30:',String(fl(B)),String(cu(A)),String(fl(net)),'level:',lev.map(String).join('/'));
if(fl(net)!==284687213672395n)throw Error("receipt");
