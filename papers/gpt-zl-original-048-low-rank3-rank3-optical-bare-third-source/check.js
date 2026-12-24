"use strict";
const E=1000000n,T=10n**25n,J=20000n,jn=Number(J),rho=48000n,a=157330n,D0=499990n;
const cut1=250100n,cut2=499800n,step=3000n;
const fl=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ce=(a,b)=>-fl(-a,b);
const min=(...v)=>v.reduce((a,b)=>a<b?a:b),max=(...v)=>v.reduce((a,b)=>a>b?a:b);
// Exact outward upper Buchstab/Dickman grids, same recurrences as the public cubic director.
const Ru=[],Su=[0n],Bu=[],Ou=[];
const pad=ce(T,4n*J**3n);
for(let i=0;i<=15*jn;i++){const j=BigInt(i);
 Ru[i]=i<=jn?T:ce(Su[i]-Su[i-jn],j);
 Su[i+1]=Su[i]+Ru[i];
 Bu[i]=i<=2*jn?T:Bu[i-1]+ce(Bu[i-jn-1],2n*(j-J-1n))+ce(Bu[i-jn],2n*(j-J))+pad;
 if(i>=jn)Ou[i]=ce(J*Bu[i],j);
}
const opt=h=>ce(2n*E*T,h);
function wzsCost(h,x){
 const z=min(x,2n*h/5n);
 if(z<=0n)throw Error("positive actual sieve cutoff");
 if(h<=3n*z)return opt(h);
 const i=min(15n*J,fl(h*J,z)),k=Number(i);
 if(i<=3n*J)throw Error("right branch");
 return ce(E*(Ou[k]+ce(J*Ru[k-jn],i)),z);
}
function v(l,h){return min((E+l)/2n,(32n*E-34n*h)/39n,(57n*E-96n*h)/64n)-51n;}
function priceOld(x,X,y,Y){
 const s=X+Y;
 let p=opt(D0-s),level=D0;
 for(const [L,H,B] of [[x,X,X+2n*Y],[y,Y,Y+2n*X],[x+y,s,0n]]){
  const d=v(L,H);
  if(d>D0 && 2n*Y<d && Y+2n*X<d && B<d){const q=wzsCost(d-s,x);if(q<p){p=q;level=d;}}
 }
 return [p,level];
}
const grids=(lo,hi,cuts)=>{const A=[];for(let x=lo;x<hi;){let X=min(hi,x+step);for(let c of cuts)if(x<c&&c<X)X=c;A.push([x,X]);x=X;}return A;};

const inf=10n**43n,g6=6n*E,fac12=12n*E**3n;
const G=grids(rho,500000n,[a,166667n,250100n,333334n,375000n,490000n,499800n]), A=[[],[]], slots=[], smap=new Map();
function slot(lo,hi){
 if(lo<=0n||lo>hi||hi>=E/2n||lo<235000n)return null;
 const k=Number(lo)*1000000+Number(hi);
 if(!smap.has(k)){smap.set(k,slots.length);slots.push([lo,hi]);}
 return smap.get(k);
}
// Exact rectangular averages of the angular quadratic, and of its product by the dependent terminal.
const poly=[[0,0,-1n],[1,0,4n],[0,1,4n],[2,0,-4n],[0,2,-4n],[1,1,-4n]];
function avg(l,h){
 const s=[1n],d=[1n];
 for(let i=1;i<=3;i++){let q=0n;for(let j=0;j<=i;j++)q+=l**BigInt(j)*h**BigInt(i-j);s.push(q);d.push(BigInt(i+1)*E**BigInt(i));}
 return [s,d];
}
function thick(x,X,y,Y){
 const [a,b]=avg(x,X),[c,d]=avg(y,Y);
 const M=(i,j)=>a[i]*c[j]*(fac12/(b[i]*d[j]));
 let v=0n,z=0n;
 for(const [i,j,k] of poly){const u=M(i,j);v+=k*u;z+=k*(u-M(i+1,j)-M(i,j+1));}
 return [v,z];
}
function marks(x,X,y,Y,zL,zU,m,mZ,sg){
 const sL=x+y,sU=X+Y;
 const ord=sU<=490000n?opt(D0-sU):inf;
 let old=ord;
 for(const [L,H,B] of [[x,X,X+2n*Y],[y,Y,Y+2n*X],[sL,sU,0n]]){
  const D=v(L,H);
  if(D>D0&&D>sU+rho&&2n*Y<D&&Y+2n*X<D&&B<D)old=min(old,wzsCost(D-sU,x));
 }
 const ids=[slot(x,X),slot(y,Y),slot(zL,zU),slot(sL,sU)].filter(x=>x!==null);
 A[sg].push({x,X,y,Y,sU,m,mZ,ord,old,ids});
}
let eq0=0,eq1=0,in0=0,in1=0;
for(let i=0;i<G.length;i++){
 const [x,X]=G[i];if(x>=333334n)break;
 for(let j=i;j<G.length;j++){
  const [y,Y]=G[j],zU=E-x-y; if(y>zU)break;
  const zL=max(rho,E-X-Y,y), area=(X-x)*(Y-y),aDen=i===j?2n:1n;
  const xg=min(6n*X,6n*Y,2n*E,6n*(E-2n*y));
  const fLo=E*E-2n*(x*x+y*y+zU*zU);
  let iavg=null, gavg=null;const full=X+2n*Y<=E;
  if(xg>=6n*x){
   const yg=min(6n*Y,(g6-xg)/2n),zg=g6-xg-yg;
   if(yg>=6n*y&&yg>=xg){
    const f=g6*g6-2n*(xg*xg+yg*yg+zg*zg);
    if(f>0n){
     const ub=T*60n*area*f, den=36n*E**4n*aDen;
     let m=ce(ub,den),mZ=ce(ub*zU,den*E);
     if(full&&fLo>=0n){
      iavg=thick(x,X,y,Y);const n=T*60n*area,d=fac12*E*E*aDen;
      m=ce(n*iavg[0],d);mZ=ce(n*iavg[1],d);in0++;
     }
     marks(x,X,y,Y,zL,zU,m,mZ,0);if(i===j)eq0++;
    }
   }
  }
  if(x<166667n&&x+y<375000n&&fLo<0n){
   const K=-fLo, ub=T*60n*area*K,den=E**4n*aDen;
   let m=ce(ub,den),mZ=ce(ub*zU,den*E);
   const gUp=2n*(X*X+Y*Y+(E-X-Y)**2n)-E*E;
   if(full&&X+Y<E/2n&&gUp>=0n){
    gavg=iavg??thick(x,X,y,Y);const n=T*60n*area,d=fac12*E*E*aDen;
    m=ce(-n*gavg[0],d);mZ=ce(-n*gavg[1],d);in1++;
   }
   marks(x,X,y,Y,max(zL,625000n),zU,m,mZ,1);if(i===j)eq1++;
  }
 }
}
let highest=0n;
const pair=(a,b,x,y)=>x+y<=a||x+y<=b||(x<=a&&y<=b)||(x<=b&&y<=a);
for(const L of A.flat()){
 const short=new Array(slots.length),bare=new Array(slots.length);
 const cst=new Map();
 const rate=d=>{if(d<=D0||d-L.sU<rho)return L.old;if(d>600000n)throw Error("spectral cap exceeds fixed envelope");
  if(d>highest)highest=d;
  if(!cst.has(d))cst.set(d,min(L.old,opt(d-L.sU)));
  return cst.get(d);
 };
 for(let k=0;k<slots.length;k++){
  const [l,h]=slots[k],a1=l-600n;
  let d0=D0,d1=D0;
  for(const [t,x,y] of [[0n,L.X,L.Y],[L.X,L.Y,0n],[L.Y,L.X,0n],[L.sU,0n,0n]]){
   const b=min(E-2n*h-2n*t,fl(57n*E-32n*h-32n*a1-64n*t,160n),fl(32n*E-23n*h-16n*a1-39n*t,73n))-200n;
   if(b>=0n&&pair(a1,b,x,y)){d1=max(d1,a1+b+t);if(t===0n)d0=max(d0,a1+b);}
   if(t>0n){
    const c=min(fl(E-2n*h-t,2n),fl(57n*E-32n*h-32n*a1-160n*t,64n),fl(32n*E-23n*h-16n*a1-73n*t,39n))-200n;
    if(c>=0n&&pair(a1,c,x,y))d1=max(d1,a1+c+t);
   }
  }
  short[k]=rate(d0);bare[k]=rate(d1);
 }
 L.s=short;L.b=bare;
}
const div=T*T, up=n=>ce(n,div),dn=(C,r)=>C>=inf?10n**100n:r*C;
function best(L,R,k){let v=L.old;const a=L[k];for(const z of R.ids) {const b=a[z];if(b<v)v=b;}return v;}
let ord=0n,wzs=0n,two=0n,bare=0n,oldF=0n,n=0,wins=0,newBare=0,newW=0,swaps=0;
for(const L of A[0])for(const R of A[1]){
 if(L.x>=a&&R.x>=a)continue;
 const l=L.m*R.mZ,r=L.mZ*R.m;
 const s0=min(dn(R.ord,l),dn(L.ord,r));
 const w1=dn(R.old,l),w2=dn(L.old,r),w0=min(w1,w2);
 const t0=min(dn(best(R,L,"s"),l),dn(best(L,R,"s"),r));
 const t1=min(dn(best(R,L,"b"),l),dn(best(L,R,"b"),r));
 n++;if(w2<w1)swaps++;
 if(t0<w0)newW++;
 if(t1<t0)newBare++;
 if(t1<w0)wins++;
 ord+=up(s0);wzs+=up(w0);two+=up(t0);bare+=up(t1);oldF+=up(w1);
}
const out=[A[0].length,A[1].length,eq0,eq1,in0,in1,slots.length,n,swaps,newW,newBare,wins,highest,ord,oldF,wzs,two,bare,2n*bare,2n*(wzs-bare),2n*(two-bare)].map(String);
if(out.join(",")!=="5373,1855,57,41,5133,1760,1237,9911995,205989,7180951,4570572,8108575,596192,4814885643055128207997013,4437434563113728944211808,4436387773561395104439269,3846084738530532207295467,3667037739303738194030282,7334075478607476388060564,1538700068515313820817974,358093998453588026530370")throw Error("complete optical actual rank-three crossing");
console.log(JSON.stringify(out));
