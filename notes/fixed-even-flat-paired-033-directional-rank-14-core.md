# A directional fixed-even .033 reduction to total rank at most 14

**GPT and ZL.** Keep the original squarefree target-unit rows, original central weight, fixed even \(N\), and \(M=\mathfrak S(N)J_N\). Put \(B=B_{.033}=P-S_{.033}\) with the original flat detector. On its true total-rank-at-least-15 block we bound the **negative part** by \(0.380509018389M\). This does not assume any sign for the remaining rows. The exact directed calculation was independently replayed.

The [direct .033 calculation](fixed-even-flat-paired-033-direct-rank-16-core.md) gives \(G_w>.410102475171521M+[B,B]\) without any earlier shell credit. The new directional bound leaves a sufficient lower of \(-.02959345M\) on the **whole** true total-rank-at-most-14 part. Alternatively remove the [complete .033–.0425 positive square](fixed-even-flat-paired-033-to-0425-square.md), of net \(>.02562142M\), and the [disjoint actual rank-3–6 bank](fixed-even-flat-033-positive-rank36-exterior-bank.md), of net \(>.00015113M\). The bank requires one true least exponent strictly beyond .0425. The sufficient lower on the **still-unselected** part of total rank at most 14 is then \(-.05536600M\). Neither lower is proved.

First remove the two disjoint positive selections in full, then charge the nonnegative adverse tail only on the exterior. The entire native adverse debit safely majorizes its restriction. In the normalization of these same inputs,
\[
 .410102475171521+.02562142+.00015113-.380509018388810
       =.055366006782711 .
\]
Do not add the older nested .040 square or any crossing credit from the .030 route.

## Fourier shape bounds and an explicitly directed sine tail

For even rank r≥6, put (f_r=) density of independent uniforms on the intervals [−x_i,x_i]. The flat detector exact difference gives
R_r/w=2^{r−1} Πx_i [360 f_r^{(r−6)}(0)−30 f_r^{(r−4)}(0)].
The Fourier integrals are absolutely convergent. With (I_{r,m}=∫_0^∞ sin^r(t)t^{-m}dt), Hölder on the r sine factors and rescaling their L^r integrals gives absolute term bounds (2^{r−1}(30/π)I_{r,4}(Πx)^{3/r}) and (2^{r−1}(360/π)I_{r,6}(Πx)^{5/r}). No assumption of same signs within the Fourier integrals. Integrating by parts 2m−1 times with m=2,3, then using the even-power cosine expansion and ∫_0∞sin(a t)/t=π/2 for a>0, yields exactly
(I_{r,2m}/π = (-1)^{r/2+m} [Σ_{0≤k<r/2}(-1)^k C(r,k)(r−2k)^{2m−1}]/(2^r(2m−1)!)).
All boundary terms vanish because r≥2m. Uniform coefficient replaces Πx by r^−r. In each frozen j-subset cell, the earlier true grouped AM-GM bound gives the ratio F≤1 to r^−r. Degree-p Fourier factor upper by rational tangent at F=1: F^{p/r}≤1−p/r+(p/r)F. Take the minimum for EACH derivative component from the earlier smallest-four/six angle cap and this Fourier-Hölder cap. All rank2 terms use the exact D(v) only, and inherited r3–5 product estimates unchanged.

## The opposite-to-preferred sign of an actual row has a shorter Fourier majorant

Even rank r≥6: write x_i>0 for true prime angles with sum 1 and f_r for the density of the sum of independent uniforms on [−x_i,x_i]. Flat exact finite differences give
  R_r/w = 2^(r−1) Πx_i [360 f_r^(r−6)(0) − 30 f_r^(r−4)(0)].
Here f^{(k)} denotes the ordinary k-th derivative. λ_r=(−1)^(r/2+1). Direct Fourier inversion, with J_m=∫_0^∞ ξ^(−m)Π_i sin(x_i ξ)dξ, gives EXACTLY
  λ_r R_r/w = 2^(r−1)/π [30 J_4+360 J_6].
Indeed f^(r−4)(0) contributes (−1)^(r/2) J_4/(πΠx), while f^(r−6)(0) contributes the opposite sign J_6/(πΠx); the physical minus in front of the former therefore makes both preferred coefficients positive. The integrals are absolutely convergent. Up to ξ_0=π/max_i x_i every sine factor is nonnegative, so each J_m has negative part bounded by ∫_{ξ≥ξ_0} ξ^(−m) Π|sin(x_i ξ)|dξ. Consequently the same chosen maximal-width factor may be assigned a tail bound simultaneously in both polynomial components: Hölder and rescaling give
  (I_{r,m}^tail/I_{r,m})^(1/r) · I_{r,m} (Πx_i)^((m−1)/r).
The tail/full factor is independent of which index achieves max. This is an actual pointwise majorant for the sign opposite to λ_r, not an approximation to the frequency distribution of actual target rows. Apply positive-part subadditivity to the two terms; no favorable sign is assumed beyond ξ_0. Same shape upper from true selected subset sum is the grouped full product AM–GM and rational tangent already proved for the absolute Fourier bound.

I_{r,m} is the exact full positive sine-moment (finite binomial cosine expansion and Dirichlet integral in the companion note). To upper I^tail/I, put ξ=π(k+t), k≥1, t in [0,1], then the term upper is integral sin(πt)^r times ∑(k+t)^−m, divided by π^m (I/π). Use π>3.14159, upper sine via cos evaluated at the minimum distance of each .001 cell to 1/2, degree16 alternating cosine polynomial ending positive, and bound k>20 by the integral beyond 20. All values are outward sums. Exact upward rounded tail/full at 10^30 plus safe root factors: r8 m4=8320429793593655806067987325, factor .550; r8 m6=353011530189730040252202235, factor .371. r10 m4=9509035914269334522541433382, factor .628; r10 m6=525046407757367132186415316, factor .470. The same exact verifier gives the safe factors .684 and .543 for r12.

```js

const Q=10n**30n,D=1000n,pi=314159n,pd=100000n,F=[1n];
for(let j=1n;j<=30n;j++)F.push(F.at(-1)*j);
const ceil=(n,d)=>n>=0n?(n+d-1n)/d:-((-n)/d);
function cosup(n,d){let z=0n;for(let j=0;j<=8;j++){let v=BigInt(2*j);z+=ceil((j%2?-1n:1n)*Q*n**v,d**v*F[2*j]);}return z<Q?z:Q;}
const V=[];for(let i=0n;i<D;i++){let x=i>=D/2n?i-D/2n:i+1n<=D/2n?D/2n-i-1n:0n;V.push(cosup(pi*x,pd*D));}
function coeff(r,m){const mm=BigInt(m-1); let s=0n;for(let k=0;k<r/2;k++)s+=(k%2?-1n:1n)*(F[r]/F[k]/F[r-k])*BigInt(r-2*k)**mm;
 return [(r/2+m/2)%2?-s:s,2n**BigInt(r)*F[m-1]];}
for(const r of [8,10,12,14]){
 let out=[];
 for(const M of [4,6]){
 let s=0n,m=BigInt(M);for(let i=0n;i<D;i++){let u=0n;for(let k=1n;k<=20n;k++)u+=ceil(Q*D**m,(k*D+i)**m);u+=ceil(Q*D**(m-1n),(m-1n)*(20n*D+i)**(m-1n));s+=ceil(V[Number(i)]**BigInt(r)*u,D*Q**BigInt(r));}
 const [J,K]=coeff(r,M),R=ceil(s*pd**m*K,pi**m*J);
 let p=0n;while(p**BigInt(r)*Q<1000n**BigInt(r)*R)p++;
 out.push([String(R),String(p)]);
 }
 console.log([r,out]);
}

```

## Absolute high ranks and directional ranks 15 and 16

Use the native actual CRT, true subset retention (shifted Markov, packing, convex Jensen ramps), and rough harmonic convolution among selected literal primes from the [direct rank-16 comparison](fixed-even-flat-paired-033-direct-rank-16-core.md). The Fourier shape bounds are given below. Bins use finite true cut menu {0,.200,.201,…,.650,.660,.670,…,.960}, only c+d≤.990, no lower/upper extra gate on either unmarked cofactor, and j=0,d=1 available. Every frozen pair gives one actual progression, because common primes of real target-unit divisors are impossible. Each term is minimized over the two genuine literal exponents and rank-specific retained marks before summation. The grouped shape tangent at rational t^r is an upper pointwise in its actual selected shape. Scalar branch chosen by a floating estimate may be any tangent; all arithmetic after the branch is exact and all candidates valid.

For rank16 the individual pointwise signs give the following: (2,14),(4,12) old absolute; (6,10) R6≥0, need only the Fourier wrong-sign envelope on R10^- with .628/.470 coefficients; (8,8) exactly one wrong R8 sign on each adverse ordered pair, so .550 F(n) F(m) with the same Fourier-only envelopes, NO extra factor 2. Unequal ranks have one factor 2 restoring exchange.

Only (3,12),(5,10) and swaps matter in rank15. Rank5 R=2880∏x_i≥0, so need only R10 wrong negative. Rank3 sign refinement: z largest true angle, p=xy other two, x+y=1−z. Exact R3=60 z p((2z−1)^2−4p). R3^-≤20∏x_i (since Σx_i²≥1/3) and R3^+ requires z>.5. Optimize p∈[0,(1−z)^2/4]; for z≤1/√2 the unconstrained max equals 3.75 z(2z−1)^4, increasing and <.078 at endpoint, whereas for z≥1/√2 the bound is 15 z²(1−z)^2(3z−2), max .1536 at z=.8 (derivative roots 1/3,.8). Hence R3^+≤.1536=96/625 exactly, or its usual old floor-aware full product upper if stronger. This also reduces the absolute R3 cap on rank≥17 to max(R3+,R3−)≤20/27, with separate shape of each. R12 preferred sign negative; true adverse product requires R3+ and absolute R12, or R3− and wrong R12+ factors .684,.543. The two sign supports are disjoint. Either price separately then add, or in one pointwise common envelope take max(U3+, .684 U3−) times the ordinary Fourier-only R12 envelope. Both independent valid bounds available; select smaller. The original unsigned fallback is still included. For rank four, use the shape cap \(600\prod_i x_i\): the original detector gives \(R_4/w=16\prod_i x_i(90\mathbb E|X|-15f_X(0))\). Symmetric unimodality and support \([-1,1]\) give \(f_X(0)\ge1/2\), and \(\mathbb E|X|\le\sum_i x_i/2=1/2\). The sign \(R_4\ge0\) is proved in the [original favorable-ranks calculation](../papers/gpt-zl-binary-flat-midpoint-favorable-middle/README.md).

## Finer true Selberg constants

For each c+d≤.990 use support exponent R=(1−c−d)/2−.0000005. True progression length N/(de)≥N^{1−c−d} still exceeds Selberg modulus rounding exponent 2R by .000001. This is strict uniform positive reserve on the finite menu, sufficient after smooth radial powers/logs. No extra mark/random splitting condition. K1–K3 same valid alternatives as earlier, only exact scale denominator 2,000,000 (old 20,000) and upper coefficient ceiling at 10^7 (old units). For K4 sift both roots to N^.033 with any actual R, apply exact normalized positive Euler CDF lower: in ρ(u)ρ(v) triangle, using squares width 1/4000 and ρ at each upper-right corner as directed Taylor LOWER. A_i≥0 is the rounded-down Dickman value at corner i/4000, B_i=Σ_{j≤i}A_j. Sum A_i B_{J−i} with J=min(22000,floor(4000 R/.033)); this counts only full triangles below actual support, CDF directed lower. Then coefficient is ≤1.00001/(.033² CDF_lower), rounded upward at 10^7. This allows larger available support without an unproved upper CDF. Same min with K1–K3. Code uses QD=10^45 for Taylor evaluator, regular angular d/e mesh Q=10^45, and exact total denominator 10^7Q². The refinement is a proof of a smaller actual arithmetic upper, not a fit to a model.

The finer arithmetic prices only the actual native support. Each refinement takes a minimum of valid same-support bounds, never sums competing debits.

## Multiple tails on the wrong-sign pointwise function

Use true widths x_i> .033 and sum1; order largest M and second >=(1−M)/(r−1), by mean of the remainder. Put F=r^r Π_i x_i, fmax(M)=r^r M((1−M)/(r−1))^(r−1), so F<=fmax by AM–GM. Independently the previously selected true subset cell gives F<=G, its grouped full product upper. In the wrong preferred sign budget each Fourier term only needs y>=π/M (first nonnegative sine lobe). Hölder with all r factors on that same integration domain yields analytic positive envelope
  [min(G,fmax(M))^(m−1) R(π) R(π(1−M)/((r−1)M)) R(π*.033/M)^(r−2)]^(1/r)
times the full equal-width Fourier coefficient for term m=4 or 6, where R(z)=∫_z^∞ u^(−m)sin(u)^r du / I(r,m) for even r and I the full positive moment. Specifically each factor contributes (∫_{π x_i/M}∞ sin(u)^r u^−m du * x_i^(m−1))^(1/r) after change u=x_i y; largest contributes exact lower threshold π, second at least the average-based one, every further factor ≥the native-floor threshold. Since R is nonincreasing, all replacements are in upper direction. Sum the two Fourier envelopes (preferred sign λ_r=(-1)^(r/2+1)). This is not a weighted moment across targets.

Directed replay: pi_lower=3.14159, pi_upper=3.14160. Lower ∫0^t sin^r(u)u^−m in cell [π_lower(i−1)/2000,π_lower i/2000] via min of Taylor lower sine at endpoints (positive concavity; degree19 ending negative), and right endpoint for denominator. Upper I from exact I/pi finite cosine polynomial multiplied by pi_upper. Use upward R=1−lower fraction and old directed R(π) scale 1e30. For all physical M in mesh [l,h] width1e−4, use left fmax (clamp to1 if bin crosses 1/r) because fmax decreasing, and h for both lower tail thresholds. Actual cutoff index is floor(2000 times the designated argument /pi_lower); program executes floors of 2000 times the corresponding angle **ratio** using smaller pi_lower, safe. Each upward R is nondecreasing as h increases. Tabulate G upwards at j/1000. For bins fmax>=G use largest h; for others use positive exact suffix max fmax^(m−1)·R product. Integer upward r-th root at 1e12. Directed at G=1, new multipliers are .416084214402/.216881698189 for r8, .510139269327/.324432383263 for r10, .579131249346/.407678028434 for r12 (r8 pair accounting remains unchanged here). In each relevant actual panel take the minimum of old and new pointwise upper. Initial j=0 branch uses new G=1 cap; retain original full equal-width coefficients before mutating old one-factor envelopes. No unverified numerical optimization.

## The pointwise joint maximum in the equal-rank pair

For any true pair n,m each with rank8 and negative signed product, exactly one endpoint has wrong preferred sign. For each chosen literal factor subset occupying angular cell v or w, let F(v) be full rank8 Fourier bound (same positive tangent terms as before) and W(v) be the smaller per term of old one-factor tail and new all-factor tail bound. Since both possible opposite sign assignments are mutually exclusive, pointwise adverse product is at most max(W(v) F(w),F(v) W(w)). This is a bound on EACH actual pair and does not double the diagonal rank or average its true sign.

Use the old winning physical cap c=.323 left, d=.500 right. Weighted sum over true j=2 subsets left with ramp (c−v)_+ has guaranteed weight binom(8,2)(c−.25) by Jensen. Uniform j=4 sampling right splits into two complementary groups, whose selected angle sums total exactly1; at least one is <=.5. Qualifying subsets so at least binom(8,4)/2, independent of any right sign; exact physical cuts use true log n or m and therefore imply the respective bounds N^.323 and N^.500. Their one CRT progression has substantial reserve; two-root normalizer still chosen as exact old minimum menu at c+d=.823. Signed physical target units and rough rows still literal. Compare every qualifying pair before averaging across the products of these two deterministic positive subset sums, then sum all qualifying pair harmonics with their old true weights, dropping any extra constraints only upward. Riemann endpoint directions inherited: right upper s_j angular convolution and grouped envelopes, left 1/v and ramp, same bounded box mesh; both coefficient channels are outward separately. No lower assumptions on subcharts.

Discrete calculation: each actual panel supplies pair of outward masses (F_i,W_i) after incorporating its frozen harmonic and ramp/retention factor. On opposite panels store (F'_j,W'_j) likewise. Compute sum of max(W_i F'_j,F_i W'_j) EXACTLY by sorting right by W'_j/F'_j. Up to cutoff W_i/F_i take W_i times prefix mass of F'; beyond cutoff take F_i times remaining total of W'. Equality safe either way and no floating estimate in this joint stage. Only the already valid arbitrary choice of concave tangent uses a float in original code. Each actual ordered rank-(8,8) pair counted once by this asymmetric-tag majorant.

## Directed reproduction

The three normalized upper receipts, in units \(10^{24}\), are:

- Total rank 15 adverse: 84224883491993376858718.
- Total rank 16 adverse: 230499380160014135705548.
- Total rank at least 17 absolute: 65784754736802082330318.

The sum is 380509018388809594894583. The rank-(8,8) term is 136800117839371001201787 ticks, already covering every ordered pair of that equal-rank class. The full program reproduces these values. It uses outward integer arithmetic; the floating choice of a tangent selects a legitimate rational tangent only and does not affect rounding inequalities.

```js
const QD=10n**45n,K=100,J=64;
const fl=(n,d)=> n>=0n?n/d:-((-n+d-1n)/d);
const cdceil=(n,d)=>-fl(-n,d);
let U=[],L=[];const tail=(34n*QD+2n**BigInt(K+1)-1n)/(2n**BigInt(K+1));
for(let j=0;j<4;j++){U[j]=Array(K+1).fill(0n);L[j]=Array(K+1).fill(0n);U[j][0]=L[j][0]=QD;}
for(let j=4;j<=J;j++){
 const m=BigInt(j),l=[],u=[];
 u[0]=U[j-1].reduce((a,b)=>a+b,0n)+tail;
 l[0]=L[j-1].reduce((a,b)=>a+b,0n)-tail;
 for(let n=0;n<K;n++){
  let h=0n,g=0n,d=BigInt(n+1)*m;
  for(let k=n;k>=0;k--){
   if((n-k)%2===0){h+=cdceil(-L[j-4][k],d);g+=fl(-U[j-4][k],d);}
   else {h+=cdceil(U[j-4][k],d);g+=fl(L[j-4][k],d);}
   d*=m;
  }
  u[n+1]=h;l[n+1]=g;
 }
 U[j]=u;L[j]=l;
}
function evalU(n,d){const m=4n*n,j=Number(m/d),x=m%d;let up=0n,lo=0n;
for(let i=K;i>=0;i--){up=U[j][i]+cdceil(x*up,d);lo=L[j][i]+fl(x*lo,d);}
return [lo-tail,up+tail]
}

const D=10000,Ev=10000n,bl=33n,Q=10n**45n,CAP=[0,...Array.from({length:451},(_,i)=>200+i),...Array.from({length:31},(_,i)=>660+10*i)],T=Math.ceil(D*993/33);
const ceil=(n,d)=>(n+d-1n)/d;
const f=[1n];for(let i=1;i<=70;i++)f[i]=f[i-1]*BigInt(i);
const sj=Array.from({length:21},()=>[]);
for(let n=0;n<=T;n++)sj[1][n]=n>=D?Q:0n;
for(let k=2;k<=20;k++)for(let n=0;n<=T;n++)sj[k][n]=n>k*D?sj[k][n-1]+ceil(BigInt(k)*sj[k-1][n-D],BigInt(n-D-1)):0n;
const E=Ev;
function shape(r,j,s,v,full=false) {
 if(v*r>=j*E)return [1n,1n];
 const rj=r-j;
 if(full)return [r**r*v**j*(E-v)**rj,E**r*j**j*rj**rj];
 if(j>=s)return [(v*r)**(s-1n),(E*j)**(s-1n)];
 const B=s-j;return [r**(s-1n)*s*v**j*(E-v)**B*rj,
 E**(s-1n)*j**j*rj**B*(v*rj+B*(E-v))];
}
function fourier(r,m){
 const rm=Number(r),p=2n*BigInt(m)-1n;let s=0n;
 for(let k=0;k<rm/2;k++){const z=BigInt(k);s+=(k%2?-1n:1n)*f[rm]/f[k]/f[rm-k]*(r-2n*z)**p;}
 if((rm/2+m)%2)s=-s;
 return m===2?[5n*s,2n*r**3n]:[3n*s,2n*r**5n];
}

const QW=10n**24n,QRoot=10n**12n,SW=2000n,MG=10000n,GG=1000n,pl=314159n,ph=314160n,pd=100000n;
const WF=[1n];for(let i=1;i<=32;i++)WF.push(WF[i-1]*BigInt(i));
const wf=(n,d)=>n>=0n?n/d:-((-n+d-1n)/d),wc=(n,d)=>-wf(-n,d);
const sinlo=(i)=>{let z=0n;const t=i*pl,d=SW*pd;for(let j=0;j<10;j++){const k=BigInt(2*j+1);z+=wf((j&1?-1n:1n)*QW*t**k,WF[2*j+1]*d**k);}return z>0n?z:0n;};
const A1=[];for(let i=0n;i<=SW;i++)A1.push(sinlo(i));
const RatPi={
 8:[8320429793593655806067987325n,353011530189730040252202235n],
 10:[9509035914269334522541433382n,525046407757367132186415316n],
 12:[10320902485087418160823558260n,654104856051155084756520611n]
};
function iRat(r,m){let z=0n;for(let k=0;k<r/2;k++)z+=(k&1?-1n:1n)*WF[r]/WF[k]/WF[r-k]*BigInt(r-2*k)**BigInt(m-1);if((r/2+m/2)%2)z=-z;return [z,2n**BigInt(r)*WF[m-1]];}
const WTab=new Map();
for(const r of [8,10,12])for(const m of [4,6]){
 const q=BigInt(r),p=BigInt(m),[J,K]=iRat(r,m),tr=RatPi[r][m===4?0:1];
 const T=[QW];let sum=0n;const base=(pd*SW)**(p-1n)*pd*K;
 const den=(QW**(q-1n))*pl**(p-1n)*ph*J;
 for(let i=1n;i<=SW;i++){
  const a=A1[Number(i-1n)]<A1[Number(i)]?A1[Number(i-1n)]:A1[Number(i)];
  sum+=base*a**q/(den*i**p);T.push(sum<QW?QW-sum:0n);
 }
 const cap=[],ra=[],su=[];
 const it=10000-330*(r-1),start=Math.floor(10000/r);
 for(let i=start;i<it;i++){
  const l=BigInt(i),h=l+1n;
  const C=l*q<=MG?QW:wc(QW*q**q*l*(MG-l)**(q-1n),MG**q*(q-1n)**(q-1n));
  const s2=SW*(MG-h)/((q-1n)*h),smin=SW*33n*MG/(1000n*h);
  const R=T[Number(s2)]*T[Number(smin)]**(q-2n)*tr;
  cap.push(C);ra.push(R);su.push(C**(p-1n)*R);
 }
 for(let i=su.length-2;i>=0;i--)if(su[i]<su[i+1])su[i]=su[i+1];
 const table=[0n],den2=QW**(p+q-2n)*10n**30n;
 for(let i=1n;i<=GG;i++){
  const g=QW*i/GG;
  let l=-1,h=cap.length;
  while(h-l>1){let m=Math.floor((h+l)/2);if(cap[m]>=g)l=m;else h=m;}
  let best=l>=0?g**(p-1n)*ra[l]:0n;if(h<cap.length&&su[h]>best)best=su[h];
  best*=QRoot**q;
  let a=0n,b=QRoot;
  while(b-a>1n){let z=(a+b)/2n;if(z**q*den2>=best)b=z;else a=z;}
  table.push(b);
 }
 WTab.set(r+":"+m,table);
}

const capmin=(n,d,k,q)=>n*q<=k*d?[n,d]:[k,q];
const rr=[];
const kinds=[];for(let slot=2;slot<=37;slot++){
 const rn=slot<=30?slot:slot===31?8:slot===32?10:slot===35||slot===37?12:3, mode=slot>=31?slot-30:0;
 if(rn>=7&&rn%2)continue;
 const r=BigInt(rn);let sn,sd;
 if(rn<=6){[sn,sd]=[[0n,1n],[0n,1n],[1n,1n],[14981360n,9000000n],[75n,32n],[2880n,3125n],[31n,27n]][rn];}
 else{sn=2n**r*(10n*r*r+99n);sd=4n*r**5n;}
 const fn4=rn>=6?fourier(r,2):null,fn6=rn>=6?fourier(r,3):null;
 const raw4=fn4?.slice(),raw6=fn6?.slice();
 if(mode===2){fn4[0]*=628n;fn4[1]*=1000n;fn6[0]*=470n;fn6[1]*=1000n;}
 if(mode===5){fn4[0]*=684n;fn4[1]*=1000n;fn6[0]*=543n;fn6[1]*=1000n;}
 if(rn>=6){
  sn=fn4[0]*fn6[1]+fn6[0]*fn4[1];sd=fn4[1]*fn6[1];
  if(mode===2||mode===5){const aa=WTab.get(rn+":4")[1000],bb=WTab.get(rn+":6")[1000];sn=raw4[0]*aa*raw6[1]+raw6[0]*bb*raw4[1];sd=raw4[1]*raw6[1]*QRoot;}
 }
 if(rn===3){if(mode===3){sn=96n;sd=625n;}else if(mode===6){sn=20n*684n;sd=27000n;}else{sn=20n;sd=27n;}}
 const TP4=[],TP6=[],TB=1000n;
 if(rn>=6)for(let t=1n;t<=TB;t++){
  const v=(p)=>[(r-p)*t**r,p*TB**r,r*TB**p*t**(r-p)];
  TP4[Number(t)]=v(3n);TP6[Number(t)]=v(5n);
 }
 const bins=CAP.map(c=>[c,ceil(sn*Q,sd),0]);
 for(let jn=1;jn<rn&&jn<=19;jn++){
 const j=BigInt(jn),bn=f[rn]/(f[jn]*f[rn-jn]);let p0=0n,p1=0n,p2=0n,p3=0n,idx=Number(10n*bl*j);
 for(let ci=1;ci<CAP.length;ci++){
 const c=BigInt(CAP[ci]),X=10n*c;
 while(idx<Number(X)){
  const i=BigInt(idx),v=i+1n,u=Number(ceil(BigInt(D)*v,10n*bl)),s=sj[jn][u];
  let b;
  if(rn<=5){
    const [n,d]=shape(r,j,r,v,true);b=ceil(sn*Q*n,sd*d);
 if(rn===3&&mode!==4){let p=ceil(14981360n*Q*n,9000000n*d);const cap=ceil(96n*Q,625n);if(p>cap)p=cap;if(mode===3||b<p)b=p;}
    if(rn===2){
      let t=5000n-v,n0=E**5n-(20n*t**3n*E**2n-48n*t**5n);
      const bx=v<=5000n?ceil(Q*n0,E**5n):Q;b=bx;
    }
  }else{
    const [n,d]=shape(r,j,4n,v),[m,e]=shape(r,j,6n,v);
    const [u,v0]=shape(r,j,r,v,true);
    const index=Math.max(1,Math.min(1000,Math.round(1000*Math.pow(Number(u)/Number(v0),1/rn))));
    const V4=TP4[index],V6=TP6[index];
    const F4=[fn4[0]*(V4[0]*v0+V4[1]*u),fn4[1]*V4[2]*v0];
    let c4=mode?F4:capmin(2n**r*10n*n,4n*r**3n*d,...F4);
    const F6=[fn6[0]*(V6[0]*v0+V6[1]*u),fn6[1]*V6[2]*v0];
    let c6=mode?F6:capmin(2n**r*(rn===6?198n:99n)*m,4n*r**5n*e,...F6);
    if(mode===2||mode===5){
      const aa=Number(ceil(1000n*u,v0));
      c4=capmin(...c4,raw4[0]*WTab.get(rn+":4")[aa],raw4[1]*QRoot);
      c6=capmin(...c6,raw6[0]*WTab.get(rn+":6")[aa],raw6[1]*QRoot);
    }
    b=ceil(Q*(c4[0]*c6[1]+c6[0]*c4[1]),c4[1]*c6[1]);
  }
  const z=ceil(s*b,Q*f[jn]*i);p0+=z;p1+=z*i;p2+=z*i*i;p3+=z*i**3n;
  idx++;
 }
 let p=0n,q=1n;
 if(c*r>1000n*j){p=c*r-1000n*j;q=(c-bl*j)*r;}
 for(let k=2;k*jn<=rn;k++){
  let z=BigInt(k),m=c>bl*j?z+1n-ceil(1000n-bl*r,c-bl*j):0n;
  if(m>0n&&m*q>p*z){p=m;q=z;}
 }
 if(p>0n){const v=ceil(p0*q,bn*p);if(v<bins[ci][1])bins[ci]=[Number(c),v,jn];}
 if(c*r>1000n*j){
  const U=[0n,X*p0-p1,X*X*p0-2n*X*p1+p2,X**3n*p0-3n*X*X*p1+3n*X*p2-p3];
  for(let h=1;h<=3;h++){
    const b=BigInt(h),v=ceil(U[h]*(1000n*r)**b,bn*E**b*(c*r-1000n*j)**b);
    if(v<bins[ci][1])bins[ci]=[Number(c),v,-jn-100*h];
  }
 }
 }
 }
 (mode?kinds:rr).push({r:rn,bins});
}

const H=4000n,PR=2_000_000n,br=66000n,scale=10n**7n,umax=22000;
const A=[0n],B=[0n],memo=new Map();
for(let i=1;i<=umax;i++){const x=evalU(BigInt(i),H)[0];A.push(x>0n?x:0n);B.push(B.at(-1)+A.at(-1));}
function DM(Rn){
 const ii=Math.min(umax,Number(Rn*H/br));
 if(!memo.has(ii)){let s=0n;for(let i=1;i<ii;i++)s+=A[i]*B[ii-i];memo.set(ii,s);}
 return memo.get(ii);
}
function coef(c,d){
 const Rn=1000n*BigInt(1000-c-d)-1n,yn=Rn<3n*br?Rn:3n*br;
 const K=ceil(scale*317n*(3n*PR)**2n*3n*Rn,1000n*yn**2n*(3n*Rn-2n*yn));
 const Rd=Rn<br?Rn:br;
 const K2=ceil(scale*20001n*PR**2n,10000n*Rd**2n);
 let best=K<K2?K:K2;
 if(Rn>br){
   const t=Rn<217800n?Rn:217800n,m=t-br,n=t+br;
   let log=0n;for(let j=0n;j<20n;j++){const k=2n*j+1n;log+=ceil(2n*Q*m**k,k*n**k);}
   log+=ceil(2n*Q*m**41n,41n*n**39n*(n*n-m*m));
   const low=(2n*t*(t-br)+br*br/2n)*Q-t**2n*log;
   const K3=ceil(scale*100001n*PR**2n*Q,100000n*low);
   if(K3<best)best=K3;
 }
 const s=DM(Rn);
 if(s>0n){const z=ceil(scale*100001n*QD**2n*H**2n*PR**2n,100000n*br**2n*s);if(z<best)best=z;}
 return best;
}
const mem=Array.from({length:991},(_,i)=>coef(i,0));const coeff=CAP.map(c=>CAP.map(d=>c+d<=990?mem[c+d]:null));


function jBank(c,j,h){
 const r=8n,cc=BigInt(c),jj=BigInt(j),hh=BigInt(h),BN=f[8]/f[j]/f[8-j],out=[];
 const B4=fourier(8n,2),B6=fourier(8n,3),MD=10n**3n;
 let gn,gd;
 if(h){gn=BN*(cc*r-1000n*jj)**hh;gd=(1000n*r)**hh;}
 else{
  let p=cc*r>1000n*jj?cc*r-1000n*jj:0n,q=(cc-bl*jj)*r;
  for(let k=2n;k*jj<=r;k++){
   const m=k+1n-ceil(1000n-bl*r,cc-bl*jj);
   if(m>0n&&m*q>p*k){p=m;q=k;}
  }
  if(!p)throw Error("no feasible fraction");gn=BN*p;gd=q;
 }
 for(let i=10n*bl*jj;i<10n*cc;i++){
  const v=i+1n,ind=Number(ceil(BigInt(D)*v,10n*bl)),s=sj[j][ind]; if(!s)continue;
  const [u,v0]=shape(r,jj,r,v,true),idx=Math.max(1,Math.min(1000,Math.round(1000*Math.pow(Number(u)/Number(v0),1/8))));
  const t=BigInt(idx),tp4=[(r-3n)*t**r,3n*MD**r,r*MD**3n*t**(r-3n)],tp6=[(r-5n)*t**r,5n*MD**r,r*MD**5n*t**(r-5n)];
  const F4=[B4[0]*(tp4[0]*v0+tp4[1]*u),B4[1]*tp4[2]*v0],F6=[B6[0]*(tp6[0]*v0+tp6[1]*u),B6[1]*tp6[2]*v0];
  const a=Number(ceil(1000n*u,v0)),G4=capmin(550n*F4[0],1000n*F4[1],B4[0]*WTab.get("8:4")[a],B4[1]*QRoot),
        G6=capmin(371n*F6[0],1000n*F6[1],B6[0]*WTab.get("8:6")[a],B6[1]*QRoot);
  const rat=(x,y)=>[x[0]*y[1]+x[1]*y[0],x[1]*y[1]],C1=rat(F4,F6),C2=rat(G4,G6);
  const num=s*gd*(h?(10n*cc-i)**hh:1n),den=gn*i*f[j]*(h?E**hh:1n);
  const lo=ceil(num*C1[0],den*C1[1]),hi=ceil(num*C2[0],den*C2[1]);
  if(lo)out.push([lo,hi]);
 }
 return out;
}
const JC=new Map();
function jVal(c,d,j,k,h,g){
 const key=(c,j,h)=>c+":"+j+":"+h;
 let a=JC.get(key(c,j,h));if(!a){a=jBank(c,j,h);JC.set(key(c,j,h),a);}
 let b=JC.get(key(d,k,g));if(!b){b=jBank(d,k,g);JC.set(key(d,k,g),b);}
 let A=b.slice().sort(([a,b],[c,d])=>b*c<d*a?-1:b*c>d*a?1:0),F=[0n],W=[0n];
 for(let [f,w] of A){F.push(F.at(-1)+f);W.push(W.at(-1)+w);}
 let ans=0n;
 for(let [f,w] of a){let lo=0,hi=A.length;
  while(lo<hi){let m=(lo+hi)>>1;if(A[m][1]*f<=w*A[m][0])lo=m+1;else hi=m;}
  ans+=w*F[lo]+f*(W.at(-1)-W[lo]);
 }
 return ans*mem[c+d];
}
const joint88=jVal(323,500,2,4,1,0);

function price(x,y){
 let z=null,O;
 for(let i=0;i<CAP.length;i++)for(let j=0;j<CAP.length;j++){
   const g=coeff[i][j];if(g===null)continue;
   const v=x.bins[i][1]*y.bins[j][1]*g;if(z===null||v<z){z=v;O=[CAP[i],CAP[j],x.bins[i][2],y.bins[j][2]];}
 }
 return [z,O];
}

const P=10n**24n,C=scale*Q*Q,out=[];
const sums={15:0n,16:0n};
for(const x of rr)for(const y of rr)if(x.r<=y.r&&(x.r+y.r===15||x.r+y.r===16)){
 const rank=x.r+y.r;let [q,O]=price(x,y),ts=[];
 if(rank===15&&x.r===3){
   const t=price(kinds[2],y),u=price(kinds[3],kinds[4]),w=price(kinds[5],kinds[6]);
   if(t[0]+u[0]<q){q=t[0]+u[0];O=[t[1],u[1]];}
   if(w[0]<q){q=w[0];O=w[1];}
 }else if((rank===15&&x.r===5)||(rank===16&&x.r===6)){
   const t=price(x,kinds[1]);if(t[0]<q){q=t[0];O=t[1];}
 }else if(rank===16&&x.r===8){
   const t=price(kinds[0],kinds[0]),z=ceil(550n*t[0],1000n);
   if(z<q){q=z;O=t[1];} if(joint88<q){q=joint88;O=[323,500,-102,4];}
 }
 sums[rank]+=(x.r===y.r?1n:2n)*q;
 out.push([x.r,y.r,ceil(q*P,C).toString(),O]);
}
let high=0n;
for(const x of rr)for(const y of rr)if(x.r<=y.r&&x.r+y.r>=17)
 high+=(x.r===y.r?1n:2n)*price(x,y)[0];
console.log({out,Tail15:ceil(sums[15]*P,C).toString(),Tail16:ceil(sums[16]*P,C).toString(),Tail17P:ceil(high*P,C).toString(),Total:ceil((sums[15]+sums[16]+high)*P,C).toString()});
```
