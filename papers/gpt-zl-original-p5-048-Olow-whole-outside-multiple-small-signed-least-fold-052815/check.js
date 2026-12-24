"use strict";
// Actual least-prime-folded X x D2 two-sided global director. Angles in E, scores in T.
const E=1000000n,T=10n**24n,J=16000n,NJ=Number(J),end=22*NJ;
const rh=48000n,a=157330n,D0=499640n,highest=197500n,step=125n;
const ce=(n,d)=>(n+d-1n)/d, mn=(...x)=>x.reduce((a,b)=>a<b?a:b),mx=(...x)=>x.reduce((a,b)=>a>b?a:b);
const lo=[],hi=[],sl=[0n],su=[0n],bl=[],bu=[];
for(let i=0;i<=end;i++){
 const k=BigInt(i);
 lo[i]=i<=NJ?T:(sl[i]-sl[i-NJ+1])/(k-1n);
 hi[i]=i<=NJ?T:ce(su[i]-su[i-NJ],k);
 sl[i+1]=sl[i]+lo[i];su[i+1]=su[i]+hi[i];
 if(i<=2*NJ){bl[i]=T;bu[i]=T;}
 else{
   bl[i]=bl[i-1]+bl[i-NJ-1]/(k-J);
   bu[i]=bu[i-1]+ce(bu[i-NJ],k-J-1n);
 }
}
function wd(l,L,u,U){
 if(l<L||u>22n*U||u*L<l*U)throw Error("sieve parameter interval");
 const ll=Number(J*l/L),hh=Number(ce(J*u,U));
 if(ll<NJ||hh>end)throw Error("table index");
 return [bl[ll]*U/u,ce(bu[hh]*L,l),lo[hh-NJ]*U/u,ce(hi[ll-NJ]*L,l)];
}
function L1(z,b){if(z<=2n*b)return 0n; const [wl,wu,rl,ru]=wd(z,b,z,b);return mx(0n,wl-ru);}
function U1(z,b){if(z<=b)return null;if(z<=3n*b)return ce(2n*b*T,z); const [wl,wu,rl,ru]=wd(z,b,z,b);return wu+ru;}
function C(x){
 if(x>=E/2n)return 0n;
 const k=E/2n-x, n=20n*k**3n*E**2n-48n*k**5n;
 if(n<0n)throw Error("C");
 return n;
}
const Cden=E**5n;
function grid(l,u,extra=[]){
 const g=[];
 for(let x=l;x<u;){let X=mn(x+step,u);
 for(const p of extra)if(x<p&&p<X)X=p;
 g.push([x,X]);x=X;}
 return g;
}
const pL=806425485739644167152199n,pU=816085507938490895453114n,K0=2934238717649185026687391n;
const K1=2478055489205743376567115n;
const direct=(z,b,B)=>{
 const U=U1(z,B);
 return U===null?null:ce(pU*U*E,T*b);
};
const sw=(x,X,b,B,K)=>{
 const L=E-B-X,H=E-b-x;
 const [wl,wu]=wd(L,B,H,b);
 return ce(K*wu*E,T*b);
};
const U=(z,x,X,b,B,K)=>{
 const d=direct(z,b,B),s=sw(x,X,b,B,K);
 return d===null?s:mn(d,s);
};
const yGrid=grid(rh,500000n,[highest]), bGrid=grid(rh,a);
let u=0n,v=0n,w=0n,uo=0n,vo=0n,wo=0n, n=0, wmark=0, unitUp=0,evenSw=0;
for(const [b,B] of bGrid){
 const d=mn((E+b)/2n,(32n*E-34n*B)/39n,(57n*E-96n*B)/64n)-100n;
 if(d<=D0||d<=B+2n*highest)throw Error("strict cap");
 const cu=Cden-C(B);
 const q=U(d-B,0n,0n,b,B,K1),q0=U(D0-B,0n,0n,b,B,K0);
 u+=ce(q*cu*(B-b),Cden*b);uo+=ce(q0*cu*(B-b),Cden*b);
 if(q<q0)unitUp++;
 for(const [x,X] of yGrid){
  if(X<=b)continue;
  const D=X<=highest?d:D0,z=D-B-X,z0=D0-B-X;
  const area=(B-b)*(X-x), cu=mx(0n,C(x)-C(X+B)),cl=mx(0n,C(X)-C(x+b));
  if(x>=B&&z>2n*B&&cl>0n){
   const [wl,wu,rl,ru]=wd(x,B,X,b);
   const v1=L1(z,B),v0=L1(z0,B);
   const common=pL*cl*area*(wl+rl)*E, den=2n*T*T*Cden*B*B*B;
   v+=common*v1/den;vo+=common*v0/den;
   if(v1>v0)wmark++;
  }
  if(X>2n*b&&cu>0n){
   const ll=mx(x,2n*B);
   const ln=ll===x?x:2n,ld=ll===x?B:1n;
   const [wl,wu,rl,ru]=wd(ln,ld,X,b);
   const a1=U(z,x,X,b,B,K1),a0=U(z0,x,X,b,B,K0);
   const p=cu*area*mx(0n,wu-rl), den=2n*T*Cden*b*b;
   w+=ce(p*a1,den);wo+=ce(p*a0,den);n++;
   if(a1===sw(x,X,b,B,K1))evenSw++;
  }
 }
}
const High8=270039244711782181032n,High10=13257415709688235004n,HighRest=10425663794504593n+5441560789429380n+99531910401n+13550n+336n;
const H=ce(K1*(High8+High10)+K0*HighRest,T);
const fact=r=>{let a=1n;for(let j=1n;j<=r;j++)a*=j;return a;};
let Zhi=0n;
for(let r=12n;r<=20n;r++){
 const d=E-r*rh;
 const up=ce(T*E*(2n**(r-2n))*d**(r-1n),fact(r)*fact(r-1n)*(rh**(r-1n))*(E-(r-1n)*rh));
 Zhi+=up;
}
const exc=ce((K0-K1)*Zhi,T);
console.log([u,v,w,H,Zhi,exc,v-u-w-H-exc,uo,vo,wo,vo-uo-wo-H].map(String));
console.log([n,wmark,unitUp,evenSw]);
