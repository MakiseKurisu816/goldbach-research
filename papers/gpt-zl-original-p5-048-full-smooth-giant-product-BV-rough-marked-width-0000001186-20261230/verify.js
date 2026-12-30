'use strict';
const F=(a,b=1n)=>[BigInt(a),BigInt(b)];
const add=([a,b],[x,y])=>[a*y+x*b,b*y],sub=([a,b],[x,y])=>[a*y-x*b,b*y],
      mul=([a,b],[x,y])=>[a*x,b*y],div=([a,b],[x,y])=>[a*y,b*x],
      sq=x=>mul(x,x), cube=x=>mul(x,sq(x)), lt=([a,b],[x,y])=>a*y<x*b;
const W=F(44,1000),eta=F(6,1000),sigma=F(3,1000),T=F(47,1000),k=F(1,2),
      c=F(568,1000),K=F(52419,1000),b=F(48,1000),
      D0=mul(div(F(30),W),sq(div(sub(eta,sigma),W))),
      E=sub(k,mul(F(1,2),add(sigma,T)));
const large=mul(add(F(694,1000),mul(c,sub(div(k,eta),F(2)))),mul(E,div(F(10),mul(F(7),W))));
const small=mul(F(4),mul(c,mul(k,mul(eta,add(sq(D0),mul(E,div(F(120),mul(F(7),cube(W)))))))));
if(!lt(large,sq(F(26892,1000)))||!lt(small,sq(F(25527,1000))))throw Error('harmonic'); 
const cd=([a,b])=>(a+b-1n)/b, S=10n**24n,H=div(K,mul(F(2),b));
const a=cd(mul(F(21727100608n,10n**20n),mul(H,F(S))));
const bmark=cd(mul(F(425034190918n,10n**20n),mul(F(183,1000),mul(H,F(S)))));
if(a!==118636759038620000n||bmark!==424709969524240364n)throw Error('wrong exact ticks');
console.log(a.toString(),bmark.toString());
