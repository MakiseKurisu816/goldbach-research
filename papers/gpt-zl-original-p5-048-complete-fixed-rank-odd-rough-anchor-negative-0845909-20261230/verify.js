"use strict";
// Directed ordinary F/f from the same actual product-sieve recurrence.
const J=96000,S=10n**20n,bi=BigInt;
const up=(a,b)=>(a+b-1n)/b, min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const RR=up(5n*S,12n*bi(J)**3n), OO=up(S,6n*bi(J)**3n);
let a0=[],a1=[],o0=[],o1=[],b0=S,b1=S;
for(let i=0;i<=1000000;i++){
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
const equal=(x,y)=>{if(x!==y)throw Error("directed receipt mismatch: "+x+" expected "+y)};
equal(mass,175882861143641643937n);equal(ro,86958333175n);
equal(ga,3058896096040845567881n);equal(eps,9545852089692916666668n);
equal(L,23224962052596261255017223497865n);equal(U,23224963229244343287213504708964n);
equal(signed,45325981722457909200905n);
equal(oL,-84591572973375297887009518187n);equal(oU,-84590934792810513914293045065n);
console.log(JSON.stringify({bins,mass:String(mass),rho:String(ro),liouville:String(ga),width:String(eps),P:[String(dlo),String(dup)],Sbo:[String(L),String(U)],lambdaSbo:String(signed),odd:[String(oL),String(oU)],scale:"1e30"}))
