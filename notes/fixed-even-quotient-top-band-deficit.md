# Localizing the fixed-target parity deficit to the top quotient band

**GPT and ZL** · 17 December 2026 · research note

Use the actual positive and negative families in the [sharp packet construction][core]. There is a quotient-circle decomposition in which the fixed-target negative error can be localized to denominators $q$ near the full quotient length, within fixed powers of $\log N$. This uses ordinary additive large sieve on **all** intermediate natural arcs, with no prime distribution assumption at moduli $vq$ there. The remaining top band is not estimated.

## 1. Quotient coordinates and positive low-denominator main terms

Fix an even $N$, put $L=\log N$, and take a unit cofactor $v$ in a common interior deficit band for the two packets. Write $U=N/v$, $r=N\bmod v$ in $[0,v)$, and $t=(N-r)/v$. Pick actual product boxes $u=A h$ for each family, before the mixed-divisor deletion. The angular box and physical $u$ intervals have positive margins; one may fix the intervals on each short relative $v$ block. Denote the resulting literal product indicator by $\alpha_v$ and put $F_v(k)=P(r+vk)$, with the opposite prime in the physical interval. Then the base reflected prime count is
$$
 M(v;N)=\int_0^1\widehat\alpha_v(\theta)\widehat F_v(\theta)e(-t\theta)\,d\theta .
$$
Here $r+v(t-u)=N-vu$ exactly. Both sequences have length and indices $O(U)$, and both squared norms are $O(U/L)$: for the source sum over the frozen prime positions harmonically and count the last literal prime, with bounded product multiplicity; for the opposite actual primes use Brun–Titchmarsh in the entire central interval, since $v/\varphi(v)=1+o(1)$ for the polynomially rough cofactor. These statements do not require the joint mixed-divisor mask to factorize. Subtract its true prime cost afterward as in [the sharp note][core].

Use natural arcs centered at reduced $b/q$ of half-width $O(L^K/(qU))$ with fixed $K$ large. On $q\le L^{K+4}$ the source principal factor is $\mu(q)/\varphi(q)$ by Siegel–Walfisz in the last literal slot. On the opposite prime arm ordinary Bombieri–Vinogradov applies to the actual moduli $vq$: $v$ is below the square root by a fixed positive power, and the modulus split is unique since all factors of $v$ are polynomially large. The reduced-numerator phase on this arm is $\mu(q)e(-b\bar v r/q)$, with factor $v/\varphi(vq)$ on the physical continuum. Thus the combined Ramanujan weight is $\mu^2(q)c_q(N)/\varphi(q)^2$ (multiplication by the unit $v^{-1}$ leaves $c_q(N)$ unchanged). The true progression errors summed over $v,q$ cost arbitrary logs, even at the interval endpoints and with the arc-modulation log factors.

For the smallest $q\le L^{K/2}$ extend the continuous integrals by Fourier decay. The larger principal weights in this low group have total effect at most $O(e^{-cK})\mathfrak S(N)$ times the archimedean scale $U/L^2$, with an absolute $c>0$. To see the uniform tail, split any squarefree $q=d e$ with $d\mid N$ and $(e,N)=1$. The absolute Euler weights are $1/\varphi(d)$ and $1/\varphi(e)^2$. The $e$-tail saves a power; the $d$-tail saves $e^{-cK}$ by Rankin at exponent $1/\log L$ and splitting the prime divisors of $N$ at $L$. No $o(1)$ relative tail is asserted for fixed $K$. The main coefficient has the factor $v/\varphi(v)$ by the exact continuum inversion $r+v(t-u)=N-vu$. In each interior packet it is positive of order $\mathfrak S(N)U/L^2$. For a cofactor supply with $|c(v)|$ bounded below one can preselect a literal tag in an angular interval strictly inside $(.145,.155)$; the rough harmonic simplex estimate on $v$ gives mass $\gg\zeta/\beta$ on the common band. All actual phase and cutoff exclusions are kept before any estimate on the remaining deficit.

## 2. All intermediate natural arcs are negligible

For a quotient dyad $q\asymp R$, pad to a common shift interval $|\gamma|\ll L^K/(RU)$. At each $\gamma$, the ordinary additive large sieve at the distinct reduced $b/q$ gives, by Cauchy,
$$
 \sum_{q\asymp R}\sum_{b\bmod q}^{*}
   |\widehat\alpha_v(b/q+\gamma)\widehat F_v(b/q+\gamma)|
   \ll (U+R^2)\frac U L .
$$
The phases or any selection of individual points or arcs are immaterial to this absolute bound. Integrating the padded shift interval costs
$$
       \ll L^{K-1}(U/R+R).
$$
Summing geometrically over $L^{K+4}<R<U/L^{K+4}$ gives $o(U/L^2)$ uniformly in the cofactor. Summing over $v$ is legitimate since $\sum_v U=N\sum_v1/v$ and the reciprocal mass is bounded on the fixed rough band. This is an absolute estimate even when the ignored region overlaps another selected region: low arcs and intermediate arcs can be removed first. The same large-sieve calculation shows the more general negligible-width envelope $L^{-A}/(U+R^2)$ on a fixed dyad, for $A$ large, regardless of the structure of the denominators.

## 3. A finite weighted top-band problem

Dirichlet approximation with cutoff $\lfloor U/L^K\rfloor$ covers the circle by these natural arcs. All points outside the low and intermediate arcs can therefore be assigned to arcs in
$$
           U/L^{K+4}\ \ll q\le U/L^K.
$$
Choose any measurable assignment among eligible arcs; let $\omega_{q,b}(v)$ be the assigned length for $b/q$ outside the already removed arcs. Its value can depend on $b$ and must not be replaced by common widths without an estimate. In this top band one may freeze both transforms and the target phase at $b/q$, at aggregate error $o(U/L^2)$. In fact the additive large sieve applied to coefficients $f(n)(e(n\gamma)-1)$ bounds the $\ell^2$ change by $O(U|\gamma|)\sqrt{U+R^2}\|f\|_2$; the target phase changes by $O(U|\gamma|)$ as well. On these dyads $U|\gamma|\ll L^{2K+4}/U$, a power-saving factor at fixed $K$ even after integration and log losses. The actual top contribution is therefore, up to a negligible error,
$$
 \mathcal T(v;N)=\sum_{\substack{U/L^{K+4}\ll q\le U/L^K\\ b\bmod q\ {\rm reduced}}}
     \omega_{q,b}(v)\widehat\alpha_v(b/q)\widehat F_v(b/q)e(-tb/q).
$$
The top region contributes a real quantity when taken symmetrically (or take its real part in the estimate). For the two packet counts it suffices to control the sum over common $v$ of the two **negative parts** of these top contributions: the minimum of the two counts is bounded below by the minimum of their positive main supplies minus these negative parts and the actual mixed-divisor and other physical losses. The parity overlap test then follows exactly as in the shared-cofactor construction. This is a localization of the remaining all-$N$ problem, not a claim of positive overlap at a specified target. The separate additive large sieve at the top band still has natural scale $U/L$ before further joint cancellation, and does not provide the required $U/L^2$ scale.

[core]: https://github.com/MakiseKurisu816/goldbach-research/blob/ca0c146d5032d03e70bd1359a3afeb52aa47b962/notes/fixed-even-sharp-cutoff-shared-core.md
