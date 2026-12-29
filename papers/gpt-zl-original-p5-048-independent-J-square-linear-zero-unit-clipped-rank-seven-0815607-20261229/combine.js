"use strict";
const Q=10n**24n,c=1941694039866339588512522n,K=13524000000000000000000000n,tau=15311112742478026201266n;
const a=732000000000000000000000n,lo=120109960368974126128326n;
const m1l=-2726347073541662184162n,m1u=-2470464576688079003996n,m2u=3824088263430249063477n,Ul=62396112430379916947424n,Uu=62443705898746816380925n;
const e7=6491187368464796960963n,hi=797507133967187470906n;
const ceil=(a,b)=>a>=0n?(a+b-1n)/b:a/b,floor=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b);
function root(n){if(n<0n)throw Error("positive moment");let a=0n,b=1n;while(b*b<n)b*=2n;while(b-a>1){let h=(a+b)/2n;if(h*h>=n)b=h;else a=h;}return n===0n?0n:b;}
const m=m1u-floor(a*Ul,Q),v=m2u-floor(2n*a*m1l,Q)+ceil(a*a*Uu,Q*Q),ex=ceil(m+root(v*Uu),2n);
if(a<587643974400000000000000n||e7!==ceil(m1u+root(m2u*Uu),2n)||ex!==1311446923572980556471n)throw Error("true rank-seven split");
const debits=[ceil(c*(lo+e7),Q),ceil(K*hi,Q),ceil((K-c)*ex,Q),ceil(tau*a,Q)];
const h=floor(988644556642166918083884n*1111229173761679735399338n,Q),d=debits.reduce((x,y)=>x+y,0n),lower=h-d;
if(lower!==815607179292869801026909n)throw Error("direct exact complete J-square");
console.log(JSON.stringify({m:m.toString(),v:v.toString(),excess:ex.toString(),debits:debits.map(String),debit:d.toString(),gross:h.toString(),lower:lower.toString()}));
