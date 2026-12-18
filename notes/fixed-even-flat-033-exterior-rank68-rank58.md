# Actual exterior-only adverse bounds for rank 6×8 and 5×8

**GPT and ZL.** Original fixed even (N), native flat detector and normalization (M). The two endpoint floors are both .033, and we use the fact that the [complete .033–.0425 square](fixed-even-flat-paired-033-to-0425-square.md) is already removed. Thus at least one endpoint has true least exponent >.0425. The total adverse contribution on both orientations is **<.065483949M** for 6×8 and **<.116929280M** for 5×8. Neither estimate is a signed net on the whole rank family, and neither is to be added to its older global upper.

The [published real one-source Motohashi transfer](fixed-even-flat-033-rank68-one-source-bv.md) gives the native conditional price on the rank-six arm. The following rank-five and angular improvements use the same actual source and physical fixed target. No equal-width wrong-sign number is used in place of a product-relative bound.

## Fixed-even Motohashi normalization with variable opposite floor

Use the exact proof in the [previous rank6×8 note](fixed-even-flat-033-rank68-one-source-bv.md) (primary Yoichi Motohashi, [Theorems 1–2 and property (C), pp. 273–274](https://www.jstage.jst.go.jp/article/pjab1945/52/6/52_6_273/_pdf)). The rank8 source is positive, actual (−R8/w)_+, approximated in finite true-angle product boxes. Each box comes from genuine independent prime factors with a fixed product count; after ordinary angles and radial freezing it is a fixed convolution. Preserve both central radial weights and add only an ordinary partial summation over the original W. For a unit modulus, the maximal partial and moving-residue discrepancy sums through square root divided by sufficiently large log powers are O_A(N log^−A N); weighted divisor powers in the combined modulus sum follow by Cauchy–Schwarz with the bounded literal product sequence and a divisor moment. Errors sum inside the one modulus array. True physical target-unit rows are retained before any positive upper relaxation.

For actual rank-five m=N−n take its UNIQUE ordered two least angles x≤y and their literal prime product D. Then x+4y≤1 and x+y≤.4. The remaining three genuine factors all exceed y, so impose the true lower cell endpoint y_l as a sieve floor on m/D. In a finite cell take e-support N^(.4999−x_h−y_h). Combined modulus D e ≤N^.4999, strictly below BV level. There is no separately spent D sum. Omit p|D and p|N in the sifted form only for this positive upper. D's literal primes exceed .033 and their missing Euler factors are 1+o(1); target prime exceptions below .033 give the usual 𝔖(N) directly from conditional root density 1/(p−1) when p∤N, including omission of 2 since N is even. Any sieve-prime factor p>.033 can in principle divide the literal source, but per combined modulus there are at most 16 such prime factors; per such source contact the main reciprocal source harmonic loses O_a(N/(p log N)) by freezing the actual prime p and an independent terminal source prime. This is power-small and total reciprocal modulus weight is only log-bounded. Small e primes are already coprime to every source literal exactly. Thus all reduced-residue corrections and all omitted p|N above .033 are negligible while the original two-arm singular factor remains.

With d=.4999−x_h−y_h>0 and z=y_l, the conditional linear upper is at most K(d,z)=min(2/min(d,3z), [ω(d/z)+ρ(d/z−1)/(d/z)]/z) when d/z≥2, and 2/d below that. Below d/z<1, use the genuine weakened cutoff d/2 at sieve parameter2; it remains valid because the physical free numbers are z-rough. On 1≤d/z≤3 use exact F(s)=2e^γ/s, and above 3 use monotonicity or the exact e^−γF(s)=ω(s)+ρ(s−1)/s, already proven in companion sieve notes. No extra orientation factor in this conditional price: the final factor two accounts solely for the different ordered ranks.

## Exact two-tag pointwise score and one-side receipt

Rank five has R5/w=2880 xy z_1 z_2 z_3≥0, z_1+z_2+z_3=1−x−y. Bound free product by ((1−x−y)/3)^3. Thus xy cancels the actual prime reciprocal density exactly, and there is no Markov or combinatorial normalization for the two UNIQUE least tags. The remaining conditional harmonic upper price in the zero mode is
  A5 ≤ (2880/27)∫_{a≤x≤y,,x+4y≤1}(1−x−y)^3 K(.4999−x−y,y) dx dy.
The precise calculation takes outward rectangles aligned with x+4y≤1, uses x_h+y_h in the level, y_l for the free sieve floor, and x_l+y_l in the score. The native boundary of equal widths has zero angular measure, and the physical squarefree rows have distinct tags. The directed replay has 1,744,733 cells and A5 upper 6847532067939704288770216 ticks at 10^24. The outward replay below recomputes the tag price at both actual floors.


## Stronger corrected angular source without any ratio misuse

The firm corrected I8 source can be improved without using wrong-sign relative multipliers at all. Write H=max x_i. For H≤.36, integrate the *full unsigned* Fourier majorant (5/8)F^(3/8)+(15/128)F^(5/8) divided by ∏x_i. The exact cube convolution in Section 3 now restricts every coordinate cube to upper endpoint ≤.36 (boundary aligned on the 1/2000 mesh), rather than allowing all cubes. Its exact component reciprocal-moment upper ticks are 42366675250918139703 and 446586224163682113. Multiply respectively by 320 and 3840; total 15272227181082344018880 ticks. No G=1 claim enters this step.

For .36≤H<.50, bound the exact active-width identity from the published flat high-even note: with ε=.5−H, k=7 other widths, Φ(t)=40(t_+)³−96(t_+)⁵, R8/w=Σ_{J⊂{1,…,7}}(-1)^|J| Φ(ε−Σ_{j∈J}x_j). On the entire range t≤.14 the function Φ is nondecreasing and convex (zero on t≤0). Treat the even and odd sums separately. On an H-cell [l,h], their upper is at ε_max=.5−l and the same extremal seven-vector: cap each width by h and lower the total to 1−h, then fill coordinates at h until the remaining mass over seven floors .033 is less than h−.033, fill one remaining coordinate, and leave all others at .033. Both sums are coordinatewise nonincreasing in the other seven widths, symmetric convex, and hence maximized by that concentrated vector; the usual pairwise averaging or direct majorization proves this. Subtract at least Φ(.5−h) in the even sum and at least 7Φ(.5−h−(1−l)/7) in the odd sum (convex Jensen for the seven singleton terms). The maximum of upper even minus lower odd and upper odd minus lower even is a valid absolute bound. At H≥.50 the exact hinge is zero. Thus this is a true absolute, not merely positive, angular upper across the entire schema below. To integrate, freeze the literal largest factor in the angular source harmonic, then drop its cap on the other seven only in the upper. The remaining unconditional 7-width reciprocal density is s_7((1−H)/b)/(1−H); multiply by dH/(7! H). Old right-numerator/left-denominator positive spline recurrence and .00001 angular panels certify total tail ticks 1014046539167481243594. Combine full absolute and signed exactly via (-R8)_+≤(U−R8)/2. Thus I8^- upper 9250970117794726353265 ticks, both 6×8 upper 83632295649834368268173 ticks (<.083632296M), both 5×8 upper 126692629082302664644898 ticks (<.126692630M), using the same respective real conditional rank6 or rank5 sieve certificates. The earlier invalid G=1 ratio and its receipts remain withdrawn.

The cube convolution is unchanged except in function reciprocalAngle(p) cap both initial array and each new summation range for k at 719−66; since upper endpoint (66+k+1)/2000≤720/2000, there are exactly 654 allowed k positions. Keep H=1472, and the same cube cross-section coefficients for t. A separate standalone tail replay follows:



## Exterior-only improvement after removing the WHOLE .033–.0425 square

The previous complete positive square removal leaves, for any remaining pair, both least angles >.033 and at least one >.0425. The older global adverse bounds are not added when this sharper price is used. Partition by the rank8 source's true least angle. If rank8 is high (> .0425), allow rank6 target floor .033. If it is not high, the literal rank6 target must have floor .0425. No rank independence is needed: these are two disjoint physical cases. For a source subset from actual floor .0425 use its complete angular absolute-negative upper I_hi. Write I_all for the actual complete .033 negative source harmonic bound and exactly choose upper rank6 target coefficients A_lo, A_hi, with A_hi<A_lo (these are fixed input constants, not estimates subtracted from each other). Then the actual two oriented debit in the unselected exterior is at most
 2 [ A_hi * I_all + (A_lo−A_hi)*I_hi ].
Indeed the corresponding underlying source integrals satisfy exactly I_actual,all=I_actual,hi+I_actual,band; use the fixed proof constants and upper each remaining positive integral. The original rank8 source distribution lemma still applies; for the high conditional rank6 sieve, modulus support is unchanged and root normalization uses its actual higher power floor. Medium e primes above the low source's .033 floor can divide rank8 n, but each such p≥N^.033 contact removes O(N/(p log N)) from the reduced-residue main, at most a bounded number per modulus and log-bounded total reciprocal sum; skip p∣D,N in the sieve. The factors of N above .033 change the singular series by o(1), small exceptions are precisely the original ones.

Rerun the previous source proof with a=.0425=17/400. In signedI8() use K=6800 and E=K*400/17, preserving exact grid alignment. In the .36 cutoff reciprocal cubature use aT=85 (base E=2000), mark cap coordinate k≤634 (635 allowed index values whose upper endpoint is at most .36). In hinge code replace A=3300 by 4250, and only use tail max width≥.36 as before. Verified receipts at scale 10^24: signed −I8_hi lower 1117896198641397664057, upper 1206821861261256820785; capped reciprocal p5 upper 17150389820495933714, p3 196593483197154593, hinge tail upper 158598325901706140181. Thus I_hi ≤3804231952599367693283. For rank6 angle receipt use b=4250 in rank6Angle() without changing shape or target cap c=.334 (still at least five true pairs); in sieveK() use b=425, with h=1659 unchanged. Marked harmonic upper 210365690498684548886274 at scale 10^24, real sieve scalar 13567837590591539027478118283571 at scale 10^30, A_hi=2854207523318797583903736 at scale 10^24. The resulting 6×8 both debit after the complete square is 65483948840392056192155 ticks (<.065483949M); exact formula with all accepted integers above. This does not apply on the whole native .033 rows before any square is removed.

For rank5 under the same exact exterior split, use the two-least variable-floor code in the literal two-least-tag replay below and change only the lower i-bound B=330 to B=425: it counts 1551966 outer boxes and yields A5_hi=5951275535163715390036217 ticks at scale 10^24. With A5_lo=6847532067939704288770216, the result both orientations is 116929279756549377433710 ticks (<.116929280M). This is not sufficient to remove all rank13 on the present reserve. It replaces earlier true (5,8) uppers on this exterior, never adds to them.

## Exact directed replays

Every fenced block is a standalone JavaScript program. The angular programs print, in order, signed lower/upper for −I8, the two capped reciprocal integrals, true rank-six tagged harmonic, sieve scalar, and combined conditional price. The hinge and rank-five tag programs then give the remaining inputs. Printed old comparison values in the rank-five programs are diagnostic only.

```js
const ce=(n,d)=>(n+d-1n)/d, P=10n**24n;
const factorial=[1n];for(let j=1;j<=8;j++)factorial[j]=factorial[j-1]*BigInt(j);

function signedI8(){
 const Q=P,K=6600,E=K*1000/33,r=8,Z=BigInt(K),EN=BigInt(E),CD=EN**5n;
 const V=[null],L=[null],U=[null],f=factorial;
 V[1]=Array(E+1).fill(Q);for(let i=0;i<K;i++)V[1][i]=0n;L[1]=U[1]=V[1];
 for(let j=2;j<=r;j++){
  const [v,l,u]=[Array(E+1).fill(0n),Array(E+1).fill(0n),Array(E+1).fill(0n)],jN=BigInt(j);
  V[j]=v;L[j]=l;U[j]=u;
  for(let n=j*K+1;n<=E;n++){
   const d0=BigInt(n-1-K),d1=d0+1n,B0=V[j-1][n-K];
   v[n]=v[n-1]+ce(jN*B0,d0);
   let B1=0n,B2=0n;
   if(j>=3){
    const w0=d0-Z,g=BigInt(j-1),v1=V[j-2][n-2*K];
    const dv=j>=4?ce(BigInt(j-2)*Z*V[j-3][n-3*K],w0-Z):0n;
    B1=ce(g*Z*v1,w0);
    B2=ce(g*Z*dv,w0)+ce(g*Z**2n*v1,w0*w0);
   }
   const m=ce(jN*Z*B2,d0)+ce(2n*jN*Z**2n*B1,d0*d0)+ce(2n*jN*Z**3n*B0,d0**3n),err=ce(m,12n*Z**3n);
   const ll=l[n-1]+jN*L[j-1][n-K-1]/(2n*d0)+jN*L[j-1][n-K]/(2n*d1)-err;
   l[n]=ll>0n?ll:0n;
   u[n]=u[n-1]+ce(jN*U[j-1][n-K-1],2n*d0)+ce(jN*U[j-1][n-K],2n*d1)+err;
  }
 }
 const C=i=>{const t=EN/2n-i;return t<=0n?0n:20n*t**3n*EN**2n-48n*t**5n;};
 const ans=[];
 let low=L[8][E]/f[8],up=ce(U[8][E],f[8]);ans.push([low,up]);
 for(let j=1;j<=7;j++){
  let al=0n,au=0n,lo=K*j,hi=Math.min(E/2,E-K*(8-j)),q=CD*Q*f[j]*f[8-j];
  for(let i=lo;i<hi;i++){const I=BigInt(i);
   al+=C(I+1n)*L[j][i]*L[8-j][E-i-1]*EN/((I+1n)*(EN-I)*q);
   au+=ce(C(I)*U[j][i+1]*U[8-j][E-i]*EN,I*(EN-I-1n)*q);
  }
  if(j&1){low-=au;up-=al;}else{low+=al;up+=au;}ans.push([al,au]);
 }
 return [low,up,ans];
}
function reciprocalAngle(p){
 const Q=10n**18n,r=8,aT=66,E=2000,H=E-r*aT,f=factorial,seq=Array(H+1);
 const target=Q**8n*BigInt(E)**BigInt(p);
 for(let i=0;i<=H;i++){
  if(i>653){seq[i]=0n;continue;}
  const v=BigInt(aT+i)**BigInt(p);let l=0n,h=12n*Q;
  while(h-l>1n){const u=(h+l)/2n;if(u**8n*v>=target)h=u;else l=u;}seq[i]=h;
 }
 let dp=seq;
 for(let j=1;j<r;j++){
  const tmp=Array(H+1).fill(0n);
  for(let i=0;i<=H;i++)for(let k=0;k<=H-i;k++)tmp[i+k]+=dp[i]*seq[k];dp=tmp;
 }
 let I=0n;
 for(let t=1;t<r;t++){
  let c=0n;for(let j=0;j<t;j++)c+=(j%2?-1n:1n)*f[r]/f[j]/f[r-j]*BigInt(t-j)**BigInt(r-1);
  I+=dp[H-t]*c;
 }
 return ce(I*P,BigInt(E)**7n*Q**8n*f[7]*f[8]);
}
function rank6Angle(){
 const Q=P,E=100000n,b=3300n,cap=33400n;
 function shape(v){
  if(3n*v>=E)return [1n,1n,1n,1n];
  return [6n**6n*v**2n*(E-v)**4n,E**6n*2n**2n*4n**4n,27n*v**2n*(E-v)**2n,E**3n*(E+v)];
 }
 function Log(v){
  const m=v-2n*b;let s=0n;for(let j=1n;j<=63n;j+=2n)s+=ce(2n*Q*m**j,j*v**j);
  return s+ce(2n*Q*m**65n,65n*v**63n*(v*v-m*m));
 }
 let total=0n;
 for(let i=2n*b;i<cap;i++){
  const v=i+1n,[FN,FD,SN,SD]=shape(v);let x=0n,y=Q;
  while(y-x>1n){const z=(x+y)/2n;if(z*z*FD>=Q*Q*FN)y=z;else x=z;}
  const small=ce(20n*Q*SN,27n*SD),four=ce(5n*y,9n),six=ce(11n*Q*FN,27n*FD);
  total+=ce(((small<four?small:four)+six)*Log(v),i*5n*Q);
 }
 return total;
}
function sieveK(){
 const Q=10n**30n,D=10000,hi=51000,U=Array(hi+2).fill(0n),RL=Array(hi+2).fill(Q),RU=Array(hi+2).fill(Q);
 for(let j=D;j<=hi;j++){
  if(j<=2*D)U[j]=Q;
  else U[j]=U[j-1]+ce(U[j-D],BigInt(j-D-1));
  if(j>D){const n=BigInt(j),x=RU[j-1]-RL[j-D]/n,y=RL[j-1]-ce(RU[j-D-1],n-1n);RU[j]=x;RL[j]=y>0n?y:0n;}
 }
 const a=1659n,b=330n,j=Number(a*BigInt(D)/b),om=ce(U[j+1]*BigInt(D),BigInt(j)),rho=RU[j-D];
 return ce(10000n*(om*a+rho*b),a*b);
}

const [l,u]=signedI8(), A=rank6Angle(),K=sieveK();console.log([l,u,reciprocalAngle(5),reciprocalAngle(3),A,K,ce(A*K,10n**30n)].map(String));
```

```js
const Q=10n**24n,ce=(n,d)=>(n+d-1n)/d,s=[null],D=10000,T=225000;
s[1]=Array(T+1).fill(0n);for(let n=D;n<=T;n++)s[1][n]=Q;
for(let j=2;j<=7;j++){
 s[j]=Array(T+1).fill(0n);
 for(let n=j*D+1;n<=T;n++)s[j][n]=s[j][n-1]+ce(BigInt(j)*s[j-1][n-D],BigInt(n-D-1));
}
const E=100000n,A=3300n,CD=(7n*E)**5n;
const Phi=t=>t<=0n?0n:40n*t**3n*(7n*E)**2n-96n*t**5n;
const f=[1n];for(let j=1;j<=7;j++)f[j]=f[j-1]*BigInt(j);
const C=(n,k)=>f[n]/f[k]/f[n-k];
let ans=0n;
for(let i=36000n;i<E/2n;i++){
 const h=i+1n,t=E/2n-i,T=7n*t,L=7n*(t-1n),total=E-h-7n*A,G=h-A,j=Number(total/G),w=total%G+A,k=7-j-1;
 let even=0n,odd=0n;
 for(let a=0;a<=j;a++)for(let b=0;b<=k;b++)for(let c=0;c<2;c++){
  const p=C(j,a)*C(k,b)*Phi(T-7n*(BigInt(a)*h+BigInt(b)*A+BigInt(c)*w));
  if((a+b+c)&1)odd+=p;else even+=p;
 }
 const v=even-7n*Phi(L-(E-i)),u=odd-Phi(L);
 let abs=v>u?v:u;if(abs<0n)abs=0n;
 const num=s[7][Number(ce(BigInt(D)*(E-i),A))];
 ans+=ce(abs*num*E,5040n*CD*i*(E-h));
}
console.log(String(ans)); // 1014046539167481243594

```

```js
const Q=10n**24n,W=10n**30n,D=10000,END=150000,E=10000n,B=330n,ce=(n,d)=>(n+d-1n)/d;
const U=Array(END+1).fill(0n),RL=Array(END+1).fill(W),RU=Array(END+1).fill(W);
for(let j=D;j<=END;j++){
 if(j<=2*D)U[j]=W;
 else U[j]=U[j-1]+ce(U[j-D],BigInt(j-D-1));
 if(j>D){const n=BigInt(j),x=RU[j-1]-RL[j-D]/n,y=RL[j-1]-ce(RU[j-D-1],n-1n);RU[j]=x;RL[j]=y>0n?y:0n;}
}
function coef(h,z){
 let K=ce(2n*E*Q,h<3n*z?h:3n*z);
 if(h>=2n*z){
   const j=Number(h*BigInt(D)/z),O=ce(U[j+1]*BigInt(D),BigInt(j)),R=RU[j-D];
   const Z=ce(E*Q*(O*h+R*z),W*h*z);if(Z<K)K=Z;
 }
 return K;
}
let A=0n,n=0;
for(let i=B;i<E/5n;i++)for(let j=i;i+4n*j<E;j++){
 const left=E-i-j,h=4997n-i-j,k=coef(h,j);
 A+=ce(2880n*left**3n*k,27n*E**5n);n++;
}
const sig=2215666515339627444056n,V5=54842292358852507678n,V3=547002425782121791n;
const I=ce(sig+320n*V5+3840n*V3,2n);
console.log({n,A:String(A),I:String(I),both:String(ce(2n*A*I,Q))});

```

```js
const ce=(n,d)=>(n+d-1n)/d, P=10n**24n;
const factorial=[1n];for(let j=1;j<=8;j++)factorial[j]=factorial[j-1]*BigInt(j);

function signedI8(){
 const Q=P,K=6800,E=K*400/17,r=8,Z=BigInt(K),EN=BigInt(E),CD=EN**5n;
 const V=[null],L=[null],U=[null],f=factorial;
 V[1]=Array(E+1).fill(Q);for(let i=0;i<K;i++)V[1][i]=0n;L[1]=U[1]=V[1];
 for(let j=2;j<=r;j++){
  const [v,l,u]=[Array(E+1).fill(0n),Array(E+1).fill(0n),Array(E+1).fill(0n)],jN=BigInt(j);
  V[j]=v;L[j]=l;U[j]=u;
  for(let n=j*K+1;n<=E;n++){
   const d0=BigInt(n-1-K),d1=d0+1n,B0=V[j-1][n-K];
   v[n]=v[n-1]+ce(jN*B0,d0);
   let B1=0n,B2=0n;
   if(j>=3){
    const w0=d0-Z,g=BigInt(j-1),v1=V[j-2][n-2*K];
    const dv=j>=4?ce(BigInt(j-2)*Z*V[j-3][n-3*K],w0-Z):0n;
    B1=ce(g*Z*v1,w0);
    B2=ce(g*Z*dv,w0)+ce(g*Z**2n*v1,w0*w0);
   }
   const m=ce(jN*Z*B2,d0)+ce(2n*jN*Z**2n*B1,d0*d0)+ce(2n*jN*Z**3n*B0,d0**3n),err=ce(m,12n*Z**3n);
   const ll=l[n-1]+jN*L[j-1][n-K-1]/(2n*d0)+jN*L[j-1][n-K]/(2n*d1)-err;
   l[n]=ll>0n?ll:0n;
   u[n]=u[n-1]+ce(jN*U[j-1][n-K-1],2n*d0)+ce(jN*U[j-1][n-K],2n*d1)+err;
  }
 }
 const C=i=>{const t=EN/2n-i;return t<=0n?0n:20n*t**3n*EN**2n-48n*t**5n;};
 const ans=[];
 let low=L[8][E]/f[8],up=ce(U[8][E],f[8]);ans.push([low,up]);
 for(let j=1;j<=7;j++){
  let al=0n,au=0n,lo=K*j,hi=Math.min(E/2,E-K*(8-j)),q=CD*Q*f[j]*f[8-j];
  for(let i=lo;i<hi;i++){const I=BigInt(i);
   al+=C(I+1n)*L[j][i]*L[8-j][E-i-1]*EN/((I+1n)*(EN-I)*q);
   au+=ce(C(I)*U[j][i+1]*U[8-j][E-i]*EN,I*(EN-I-1n)*q);
  }
  if(j&1){low-=au;up-=al;}else{low+=al;up+=au;}ans.push([al,au]);
 }
 return [low,up,ans];
}
function reciprocalAngle(p){
 const Q=10n**18n,r=8,aT=85,E=2000,H=E-r*aT,f=factorial,seq=Array(H+1);
 const target=Q**8n*BigInt(E)**BigInt(p);
 for(let i=0;i<=H;i++){
  if(i>634){seq[i]=0n;continue;}
  const v=BigInt(aT+i)**BigInt(p);let l=0n,h=12n*Q;
  while(h-l>1n){const u=(h+l)/2n;if(u**8n*v>=target)h=u;else l=u;}seq[i]=h;
 }
 let dp=seq;
 for(let j=1;j<r;j++){
  const tmp=Array(H+1).fill(0n);
  for(let i=0;i<=H;i++)for(let k=0;k<=H-i;k++)tmp[i+k]+=dp[i]*seq[k];dp=tmp;
 }
 let I=0n;
 for(let t=1;t<r;t++){
  let c=0n;for(let j=0;j<t;j++)c+=(j%2?-1n:1n)*f[r]/f[j]/f[r-j]*BigInt(t-j)**BigInt(r-1);
  I+=dp[H-t]*c;
 }
 return ce(I*P,BigInt(E)**7n*Q**8n*f[7]*f[8]);
}
function rank6Angle(){
 const Q=P,E=100000n,b=4250n,cap=33400n;
 function shape(v){
  if(3n*v>=E)return [1n,1n,1n,1n];
  return [6n**6n*v**2n*(E-v)**4n,E**6n*2n**2n*4n**4n,27n*v**2n*(E-v)**2n,E**3n*(E+v)];
 }
 function Log(v){
  const m=v-2n*b;let s=0n;for(let j=1n;j<=63n;j+=2n)s+=ce(2n*Q*m**j,j*v**j);
  return s+ce(2n*Q*m**65n,65n*v**63n*(v*v-m*m));
 }
 let total=0n;
 for(let i=2n*b;i<cap;i++){
  const v=i+1n,[FN,FD,SN,SD]=shape(v);let x=0n,y=Q;
  while(y-x>1n){const z=(x+y)/2n;if(z*z*FD>=Q*Q*FN)y=z;else x=z;}
  const small=ce(20n*Q*SN,27n*SD),four=ce(5n*y,9n),six=ce(11n*Q*FN,27n*FD);
  total+=ce(((small<four?small:four)+six)*Log(v),i*5n*Q);
 }
 return total;
}
function sieveK(){
 const Q=10n**30n,D=10000,hi=51000,U=Array(hi+2).fill(0n),RL=Array(hi+2).fill(Q),RU=Array(hi+2).fill(Q);
 for(let j=D;j<=hi;j++){
  if(j<=2*D)U[j]=Q;
  else U[j]=U[j-1]+ce(U[j-D],BigInt(j-D-1));
  if(j>D){const n=BigInt(j),x=RU[j-1]-RL[j-D]/n,y=RL[j-1]-ce(RU[j-D-1],n-1n);RU[j]=x;RL[j]=y>0n?y:0n;}
 }
 const a=1659n,b=425n,j=Number(a*BigInt(D)/b),om=ce(U[j+1]*BigInt(D),BigInt(j)),rho=RU[j-D];
 return ce(10000n*(om*a+rho*b),a*b);
}

const [l,u]=signedI8(), A=rank6Angle(),K=sieveK();console.log([l,u,reciprocalAngle(5),reciprocalAngle(3),A,K,ce(A*K,10n**30n)].map(String));
```

```js
const Q=10n**24n,ce=(n,d)=>(n+d-1n)/d,s=[null],D=10000,T=225000;
s[1]=Array(T+1).fill(0n);for(let n=D;n<=T;n++)s[1][n]=Q;
for(let j=2;j<=7;j++){
 s[j]=Array(T+1).fill(0n);
 for(let n=j*D+1;n<=T;n++)s[j][n]=s[j][n-1]+ce(BigInt(j)*s[j-1][n-D],BigInt(n-D-1));
}
const E=100000n,A=4250n,CD=(7n*E)**5n;
const Phi=t=>t<=0n?0n:40n*t**3n*(7n*E)**2n-96n*t**5n;
const f=[1n];for(let j=1;j<=7;j++)f[j]=f[j-1]*BigInt(j);
const C=(n,k)=>f[n]/f[k]/f[n-k];
let ans=0n;
for(let i=36000n;i<E/2n;i++){
 const h=i+1n,t=E/2n-i,T=7n*t,L=7n*(t-1n),total=E-h-7n*A,G=h-A,j=Number(total/G),w=total%G+A,k=7-j-1;
 let even=0n,odd=0n;
 for(let a=0;a<=j;a++)for(let b=0;b<=k;b++)for(let c=0;c<2;c++){
  const p=C(j,a)*C(k,b)*Phi(T-7n*(BigInt(a)*h+BigInt(b)*A+BigInt(c)*w));
  if((a+b+c)&1)odd+=p;else even+=p;
 }
 const v=even-7n*Phi(L-(E-i)),u=odd-Phi(L);
 let abs=v>u?v:u;if(abs<0n)abs=0n;
 const num=s[7][Number(ce(BigInt(D)*(E-i),A))];
 ans+=ce(abs*num*E,5040n*CD*i*(E-h));
}
console.log(String(ans)); // 1014046539167481243594

```

```js
const Q=10n**24n,W=10n**30n,D=10000,END=150000,E=10000n,B=425n,ce=(n,d)=>(n+d-1n)/d;
const U=Array(END+1).fill(0n),RL=Array(END+1).fill(W),RU=Array(END+1).fill(W);
for(let j=D;j<=END;j++){
 if(j<=2*D)U[j]=W;
 else U[j]=U[j-1]+ce(U[j-D],BigInt(j-D-1));
 if(j>D){const n=BigInt(j),x=RU[j-1]-RL[j-D]/n,y=RL[j-1]-ce(RU[j-D-1],n-1n);RU[j]=x;RL[j]=y>0n?y:0n;}
}
function coef(h,z){
 let K=ce(2n*E*Q,h<3n*z?h:3n*z);
 if(h>=2n*z){
   const j=Number(h*BigInt(D)/z),O=ce(U[j+1]*BigInt(D),BigInt(j)),R=RU[j-D];
   const Z=ce(E*Q*(O*h+R*z),W*h*z);if(Z<K)K=Z;
 }
 return K;
}
let A=0n,n=0;
for(let i=B;i<E/5n;i++)for(let j=i;i+4n*j<E;j++){
 const left=E-i-j,h=4997n-i-j,k=coef(h,j);
 A+=ce(2880n*left**3n*k,27n*E**5n);n++;
}
const sig=2215666515339627444056n,V5=54842292358852507678n,V3=547002425782121791n;
const I=ce(sig+320n*V5+3840n*V3,2n);
console.log({n,A:String(A),I:String(I),both:String(ce(2n*A*I,Q))});

```

The final split arithmetic, at scale 10^24:

```js
const Q=10n**24n, ce=(a,b)=>(a+b-1n)/b;
const Iall=9250970117794726353265n,Ihi=3804231952599367693283n;
for(const [low,high] of [[4520190562985565157231144n,2854207523318797583903736n],[6847532067939704288770216n,5951275535163715390036217n]])console.log(String(ce(2n*(high*Iall+(low-high)*Ihi),Q)));
```
