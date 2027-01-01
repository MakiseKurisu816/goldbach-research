// Round 25: exact directed certificates for marked far-source giant intersections.
// Run: node scripts/verify_marked_far_giant_frechet_20270101.js
// All numerical bounds use integer floors/ceilings only.
const C=10n**15n, D=10000n;
const ceil=(a,b)=>(a+b-1n)/b;
const assert=(p,m)=>{if(!p)throw Error(m)};

// Buchstab omega: bounds on each [j/10000,(j+1)/10000].
const JMAX=125001;
const wl=Array(JMAX+3).fill(0n),wu=Array(JMAX+3).fill(0n),
      WPL=Array(JMAX+3).fill(0n),WPU=Array(JMAX+3).fill(0n);
for(let j=10000;j<=JMAX;j++){
  const J=BigInt(j);
  if(j<20000){wl[j]=D*C/(J+1n);wu[j]=ceil(D*C,J);}
  else{
    wl[j]=(D*C+WPL[j-10000])/(J+1n);
    wu[j]=ceil(D*C+WPU[j-9999],J);
  }
  WPL[j+1]=WPL[j]+wl[j];WPU[j+1]=WPU[j]+wu[j];
}

// Normalized linear sieve functions Fbar=e^{-gamma}F, fbar=e^{-gamma}f.
// Bounds on cells [1+i/10000,1+(i+1)/10000].
const Fl=[],Fu=[],fl=[],fu=[],PLF=[0n],PUF=[0n],PLf=[0n],PUf=[0n];
for(let i=0;i<=53000;i++){
  const d=D+BigInt(i);
  Fl[i]=(2n*C*D+(i>=20000?PLf[i-10000]-PLf[10000]:0n))/(d+1n);
  Fu[i]=ceil(2n*C*D+(i>=20000?PUf[i-9999]-PUf[10000]:0n),d);
  fl[i]=i<10000?0n:PLF[i-10000]/(d+1n);
  fu[i]=i<10000?0n:ceil(PUF[i-9999],d);
  PLF.push(PLF.at(-1)+Fl[i]);PUF.push(PUF.at(-1)+Fu[i]);
  PLf.push(PLf.at(-1)+fl[i]);PUf.push(PUf.at(-1)+fu[i]);
}
const idx=(v)=>Math.floor(25*v/2); // v/10000 divided by Y=800/10000, times 10000
function omBounds(lo,hi){
  let mn=C,mx=0n;
  for(let j=idx(lo);j<=idx(hi);j++){
    if(wl[j]<mn)mn=wl[j];
    if(wu[j]>mx)mx=wu[j];
  }
  return [mn,mx];
}
function bounds(lo,hi,E,Alo,Ahi,Blo){
  // alpha in [lo,hi]/10000; lower-sieve level E/10000.
  const [wmin,wmax]=omBounds(lo,hi);
  let Bcomp=0n;
  for(let i=Blo;i<lo-800;i++){
    const [mn]=omBounds(lo-i-1,hi-i);
    Bcomp+=C*mn/(wmax*BigInt(i+1));
  }
  const atom=C*C*800n/(BigInt(hi)*wmax);
  const f=fl[idx(E)-10000],ratio=C*f/wmax;
  let A=0n;
  for(let i=Alo;i<Ahi;i++)A+=ratio/BigInt(i+1);
  return {wmin,wmax,Bcomp,atom,f,ratio,A,joint:A+Bcomp+atom-C};
}
const a=bounds(9190,9200,4170,5480,7490,5000);
console.log("single-band",Object.fromEntries(Object.entries(a).map(([k,v])=>[k,String(v)])));
assert(a.wmax===561487557710807n && a.Bcomp===537491691926312n &&
       a.atom===154868118705343n && a.f===560875136132895n &&
       a.ratio===998909287357303n && a.A===312098431256725n &&
       a.joint===4458241888380n,"single-band certificate");

function integrate(Alo,Ahi,Blo){
  let num=0n,den=0n,last=null,positive=[];
  for(let q=801;q<900;q++){
    const z=bounds(9999-q,10000-q,4990-q-1,Alo,Ahi,Blo);
    if(z.joint>0n){
      positive.push(q);last=q;
      // Integral of marked q harmonic on this cell is between 1/(q+1) and 1/q.
      // Multiply lower joint ratio by lower marked total, and upper bound denominator.
      num+=z.joint*z.wmin/(C*BigInt(q+1));
      den+=ceil(z.wmax,BigInt(q));
    }
  }
  return {num,den,last,count:positive.length,first:positive[0]};
}
const full=integrate(5480,7490,5000);
const strict=integrate(5500,7499,5010);
const higher=integrate(5480,7499,5030);
for(const [name,z] of [["full",full],["strict",strict],["higher",higher]]){
  console.log(name,Object.fromEntries(Object.entries(z).map(([k,v])=>[k,String(v)])));
}
assert(full.first===801 && full.last===864 && full.count===64 &&
       full.num===141449350270n && full.den===43186682662108n,"full integrated certificate");
assert(full.num*10000n>32n*full.den,"joint fraction > .0032");
assert(strict.first===801 && strict.last===820 && strict.count===20 &&
       strict.num===14235398468n && strict.den===13856038998192n,"strict certificate");
assert(strict.num*1000n>strict.den,"strict joint fraction > .0010");
assert(higher.first===801 && higher.last===817 && higher.count===17 &&
       higher.num===9832472182n && higher.den===11799305973386n,"higher certificate");
assert(higher.num*10000n>8n*higher.den,"higher joint fraction > .0008");
console.log("All certificates verified.");
