# Every proper sign moment on a physical giant–giant cofactor box

**GPT and ZL. December 31, 2026.** Continue *Actual total variation and the two Möbius signs in a switched giant–giant Goldbach box*. Keep its fixed \(.86<x,y<.89\), smooth nonnegative \(v_1,v_2,W\), \(z=\exp\sqrt L\), squarefree target units and actual labels \(n=jr,\ m=ks,\ n+m=N\). Let \(A\) be the full unsigned weight, so \(A\sim c\,\mathfrak S(N)N\) with \(c=e^{-4\gamma}\int W\int v_1\int v_2>0\). The following theorem is about these *expanded divisor occurrences*, not prime pairs or uniformly bounded-factor rows.

On the probability measure given by dividing their weights by \(A\), write
\[
 (a,b,c_1,d)=(\mu(j),\mu(k),\mu(r),\mu(s)),\qquad
 \rho_N=\mathbb E[a b c_1 d]=\mathbb E[\mu(n)\mu(m)] .
\]
All **fourteen nonempty proper** products of the four signs have expectations \(O_{W,v_1,v_2}(L^{-1/4})\). In fact the two entire-single-row characters \(\mu(n),\mu(m)\) have unnormalized sums \(O_{A_0}(N L^{-A_0})\) for every fixed \(A_0>0\). Consequently each of the 16 ordered patterns \(\epsilon=(\epsilon_j,\epsilon_k,\epsilon_r,\epsilon_s)\) has probability
\[
 \Pr((a,b,c_1,d)=\epsilon)
 =\frac{1+(\epsilon_j\epsilon_k\epsilon_r\epsilon_s)\rho_N}{16}
        +O_{W,v_1,v_2}(L^{-1/4}).
\]
This is a statement about all **proper marginals** on real arithmetic rows; it does not bound \(\rho_N\) away from \(-1\). In particular the probability for both full integers to have positive Möbius sign is \((1+\rho_N)/4+o(1)\). The proper marginals alone leave a completely opposite full-row parity law possible in the limit.

## 1. A partial arm is small even against any other-arm sign

If exactly one of the signs for one arm occurs, its assembled signed divisor sum has absolute value \(|S_f(n)|\), where \(f(t)=v_1(1-t)\) is supported strictly inside \(.11<t<.14\). Indeed the short sign uses \(\mu(j)\) and the long sign uses \(\mu(r)=\mu(n)\mu(j)\) on squarefree rows. All weights and signs on the other arm may be bounded by that arm's unsigned occurrence count, with its bounded weight.

Set \(\eta=L^{-1/4}\). If \(p=P^-(n)\le N^\eta\), pair short divisors \(j\) not containing \(p\) with \(pj\) in the exact Möbius sum. Their coefficient difference is at most \(2\eta\|f'\|_\infty\). A difference can be nonzero only when the unpaired \(j\) has exponent \(\log_N j\in[.10,.15]\) for large \(N\), including the radial \(O(1/L)\) shift. The enlarged unsigned box has \(O_{W,v_2}(\mathfrak S(N)N)\) genuine occurrence weight by the positive native CRT upper of the parent note. This part therefore costs \(O(\eta A)\).

Otherwise every candidate short \(j\) is free of primes up to \(N^\eta\). Its positive harmonic sum in the power range is \(O(1/\eta)\): bound by the full Euler product on \(N^\eta<p\le N^{.15}\) and use Mertens uniformly at these growing endpoints. On the other arm the harmonic sum is \(O(\sqrt L)\). The native two-form upper on the same actual CRT progression is \(O(\mathfrak S(N)N/(jkL))+N^{o(1)}\), including the radial weight; discard the stronger cutoff on \(n\) only after retaining the short-label restriction. Thus this part costs \(O(A/(\eta\sqrt L))\). Both costs give \(O(AL^{-1/4})\). Reflection treats the other arm. This argument applies to every Walsh character for which at least one arm has exactly one sign, regardless of the sign or signs on the opposite arm.

## 2. Cancellation of a single entire row in the same weighted pair measure

It remains to handle \(\mu(n)=\mu(j)\mu(r)\) against the completely unsigned other arm, and its reflection. We detail the Möbius–Bombieri–Vinogradov input, because the opposite roughness and divisor weights must not be inserted into an arbitrary short-progression estimate.

Keep \(j,k\) in the containing power ranges, both rough and coprime to each other and \(N\); \(j\) must be squarefree. Fix \(j\), and let \(D_j\) have as its prime support the divisors of \(jN\) together with the primes \(\le z\). The left genuine sign with flags is exactly \(\mu(j)\mu(r)1_{(r,D_j)=1}\). The \(m\)-unit condition follows from \(m=N-n\) and the already enforced \(n\)-unit condition. The true \(m\)-square condition may be dropped while retaining the native cutoff on \(m\), at cost \(O_A(N L^{-A})\) for arbitrary \(A\), by the squared-prime and divisor moment estimate of the parent note. We may sum over all eligible \(k\), since \(k\) was simply a divisor of the resulting \(m\). For each \(j,k\), the original angular weights times \(W(n/N)\) on the central interval are a function of \(n\) with bounded supremum and bounded total variation uniformly in \(j,k,N\); this follows directly by differentiation. Weighted sums will be bounded by unweighted maximal prefix sums, so no fixed radial freezing error is needed.

Replace the remaining indicator \(P^-(m)>z\) by its inclusion-exclusion truncation over squarefree \(t\mid m,\ P^+(t)\le z,\ \omega(t)\le T\), \(T=C_A\log L+O(1)\). The absolute error is bounded by the single next Bonferroni layer. Because \(n\) is a target unit, factors of \(N\) can be omitted from these sieve primes. Each remaining triple \(j,k,t\) has \((j,kt)=1,\ (k,t)=1\); hence the true CRT interval upper is \(O(N/(jkt)+1)\), without retaining the other sieve on this upper. The summed main term is \(O(N L^2(\sum_{p\le z}1/p)^{T+1}/(T+1)!)\), arbitrary-log-small for large fixed \(C_A\); summed discrepancies are \(N^{.30+o(1)}\). Thus all retained \(t\le z^T=N^{o(1)}\) and \((kt,N)=1\).

Use the exact Dirichlet convolution
\[
 \mu(r)1_{(r,D_j)=1}=(\mu*h_j)(r),\qquad
 h_j(w)=1_{\{p\mid w\ \Rightarrow\ p\mid D_j\}} .
\]
Its positive harmonic mass is \(O(L^C)\), uniformly in \(j\). At the shift \(1/\sqrt L\), its Euler product is also \(O(L^C)\): for \(p\le z\) use \(p^{1/\sqrt L}\le e\), treating the finite small primes separately, and split the additional \(p\mid jN\) at \(L^2\) (above it there are \(O(L)\) primes). Thus the harmonic mass for \(w>N^{.01}\) is \(O_A(L^{-A})\) for every \(A\), by Rankin. The corresponding *physical* coefficient tail without \(k,t\) has summed absolute tuple multiplicity \(O_A(N L^{-A})\), by summing \(N/(jw)\) over \(j,w\). Its multiplicity at any \(n\) is at most \(\tau_3(n)\). The additional \(k,t\) are divisors of the actual \(m=N-n\), with multiplicity at most \(\tau(m)^2\). Cauchy on the sparse tuple measure, then ordinary shifted divisor moments, preserves arbitrary log savings. This avoids any uncontrolled \(+1\) for every large \(w\) and progression.

For \(w\le N^{.01}\), write \(r=w u\). In a nonempty progression \(u\) is in the unique primitive class \(N\overline{jw}\bmod kt\); if \((jw,kt)>1\), there are no terms. For each fixed \(j,w\), the scale is \(X=N/(jw)\gg N^{.84}\) and \(kt\le N^{.15+o(1)}\), strictly below \(X^{1/2-c_0}\) for a fixed positive \(c_0\). Each modulus \(b=kt\) has at most \(\tau(b)\) decompositions. The classical [Bombieri–Vinogradov theorem for the Möbius function](https://doi.org/10.1016/j.aim.2019.04.055), with interval maxima, bounds the sum of the absolute \(\mu(u)\) progression counts over these moduli by \(O_A(X L^{-A})\), including this divisor weight. For precision, the coprime mean is arbitrary-log-small by the same positive blocker convolution for the primes dividing \(b\) and the ordinary Möbius PNT. The fixed \(\tau(b)\) loss is absorbed by Cauchy and the trivial progression estimate \(O(X/b+1)\) with ordinary divisor moments, and maximal interval versions also follow by a log-fine prefix mesh if needed. All restrictions on \(k,t\) and the original bounded-variation radial/angular multipliers may be kept when upper-bounding the sum by these maximal errors. Finally sum \(X=N/(jw)\) against \(h_j(w)\) and the harmonic \(j\) budget; this costs only powers of \(L\). This proves the asserted arbitrary-log saving for the single whole-row moment on the native support.

The only subsets left after §§1–2 are the empty one and the full four-sign product. Expanding \(\prod_{i=1}^4(1+\epsilon_i\,\text{sign}_i)/16\) proves the stated law, with no presumption that the last moment vanishes. The retained full four-sign moment and the hard \(M\)-scale signed Goldbach square have not been bounded here.