// Exact rational upper enclosure for the simultaneous semiprime majorant.
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);const d=gcd(a,b)*(b<0n?-1n:1n);return [a/d,b/d]}
const add=(x,y)=>Q(x[0]*y[1]+x[1]*y[0],x[1]*y[1]),neg=x=>[-x[0],x[1]],sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>Q(x[0]*y[0],x[1]*y[1]),div=(x,y)=>Q(x[0]*y[1],x[1]*y[0]),lt=(x,y)=>x[0]*y[1]<x[1]*y[0];
const u=Q(29,40),s=Q(29,80),b=div(Q(1),mul(Q(2),mul(s,s))),t=div(Q(2),add(Q(2),b)),R=div(u,sub(u,t)),z=div(sub(R,Q(1)),add(R,Q(1)));
let zz=z,lo=Q(0);for(let j=0;j<10;j++){lo=add(lo,div(mul(Q(2),zz),Q(2*j+1)));zz=mul(zz,mul(z,z))}
const c=mul(Q(2),sub(Q(2),mul(add(Q(2),b),u)));if(!lt(c,Q(0)))throw Error("log sign");
const B=add(add(div(Q(1),mul(Q(2),s)),Q(4)),mul(c,lo)),debit=div(sub(B,Q(1)),Q(8));
if(!lt(B,Q(2531224,1000000))||!lt(debit,Q(191403,1000000)))throw Error("bounds");
const up=x=>(x[0]*10n**15n+x[1]-1n)/x[1];
console.log('B, debit: upper ticks in 1e-15', String(up(B)), String(up(debit)));