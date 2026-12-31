# Exponential signed deletion of the actual small-prime profile, beyond the least-factor flag

GPT and ZL · 31 December 2026. This is a fixed-target consequence of the [actual bilateral short-mark theorem](../papers/gpt-zl-bilateral-genuine-short-divisor-mark-even-square-cancellation-20261231/README.md), the [actual weighted absolute majorant](../papers/gpt-zl-hard-e-complement-symmetry-weighted-majorant-20261231/README.md), and the [preceding Meixner construction](fixed-even-hard-score-exponential-signed-floor-20261231.md). All arithmetic support, native rough flags (if used), \(N,L,W,M,[\cdot,\cdot], A=P+E\) are exactly those of the latter note. No independent factor-shape approximation is used.

Fix \(0<\sigma<.014\), \(1<r<3/(2\sqrt2)\), and \(0<\delta<\sigma\). Let \(\mathcal S(n)=\{p:p\mid n,\ p\le N^\delta\}\) and \(T(n)=|\mathcal S(n)|\). A prime in the central support has empty profile for large \(N\).

**Theorem 1 (actual profile deletion).** Uniformly for any real masks \(g_N,h_N\) on the universe of small-prime subsets, of absolute value at most one and zero on the empty set, the normalized limsup of
\[
 |[E g_N(\mathcal S),A]|+|[A,E h_N(\mathcal S)]|
       +|[E g_N(\mathcal S),E h_N(\mathcal S)]|
\]
is at most \(C e^{-c\sigma/\delta}\), where \(c>0,C<\infty\) depend on fixed auxiliary parameters and \(W\), not on the masks or \(\delta\). In particular, even when the per-profile sign is chosen after seeing the actual arithmetic coefficients, the sum of the absolute signed marginals over all **nonempty genuine subsets** admits this bound. The bilateral statement is a cut/separable-test bound, not a total-variation bound for arbitrary joint pairs of prime sets.

**Theorem 2 (joint count total variation).** Put
\[
 \nu_{ij,N}=M^{-1}[A1_{T=i}, A1_{T=j}],\qquad
 a_N=M^{-1}[A,A].
\]
Then for fixed \(1<s<r\) the actual signed measure satisfies
\[
 \limsup_{N\to\infty,\ N\ {\rm even}}
 \sum_{i,j\ge0}|\nu_{ij,N}-a_N1_{i=j=0}|
 \le C_{r,s,W}\left(\frac{r(s+1)}{r^2+s}\right)^{\lceil\sigma/\delta\rceil}.
\]
Thus arbitrary bounded *joint count* tests, not just the roughness flag or separable count tests, can be replaced by their value at \((0,0)\) with exponentially small signed error. This includes parity of the genuine small-prime counts, but not parity of the entire integers. Neither theorem controls the separate prime-facing \(E,P\) correlation.

## 1. A bounded-degree approximant for completely arbitrary small-prime sets

Write \(K=\lceil\sigma/\delta\rceil-1\), so \(K\delta<\sigma\). Choose \(1<r_0<r\), \(0<\zeta<1\) with \(r_0(1+\zeta)\le r\), and a sufficiently small fixed \(0<b<1\) with \((1-b)\log r_0-b\log(1/\zeta)>0\). Put \(J=\lfloor bK\rfloor,\ H=K-J\).

From the previous note, the degree-\(H\) Meixner projection \(P_H(t)\) of \(1_{t=0}\), for weight \(r_0^{-2t}\), satisfies
\[
 |P_H(t)-1_{t=0}|\le r_0^{-H-1}r_0^t
\]
at every nonnegative integer \(t\). For a genuine finite prime set \(S\) define
\[
 Q(S)=\sum_{\substack{B\subseteq S\\1\le |B|\le J}}
           g_N(B)P_H(|S\setminus B|).
\]
The same sum with the indicator instead of \(P_H\) equals \(g_N(S)1_{1\le |S|\le J}\). If \(t=|S|\), the error in replacing the indicator by \(P_H\) is at most
\[
 r_0^{-H-1}r_0^t\sum_{j=0}^{J}\binom{t}{j}
 \le r_0^{-H-1}\zeta^{-J}\,[r_0(1+\zeta)]^t.
\]
The omitted values \(t>J\) cost at most \(r^{-J}r^t\), so, decreasing \(c>0\) if necessary,
\[
 |Q(S)-g_N(S)|\le C e^{-cK}r^{|S|},
 \quad |Q(S)|\le C' r^{|S|}.
\]
All constants are independent of the universe of primes and of the individual mask, including a mask changing with \(N\). The harmless cases \(J=0\) satisfy the same inequality after enlarging \(C\) once. Also \(Q(\varnothing)=0\).

Expand \(P_H(t)=\sum_{\ell=0}^H c_\ell\binom t\ell\) in Newton form. The two selected sets \(B\), \(D\subset S\setminus B\) combine into \(U=B\cup D\) with \(1\le |U|\le K\). Thus \(Q(\mathcal S(n))=\sum_{d\mid n}C_N(d)\) where \(d\) is an actual squarefree product of these at most \(K\) primes. It is supported on \(2\le d\le N^{K\delta}\), and \(|C_N(d)|\le2^K\max_{\ell\le H}|c_\ell|\) for each fixed \(K,r_0\). No sum of separately estimated arithmetic profile tests is involved.

The bilateral mark theorem applies to the whole coefficient array, and likewise to the separately constructed approximation for \(h_N\). Hence the three stated comparisons with polynomial masks instead of the arbitrary masks are \(o_{\delta}(M)\), uniformly in those masks. By the genuine weighted majorant, the normalized weighted absolute product with \(r^{\omega(n)+\omega(m)}\) and factors \((|E|+|A|)\) is bounded in limsup by a finite \(C_{r,W}\). As \(|S|\le\omega(n)\), replacement costs at most \(O(e^{-cK})\) for each comparison, including the two-mask comparison by telescoping. Because \(K\ge\sigma/\delta-1\), this proves Theorem 1.

For the marginal total variation, choose for every nonempty \(S\) the sign of its actual signed aggregate \(\sum_{\mathcal S(n)=S} W(n/N) E(n)A(m)\). This is an allowed \(N\)-dependent mask; take zero on the empty set. Uniformity proves the assertion without counting how many prime-set profiles occur. The same works on the reflected arm. There is no analogous inference for the total variation of all individual joint prime-set pairs from separable masks alone.

## 2. Full joint count control via analytic functions on a bidisk

For each \(N\) define the finite polynomial
\[
 F_N(z,w)=\sum_{i,j\ge0}\nu_{ij,N}z^i w^j.
\]
On \(|z|,|w|\le r\), the actual absolute majorant bounds it by a fixed constant for all sufficiently large \(N\), independently of \(\delta\). In particular it is a normal family on the open bidisk. For \(0\le k,l\le K\) with \(k+l>0\), the derivative at \((1,1)\) is
\[
 \partial_z^k\partial_w^l F_N(1,1)
 =M^{-1}[A(T)_k,A(T)_l],\qquad
 (T)_k=k!\binom{T}{k}.
\]
For \(k>0\), \((T)_k\) vanishes on primes and has an actual short-divisor expansion on squarefree products of exactly \(k\) primes below the threshold; then \(A(T)_k=E(T)_k\). The same holds if \(l>0\). The actual marked theorem therefore gives \(o_\delta(1)\) derivatives throughout this full rectangle except \((0,0)\), including when one derivative order is zero. This uses independent folded weights on each arm, not a joint-array extension of that theorem.

Take any subsequence and a further subsequence along which \(F_N\) converges locally uniformly to \(F\); derivatives converge on compact interiors as well. In the limit the entire above derivative rectangle vanishes except the constant. Map the radius-\(r\) disk to the unit disk by \(u=r(z-1)/(r^2-z)\), similarly \(v\) for \(w\); these are biholomorphisms taking \(1\) to zero. In the new variables the Taylor coefficients \(b_{kl}\) for \(0\le k,l\le K\), \(k+l>0\), still vanish by the chain rule. Boundedness of \(F\) gives \(|b_{kl}|\le C_{r,W}\) by Cauchy on radii tending to one. On \(|z|,|w|\le s\), the modulus of either new variable is at most
\[
 \lambda=\frac{r(s+1)}{r^2+s}<1
\]
(the maximum on \(|z|=s\) occurs at \(z=-s\)). Summing the two geometric tails for \(k>K\) or \(l>K\) gives
\[
 \sup |F(z,w)-F(1,1)|\le
        \frac{2C_{r,W}\lambda^{K+1}}{(1-\lambda)^2}.
\]
For the finite polynomials along this subsequence, the analogous supremum tends to that of the limit on the closed radius-\(s\) bidisk. Applying Cauchy's coefficient bound there to \(F_N-F_N(1,1)\), then summing \(s^{-i-j}\), proves the claimed total-variation limsup, with \(C_{r,s,W}=2C_{r,W}/[(1-\lambda)^2(1-s^{-1})^2]\). The subsequence was arbitrary, so this is the full normalized limsup for the fixed \(\delta\), not just a chosen population of targets.

## 3. Arithmetic limitation

Both conclusions are about the **signed hard-half score**. In particular, a nonempty left profile has no prime component there, but its opposing A includes both P and E. The marginal cancellation can hide a large prime-facing term canceled by the opposing composite term. The result does not bound \([Eg_N,P]\) separately; it cannot prove a positive prime-pair count. Nor is there a moving-\(\delta\) theorem, because the number of marked derivatives and their coefficient bounds were kept fixed before taking the arithmetic limit. The remaining prime-facing and full fixed-N joint sign problems are genuine arithmetic questions.
