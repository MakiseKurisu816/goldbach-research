# An actual positive rank 3–6 bank outside the .0425 square

**GPT and ZL.**

Original fixed-even N, native central symmetric weight, squarefree target units and original flat R, M=𝔖(N)J_N. On both actual arms choose the two smallest prime exponents >.033 with sum T≤.175 and require every remaining factor >N^.143. The two tags are unique: each is at most .175−.033=.142, strictly below every free factor. Require in addition at least one arm's actual least>.0425, and true ranks 3–6 on both arms. This is disjoint from the already selected whole .033–.0425 square, and lies within the actual total-rank≤12 part of its unselected high-high exterior. No prime/semiprime lies in this bank. Signed lower >.00015113M, directed receipt 151135372685485079739 at 10^24.

**Real rough mass.** Fix true outer tag products P,Q. The core n=PE,m=QF is exactly one compatible CRT line. In each finite angular box upper sums T,U use level exponent d=1−T−U−.0001 with both free forms .143-rough. True two-root singular normalization applies (common target residue merged and polynomial primes dividing P,Q produce relative 1+o). DHR lower, Diamond–Halberstam *A Higher-Dimensional Sieve Method*, Theorem 9.1 and Table 17.1 (DOI https://doi.org/10.1017/CBO9780511542909), gives
 M/(PQ)·[e^−2γ/.143²]·[1−(4.267*.143/d)^2]
whenever positive; use (s²f₂)'=2sF₂(s−1)≥2s above β₂<4.267 and actual compound CRT floor errors (ll N^{.9999+o(1)}) after summing P,Q. We apply positive radial weights retaining exactly original J_N. Ordinary Fourier or averaging a target is not used here.

**True upper on discarded free rank 5 or 6.** Free E has exponent Y=1−T+o(1), with the limiting upper .934 since both tags>.033. Seven free primes impossible, as 7*.143=1.001. For exactly j=5 or 6, use bounded genuine prime products E on fixed finite angular boxes, prime factors all >.143, ordinary relaxed PNT radial law and [Motohashi product BV, Theorems 1–2](https://www.jstage.jst.go.jp/article/pjab1945/52/6/52_6_273/_pdf). For each fixed left P, put the true opposite tag product Q and true one-dimensional sieve labels e into the actual combined modulus Qe, max (N/P)^{1/2}/log^B N by the level
 h=min((1−T)/2−U−.0001,3*.143).
Weighted maximal absolute BV pays the whole Q,e sum by divisor-bounded multiplicity; then ∑_P1/P is bounded, so uniform arbitrary logarithmic errors survive. Do not separately spend a Q count outside BV. On appropriate unit residues, sieve density per prime is 1/(ℓ−1) unless ℓ|N (there the new root is impossible because E true rough) and primes of P,Q are omitted, producing the same singular 𝔖(N). For h≥2*.143 use exact F(s)=2e^γ/s through 3. Otherwise weaken floor to h/2 and use F(2). Thus actual upper multiplier from the free F form in the normalization M/(PQ) is 2/h. Terminal E density for literal rank j has integral upper
 (J_j(Y)=(Y-j z)_+^{j-1}/[j!(j-1)! z^{j-1}(Y-(j-1) z)]),
 z=.143, applied only Y>jz. On true angular simplex this follows because product of j exponents at fixed sum Y is at least z^(j−1)(Y−(j−1)z) and the unordered shifted simplex measure is (Y−jz)^(j−1)/(j!(j−1)!). Thus subtract both orientations' true j=5,6 incidence, not its expected harmonic mass. Square-defects and target-unit corrections power-small. All extremes taken with Y left-tag lower endpoint and h both upper endpoints; J_j increasing Y. This leaves the literal ranks3–6 counts.

**Pointwise sign and price.** On ranks3–6 each R/w≥κ(T)=5760*.033²*.143³(1−T−3*.143). Terms for r3,4,5 are respectively at least 60a²Y(2Y²−1), 8a²z(Y−z)(60Y−30/Y), 2880a²z²(Y−2z) for a=.033, and each endpoint minimum above the κ maximum in this range. Rank six follows from f(0)≥1/2 and f''(0)≤0 and exact flat derivative convolution. Pick the κ lower for each true box. To preserve the disjoint high-high selection on at least one least>.0425, use ordered reciprocal harmonic h_>.0425(T)h_>.033(U)+h_(.033,.0425](T)h_>.0425(U), two disjoint conditions. For h_>a(T)=(1/T)log((T-a)/a), use lower log at T lower and denominator upper. For the band above .085, use (T^{-1}log[.0425(T-.033)/(.033(T-.0425))]), both using T upper since numerator log decreases. Below .085 it is h_>.033. Outward .0001 grid yields positive conditional lower on all 1,188,100 cells and the asserted receipt. Any further positive bank inside this exterior needs a genuine intersection check before adding.

```js

const E=10000n,Q=10n**24n,a=330n,b=425n,z=1430n;
const fl=(v,d)=>v/d,cl=(v,d)=>(v+d-1n)/d, min=(a,b)=>a<b?a:b;
const Fx=[1n];for(let j=1n;j<=8n;j++)Fx.push(Fx.at(-1)*j);
function lg(n,d){let l=0n;for(let j=1n;j<=19n;j+=2n)l+=fl(2n*Q*n**j,j*d**j);return l;}
const A=[];
for(let L=660n;L<1750n;L++){
 const H=L+1n,n=L-2n*a,d=L;
 const h=fl(lg(n,d),H), h1=L>=2n*b?fl(lg(L-2n*b,L),H):0n,
 h2=L<2n*b?h:fl(lg((b-a)*H,(a+b)*H-2n*a*b),H);
 const k=fl(Q*5760n*a*a*z**3n*(E-H-3n*z),E**6n);
 let U=0n,Y=E-L;
 for(let j=5n;j<=6n;j++)if(Y>j*z){U+=cl(Q*4n*E**2n*(Y-j*z)**(j-1n),Fx[j]*Fx[j-1n]*z**(j-1n)*(Y-(j-1n)*z));}
 A.push([H,fl(h*k,Q),fl(h1*k,Q),fl(h2*k,Q),U]);
}
let Sum=0n,ct=0; const beta=4267n;
for(let i=0;i<A.length;i++)for(let j=0;j<A.length;j++){
 const [u,wu,u1,u2,badU]=A[i],[v,wv,v1,v2,badV]=A[j],D=E-u-v-1n;
 const F=(1000n*D)**2n-(beta*z)**2n;
 if(F<=0n)continue;
 let q=fl(Q*F*315n*E*E,1000n*1000000n*D*D*z*z);
 q-=cl(badU,min(E-u-2n*v-2n,6n*z))+cl(badV,min(E-v-2n*u-2n,6n*z));
 if(q<=0n)continue;ct++;
 Sum+=fl((u1*wv+u2*v1)*q,Q*Q);
}
console.log({net:String(Sum),float:Number(Sum)/1e24,ct});

```

This is disjoint from the [complete .033–.0425 square](fixed-even-flat-paired-033-to-0425-square.md) before applying any tail estimate: at least one literal least factor lies strictly beyond .0425. Both factors have rank at most 6, so the selection never meets total-rank-at-least-15 rows. The exact replay was independently reproduced; no sign is asserted for the rest of the exterior.
