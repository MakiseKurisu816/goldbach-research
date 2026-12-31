const sieve=(()=>{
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
return [f(999400),F(999400),f(816000),F(816000),f(720000),F(720000)];})();
if(sieve.map(String).join(',')!=='56145948345984023828,56145948367711124436,56145946326954931481,56145950383853200139,56145891762453795838,56146005118691257087')throw Error('invalid sieve receipts');
const boundA=(()=>{
'use strict';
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
return neg;})(); if(boundA!==6748818211700893353065n)throw Error('invalid negative envelope');

const EX=10n**32n, Z0=0n; const fl=(a,b)=>a<0n?-((-a+b-1n)/b):a/b, ce=(a,b)=>-fl(-a,b);
const efrac=(a,b)=>[fl(BigInt(a)*EX,BigInt(b)),ce(BigInt(a)*EX,BigInt(b))],ei=n=>efrac(n,1n);
const ea=(a,b)=>[a[0]+b[0],a[1]+b[1]], en=a=>[-a[1],-a[0]],es=(a,b)=>ea(a,en(b));
const em=(a,b)=>{let v=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]];let low=v.reduce((x,y)=>x<y?x:y),top=v.reduce((x,y)=>x>y?x:y);return [fl(low,EX),ce(top,EX)]};
const ed=(a,b)=>{if(b[0]<=0n)throw Error("zero divide");return em(a,[fl(EX*EX,b[1]),ce(EX*EX,b[0])])};
const ep=(a,k)=>{let v=ei(1);for(let j=0;j<k;j++)v=em(v,a);return v};
const elog=(n,d)=>{let a=efrac(n-d,n+d),a2=em(a,a),v=a,S=ei(0);for(let j=0;j<320;j++){S=ea(S,ed(v,ei(2*j+1)));v=em(v,a2)}
 const tail=ed(v,em(ei(641),es(ei(1),a2)));return em(ei(2),[S[0],S[1]+tail[1]])};
const atan=(n)=>{let a=efrac(1,n),a2=em(a,a),v=a,V=ei(0);for(let j=0;j<50;j++){const z=ed(v,ei(2*j+1));V=(j%2?es:ea)(V,z);v=em(v,a2)}return [V[0],V[1]+ed(v,ei(101))[1]]};
const pie=es(em(ei(16),atan(5)),em(ei(4),atan(239)));
const sig=efrac(3,1000),Tm=efrac(47,1000),beta=efrac(475,10000),w=es(Tm,sig),one=ei(1);
function bin(n,k){let v=1;for(let i=1;i<=k;i++)v=v*(n+1-i)/i;return v}
const g=Array.from({length:6},()=>ei(0));
for(let j=3;j<=5;j++)for(let k=0;k<=j;k++){
 let a=ed(em(ei([10,-15,6][j-3]*bin(j,k)),ep(en(sig),j-k)),ep(w,j));g[k]=ea(g[k],a);
}
const l0=elog(95n,6n),l1=elog(95n,94n),l2=ei(0);
const prim=(m,t,l,log)=>{if(m===0)return log?ed(en(em(l,l)),ei(2)):en(l);
 const v=ed(ep(t,m),ei(m));return log?em(v,ea(l,efrac(1,m))):v};
const integ=(m,ta,tb,la,lb,lg)=>es(prim(m,tb,lb,lg),prim(m,ta,la,lg));
function kernel(k,ta,tb,la,lb){
 const H=m=>integ(m,ta,tb,la,lb,false),L=m=>integ(m,ta,tb,la,lb,true);
 return ea(es(em(es(one,beta),H(k)),H(k+1)),es(L(k),L(k+1)));
}
let signed=ea(es(kernel(0,Tm,beta,l1,l2),ed(em(pie,pie),ei(12))),beta);
for(let k=0;k<6;k++)signed=ea(signed,em(g[k],kernel(k,sig,Tm,l0,l1)));
console.log('I1+I2',String(signed[0]),String(signed[1]),'scale',String(EX));
const scale=10n**20n, f0e=efrac(56145948345984023828n,scale),F0e=efrac(56145948367711124436n,scale),
 f8e=efrac(56145946326954931481n,scale),F8e=efrac(56145950383853200139n,scale), de=es(F8e,f8e);
const An=efrac(6748818211700893353065n,10n**22n);
const low0=ed(es(ea(f0e,em(f8e,signed)),em(de,An)),beta);
const high0=ed(ea(ea(F0e,em(F8e,signed)),em(de,An)),beta);
console.log('J_beta preliminary pilot low bank +G (not J_T)',String(low0[0]),String(high0[1]),'scale',String(EX));

const ls=elog(47n,3n),lt0=ei(0);
let vT=ea(en(ed(em(pie,pie),ei(12))),Tm);
let wT=es(one,ed(em(pie,pie),ei(12)));
for(let k=0;k<=5;k++){
 const B=m=>integ(m,sig,Tm,ls,lt0,false), C=m=>integ(m,sig,Tm,ls,lt0,true);
 vT=ea(vT,em(g[k],ea(es(em(es(one,Tm),B(k)),B(k+1)),es(C(k),C(k+1)))));
 wT=ea(wT,em(g[k],ea(B(k),C(k))));
}
const f7=efrac(56145891762453795838n,scale),F7=efrac(56146005118691257087n,scale),d7=es(F7,f7);
const hn=ed(An,es(one,em(ei(2),Tm))),delta=es(beta,Tm);
const bLo=ed(es(ea(f0e,em(f8e,vT)),em(de,An)),Tm);
const bHi=ed(ea(ea(F0e,em(F8e,vT)),em(de,An)),Tm);
const cLo=em(ed(delta,Tm),es(em(f7,wT),em(d7,hn)));
const cHi=em(ed(delta,Tm),ea(em(F7,wT),em(d7,hn)));
const sLo=es(bLo,cHi)[0],sHi=es(bHi,cLo)[1];
console.log('J_T low+G, scale 1e32',String(sLo),String(sHi));
console.log('J_T low+G, scale 1e14',String(fl(sLo,10n**18n)),String(ce(sHi,10n**18n)));
console.log('T-signed; extra mark coefficient',String(vT[0]),String(vT[1]),String(wT[0]),String(wT[1]));

if(fl(sLo,10n**18n)!==1400945089544314n||ce(sHi,10n**18n)!==1400945224705638n)throw Error('low bank');
