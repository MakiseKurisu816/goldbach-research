"use strict";
// Actual least-prime-folded X x D2 two-sided global director. Angles in E, scores in T.
const E=1000000n,T=10n**24n,J=16000n,NJ=Number(J),end=22*NJ;
const rh=48000n,a=157330n,D0=499640n,step=125n;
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

const Hlo=1683347090285887548016949n,Hhi=1683364000000000000000000n;
const Jlo=20387074208386100000000n,Jhi=21332926615026785112258n;
const KH=3578000000000000000000000n,KJ=4280000000000000000000000n,KH0=4238000000000000000000000n,KJ0=4875000000000000000000000n;
function v(l,u) {return mn((E+l)/2n,(32n*E-34n*u)/39n,(57n*E-96n*u)/64n)-100n;}
function caps(x,X,b,B,k){
 const full=mx(2n*X-(k-1n)*b,X+2n*B);
 const v0=v(b,B),vd=v(x,X),vp=v(b+x,B+X);
 let d=D0;
 if(v0>mx(full,2n*X-(k-1n)*b+B))d=mx(d,v0);
 if(vd>full)d=mx(d,vd);
 if(vp>full)d=mx(d,vp);
 return d;
}
const directUp=(z,b,B,I)=>{
 const U=U1(z,B);return U===null?null:ce(I*U*E,T*b);
};
const trUp=(x,X,b,B,K)=>{
 const [wl,wu]=wd(E-B-X,B,E-b-x,b);
 return ce(K*wu*E,T*b);
};
const up=(z,x,X,b,B,I,K)=>{
 const d=directUp(z,b,B,I),s=trUp(x,X,b,B,K);
 return d===null?s:mn(d,s);
};
const low=(z,B,I)=>I*L1(z,B)*E/(T*B);
const BG=grid(rh,a),XG=grid(rh,E/2n);
let HU=0n,HL=0n,JU=0n,JL=0n;
let HO1=0n,HO3=0n,HE2=0n,Hunit=0n,JO1=0n,JO3=0n,JE2=0n,Junit=0n;
let win1=0,win2=0,win3=0,n1=0,n2=0,n3=0,unitn=0;
for(const [b,B] of BG){
 const DU=mx(D0,v(b,B));
 if(DU> D0 && DU<=2n*B) throw Error('unit marked square');
 const Uu=Cden-C(B),Lu=Cden-C(b), w=B-b;
 Hunit+=low(DU-B,B,Hlo)*Lu*w/(Cden*B);
 Junit+=ce(up(DU-B,0n,0n,b,B,Jhi,KJ)*Uu*w,Cden*b);
 unitn++;
 for(const [x,X] of XG){
  if(X<=b)continue;
  const Uu=C(x)-C(X+B),Lu=mx(0n,C(X)-C(x+b));
  if(Uu===0n)continue;
  const w=(B-b)*(X-x),d0=T*Cden*b*b,dL=T*Cden*B*B;
  const d1=caps(x,X,b,B,1n),d2=caps(x,X,b,B,2n),d3=caps(x,X,b,B,3n);
  const s1=d1-B-X,s2=d2-B-X,s3=d3-B-X;

  const dpos1=ce(T*B,x),lpos1=T*b/X;
  HO1+=ce(up(s1,x,X,b,B,Hhi,KH)*Uu*w*dpos1,d0);
  if(x>=B) JO1+=low(s1,B,Jlo)*Lu*w*lpos1/dL;
  n1++; if(d1>D0)win1++;

  if(X>2n*b){
   const [lo,hi,rl,ru]=x>=2n*B?wd(x,B,X,b):wd(2n,1n,X,b);
   const denup=ce(mx(0n,hi-rl),2n),denlo=mx(0n,lo-ru)/2n;
   JE2+=ce(up(s2,x,X,b,B,Jhi,KJ)*Uu*w*denup,d0);
   if(x>=2n*B) HE2+=low(s2,B,Hlo)*Lu*w*denlo/dL;
   n2++;if(d2>D0)win2++;
  }

  if(X>3n*b){
   const [lo,hi,rl,ru]=x>=3n*B?wd(x,B,X,b):wd(3n,1n,X,b);
   const denup=mx(0n,ce(hi+ru,2n)-lpos1),denlo=mx(0n,(lo+rl)/2n-dpos1);
   HO3+=ce(up(s3,x,X,b,B,Hhi,KH)*Uu*w*denup,d0);
   if(x>=3n*B) JO3+=low(s3,B,Jlo)*Lu*w*denlo/dL;
   n3++;if(d3>D0)win3++;
  }
 }
}
HL=Hunit+HE2;HU=HO1+HO3;JL=JO1+JO3;JU=Junit+JE2;

const HighP=270039244711782181032n+13257415709688235004n,
 HighP12=10425663794504593n+5441560789429380n+99531910401n+13550n+336n,
 HighN=1298487844916297018923n+3300837401363913279n,
 HighN12=46670450421302674n+5441560789429380n+99531910401n+13550n+336n;
const tailH=ce(KH*HighN+KH0*HighN12,T),tailJ=ce(KJ*HighP+KJ0*HighP12,T);
const fact=r=>{let a=1n;for(let j=1n;j<=r;j++)a*=j;return a;};
let Zhi=0n;
for(let r=12n;r<=20n;r++){
 const z=E-r*rh;
 Zhi+=ce(T*E*(2n**(r-2n))*z**(r-1n),fact(r)*fact(r-1n)*(rh**(r-1n))*(E-(r-1n)*rh));
}
const dh=ce((KH0-KH)*Zhi,T),dj=ce((KJ0-KJ)*Zhi,T);
const Ho=HU-HL+tailH+dh,Jo=JL-JU-tailJ-dj,net=Jo-Ho;
const arr=[unitn,n1,n2,n3,win1,win2,win3,Hunit,HE2,HO1,HO3,Junit,JE2,JO1,JO3,tailH,tailJ,dh,dj,Ho,Jo,net].map(String);
if(arr.join(',')!=="875,2781625,2063250,1344875,1038873,503502,286651,2060416900886700638012005,838841691347087663359589,5540191503564478283707686,253354660158061621684309,29081923851072812394633,68719400200587698150035,40610939316256009940243,1008482129162263091024,4658020756457918192992,1212587059808958189652,1971281600988962586210,1777140231194595058780,2900916873846198484799603,-59171629897245790761833,-2960088503743444275561436") throw Error('actual native mixed folded receipt');
console.log(arr.join(','));
