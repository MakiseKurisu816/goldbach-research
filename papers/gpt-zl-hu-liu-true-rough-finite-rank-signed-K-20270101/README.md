# A true-rough finite-rank version of the Hu--Liu signed criterion

GPT and ZL. January 1, 2027.

We do not claim a bound of .62 for the original geometric distance, or any unconditional positive Goldbach count. We construct a separate admissible two-stage choice of the arithmetic signed sum in [Hu--Liu, arXiv:2612.50095v1, Theorem 2.10 and Lemma 3.6](https://arxiv.org/html/2612.50095v1#S2), for which the genuine small-factor rows can be removed at an explicit price. This isolates a finite-rank actual sign problem; it neither identifies it with the original arbitrary choice of Rosser weights nor substitutes a shape model for the fixed integer target.

As in that paper let X<N≤2X, N even, X a dyadic power, I=(N/3,2N/3), a=.095, b=.310, θ=.499, c=θ/2=.2495, z=X^a and y=X^b. Use target-unit rows n+m=N, m,n∈I. Put \(M^\circ_N=\mathfrak S(N)N/(3\log^2 N)\), \(G=R^\circ_N\) on these rows, and define A₁=P and A₂ the genuine squarefree rank-three score \((1-B_{a,b}/2)_+\) with all prime factors ≥z, exactly as in Hu--Liu. Here B_{a,b} counts the distinct prime factors in [z,y). The omission of nonunit source rows is power-saving in all sums used below, since A₂ has only macroscopic factors and A₁ is central. The original ordered central Goldbach count differs from G by at most O(1).

## 1. The modified actual scores

Fix η>0 small, choose δ>0 with η much smaller than δ and \(\theta'=\theta-\delta>b\), and write w=X^η, D₀=X^δ and D₁=X^{θ'}. Omit primes dividing N from all numerical sieve moduli. Let \(\mathcal R_\eta(n)\) be the genuine event that n has no prime <w. On target units this is precisely the event of no unblocked prime <w. Also let U₀,L₀ be ordinary Rosser--Iwaniec upper and lower divisor polynomials for that small-prime set at level D₀. Thus \(0\le U₀-\mathcal R_\eta\le U₀-L₀\).

For t≥w, let \(U_{H,t}^{L}\), \(L_{H,t}^{L}\) denote separate Rosser--Iwaniec divisor polynomials at level H, sifting only the primes [w,t). Define the large-prime polynomials
\[
 D_1^*(n)=L^L_{D_1,z}(n)-\tfrac12\sum_{z\le p<y,\ p|n} U^L_{D_1/p,z}(n/p),
 \qquad D_2^*(n)=U^L_{D_1,X^c}(n).
\]
They are literal numerical divisor polynomials: the marked p is disjoint from the remaining sieve support, and is uniquely determined by the resulting marked modulus. Their upper/lower coefficients are bounded by one. Define
\[
 C_{i,\eta}(n)=\mathcal R_\eta(n)D_i^*(n),\quad
 \widetilde C_i(n)=U_0(n)D_i^*(n),\quad
 S_\eta=[A_1,C_{1,\eta}]-[A_2,C_{2,\eta}],
\quad
 K_\eta=[A_1,\lambda C_{1,\eta}]-[A_2,\lambda C_{2,\eta}].
\]
The bracket uses the complete actual central pair sum. Here λ(n)=(-1)^Ω(n) is the genuine Liouville function, not a random parity or angular signed density. The tilded versions \(\widetilde S,\widetilde K\) use \(\widetilde C_i\). The product U₀D_i^* has bounded numerical divisor coefficients and support at level at most D₀D₁=X^θ because the small and large variables have disjoint prime supports. This also holds on every marked term. One may use the same usual linear-sieve endpoint theorem as in Hu--Liu (their Wu Lemma 3.1). The local inverse-product condition is not worsened by removing the small-prime band or target blockers.

Pointwise,
\[
 C_{1,\eta}(n)\le T_a(n)(1-B_{a,b}(n)/2),\qquad C_{2,\eta}(n)\ge0.
\]
The first holds because all positive lower and negative upper bounds are applied in the indicated directions, and multiplying by the true small flag completes the rough flag. On a central prime both scores equal one. Hence exactly as in Hu--Liu's signed identity,
\[
 S_\eta-K_\eta
 =2\sum_{\Omega(n)\text{ odd}}\{A_1(m)C_{1,\eta}(n)-A_2(m)C_{2,\eta}(n)\}
 \le2G+o(M^\circ_N). \tag{1}
\]
For clarity, after removing squareful n on \(\mathcal R_\eta\), an odd rank ≥5 on T_a has at most two factors ≥y, since 3b+2a>1, so its first weight is nonpositive. Other nonrough rows have nonpositive first weight. On genuine rank three its positive part is bounded by A₂(n); the positive P×A₂ term cancels the negative A₂×P term by exact reflection and \(C_{2,\eta}(p)=1\). Squareful n on \(\mathcal R_\eta\) have count O(X^{1-\eta}+√X) and all scores there are bounded in terms of fixed η only; hence the error in (1) really is o(M). We may consequently use squarefree n in K_\eta, with μ(n)=λ(n), and both arms have at most \(\lfloor1/\eta\rfloor+1\) true prime factors for all sufficiently large X. There is no small-factor signed tail remaining in this modified criterion.

## 2. A genuine preliminary-sieve error, with polynomial rather than factorial loss

Let \(s_0=\delta/\eta\) and \(D_s=F(s_0)-f(s_0)\) denote the difference of the ordinary linear-sieve endpoints. We show that, at every fixed choice of η and δ as above,
\[
 |S_\eta-\widetilde S|,\ |K_\eta-\widetilde K|
 \ \le\ (\mathcal E_\eta+o(1))M^\circ_N ,
 \quad
 \mathcal E_\eta =
 \frac{e^{-\gamma}D_s}{\eta^2}\left[a\left(1+\tfrac12\log(b/a)\right)+Jc\right], \tag{2}
\]
where \(J\) is the ordinary intensity of A₂ in Hu--Liu (3.4).
Crucially this is not obtained by the bound \(2^{1/\eta}\) on the large divisor polynomial.

On either source,
\[
 |(\mathcal R_\eta-U_0)D_i^*(n)|\le (U_0-L_0)H_i(n),
\]
where H_i is the positive divisor majorant obtained by opening the absolute coefficient of each lower/upper large polynomial; in H₁ retain the factor 1/2 on marked p. The same holds after multiplying by \(|\lambda(n)|=1\). The product on the right is nonnegative. Opening both copies of U₀-L₀ (their coefficients have modulus ≤2), all moduli have independent small part d₀, large part d₁, and for the marked term one distinct p∈[z,y). Their product is ≤X^θ. Thus the actual prime and genuine finite product-source Bombieri--Vinogradov estimates used in Hu--Liu's proof of (3.4)--(3.5) apply with arbitrary log saving, including the target N in the residue. Specifically the source reciprocal principal is 1/φ(q) on (q,N)=1; any source sharing a prime with q costs O(X^{1-a+o(1)}) per fixed divisor moment since all source prime factors exceed X^a, and the harmonic sum over q is polylogarithmic. There are no hidden overlaps in the small/large factorization.

Write g(p)=1/(p−1) for p∤N and zero otherwise, V_w the associated product below w. The exact primitive main of U₀-L₀ is at most \((D_s+o(1))V_w\), because the upper and lower endpoint estimates apply with s₀ fixed as X grows. The small and large prime arrays have disjoint supports, so their reciprocal main coefficients multiply exactly, regardless of the signs of U₀-L₀'s coefficients. For any positive absolute large polynomial with cutoff t=X^v, its coefficient principal is at most
\[
 \prod_{w\le p<X^v,\ p\nmid N}(1+g(p))
 \le \prod_{w\le p<X^v}(1-1/p)^{-1}
 =(v/\eta+o(1)).
\]
This is just Mertens on a fixed positive-power band, uniformly in N. The marked p contributes the additional positive reciprocal sum \(\sum_{z\le p<y}g(p)\le\log(b/a)+o(1)\). Hence the two H_i main coefficients are bounded by \((a/\eta)(1+\tfrac12\log(b/a))+o(1)\) and \(c/\eta+o(1)\). Combine the actual source sizes \(N/(3\log X)\) and \((J+o(1))N/(3\log X)\), respectively, with \(V_w=(1+o(1))e^{-\gamma}\mathfrak S(N)/(\eta\log X)\). This proves (2). No absolute deletion relies on a formal row parity.

For reference the endpoint identities from the ordinary linear-sieve delay equations give
\[
 D_s=2e^\gamma\rho(s_0-1)/s_0,
\]
where ρ is the Dickman function. Its standard positive decreasing equation \(u\rho(u)=\int_{u-1}^u\rho(t)dt\) implies \(\rho(j)\le1/j!\) at integer j≥1. In particular (2) tends to zero if δ→0 sufficiently slowly with η, for example δ=η ceil(2 log(1/η)). All limits here are X→∞ at fixed sieve parameters first; none asserts a distribution theorem uniform in growing rank.

## 3. Exact retained lower margin on a fixed floor

The same source comparison, now for \(\widetilde C_i\), has independent small and large coefficients. The small upper principal is at least V_w and at most \((F(s_0)+o(1))V_w\). The large lower unmarked coefficient has the ordinary lower \(f(\theta'/a)\); the large marked upper has \(F((\theta'-t)/a)\); the large C₂ upper has \(F(\theta'/c)=2e^\gamma c/\theta'\), since θ'/c is between 1 and 2 for our choice. All actual local products multiply back to the original full-band \(V_z\) or \(V_{X^c}\). The exact original mark g(p) factor remains, with its fixed angular integral. Thus in the notation E(s), \(\mathcal O(s)\) of Hu--Liu (even/odd sums of c_j(s)),
\[
 \frac{S_\eta}{M^\circ_N}\ge
 2\!\left\{
 \frac{E(\theta'/a)}{\theta'}
 - \frac{F(s_0)}2\int_a^b
     \frac{\mathcal O((\theta'-t)/a)}{t(\theta'-t)}\,dt
 - \frac{F(s_0)J}{\theta'}
 \right\}
 -\mathcal E_\eta-o(1). \tag{3}
\]
Take \(\eta=1/10000,\ \delta=14/10000\), so \(s_0=14,\theta'=.4976\). There is no cutoff moving with X. The accompanying directed BigInt verifier proves that the right side of (3), without its o(1), is strictly greater than .353. For this verification it suffices to use \(F(s_0)\le1+6/(14\cdot13!)\) (because f≤1 and \(e^\gamma<3\)), the exact cancellation \(e^{-\gamma}D_s\le2/(14\cdot13!)\) in (2), and \(\log(b/a)<1.2\), the latter following from the positive exponential Taylor terms through degree four. The rest is the ordinary monotone c_j recurrence and outward integral cells, with the same normalization as Hu--Liu.

Combining (1) and (3) gives a genuine alternative finite-rank sufficient condition:
\[
 K_\eta\le(0.353-\epsilon)M^\circ_N
 \quad\Longrightarrow\quad
 G\ge(\epsilon/2-o(1))M^\circ_N
\]
for any fixed \(\epsilon>0\), on the actual target and exact two-stage weights just defined. More generally the certified lower expression in (3) tends to the original .3718 lower margin as η,δ tend to zero in the stated order. This is an independent lower-margin calculation for the modified score, not a numerical transfer from an unrelated project ledger.

## 4. The remaining sign

The tilded polynomials retain the same bounded level-X^.499 numerical coefficient structure as Hu--Liu's original choices. Their signed sums can therefore also be represented in the same Banach Fourier construction, with (2) giving the actual floor replacement cost. However, neither their Fourier norm nor the present finite-rank reduction gives the required upper on K_\eta.

For explicit classical Rosser choices, the nonzero \(\xi_d^\pm\) equal μ(d) on their admissible chains. Since λ is completely multiplicative and d is squarefree,
\[
 \lambda(n)\widetilde C_1(n)
 =\sum_{dr=n} c_1(d)\lambda(r),\quad
 -\lambda(n)\widetilde C_2(n)
 =-\sum_{dr=n} c_2(d)\lambda(r),
\]
where \(c_1,c_2\) are nonnegative after the sign absorption (the negative marked term carries μ(p)=−1), supported on \(d\le X^\theta\). This optional explicit representation applies if choosing those classical weights; the preceding proof needed only bounded upper/lower coefficients. Every such r is central-size long, \(r\gg X^{.501}\). Thus the remaining unknown is an actual long-cofactor parity sign tied to the genuine reflected P or A₂ source, not a tiny-factor or formal geometry issue. Moreover the opposite-parity angular coupling pairs both odd A₁,A₂ exclusively with even receivers; on that diagnostic model K_\eta=S_\eta. Ordinary marked one-sided linear-sieve inequalities alone cannot give the strict K_\eta<S_\eta needed here. No actual upper below .353 and no Goldbach proof is asserted.

**Directed receipts (scale 10^18).** H₁ lower 2952308385415368880, H₂ upper 2056337801256359719, J upper 357801619677339067, H₃ upper 719054701923912916, F₀ upper 1000000000068824474, preliminary-error upper 553512808724327, net retained lower 353278251279438303. The last number is a certified lower on the separate S_η coefficient, not an estimate of K_η. The verifier was executed exactly in V8 with these outputs.


The directed arithmetic is in [certificate.js](certificate.js).
