"use strict";
// Receiver check of the three directed entries of the previously verified
// mesh-6000 linear-sieve director (immutable source identified in README).
const J=6000,S=10n**20n,bi=BigInt;
const up=(a,b)=>(a+b-1n)/b, min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const RR=up(5n*S,12n*bi(J)**3n), OO=up(S,6n*bi(J)**3n);
let a0=[],a1=[],o0=[],o1=[],b0=S,b1=S;
for(let i=0;i<=62475;i++){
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
const f1=f(62475),F1=F(62475),F2=F(62454),b=48000n,X=1000000n;
const pairLo=(f1*f1-(F1-f1)**2n)*X**2n/(S*b*b), primeUp=up(F2*X,b);
const bank=pairLo-2n*primeUp;
const expected=[56145946267786977042n,56145950526902204311n,
 56145950526875319893n,13682149662783004499366n,1169707302643235831105n,
 11342735057496532837156n];
const got=[f1,F1,F2,pairLo,primeUp,bank];
if(got.some((v,i)=>v!==expected[i]))throw Error("rough receiver mismatch");
if(2*(499800+20)>=1000000||499640+20>=500000)throw Error("physical root reserve");
if(bi(499800)*bi(J)/b!==62475n||62454n>=bi(499640)*bi(J)/b)
 throw Error("sieve index direction");
console.log("f/F/F_P:",got.slice(0,3).map(String).join(" "));
console.log("pair lower, prime upper, composite square lower (@10^20):",
 got.slice(3).map(String).join(" "));