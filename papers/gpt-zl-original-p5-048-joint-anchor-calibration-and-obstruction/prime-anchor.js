"use strict";
const E=1000000n,P=10n**28n,a=157330n,D=499640n,T=499300n,b=48000n;
const ce=(n,d)=>(n+d-1n)/d, lo=(n,d)=>n/d, mn=(x,y)=>x<y?x:y, mx=(x,y)=>x>y?x:y;
const logMemo=new Map();
function L(p,q){
 if(p===q)return [0n,0n];
 if(p<q)throw Error("L sgn");
 const key=[p,q].join("/"); if(logMemo.has(key))return logMemo.get(key);
 const z0=lo(P*(p-q),p+q),z1=ce(P*(p-q),p+q); if(z1*2n>=P)throw Error("log argument > 3");
 const z20=z0*z0/P,z21=ce(z1*z1,P);let t0=z0,t1=z1,l=0n,h=0n;
 for(let j=0n;j<56n;j++){const d=2n*j+1n;l+=t0/d;h+=ce(t1,d);t0=t0*z20/P;t1=ce(t1*z21,P);}
 h+=ce(t1*P,113n*(P-z21));const out=[2n*l,2n*h];logMemo.set(key,out);return out;
}
function C(t) {const y=E-2n*t,d=2n*E**5n,n=P*y**3n*(5n*E*E-3n*y*y);return [lo(n,d),ce(n,d)];}
function F2du(t){const n=30n*t*t*E**3n-100n*t**3n*E*E+120n*t**4n*E-48n*t**5n;return [lo(P*n,E**5n),ce(P*n,E**5n)];}
const dirs=[[0n,0n,D,0n],[275000n,315000n,520000n,274500n],[315000n,350000n,544000n,314500n],[350000n,380000n,565000n,349500n],[380000n,420000n,577500n,379500n],[420000n,450000n,547700n,419500n],[450000n,478000n,519700n,449500n]];
function bins(l,h,extra=[]){
 const out=[];for(let x=l;x<h;){let y=mn(x+100n,h); for(const e of extra)if(x<e&&e<y)y=e;out.push([x,y]);x=y;}return out;
}

const Dlo=562400n,Dhi=555700n;
function v(t){return mn(mn((E+t)/2n,(32n*E-34n*t)/39n),(57n*E)/64n-(3n*t)/2n);}
const fv=(l,h)=> (l>=h-2n*a?0n:L(h-l-a,a)[0]);
const f0=2n*E*L(Dlo-a,a)[0]/Dlo;
let d0=0n;for(const [x,y] of bins(3n*a,Dhi)){d0+=ce((y-x)*L(y-2n*a,a)[1],x-a);}
const F0=ce(2n*E*(P+d0),Dhi);
const Ftail=ce(2n*P*E**2n,a*a);
const Fb=(x,d)=>mn(ce(2n*P*E,d-x),Ftail);
let negUp=0n,negLo=0n,posUp=0n,thirdUp=0n,n1=0n,n2=0n;
for(const [x,y] of bins(a,T,[D-2n*a])){
 let h=mn(v(x),v(y))-60n;
 if(2n*y>=h||h<=D||h<=y)h=D;else n1++;
 negUp+=ce((y-x)*C(x)[1]*Fb(y,h),x*P);
 if(h-y>2n*a)negLo+=lo(2n*E*(y-x)*C(y)[0]*L(h-y-a,a)[0],P*y*(h-x));
}
for(const [x,y] of bins(a,T-a)){
 for(const [u,w] of bins(a,mn(y,T-x))){
  if(u>=y||x+u>=T)continue;
  // Integrate ordered x >= u and true x+u <= T with exact positive slice upper.
  const left= y-x,right=w-u;
  let vol2=2n*left*right;
  if(x===u&&y===w)vol2/=2n;
  const t=x+u,t1=mn(y+w,T);
  let newD=D;
  for(const [c,d,req] of [[x,y,mx(2n*y,y+2n*w)],[u,w,mx(mx(2n*y,y+2n*w),w+2n*y)]]){
   const h=mn(v(c),v(d))-60n;
   // Full outward actual product level and selected-complement square.
   if(h>req&&h>y+w&&h>newD&&h-y-w>2000n)newD=h;
  }
  if(newD>D)n2++;
  posUp+=ce(vol2*C(t)[1]*Fb(t1,newD),2n*x*u*P);
 }
}
for(const [x,y] of bins(3n*a,T)){
 thirdUp+=ce((y-x)*C(x)[1]*Fb(y,D)*(y-3n*a)**2n,12n*a**3n*P);
}
const tail=ce(2n*E**2n*(500000n-T)*C(T)[1],a**3n);
const SaL=f0-negUp-thirdUp-tail,SaU=F0-negLo+posUp+tail;
const Hb=21994462165367486205622221000n;
const SbL=18674988866319437723970052000n,SbU=21040749799663454127159649000n;
// Actual high rank angular signed envelope against genuine P ≤ U_b.
const si=283312527745586274296n,sj=1301840794428403588543n;
const highPos=ce(1176n*si*10n**4n,100n),highNeg=ce(1176n*sj*10n**4n,100n);
const lowPrime=SaL-SbU-highPos,upPrime=SaU-SbL+highNeg;
console.log(JSON.stringify({scale:P,f0,F0,negUp,negLo,posUp,thirdUp,tail,n1,n2,SaL,SaU,lowPrime,upPrime},(_k,v)=>typeof v==='bigint'?String(v):v));
