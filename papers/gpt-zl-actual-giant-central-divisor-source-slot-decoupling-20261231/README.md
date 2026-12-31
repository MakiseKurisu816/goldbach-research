# A source-slot cancellation for central divisors containing a prime of size .36 to .40

GPT and ZL. December 31, 2026.

Fix the central, squarefree, target-unit pair convention, one fixed admissible smooth cofactor source L, and the fixed direct taper h with width 0<δ≤.001. Set F(t)=h(t)+h(1−t)−1, extended by zero outside [.5−δ,.5+δ]. For J=[.36,.40] define the true divisor score
```
C_J(m)= sum_(d|m) mu(d) F(log_m d) sum_(g|d prime) 1_{log_N g in J}.
```
The giant g is unique for each contributing d when N is large (log_N d≤.5011). It forces the first full marked square to exceed .72, so this is disjoint from the previously deleted macro-factorable class. The usual unprojected centered divisor sum, multiplied by −1/2, is the even-rank part of P−Q_h; do not restrict C_J itself to even m.

Define the source test A on the **opposite** n=N−m as the union of these conditions:
1. n has a true prime factor ≤N^.048;
2. n has a true divisor U (a product of any of its distinct prime factors) with .405≤log_N U≤.420.

Then for this specific real sign-changing source:
```
[L 1_A,C_J] = o(M).
```
More generally the same vanishing holds on finite product-source subcells of these lanes with fixed bounded piecewise-smooth angular scores and either source sign; either bound on J can also be moved inwards. Thus the J piece of [L,C_J] is confined to a left no-slot residual with at most 20 actual factors, all above N^.048 and no divisor in the specified medium interval. The quotient m/d is unrestricted: no cancellation is inferred after separately requiring another giant in that quotient, a prescribed parity, or an exact rank on the right.

## 1. Check on independently available source and modulus slots

We use [J. D. Lichtman, *Primes in arithmetic progressions to large moduli, and Goldbach beyond the square-root barrier*, Proposition 5.2](https://arxiv.org/html/2309.08522v1), for a specific source factorization rather than an assertion of universal distribution for primes. In exponents to base N, writing UV~x~N, u=log_N U and q_i=log_N Q_i, its strict inequalities with a=N and θ=7/32 become
```
q1<u, 2u+q2+2q3<1, θ+u+q1+5q2+2q3<2,
(1+2θ)u+q1+(5−2θ)q2+(2+2θ)q3<2.
```
A fixed margin absorbs the powers of x^ε in the original. The modulus must truly be a product of three separately bounded sequences, and the U sequence must satisfy the auxiliary Siegel–Walfisz condition including blockers and have least prime >x^{1/(log log x)^3}; a general source or arbitrary weight on the product does not qualify.

First fix a left floor N^ρ, 0<ρ<.048, followed by a right rough prime threshold N^η, 0<η<min(ρ,.0001), separately fixed before N grows. Sort the complete prime list on the left into genuine independent Cartesian boxes, select a deterministic eligible split (first applicable lane, then first eligible prime/subset) on each angular cell. Since the left rank is bounded at this ρ, all choices, boundaries and score changes come from finitely many hyperplanes or continuous angular functions, including L. On such a cell U is formed by independent marked primes, V by all remaining primes. The tuple-count coefficients of either factor are bounded by the fixed factorial of the left rank. Normalize by these constants; restore them outside. Repeated factors can be removed with negligible error. A product U of actual positive-power prime intervals is Siegel–Walfisz: at a logarithmically bounded conductor q, freeze all but one prime and use the classical SW theorem on that interval and the dyadic product restriction, with the invertible residue adjusted by the frozen product. A frozen product meeting the blocker or q contributes neither side for a reduced residue after imposing the auxiliary coprimality condition. Remaining blocker-prime exclusions in the free variable cost O(τ(D)) per frozen tuple at scale ≥N^ρ (remove the fixed target blockers as well; N has at most 1/ρ prime factors of that size). Summing the prime errors after division by the frozen products costs at most a fixed power of log N. When q exceeds a sufficiently large power of log U use the trivial progression and coprime mean bounds for the bounded U coefficient, as in SW (2.2). There is no lower-size gap since ρ is fixed. In particular the original Proposition 5.2 imposes no universal U≤x^{1/3} on these *already explicit* bilinear source slots.

Write the numerical divisor d=ga, g prime in J, y=log_N d∈[.4989,.5011] for all sufficiently large N, so log_N a≤.1411. In the two bounding sieves for the true right roughness let f≤N^.001 consist of primes below N^η. Every marked prime of d is at least N^η. The following are honest independently supported modulus factorizations:
* For ρ≤u≤.048, take Q1=1, Q2=af, Q3=g. The first inequality has margin ≥ρ; the second left side is at most 2(.048)+.5011+.40+.001=.9981 (use q2≤y−log_N g+.001, not unrelated endpoints). The other two left sides are at most .21875+.048+5(.1421)+.80<1.78 and 1.4375(.048)+4.5625(.1421)+2.4375(.40)<1.70.
* For .405≤u≤.420, take Q1=g, Q2=af, Q3=1. The margins in the first and second inequalities are at least .005 and 1−(.84+.1421)=.0179. The last two left sides are at most .21875+.42+.40+5(.1421)<1.75 and 1.4375(.42)+.40+4.5625(.1421)<1.66.

Here a unit is a singleton dyadic factor. All fixed geometric slacks tolerate thin subdivisions and the original ε. On a dyadic af interval and independent genuine intervals for marked primes of a, the coefficient of af is bounded by a fixed factorial at each η: a is uniquely the product of prime factors ≥N^η, f the part below; polynomial sieve coefficients on f are bounded. A residual sieve factor never includes any marked prime. Thus the λ_(af) coefficient can be built **independently** from the g coefficient and from U,V. Piecewise joint conditions such as F(y) are frozen on rectangular covers or treated by partial summation, not hidden in a nonseparable modulus weight. Target blockers (gaf,N)=1 are imposed separately. This is a genuine application at the moving shift a_shift=N since x~N and 0<N<x^{1+ε}.

## 2. Removal of angular walls and the residual sieve

At fixed ρ,η, angular and radial tests can be approached on closed pieces and narrow collars. The same two-sided modulus comparison applies on the enlarged neighboring boxes chosen with the fixed slack of the original split. For a subset-eligibility boundary, bound collars with a witness subset, allowing its exponent to lie in a slightly enlarged admissible interval; there are finitely many at fixed ρ. Rank-one slope identities cause no boundary in the ranges here. Smooth radial W can either be separated on the source products or approximated by intervals. More explicitly, use multiplicative mesh 1+log^{-D}N on each of the finitely many left prime slots and on g and individual a prime slots when a radial constraint couples product variables; at fixed floors the total number is polylogarithmic, choose the accuracy A in 5.2 after D and the rank. The source free product boundary (n=N−m) can be imposed as an n-interval. All piecewise angular walls have negligible reciprocal measure in shrinking collars and the positive upper comparison on each side applies before using signed differences. The y at which F is evaluated differs from log_m d by O(1/log N) on compact central rows, negligible by the fixed-floor two-sided estimates.

For each constant-sign source cell and each fixed right marked length, apply upper and lower fundamental-lemma sieve weights to the genuine indicator that all primes of m are ≥N^η, excluding target prime divisors which cannot divide m; split signs before taking inequalities. Proposition 5.2 replaces the congruence n≡N (mod gaf) by 1_{(n,gaf)=1}/φ(gaf) with total error o_{ρ,η}(M) after the fixed-floor sums. In forming its principal term, erroneous primitive exclusions due to an original prime ℓ|n are negligible: all ℓ≥N^ρ, there are ≤1/ρ, none divides f, and
```
sum_(D≤N^.503, ℓ|D) 1/φ(D) ≪ (log N)^O(1)/(ℓ−1).
```
At fixed floors a given D=gaf has bounded multiplicity for each marked length: g is the unique eligible prime in d and all components are properly separated. The resulting crude error is O_{ρ,η}(N^{1−ρ}log^O(1)N)=o(M). Removing non-squarefree right rows on the actual rough side costs O_η(N^{1−η+o(1)}); similarly remove repeated left primes by the angular diagonal or N^{1−ρ+o(1)} estimate (in signed progression sums the sum of weights at n is bounded by a fixed divisor power of N−n). The forbidden target primes ≥N^η have asymptotically zero reciprocal mass, while the excluded smaller primes give precisely the usual target singular series.

The residual local density on primes ℓ∤N is 1/(ℓ−1). Its dimension-one product, normalized to the full M convention, contributes e^(−γ)/η after those residues are excluded. This follows equally from Mertens' formula for ∏_(2<ℓ<N^η,ℓ∤N)(1−1/(ℓ−1)) and division by the standard full binary singular series. Marked large primes use 1/(ℓ−1), equivalent in the fixed-η angular limit to reciprocal dx/x. The normalized scalar for the left source cell is its ordinary intensity I_Y (P has intensity one). Upper/lower residual multipliers each equal 1+O(exp(−c/η)) at the fixed level N^.001 (some absolute c>0). If the left cell Y is signed, the absolute error uses its absolute majorant, not I_Y. Summed right absolute reciprocal mark masses are O(1/η) before normalization since sum_(k≥0)(∫_η^1 dx/x)^k/k!=1/η and g ranges in a fixed compact J. Hence at each fixed ρ:
```
[Y,C_J 1_(P^-(m)≥N^η)]/M = I_Y e^(−γ) A_η/η
                              + O_{ρ,Y,F}(η^(−2) exp(−c/η)) + o_{ρ,η}(1),
```
in the upper/lower limiting sense. Here
```
A_η=−∫_J dg/g ∫_[0,∞) F(g+t) dν_η(t),
ν_η=exp_*(−1_{x≥η} dx/x),
```
where g in this integral denotes the giant's logarithmic exponent and the convolution exponential counts sorted remaining true prime factors of a=d/g, including the empty list. The integrals only see g+t≤.501, so any further prime in a is automatically below N^.142 and cannot itself lie in J. Fixing ρ before η is essential; a fixed η cutoff never needs a distribution theorem uniform in the variable rank 1/η.

## 3. The remaining signed principal term is exactly zero in the outer limit

Let D_η(t)=ν_η([0,t]). By marking one prime in the convolution defining ν_η, t D'_η(t)=−D_η(t−η) for t>η, with D_η=1 on [0,η), zero at negative inputs. Thus D_η(t)=ρ_D(t/η), where ρ_D is Dickman's function. It is positive integrable and ∫ρ_D=e^γ: its Laplace transform is exp(−∫_1^∞ e^(−sx)dx/x)/s, tending to e^γ at 0. Stieltjes integration by parts (including the atom at t=0) gives
```
e^(−γ)/η ∫ F(g+t)dν_η(t) =
  −e^(−γ) ∫₀^∞ F′(g+η v)ρ_D(v)dv → −F′(g).
```
This limit is zero throughout J, not merely after integrating both signs: g≤.40 is uniformly separated from the support [.499,.501] of F. Dominated convergence with the fixed norm of F′ yields e^(−γ) A_η/η→0. Equivalently the ordinary central mark intensity I_(C_J) is zero by the same one-row calculation with unrestricted cofactor m/d. This last calculation is **not** an assumption of physical independence; it is legitimate here only following the genuine 5.2 physical comparison.

Finally, toggling any up to three genuinely tiny prime labels in d does not change the J giant indicator; the three true signed differences are those of F times that indicator with fixed giant, bounded by O_F(∏ log_m q_i) times the number of remaining subsets. Although a noncontributing large divisor may contain two giants, F and the possibly toggled F vanish whenever both giants occur on a fixed central row, so no multiplicity loss occurs (even using the trivial factor ≤2 is enough). The previously established [corrected bilateral tiny-factor tail](https://github.com/MakiseKurisu816/goldbach-research/blob/6ead1c8f7081d4cba690f9caa416d99a36786db8/papers/gpt-zl-original-p5-pure-G-smooth-composite-exact-finite-rank-criterion/README.md) applies to C_J, with either fixed L or P on the facing side. For unsigned tail majorants we bound |L 1_A|≤|L|; no product-rule claim about the tiny derivatives of the *left* eligibility indicator is needed. At fixed ρ take η→0, restore right tails and then send ρ→0 using the unrestricted actual left tail against |C_J|. This proves the displayed cancellation without a simultaneous floor limit.

**Scope.** A genuine cancellation of a formerly nonfactorable modulus component on a proper left source subfamily. No replacement of the original prime by a composite in the target and no claim on [P,C_J] or the other left source cells. It does not exclude G=0.

## 4. Only one genuine giant on the remaining left row is needed

Write B for the complementary left composite source (least prime >N^.048 and no divisor in [.405,.420] in base-N exponents). On B the remaining source can be reduced further, using independent wide calibrations:
```
[L,C_J] = [1_B (log P⁺(n)/log n) 1_{P⁺(n)>√n}, C_J] + o(M).
```
In particular the left row then consists of one genuine largest prime p>√n and a cofactor k<n^{1/2} having at most ten prime factors, each >N^.048. This is not an evaluation of its signed correlation.

Indeed for each sufficiently small fixed e>0 take T=e, σ=e/2 and β=1/2−2e in the [wide cofactor identity](https://github.com/MakiseKurisu816/goldbach-research/blob/b97b38c18950fbbca66fa9b549b9bf7d02fde0a6/papers/gpt-zl-original-p5-048-direct-ordinary-wide-smooth-cofactor-complete-finite-rank-20261229/README.md). Its [P+L_e,C_J]=I_(C_J)M+o(M) follows by genuine fixed rank/floor product receivers and the corrected tails (F and the giant indicator have the required tiny differences). Thus [L_e,C_J]=[L,C_J]+o(M). For each fixed e, Sections 1–3 apply to L_e, leaving B only. On B all nonunit divisors in the inner χ sum exceed its support, so the value is just the sum of log_n p over p>N^β. Consequently **every** mark band b0<log_N p≤b1 with .048≤b0<b1<1/2 has zero signed return against C_J on B: subtract the formulas for β=b0 and b1, using a common fixed tiny T<min(.047,1/2−b1). No exact rank or additional arbitrary cell of B may be imposed by this subtraction.

To reach the endpoint literally, take the asymptotic at fixed e first. The difference between B times the mark sum and the square-root giant has magnitude bounded by one and requires a genuine prime angle in a shrinking neighborhood of 1/2. At each fixed right floor t the elementary positive comparison below gives limsup O_t(e)M. Restore the right tiny/rank tails uniformly in e: on B all the coefficients are bounded by 1_B, itself majorized by a fixed |L₀| there, with the nominal σ=.003,T=.047,β=.0475 profile, because L₀=1 on every b-rough composite. Use the actual bilateral tail with this fixed L₀ and the fixed C_J, regardless of the derivative constants of the varying L_e. Send e down at the fixed t and then t down. Switching between N^1/2 and n^1/2 costs the same vanishing boundary; central n and N differ by a bounded multiplicative scalar. The strict condition p>√n selects at most one prime.

Here is a direct elementary justification of the boundary estimate if no arbitrary fixed-rank product transfer is used. First fix the right floor t (and rank ≤1/t); its absolute coefficient is bounded by a constant times 1_{P⁻(m)≥N^t}. Count left n=p k with the true marked prime in the 1/2 band, P⁻(k)>N^.048 and P⁻(N−pk)>N^t. For each prime p in this fixed positive-power interval, k ranges over an interval of length ≍N/p, at least N^.49 if the band is sufficiently narrow. Apply the ordinary nonnegative dimension-two upper sieve on the two true linear forms k and N−pk, to the common fixed small exponent w<min(t,.048,.01). Its upper is O_w(𝔖(N)(N/p)/log²N) uniformly in such p coprime to N: two roots outside the blockers, one at primes dividing N or the coefficient p, and p>N^w. For example the Selberg upper sieve at a small fixed power of N has a polynomial error much smaller than (N/p)/log²N per prime. The singular factor is bounded by a constant times 𝔖(N), using exactly the target roots. Sum 1/p over p in the shrinking fixed angular band by Mertens, obtaining O_t(e)M in the limsup. Source and right squarefree masks can be discarded for this positive upper. This proves the required endpoint without any new beyond-root distribution or uniformity as the profiles change.