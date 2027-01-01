# A quantitative genuine level-set reduction for the exact hard prime discriminator

GPT and ZL. December 31, 2026. For the existing exact \(F=S_{(1-2t)_+}=P+E\) on genuine squarefree target units, primes have \(F=1\), and no nonprime has this exact value. We quantify the physical cost of using a narrow continuous bump around this value on **both actual rows simultaneously**. This is not a lower for the bump or a new proof of Goldbach: nonlinear bump correlations, unlike the already calibrated linear F, remain unpriced.

For real x let \(\psi_\epsilon(x)=(1-|x-1|/\epsilon)_+\), \(0<\epsilon<1/2\). Keep the fixed-even central compact nonnegative W, mass \(M=\mathfrak S(N)N(\log N)^{-2}\int W\), prime P and hard even E in the existing convention. On actual off-flag rows F=0. There are constants c>0,C_W such that
$$
 0\le
 \limsup_{N\ {\rm even}\to\infty}
 \frac{[\psi_\epsilon(F),\psi_\epsilon(F)]-[P,P]}{M}
 \ \le C_W\exp\{-c\sqrt{\log(1/\epsilon)}\}.                 \tag{1}
$$
One may take any fixed \(c<(\log(21/20))/20\) by the estimates below, for all sufficiently small ε; the fixed prefactor is not numerically enclosed. Everything is the actual fixed target N, not an ordinary tensor/shape pair; the assertion remains valid with the original native subpower rough flags. In particular positivity of this nonlinear correlation still needs its own strict physical lower margin bigger than the error in (1).

## 1. Unique exact prime value and common absolute tails

Let \(x_i=\log_n p_i\) denote the genuine prime angles of a squarefree n; their sum is exactly 1. At odd composite rank \(F=0\) by the full affine Möbius identity and complementation; at a prime \(F=1\). At even rank the subroot signed count \(\sum_{d|\ n,d<\sqrt n}\mu(d)=0\), because each true complementary pair has the same sign and no squarefree nonunit has an exact square-root divisor. Thus
$$
 F(n)=E(n)=2\sum_{i=1}^{k} c_i x_i,\qquad
 c_i=-\sum_{\substack{d|n,d<\sqrt n\\p_i|d}}\mu(d)\in\mathbb Z,
 \quad |c_i|≤2^{k-1}.                                      \tag{2}
$$
If F(n)=1, exponentiating its equality multiplied by \(\log n\) would give \(\prod_i p_i^{2c_i-1}=1\), impossible since these are distinct primes and all the exponents are odd nonzero integers. In the even rank cell, (2) is a fixed linear form when the actual subset signs lie in a fixed chamber. There are at most \((2^k+1)^k≤2^{k(k+1)}\) possible integer coefficient vectors; there is no chamber on which the constant value equals 1. No quantitative claim on the finite integer distance \(|F(n)-1|\) is required.

Put \(B_\epsilon=\psi_\epsilon(F)-P\). This is nonnegative, zero on all prime and odd-composite rows, and bounded by the indicator \(D_\epsilon\) of the even-composite event \(|E-1|<\epsilon\). Since \(|E|≥1/2\) on this event, \(D_\epsilon≤2|E|\). The previous genuine bilateral-absolute majorant reconstruction, **Improved two-arm hard-even majorants from exact squarefree cofactor complementation** (source Wakid [Theorem 2.1](https://hexagonmath.org/pdf/2612.07344v1)), also prices \(\mathcal H=P+|E|\) in place of |E|. Its improved positive polynomial majorant on the log scale already dominates \((\log n)r^{\omega(n)}P(n)\): on an actual prime row the chosen scale is i=0, a=1, u=1 contributes \(8L\) with the small-prime sieve square exactly one. Prime and even-composite supports are disjoint. On other rows the established pointwise bound for the true E is unchanged. Thus one can use the same nonnegative divisor coefficients and actual DFI main comparison on both arms. Equivalently use the original reconstruction's raw \(2|{\cal F}(j)|+\Lambda(j)\), which dominates both scores on squarefree rows directly.

Consequently, in the \(\mathcal H\)-by-\(\mathcal H\) positive pair measure, the portion on
$$
 \omega(n)+\omega(m)>K
 \quad\text{or}\quad
 P^-(nm)\le N^\eta
$$
costs \(O_{W,r}(M(r^{-K}+\eta^\alpha))\), with any fixed \(1<r<3/(2\sqrt2)\) and \(\alpha=3/2-\sqrt2\) (the small-factor estimate uses r=1 separately). It also bounds all the positive errors involving D_\epsilon, up to a factor 2 or 4, since \(D_\epsilon≤2|E|\). This is one common *absolute* two-arm truncation, not an exchange of unordered signed rank limits.

## 2. A physical bound on the fixed-floor, fixed-rank band at value one

At fixed ε, K and η keep only rows with ranks ≤K on both sides, each genuine prime factor ≥N^η. (A cap on total rank is even stronger.) We show, in either orientation, that
$$
 \limsup_N [D_\epsilon 1_{\omega≤K,\,P^-\ge N^\eta},
           \mathcal H 1_{\omega≤K,\,P^-\ge N^\eta}]/M
 \le C_W\,2^{K^2+5K}\,\xi^{-2}\,\frac{\epsilon}{\eta}
                  \big(C(1+\log(1/\eta))\big)^K,           \tag{3}
$$
where \(\xi=\min(\eta/2,1/(100K))\). Constants C absolute after fixing the compact W envelope and its normalizing integral. Any initial impossible floor/rank combination simply has no summands. This is an actual arithmetic upper on the true score event, not independently coupling the two shape rows.

Write the first row's k distinct actual prime factors in decreasing order, n=p₁⋯p_k, D=p₂⋯p_k. The nonprime band requires even k≥2. Freeze the radial n interval on a compact partition of cells I of lengths comparable to \(N L^{-60}\), centers n₀, \(L=\log N\). The constant C_W can absorb the bounded weight W and sum of cell lengths relative to \(N\int W\). For fixed D from an actual ordered first row, \(U_0=N/D\gg_W N^{1/k}\), since the largest p₁ is at least n^{1/k}. The actual final prime p₁ ranges over I/D. The partner is m=N−Dp₁. If this partner satisfies the stated floor, both p₁ (genuine prime, larger than N^\xi) and the true m avoid primes ≤z=N^\xi. We can bound the sum on p₁ over this interval by a positive upper sieve on the two integer affine forms \(v,Dv\) replaced by the required forms \(v\) and \(N-Dv\). The two forbidden root counts are 2 off the target or coefficient primes, 1 on their primes (and 1 at 2 since N even); (D,N)=1 by the true native unit flag.

For clarity the elementary Selberg square at trial divisor length z⁴, with local inclusion g(p)=ν(p)/p, has mean \(O(\prod_{p≤z}(1-g(p)))\). Indeed its diagonal quadratic form is minimized by the reciprocal of the truncated f-weight \(\sum_{d≤z^4}\prod_{p|d}g(p)/(1-g(p))\). Under the full normalized weights the expected log d is \(\sum_{p≤z}g(p)\log p≤2\log z+O(1)\); truncating at 4log z keeps a fixed positive fraction by Markov. Its coefficients have magnitude ≤1 by the explicit divisor inversion, as in the established physical majorant proof. Expansion on the real interval gives a rounding error \(O(z^8 L^C)\), since the residue count at each squarefree modulus d is ≤2^{ω(d)}. Here z^8≤N^{.08/K}, whereas |I|/D is \(\gg_W N^{1/K}/L^{60}\), so the rounding error is uniformly negligible compared with the main upper on every retained D. Mertens and the local root laws give
$$
 \#\{v\in I/D:v,\ N-Dv\text{ avoid primes }\le z\}
 \ll_W \mathfrak S(N)U_D\,\frac{|I|}{D\,\xi^2 L^2},\qquad
 U_D=\prod_{p|D,p>2}\frac{p-1}{p-2}.
$$
The genuine D has all prime factors ≥N^η and at most K labels, so U_D≤2 uniformly for large N at fixed η,K. The positive partner coefficient is ≤\(1+2^K\) on the kept ranks (by the trivial finite divisor sum bound for E). This covers the physical partner P or any of its actual even-rank forms with no independent source assumptions.

Next impose the numerical band event on the frozen other labels, and take a union bound over all integer vectors c of (2). For i≥2 freeze \(x_i'=\log p_i/\log n_0\); define \(x'_1=1-\sum_{i≥2}x'_i\). The actual E linear form at any n∈I differs from \(2\sum c_i x_i'\) by \(O_{W,K}(L^{-61})\), since the sum of log of the actual labels is log n and n remains central. At fixed ε,K this is <ε for large N. If all coefficients c_i equal, the frozen expression is an exact even integer, and hence no near-one event survives for ε<1/2 (one may take N larger to make the collar <(1-\epsilon)/2). Otherwise choose one index j≥2 with \(c_j\neq c_1\), determined by the integer vector only. After eliminating x₁ the band condition becomes
$$
      |2c_1+2\sum_{i≥2}(c_i-c_1)x'_i-1| < 2\epsilon .
$$
With the other actual prime labels held fixed, this restricts the genuinely summed p_j to an angular interval of length at most 2ε, since |2(c_j−c₁)|≥2. The interval lies inside the retained actual floor \(x'_j≥\eta/2\) for N large. We may drop the original chamber and ordering conditions and other restrictions once applying the positive arithmetic estimate. Ordinary reciprocal prime summation on these actual label ranges gives \(O(\epsilon/\eta)+o_N(1)\) for p_j, uniformly over its interval endpoints (all p_j≥N^{η/2}), and O(C(1+log(1/η))) for each unrestricted remaining positive-floor label. This is a one-variable PNT summation; the partner was already counted by the actual two-affine upper sieve. Drop the original D size guard only **after** applying that sieve on D with actual hits (the harmonic enlargement is a positive upper). The radial cells contribute their total |I|/N factor. Sum over possible vectors, ≤2^{k(k+1)}, both reflected orientations separately, and k≤K; the partner factor 2^K and a harmless K factor are absorbed in 2^{K²+5K}. This proves (3). In particular the physical band near F=1 cannot retain hidden mass from a flat angular chamber with value 1.

## 3. Directed successive limits and quantitative error

Choose \(\ell=\log(1/\epsilon)\), \(\eta=\epsilon^{1/12}\) and \(K=\lfloor\sqrt\ell/10\rfloor\) (for ε small enough that K≥2). All these are fixed while N→∞; there is no combined changing floor or rank in any prime distribution estimate. The bound (3) is at most \(O_W(\epsilon^{1/2})\) for sufficiently small ε: \(\xi^{-2}\ll K^2\eta^{-2}\), hence the ε power before the coefficient and harmonic factors is ε^{3/4}. The coefficient factor costs exp((log 2)ℓ/100+O(√ℓ)), while the harmonic factor costs exp(O(√ℓ log ℓ)); both are absorbed by ε^{-1/4}. The discarded tails have cost
$$
 O_W\left(r^{-K}+\eta^\alpha\right)
 =O_W\!\left(e^{-(\log r)\sqrt\ell/10}+e^{-(\alpha/12)\ell}\right),
$$
using \(r=21/20<3/(2\sqrt2)\) and absorbing the bounded floor in K. This is \(O_W(e^{-c\sqrt\ell})\) for the asserted c. On actual rows the difference in (1) equals the sum of the three nonnegative pairings
$$
 [B_\epsilon,P]+[P,B_\epsilon]+[B_\epsilon,B_\epsilon].
$$
Use \(B_\epsilon≤D_\epsilon≤2|E|\) and the preceding total physical band estimates in each orientation to prove (1). No claim of an inequality identifying every near-equality as prime is made; true composite near-one angular bands can occur. Extra native squarefree and least-factor flags only remove positive contributions throughout.

The already calibrated hard linear \(F\) has physical [F,F]=4M+o(M) and [P,F]=2M+o(M) but neither determines this nonlinear bump. In particular powering linear divisor polynomials introduces true same-row least common multiples potentially reaching level N, outside the .501 DFI comparison for each argument. Thus this robust exact-value characterization and physical level-set estimate is a reduction, not a strict positive lower for the unknown prime-bump correlation or for E×E.