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

const FF8=F(816000),ff8=f(816000);
if(FF8!==56145950383853200139n||ff8!==56145946326954931481n)throw Error('sieve 8.5');
const signs=(()=>{'use strict';
// Rational outward two-dimensional sign integrals for the physical cutoff.
const N=2048, J=BigInt(N), sc=10n**22n;
const ceil=(a,b)=>(a+b-1n)/b;
const lipNum=30n*1000n**3n+15n*1000n**2n*44n, lipDen=44n**3n;
function quad(cap,negative){
 // cap/10000 max angle, midpoint x_i = cap(2i+1)/(20000J)
 const d=20000n*J,D=880n*J,V=D**5n;
 const chi=k=>{const v=k-60n*J;if(v<=0n)return V;if(v>=D)return 0n;
 return V-v**3n*(10n*D**2n-15n*v*D+6n*v*v)};
 const xs=Array.from({length:N},(_,i)=>cap*(2n*BigInt(i)+1n)),cx=xs.map(chi);
 const cs=Array.from({length:2*N-1},(_,i)=>chi(2n*cap*(BigInt(i)+1n)));
 let sum=0n;
 for(let i=0;i<N;i++)for(let j=i;j<N;j++){
 const x=xs[i],y=xs[j],e=(cx[i]+cx[j]-cs[i+j]-V)*(negative?1n:-1n);if(e<=0n)continue;
 const num=sc*d*(d-x-y)*e,den=V*x*y;
 sum+=(i===j?1n:2n)*(negative?ceil(num,den):num/den);
 }
 const err=ceil(sc*lipNum*cap,lipDen*10000n*J);
 const u=cap*cap*(sum+(negative?1n:-1n)*J*J*err),v=2n*10000n**2n*J*J;
 return negative?ceil(u,v):u>0n?u/v:0n;
}
const neg=quad(470n,true),pos=quad(475n,false);
function single(){const N1=4096n,d=10000n*N1,D=440n*N1,V=D**5n;
 let total=0n;
 for(let i=0n;i<N1;i++){const lo=475n*i,hi=lo+475n,v=lo-30n*N1;if(v<=0n)continue;
 const o=v>=D?V:v**3n*(10n*D**2n-15n*v*D+6n*v*v);
 total+=sc*475n*(d-hi)*o/(d*hi*V);
 }
 return total;
}
const j1=single();
console.log('angular tick scale, negative upper, rank one lower, positive pair lower',String(sc),String(neg),String(j1),String(pos));
 return {n:neg, p:pos, o:j1,scale:sc};
})();
const Z=10n**14n, SC=signs.scale;
// g2 ≤ (F0/b−1) F8/T area; g1+g2+ ≥ (f0/b−1) f8/beta (j1+pos2).
const debt=( (F0*1000n-48n*S)*FF8*1000n*signs.n*Z + 48n*S*S*47n*SC-1n )/(48n*S*S*47n*SC);
const credit=(f0*1000n-48n*S)*ff8*10000n*(signs.o+signs.p)*Z/(48n*S*S*475n*SC);
console.log('upper two, lower new positive credits, lower minus high signed at 1e14',String(debt),String(credit),String(neg-debt+credit));
const QSC=10n**14n;
// h=f0/beta-1+f8/beta*(A1+A+)-F8/T*A−.
const hi_num=((f0*10000n-475n*S)*47n*signs.scale
    +ff8*10000n*(signs.o+signs.p)*47n-FF8*1000n*signs.n*475n);
const hbar=QSC*hi_num/(S*475n*47n*signs.scale);
console.log('high sign magnitude lower',String(hbar));
if(hbar!==1276015261200546n)throw Error('high sign');
