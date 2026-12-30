
"use strict";
// Every charged number is exact BigInt arithmetic.
const P=10n**24n;
const floor=(n,d)=>n>=0n?n/d:-((-n+d-1n)/d);
const ceil=(n,d)=>-floor(-n,d);
function dec(s){let [a,b=""]=s.split(".");return BigInt(a)*(P)+BigInt((b+"0".repeat(24)).slice(0,24));}
function lograt(a,b,K=64){a=BigInt(a);b=BigInt(b); const u=a-b,v=a+b; if(!(u>=0n&&u<v))throw Error("log domain");
let l=0n,h=0n;
for(let j=0;j<K;j++){let k=BigInt(2*j+1),n=2n*P*u**k,d=k*v**k;l+=floor(n,d);h+=ceil(n,d);}
let k=BigInt(2*K+1);
h+=ceil(2n*P*u**k*v*v,k*v**k*(v*v-u*u));return [l,h];}
function atanInv(a,K){let l=0n,h=0n;a=BigInt(a);
for(let j=0;j<K;j++){let k=BigInt(2*j+1),n=(j%2?-1n:1n)*P,d=k*a**k;l+=floor(n,d);h+=ceil(n,d);}
let k=BigInt(2*K+1),r=ceil(P,k*a**k);if(K%2)l-=r;else h+=r;return [l,h];}
let [pl,ph]=atanInv(5,44),[ql,qh]=atanInv(239,17);
const pi=[16n*pl-4n*qh,16n*ph-4n*ql],log2=lograt(2,1);
const K=200000n,zeta3=[0n,0n];
for(let n=1n;n<=K;n++){zeta3[0]+=P/n**3n;zeta3[1]+=ceil(P,n**3n);}
zeta3[0]+=floor(P,2n*(K+1n)**2n);zeta3[1]+=ceil(P,2n*K**2n);
const sq=[floor(pi[0]**2n,P),ceil(pi[1]**2n,P)],qu=[floor(sq[0]**2n,P),ceil(sq[1]**2n,P)];
const I=[floor(sq[0]*log2[0],3n*P)-ceil(3n*zeta3[1],2n)-ceil(qu[1],240n),
ceil(sq[1]*log2[1],3n*P)-floor(3n*zeta3[0],2n)-floor(qu[0],240n)];
if(!(I[0]>dec(".071406253900")&&I[1]<dec(".071406253910")))throw Error("I5");

// Integral of the true two-mark positive high-even debit.
const D=4998n,den=10000n; // D0=.4998
const l1=lograt(D,D-2500n),l2=lograt(D-2500n,D-4000n),l3=lograt(5,4);
let Jup=ceil(D*l1[1],2n*den)-P/8n+ceil(3n*P/4n,6n)+ceil((2n*den-5n*D)*l2[0],6n*den);
let hcap=ceil(16n*l3[1],3n)+16n*Jup;
if(hcap>=dec("2.743"))throw Error("high integral cap");

const qprime=dec("3.809192926498283360909527"),qchi=dec("4.083491212297941024557450");
const old=dec("1.8674988866319437723970052"); // directed down because extra last digit
const K0=qprime+qchi-old;

const w=2314n,wden=1000000n;
const strip=ceil(565n**2n*5n*w**4n*P,48n**2n*wden**4n);
// Audit actual weak receiver; exact bridge upper plus final root antichain.
const B=48n,bd=1000n,delta=10n,dd=1000000n;
// b²=2304/1e6 and r,δ on that same grid
const r=2304n;
const bracketNum=2n*(r**3n-delta**3n)+9n*delta*(r**2n-delta**2n)+18n*delta**2n*(r-delta)+36n*delta**3n;
const bridge=ceil(40n*bd*bracketNum*P,B*6n*dd**3n);
const last=ceil(1176n*20n*20n**3n*184756n*P,100n*dd**3n);
if(bridge!==3464318412222222223n||last!==347636889600000000n||bridge+last>=dec(".000004"))throw Error("weak bridge");
const V=dec(".001301840794428403588543");
const base=ceil(K0*I[1],P),weak=ceil((dec(".000004")+strip)*I[1],P),high=ceil(dec("2.743")*V,P);
const cap=base+weak+high;
if(cap>=dec(".433808"))throw Error("final exact cap");
console.log(JSON.stringify({P:String(P),pi:pi.map(String),log2:log2.map(String),zeta3:zeta3.map(String),I:I.map(String),hcap:String(hcap),
strip:String(strip),bridge:String(bridge),last:String(last),K0:String(K0),debit:[base,weak,high].map(String),cap:String(cap)}));
