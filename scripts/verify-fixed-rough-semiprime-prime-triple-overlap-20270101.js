// GPT and ZL. Directed integer certificate for semiprime / (semiprime or exact triple) overlap.
// Run with Node.js. Every endpoint below is scaled by Q; arithmetic uses BigInt.
const Q=10n**24n;
const ceil=(x,y)=>(x+y-1n)/y;
const ir=(n,d=1n)=>[n*Q/d,ceil(n*Q,d)];
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const mul=(a,b)=>[a[0]*b[0]/Q,ceil(a[1]*b[1],Q)];
const div=(a,b)=>[a[0]*Q/b[1],ceil(a[1]*Q,b[0])];
const scl=(a,n,d=1n)=>[a[0]*n/d,ceil(a[1]*n,d)];
const dec=(a,b)=>[a[0]-b[1],a[1]-b[0]];
const show=(label,a)=>console.log(label,a.map(String).join(" "));
function lg(n,d=1n){
  if(n<d)throw Error("Negative logarithm");
  if(n===d)return [0n,0n];
  const z=ir(n-d,n+d),z2=mul(z,z),K=120;
  let t=z,H=[0n,0n];
  for(let i=0;i<K;i++){ H=add(H,scl(t,2n,BigInt(2*i+1))); t=mul(t,z2); }
  const tail=ceil(2n*t[1]*Q,BigInt(2*K+1)*(Q-z2[1]));
  return [H[0],H[1]+tail];
}
let hn=[0n,0n],n=10000n;
for(let j=1n;j<=n;j++)hn=add(hn,ir(1n,j));
let gam=dec(dec(hn,scl(lg(10n),4n)),ir(1n,2n*n));
gam[1]+=ir(1n,12n*n*n)[1];
function expx(a){
  let t=ir(1n),s=t;
  for(let i=1n;i<=40n;i++){ t=scl(mul(t,a),1n,i); s=add(s,t); }
  return [s[0],s[1]+ceil(t[1]*a[1],41n*Q-a[1])];
}
const eg=expx(gam);
function F(A,B,J=8000n){
  let t=[0n,0n],den=B*J,w=ir(A-3n*B,den);
  for(let j=0n;j<J;j++){
    let l=3n*den+(A-3n*B)*j,r=l+A-3n*B;
    let x=div(lg(l-2n*den,den),ir(r-den,den)),y=div(lg(r-2n*den,den),ir(l-den,den));
    t=add(t,mul([x[0],y[1]],w));
  }
  return mul(scl(eg,2n*B,A),add(ir(1n),t));
}
function f(A,B,J=8000n){
  let t=[0n,0n],den=B*J,w=ir(A-4n*B,den);
  for(let j=0n;j<J;j++){
    let l=3n*den+(A-4n*B)*j,r=l+A-4n*B;
    let x=mul(div(lg(l-2n*den,den),ir(r-den,den)),lg((A-B)*J,r));
    let y=mul(div(lg(r-2n*den,den),ir(l-den,den)),lg((A-B)*J,l));
    t=add(t,mul([x[0],y[1]],w));
  }
  return mul(scl(eg,2n*B,A),add(lg(A-B,B),t));
}
const F1=F(514n,106n),f1=f(499n,106n),Fsrc=F(499n,106n);
const phi=mul(scl(eg,106n,1000n),lg(49999n*(1000n-106n), (100000n-49999n)*106n));

const cap=mul(F1,F1),z=scl(div(ir(1n),eg),1000n,106n);
const Iw=scl(lg(89400n,50001n),2n);
const naiveWeighted=mul(mul(Fsrc,Iw),z);

const J3=12000n, den3=1000n*J3, step=682n;
let I3lo=0n,I3hi=0n;
for(let j=0n;j<J3;j++){
 const l=106n*J3+step*j,r=l+step;
 // decreasing integrand log((.894-x)/.106)/(2x)
 const low=lg(894n*J3-r,106n*J3)[0];
 const high=lg(894n*J3-l,106n*J3)[1];
 I3lo+=low*step/(2n*r);
 I3hi+=ceil(high*step,2n*l);
}
const tri=mul(scl(eg,106n,1000n),[I3lo,I3hi]);
const phi2=add(phi,phi),margin3=dec(mul(f1,add(phi2,tri)),cap);
const credit3=mul(margin3,mul(z,z)),weighted3=scl(credit3,212n,1000n);
show("I3", [I3lo,I3hi]);show("phi triple",tri);show("new margin",margin3);show("new unweighted overlap",credit3);show("new weighted overlap",weighted3);
console.log("new crude debit cap",String(naiveWeighted[1]-weighted3[0]));

if(margin3[0]!==92576461510662517024947n ||
   credit3[0]!==2597321378543586404543117n ||
   weighted3[0]!==550632132251240317763140n ||
   naiveWeighted[1]-weighted3[0]!==5628631205215894340157399n)
 throw Error("Directed rank-restriction receipt changed");
if(ir(459n,359n)[0]<=lg(359n,100n)[1] || eg[1]>=ir(1782n,1000n)[0])
 throw Error("Ideal-carrier obstruction check failed");
console.log("Certified ideal A marginal maximum < 0.497");

const coef3=mul(f1,scl(eg,106n,1000n));
let layerLo=0n;
for(let t=107n;t<=160n;t++){
 const lost=mul(coef3,lg(t*(1000n-106n),106n*(1000n-t)));
 const mr=dec(margin3,lost);
 if(mr[0]>0)layerLo+=mr[0]/1000n;
}
const extraWLo=mul(scl([layerLo,layerLo],2n),mul(z,z))[0];
const wholeWLo=weighted3[0]+extraWLo;
console.log("layer integral lower",String(layerLo));
console.log("extra weighted overlap lower",String(extraWLo));
console.log("whole weighted overlap lower",String(wholeWLo));
console.log("layer-cake crude debit upper",String(naiveWeighted[1]-wholeWLo));
if(layerLo!==2407535347731677075502n ||
 extraWLo!==135091424455505784326984n ||
 wholeWLo!==685723556706746102090124n)
 throw Error("Directed layer-cake receipt changed");
