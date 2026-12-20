# Coupled genuine rank-two exclusion and rank-three score deficit on the same native .110 layers

**GPT and ZL.** Same fixed even N, original positive native H_b=H_2+H_3, b=.110, prime P, radial W and normalizer M. Keep the entire original pointwise layer pressure and the old marked coupons from notes/fixed-even-equal-110-rank-aware-score-layers.md at 49fecdf, with the same major payment and the two numerical layer cap replacements in [the published layer transport](https://github.com/MakiseKurisu816/goldbach-research/blob/5452cdccd6ea9efaaafb973ce5d7971a7411f95c/papers/gpt-zl-binary-flat-native-110-four-leaf-layer-transport/README.md) (resulting cap 1.873308166984950024987358). This adds a genuinely coupled rank-two/three deficit: no carrier constant is re-optimized, and no actual existing marked mass is counted twice. It is a small fixed-target improvement, not a .29 bound.

## Pointwise layer lower and actual prime rank-three near-maximum comparison

Let E_score be the actual layer majorant whose numerical cap is being used, not its upper bound. Its base layer is f(.110) on all native composite rows. For a row with actual least angle u in [.110,.130] and genuine rank >=3, E_score>=max(f(.110),h(u)), where f and h are the old f(u)=30u^2−100u^3+120u^4−48u^5 and h(u)=15u^2(1-u)^2(2−3u). To see this, let v of a score layer be below h(u). Its corresponding left mesh input f(l/E) satisfies f(l/E)<=v<h(u) and the actual default layer includes the row (f(u)>=h(u), and the old 20/27 rank-three cap is above h(u)). If that layer used any selected rank replacement with cutoff a/E, the checked h(a/E)<=f(l/E) gives a/E<u by monotonicity. It does not delete the row. No rank-two-only replacement is active on levels below h(u) in this range. Integrating untouched levels proves the assertion. This argument is pointwise and applies to rank >=4 too, whose true native weight is zero.

In one least-angle macro (x,X] of width .0001, set delta=max(0,f(.110)−h(X)), using a directed lower if desired. On each rank-three row in this macro with positive score, denote its real larger two angles by y,z and w=z−y. The standard native polynomial is exactly
H_3=15u((1-u)^2−w^2)(2u−3u^2−w^2).
Consequently h(u)−H_3=15u w^2(1−2u^2−w^2) >= 15x(1−X)^2 w^2, because w^2<2u−3u^2. The E_score lower implies E_score−H_3>=delta+15x(1−X)^2w^2. All zero-score or rank >=4 rows instead have deficit >=h(.110)>.240, certainly exceeding every threshold certified below. Thus the only nonrank2 rows with deficit below delta+tau are positive true rank-three and in the literal thin collar w<r=sqrt(tau/(15x(1−X)^2)). Its unweighted angular mass is at most
2 (X−x) r / ( x ((1−X)^2−r^2) ),
by the independent-prime-product angular measure du dy/(u y z), substituting y=(1-u−w)/2,z=(1-u+w)/2; the ordered actual support can only decrease this rectangular upper. The existing true rank-three multiplier K=3.433740261197699238010387 applies to fixed angular sets by fine true prime-product boxes, and gives U_3(tau). At tau=0 take U_3=0. The same K controls the true rank-two mass U_2=K log(X(1−x)/(x(1−X))). These are the actual physical comparison and same opposite prime, not products of two target marginals.

## Accounting: one nonrank2 deficit and the original mark coupon counted once

For each macro let L be the sum of old true least-angle attendance payments on its ten fine bins. The actual nonrank2 rows of this macro whose deficit exceeds the threshold delta+tau have weighted mass at least (L−U_2−U_3(tau))M+o(M), immediately by the combined true occupancy and true rank comparison above. Higher ranks are not miscounted as rank-three. This is not an upper or lower on a sum of detached signed quantities.

Let A=sum A_{xy} of the OLD unweighted directed attendance ticks for the actual existing disjoint first-two-mark boxes within this macro. The old certificate has coupon sum floor(c_{xy} A_{xy}), with c_{xy} the remaining directed envelope lower after charging all mutually intersecting old selected strips. All marked rows have native score zero as before. The old c_{xy}>.23 in these macros: a removed strip with a_l>=x requires f(l/E)>=h(x), and the subtraction is over disjoint score intervals only for l<X; hence c_{xy}>=h(x)−(f(X)−f(x)), which exceeds .23. Retain only the pointwise remainder of each mark coupon above the highest threshold used here, i.e. use (c_{xy}−rho) A_{xy} where rho=delta plus accumulated positive right-endpoint tau steps. In this replay rho<.1. The deficit decomposition is pointwise by integrating level sets of the true deficit to rho restricted to nonrank2, plus the retained remainder c_{xy}−rho only on old marked rows. Since those rows have actual deficit at least c_{xy}, this does not double-count them. Subtracting rho A from that integral gives the displayed incremental gains (it subtracts the known lower attendance receipts, NOT an upper on actual occupancy). Comparing to the old coupon floors conservatively gives the same integral gain; products here can be left exact before accounting, and every new product contributing to the gain is rounded downward.

Specifically use delta·(L−U_2−A) if that mass is positive. Then with step 1/10000, sum right-endpoint contributions step·(L−U_2−A−U_3(j/10000)) while positive (K and r upper rounded upwards), max 200 steps. The true cap U_3 is increasing, so this is a lower Darboux sum. Ancillary single-factor/moving-residue arithmetic and the old score major are unchanged. All fixed mesh errors remain o(M).

## Standalone directed replay

The code exactly recomputes the old unweighted two-mark attendance column A from the prior rank-aware note (the existing level/collar searches are unchanged). Loops use 1e-5 exponents unless otherwise stated. The rank-three sqrt upward cutoff uses denominator 1,000,000. Integer units Q=10^24.

~~~js

const Q=10n**24n,E=100000n,W0=1000000n,h=10n,ce=(a,b)=>(a+b-1n)/b,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const K=3433740261197699238010387n;
const F=x=>30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;
const H=x=>15n*x*x*(E-x)**2n*(2n*E-3n*x);
function ln(n,d){
  let s=0n,t=n-d,b=n+d;
  for(let i=1n;i<=29n;i+=2n)s+=ce(2n*Q*t**i,i*b**i);
  return s+ce(2n*Q*t**31n,31n*b**29n*(b*b-t*t));
}
function dcap(l,u){return min(min((E+l)/2n,(178125n-3n*u)/2n),144790n-4n*u)-10n;}
function marks(x){
 const X=x+h;let count=0n,ncell=0;
 for(let y=x;y<16000n;y+=h){
  const Y=y+h,e=Y+1n;
  let D=max(49990n,max(dcap(y,Y),dcap(x+y,X+Y)));
  for(let d=58450n;d>=55000n&&d>D;d-=20n){
    const mh=(57n*E-64n*d)/96n-7n,l=2n*d-E+22n-x,u=mh-X,w=d-X-Y;
    if(d-mh<=33336n||l<=0n||2n*l+4n>u||w<=2n*e+4n||d-mh<=2n*Y+4n||X+Y+e+l>=49980n)continue;
    if(e>u&&(w+4n>4n*u||2n*e+2n*l+4n>w||5n*e+6n>2n*w))continue;
    D=d;break;
  }
  const d=D-X-Y;if(d<=2n*e||d>=4n*e)continue; ncell++;
  let s=0n;for(let j=1n;j<=7n;j+=2n)s+=4n*Q*E*(d-2n*e)**j/(j*d**(j+1n));
  count+=s*h*h/(X*Y*(x===y?2n:1n));
 }
 return [count,ncell];
}
function least(x){
 let LL=0n;
 for(let i=x;i<x+h;i++){
  const y=i+1n,D=min((E+i)/2n,(57n*E-96n*y)/64n)-10n,d=D-y;let L=0n;
  if(d<=2n*y)continue;
  for(let j=1n;j<=17n;j+=2n)L+=Q*(d-2n*y)**j/(j*d**j);
  LL+=4n*E*L/(d*y);
 }
 return LL;
}
let Aall=0n,nc=0,save=0n,stat=[];
for(let x=11000n;x<13000n;x+=h){
 const X=x+h,[A,count]=marks(x);Aall+=A;nc+=count;
 const L=least(x),U2=ce(K*ln(X*(E-x),x*(E-X)),Q),s=L-U2-A;
 const delta=Q*max(0n,F(11000n)-H(X))/E**5n;
 let total=0n,rho=0n;
 if(s>0n){
  total=delta*s/Q;rho=delta;
  for(let j=1n;j<=200n;j++){
    const tau=j*Q/10000n,taup=Q/10000n;
    let lo=0n,hi=W0;
    while(hi-lo>1n){const w=(hi+lo)/2n;if(15n*x*(E-X)**2n*w*w*Q>=tau*E**3n*W0**2n)hi=w;else lo=w;}
    const den=(E-X)**2n*W0**2n-hi**2n*E**2n;if(den<=0n)throw Error('den');
    const U3=ce(K*2n*h*hi*E**2n*W0,x*den);
    if(U3>=s)break;
    total+=taup*(s-U3)/Q;
    rho+=taup;
  }
 }
 if(rho>Q/10n)throw Error('mark debit limit');
 save+=total;stat.push([String(x),[A,L,U2,delta,rho,total].map(String)]);
}
console.log({save:save.toString(),Aall:Aall.toString(),nc});
~~~

Outputs save=20899223627985092860 ticks, Aall=76692192600482452503656 ticks, nc=63820. The 200 least macros are disjoint. The old physical upper 3785872931705635683878547 becomes 3785852032482007698785687 ticks, and the old signed upper 1873308166984950024987358 becomes 1873287267761322039894498 ticks. Preserve the original O_W(e^{-B/2}M)+o_B(M). No .29 signed upper or proof of 1+1.

For a self-contained application using only the old already public notes, run the identical director with K=3438645733975550541155896n (the original rank-aware upper's K). It gives directed gain 20177610524630904356 ticks over 1876772261127455105013975, hence signed upper 1876752083516930474109619 ticks without any of the .128 four-leaf changes. This is an alternative replay, not an additive credit.