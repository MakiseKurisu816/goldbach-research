
"use strict";
// Actual .048-rough finite-rank Fourier director. No floating-point arithmetic in bounds.
const E=1000n,b=48n,Q=10n**8n,S=10n**14n,D=10n**24n,P=10n**24n;
const Tden=8n,Tmax=60n,maxj=Number(E-8n*b),B=512n,base=1n<<B,mask=(1n<<(B*BigInt(maxj+1)))-1n;
const min=(...x)=>x.reduce((a,b)=>a<b?a:b),max=(...x)=>x.reduce((a,b)=>a>b?a:b);
const fl=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b), ce=(a,b)=>-fl(-a,b);
const abs=x=>x<0n?-x:x;
function fact(n){let a=1n;for(let k=2n;k<=n;k++)a*=k;return a;}
function ch(n,k){return fact(n)/(fact(k)*fact(n-k));}
function atanInv(d){
 const R=10n**40n;let l=0n,u=0n;
 for(let k=0n;k<40n;k++){let den=(2n*k+1n)*d**(2n*k+1n);
  if(k%2n){l-=ce(R,den);u-=fl(R,den);}
  else{l+=fl(R,den);u+=ce(R,den);}
 }
 u+=ce(R,81n*d**81n);return [l,u];
}
const aw=atanInv(5n),av=atanInv(239n),ps=10n**16n;
const piL=fl(16n*aw[0]-4n*av[1],ps),piU=ce(16n*aw[1]-4n*av[0],ps);
if(piL!==3141592653589793238462643n||piU!==3141592653589793238462644n)throw Error("pi");
function sinI(n,d){
 const k=fl(2n*n*P+piL*d,2n*piL*d);
 const wn=n*P-k*piL*d,wd=d*P;
 const v=fl(abs(wn)*S,wd),sgn=((wn<0n?-1n:1n)*(k%2n?-1n:1n));
 let tl=v,tu=v,l=v,u=v,u10;
 for(let j=1n;j<=11n;j++){
  const den=S*S*(2n*j)*(2n*j+1n);
  tl=fl(tl*v*v,den);tu=ce(tu*v*v,den);
  if(j%2n){l-=tu;u-=tl;}else{l+=tl;u+=tu;}
  if(j===10n)u10=u;
 }
 const pad=2n; // floor v and k times pi uncertainty, measured at S
 if(ce(k*S,P)>1n)throw Error("pi shift");
 return sgn>0n?[l-pad,u10+pad]:[-u10-pad,-l+pad];
}
function sincBoxes(i,j){
 const v=i*(b+j),w=(i+1n)*(b+j+1n),den=Tden*E;
 if(v===0n)return [Q,0n];
 const [l,u]=sinI(v+w,2n*den),rad=ce(S*(w-v),2n*den);
 const p=min(Q,ce(Q*max(0n,u+rad)*den,S*v));
 const m=min(Q,ce(Q*max(0n,-l+rad)*den,S*v));return [p,m];
}
// Packed nonnegative coefficient products. All digits remain below the base.
if((2n*Q*E/b+10n)**12n*BigInt(maxj+1)**11n >= base)throw Error("packing");
const digs=Number(B/4n);
function pack(a){return BigInt("0x"+a.slice().reverse().map(x=>x.toString(16).padStart(digs,"0")).join(""));}
const conv=(a,b)=>a*b&mask;
function sqPair(p){return [(conv(p[0],p[0])+conv(p[1],p[1]))&mask,(2n*conv(p[0],p[1]))&mask];}
function mulPair(a,b){return [(conv(a[0],b[0])+conv(a[1],b[1]))&mask,(conv(a[0],b[1])+conv(a[1],b[0]))&mask];}
function get(p,j){return (p>>(B*BigInt(j)))&(base-1n);}
function makePowers(p){const p2=sqPair(p),p4=sqPair(p2),p8=sqPair(p4);return [p8,mulPair(p8,p2),mulPair(p8,p4)];}
const ranks=[8n,10n,12n],slices=new Map();
for(const r of ranks){
 const j0=E-r*b,arr=[];
 for(let u=1n;u<r;u++){
  let v=0n;for(let k=0n;k<=u;k++)v+=(k%2n?-1n:1n)*ch(r,k)*(u-k)**(r-1n);
  if(v<0n)throw Error("negative slice");
  arr.push([j0-u,v]);
 }
 slices.set(r,arr);
}
function angular(p,r){let v=0n;for(const [j,w] of slices.get(r))v+=get(p,j)*w;return v;}
function adenom(r){return Q**r * E**(r-1n)*fact(r-1n)*fact(r);}
const pos=ranks.map(()=>0n),neg=ranks.map(()=>0n);
for(let i=0n;i<Tmax*Tden;i++){
 let pp=[],mm=[];
 for(let j=0n;j<=BigInt(maxj);j++){const [p,m]=sincBoxes(i,j);pp.push(p);mm.push(m);}
 const pw=makePowers([pack(pp),pack(mm)]);
 for(let l=0;l<ranks.length;l++){
  const r=ranks[l],wi=15n*(i+1n)**(r-4n)+180n*(i+1n)**(r-6n)*Tden**2n;
  const den=piL*adenom(r)*Tden**(r-3n);
  const fac=D*P*2n**r*wi;
  // S=-R, Fourier sign (-1)^{r/2}; first array is positive product.
  const a=angular(pw[l][Number((r/2n)%2n)],r);
  const v=angular(pw[l][1-Number((r/2n)%2n)],r);
  neg[l]+=ce(fac*a,den);pos[l]+=ce(fac*v,den);
 }
}
const rg=[];for(let j=0n;j<=BigInt(maxj);j++)rg.push(ce(Q*E,b+j));
const cp=makePowers([pack(rg),0n]);
const I=ranks.map((r,l)=>ce(D*angular(cp[l][0],r),adenom(r)));
const tail=ranks.map((r,l)=>ce(2n**r*P*I[l]*(5n*Tmax**2n+36n),piL*Tmax**5n));
const Ip=[],Im=[],Br=[];
for(let l=0;l<ranks.length;l++){const r=ranks[l];Ip.push(pos[l]+tail[l]);Im.push(neg[l]+tail[l]);Br.push(ce(D*2n**(r-1n)*(10n*r*r+99n),2n*r**5n));}
for(let r=14n;r*b<E;r+=2n){
 const Bp=ce(D*2n**(r-1n)*(10n*r*r+99n),2n*r**5n);
 const C=ce(D*E*(E-r*b)**(r-1n),fact(r-1n)*fact(r)*b**(r-1n)*(E-(r-1n)*b));
 const A=ce(Bp*C,D);
 ranks.push(r);Br.push(Bp);Ip.push(A);Im.push(A);
}
// R4 <= 1 from central density and product variance refinement.
for(let l=500n;l<1000n;l++){
 const u=l+1n;
 if(25600n*l**3n-31194n*u**2n*1000n+3200n*l*1000n**2n+4500n*1000n**3n<=0n)
  throw Error("rank4 polynomial");
}
// K_b <= 11.76, all low positive scores <= 23/20, negative low <= 1.
const sum=a=>a.reduce((x,y)=>x+y,0n);
const hlow=ce(2n*1176n*(23n*sum(Im)+20n*sum(Ip)),100n*20n);
let hhigh=0n;for(let r=0;r<Ip.length;r++)for(let s=0;s<Im.length;s++)
 hhigh+=ce(2n*1176n*min(Br[r]*Im[s],Br[s]*Ip[r]),100n*D);
const got=[...pos,...neg,...I,...tail,...Ip,...Im,...Br,hlow,hhigh,hlow+hhigh].map(String).join(",");
const expected="252942919454849834141,12795227928873810070,7715030326230658,1281391519659364672032,2838649620549488345,43959816953028739,9045419320266516806202,61134223573494117668,89634819089792450,17096325256932346891,462187780814424934,2710633468273935,270039244711782181032,13257415709688235004,10425663794504593,5441560789429380,99531910401,13550,336,1298487844916297018923,3300837401363913279,46670450421302674,5441560789429380,99531910401,13550,336,1443359375000000000000000,2813440000000000000000000,6333333333333333333333334,15681085262093175462604868,41546875000000000000000000,115806736777930193568053651,335790080000000000000000000,41875700460275649434353,9959768895073159032120,51835469355348808466473";
if(got!==expected)throw Error(got);
console.log(JSON.stringify({pi:[String(piL),String(piU)],interior:[pos.map(String),neg.map(String)],count:I.map(String),tails:tail.map(String),ranks:ranks.map(String),positive:Ip.map(String),negative:Im.map(String),max:Br.map(String),hLow:String(hlow),hHigh:String(hhigh),total:String(hlow+hhigh)}));
