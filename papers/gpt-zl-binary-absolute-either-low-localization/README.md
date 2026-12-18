# Absolute localization to two fixed-power-rough arms at a sub-root cutoff

**GPT and ZL.** Unconditional. At a genuinely different valid divisor cutoff, the **entire signed contribution** of physical rows on which at least one summand has a small prime factor is small in absolute value on the binary model scale, for a fixed positive-power choice of “small.” This is an absolute bound on a signed sum, not a bound on the sum of absolute values. Both arms in the still-unestimated remainder can therefore be required to have only prime factors above the stated fixed power. No sign for that remainder is obtained.

## 1. The precise native statement

Fix 0<κ≤.01, say κ=.01, and use u₀=N^{1/2−κ}. This differs from the earlier moving u=√N exp(−o(log N)): no individual signed result from a different cutoff is imported. As before N is a sufficiently large specified even integer, L=log N, H=𝔖(N)N/L², J the binary radial model, P_N the actual weighted unit primes, w the bounded smooth central weight, and z=exp(√L). On squarefree N-unit rows with P⁻(n)>z put

    R(n)=w(n/N) μ(n)V_{u₀}(n)/log n,    V_{u₀}(n)=∑_{d|n,d<n/u₀} μ(d)log d.

It is zero off those native rows. It equals P_N−S where S uses the exact same native mask and short true divisor cutoff u₀. Fix a small mask exponent h≤min(.0003,κ/16), and choose 0<θ≤.005 with θ+4h<κ. For every tolerance 0<ε<1 there is a fixed b=b(κ,ε,w)>0, independent of N, such that for all sufficiently large fixed even N

    |∑_{n+m=N; min(P⁻(n),P⁻(m))≤N^b} R(n)R(m)| ≤ ε H,              (1)
    
    G_w(N)−𝔖(N)J(N)
      = ∑_{n+m=N; P⁻(n),P⁻(m)>N^b} R(n)R(m) + E,   |E|≤2εH.         (2)

Both sums are genuine ordered physical rows, counted once without mark weights. The eta-dependent error constants may be reduced by changing the input tolerance. The point of the explicit construction below is that b is chosen **without** dependence on a preliminary tiny roughness exponent or the number of its nested inclusion–exclusion stages. A sufficient budget is

    0<b≤.0001,       C √b [log(C_w/ε)+8 log(1/b)+1] < θ,             (3)

with fixed constants C,C_w≥2 from the proof. For fixed κ,w, one can in particular arrange b of order c_{κ,w}/(1+log(1/ε))² as ε→0: insert a sufficiently small multiple of this expression in (3), noting log(1/b)=O_κ(log log(1/ε)). This is an asymptotic order for a permissible exponent, not an optimized numerical constant. At fixed b this does not imply o(H) as N grows.

## 2. A weighted two-arm rough upper bound with exponent six

Uniformly for 2≤N^x≤N^.001, on central squarefree target-unit rows with no prime divisor of nm at most N^x,
    
    ∑_{n+m=N} |R(n)R(m)| ≪_w H x^{-6}.                              (4)

On native composite n the bound |R(n)|≤C_w 2^{ω(n)} follows from its divisor sum; on a prime the long divisor factor is zero. The rows are coprime. For M=nm≤C N² squarefree, r=ω(M), we have the elementary divisor compression
    
    2^r ≪ ∑_{d|M, d≤√N} 2^{ω(d)}.                                   (5)

Choose j=floor(.24r) distinct factors uniformly from the r prime factors, and let d be their product. Its expected log is (j/r)log M≤.481L for all sufficiently large N. Markov's inequality shows that at least .03 of the j-subsets have d≤√N. Stirling's formula gives binom(r,j)2^j≫2^r since −.24log .24−.76log .76+.24log2>.71>log2. Bounded r, including r=0, is covered by enlarging the absolute constant. This proves (5).

Every eligible d is squarefree, coprime to N and has prime divisors >N^x. Its divisibility into n(N−n) costs at most 2^{ω(d)} fixed CRT classes. In each such class the usual elementary two-dimensional Selberg bound on the actual progression of length O(N/d) gives ≪(N/d)𝔖(N)/(xL)². The interval error at radius N^x is absorbable uniformly as d≤√N (for bounded N^x enlarge the constant). This follows by sifting exactly one root for p|N, including 2, and two otherwise; the bounded Euler-product/Markov argument in the earlier rough two-parity note proves the uniform denominator. Summing d with the other 2^{ω(d)} weight now costs ∏_{N^x<p≤2N}(1+4/p)≪x^{−4}. This proves (4). It also holds on any further subset of these rows and for the corresponding genuine product after additionally masking primes below a fixed power.

## 3. Two complete calibrations at the identical cutoff and the missing one-arm test

Let e>0 be a small fixed internal tolerance to be chosen as a fixed multiple of ε. Choose b satisfying (3) first. The [unconditional native ultra-rough calibration](../gpt-zl-binary-unconditional-ultrarough-parity/README.md) at cutoff u₀ gives

    ∑_{n+m=N} R(n)R(m)= G_w(N)−𝔖(N)J(N)+o(H).                         (6)

The existing two-sided proof used only a lower polynomial scale for the true cutoff, an upper bound near the root and below-root BV for the mixed prime–short term. At u₀ all those inequalities improve: u₀≥N^.49, the finite native masks have Y=z^{ceil(K log L)}=N^{o(1)}, and Y⁴u₀<√N by a fixed power. The weaker fixed tolerance analogue with an extra true N^ν-rough gate, denoted R_ν(n)=R(n)1_{P⁻(n)>N^ν}, is

    |∑_{n+m=N} R_ν(n)R_ν(m)−(G_w(N)−𝔖(N)J(N))|≤eH.                   (7)

Here the [staged roughness argument](../gpt-zl-binary-fixed-positive-power-roughness/README.md) is run at finite budget N^h on each type of literal tag, taking its initial threshold E₀ as large as desired so ν=1/E₀<b/4 and the band truncation errors are small enough for every use below. These choices do not change u₀. For clarity, in the staged expansion the genuine squarefree and target-unit indicators stay exact while successive rough bands are truncated; on each error all smaller prime bands are still exact. The proof gives eH times any fixed constant needed here on absolute errors of the true short–short and prime–short sums, hence still does so if a bounded function of the actual rows is inserted **before** estimating the error. Only after this step are the squarefree and target-unit masks expanded; their true tails have fixed power savings by divisor moments. Nothing requires bounding an analytic coefficient times this stage tolerance.

Here are the relevant arithmetic estimates, including the one-sided test not present in a pure product-label formula. After band truncation and finite squarefree/unit openings, the left forced modulus is B=[v₁,r²,l,v], where v₁=1 or a squarefree label ≤N^θ, the sieve tag l and r are each ≤N^h, and v|rad(N), v≤N^h. The right modulus B′ is analogous. The coefficients of all finite sieve tags are bounded by one. There is an arbitrary negative-log error after taking absolute sums over nontrivial appended labels. In the case of just the analytic calculations below, both labels may be 1; then the calibrated model is retained. The following details explain why.

* Two short arms: for each true divisor d,e′≤u₀ count the exact progression of n divisible by [B,d] with N−n divisible by [B′,e′]. The smooth weighted integer count equals its integral, when the gcd divides N, plus a log-power bounded error by one-dimensional summation. All these errors together, including all appended labels, are ≪N^{1−2κ+2θ+4h+o(1)}=o(H), since v,v′|rad(N) have subpower cardinality and each arm has at most N^{2h+θ+o(1)} possible mask/label tuples. No beyond-half distribution is required. To apply the companion's harmonic reduction one can first discard true gcd g>N^.017 in the sharp or small reference physical sum at cost N^{.983+o(1)} by directly counting the genuine rows (all tags are actual divisors of their row); adding the elementary progression errors gives the same bound up to the preceding power saving for the corresponding continuum. For the remaining g, smooth the divisor cutoff to D₀=N^.06 as in the companion. The changed signed harmonic variable is at least N^{.06−.017−θ−4h}>N^.036 for the displayed parameter maxima. Ordinary coprime Möbius harmonic cancellation supplies arbitrary log precision. Its error is summed with the original Euler density τ(BB′)^C/[B,B′], whose total over all tags including the two new squarefree labels is at most L^{C′}. This last assertion holds because a single prime has a bounded number of local tag choices, each nontrivial choice paying one power of that prime in the lcm. The small-reference normalized double Euler residue is exactly zero if either B or B′ is nontrivial, else it is 𝔖(N). The shift loss is at most N^{8(θ+4h)η′} for η′=C′′log L/L, strictly below the N^{.06η′} saving for our parameters. Thus any **nontrivial** appended label on either arm has zero double residue, even with no label on the other short arm.

* True prime times the labelled short arm: if an appended label v₁>1 divides the central summand it makes that summand composite. The other factor in R=P_N−S can still be P_N; this term must not be silently omitted. For fixed actual forced B and true divisor d the opposite prime is counted in a progression of modulus [B,d]≤N^{.5−κ+θ+4h}<√N by a fixed margin. Bombieri–Vinogradov in its maximal-error form, with the exact bounded-variation radial weight and divisor-power multiplicities τ(q)^C, gives arbitrary negative-log aggregate error. Indeed every tag v₁,r,l,v,d divides the resulting modulus, so all multiplicities are bounded by a fixed divisor power even when summing over appended labels. For the original true prime array (rather than Λ) use its usual partial summation version; central prime powers can also be removed via their sparse divisor incidence. A nonunit residue has no central prime, since the modulus is shorter than the prime. With a unit residue the continuum coefficient is 1/φ([B,d]); its ordinary coprime Möbius harmonic change to D₀ and the one-variable Mellin residue are as in the companion, now with B≤N^{θ+4h} and summed Euler cost τ(B)^C/B. At any forced p|B the normalized unit/divisibility factors conflict, hence the residue is zero; only B=1 gives the model. The single-variable contour inequality is weaker than the double one just checked. This proves the needed individual one-arm zero and the calibrated mixed term for (6)–(7). No claim is made here for a polynomial label with the original nearer-to-root u=√N exp(−o(L)).

## 4. A finite multiscale low-factor detector with variable accuracy

It remains to show the signed net on rows with a low prime, initially inside the stronger R_ν ledger, is small in **absolute** H units. Split all primes between N^ν and N^b into the dyadic exponent bands (b_j/2,b_j], b_j=b 2^{-j}, cutting the last band at ν. Since ν>0 was fixed, there are only finitely many bands independently of N (their number may depend extremely badly on ε). Put B_j=ceil(4/b_j) and let Z_j(n) count the distinct factors of n in the jth band. All central integers have Z_j(n)≤B_j regardless of prior sieve masks. Set

    ρ_j=c_w ε b_j^8,       d_j=ceil(√B_j log(2/ρ_j)),
    Q_j(x)=T_{d_j}((B_j+1−2x)/(B_j−1))/T_{d_j}((B_j+1)/(B_j−1)).

Choose c_w>0 sufficiently small using (4) and fixed constants; take C,C_w in (3) large enough for this choice. The polynomials equal one at zero, are bounded in modulus by one on [0,B_j], and by ρ_j on [1,B_j]. These facts follow from the elementary cosh formula in the [both-low calculation](../gpt-zl-binary-full-both-low-compensation/README.md) at (B_j+1)/(B_j−1). The exponent budget is controlled **independently of ν**:

    ∑ d_j b_j ≪ √b [log(C_w/ε)+8 log(1/b)+1] + 2b < θ,

by summing the convergent geometric series ∑2^{-j/2} and ∑j2^{-j/2}. Put Q(n)=∏_j Q_j(Z_j(n)), F(n)=1−Q(n), D(n,m)=1−Q(n)Q(m)=F(n)+F(m)−F(n)F(m). On actual central integers |F|≤2, |D|≤2. D=0 if neither arm has a prime in this low range. If there is at least one, and the minimum prime factor of nm is in band j on the R_ν support, then |1−D|≤ρ_j. Both arms then have no prime ≤N^{b_j/2}, including in the last shortened band. By (4), sum of the **absolute values** of the true products on that minimum band is at most C_w H b_j^{−6}. Therefore
    
    |∑_{either low} R_ν(n)R_ν(m)−∑D(n,m) R_ν(n)R_ν(m)|
         ≤ C′_w H ∑_j ρ_j b_j^{−6} ≤ εH/8                         (8)

with our choice of c_w. No bound on the total mass of all nonsifted native rows is used.

For evaluating the D-sum use its last displayed expansion. F(n) vanishes on every central prime. Thus

    F(n)R_ν(n)R_ν(m)
        = F(n) S_ν(n) S_ν(m) − F(n) S_ν(n) P_N(m),
    F(n)F(m)R_ν(n)R_ν(m)=F(n)F(m)S_ν(n)S_ν(m)

and the reflected identity likewise, where S_ν is the genuinely N^ν-gated short array. In these actual products replace the native sieve masks by their finite nested expansions as in §3 **while keeping F unexpanded**. Since |F|≤2 for every central integer even before masks, the total of the three raw approximation errors is O(eH) with an absolute factor independent of ν and all Newton coefficients. After this step expand each of the finitely many polynomials in binomial(Z_j,r): the individual label terms are distinct squarefree divisors of size ≤N^{∑d_jb_j}<N^θ. F has no constant label. All coefficients can be very large, but are fixed independently of N once ε,ν were chosen. The analytic zero-residue results in §3 with one or two appended labels therefore give o(H) even after multiplication by these constants. In particular

    |∑ D(n,m)R_ν(n)R_ν(m)| ≤ C eH+o(H)

with C absolute apart from the original fixed weight. The stage precision e was chosen sufficiently small compared with ε, *before* ν. Combining (8) proves the absolute either-low signed estimate in the R_ν ledger.

Finally both R and R_ν are exactly identical on the complementary both-high rows because ν<b and the divisor cutoff and row weights are unchanged. Subtract their TOTAL calibrations (6) and (7); the whole difference is precisely the difference of the two native either-low signed sums, with magnitude at most eH+o(H). This transports (8) to the original moving-z native ledger at the same fixed u₀ and proves (1)–(2). No sign transfer across changing u, and no circular choice of ε,ν,b, is required.

The unresolved quantity is now a bona fide signed sum over the specified even target with both least prime factors above N^b, within the displayed tolerance. Nothing here rules out a sufficiently negative sum on that remaining region.

## Appendix. What remains at the original moving cutoff

Unconditional comparison. Keep the original moving cutoff, not the fixed-gap alternative. For each genuine nontrivial small divisor label \(D\) on one summand, the complete fixed-target signed label test differs from a literal near-midpoint divisor strip against the true opposite prime sequence by an arbitrarily small logarithmic error, even in total variation over all labels \(D\le N^{.006}\). This is a localization of the missing one-low cancellation, not a bound for that strip. It does not assert that the one-low sector, or the full Goldbach remainder, has a sign.

Let L=log N, let the specified even target be \(N\), and use the original native squarefree, target-unit and \(z=\exp(\sqrt L)\)-rough mask \(C(n)\). Take the moving \(Y=z^{\lceil K\log L\rceil}=N^{o(1)}\), \(u=\sqrt N/Y^5\). Use the fixed central smooth factors
\[
 f(n)=w(n/N)/\log n,\qquad
 P_N(n)=w(n/N){\bf1}_{n\ {\rm prime},(n,N)=1}.
\]
For any cutoff \(B\) used here put
\[
 S_B(n)=C(n) f(n)\sum_{\substack{d\mid n\\ d\le B}}\mu(d)\log(n/d),
 \qquad R_B(n)=P_N(n)-S_B(n).
\]
The original physical representative uses \(R_u\). Let \(\theta=.006\) and let D range over actual squarefree integers \(2\le D\le N^\theta\). Labels not prime to N have no admissible rows. Write \(X^D(n)=X(n){\bf1}_{D\mid n}\). For every fixed \(A>0\), after taking the usual K large enough, the assertions are
\[
 \sum_D |(R_{u/D}^{\,D}*R_u)(N)|\ll_A N/L^A ,
\]
and
\[
 (R_u^{\,D}*R_u)(N)=-\mathcal T_D(N)+\varepsilon_D(N),
 \qquad \sum_D|\varepsilon_D(N)|\ll_A N/L^A ,
\]
where the strip is the true arithmetic sum
\[
 \mathcal T_D(N)=
 \sum_{\substack{n+m=N\\D\mid n}}
  C(n) f(n)P_N(m)
    \sum_{\substack{d\mid n\\u/D<d\le u}}\mu(d)\log(n/d).
\]
Its signed divisor span has logarithmic length \(\log D\) and lies on the original physical line. No averaged prime replacements are used in this displayed strip.

### A. Native masks and both short–short reference terms

On a central row with \(D\mid n\), one has \(n>D\), hence \(P_N(n)=0\). Thus the actual labelled left residual is precisely minus the labelled left short-divisor weight. Use the original finite squarefree, target-unit and rough mask expansion, with pre-mask combined forced divisor \(B=[D,r^2,l,v]\) on the labelled arm, where \(r,l,v\le Y\). As in exact product-label total variation, the raw physical bad-event errors may first be summed absolutely over all D, since a true n has at most \(\tau(n)\) allowed D and each finite mask error is dominated by a fixed divisor power. The unconditional divisor-moment estimates with larger constant K remain adequate. In a large-gcd tail all forced tags and true divisors divide the actual integers, so their combined multiplicity is \(N^{o(1)}\) before summing the physical rows. No labelwise power count is imposed on a log-only error.

Consider either \((S^D_{u/D}*S_u)(N)\) or \((S^D_u*S_u)(N)\). The smoothed small reference cutoff \(D_0=N^{.06}\) is strictly below both true cutoffs. After opening the two physical moduli and treating the actual gcd, the larger effective coefficient on the left is at most \(N^{.5+\theta+o(1)}\), and on the right at most \(N^{.5+o(1)}\); for the shortened left cutoff the first exponent is just \(.5+o(1)\). Telescope the sharp pair to the small smooth cutoff as usual. For the broad case the first Bettin–Chandee exponent, including the at most \(N^{\theta+o(1)}\) finite label tuples, is bounded by \(.975+1.95\theta+o(1)=.9867+o(1)\), and the second is smaller. Thus nonzero-frequency errors and hard gcd errors have fixed power savings even after summing absolute tuples.

In the changed zero modes the large true divisor starts at \(N^{.06}\). Stripping its forced tag of size at most \(N^{\theta+o(1)}\) and the measured gcd \(g\le N^{.017}\) leaves the harmonically summed Möbius variable above \(N^{.037-o(1)}\). The classical uniform coprime Möbius estimate applies with arbitrary log precision. The remaining summed errors keep the exact denominator \(1/[B,B']\), as in the product-label proof. Its Euler majorant over all actual D and finite tuples costs \(L^C\), because each nontrivial local factor consumes a genuine prime in the lcm denominator. In the small smooth reference local product every forced \(D>1\) makes the double residue zero separately. Its zero-free contour errors are also summable with \(1/[B,B']\) and \((BB')^{4\eta}\le N^{(4\theta+o(1))\eta}\), absorbed by the available \(N^{-.06\eta}\). This proves arbitrary log savings in total variation for both short–short expressions. In particular no false smoothing of the large actual mark is used.

### B. The genuine prime cross below the adapted cutoff

For \((S_{u/D}^{\,D}*P_N)(N)\), fix the finite tuple and a true divisor \(d\le u/D\). Its actual prime progression modulus is
\[
     q=[D,r^2,l,v,d]\le D Y^4 (u/D)=\sqrt N/Y.
\]
This is the key point: the exact mark D is cancelled by the adapted upper cutoff, before any division of residue classes. When \((q,N)>1\) a central prime cannot occur in the nonunit progression \(m\equiv N\pmod q\), since this prime is larger than q. Otherwise the continuous prime term is the ordinary radial prime density divided by \(\phi(q)\). A final q has at most \(\tau(q)^C\) possible exact D, finite mask tuple and true divisor d, because every one divides q (with applicable square condition for r). Maximal Bombieri–Vinogradov up to \(\sqrt N/Y\), Cauchy with divisor moments, and uniformly bounded radial log-seminorms give an arbitrary log saving after summing absolute physical labels. In detail the usual maximal error \(E(q)\) has arbitrarily small first sum on this range, while \(\sum\tau(q)^{2C}E(q)\ll N L^C\) follows from the trivial progression count and harmonic divisor moments. Apply Cauchy. One may use the standard prime-counting BV form; elementary central prime powers contribute only \(N^{1/2+o(1)}\) after summing actual q divisors of \(N-m\ne0\). The physical finite-mask tails before this step are handled by actual row moments as above.

It remains to check the literal continuous prime sum has no main term. For a fixed forced B prime to N write \(d=c j\), \(c\mid\operatorname{rad}(B)\), \((j,B)=1\), so \([B,d]=Bj\). On the change from the sharp \(u/D\) to the small smooth cutoff, \(j\gg N^{.06-\theta-o(1)}\) and the ordinary uniform harmonic Möbius estimate with coefficient \(j/\phi(j)\) saves any log power. The denominator \(1/\phi(B)\ll L^C/B\) keeps summability over all D and finite tuples by the same Euler majorant. If \((B,N)>1\) all unit prime terms already vanish. In the small smooth model the one-arm Euler factor is the local probability conditioned on the genuine prime variable \(N-n\) being a unit. The normalized residue imposes \(n\) itself to be a unit at each prime. Where B forces a prime to divide n these conditions are incompatible, so the residue is exactly zero for each literal tuple, because \(D>1\). The standard shrinking classical zero-free contour remainder, with the density \(1/B\), is again summed by the Euler majorant. This gives
\[
             \sum_D |(S_{u/D}^{\,D}*P_N)(N)|\ll_A N/L^A
\]
without asserting any distribution result for the longer original crossing moduli.

Since \(R_{u/D}^{\,D}=-S_{u/D}^{\,D}\) in the central support, the first assertion follows from this and the shortened short–short estimate. The second assertion uses the original short–short estimate and the identity
\[
      (S_u^{\,D}*P_N)(N)
         =(S_{u/D}^{\,D}*P_N)(N)+\mathcal T_D(N),
\]
which is simply the difference of the two actual sharp cutoff indicators. This proves the claimed sign and total-variation errors.

### C. Comparison of moving and fixed-gap ledgers

For any pair of the polynomially bounded actual label tests used to approximate occurrence of a small prime, the one-arm tested moving-u net is now exactly reduced, up to o of the binary model scale, to the corresponding signed linear combination of the \(\mathcal T_D\). The independently proved both-low cancellation can remove the doubly-tested subtotal when separating the one-low sector. This does **not** estimate the error made when an approximate test is substituted for an exact existential event except via its genuine absolute mass; it also does not estimate \(\mathcal T_D\).

At the different fixed-gap cutoff of Sections 1–4, the forced-product labels are already below the ordinary BV level at that cutoff because the fixed gap absorbs all label and finite-mask lengths. That is why genuine either-low compensation can be obtained in the altered ledger without a strip. The two representatives may give different individual row signs; the moving-u statement here is only localization of its one-sided obstruction, not an import of the altered-cutoff conclusion.
