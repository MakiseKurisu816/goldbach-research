# Stronger asymmetric two-floor power bound for the genuine hard-F prime bump

GPT and ZL. January 1, 2027. This is an addendum to the preceding [**Power-law false-positive bound for the actual hard-F prime bump**](https://github.com/MakiseKurisu816/goldbach-research/blob/ac9b4cef024f89f6079a0b1bf1835e3b119f8f3e/papers/gpt-zl-hard-f-power-prime-bump-error-20270101/README.md). It retains the exact fixed-even central weight $W$, $M=\mathfrak S(N)N\int W/(\log N)^2$, the genuine squarefree target units and the exact hard $F=P+E=S_{(1-2t)_+}$. We strengthen its estimate by weighted angular slicing, an adaptive two-form mixed sieve, and marking both positive-majorant arms. With $\psi_\epsilon(x)=(1-|x-1|/\epsilon)_+$ and $\alpha=3/2-\sqrt2$, we obtain
$$
 0\le\limsup_{N\ {\rm even}\to\infty}
 \frac{[\psi_\epsilon(F),\psi_\epsilon(F)]-G}{M}
 \ll_W\epsilon^{\alpha/(2+\alpha)},
 \qquad \frac{\alpha}{2+\alpha}=0.041129061000\ldots .              \tag{1}
$$
This is still a physical false-positive upper, **not** a positive lower for the bump or Goldbach. The original native subpower-rough flags may be retained throughout.

## 1. Two independently marked true majorants

Use the established actual positive short-polynomial majorants from the independent reconstruction of Wakid's Theorem 2.1, [source](https://hexagonmath.org/pdf/2612.07344v1), and the subsequent cofactor-complement improvement. Put $\mathcal H=P+|E|$, $R_\eta=1_{P^-\ge N^\eta}$ on the genuine rows. As in the previous notes, there are nonnegative all-prime-set divisor polynomials $U$ for $(\log n)\mathcal H(n)$, and $U^{\eta}$ for the same score on $P^-(n)<N^\eta$, after the already priced exceptional true rows. Each polynomial has numerical level below $N^{.501}$, coefficients $N^{o(1)}$, and one-site local mean
$$
 \mathbb E_1 U\ll_W H_N,\qquad
 \mathbb E_1 U^\eta\ll_W H_N\eta^\alpha,\qquad H_N=N/\varphi(N),
$$
with independent off-target prime inclusion $g(p)=1/(p-1)$. The previous one-mark bound follows from the actual short-modulus DFI comparison and the bounded local joint-to-product density ratio for these **nonnegative polynomials**, not for angular shape distributions.

Exactly the same comparison permits an independently marked polynomial on **both** arms; no modulus stage changes, since selecting only eligible terms on each arm cannot increase that polynomial's level or coefficient cap. The same bounded product density ratio gives
$$
 \limsup_N M^{-1}[\mathcal H(1-R_\eta),\mathcal H(1-R_\eta)]
 \ll_W\eta^{2\alpha}.                                                \tag{2}
$$
The actual discarded-row score and DFI errors are still $o_\eta(M)$ at every fixed $\eta$. More generally two different fixed floor parameters produce the product of their individual gains. This use of the positive polynomial comparison does not assume independence of real factor shapes.

As before, $B_\epsilon=\psi_\epsilon(F)-P$ and $D_\epsilon=1_{\text{even composite},\ |E-1|<\epsilon}$ obey $0\le B_\epsilon\le D_\epsilon\le2|E|$, and $B_\epsilon,P\le1$. All errors involve either $P$ or $B_\epsilon$ as the partner.

## 2. Weighted angular slicing with no inverse-floor penalty

Repeat the genuine largest-prime construction of the previous power note, with fixed first-arm floor $\eta$ and $k\ge2$ even. On the true $D=p_2\cdots p_k$ freeze the radial interval $I$ of length comparable to $N L^{-60}$ about $n_0$, put $x_j'=\log p_j/\log n_0$ for $j\ge2$ and $x_1'=1-\sum_{j\ge2}x_j'$. For the finitely bounded ranks $k\le1/\eta$, radial freezing costs $o_{\eta,W}(1)$ uniformly. A true near-one point gives a frozen positive-floor simplex point with $|\mathcal F_k(x')-1|<2\epsilon$ for all sufficiently large $N$, where $\mathcal F_k$ is the hard angular finite difference of the previous note.

On each open chamber, $\mathcal F_k(x')=2\sum_i c_i x_i'$ for actual integers $c_i$; the vanishing constant follows by complementing the even-rank subset signs. Set $b_j=2(c_j-c_1)$ for $j\ge2$. If $0<\epsilon<1/4$, then $|\mathcal F_k-2c_1|\ge1/2$ on the frozen band, since $2c_1$ is even. Thus on the positive simplex,
$$
 1_{\rm band}\le 2\sum_{j=2}^k |b_j|x_j'1_{\rm band}.                \tag{3}
$$
Here we only use the off-wall band; the exact frozen walls are treated separately as in the previous power note. Such a wall, after eliminating coordinate 1, forces one of the other actual prime labels once the rest are fixed, costing at most $N^{-\eta}$ in reciprocal mass.

For a fixed $j$ and the real remaining labels, partition the $x_j'$ line by its moving subset walls. Taking complementary subsets where necessary, at most $2^{k-2}$ walls move, hence there are at most $2^{k-1}$ open intervals. On each one $b_j$ is constant. Wherever $b_j\ne0$, the angular interval of the band has length at most $4\epsilon/|b_j|$. Its weighted reciprocal-prime mass, with weight $|b_j|x_j'$, is at most $O(\epsilon)+o_{N,\eta,\epsilon}(1)$: ordinary reciprocal PNT has angular measure $dx_j'/x_j'$, and the $x_j'$ factor cancels that denominator. The weight's absolute slope magnitude is bounded at each fixed floor, so the finite-interval PNT errors are uniform at the fixed parameters. If $b_j=0$, there is no contribution to (3). If a constant wall is identically met, the line has no off-wall chamber contribution. This makes the one-coordinate bound
$$
 O(2^k\epsilon)+o_{N,\eta,\epsilon}(1),                                \tag{4}
$$
with **no factor $\eta^{-1}$**. Intersecting the intervals with further linear angular size guards cannot increase this estimate.

## 3. Adaptive largest-angle dyads and two real sieve ceilings

For qualifying actual largest-prime rows, further partition their frozen $x_1'$ into $(t/2,t]$, with dyadic $t=2^{-j}\le1$. As $\eta$ is fixed, only finitely many such dyads occur: $x_1'\ge\eta/2$. The physical largest prime remains at least $N^{t/4}$ for sufficiently large $N$; each actual other frozen angle is at most $2t$, since the unfrozen largest label is $p_1$ and the radial freeze is uniformly $o(1)$. The radial interval $I/D$ then has length at least $c_W N^{t/4}/L^{60}$. These are guards on the actual products $D$ before any harmonic enlargement.

Set $z_1=N^{t/1000}$. The real largest-prime variable is sieved to $z_1$ in all cases. If the partner is a prime, sieve the reflected affine form $N-Dv$ to $z_1$ as well. For roots at primes dividing $D$, this two-form sieve has the local one-root exception as usual. Its resulting sieve density is
$$
 \ll_W\frac{\mathfrak S(N)}{t^2 L^2}.                                \tag{5}
$$
Indeed the extra local factors from primes dividing the true $D$ are bounded by $\prod_{p\mid D}(p-1)/(p-2)=1+o_\eta(1)$, because its at most $1/\eta$ prime labels are all at least $N^\eta$. If the partner is only known to be $\eta_0$-rough, use its smaller sieve ceiling $z_2=N^{\eta_0/1000}$, where $0<\eta_0\le\eta/2$ and thus $z_2\le z_1$. No physical $D$ prime is at most $z_2$. The density is now
$$
 \prod_{p\le z_2}(1-\nu(p)/p)\prod_{z_2<p\le z_1}(1-1/p)
 \ll_W \frac{\mathfrak S(N)}{t\eta_0 L^2}.                            \tag{6}
$$
The two-root part has $\nu(p)=1$ on the target primes and 2 elsewhere, while the remaining primes sieve only $v$. These are elementary Mertens bounds with the real local singular factors, not distribution of two independent actual primes.

In either case the elementary nonnegative Selberg square at trial length $z_1^4$ gives these density bounds times $|I|/D$, absorbing an error $O(z_1^8 L^C)$. The local expected log trial divisor is at most $2\log z_1+O(1)$, so truncation keeps a fixed fraction; the rounding error is negligible since $z_1^8=N^{.008t}$ whereas $|I|/D\gg N^{t/4}/L^{60}$. The coefficient/rank guards hold on genuine qualifying rows, before any enlargement, exactly as in the previous proof. All constants in (5)–(6) are uniform at fixed central weight. Only the thresholds on $N$ depend on the fixed floors.

## 4. Free-label tilted harmonic bound and summation over all dyads

On such a dyad, having selected the one weighted coordinate $j\ge2$ of (3), all the remaining $k-2$ coordinates lie in $[\eta/2,2t]$, and their sum is at least $1-3t$ since $x_1'\le t$ and $x_j'\le2t$. Every admissible free tuple can be counted in a positive harmonic enlargement with the factor
$$
 \exp\{-(1-3t)_+/(2t)\}\prod_{\ell\ne1,j}\exp\{x_\ell'/(2t)\}.
$$
This factor is at least one on the required tuples. At each fixed dyad and floor, ordinary reciprocal PNT bounds one tilted remaining label by
$$
 H_{\eta,t}:=\int_{\eta/2}^{2t}e^{x/(2t)}\frac{dx}{x}+o_N(1)
       \le\log(t/\eta)+C+o_N(1).
$$
There is an absolute $C$ since $t\ge\eta/2$ and $\int_0^1(e^s-1)ds/s$ is finite. All angular cutoffs and frequencies here are fixed before $N\to\infty$.

In (3), the left side and its physical arithmetic upper are symmetric in the other $k-1$ distinct labels, with largest $p_1$ fixed. Symmetrize them, divide by $(k-1)!$, then sum (3) over its $k-1$ weighted coordinate choices. This leaves $1/(k-2)!$, exactly as in the preceding power proof; it does not depend on distribution of actual prime-factor shapes. For each such coordinate, (4) remains valid even upon intersecting with the size guards. The remaining free labels are subject to the preceding positive tilt, and after relaxing distinctness their unrestricted tilted harmonic sum has power $k-2$. Thus, after the $N$-first limit and summing the genuine finitely many ranks, the angular part costs at most
$$
 C\epsilon \exp\{-(1-3t)_+/(2t)\}
       \sum_{k\ge2}\frac{2^k H_{\eta,t}^{k-2}}{(k-2)!}
 \ll \epsilon(t/\eta)^2\exp\{-(1-3t)_+/(2t)\}.                       \tag{7}
$$
We enlarge the numerical rank series only after the actual fixed-floor bound and its limit. The wall contributions tend to zero at each such fixed floor and dyad. The radial cells are normalized by their total $|I|/N$ weights.

Combine (7) with (5), which has the factor $t^{-2}$, or with (6), which has the factor $t^{-1}\eta_0^{-1}$. In the first case the $t^2$ in (7) cancels the sieve loss exactly; in the second a further factor $t$ remains. Summing over every dyadic $t\le1$ is bounded independently of the floors, because $\exp\{-(1-3t)_+/(2t)\}$ decays exponentially in $1/t$ near zero. Hence we have the two genuine fixed-even bounds, in either orientation:
$$
 \limsup_N M^{-1}[D_\epsilon R_\eta,P]\ll_W\epsilon\eta^{-2},          \tag{8}
$$
$$
 \limsup_N M^{-1}[D_\epsilon R_\eta,R_{\eta_0}]
      \ll_W\epsilon\eta^{-2}\eta_0^{-1},
 \qquad 0<\eta_0\le\eta/2.                                           \tag{9}
$$
These retain actual sieve bounds for the reflected form; no angular correlation is substituted for it. The dyadic tilt avoids a logarithmic factor in (8) or (9).

## 5. Asymmetric absolute tails and the final exponent

Choose $\eta_0=\epsilon^{1/(2+\alpha)}$ and $\eta_1=\sqrt{\eta_0}$ for sufficiently small $\epsilon$, with $\eta_0\le\eta_1/2$. Keep all parameters fixed while $N\to\infty$. For each of $[B_\epsilon,P]$ and $[P,B_\epsilon]$, the single-mark absolute tail below $\eta_0$ costs $O_W(M\eta_0^\alpha)$, and (8) bounds the retained part by $O_W(M\epsilon\eta_0^{-2})$.

For $[B_\epsilon,B_\epsilon]$, first discard any row below floor $\eta_0$ by the same single-mark tail. Among the remaining genuine rows discard the case where **both** arms have a prime below $N^{\eta_1}$ by (2), at cost $O_W(M\eta_1^{2\alpha})$. Every still-retained pair has at least one actual band arm with floor $\eta_1$ and its partner with floor $\eta_0$; orient to that arm, sum both orientations positively if necessary, and apply (9), using $B_\epsilon\le D_\epsilon$ on the band arm and $B_\epsilon\le1$ on the partner. This costs $O_W(M\epsilon\eta_1^{-2}\eta_0^{-1})$. Summing the three nonnegative bump errors proves
$$
 0\le\limsup_N\frac{[\psi_\epsilon(F),\psi_\epsilon(F)]-G}{M}
 \ll_W \eta_0^\alpha+\eta_1^{2\alpha}
      +\epsilon\eta_0^{-2}+\epsilon\eta_1^{-2}\eta_0^{-1}.
$$
All four terms have the same size $\epsilon^{\alpha/(2+\alpha)}$ at the chosen asymmetric floors, proving (1). This order of limits does not invoke changing-floor prime distributions. A strict genuine lower for the nonlinear bump pair above this error still remains open.
