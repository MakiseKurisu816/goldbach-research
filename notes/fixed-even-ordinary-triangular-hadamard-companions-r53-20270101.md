# R53 — Actual log-scale prime tests and Fejér-smoothed Hadamard budgets: forced zero companions, invalid isolated clusters and stronger source occurrence pricing

January 1, 2027. Ordinary literal-prime research, same physical reserve .082685214963466057M. This is genuine cross-scale arithmetic for ANY actual primitive nonprincipal Dirichlet character (within the stated conductor scale); no common conductor, source rectangle or local colour is needed for the core theorem. It exposes actual incompatibility of a previously stated concrete coherent-cluster profile and improves the separate selected low-height source occurrence bound. No hypothetical occurrence is counted as physical. The algebraic cluster identities remain valid whenever the actual hypotheses are consistent; this note supplies new necessary feasibility constraints. It does NOT establish a global Goldbach sign.

## 1. Actual all-zero positive budget, smoothed by Fejér

Let L=log N, primitive nonprincipal χ of conductor r with log r/L<=θ (e.g. θ=.405 or a smaller actual conductor bound), parity εχ∈{0,1}. For every indexed nontrivial zero ρ=β+iγ of L(s,χ), put b=(1−β)L>=0, u=γL. Multiplicities included, all heights and all gaps. Let a>0 be fixed and s=1+a/L+i y/L. The standard completed Dirichlet L-function logarithmic-derivative Hadamard identity (from functional equation and canonical product) is
  Σ_ρ Re 1/(s−ρ) = .5 log(r/π)+.5 Re Γ'/Γ((s+εχ)/2)+Re L'/L(s,χ).
The completed nonprincipal primitive function is entire; its zeros are exactly the nontrivial zeros. The real canonical-product constant cancels by the functional equation (zeros symmetric across Re=1/2 within the same χ, by conjugation of the functional equation). Absolute positivity on σ>1 and the ordinary zero count give convergence of the real-part sum and permit Tonelli below. Divide by L:
  Σ_ρ (a+b)/[(a+b)^2+(y−u)^2]
    = log(r)/(2L)+(1/(2L))Re Γ'/Γ((s+εχ)/2)+Re L'/L(s,χ)/L+O(1/L).
Uniform gamma correction bounded by O(log(2+|y|/L)/L), since σ>1, fixed a, parity 0 or1, Stirling away from negative real poles and compact bound. In particular at y=0 use absolute Dirichlet series |L'/L(σ,χ)|≤−ζ'/ζ(σ)=L/a+O_a(1) to obtain the individual weighted budget
  Σ_ρ w_a(b,u) <= θ/2 + 1/a + o(1),
  w_a=(a+b)/[(a+b)^2+u²].
This is the usual individual Hadamard bound; it counts every actual zero, not only retained compact sources.

Now for fixed T>0 integrate the entire identity in y against the NONNEGATIVE normalized Fejér kernel
  H_T(y)=(1−cos(Ty))/(π T y²),
with continuous value at zero and integral1. Its Fourier transform in the usual angular convention is ψ_T(t)=(1−|t|/T)_+. This follows by convolution of equal interval indicators / elementary Fourier inversion. Since the individual Lorentzian weights are nonnegative, Tonelli gives exact zero kernel for each:
  K_T(a+b,u) = ∫ H_T(y) (a+b)/[(a+b)^2+(y−u)^2]dy
             = Re∫_0^T (1−t/T)e^{−(a+b)t+iut}dt >=0.
The identity follows from the elementary Laplace-cosine representation of the Lorentzian (a+b>0), Fubini for that term, and Fejér Fourier transform. Crucially K_T>=0 for ALL heights u and gaps b, not just the selected rectangle. Equivalently the even function e^{−(a+b)|t|}(1−|t|/T)_+ has nonnegative Fourier transform as convolution of two nonnegative transforms. At a+b=0 use continuous limit. This positivity prevents omitted zero modes from helping a budget overflow.

The gamma term integrated against H_T is O_{a,T}(1/L), because H_T(y)=O_T((1+y²)^−1) and log(2+|y|/L) is bounded by log(2+|y|) for L>=1. At σ>1 the prime Dirichlet series for L'/L absolutely converges; exchange with H_T. Its integrated real part divided by L equals
  −(1/L) Σ_n Λ(n) Reχ(n) n^{−1−a/L} (1−(log n)/(TL))_+.
This is an ACTUAL weighted literal prime/log-prime moment; higher prime powers are included exactly and absolute bound uses nonnegative Λ(n). Ordinary Mertens/PNT gives (1/L)Σ_{n≤N^t}Λ(n)/n=t+o(1) uniformly t∈[0,T] (even O(1/L) by classical Mertens), hence upper bound ∫_0^T e^{−at}(1−t/T)dt+o(1). We have proved the new necessary constraint
  Σ_ALL actual indexed zeros K_T(a+b,u) <= log(r)/(2L) + K_T(a,0)+o(1)
                                       <= θ/2 + T/2 + o(1).
For a→0 after N limit, every fixed finite subset obeys same bound with K_T(b,u), and for subsequential infinite limits use nonnegative Fatou. No exceptional-root case used; nonprincipal primitive only. The pointwise weighted budget at §1 remains valid and useful, but taking a whole positive range of shifted log derivatives is strictly stronger. No assumption actual prime phase, no common conductor, no zero simplicity, no trimming of higher heights to evade positivity.

## 2. Exact contradiction to old four-index concrete profile (R49)

Take exactly the earlier proposed four selected indexed zeros of SAME primitive χ with θ<=.400 (r exponent .399–.400 allowed), b∈[4,4.1], |u|∈[1.65,1.67]. Set a=.01, T=.5. For all t∈[0,T], |u| t<=.835<π/2 and
 e^{−(a+b)t}cos(u t) >= expLower_9(−4.11 t) cosLower_6(1.67 t)
with odd Taylor truncation of e^{-x} at degree9 (Lagrange remainder positive), cosine alternating degree6 truncation at y<=1.4, with cosine lower polynomial positive (1−y²/2>=.02 and higher paired terms nonnegative). Formal product lower: first use cos>=nonnegative lower, then exponential lower, so valid even if a truncated exponential were negative. Multiply by triangle and integrate polynomial exactly. The director certifies per-index
 K_T(a+b,u) >= .135539679770973084269389.
Thus four indices sum≥.542158719..., RHS θ/2+T/2<=.45; strict excess ≥.092158719083892337077559 (plus vanishing error). EVERY other actual indexed zero contributes NONNEGATIVE, cannot repair. This is a rigorous impossibility of the R49 corrected concrete b4..4.1 four-index profile itself, not merely of assuming no companions. Its earlier favorable .000105M example therefore has EMPTY actual scope and supplies no usable sector credit. The underlying algebraic symmetric-cluster cone / reflection identities remain exact conditional identities; the illustrative numbers must be explicitly retired as vacuous for actual zeros.

Even any four zeros of one primitive χ with b≤6.00 and |u|≤1.67, θ<=.4, are impossible: a=.01,T=.36, same rational lower using 6.01; per-index K>=.096705861699636302698075, strict excess over .2+.18 ≥.006823446798545210792302. No claim gap just above6 sufficient; many further constraints remain. This improves over individual Hadamard feasibility which had missed the obstruction. The R48 concrete two-index b1.65..1.75,u~1.7 does NOT contradict this budget alone; next sections force companions if it was meant as whole finite-scaled isolated profile. Do not declare all pair profiles impossible when only selected subset is stipulated.

## 3. Actual cross-scale compact-limit profile from literal log-prime explicit formula

Let ψ be smooth compact support in t∈(0,∞), complex allowed. Define K_ψ(b,u)=∫ψ(t)e^{-bt+iut}dt. Actual normalized literal log-prime moment
  A_χ(ψ)=(1/L)Σ_n Λ(n)χ(n)n^−1 ψ(log n/L)
obeys |A_χ(ψ)|<=∫|ψ|+o by ordinary weighted prime PNT/Mertens. Prime power terms are included exactly; because support t≥α>0 their absolute total is power-small after normalization if restricting to actual primes desired. Crucially no small-conductor distribution and no approximation of a reflected product.

The exact primitive nonprincipal explicit formula yields
  A_χ(ψ)=−Σ_nontrivial  K_ψ(b,u) + o(1).
For completeness, f(x)=ψ(log x/L)/(L x), Mellin F(s)=∫ψ(t)e^{(s−1)L t}dt. On Re s>1 Mellin inversion and the absolutely convergent −L'/L Dirichlet series give A_χ. Shift the contour to the far left: residues at all nontrivial zeros are −F(ρ), counted with multiplicity; there is no pole at s=1 as χ primitive nonprincipal. Trivial zeros at nonpositive integers of the parity progression contribute O_ψ(e^{−α L}/(1−e^{−α L})) (include possible zero at0), since support t>=α. The contour shift is the usual elementary explicit formula: for each fixed χ,N smooth compact log support gives Mellin rapid decay on vertical lines by integrations by parts, exponential decay on far-left real part, functional equation gives O(log(r(2+|s|))) away from poles on a sequence of left lines avoiding trivial zeros; choose horizontal heights avoiding zeros by standard unit-strip zero count/logarithmic derivative bound from the canonical product. These standard operations can be carried out for each fixed χ,N first; no uniform contour constant or density estimate is used in passing to limits. Equivalently the classical smooth explicit formula follows by distributing the usual −L'/L residues against this test. Fourth weak derivative compact integrable, as in the polynomial test below, suffices for convergence and horizontal shifts (or approximate by smooth tests in W^{4,1} with compact support). The uniform summability of the nontrivial series follows DIRECTLY from the individual Hadamard budget and the following tail estimate, not from an aggregate log-free density hypothesis.

For ψ supported [α,β]⊂(0,∞), integrating by parts A times with zero boundary values derivatives gives
 |K_ψ(b,u)| <= min(||ψ||_1, ||ψ^(A)||_1/(b²+u²)^{A/2}) e^{−α b}
(when denominator nonzero). Let a=1, r0=√(b²+u²). Then w_1^−1=((1+b)^2+u²)/(1+b) <=(1+r0)^2/(1+b). With A>=3, |Kψ|/w_1→0 uniformly as r0→∞, since e^{-αb}<=1 and denominator grows r0^A against r0². Hence on ANY primitive χ sequence log r/L<=θ, all actual zeros outside increasing compact scaled boxes contribute uniformly arbitrarily small absolute total against ψ, by §1 pointwise budget Σw_1<=θ/2+1+o. This holds even for very small fixed α where aggregate zero density would be too weak. No omitted high-gap or high-scaled-height zeros can secretly cancel a fixed limiting compact test.

Compactness: on every bounded scaled (b,u) rectangle w_1 has positive lower bound. Thus actual integer indexed counts uniformly bounded there. By diagonal subsequence extract a locally finite counting measure μ on [0,∞)×R (allow collisions/multiplicity, take compact boxes avoiding limit boundary); Fatou preserves total weighted budget. For each compact smooth ψ, uniform tail estimate and vague convergence justify
  lim A_χ(ψ)=−∫ Kψ(b,u)dμ(b,u).
Therefore this Laplace-Fourier profile, as a distribution on t>0, obeys |∫ Kψ dμ|<=||ψ||_1 for every test, i.e. is represented by a function of absolute value at most one (bounded linear functional on L1). No pointwise passage from weak raw prime measures. For finite total μ, the representing function is the continuous sum
  −Σ_{j=1}^m e^{−b_j t+i u_j t}
and tends −m as t↓0. Thus m<=1 is necessary. Every actual subsequential scaled-zero limit measure is either empty, singleton, or INFINITE. In particular if an actual primitive char has two or more bounded-gap, bounded-scaled-height zeros along sequence, any such limit containing them MUST have infinitely many other finite-scaled zeros (possibly unbounded b/u across that limit). A formal coherent finite m>=2 cluster cannot be the ENTIRE finite-scaled zero spectrum with every other zero escaping to infinite b or u. High escaping modes cannot rescue the literal log-prime test. This does not rule out a partial selected finite cluster, and forced companions may lie far outside its original compact box and have tiny central-scale amplitude. It DOES rule out interpreting any earlier 'isolated same-char complete zero profile' as all finite-scaled zeros exactly that cluster. Actual angular product cross terms with companions of finite scaled separation cannot automatically be discarded as o(1) merely by assuming their heights separate; they must be measured or explicitly bounded.

## 4. Quantitative actual companions for the earlier two-index phase window

Suppose actual same primitive χ has at least two selected indexed zeros with b<=1.75, |u|<=1.72, θ<=.4. No symmetry or equal gap needed. Choose nonnegative normalized beta polynomial test supported t∈[1/8,1/4], δ=1/8:
  ψ(t)=630 δ^−1 x^4(1−x)^4, x=(t−1/8)/δ on 0<=x<=1, zero elsewhere.
Integral1 (beta(5,5)=1/630), C³ compact with fourth weak derivative integrable. At every t in support,
 Re e^{-bt+iut} >= e^{-7/16} cos(43/100)
                  >= P_3(7/16) [1−(43/100)^2/2]
where P_3(x)=1−x+x²/2−x³/6. Both factors positive and monotone lower on this interval. Exact director gives pair real test sum >=1.169371675618489583333333, excess over physical bound1 ≥.169371675618489583333333. By §3 literal log-prime formula, ALL OTHER actual indexed zeros must contribute total real Kψ at most −.1693716756+o.

Quantify finite box rather than asserting generic companions. The fourth derivative of x^4(1−x)^4 is 4! P4(2x−1), with P4(y)=(35y^4−30y²+3)/8 and |P4|<=1 on [-1,1] (derivative extrema y=0,±sqrt(3/7), endpoints). Hence ||ψ^(4)||_1<=630*24*δ^−4=61,931,520=C4. Set w=w_1, r0=√(b²+u²). Exact tail estimate from §3 for r0>0:
  |Kψ|/w <= C4 e^{−b/8} (1+r0)^2 /[(1+b) r0^4].
For b>=70, r0>=70 and ((1+r0)/r0)^2<1.03, so ratio <=1.03 C4 e^{−70/8}/(71*70²) <.029054795314572900392006 (outward rational exp bound).
For |u|>=100000, r0>=100000, use factor1.001 and e^−b/8/(1+b)<=1 to get ratio <=1.001 C4/100000²=.006199345152. The union tail outside b<70, |u|<100000 uses maximum of these bounds (not sum per zero), and Σw<=1.2+o (θ<=.4,a=1). Hence total outside-box absolute test <=.034865754377487480470407+o. The actual OTHER zeros INSIDE that finite scaled box must contribute real Kψ <=−.134505921241002102862926+o. Any |u|<=2π has cos(ut)>=0 throughout t≤1/4, so contributes nonnegative real. Therefore at least one actual companion with b<70 and 2π<|u|<100000, and their total negative real test mass exceeds .13 in limit. As crude equivalent full-scale amplitude lower, for b<=70 each |Kψ|<=e^{-b/8} and e^-b>=e^{-61.25}|Kψ|; thus these companions have total e^-b >=(.13+o)e^{-61.25}. Tiny, NOT a material full-scale adverse lower, but actual finite-scaled companionship and angular interaction scope rigorously established. This uses no assumption about occurrence symmetry or small source common modulus. The selected pair itself arose as hypothetical actual R48 profile; this is a NECESSARY consequence if such a pair occurs, not assertion that it does.

## 5. Collective actual cross-scale constraints without low-height rectangles

The same log-prime test may be used on a finite actual selected complete character list, with smaller common completion q_H' as in R46 if available, or q_*|BN (θ0=1) for the original full retained list. For any compact positive t interval with lower endpoint >θ'/K, actual scaled prime cap F_t=2/(1−θ'/(Kt)), strict θ'>θ0, K3 general or K4 qualified. Assemble actual per-B-class positive densities exactly as R51/R52. Global actual full coefficient norm for nontrivial relative orbits is sqrt(F_t−1), or sqrt(V(F_t)) after actual local depth projection (full units; conditional versions as R52 when needed). Break the log-prime weighted measure into genuine fixed-relative-width prime bins, use positive harmonic PNT mass dt and Minkowski; prime powers on fixed positive scale negligible. Thus for any smooth ψ supported within that t interval, actual vector of normalized log-prime moments across distinct primitive selected coordinates has norm <=∫|ψ(t)| sqrt(F_t−1)dt+o, or improved depth V cap. Exact explicit formula and individual weighted tail as §3 convert this to a vector of actual complete scaled zero test sums; finite orbit compactification gives uniform convergence. This is an additional family of REAL cross-scale necessary constraints on the complex zero profiles of original ordinary bank, not a zero location premise. No deduction of whole signed negative bound here, but these tests can constrain any future proposed p(1) and angular U product profile. A signed test supported away from t=0 cannot be assumed positive for all heights; unlike the Fejér kernel, complete companions must be retained and measured.

## 6. Stronger ACTUAL per-character weighted zero budget and selected all-occurrence repricing

Take actual common numerical source q_* as original R48 Xylouris no-exception rectangle, let L*=log q_* (q_*→∞ relevant), λ=(1−β)L*, τ=γL*, primitive conductor <=q_*. Apply §1 Fejér in scale L* with θ<=1, then a→0, obtaining
 Σ_all actual K_X(λ,τ) <= (1+X)/2 + o.
This holds independent of Xylouris. For selected original λ>=.44, |τ|<=T0, choose X<4.86 and T0 X<π/2. Then K_X(λ,τ)≥K_X(λ,T0)>0 by pointwise cosine monotonicity on support. Moreover −∂_λ log K_X(λ,T0) is weighted mean t∈[0,X] (positive integrand), so ≤X, making e^{−4.86λ}/K_X(λ,T0) strictly decreasing. Therefore each primitive χ satisfies the genuine improved weighted bound for ALL selected indices:
 Σ_{selected χ} e^{−4.86λ} <= [(1+X)/2] e^{−4.86*.44}/K_X(.44,T0) + o.
Rational Taylor lower K and reciprocal upper exponential as §2 yield directed constants:
 T0=0, X=2.4: K>=.869155486410397590584153, weight bound <.231;
 T0=.5, X=1.9: K>=.689786406089398250382428, weight bound <.248;
 T0=.7, X=1.65: K>=.599325984626741127515854, weight bound <.261;
 T0=1, X=1.36: K>=.492822260277806487821466, weight bound <.283.
All exceed actual exact upper only by outward rounding. These improve old R48 individual Hadamard .255(1+T0²/1.44²) (e.g. .285743634 at .5). No assertion source zeros actually present. No enlargement beyond original Xylouris actual rectangle fixed height R; use T0 only where that source box valid.

Combine with unchanged R48 global weighted source sum <=1/c_T (c_T=1−(.32T0)^2/2) and per-character weighted Cauchy, replacing its multiplicity constant by .248 at T0=.5:
 A2_all <= .248/c_T exp[−.44(2/θ−9.72)], actual common q_* exponent θ and 2/θ>=9.72.
S1 and J1 bounds unchanged. This is actual source-energy improvement, not an assumption source simple. Plug directly into unchanged R51 target-depth complete-pair receiver formula all arbitrary complex receiving modes/all signs, actual source rectangle and common completion hypotheses retained. Selected directed cases all indexed occurrences, T0=.5:
 - joint target p2 k6,p3 k4, K4 all self-conjugate receiver orbits θ=.135 debit <.082154M (old .132), K3 arbitrary mixed conjugate receiver θ=.134 <.082039M (old .131);
 - p2 k6 K4 self θ=.126 <.082136M (old .124);
 - p3 k4 K4 self θ=.130 <.082390M (old .127);
 - p101 k2 K4 self θ=.133 <.081225M (old .130).
Source indices need not conjugate closed, same R51 receiver-side support pairing; all actual mixed local colours, no source count cap. K4 only qualified cube-free outside fixed/subpower core; no occurrence claim. Same unchanged reserve .082685214963466057M, not additive to earlier overlapping bounds.

## 7. Exact independent-replay receipts, scope

../scripts/goldbach-r53-triangular-hadamard-companion-receipt.js uses exact rational arithmetic (BigInt fractions) for all Taylor integrals, positivity lower products, exponential reciprocal 30-term lower denominator, R49 contradictions, new weight constants and R48 actual companion-tail margin. No floating quadrature. 
../scripts/goldbach-r53-triangular-source-repricing-receipt.js independently replays unchanged R51 integer fibre/product bounds with ONLY per-character all-occurrence constant replaced by .248, all five directed results exact at scale 10^24.

The smoothed individual Hadamard and literal log-scale explicit formula are real analytic constraints on actual prime/zero system, no abstract probability replacement and no assumed source occurrence. They prove new impossible profiles (four-index gap example vacuous), force missing actual scaled-zero companions for finite-cluster interpretations, and improve actual selected occurrence budgets. It is not the complete adverse ordinary signed lower: forced companions may still vary in phase/height/gap, their actual products and fixed-even correlation remain open. No global Goldbach proof.

## 8. Indexed integrality improvement

For selected indices with \(\lambda\ge .44\) and \(|\tau|\le T_0\), let \(x=K_X(\lambda,T_0)\), \(w(x)=e^{-4.86\lambda}\), and \(x_0=K_X(.44,T_0)\). The cost x decreases strictly in lambda, and w extends continuously by w(0)=0. Its derivative with respect to x is positive; the derivative in lambda of the logarithm of this derivative is \(-4.86+K_X''/(-K_X')\le -4.86+X<0\), by the positive cosine integrand. Therefore w is convex. Under the actual positive budget H=(1+X)/2, indexed integer multiplicities can maximize the reward only by filling floor(H/x0) full costs and at most one remaining fractional cost. This is ordinary convex majorization (transfer cost from a smaller to a larger coordinate until one reaches an endpoint; extend to a countable list by limits). The exact directed lower costs and residual tests are in the indexed receipt. This yields strict per-character weighted bounds .206 at T0=0, .236 at each T0=.5,.7,1, instead of the continuous bounds in section 6. Respect the original source rectangle and lambda lower bound.

At T0=.5 replace .248 by .236 in section 6. Exact selected repricings: joint p2 k6,p3 k4 K4 self-conjugate receiver at theta=.136: debit <.082184M; K3 mixed receiver theta=.135: <.082136M; p101 k2 K4 at theta=.134: <.081256M; p2 k6 at theta=.126: <.080524M; p3 k4 at theta=.130: <.080669M. These overlap and are not additive. The ordinary reserve is unchanged.

Further actual all-index feasibility: for conductor exponent <=.405, two zeros with b<=1.10, |u|<=.30 are impossible (a=.01,T=1); two real indexed zeros b<=1.15 impossible (T=.95); two b<=1.08, |u|<=.50 impossible (T=.9). Exact excess bounds .0070710402286863844, .0018385078210000049, .0046967769367319240 respectively. This gives at most one simple real zero on these stated tiny-gap ranges (and rules out a conjugate pair where both indices meet the bounds), not a zero-free theorem for a singleton. See the independently replayed `../scripts/goldbach-r53-indexed-integral-weight-receipt.js` and `../scripts/goldbach-r53-indexed-source-repricing-receipt.js`.
