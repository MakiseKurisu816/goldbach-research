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
const f0=f(Number(iu)), F0=F(Number(iu));
if(f0!==56145948345984023828n||F0!==56145948367711124436n)throw Error('directed endpoints');
const sf=100000000000000n; // 14 decimals
// b = 48/1000 and beta = 475/10000; R=f0^2/(b beta)-F0(1/b+1/beta), sieve endpoints scaled by S
const den=48n*475n*S*S, num=f0*f0*1000n*10000n-F0*S*(1000n*475n+10000n*48n);
const du=229071537597720000n, unit=10n**24n;
const pos=sf*num/den, neg=sf*((den+num)*unit-du*den)/(den*unit);
console.log('f0',String(f0),'F0',String(F0),'positive > G +',String(pos),'negative >',String(neg),'scale',String(sf));
if(pos!==11474446091045021n||neg!==11574446068137867n)throw Error('bank floor');
