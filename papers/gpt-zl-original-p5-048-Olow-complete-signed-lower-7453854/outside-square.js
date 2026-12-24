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
function U1(z,b){if(z<=0n)return null;if(z<=3n*b)return ce(2n*b*T,z); const [wl,wu,rl,ru]=wd(z,b,z,b);return wu+ru;}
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

const sqrt=n=>{let x=1n<<BigInt((n.toString(2).length+1)>>1);for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y;}};
const sqU=n=>{let x=sqrt(n);return x*x===n?x:x+1n;};
let KJ=0n, KC=0n;
for(const [x,X] of grid(rh,a)){
 const F=E-x;
 const v=X**2n+2n*a*a+(F-2n*a)**2n;
 const sr=sqU(ce(v*T*T,3n*E*E));
 const sv=sqU(ce(v*T*T,E*E));
 const q4=mn(T,ce(16n*X*F**3n*mx(0n,90n*sr-15n*T*T/(2n*sv)),27n*E**4n));
 const q5=ce(T*2880n*X*F**4n,256n*E**5n);
 const q6=mn(ce(31n*T,27n),ce(T*19008n*X*F**5n,3125n*E**6n)+ce(T*640n*X*F**3n,25n*E**3n*(5n*x+3n*F)));
 const q=mx(ce(15n*T,64n),q4,q5,q6);
 const den=x*(D0-X);
 KJ+=ce(2n*(X-x)*E*q,den);
 KC+=ce(2n*(X-x)*E*T*(Cden-C(X)),den*Cden);
}

const jL=276703075179300570691704n,jU=285432220829638868992215n,
 cL=414097357846082766144817n,cU=414262627656971636144414n;
const sw=(x,X,b,B,K)=>{
 const [wl,wu]=wd(E-B-X,B,E-b-x,b);
 return ce(K*wu*E,T*b);
};
const U=(z,x,X,b,B,K,I)=>{
 const f=U1(z,B),r=sw(x,X,b,B,K);
 return f===null?r:mn(ce(I*f*E,T*b),r);
};
const IMin=1091692436758394166144817n,IMax=1092953852928680336144414n;
const i2U=816085507938490895453114n, K1=2478055489205743376567115n, K0=2934238717649185026687391n;
function dU(z,x,X,b,B){
 const each=U(z,x,X,b,B,KJ,jU)+U(z,x,X,b,B,K1,i2U);
 const f=U1(z,B);
 return f===null?each:mn(each,ce(IMax*f*E,T*b));
}

const v=(l,h)=>mn((E+l)/2n,(32n*E-34n*h)/39n,(57n*E-96n*h)/64n)-100n;
let optMax=0n;
function cap(b,B,x,X,r){
 if(r===0n)return v(b,B);
 const k=X-(r-1n)*b;
 if(k>highest)return D0;
 const square=mx(X+k,X+2n*B);
 let d=D0;
 const p=v(b,B),q=v(x,X),s=v(x+b,X+B);
 if(p>square&&p>B+X+k)d=mx(d,p);
 if(q>square)d=mx(d,q);
 if(s>square)d=mx(d,s);
 optMax=mx(optMax,d);
 return d;
}
let du=0n,dv=0n,dw=0n,ju=0n,jv=0n,jw=0n,cu=0n,cv=0n,cw=0n,
u2=0n,v2=0n,w2=0n,nj=0,nc=0,nm=0,pIm=0,eIm=0,rIm=0;
const G=grid(rh,500000n,[highest]), Bgrid=grid(rh,a);
for(const [b,B] of Bgrid){
 const D=cap(b,B,0n,0n,0n);
 if(D<=D0||2n*B>=D)throw Error("strict atom cap");
 const den=Cden*b, w=(Cden-C(B))*(B-b);
 du+=ce(dU(D-B,0n,0n,b,B)*w,den);
 ju+=ce(U(D-B,0n,0n,b,B,KJ,jU)*w,den);
 u2+=ce(U(D-B,0n,0n,b,B,K1,i2U)*w,den);
 cu+=cL*L1(D-B,B)*(Cden-C(b))*(B-b)*E/(T*Cden*B*B);
 for(const [x,X] of G){
  if(X<=b)continue;
  const area=(B-b)*(X-x),a1=area*mx(0n,C(x)-C(X+B)), a0=area*mx(0n,C(X)-C(x+b));
  const denU=2n*T*Cden*b*b,denL=2n*T*T*Cden*B*B*B;
  const zP=cap(b,B,x,X,1n)-B-X,zE=cap(b,B,x,X,2n)-B-X,zO=cap(b,B,x,X,3n)-B-X;
  const zref=(X<=highest?D:D0)-B-X;
  if(zP>zref)pIm++;if(zE>zref&&X>2n*b)eIm++;if(zO>zref&&X>3n*b)rIm++;
  for(const r of [1n,3n]){
   if(X<=r*b||a1<=0n)continue;
   const z=r===1n?zP:zO,v1=L1(z,B);
   let upper,lower;
   if(r===1n){upper=mn(2n*T,ce(2n*T*B,x));lower=2n*T*b/X;}
   else{
    const L=x>=3n*B?x:3n,M=x>=3n*B?B:1n;
    const [wl,wu,rl,ru]=wd(L,M,X,b);
    upper=mx(0n,wu+ru-2n*T*b/X);
    lower=mx(0n,wl+rl-ce(2n*T*M,L));
   }
   if(x>=r*B&&v1>0n&&a0>0n){
    const d=v1*a0*lower*E;
    jv+=jL*d/denL;
    dv+=IMin*d/denL;
    v2+=806425485739644167152199n*d/denL;nj++;
   }
   cv+=ce(U(z,x,X,b,B,KC,cU)*a1*upper,denU);nc++;
  }
  if(X>2n*b&&a1>0n){
   const L=x>=2n*B?x:2n,M=x>=2n*B?B:1n;
   const [wl,wu,rl,ru]=wd(L,M,X,b);
   const m=a1*mx(0n,wu-rl);
   jw+=ce(U(zE,x,X,b,B,KJ,jU)*m,denU);
   dw+=ce(dU(zE,x,X,b,B)*m,denU);
   w2+=ce(U(zE,x,X,b,B,K1,i2U)*m,denU);
   const v1=L1(zE,B);
   if(x>=2n*B&&a0>0n&&v1>0n){
    cw+=cL*v1*a0*mx(0n,wl-ru)*E/denL;nm++;
   }
  }
 }
}
const I_pos=270039244711782181032n+13257415709688235004n+10425663794504593n+5441560789429380n+99531910401n+13550n+336n;
const I_neg=1298487844916297018923n+3300837401363913279n+46670450421302674n+5441560789429380n+99531910401n+13550n+336n;
const jH=ce(KJ*I_pos,T),cH=ce(KC*I_neg,T);
const H2=702071402947846469324n, switching=1362523643803486834762n;
const JL=jv-ju-jw-jH, CU=cv-cu-cw+cH, DL=dv-du-dw-jH-H2-switching;
const D2L=v2-u2-w2-H2-switching;
console.log([KJ,KC,ju,jv,jw,jH,JL,cu,cv,cw,cH,CU,JL-CU].map(String));
console.log([du,dv,dw,jH+H2,switching,DL,DL-CU,u2,v2,w2,D2L].map(String));
console.log([nj,nc,nm,pIm,eIm,rIm,String(optMax)]);
