"use strict";
// Receiver check of the three directed entries of the previously verified
// mesh-6000 linear-sieve director (immutable source identified in README).
const J=6000,S=10n**20n,bi=BigInt;
const up=(a,b)=>(a+b-1n)/b, min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const RR=up(5n*S,12n*bi(J)**3n), OO=up(S,6n*bi(J)**3n);
let a0=[],a1=[],o0=[],o1=[],b0=S,b1=S;
for(let i=0;i<=62500;i++){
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
const d=20n,Den=1000000n;
let u=0n,m=0n, count=0n;
for(let k=d;k<=500000n;k+=d){
 const D=(Den-k)/2n-100n,Dm=D-60000n;
 if(D+20n>=(Den-k)/2n||Dm+60000n+20n>=(Den-k)/2n)throw Error("live root");
 const ju=Number(D*6000n/48000n),jm=Number(Dm*6000n/48000n);
 const wt=4n*(k*k-(k-d)**2n);
 u+=wt*(F(ju)-f(ju));m+=wt*(F(jm)-f(jm));count++;
}
if(count!==25000n||u!==14302141414165634952202494400n||m!==388993303286777998561712617600n)throw Error("weighted receipts");
const U=up(u*1000n*10n**24n,Den**2n*96n*S), B=up(m*183n*10n**24n,Den**2n*96n*S);
if(U!==1489806397308920307522n||B!==7415184843904205597583n)throw Error("normalized receipts");
console.log("shells",count.toString(),"weighted gap sums",u.toString(),m.toString(),"rates",U.toString(),B.toString());