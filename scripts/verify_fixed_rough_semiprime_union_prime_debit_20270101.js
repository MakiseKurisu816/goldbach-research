// GPT and ZL. Source-directed sieve/Buchstab arithmetic reused from papers/gpt-zl-fixed-rough-semiprime-giant-frechet-rank-four-debit-20270101/certificate.js; appended genuine B-union-P tail-layer arithmetic.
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
const H=100000,maxi=Number(ceil(49999n*BigInt(H),10600n));
let wl=new Array(maxi+1),wh=new Array(maxi+1);
for(let i=H;i<=2*H;i++){ wl[i]=Q; wh[i]=Q; }
for(let i=2*H;i<maxi;i++){
  wl[i+1]=wl[i]+wl[i-H]/BigInt(i+1-H);
  wh[i+1]=wh[i]+ceil(wh[i+1-H],BigInt(i-H));
}
let psilo=0n,psihi=0n;
for(let i=H;i<maxi;i++){
  let bi=BigInt(i),bH=BigInt(H);
  if(i<maxi-1)psilo+=(53n*bH*wl[i])/((bi+1n)*(500n*bH-53n*bi));
  psihi+=ceil(53n*bH*wh[i+1],bi*(500n*bH-53n*(bi+1n)));
}
const psi=mul(eg,[psilo,psihi]),cap=mul(F1,F1),sum=mul(f1,add(phi,psi)),margin=dec(sum,cap);
const z=scl(div(ir(1n),eg),1000n,106n);
const credit=mul(margin,mul(z,z)),weighted=scl(credit,212n,1000n);
const Iw=scl(lg(89400n,50001n),2n);
const naiveWeighted=mul(mul(Fsrc,Iw),z);
const debitedUpper=naiveWeighted[1]-weighted[0];
show("Euler gamma",gam);
show("exp(gamma)",eg);
show("F(.514/.106)",F1);
show("f(.499/.106)",f1);
show("F(.499/.106)",Fsrc);
show("phi",phi);
show("psi",psi);
show("carrier upper coefficient",cap);
show("sum marginal lower coefficient",sum);
show("margin",margin);
show("Z",z);
show("Certified overlap lower coefficient / M",credit);
show("Certified E2-weighted overlap lower coefficient / M",weighted);
show("crude E2-weighted carrier upper / M",naiveWeighted);
console.log("strictly debited crude E2 x (-E4) upper / M",String(debitedUpper));
console.log("Buchstab upper grid end",maxi);
if(margin[0]!==893627865169024417147n || credit[0]!==25071586457195130998222n ||
   weighted[0]!==5315176328925367771623n || maxi!==471689) throw Error("Directed receipt changed");

// Enlarge receiver to B union P, with genuine prime-facing rough marginal f1/Z.
const primeFrac=div(ir(1n),z);
function phiTail(t){return mul(scl(eg,106n,1000n),lg(49999n*(1000n-t),50001n*t));}
function unionCredit(t){let coef=dec(mul(f1,add(add(phiTail(t),psi),primeFrac)),cap);return mul(coef,mul(z,z));}
const baseUnion=unionCredit(106n);
let layer=0n;
for(let j=107n;j<=240n;j++){let v=unionCredit(j)[0];if(v>0n)layer+=v;}
const weightUnion=baseUnion[0]*212n/1000n + layer*2n/1000n;
show("B union P unweighted overlap",baseUnion);
console.log("Layer sum",String(layer),"weighted overlap lower",String(weightUnion),"carrier debit upper",String(naiveWeighted[1]-weightUnion));

if(baseUnion[0]!==5301876544881711046363492n ||
   layer!==324173766122004808949939732n ||
   weightUnion!==1772345359758932359728939n ||
   naiveWeighted[1]-weightUnion!==4406917977708202298191600n)
   throw Error("Directed union-anchor receipt changed");
