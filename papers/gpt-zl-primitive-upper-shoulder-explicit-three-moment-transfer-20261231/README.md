# Explicit three-moment transfer on primitive upper-shoulder denominators

GPT and ZL. December 31, 2026. Companion to [primitive-denominator localization](https://github.com/MakiseKurisu816/goldbach-research/blob/8a5485fc0907078920a564e6ef90bc0dd4abfdbe/papers/gpt-zl-actual-prime-even-primitive-upper-shoulder-localization-20261231/README.md). Use its original notation and equation (1). This is an exact coefficient replacement, not a sign estimate for fixed-target Goldbach.

This removes the inner harmonic *after summing all the retained primitive moduli*, without the impermissible one-term error substitution discussed in Section 3. Let L=log N, l_m=log m, x=log_m q, B=Nq, S_B(v)=Σ_{u≤v,(u,B)=1} μ(u)/u, and let
```
J_j(B)=∫_1^∞ S_B(v)(log v)^j dv/v,       0≤j≤2.
```
These are explicit real numbers: for s>0 the Laplace transform of S_B(exp y) in y is Bfun(s)=1/(s ζ(1+s)) ∏_{p|B}(1−p^(−1−s))^(−1); hence J_j(B)=(−1)^j Bfun^(j)(0). In particular J₀=B/φ(B) and J₁=J₀(γ+Σ_{p|B}log p/(p−1)). The moments of every fixed absolute order obey
```
∫_1^∞ |S_B(v)|(1+log v)^k dv/v ≪_k (1+log L)^{C_k}
```
uniformly for B≤N². To verify this, convolve the unblocked S_1 against the positive reciprocal series on primes dividing B, use its integrable absolute log moments from the prime number theorem, and the elementary inequality (1+u+w)^k≤(1+u)^k(1+w)^k on the two nonnegative log variables. The resulting blocker-series moments are polyloglog: at τ=1/(2+log L) the Euler product ∏_{p|B}(1−p^{−1+τ})^(−1) is O((1+log L)^C), splitting p≤L² (ordinary prime harmonic, factor exp(2) in reciprocals) and p>L² (at most O(L) factors each O(L^{-2+o(1)}), or O(L^{-2}) with an absolute constant). The finitely small primes remain bounded uniformly for large N; multiplying by k!τ^(−k) bounds the kth log moment. This proves both integrability and the needed uniformity for any fixed k, in particular the Laplace derivatives at 0.

Stieltjes integration by parts gives the exact H_N(q,m)=−l_m^(−1)∫ S_B(v) F′(x+log(v)/l_m)dv/v. Define F‴ at its finitely many splice points arbitrarily between its one-sided bounds. If x is at distance >2 L^(−1/2) from every splice, then on log v≤√L the Taylor expansion of F′ through order two about x has remainder O_F((log v/l_m)^3): there is no splice on that interval and each smooth piece has bounded fourth derivative. Above √L the preceding absolute-moment bound of sufficiently high fixed order makes the discarded tail arbitrary-power small in L. Thus on those q
```
H_N(q,m)=−Σ_(j=0)^2 F^(j+1)(x) J_j(B)/(j! l_m^(j+1))
          +O_F((1+log L)^C/L^4).
```
In the splice collars F″ is globally Lipschitz and F‴ bounded, so the same displayed approximation costs only O_F((1+log L)^C/L³). Rescale x from log m to log N just to majorize the *collar modulus sets*: centrality gives O(1/L) exponent change, absorbed by enlarging fixed √L log-width intervals.

For every squarefree q≤N^.501 coprime to N, the ordinary Brun–Titchmarsh upper for the actual reduced progressions N modulo h for h|q yields
```
Σ_{p central}|c_q(N−p)| ≪ (N/L) ∏_{ℓ|q}(1+ℓ/(ℓ−1))
                        ≪ (N/L)(1+log L)^C 2^{ω(q)}.
```
Here N/h≥N^.499 for the uniform prime upper; h=1 is the ordinary prime upper. The second inequality follows by taking a product of (1+1/(2(ℓ−1))) over prime divisors, bounded by a power of log log N. Over all q≤N^.501 the reciprocal sum of 2^{ω(q)} is O(L²) by 2^{ω(q)}≤τ(q). On a fixed union of the enlarged splice collars it is O(L^{3/2}): partial summation of Σ_{q≤y}τ(q)≪y log(2y) over each interval, with endpoint exponent O(L) and log-length O(√L). Therefore the summed two remainder bounds, including the physical prime and 1/q factors, are O_F(N(1+log L)^C(L^(−3)+L^(−5/2)))=o(M).

Consequently in (1) one may replace **the complete** H_N(q,m) by the displayed three-term expression at joint o(M) cost. One must keep its outer minus sign. The leading term thus uses the concrete signed product (N/φ(N)) μ(q)c_q(m)F′(log_m q)/(φ(q)log m) with positive exterior factor 1/2. The two derivative corrections are explicit but not generally estimated separately here. This statement concerns q on the window in (1), not an assertion of equidistribution of primes beyond the root.

For the subfamily ω(q)≤.36 log L the leading term alone does suffice in the summed sense. The all-q first-order Taylor remainder bound is O_F((1+log L)^C/L²). The reciprocal weight 2^{ω(q)} on this subfamily is at most Σ_{r≤.36 log L}(2Σ_{p≤N^.501}1/p)^r/r! = L^{.36 log(2e/.36)+o(1)}, whose exponent is <.98. Combining with the same prime upper gives o(M), even for any fixed further restriction on q. This is a statement about the number of distinct prime factors of a *primitive denominator*, not the true rank of m or an arithmetic sign for the surviving frequencies.

**Equivalent physical progression expansion, not an extra gain.** Subtract 1/φ(q) from c_q(m) in (1), harmless since q is a fixed positive power and H≪L. Opening c_q and its principal gives true progression discrepancies at e|q. After the same radial freezing, ordinary BV eliminates e≤√N/(log N)^B₀ for B₀ sufficiently large; the coefficient bound after summing r=q/e remains O(L²). The remaining e thus have r=q/e≤N^d(log N)^B₀, while any t contributing to H obeys t≤N^(d/2+c). All prime factors of q bigger than the first bound must really belong to e. Nevertheless, for e at or above the lower endpoint Q*=N^(.5+d/2−c) of the retained band, the entire r,t convolution is unrestricted and collapses exactly to μ(e)F(log_m e) (unit r=t=1 survives after divisor counting). Indeed the numerator coefficient is μ(e)Σ μ²(r)μ(t)F(log_m(ert))/r t over pairwise coprime r,t,e and r,t coprime to N; for fixed k=rt>1 squarefree the μ sum over splits is zero. For √N/log^{B₀}N≤e<Q*, omitted q=e r<Q* are on the full angular plateau with margin from its edges, where H is arbitrary-log small. Thus the primitive localization must **not** be double-counted as elimination of the numerical central divisors near sqrt(N).