"use strict";
// Directed ordinary F/f from the same actual product-sieve recurrence.
const J=96000,S=10n**20n,bi=BigInt;
const up=(a,b)=>(a+b-1n)/b, min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const RR=up(5n*S,12n*bi(J)**3n), OO=up(S,6n*bi(J)**3n);
let a0=[],a1=[],o0=[],o1=[],b0=S,b1=S;
for(let i=0;i<=1200000;i++){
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
const T=10n**30n,E=1000000n,B=48000n,dx=100n;
const idx=x=>Number(x*BigInt(J)/B), rates=new Map();
function rate(x){if(!rates.has(x)){let j=idx(x);if(j<2*J||j>=o0.length)throw Error("actual trial scale");rates.set(x,[F(j),f(j)])}return rates.get(x)}
function pol(l){let z=500000n-l;return up(S*(20n*z**3n*E**2n-48n*z**5n),E**5n)}
let mass=0n,bins=0;
for(let l=B;l<500000n;l+=dx){const h=l+dx;
 if(h>500000n)throw Error("fixed seam");
 const omega= h<=2n*B?up(B*S,l):min(up(568n*S,1000n),up(o1[idx(h)]*h,l));
 mass+=up(pol(l)*omega*dx,S*B); bins++;
}
if(bins!==4520||499640n+20n>499660n)throw Error("whole actual source support");
const [pU,pL]=rate(499640n);
const ILo=1985536288206378520558199n*T/10n**24n,IHi=1985536387167581889667312n*T/10n**24n;
const dlo=pL*1000n*T/(48n*S),dup=up(pU*1000n*T,48n*S);
const cl=(dlo+dup)/2n,cu=up(dlo+dup,2n);
let fac=1n;for(let j=1n;j<=19n;j++)fac*=j;
const ro=a1[idx(500000n)-J],ga=up(T,fac)+up(2n*mass*ro*T,S*S);
const IA=4214n*T/1000n;
const eps=up((dup-dlo)*IA,2n*T);
const L=cl*ILo/T-eps,U=up(cu*IHi,T)+eps,signed=up(cu*ga,T)+eps;
const oL=(L-signed)/2n-dup,oU=up(U+signed,2n)-dlo;

const oiL=(ILo-ga)/2n-T,oiU=up(IHi+ga,2n)-T;
const abs=2n*493280038683252490681522850028n-oiL;
const frac=1000000n;


const tE=1000000n,tc=1000n, V=tE-3n*B, M2=2n*B;
const prim=x=>3n*x**4n-4n*(2n*V+M2)*x**3n+6n*(V*V+2n*V*M2)*x*x-12n*V*V*M2*x;
const TM=(l,h)=>{
 l=max(l,2n*B);h=min(h,tE-3n*B);
 return l<h?prim(h)-prim(l):0n;
};
const tiers=[];
for(let l=2n*B;l<500000n;l+=tc) {
 let h=min(500000n,l+tc), p=l-200n;
 let q=min(min(tE-2n*h-100n,(2n*tE-218750n-h-p-100n)/5n),min((32n*tE-23n*h-16n*p-3200n)/73n,599800n-p));
 let D=p+q-22n;
 if(D<=499640n||q<=0n)continue;
 if(p+200n!==l||2n*h+q>tE-100n||218750n+h+p+5n*q>2n*tE-100n||23n*h+16n*p+73n*q>32n*tE-3200n||p+q>599800n)throw Error("Lichtman wall");
 const mm=TM(l,h)+TM(tE-h,tE-l);
 if(mm<=0n)throw Error("literal mass");
 tiers.push([p-40n,D,mm]);
}
let low=0n,high=0n,wlo=0n,whi=0n,gone=0n,gweight=0n, cells=0, nn=0, minCh=null;
let oldOpt=null,opt=null,optw=null, at286=null;
for(let l=B;l<290400n;l+=dx) {
 const h=l+dx;
 const [qF,qf]=rate(499640n-h);
 const qL=qf*frac*T/(B*S),qU=up(qF*frac*T,B*S);
 const mL=(qL+qU)/2n,mU=up(qL+qU,2n);
 const dev=up((qU-qL)*abs,2n*T);
 const eL=-up(mU*(-oiL),T)-dev, eU=-mL*(-oiU)/T+dev;
 low+=(eL<0n?-up(-eL*dx,l):eL*dx/h);
 high+=(eU <0n ? -((-eU)*dx/h) : up(eU*dx,l));
 wlo+=-up(-eL*dx,frac);whi+=(eU<0n?-((-eU)*dx/frac):up(eU*dx,frac));
 let cell=0n;
 for(const [p,D,m] of tiers){
   if(h>p)continue;
   const NN=rate(D-h)[1]*frac*T/(B*S);
   if(NN<=qL)continue;
   cell+=(NN-qL)*m/tE**4n;
   cells++;
 }
 gone+=cell*dx/h;gweight+=cell*dx/tE;
 if(eU<cell)nn++;
 if(h===286000n)at286=[low,high,high-gone,gone,wlo,whi,whi-gweight,gweight,cells];
 if(oldOpt===null||high<oldOpt[0])oldOpt=[high,h];
 if(opt===null||high-gone<opt[0])opt=[high-gone,h,low,gone];
 if(optw===null||whi-gweight<optw[0])optw=[whi-gweight,h,wlo,gweight];
}
const eq=(x,y)=>{if(x!==y)throw Error("receipt "+x+" != "+y)};
eq(oiL,-7231857426258787741323283941n);eq(oiU,-7231804886761007145921216059n);
eq(abs,993791934792763769104368983997n);eq(nn,2424);
eq(tiers.length,259);
eq(low,-159613258048839137211762706653n);
eq(gone,1575447466552575716378689323n);eq(high-gone,-146503629619458474511074600596n);
eq(wlo,-22476949442198497356630562022n);
eq(gweight,426301179162960741587123817n);eq(whi-gweight,-18959299350140258830457509486n);
console.log(JSON.stringify({tiers:tiers.length,at286:at286.map(String),ordinary:[String(low),String(high)],logordinary:[String(wlo),String(whi)],unweighted:[String(low),String(high-gone)],weighted:[String(wlo),String(whi-gweight)],gain:String(gone),loggain:String(gweight),cells,nn,scale:"1e30"}));
