"use strict";
// Receiver check of the three directed entries of the previously verified
// mesh-6000 linear-sieve director (immutable source identified in README).
const J=96000,S=10n**20n,bi=BigInt;
const up=(a,b)=>(a+b-1n)/b, min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const RR=up(5n*S,12n*bi(J)**3n), OO=up(S,6n*bi(J)**3n);
let a0=[],a1=[],o0=[],o1=[],b0=S,b1=S;
for(let i=0;i<=999400;i++){
 if(i<=J){a0[i]=a1[i]=S}else{
 let aa=a0[i-J-1]*bi(J)/bi(i-1),ab=a0[i-J]*bi(J)/bi(i),
     ba=up(a1[i-J-1]*bi(J),bi(i-1)),bb=up(a1[i-J]*bi(J),bi(i));
 a0[i]=max(0n,a0[i-1]-up(ba+bb,2n*bi(J))-RR);
 a1[i]=min(S,a1[i-1]-(aa+ab)/(2n*bi(J))+RR);
 }
 if(i<J){o0[i]=o1[i]=0n}else{
 if(i>2*J){b0=max(S,b0+(o0[i-J-1]+o0[i-J])/(2n*bi(J))-OO);
 b1+=up(o1[i-J-1]+o1[i-J],2n*bi(J))+OO;}
 o0[i]=b0*bi(J)/bi(i);o1[i]=min(S,up(b1*bi(J),bi(i)));
 }
}
const f=j=>max(0n,o0[j]-up(a1[j-J]*bi(J),bi(j)));
const F=j=>min(S,o1[j]+up(a1[j-J]*bi(J),bi(j)));
const iu=499700n*bi(J)/48000n,im=439700n*bi(J)/48000n;
if(iu!==999400n||im!==879400n||499700+20>=499800||439700+60000+20>=499800)throw Error("root");
const gu=F(Number(iu))-f(Number(iu)),gm=F(Number(im))-f(Number(im));
if(gu!==21727100608n||gm!==425034190918n)throw Error("gap");
const U=up(1000n*gu*10n**24n,96n*S), B=up(183n*gm*10n**24n,96n*S);
if(U!==2263239646666667n||B!==8102214264374375n)throw Error("ticks");
console.log("indices",iu.toString(),im.toString(),"gaps",gu.toString(),gm.toString(),"rates",U.toString(),B.toString());