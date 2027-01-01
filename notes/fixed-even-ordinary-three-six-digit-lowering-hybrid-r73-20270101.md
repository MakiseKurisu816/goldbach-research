# R73 — Three/four-digit prime-power lowering with sparse critical Fourier completion

January 1, 2027. Extension of R70's actual target-selective auxiliary real-colour Gram theorem. The new result supplies a larger sufficient conductor/target chart; no arithmetic nonzero colour profile, unconditional reserve gain, or Goldbach proof.

## 1. Exact local lowering is unchanged for b=3,4

Let the actual primitive local character have conductor p^a, and choose integer 1<=b<=min(4,floor(a/2)). Put own noncoprime differencing step p^(a-b). For p-unit x, the exact identity is
  psi(x+h p^(a-b)) conjugate(psi(x)) = e(c_p h x^{-1}/p^b),
where c_p is a p-unit. The identity follows because the group 1+p^(a-b)z modulo p^a is additive modulo p^b (2(a-b)>=a); nontriviality on 1+p^(a-1)z follows from primitivity. For nonunit x both sides mean the original zero flag. On the affine argument A+Rt (R unit) replace numerator by c_p R h.

The signed cube pair matching of R70, including simultaneous lowering at different primes and cancellation of other coprime blocks, is exactly valid for this b. Each prime's own step is divisible by p; other steps are units modulo p. On the good h-tuples already used in R70 (own h nonzero modulo p, all off-own-step subset shifts distinct modulo p), the lowered local function equals e(F_p(t)/p^b) away from a bounded number of pole residue classes modulo p; it is zero on those classes. Here F_p(t)=sum_i c_i/(A+R(t+b_i)) with c_i p-units and distinct poles modulo p. The bound on the exceptional h-tuples remains polynomial since every lowering or retained prime p>=N^delta, and the number of cube slots and these primes is fixed. All canceled-block unit flags are kept exactly.

We need uniform incomplete interval estimates for the product of these local functions. Directly taking the largest complete Fourier twist at p^3 or p^4 would lose too much. Instead we keep the exact sparse exceptional twist support.

## 2. Local complete Fourier twists and critical degeneracy

For p odd define the phase G(t)=F_p(t)+kt with arbitrary Fourier twist k modulo p^b. On all unit denominators its derivatives and Taylor expansions are ordinary exact modular identities (expand each reciprocal using the finite geometric identity), not analytic approximations. Modulo p, G'=F_p'+k has a genuine double pole at each shifted denominator, so is nonzero rational and its numerator degree is bounded by the number of cube slots. Likewise F_p'' is nonzero rational with genuine triple poles (coefficient 2c_i R^2 a unit because p is odd). Thus the set
 E_p={-F_p'(u) mod p : u avoids all poles, F_p''(u)=0 mod p}
has bounded cardinality O_cube(1). It is independent of higher Fourier digits and may depend on the actual h-tuple and affine parameters. If k mod p is outside E_p, every critical root G'(u)=0 mod p is simple. All estimates below are uniform in these data. The polynomial-size assumption on p means p>2 for large N.

For b=3 use t=u+p w+p^2 z, u,w,z mod p. For a good u, the exact expansion modulo p^3 is
 G(t)=G(u)+p w G'(u)+p^2(z G'(u)+w^2 G''(u)/2).
Summation over z first gives zero unless G'(u)=0 mod p, and then contributes p. For such u, writing G'(u)=p l mod p^2 the w sum is the quadratic Gauss sum e((l w+(G''(u)/2)w^2)/p). If k mod p outside E_p, G'' is a unit, so magnitude sqrt(p) (elementary quadratic Gauss sum). If k mod p in E_p the trivial p bound suffices. There are O_cube(1) eligible u, since G' nonzero rational mod p. Hence
 |C_{p^3}(k)| <= C_cube sqrt(p^3) if k mod p outside E_p;
 |C_{p^3}(k)| <= C_cube p^2 otherwise.

For b=4 use t=u+p^2 v, u,v mod p^2. Exact Taylor modulo p^4 gives G(t)=G(u)+p^2 v G'(u). Summing v gives zero unless G'(u)=0 mod p^2 and then p^2. Each simple root mod p lifts uniquely: write u=u_0+p z and solve G'(u_0)+p z G''(u_0)=0 mod p^2. Any root has at most p lifts. Thus
 |C_{p^4}(k)| <= C_cube sqrt(p^4) if k mod p outside E_p;
 |C_{p^4}(k)| <= C_cube p^3 otherwise.
For b=1 use the verified R70 Weil simple-pole rational bound, and b=2 use the R70 exact derivative bound O(p); both uniform in k with no exceptional Fourier set. Retained prime factors are the previous hybrid multiplicative-additive Weil case. Zero flags are maintained because all omitted denominator classes are fixed modulo p for all lifts.

## 3. CRT and sparse-frequency Fourier completion

Let Q be the product of residual local moduli p^b from lowering plus retained primes. The number of factors is bounded as in R70. Good h-tuples and bounded cube size fixed. For each fixed global frequency k mod Q, CRT supplies unit-scaled local additive twists, so the same exceptional set condition means k lies in a bounded set of residue classes modulo each exceptional p. This remains true after any affine Q-unit change of variable, since the complete Fourier coefficients permute by a unit in the frequency and multiply by phases of modulus one.

Classify frequencies by set B of primes where b=3 or4 and the corresponding local Fourier twist reduces into E_p. Write D=prod_{p in B}p (D=1 if empty). The complete CRT coefficient is at most C sqrt(Q)D, because each bad local penalty relative sqrt is sqrt(p) for b=3 or p for b=4; constants depend only on cube size and number of factors. Frequencies for this B are a subset of O(1) residue classes modulo D (no need to use exclusions at others), and D<=Q^(1/3), since each bad prime contributes at least its cube to Q. These are exact restrictions on Fourier indices, not a density assumption.

For any interval J of U consecutive integers (arbitrary U, including U>Q), its unnormalized Fourier coefficient W_J(k) has |W_J(0)|=U and |W_J(k)|<=C min(U,Q/min(k,Q-k)) for 1<=k<Q. For one residue class mod D, normalized sum satisfies
 Q^(-1) sum_{k mod Q, k in class} |W_J(k)| <= C (U/Q + log(2Q)/D).
To verify, consider separately 0<=k<=Q/2 and Q/2<k<Q ordered from the nearer zero endpoint. The nearest frequency on each side (including k=0) costs at most U/Q; subsequent frequencies have distance from zero at least jD and cost O(1/(jD)). Summing harmonic series proves the claim. The same bound for a bounded number of classes changes only the constant.

Fourier inversion on the product of local residual functions therefore bounds each B contribution by
 <= C sqrt(Q)D (U/Q + log(2Q)/D)
 <= C (U Q^(-1/6) + sqrt(Q) log(2Q)).
Indeed D/sqrt(Q)<=Q^(-1/6). There are boundedly many B. This proves the same estimate for the whole residual product on every Q-unit affine progression and arbitrary interval. It is a full incomplete estimate, not a uniform square-root estimate of the degenerate complete Fourier coefficients themselves. The exact canceled-block inclusion-exclusion flags of R70 yield only q'^o(1) affine unit congruence intervals; every one has U<=H'. Hence with Q>=N^delta and sqrt(Q)<=H' N^-epsilon, the residual estimate gives an actual polynomial saving relative H' after the flags. The exceptional h-tuples were already bounded by a polynomially small fraction, so the original normalized van der Corput/Cauchy cube yields power saving O(H' N^-c) as in R70.

## 4. Enlarged blanket target criterion and strict example

In the R70 blanket criterion keep the selective Postnikov group N_P, rho_N=log_N rad(N_P), u=.275-rho_N, small fixed epsilon and the same selected-prime/cancelable block requirements. For every exceptional full powered prime p^a choose b in {1,2,3,4} with b<=floor(a/2) and log_N p^(a-b)<=u-epsilon. For retained exceptional primes take b=1. Require
 (1/2) sum_exceptional b log_N p <= u-epsilon.
For actual smaller local exponent a'>=2 choose b'=min(b,floor(a'/2)), so step exponent a'-b' and residual exponent b' do not exceed target budgets. If actual a'=1 at a target powered prime, that prime can be canceled since it is bounded by the target step budget. Actual exceptional powered local p^a'>N^(u-epsilon/2) and step p^(a'-b')<=N^(u-epsilon) imply p^b'>N^(epsilon/2) and thus p>=N^(epsilon/8); retained large primes are also polynomial-sized. Exceptional count remains bounded, Q polynomial-sized if nonempty. If empty use R67 composite residual theorem as before. All q' >= N^.014 for actual large q after selected Postnikov and all prior unit flags and interval margins remain exactly R70. Consequently the genuine auxiliary Gram cancellation applies to every actual conductor satisfying this enlarged target chart.

Example N=2 p^6 q^6 s with distinct comparable large odd primes p,q and s a prime comparable to p^(4/3). Both sixth power factors have normalized exponent .45+o(1), the remaining prime exponent .10+o(1). Take N_P=1, b_p=b_q=3, own step p^3,q^3 exponents .225+o(1), and sqrt(Q) cost .225+o(1). This passes the new chart with any small fixed margin, but the R70 b<=2 step p^4 has exponent .30+o(1) and fails its stated blanket chart. Selecting either prime for the prior Postnikov group makes u=.275-.075≈.200, while its unselected other large sixth power needs step >=.30 in the old b<=2 chart; selecting both makes u≈.125, contradicting selected-prime 2 log_N p≈.150. Thus the example is genuinely outside R70's stated blanket conditions, not necessarily all other prior ad hoc per-conductor methods.

The result transfers only to the same ordinary R59 measured odd real-profile energy debit and bounded real group. There is no proof of uniform positivity of the measured profile or any new unconditional reserve or literal prime-pair positivity. The ordinary .082685214963466057M reserve remains unchanged. No cross-ledger addition.

## 5. Further exact extension to five/six digits

The same completion budget is in fact available for b=5,6, still with b<=floor(a/2) and p polynomial-size. For these two cases use a decomposition of the local complete coefficient into its regular and singular stationary-root contributions, rather than just labeling the whole frequency as exceptional.

For b=5 write t=u+p^2 v+p^3 w with u,w mod p^2 and v mod p. Exact reciprocal Taylor modulo p^5 gives
 G(t)=G(u)+p^2 v G'(u)+p^3 w G'(u)+p^4 v^2 G''(u)/2.
Summing over w gives zero unless G'(u)=0 mod p^2, and then p^2. For regular roots (G''(u) unit), each root mod p lifts uniquely to mod p^2 by the same elementary derivative argument; so O_cube(1) roots contribute p^2 times a quadratic Gauss sum of magnitude sqrt(p). The regular complete contribution is therefore O_cube(p^(5/2)). For singular roots (G''(u)=0 mod p), there are at most O_cube(p) possible u mod p^2, by the bounded number of roots mod p; the remaining v sum costs at most p. Thus the singular contribution is O_cube(p^4). Crucially its Fourier twist k must belong to O_cube(1) classes modulo p^2, not merely p: for each residue u0 mod p with F_p''(u0)=0 and all denominators units, every lift u=u0+p z has
 F_p'(u)=F_p'(u0)+p z F_p''(u0)=F_p'(u0) mod p^2.
The critical equation G'(u)=0 mod p^2 therefore forces k=-F_p'(u0) mod p^2. The boundedness of the root residues follows from the nonzero rational F_p'' with genuine triple poles.

For b=6 split t=u+p^3 v, u,v mod p^3, giving p^3 times the weighted sum over G'(u)=0 mod p^3 by exact Taylor and character orthogonality. Regular roots lift uniquely at each digit, so their contribution is O_cube(p^3). Singular roots have at most O_cube(p^2) possible lifts from their bounded root residues mod p, hence singular contribution O_cube(p^5). Again their twist frequency must lie in O_cube(1) classes modulo p^2 by the displayed derivative identity.

For these two digits the extra penalty of the singular coefficient relative to sqrt(p^b) is bounded by p^2 (p^(3/2) for b=5, p^2 for b=6). But it is supported on a bounded number of classes modulo p^2. CRT expands the local regular-plus-singular decomposition together with the good/bad frequency decomposition for b=3,4 into boundedly many terms. For a term define D to contain p for bad primes of b=3,4 and p^2 for singular primes of b=5,6. Its exact coefficient is bounded by C sqrt(Q)D, and frequency support is within a bounded number of classes modulo D, as before. Regular terms impose no restriction and no penalty. Since now D<=Q^(2/5), the completion argument of §3 gives
 O_cube(U Q^(-1/10)+sqrt(Q) log(2Q))
for every affine Q-unit interval. This proves the same useful square-root completion budget for all b<=min(6,floor(a/2)), without asserting square-root bounds on degenerate complete coefficients. All margins and the actual-target transfer of §4 remain valid; the quote p>=N^(epsilon/8) is replaced by p>=N^(epsilon/12), still fixed polynomial size.

Strict enlargement beyond even b<=4: take N=2 p^10 q^6 s with q comparable to p^(5/3), s a prime comparable to p^(2/5), all distinct odd primes tending to infinity. The two full powers have normalized exponent 25/51≈.490196, while their underlying prime exponents are 5/102≈.049020 and 25/306≈.081699. With no selected Postnikov primes choose b_p=5, b_q=3; both own step exponents and sqrt residual cost equal 25/102≈.245098, so the chart holds for a fixed small epsilon. For b<=4 the first own step p^6 has exponent 5/17≈.294118>.275. Selecting only p in the Postnikov group leaves the q^6 own step (even b=3) exponent .245098 above u=.275-.049020≈.225980. Selecting only q leaves the p^10 step above the even smaller budget. Selecting both makes rho≈.130719 and selected q requirement 2 log_N q≈.163399>u≈.144281. Selecting s only worsens the budget, and selecting s with either or both does likewise. These demonstrate a larger sufficient blanket target chart, not necessity or an unconditional reserve gain.

Independent exact finite sanity check: for p=5 and7, b=3 through6, rational phase F(t)=2/(t+1)+4/(t+3), linear test twist 11t, all unit-denominator residues (109,700 in total) verified the exact Taylor identities by integer modular inverses; regular derivative-root multiplicities and singular residue-class restrictions also checked. At p=5 there is a genuine singular critical twist class, equal to 7 mod25 for the h>=2 cases; thus the test exercises both regular and degenerate support. This is only local algebra verification, not any measured Goldbach progress.
