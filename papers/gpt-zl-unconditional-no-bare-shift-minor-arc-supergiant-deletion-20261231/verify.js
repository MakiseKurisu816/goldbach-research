'use strict';
const gcd=(a,b)=>b===0n?a:gcd(b,a%b); function Q(a,b=1n){const t=gcd(a<0n?-a:a,b);return [a/t,b/t];}
const add=([a,b],[c,d])=>Q(a*d+c*b,b*d), mul=([a,b],[c,d])=>Q(a*c,b*d);
function logUpper(a,b) { // log(a/b), with a>b>0. Positive odd powers of u=(a-b)/(a+b).
const u=Q(a-b,a+b),v=mul(u,u); let p=u,z=Q(0n);
for(let j=1;j<=51;j+=2){z=add(z,mul(Q(2n,BigInt(j)),p));p=mul(p,v);}
return add(z,mul(p,Q(2n*v[1],53n*(v[1]-v[0]))));}
for(const [a,b,n] of [[10n,9n,57855793736869n],[5n,4n,10742579474316n]]) {
 const l=logUpper(a,b), y=add(Q(1n),mul(Q(-4n),l)); if(y[0]*10n**14n<=y[1]*n)throw Error('bound');
 console.log('1 - 4 log('+a+'/'+b+') > '+n+'/10^14');
}