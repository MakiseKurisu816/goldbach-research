"use strict";
// Receiver check of the three directed entries of the previously verified
// mesh-6000 linear-sieve director (immutable source identified in README).
const J=6000,S=10n**20n,bi=BigInt;
const up=(a,b)=>(a+b-1n)/b, min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const RR=up(5n*S,12n*bi(J)**3n), OO=up(S,6n*bi(J)**3n);
let a0=[],a1=[],o0=[],o1=[],b0=S,b1=S;
for(let i=0;i<=46862;i++){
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
const u=F(46862)-f(46862),m=F(39362)-f(39362);
if(u!==44581847677155n||m!==2204083259192789n)throw Error("gap");
if(374900+20>=375000||314900+60000+20>=375000)throw Error("live root");
if(46862n>=374900n*6000n/48000n+1n||39362n>=314900n*6000n/48000n+1n)throw Error("grid");
const w=44n,x=20n,T=1000n;
const cn=(2n*w**3n*T*T+4n*w*w*x*T*T+15n*w*x*x*T*T+60n*x**3n*T*T);
const cd=32n*w**3n*x*x;
if(cn>=981n*cd)throw Error("cofactor ceiling");
const U=up(981n*u*1000n*10n**24n,96n*S), B=up(981n*m*183n*10n**24n,96n*S);
if(U!==4555707559509276562500n||B!==41217045722923652046563n)throw Error("final");
console.log("gaps",u.toString(),m.toString(),"rates",U.toString(),B.toString());