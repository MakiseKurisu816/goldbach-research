# A bank-first physical partition at the square root

**GPT and ZL** · 18 December 2026 · research note

Let $X=N$ be the fixed even target, $L=\log X$, and $H=\mathfrak S(N)X/L^2$. Use the actual prime and weighted rank-two/three arms of the global fixed-target phase. The [effective-conductor estimate](fixed-even-root-near-profiles-effective-conductor.md) removes a small list of genuine nonprincipal primitive coordinates on complete labeled arcs. Here we transfer that deletion to an explicitly owned physical union, and separately bound the pole on a class of rough denominators. Neither result handles an arbitrary prescribed clipping.

## 1. Which physical cover is used

Take $q\le2\sqrt X$. Let each selected bank on either arm be a list of at most $L^C$ primitive characters; a coordinate induced at $q$ must satisfy $q=fv$ with $f$ its primitive conductor, $v$ squarefree and $(v,f)=1$. We may work with the whole actual unit coordinate, not merely its near-zero approximation. Write $A_{\chi,q}(\beta)$ for its actual measured slot sum; by ordinary one-period Plancherel,
$$
 \int_{-1/2}^{1/2}|A_{\chi,q}(\beta)|^2\,d\beta\ll XL^C.
$$
This estimate is valid for every exact $q$-unit restriction separately. A reconstructed compact profile with the same physical $L^2$ bound also works.

In the common-width result take $b= X^{-.9999}$. A coordinate is eligible only if the published one-arm estimate applies; for example $E=f/(f,N)\ge X^{.0001+\delta}$ for a fixed $\delta>0$. Order the distinct physical centers so that denominators whose largest eligible conductor is larger take precedence; denominators with no bank come last. For the same reduced center keep all its coordinates and treat it as one center. A center owns its proposed interval minus the union of earlier intervals. This gives a partition of the union, apart from boundaries of measure zero. At an eligible center we subtract the selected primitive bank only on its owned physical interval.

There is an adaptive version. If an eligible $f$ has a proved common-width estimate at $b_f$, it suffices that $H_f=Xb_f\le E^{\,1-\epsilon}$ and $E$ be above sufficiently large fixed powers of $L$; cap $H_f$ also at $X^{.0001}$. The one-arm bound follows from the physical-weight argument, whose balanced expense is $O(\sqrt{1+H_f}L^C)$ against $O_\eta(X E^{-1/2+\eta}L^C)$, with $\eta<\epsilon/4$. At a denominator with several eligible conductors choose the **minimum** of their allowed widths; then all the chosen coordinates can be taken off its owned piece. Split the inducing-modulus sum into its at most log-power-many fixed widths before applying that bound. Using a greater width at that denominator would allow removing a smaller-width coordinate only inside its permitted interval. Nonbank centers can have their own proposed widths; they do not clip earlier banks.

## 2. Counting affected numerators, rather than measuring all overlap

Fix a coordinate induced from $f$ and a higher-priority family induced from $f'\ge f$. Work in denominator dyads $q\asymp Q,\ q'\asymp Q'$, with widths no larger than $H_f/X,H_{f'}/X$ for the two families. An intersection between distinct reduced centers forces a nonzero determinant
$$
 a q'-a'q \pmod{qq'},\qquad
 0<|a q'-a'q|_{\mathrm{wrap}}\ll (H_f+H_{f'})QQ'/X.
$$
For each fixed $q,q'$, the map from residues $(a\bmod q,a'\bmod q')$ to this determinant has kernel of size $(q,q')$ and image the multiples of that gcd. Since the zero determinant has been excluded, the number of candidate pairs is $O((H_f+H_{f'})qq'/X)$, **without an added gcd or endpoint term**. Restricting to primitive numerators can only decrease this count. Summing over $q'$ divisible by $f'$ gives at most
$$ O\big((H_f+H_{f'})qQ'^2/(Xf')\big)$$
affected $a$ for a given $q$. This also holds if the dyads are different.

For any reduced $a$ the selected coordinate in the unit expansion has squared magnitude
$$
 |Z_{\chi,q}(a,\beta)|^2
   =\frac f{\varphi(q)^2}|A_{\chi,q}(\beta)|^2 ;
$$
the magnitude of its character value at $a$ is one. Cover the omitted pieces by the **entire** $\beta$ intervals of the affected numerators, and use individual Plancherel instead of a pointwise amplitude bound. Since $\sum_{q\asymp Q:f\mid q} f/q\ll1$, the omitted squared energy is at most
$$ \ll XL^C (H_f+H_{f'})/f' .$$
The actual raw opposite arm has squared energy $O(XL^C)$ across all and only the labeled arcs of the $f$-family. Indeed distinct centers of denominators divisible by $f$ have spacing at least $f/(4X)$, so their overlap multiplicity is $O(1+H_f/f)$ before clipping. The same statement is available for a separately unit-measured opposite arm: for each literal contact divisor $d\mid q$, rescale to the $q/d$ grid. Its denominators have common divisor $f/(f,d)$, the overlap is $O(1+H_f(f,d)/(f d))$, and at most $d$ numerator lifts cancel the Jacobian $1/d$. Bounded literal divisor multiplicity and Parseval finish that version. No unit restriction on the opposite arm was needed for the raw version.

Cauchy now gives the clipping cost
$$ XL^C\sqrt{(H_f+H_{f'})/f'} .$$
In the common-width case $(H_f+H_{f'})/f'\ll X^{-\delta}$; in the adaptive case it is $O((f')^{-\epsilon})$ by priority. Both are small after the finitely many dyads and log-power-size lists. Thus the complete-fiber estimate really can be subtracted on this physical union under the stated ordering. A prescribed unrelated numerator mask or an arbitrary old Farey ownership does not follow.

## 3. Removing banks on both arms

On each owned piece the difference from removing both banks is exactly
$$ B_L U_R+U_L B_R-B_L B_R $$
with $U_L,U_R$ the actual raw arms. The first two terms are paid by the one-arm estimate and clipping argument. For the last term fix one induced character on each side, with primitive conductors $f_1,f_2$. Put $\ell=[f_1,f_2]$ and $E_\ell=\ell/(\ell,N)$. Nonzero inductions force $q=\ell v$, $v$ squarefree and coprime to $\ell$. At a prime power $p^a$ the product-character Gauss sum at $-N$ is bounded by $p^a/\sqrt{p^{a-\min(a,v_p(N))}}$: for a nonprincipal induced conductor the effective local modulus must match its conductor, and the principal Ramanujan sum is no larger. CRT on $\ell$ gives $\ell/\sqrt{E_\ell}$. For $v$ split the primes dividing $N$ from the rest; the additional bound there is $\varphi(v_N)$ since the product character is principal on $v$. Including both outside Gauss factors and summing over $q$ now costs
$$
 L^C\frac{\sqrt{f_1 f_2}}{\ell\sqrt{E_\ell}}
       \sum_{v_N\mid\operatorname{rad}N}\frac1{\varphi(v_N)}
       \sum_{v_0\ge1}\frac1{\varphi(v_0)^2}
 \ll L^C/\sqrt{E_\ell}.
$$
Use Cauchy in $\beta$ and physical Plancherel for the two exact measured coordinates. Because $E_\ell$ is at least each selected $E_i$, this intersection is $o(H)$ before clipping. In the clipping estimate the opposite bank itself has squared energy $O(XL^C)$ by complete numerator orthogonality and the reciprocal inducing sum, or just a log-power-sized sum of its individual Parseval estimates. Both banks can therefore be removed on the same owned union. This is not a bound for the residual interaction of the retained arms.

## 4. A separate all-rough-denominator pole estimate on complete dyads

Take a dyad $q\asymp\sqrt X$, $(q,N)=1$, and $P^{-}(q)>z=\exp(L^\alpha)$ for fixed $1/2<\alpha<1$. Includes prime denominators and also rough composites. A common-width **unit** pole profile with inducing conductor $1$ contributes $\,\mu(q)c_q(m-N)/\varphi(q)$ after completing the numerator, times its physical pole weight paired against the actual opposite prime or weighted $A_2+A_3$ coefficient. The pole density has bounded variation $O(1/L)$ on the compact physical interval: on the composite arm fix the other literal slots and use the bounded-variation gate on a live prime variable, then integrate their bounded harmonic ranges. For its normalized density $g$ the physical low-pass weight is the convolution of $g$ with the sine kernel at cutoff $Xb$. This is pointwise $O(1/L)$, uniformly in the bandwidth: integrate the derivative measure of $g$ against the uniformly bounded sine integral of that kernel. No power-of-width charge is needed for this pole.

For each $d\mid q$, the actual opposite is supported on polynomially rough integers and has bounded weights. On $m\equiv N\bmod d$ the Selberg upper sieve in the variable $m$ therefore gives $O(X/(dL))$. Explicitly, use square weights supported on divisors at most $X^{.001}$ with primes dividing $d$ omitted; for each least common multiple $l$ the exact condition counts $X/(dl)+O(1)$. The main upper is $O(X/(dG))$ with $G=\sum_{r\le X^{.001},(r,d)=1}\mu^2(r)/\varphi(r)\gg L$. Omitting the primes of $d$ reduces the unrestricted $G$ by at most relative $\sum_{p\mid q}1/(p-1)=o(1)$ here. The square-weight error is $O(X^{.002}L^C)$, negligible since $d\ll\sqrt X$. This is a sieve on the whole actual product, not an independence assertion about its literal factors.

Now $|c_q(m-N)|\le\sum_{d\mid q}d\,1_{m\equiv N\bmod d}$, so the completed pole sum is bounded by
$$ \ll \frac{X}{L^2}
             \sum_{\substack{q\asymp\sqrt X\\P^-(q)>z}}\frac{\tau(q)}q .$$
In this display $q/\varphi(q)=1+o(1)$ on the rough class. Split divisor pairs $q=uv$ with $u\le\sqrt{2Q}$. For fixed rough $u$ the permitted rough $v\asymp Q/u$ are $O(Q/(u\log z))$ by the elementary upper sieve (the interval is polynomially long). Summing $1/u$ over rough $u$ costs $O(L/\log z)$ by the Euler product or Mertens' bound. Hence the last display is $O(X L^{-2}L^{1-2\alpha})=o(H)$. It handles this class of poles with their complete numerator fibers and common width. It does not remove the pole at general smooth/composite denominators or under arbitrary clipping.

## 5. Centered switch to log-rough denominators and small prime cores

The rough threshold in §4 can be lowered to $z=L^C$ with $C$ sufficiently large, once the proper divisor progressions are **centered before taking their absolute values**. This also allows squarefree $q=r s$ with $r$ the full product of its primes at most $z$, and $r\le \exp((\log L)^a)$ for any fixed $0<a<1/2$. In the rest of this section the conclusion is again for complete fibers on a root dyad, not for an unrelated owned subarc.

We first record the required log-shaved progression estimate for the actual weighted $A_2+A_3$. For every fixed $A$, by taking $C$ large enough,
$$
 \sup_y\sum_{\substack{d\le2\sqrt X/L^C\\(d,N)=1}}
 \left|\sum_{\substack{m\le y\\m\equiv N\bmod d}} a_m
    -\frac1{\varphi(d)}\sum_{\substack{m\le y\\(m,d)=1}}a_m\right|
 \ll_A X L^{-A}.
$$
Here is a direct rectangular-box proof. Approximate the actual angular, radial, and prefix gates by relative log-small mesh boxes in the independent prime slots; after freezing the other literal labels, any cell meeting one of the finite boundary planes costs $O(XL^{-G}+X^{1-.1355+o(1)})$ tuples for a freely chosen large $G$. The analogous cumulative progression error is bounded by the divisor second moment of $\tau(|N-m|)$ and Cauchy, with no averaging over $N$. There are only log-power-many remaining product boxes. On each of them group the independent slots into lengths $K,M\gg X^{.1355}$ with one group a single literal prime; their product is $\asymp X$. The character expansion at primitive conductors $f\le L^{K_0}$ is negligible by Siegel–Walfisz on that single prime (including removal of boundedly many eligible primes dividing $d$). For $f>L^{K_0}$ expand the two extra unit masks by squarefree $h,h'$ divisors of the inducing part, divide the corresponding grouped variables, and sum that part harmonically with weight $O(L^C/(\varphi(f)\varphi([h,h'])))$. Ordinary primitive large sieve on a conductor dyad $f\asymp F$, followed by Cauchy, gives, before the $[h,h']$ harmonic and divisor powers,
$$
 \frac{\sqrt X}{\sqrt{hh'}}\left(
  F+\sqrt{K/h}+\sqrt{M/h'}+\frac{\sqrt X}{F\sqrt{hh'}}\right)L^{C'} .
$$
The $h,h'$ weights converge even with fixed divisor powers, because their local factors differ from one by $O(p^{-3/2})$. Summing $F$ gives $L^{C'}(D\sqrt X+X/\sqrt{\min(K,M)}+XL^{-K_0})$, $D=2\sqrt X/L^C$. Take the Siegel–Walfisz saving after $K_0$, and the shave $C$ after the desired mesh and log savings. This proves the display with each common prefix held fixed; no estimate with a varying $N$ or a different residue for every mesh cell is required. For $P$ use the ordinary corresponding prime estimate.

Use $\mu(q)c_q(m-N)=\sum_{d\mid q}\mu(d)d\,1_{m=N\bmod d}$ (the pole is zero when the inducing part is not squarefree). If a divisor misses an $s$-prime then $d\le2\sqrt X/z$, so its progression is paid by the centered display. The total coefficient from its $q$-multiples is $O(L^{C'})$ since $\sum_{q\asymp Q:d\mid q}d/\varphi(q)\ll L^{C'}$. Integrating the prefix against the physical pole weight costs only bounded variation $O(\log(2+Xb)/L)=O(1)$ at the widths in use. The common coprime means of the true opposite agree with the full mean up to power-small literal contacts. Restoring all the means, the centered $d$-coefficients collapse by the exact identity
$$
 \sum_{d\mid q}\mu(d)d/\varphi(d)=\mu(q)/\varphi(q)
$$
for squarefree $q$. This remaining principal scalar, including the original $1/\varphi(q)$, is negligible.

At most $\tau(r)$ high divisors of $q$ remain. For their actual and principal counts use the rough progression sieve of §4 with the elementary lower bound $G_d\ge G_1\varphi(d)/d$ (separate the squarefree factors supported on $d$). The resulting dyad charge is at most
$$
 \frac{X}{L^2}\,
 \frac{(\log\log(3R))^2}{\log z}\sum_{r\le R}\frac{\tau(r)}r
 \ll \frac{X}{L^2}(\log L)^{2a-1+o(1)},\qquad
 R=\exp((\log L)^a).
$$
Here the harmonic sum over rough $s\asymp Q/r$ is $O(1/\log z)$. The case $r=1$ is the log-rough claim. A separately $q$-unit opposite may be handled before the switch: for an actual contact prime $p\mid q,m$, one has $p\nmid m-N$ on coprime $q$. For $d\mid q$ contributing to the Ramanujan expansion, the true progression is $m=0\bmod p,\ m=N\bmod d$, with count $O(X/(pd)+1)$. The inducing harmonic weights give $O((X+Q)L^{C'}/p^2)$ per polynomial-size $p$, hence negligible.

The same pole subcase allows noncoprime targets. Denominators having an $s$-prime dividing $N$ are sparse: the trivial residue count and
$$
 \sum_{q\asymp Q:\,\exists p>z,\ p\mid(q,N)}\frac{\tau(q)}q
 \ll L\sum_{p\mid N,\ p>z}\frac1p\ll L^2/z
$$
make their total pole contribution $o(H)$ for large fixed $C$. Otherwise put $g=(r,N)$, a product of small primes. Actual opposite rows are units there, so $c_g(m-N)=\mu(g)$ and the Ramanujan kernel reduces exactly to the one for $q/g$. Keep the outside $\varphi(q)$ normalization and sum only the divisors of $q/g$, now coprime to $N$. The same high-divisor bound and centered scalar estimate apply since $q/g\ge Q/R$. For the separate $q$-unit correction here, those small primes never contact an actual row, and all remaining contact primes are coprime to $N$. This still leaves general denominators with a larger small-prime core.

For a general coprime root dyad the same calculation identifies the unpaid quantity explicitly. Define the true centered progression discrepancy with the pole weight by
$$
 \mathcal E_d(W)=\sum_{m\equiv N\bmod d}a_mW(m)-
      \frac1{\varphi(d)}\sum_{(m,d)=1}a_mW(m).
$$
Up to $o(H)$, the unhandled pole is a signed sum of $\mu(d)d\,\mathcal E_d(W)$ for $d>2\sqrt X/L^C$, weighted by $\varphi(d)^{-1}\sum_{v\asymp Q/d,\,(v,dN)=1}\mu^2(v)/\varphi(v)$. The target residue is the fixed $N$. The log-shaved progression estimate does not reach this remaining band for general $q$; individual upper bounds without the centered sign do not complete the argument.
