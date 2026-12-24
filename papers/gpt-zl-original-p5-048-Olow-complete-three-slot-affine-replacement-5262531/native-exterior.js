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

const KJ=5180110185476413048601113n,KC=1175949708364813461557698n,KD=2478055489205743376567115n,KU=1176n*T/100n;
const Q=100000n;
const HJ=4000,HN=23*HJ,HB=BigInt(HJ),TS=10n**17n, TS2=TS*TS;
const AL=[new BigUint64Array(HN)],AU=[new BigUint64Array(HN)];
AL[0].fill(TS);AU[0].fill(TS);
for(let j=1;j<=20;j++){
 const L=new BigUint64Array(HN),U=new BigUint64Array(HN),l=AL[j-1],u=AU[j-1];
 for(let i=j*HJ+1;i<HN;i++){
  L[i]=L[i-1]+l[i-HJ-1]/BigInt(i);
  U[i]=U[i-1]+ce(u[i-HJ],BigInt(i-1));
 }
 if(U[HN-1]>32n*TS)throw Error("rank recurrence");
 AL[j]=L;AU[j]=U;
}
const G=grid(rh,500000n,[highest]);

const CUT=[rh,65000n,85000n,110000n,133000n,a];
const ffloor=(n,d)=>n>=0n?n/d:-ce(-n,d);
const fceil=(n,d)=>-ffloor(-n,d);
const ci=[];
const co=[1n,0n,-30n,100n,-120n,48n];
const bi=(n,k)=>{let c=1n;for(let i=1;i<=k;i++)c=c*BigInt(n-i+1)/BigInt(i);return c;};
for(let k=2;k<=5;k++)for(let j=1;j<=k;j++)ci.push([j,k-j,-co[k]*bi(k,j)]);
const frac=(n,d)=>[ffloor(n*T,d),fceil(n*T,d)];
function zlog(b,B){
 const m=B-b,n=B+b;
 let L=0n,H=0n;
 for(let k=1n;k<=7n;k+=2n){
  const [l,h]=frac(2n*m**k,k*n**k);L+=l;H+=h;
 }
 H+=ce(2n*T*m**9n,9n*n**7n*(n*n-m*m));
 return [L,H];
}
function bpowers(b,B){
 return [frac((B-b)*(B+b)*E*E,2n*b*b*B*B),frac((B-b)*E,b*B),zlog(b,B),
   frac(B-b,E),frac(B*B-b*b,2n*E*E),frac(B**3n-b**3n,3n*E**3n)];
}
const XX=G.map(([x,X])=>{
 const a=[],d=[];
 for(let e=1n;e<=6n;e++){a.push(X**e-x**e);d.push(e*E**e);}
 return [a,d];
});

function rankU(j,l,L,h,H){
 if(h<BigInt(j)*H)return 0n;
 const k=Number(ce(HB*h,H))-HJ;
 if(l<BigInt(j)*L)return ce(AU[j-1][k],BigInt(j));
 return ce(AU[j-1][k]*L,l);
}
const low=new Map(),upp=new Map(), highI=[0n,0n], infR=Array.from({length:21},()=>Array.from({length:5},()=>[0n,0n])),
infS=[0n,0n], unPos=[0n,0n],
counts=[0,0,0,0,0,0];
const ff=(M,r)=>{if(!M.has(r))M.set(r,[0n,0n]);return M.get(r);};
function add(σ,b,B,x,X,aL,aU,D,unit,j0,ju,jl,inte,ib){
 if(aU<=0n)return;
 const area=unit?B-b:(B-b)*(X-x),h=E-b-x,l=E-B-X,K=D-B-X;
 const ul=l*b+h*B, ud=2n*B*b;
 const [wmL,wmU]=wd(ul,ud,ul,ud);
 const radius=ce(T*(h*B-l*b),b*l*(l>=3n*B?20n:4n));
 const wL=mx(0n,wmL-radius),wU=wmU+radius;
 const bm=aU,bl=aL;
 // aL,aU are clipped scores at scale E^5 times genuine unsigned folded parity harmonic at scale T (divide 2 beta for nonunit).
 let markL,markU;
 if(unit){
  const q=30n*(B-b)*E**3n-50n*(B*B-b*b)*E**2n+40n*(B**3n-b**3n)*E-12n*(B**4n-b**4n);
  markL=T*q/E**4n;markU=ce(T*q,E**4n);
 }else{
  markL=inte[0]*jl/(2n*T);markU=ce(inte[1]*ju,2n*T);
 }
 // Actual mean on real source with target-terminal r<=11; for upper use full means.
 const sUpper=ce(markU*wU,T);
 const fUpper=U1(K,B),fLower=L1(K,B);
 let bad=0n;
 const highPossible=b*12n<E, inf=fUpper===null;
 if(highPossible||inf){
  const pMax=unit?0:Number(X/b), tMax=Number(h/b);
  const t=[];
  for(let k=1;k<=tMax;k++)t[k]=rankU(k,l,B,h,b);
  const maxJ=unit?1:j0===1?2:pMax+1, stepJ=unit?1:2;
  for(let j=j0;j<maxJ;j+=stepJ){
   const mark=unit?1n:rankU(j,x,B,X,b);
   if(mark===0n)continue;
   for(let k=1;k<=tMax;k++){
    const r=1+j+k;
    if(r>20|| t[k]===0n||!((highPossible&&r>=12)||(inf&&r<=11)))continue;
    const denom=unit?Cden*b*b*TS:Cden*b*b*b*TS2;
    
    const score=unit?Cden-C(B):mx(0n,C(x)-C(X+B));
    const h=ce(T*area*score*E*mark*t[k],denom);
    if(r>=12)bad+=h;
    else if(inf) infR[r][ib][σ]+=h;
   }
  }
 }
 highI[σ]+=bad;
 const sLower=mx(0n,markL*wL/T-bad);
 const dirL=markL*fLower/T;
 if(sLower>0n){
   const q=dirL*Q/sLower;ff(low,q)[σ]+=sLower;
 }else unPos[σ]+=dirL;
 if(inf)infS[σ]+=sUpper;
 else if(sUpper>0n){
   const dirU=ce(markU*fUpper,T);
   const q=ce(dirU*Q,sUpper);ff(upp,q)[σ]+=sUpper;
 }
 counts[unit?0:(j0===1?1:j0===2?2:3)]++;
 if(inf)counts[4]++;
 if(highPossible)counts[5]++;
}
for(const [b,B] of grid(rh,a,CUT)){
 const bs=bpowers(b,B); const ib=CUT.findIndex(z=>z>b)-1;
 const P=cap(b,B,0n,0n,0n);
 add(1,b,B,0n,0n,Cden-C(b),Cden-C(B),P,true,0,0n,0n,null,ib);
 for(let ix=0;ix<G.length;ix++){
   const [x,X]=G[ix];
   if(X<=b)continue;
   const cl=mx(0n,C(X)-C(x+b)),cu=mx(0n,C(x)-C(X+B));
   if(cu<=0n)continue;
   const [xx,xd]=XX[ix];
   let l=0n,h=0n;
   if(b+x>=E/2n){
     let yl=0n,yu=0n;
     for(let j=0;j<=5;j++){
       yl+=ffloor(T*co[j]*xx[j],xd[j]);yu+=fceil(T*co[j]*xx[j],xd[j]);
     }
     l=ffloor(bs[0][0]*mx(0n,yl),T);h=ce(bs[0][1]*mx(0n,yu),T);
   }else{
    for(const [j,k,c] of ci){
     const [ql,qh]=bs[j]; const n=c*xx[k];
     l+=ffloor(n*(c>=0n?ql:qh),xd[k]);
     h+=fceil(n*(c>=0n?qh:ql),xd[k]);
    }
    if(B+X>E/2n){
      const d=B+X-E/2n;
      l-=ce(bs[0][1]*20n*d**3n*(X-x),E**4n);
    }
   }
   const inte=[mx(0n,l),mx(0n,h)];
   for(const j of [1,2,3]){
    const k=BigInt(j);
    if(X<=k*b)continue;
    let l0=0n,u0=0n;
    if(j===1){
      l0=2n*T*b/X;u0=mn(2n*T,ce(2n*T*B,x));
    }else{
      const L=x>=k*B?x:k,M=x>=k*B?B:1n;
      const [wl,wu,rl,ru]=wd(L,M,L,M), [wl2,wu2,rl2,ru2]=wd(X,b,X,b);
      if(j===2){l0=mx(0n,wl-ru);u0=mx(0n,wu2-rl2);}
      else{l0=mx(0n,wl+rl-ce(2n*T*M,L));u0=mx(0n,wu2+ru2-2n*T*b/X);}
    }
    if(x<k*B)l0=0n;
    add(j===2?1:0,b,B,x,X,cl*l0,cu*u0,cap(b,B,x,X,k),false,j,u0,l0,inte,ib);
   }
 }
}

const ap=157330n,du=555700n,dl=562400n,Nlo=new Map(),Nup=new Map(),Ninf=[0n,0n],Nun=[0n,0n];
function nativeAdd(sig,x,X,j){
 let mlo=T,mhi=T,Dlo=dl,Dhi=du;
 if(j){
  const s=BigInt(j);
  let gl,gu;
  if(j===1){gl=T*ap/X;gu=ce(T*ap,x);}
  else{
   const [wL,wU,rL,rU]=wd(x,ap,X,ap);
   if(j===2){gl=mx(0n,wL-rU)/2n;gu=ce(mx(0n,wU-rL),2n);}
   else{gl=mx(0n,(wL+rL)/2n-ce(T*ap,x));gu=mx(0n,ce(wU+rU,2n)-T*ap/X);}
  }
  mlo=C(X)*(X-x)*gl/(Cden*ap);
  mhi=ce(C(x)*(X-x)*gu,Cden*ap);
  Dlo=D0;Dhi=D0;
  let z=D0;
  if(j===1){ const t=v(x,X);if(t>2n*X)z=mx(z,t);}
  if(j===2){
   const t=v(x/2n,X-ap);
   if(t>mx(2n*(X-ap),ce(3n*X,2n)))z=mx(z,t);
  }
  Dlo=z;Dhi=z;
 }
 const [wL,wU]=wd(E-X,ap,E-x,ap);
 const Slo=mlo*wL*E/(T*ap),Shi=ce(mhi*wU*E,T*ap);
 const u=U1(Dhi-X,ap),l=L1(Dlo-X,ap);
 const lp=mlo*l*E/(T*ap);
 if(Slo>0n)ff(Nlo,lp*Q/Slo)[sig]+=Slo;else Nun[sig]+=lp;
 if(u===null)Ninf[sig]+=Shi;
 else if(Shi>0n){const up0=ce(mhi*u*E,T*ap);ff(Nup,ce(up0*Q,Shi))[sig]+=Shi;}
}
nativeAdd(0,0n,0n,0);
for(let j=1;j<=3;j++)for(const [x,X] of grid(BigInt(j)*ap,E/2n))
 nativeAdd(j%2,x,X,j);

const ordered=(A,B)=>Array.from(new Set([...A.keys(),...B.keys()])).sort((a,b)=>a<b?-1:a>b?1:0);
let np=0n,nm=0n,tail=0n;
const Cu=[0n,0n],Xu=[0n,0n];
for(const q of ordered(Nup,upp)){
 const n=Nup.get(q)??[0n,0n],z=upp.get(q)??[0n,0n];
 for(let i=0;i<2;i++){np+=q*n[i]*z[i]+Cu[i]*z[i]+Xu[i]*n[i];Cu[i]+=q*n[i];Xu[i]+=q*z[i];}
}
np+=Cu[0]*infS[0]+Cu[1]*infS[1]+Xu[0]*Ninf[0]+Xu[1]*Ninf[1];
const posUp=ce(np,Q*T);
const Cl=[0n,0n],Xl=[0n,0n];
for(const q of ordered(Nlo,low)){
 const n=Nlo.get(q)??[0n,0n],z=low.get(q)??[0n,0n];
 for(let i=0;i<2;i++)nm+=q*(n[i]*z[1-i]+n[i]*Xl[1-i]+Cl[i]*z[1-i]);
 for(let i=0;i<2;i++){Cl[i]+=n[i];Xl[i]+=z[i];}
}
nm+=Q*(Nun[0]*Xl[1]+Nun[1]*Xl[0]+unPos[0]*Cl[1]+unPos[1]*Cl[0]);
const negLo=nm/(Q*T);
const KO=4238000000000000000000000n,KHP=3578000000000000000000000n,KJ0=4280000000000000000000000n;
const tau=E/2n-D0+2n*step;
const tailUp=ce(KO*1280n*tau**3n*(infS[0]+infS[1]),E**3n*T);
const highFix=ce(KO*(3n*highI[1]+4n*highI[0]),T);
const HP=270039244711782181032n+13257415709688235004n,
 Hneg=1298487844916297018923n+3300837401363913279n;
const cutoff=ce(KHP*Hneg+KJ0*HP,T);
const final=posUp-negLo+tailUp+highFix+cutoff;
const out=[posUp,negLo,tailUp,highFix,cutoff,final,...highI,...infS,...Ninf,Cl[0],Cl[1],Xl[0],Xl[1],optMax].map(String);
if(out.join(",")!=="12201043242986130199216341,9171295932390682929035376,21718825868922102,73011478408979269963,5870309611936484196053,3035690653404618602569083,2449824590319363849,2476172090127844423,10065542197316127025510,7573537249653727278540,2089215667968,1881589633549,3579427551303014596823098,915676520562825875439836,2721519567118740527504237,2048569768942252208688331,597462")throw Error("complete genuine Sa X receipt");
console.log(out.join(","));
console.log([counts,[low.size,upp.size,Nlo.size,Nup.size]]);

const hhP12=10425663794504593n+5441560789429380n+99531910401n+13550n+336n;
const hhN12=46670450421302674n+5441560789429380n+99531910401n+13550n+336n;
const highNew=ce((KJ+KD)*HP+988106128594584087374604n*Hneg+13524n*T/1000n*hhP12+1176n*T/100n*hhN12,T);
const full=-(final+highNew)*10000n-15681106536947752208567869090n-2n*3289185144636353086070468052n;
if(highNew!==3456665563838617100873n||full!==-52650950015905030577408365194n) throw Error("complete same-domain affine identity");
console.log([highNew,full].map(String).join(","));
