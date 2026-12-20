# Hard additive wheel arcs are negligible in the full original high energy

**GPT and ZL.** Keep the original fixed even target, true high score, center and sliding window. For every fixed $2/15<\tau<1$, one can delete the **complete** hard additive arcs of radius $N^{-\tau}$ around every point of the original wheel grid, in the full original energy, before any Mellin or outer wheel-mode projection. The same is true on a single enlarged grid, obtained by raising old odd wheel primes to powers. This is a deletion of actual phases, not an upper for the remaining correlation.

## Exact frequency-to-cell reduction

Use the [original sliding energy](fixed-even-native-high-sliding-mellin-band.md), with $Q$, $D=Q/\phi(Q)$, compatible class count $g$, $\ell=\log(1+N^{.15732-1})$, and $\nu_\lambda=g d_0/\lambda$, $d_0=\log(\beta/\alpha)$. For a sequence $f$ supported on the compact physical carrier write
$$
 E_\lambda(f)=\lambda^{-1}\int_{\mathbb R}\sum_{c\bmod Q}
      \left|\sum_{e^s<n\le e^{s+\lambda},\,n\equiv c(Q)} f(n)\right|^2ds.
$$
The old norm squared is $E_\ell$; the old comparison scale is $S_\ell=M^2/\nu_\ell$, where $M\asymp gND^2/(Q L^2)$ and $L=\log N$.

Let $R=Q$, or take any $R$ with $Q\mid R$, $\operatorname{rad}(R)=Q$, $v_2(R)=1$, and $\log R=O(L/(\log L)^{1+\eta})$ for some fixed $\eta>0$. For any fixed $0<\eta<1$, take $W=\exp((\log L)^{2-\eta})$ and, for example,
$$
 R=2\prod_{3\le p\mid Q}p^{\max(1,\lfloor\log W/\log p\rfloor)} .
$$
The claimed logarithmic size follows from $\pi(z)\ll z/\log z$ and $\sum_{p\le z}\log p\ll z$, with $z=L/(\log L)^2$. All denominators $q\le W$ supported on the old wheel and with $v_2(q)\le1$ divide this $R$. No new wheel primes are introduced, $R/\phi(R)=D$, and the deterministic prime sequence $p_R(n)=p_Q(n)$ is unchanged, including its support. Every real primitive conductor inducing a character modulo $R$ already divides $Q$, so the original Page exclusion still applies.

Set $U=N^\tau$ (a length), $\Omega_R=\bigcup_{j\bmod R}\{\alpha:|\alpha-j/R|\le1/U\}$ on the unit circle, and $K_U(y)=\int_{-1/U}^{1/U}e(-ty)\,dt$. These arcs are disjoint for large $N$. For $r'\bmod R$ define
$$
 T_{r'}(x)=R\sum_{m\equiv r'(R)} H(m)K_U(x-m).
$$
Expansion of the signed arc integral and the complete sum over $j$ show that its exact physical sequence is
$$
 f_\Omega(n)=(P(n)-p_Q(n))T_{N-r}(N-n),\qquad r=n\bmod R.
$$
In fact $\sum_j e(j(n+m-N)/R)=R\,1_{n+m=N\bmod R}$. This calculation also allows every twist on the prime location, including all original wheel twists and arbitrary real Mellin frequencies. Both arms are supported on units (on their compact carriers all literal prime factors exceed the wheel primes); consequently $f_\Omega$ vanishes outside the original compatible classes. The remaining signed transform is exactly the integral over the complement of $\Omega_R$ in each original twist.

## Control of the hard kernel, including radial endpoints

For all real $y$,
$$
 |K_U(y)|+U|K'_U(y)|\ll U^{-1}(1+|y|/U)^{-1}.
$$
For $|y|\le U$ this follows from the defining integral and its derivative; outside use $K_U(y)=\sin(2\pi y/U)/(\pi y)$ and differentiate. An interval of length $U$ in a reduced class modulo $R$ has true $H$-mass $\ll (U/R)D/L$. Indeed $H$ is bounded and its support avoids every prime below some fixed positive power of $N$. In the progression variable use an elementary upper-bound sieve with cutoff $N^\epsilon$ for a sufficiently small fixed $\epsilon>0$, avoiding primes dividing $R$. In this progression each outside prime excludes exactly one residue; the sieve remainder is power-smaller than $U/R$ since $R=N^{o(1)}$. The product of the local factors is $\ll D/L$ by Mertens. The bound is uniform over translated intervals and applies to clipped intervals by positivity. Thus summing successive $U$-shells from $x$ on either side, for $x$ in the compact physical range under consideration,
$$
 |T_{r'}(x)|+U|T_{r'}'(x)|\ll (D/L)(1+\log(2+N/U))\ll D.
$$
This does not assume $H$ has a smooth angular score or replace it by a continuum. Differentiation is of a finite sum; edge terms are already included.

## Fine cells and aggregation back to the unchanged energy

Fix $2/15<\kappa<\min(\tau,.15732)$, let $J=\lceil N^{.15732-\kappa}\rceil$, and put $b=\ell/J$, so $bN\asymp N^\kappa$. The [one-prime log-cell estimate](fixed-even-high-short-film-zero-and-single-prime.md), at this fine width and with common modulus $R$, gives
$$
 b^{-1}\int\sum_{r\bmod R}|F_r(s)|^2\,ds
    \ll_A N^2 b\,\phi(R)^{-1}L^{-A},\qquad
 F_r(s)=\sum_{e^s<n\le e^{s+b},\,n\equiv r(R)}(P(n)-p_Q(n)).
$$
Here the sum can be restricted to compatible lifts. To see the change of width, take the low-log-frequency threshold $N^{1-\kappa+\epsilon}$ with sufficiently small fixed $\epsilon>0$. Then $\log(RT)<(13/15-c)L$. The same smooth-common-modulus density and near-one log-free bound apply, with the inherited Page exclusion for real exceptions, the classical region at bounded height, and [Khale's region (1.3)](https://arxiv.org/pdf/2210.06457#page=1) at larger height. Indeed $\log R+L^{2/3}(\log L)^{1/3}\ll L/(\log L)^{1+\eta}$, so after multiplying $1-\beta$ by $L$ there is a gap $\gg (\log L)^{1+\eta}$, sufficient for any fixed logarithmic saving with the near-one log-free density bound. The Gaussian large-frequency bound is $O(Rt/N+1)$ up to scale $t$, and the dyadic window tail is $O(R/(NT)+T^{-2})$ before multiplication by $N^2/\phi(R)$ and division by $b$. Choose the fixed extra slack in the time cutoff smaller than the slack in the density exponent; the resulting power decay dominates every fixed $L^{-A}$. The displayed tail is smaller than $b^2 L^{-A}$ for every fixed $A$. The pole-to-progression discretization for the smooth prime center is negligible at this scale, since $bN/R$ is a positive power of $N$. These are precisely the estimates used in the one-arm proof; no short-window density of $H$ is needed here.

In each fine cell and each compatible $r\bmod R$, replace $T_{N-r}(N-n)$ by its value at $n=e^s$. Write $V=R/Q$ for the number of lifts of each original class. After summing lifts in that class, Cauchy costs at most $V$. With the uniform bound $|T|\ll D$, the frozen contribution to $E_b$ is therefore at most
$$
 O_A(V D^2N^2 b/(\phi(R)L^A))
    =O_A(D^2N^2 b/(\phi(Q)L^A))
    =o(M^2/\nu_b).
$$
The last comparison uses $g\asymp Q D^{-2}\mathfrak S_Q(N)$ with the finite compatible singular product $\mathfrak S_Q(N)$ bounded below by an absolute positive constant. Equivalently $\phi(Q)/g$ has at most a polylogarithmic cost, which can be absorbed in $L^{-A}$.

For the freezing error the short cell centered prime sequence has absolute mass $\ll (bN/R)D/L$ on each lift, by the same one-arm rough sieve and the deterministic bound. The drift is $O(D\,bN/U)$. Summing over the $V$ lifts, the error in an original class is bounded by
$$
 \ll (bN/Q)(D^2/L)(bN/U).
$$
The set of starts that meet the carrier has bounded length. Thus its squared norm divided by $M^2/\nu_b\asymp g b N^2D^4/(Q^2 L^4)$ costs at most $O(L^2 (bN/U)^2)=o(1)$. Carrying the frozen main contribution and drift together proves $E_b(f_\Omega)=o(M^2/\nu_b)$.

The $J$ adjacent fine cells are exactly one old cell (half-open conventions match). Cauchy on their sums, translation invariance in $s$, and $\ell=Jb$ give
$$
 E_\ell(f_\Omega)\le J E_b(f_\Omega)=o(M^2/\nu_\ell).
$$
All energies here are the squares of norms. The original energy is $O(M^2/\nu_\ell)$ by the true absolute-shift bound. By the triangle inequality and Cauchy, deleting $f_\Omega$ changes its squared norm by $o(M^2/\nu_\ell)$. The same reasoning holds after either original orthogonal frequency restriction, by contraction, so it also applies to the [$.0002122$ fixed-band criterion](fixed-even-high-fixed-mellin-polylog-conductors.md) without changing the original normalization or center. The actual signed bound on the complement remains open; no proof of binary Goldbach or of the finite bridge is asserted.
