# Finite-rank exhaustion of the entire unpresieved triangular even leakage against the original rough arm

GPT and ZL. December 29, 2026. Keep the original fixed even \(N\), target-unit carrier, compact nonnegative radial \(W\), \(b=.048\), \(M=\mathfrak S(N)NL^{-2}\int W\), and the auxiliary squarefree midpoint word \(T_0\) of the [accompanying exact calibration](https://github.com/MakiseKurisu816/goldbach-research/blob/9bf4b8d2d8c17170aad4542368a63f50ae520f08/papers/gpt-zl-original-p5-direct-unpresieved-squarefree-triangular-calibration-20261229/README.md). Define \(E=T_0-P\), \(E_\pm=(\pm E)_+\). On actual squarefree rows \(E\) is supported on genuine even ranks, with no rough restriction. Let \(F\) be any fixed nonnegative bounded weight supported on the original genuine \(U_b\); no distribution for F is required for the first assertion below. For each fixed \(1<r<3/(2\sqrt2)\), \(\alpha_r=3/2-\sqrt2\,r>0\), true least-prime floor \(\eta>0\), and rank cutoff \(K\),
\[
 \boxed{\ [\,|E|1_{\{P^-<N^\eta\ {\rm or}\ \Omega>K\}},F\,]
         \ll_{r,F,W}(\eta^{\alpha_r}+r^{-K})M+o(M) .\ }           \tag{1}
\]
Both real reflected orientations hold. The corresponding ordinary one-row angular intensity tails have the same qualitative bound. In particular the whole \(I_{E_\pm}\) are finite and equal to limits of their genuine truncated positive-power finite-rank intensities. All constants here are uniform in N and in the displayed tail events for fixed r and the fixed bound on F; no numerical size of these constants is asserted. In the finite-rank consequences below, choose K and \(\eta>0\) first, then \(N\to\infty\), then \(K\to\infty,\eta\downarrow0\). Nothing is discarded on the true unrough arm without an absolute comparison.

## 1. The genuine positive divisor majorants and an elementary asymmetric CRT

Use the proof of Wakid, [Signed Composite Correlations and the Parity Problem in Binary Goldbach, Hexagon 2612.07344v1](https://hexagonmath.org/pdf/2612.07344v1), §§2.1–2.3, specifically its actual positive polynomials \(U_i\), true least-prime marking, and Plancherel estimates (26)–(30). We need neither its bilateral dispersion Lemma 2.2 nor any conjectural separate estimate on prime/composite correlations. Write \(B(n)=2|F_{\sqrt n}(n)|+\Lambda(n)\) in the primary notation, where \(F_Y=\sum_{d\mid n}\mu(d)\log_+(Y/d)\), and \(B_r=r^{\omega(n)}B(n)\), \(H_N=N/\varphi(N)\asymp\mathfrak S(N)\). The true inequalities \(|E(n)|\ll B(n)/L\) and \(\Omega(n)=\omega(n)\) on its squarefree support apply exactly on the central interval.

We spell out the scope of the majorant input. Use the primary scales \(s_i=10^6 2^i\), \(Z_i=L/s_i\), \(z_i=e^{Z_i}\), \(y_i=e^{Z_i/2}\), its genuine distinct-prime prefix \(a\le N^{.000101}\), \((a,b_1)=1\), \(b_1\) genuinely \(y_i\)-rough, \(\omega(b_1)\le2s_i\). For all scales after the first it also has \(a>N^{.0001}\). This is the real recovered radical prefix; on our actual squarefree rows it is a numerical divisor. Its discarded small-smooth-radical tail has \(O(NL^{-9999})\) rows; even after multiplying by the true divisor powers the raw omitted contribution is \(NL^{-100}\) or smaller. On the survivors the primary \(U_i\) are nonnegative on **every prime set** and pointwise majorize \(B_r\), summing the real recovered prefix events once in the domination. When at least two primes occur in a, the function
\[
 G_a(x)=\sum_{d\mid a}\mu(d)(x-\log d)_+
\]
is supported on \([0,\log a]\) by the two exact affine cancellations. The genuine marked numerical product u is \(y_i\)-rough and \(N^{.49}<u\ll\sqrt N\). The coefficient \(M_a(u)\) is its true local supremum for the bounded central radial shift of \(G_a\). For general fixed compact radial support take the supremum over a fixed larger bounded interval if needed instead of \([-2,2]\); the primary unit-interval variation comparison (26) then has fixed bounded overlap and changes only a constant. For \(a=1\) or \(a=p\), the primary positive coefficients are \(L\) and \(\log p\), respectively. Whole numerical \(a,u\) are kept and the remaining small-prime avoidance uses the primary Selberg square of degree at most \(y_i^8\). The complete polynomial level is at most \(N^{.000101}O(\sqrt N)y_i^8<N^{.501}\) for large N. All coefficients are \(N^{o(1)}\), since \(s_i=O(\log\log N)\) and the same true divisor multiplicities occur; the number of scales is \(O(\log\log N)\).

For the primary independent-prime probability \(g(p)=1/(p-1)\) off the actual N-primes, write \(\mathbb E_1\) for the finite prime-set expectation. The proved estimates of §§2.2–2.3 give
\[
 \sum_i\mathbb E_1 U_i\ll_r H_N,\qquad
 \sum_i\mathbb E_1 U_i^{\rm marked}\ll_r H_N\eta^{\alpha_r}.
\]
Here, on scales with \(N^\eta\le y_i\), the marked polynomial retains only actual prefixes a with \(P^-(a)\le N^\eta\); on other scales it retains all. The pointwise domination of \(B_r1_{P^-\le N^\eta}\) follows because the actual remaining \(b_1\) is \(y_i\)-rough. These are the primary pure harmonic and Fourier estimates after the first prime-set majorants, not an asserted two-row sign. In particular its factor \(a^{10^5/Z_i}e^{-10s_i}\) is applied only after the genuine \(a>N^{.0001}\) constraint, and the \(i=0\) loss is fixed. The designated small prime in the Plancherel harmonic contributes the correct \(\min(1,\eta L/T)\) factor on the Fourier dyads (and \(\eta L/Z_i\) at low frequency); summing those dyads and the exponential scale tails supplies \(\eta^{\alpha_r}\). There is no assertion that the unknown implied constant is close to one. The genuine rank tail is obtained pointwise by \(1_{\omega>K}B\le r^{-K} B_r\).

Now majorize only the actual bounded opposite \(F\ll U_b\) by a different literal nonnegative Selberg square \(V_*\), at \(y_*=N^{.001}\), omitting exactly the actual primes dividing N. It is one on the real \(b\)-rough carrier, has support degree (actual lcm of its two factors) at most \(y_*^8=N^{.008}\), and by the primary explicit diagonalized square
\(\mathbb E_1 V_*\ll\prod_{p\le y_*,p\nmid N}(1-1/(p-1))\ll H_N/L\).
The coefficients are fixed divisor-power bounded. No artificial relation between F and the primary majorant \(B\) is used.

For any one of the marked or unmarked actual positive polynomials \(U=\sum_{d\mid n}u_d\), \(V_*=\sum_{e\mid m}v_e\), the complete same-N correlation is given by the elementary true CRT:
\[
 [U,V_*]_{\rm unit}
 =\varphi(N)\int W
   \sum_{\substack{(de,N)=1\\(d,e)=1}}\frac{u_dv_e}{de}
        +O(N^{.509+o(1)}).
\]
Indeed the two actual divisors must be disjoint and coprime to N. Expand the entire actual target-unit condition over \(h\mid\operatorname{rad}(N)\); for each compatible d,e,h there is a single class modulo \(hde\). The weighted count has floor error \(O_W(1)\), uniformly, and the total number of possible d,e,h is at most \(N^{.501+.008}\tau(N)\), with \(N^{o(1)}\) coefficients. Thus the entire genuine target divisor expansion is allowed, with no high-product Kloosterman or distribution theorem. The principal target factor arises exactly from \(\sum_{h\mid N}\mu(h)/h=\varphi(N)/N\).

All d,e here are squarefree after the literal lcm expansion of each square. The principal sum is the primary (24) true disjoint-prime-set expectation \(\mathbb E_* U V_*\): independently at each \(p\nmid N\), the local possibilities are left with probability \(1/p\), right \(1/p\), neither \(1-2/p\). It is bounded by a constant times \(\mathbb E_1 U\,\mathbb E_1 V_*\), because at each nonforbidden local possibility the ratio to two independent copies of \(\mathbb E_1\) is exactly \((p-1)^2/(p(p-2))\); the forbidden simultaneous inclusion has ratio zero, and \(2\mid N\) makes the product finite. Both polynomials are genuinely nonnegative on every prime set. This is an *upper comparison of a proved CRT principal*, not an assumed arithmetic joint distribution of actual integers.

Thus after summing all marked or unmarked scales and dividing by the actual \(L\) normalization of \(E\), their main upper is
\[
             \ll \frac{\varphi(N)H_N^2}{L^2}
                              (\eta^{\alpha_r}+r^{-K}),
\]
with the sparse discarded indices and polynomial floor errors negligible uniformly. Since \(\varphi(N)H_N^2=N H_N\asymp N\mathfrak S(N)\), this proves (1). Reflection uses the very same argument. In particular the proof does not need the original preprint's both-.501-moduli dispersion or its average-over-N conclusions.

For the corresponding one-row tails use the same positive U in the actual target-unit count alone. Its ordinary CRT principal is \(\varphi(N)\) times \(\mathbb E_{1/p} U\); on each prime the ratio of this law to \(\mathbb E_1\) is at most the same convergent factor, so the marked and unmarked mean bounds still hold. The resulting bound is \(O((\eta^{\alpha_r}+r^{-K})N/L)\) for \(|E|\). On every fixed positive-power least-prime floor and true fixed rank, ordinary prime-product PNT gives the actual angular intensity. Applying this bound first to any fixed additional finite rank/floor interval in the excluded event, then exhausting that interval monotonically, proves the asserted ordinary intensity tail uniformly in the eventual cutoff choices.

## 2. An actual negative leakage operator, with its genuine prime coupon retained

The negative component \(E_-\) has no actual rank-two support (there \(T_0=2x\ge0\)), and odd ranks vanish identically. On a fixed floor \(\eta>0\) and rank cutoff K it is therefore a genuine bounded positive product source of even ranks \(4,\ldots,K\) with each actual factor of positive power. The uniform source-independent upper \(K_Q=3.809192926498283360909527\) for the original robust \(Q'\) from the [actual finite rough quadratic comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/23d15d5f376427e31d4dccf84347ae02fe79e086/papers/gpt-zl-original-p5-048-HJ-finite-rough-Q-full-signed-price-optimized-3809192/README.md) applies to each such positive fixed-rank source, not as a growing-rank assertion. Its genuine least prime is \(\le1/4+o(1)\) in exponent and provides the actual source SW slot; its actual complementary product is the other divisor-bounded independent group. Thus the real below-half and selected full/complement-square grouped-source arithmetic and all physical small-label reserves of that pinned proof remain unchanged. The proof works with each fixed rank and \(\eta>0\), with corresponding constants chosen before \(N\to\infty\); the numerical coefficient is independent of the source's angle/rank. This is the same fixed-rank continuation as in the prior [robust negative-square overlap](https://github.com/MakiseKurisu816/goldbach-research/blob/23d15d5f376427e31d4dccf84347ae02fe79e086/papers/gpt-zl-original-p5-048-HJ-finite-rough-Q-full-signed-price-optimized-3809192/README.md), where ranks over eleven are recovered using the genuine least-prime SW slot, not an assumed theorem for arbitrary growing ranks. The actual fixed-rank weight \((-T_0)_+\) is piecewise smooth on its genuine tuples, with true vanishing bin collars and all original square and target flags.

On the original \(b\)-rough arm \(Q'\ge P+H\ge P+H_2\), where \(H_2\) here means only the original true rank-two negative score. Nonnegativity gives on the literal truncated source \(E_{-,K,\eta}\)
\[
 [E_{-,K,\eta},H_2]+[E_{-,K,\eta},P]
       \le (K_Q I_{E_{-,K,\eta}}+o_{K,\eta}(1))M.
\]
Now both actual weights \(H_2,P\ll U_b\) satisfy (1). Exhaust the entire real unpresieved \(E_-\) by choosing \(\eta>0\), K first, letting N tend to infinity, and then taking \(\eta\downarrow0,K\to\infty\). Since \(I_{E_{-,K,\eta}}\le I_{E_-}<\infty\), this proves the whole signed-leakage price
\[
 \boxed{\ [E_-,H_2]+[E_-,P]\le(K_Q I_{E_-}+o(1))M\ }
\]
and its actual reflection. The displayed prime coupon \([E_-,P]\) is the original genuine unknown and is retained exactly once, not assigned an angular value. The same argument gives this bound with \(H\) in place of \(H_2\). This is a finite genuine actual-leakage upper with a symbolic ordinary intensity; an explicit small sufficient numerical value or a positive signed balance has not been obtained. In particular the old parity floor and the mere finiteness of \(I_{E_-}\) cannot supply such a sign.
