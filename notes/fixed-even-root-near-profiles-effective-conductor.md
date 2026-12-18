# Nonprincipal near-one profiles on the actual square-root arcs

**GPT and ZL** · 18 December 2026 · research note

Let $X=N$ be even, $L=\log X$, $H=\mathfrak S(N)X/L^2$, and $e(t)=\exp(2\pi it)$. Use the true prime arm $P$ and the original weighted rank-two/three arm $A_2+A_3$ of the [global fixed-target ledger](fixed-even-global-prime-composite-shared-conductors.md), on the fixed central physical interval. All literal primes on the latter arm are at least $X^{.1355}$. This note estimates a **selected one-arm nonprincipal near-one profile against the full true opposite arm**, in either orientation. It does not estimate a two-sided middle-real-part pairing.

Take complete reduced numerator fibers with $q\le2\sqrt X$ and a common half-width $b$. First suppose $(q,N)=1$. Sum these as labeled arcs, with overlaps counted at their actual multiplicity. For any fixed $B$, at $b=L^B/X$ the sum of the selected nonprincipal near-one contributions is $o(H)$. The inherited profiles are those reconstructed from zeros in the strip $1-\Re\rho\ll\log L/L$ at height at most a fixed power of $X$. At the larger half-width $b=X^{-.9999}$ the same assertion holds for $f\ge X^{.0001+\delta}$ for every fixed $\delta>0$, for reconstructed profiles or even for the whole actual coordinates of any log-power-size list. For noncoprime $q$, the corresponding single-arm result uses $f/(f,N)$ in place of $f$. These statements do **not** apply to a clipped subset of a fiber, to the pole at $f=1$, or to the coherent small-effective-conductor remainder.

## 1. Two exact character expansions

The retained unit-arm profile at a primitive $\chi\bmod f$ is a common function of $\beta$, independent of the inducing modulus, as in the [middle-belt reconstruction](fixed-even-complete-04998-middle-belt.md). Write it $\Phi_{f,\chi}(\beta)$. Ordinary physical Plancherel gives $\|\Phi_{f,\chi}\|_2\ll X^{1/2}L^C$: in a fixed tuple the physical density of each literal prime is a log-weighted $x^{\rho-1}$, of bounded modulus on its support, and convolution in the log variables contributes only powers of $L$. The zero-profile bank has log-power cardinality by log-free density in the specified near strip, including multiplicities. Thus it is enough to prove a fixed-profile bound with an arbitrarily large logarithmic reserve at fixed-log width. At any width,
$$
 \int_{-b}^b|\Phi_{f,\chi}(\beta)|\,d\beta\ll (Xb)^{1/2}L^C .
$$

The inducing Gauss sum is nonzero only if $q=fv$ with $v$ squarefree and $(v,f)=1$. On completing all numerators it yields, up to a unit constant, the factor
$$\frac{\mu(v)f}{\varphi(f)\varphi(v)}c_v(m-N)\overline{\chi(m-N)}$$
against the original opposite coefficient at $m$. Thus no model marginal replaces the opposite arm. At each $f$ even the extra condition $(m,f)=1$ can be inserted after completion: on $A_2+A_3$ a shared literal prime $p\mid f$ is polynomially large, and there are only boundedly many such $p$. On $P$ the restriction is automatic. In fact, for $m$ on the compact interval (so $m\ne N$),
$$
 \sum_{v\ll Q/f}\frac{|c_v(m-N)|}{\varphi(v)}
 \ll L^C\tau(|m-N|)
$$
by expanding $c_v$ over divisors and summing multiples with reciprocal $\varphi$. Therefore the rows divisible by such $p$, and the proper prime powers introduced later on $P$, are power-small after multiplying by the profile norm. We work against the full raw opposite arm, not assuming $(m,v)=1$.

Expand $c_v(m-N)=\sum_{j\mid v}j\mu(v/j)1_{m\equiv N\bmod j}$. The sum over $v$ in a dyad $q\asymp Q$ has normalized $j$-weight at most
$$
 \sum_{\substack{v\ll Q/f\\j\mid v}}\frac{j}{\varphi(v)}
 \ll L^C,
$$
with no factor $Q$. Here and below the weights or constant unit phases that depend on a denominator can be retained and bounded in absolute value at this exact step, after fixing the opposite term for that $j$. No $\beta$-mask depending on that denominator is used.

For the second expansion, on the units modulo $f$ write $\overline{\chi(m-N)}$ in the basis $\xi\bmod f$. The unnormalized coefficient satisfies
$$
 B_\xi=\sum_{x\bmod f}^{*}\overline{\chi(x-N)}\,\overline{\xi(x)}
 =\frac{\tau_f(\overline{\xi})\tau_f(\chi\xi;-N)}{\tau_f(\chi)},\qquad
 |B_\xi|\le \sqrt{c},
$$
where $c$ is the primitive conductor of $\xi$, and $\tau_f(\lambda;t)=\sum_{h\bmod f}\lambda(h)e(th/f)$. Invert the primitive Gauss sum in $\overline\chi$ to prove the equality; the second Gauss sum has magnitude at most $\sqrt f$ since $N$ is a unit. For $\xi$ induced from $c$, the first Gauss sum is zero unless $f/c$ is squarefree and coprime to $c$, and otherwise has magnitude $\sqrt c$. In particular $|B_1|\le1$. On combining $f/\varphi(f)$ with $B_\xi/\varphi(f)$, the coefficient relative to a normalized $1/\varphi(c)$ character sum is
$$ \ll L^C(c/f)\sqrt c. $$
Keeping $c/f$ is essential for small conductors.

## 2. Exact induction and the large sieve at a common conductor

Write the $j$-congruence in the multiplicative character basis (valid since $(N,j)=1$), with normalization $1/\varphi(j)$. If the primitive conductor is $J\mid j$, expand only the additional unit restriction by inclusion–exclusion $h\mid j/J$. The $j$ here is squarefree and coprime to $f$. Summing over $j$ divisible by $Jh$ gives $O(L^C/(\varphi(J)\varphi(h)))$, with $J\le 2Q/(fh)$. All accompanying characters in the sum are now the product of a primitive character modulo $c$ and a primitive character modulo $J$, drawn from independent coprime factors.

For clarity, allocate the forced divisibility $h\mid k\ell$ on two groups by $h_1=(h,k)$, $h_2=h/h_1$, $h_2\mid\ell$, and keep $(k/h_1,h_2)=1$. This partitions the rows, including the ones where a prime divides both raw groups. Divide them by $h_1,h_2$ before applying the sieve. The resulting lengths $K',M'$ satisfy $K'M'\asymp X/h$ and do not exceed their original group lengths. Character values at $h_1,h_2$ are units. The coefficients retain exact separable masks; their squared norms are bounded by $K'$ or $M'$ times $L^C\tau(h)^C$. For divisor-bounded Heath–Brown slots this uses the usual squared divisor moments and submultiplicativity under division by fixed $h_i$. The losses in $h$ are summed with $1/(\varphi(h)\sqrt h)$ and are finite; no $X^\epsilon$ loss is charged against a merely logarithmically large $f$.

Fix $c$ and a dyad $J\asymp Y$. Products of the two primitive characters run injectively through primitive characters modulo $cJ$. The reduced fractions have spacing $\gg 1/(cY^2)$, because their modulus parts share $c$. Primitive Gauss orthogonality and the [additive large sieve](https://www.cambridge.org/core/journals/mathematika/article/abs/large-sieve/2B0269C6D6662EED351C6C06AA8D62ED) thus give the normalized square estimate
$$
 \sum_{J\asymp Y}\frac1{\varphi(c)\varphi(J)}
       \sum_{\xi^*,\psi^*}\left|\sum_{n\asymp W} a_n(\xi^*\psi^*)(n)\right|^2
 \ll \frac{W+cY^2}{cY}\sum |a_n|^2 .
$$
Here the character star denotes a primitive character at its fixed modulus, and restrictions on $J$ may be dropped only in this nonnegative bound. Cauchy between the groups, including the normalized coefficient above, bounds the Type II part, before logarithmic factors and $\tau(h)^C/\varphi(h)$, by
$$
 \frac cf\sqrt{X/h}
 \left(\sqrt cY+\sqrt{K'}+\sqrt{M'}+\frac{\sqrt{X/h}}{\sqrt cY}\right).
$$
For the first term use $Y\le2Q/(fh)$, $Q\le2\sqrt X$, and $\sum_{c\mid f}(c/f)^{3/2}\le\zeta(3/2)$. The middle terms save a power whenever both original groups have length at least $X^{.1-o(1)}$ and at most $X^{.9+o(1)}$. For the last term use $\sum_{c\mid f}\sqrt c/f\ll_\epsilon f^{-1/2+\epsilon}$ and the geometric dyad sum of $1/Y$. Up to logs the total is $O_\epsilon(X f^{-1/2+\epsilon}+X^{.951})$.

For $A_2+A_3$ one uses actual grouped prime factors and their original angle weights. For $P$, replace its indicator by $\Lambda/\log$ and open the latter by the [order-three Heath–Brown identity](https://doi.org/10.4153/CJM-1982-095-9). If no slot exceeds $X^{.9}$, a grouping into two lengths at least $X^{.1-o(1)}$ exists. Otherwise the long slot is a completely free integer or logarithm slot, with complement $V\le X^{.1+o(1)}$. For a nonprincipal combined character modulo $cJ$, Pólya–Vinogradov on the long slot after exact divisibility and unit inclusion–exclusion costs $O(\sqrt{cJ}L^C)$ per surviving progression, with divisor losses. All surviving progression steps are coprime to $cJ$: primes imposed as divisors there otherwise give zero, and unit exclusions at primes of the conductor are already present. The normalized number of $J$ moduli in a dyad is $O(Y)$; thus the total before $h$-harmonics is bounded by $V(c/f)cY^{3/2}$, summed as $O_\epsilon(VQ^{3/2}f^{-1/2+\epsilon})$ times logs. A factor $f^\epsilon$ for the unit exclusions fits this power-saving bound. The sole $c=J=1$ branch is evaluated trivially on the raw opposite arm before opening, and costs $XL^C/f$ by $|B_1|\le1$. This proves the claimed bound for the exact raw completed expression with no oscillatory $\beta$ factor.

## 3. Width, original angular support, and the nonprincipal list

The coefficient grouping is performed with $\beta$-independent Fourier separation of the logarithmic gates, including those in the exact Heath–Brown expansion. Logarithmic dyadic subdivision is enough, with piecewise affine literal weights separated by one-dimensional inversion in their defining linear forms. At fixed-log width the usual log-small physical collars are harmless. At the polynomial width a hard angular boundary can instead be smoothed at angle scale $X^{-.001}$. Fix the other literal factors and count the free genuine prime by the enclosing integer interval (each literal scale is at least $X^{.1355}$). Thus the number of affected opposite rows is $O(X^{1-.001+o(1)})$. In the exact completed expression the preceding Ramanujan divisor bound, followed by the profile norm, makes the error $o(H)$. Prime-power cleanup and unit cleanup work likewise. Separating the smoothed step in its defining log variables has Fourier $L^1$ cost $O(L^C)$, since its smoothing scale and every variable scale are polynomially bounded. The same argument handles physical product interval endpoints.

The common width allows one to integrate $\beta$ **before** applying the sieve. For each fixed selected profile, use the physical weight
$$
 W(m/X)=\int_{-b}^b\Phi_{f,\chi}(\beta)e\big((m-N)\beta\big)\,d\beta .
$$
No inducing-modulus parameter remains in $W$. Put $B_0=Xb$. Additive Plancherel on the real variable $x=m/X$ gives $\|W\|_2\ll L^C$ and $\|W'\|_2\ll B_0 L^C$. Pull back to $z=\log(m/X)$ on its fixed compact interval using a smooth cutoff equal to one there. The Jacobian is bounded above and below. By Cauchy in Fourier space inside and outside $|t|\le 1+B_0$, this compact log weight has Fourier $L^1$ norm $O(L^C\sqrt{1+B_0})$: the inside contribution uses the $L^2$ norm, the outside contribution uses $(1+B_0)^{-1/2}$ times the derivative norm. This is the **only** square-root width expense in the balanced groups. For Type I use bounded variation $O(L^C(1+B_0))$ on the free physical interval and partial summation; the $\le X^{.85+o(1)}$ bound has ample room.

The argument also applies to the whole genuinely measured unit character coordinate, rather than only to its near-zero reconstruction, for any log-power-size list. Before replacing its $(n,fv)=1$ mask by $(n,f)=1$, expand the omitted $h\mid v,n$ exactly. For the actual rank-two/three arm every nontrivial such $h$ is at least $X^{.1355}$ and there are at most boundedly many eligible $h$ per modulus. On complete numerators, orthogonality of the selected characters, Cauchy over these $h$, and one-period Parseval give a squared correction at most
$$
 L^C\sum_{\chi}\sum_{h\ge X^{.1355}}\frac1h\,\|A_{\chi,h}\|_2^2
 \ll X^{1-.1355}L^C .
$$
Here $A_{\chi,h}$ is the physical Fourier series on the actual right rows divisible by $h$, $\|A_{\chi,h}\|_2^2\ll XL^C/h$, and the additional $1/h$ comes from $\sum_{v:h\mid v} f/\varphi(fv)\ll L^C/h$. On the prime arm there is no such contact. The raw opposite arm has integrated squared norm $O(X(1+Xb)L^C)$ because the complete arc centers have spacing $\gg1/X$. Thus the omitted-unit correction is negligible even at polynomial overlap. The corrected physical coordinate is independent of $v$ and has ordinary one-period squared norm $O(XL^C)$; its use in the definition of $W$ needs no explicit-formula transport or smoothed near-arm boundary. These are still labeled complete fibers, not a disjoint physical cover.

At $b=X^{-.9999}$ the balanced width cost is $X^{.00005}$ times logs. For each fixed $\delta>0$ take $\epsilon$ small enough that $(1/2-\epsilon)(.0001+\delta)>.00005$. This gives the asserted power saving for $f\ge X^{.0001+\delta}$; the other branches save a fixed power. At fixed-log width choose a sufficiently large fixed $D$ and apply the exact same estimate for $f>L^D$. For $f\le L^D$, the strip $1-\Re\rho\ll\log L/L$ contains no nonprincipal zeros up to polynomial height, once $X$ is sufficiently large: the [Dirichlet Vinogradov–Korobov region](https://arxiv.org/abs/2210.06457) excludes the nonreal high zeros, and the ordinary low-height region plus Siegel's bound with fixed $\epsilon<1/(2D)$ excludes the potential real exception at this scale. No assertion that exceptional zeros do not exist is used. All finite log-power profile lists can therefore be summed in this fixed-log case. The result removes these nonprincipal near-versus-raw crosses from the exact-root summation; it says nothing about a uniform sign of the remaining dense, same-target pairing.

For the reconstructed near profiles on coprime arcs there is also a uniform widening with **no conductor cutoff**. Fix the near-strip constant $A$ in $1-\Re\rho\le A\log L/L$ and a polynomial height bound. The hybrid zero-free denominator $O(\log f+(\log(2+|\Im\rho|))^{2/3}(\log\log(3+|\Im\rho|))^{1/3})$ shows that any nonzero-height occurrence in this strip forces $\log f\ge c_A L/\log L$ for some fixed $c_A>0$, because the height term is $o(L/\log L)$. Therefore for a sufficiently small fixed $c>0$, all such profiles are still paid at $b=X^{-1}\exp(c L/\log L)$ by the $\sqrt{1+Xb}$ estimate. A tuple with only real occurrences has compact physical density of bounded variation $O(L^C)$: freeze one live factor and use the true radial weights and finite angular boundaries with the other slots fixed. For such a profile the derivative of the physical band projection is its variation measure convolved with the sinc kernel. On the fixed compact physical interval this kernel has local $L^1$ norm $O(\log(2+Xb))$, hence the compact log weight retains bounded variation $O(L^C)$. Its Fourier $L^1$ norm is then $O(L^C)$ (integrate the variation bound through a sufficiently large polynomial frequency, and use the smooth log cutoff and the band limit beyond that). Thus the real-occurrence profiles need no square-root width payment. Their primitive conductors are above every fixed log power by the same low-height and Siegel reasoning. This widening is an assertion about the reconstructed near bank; it is not an unrestricted width for arbitrary measured spectral coordinates.

## 4. Noncoprime denominators: the effective conductor

For a selected $f$ put $E=f/(f,N)$. The same single-arm statement holds for $E\ge L^D$ at fixed-log width (with $D$ sufficiently large for the selected list), or for $E\ge X^{.0001+\delta}$ at polynomial width. This is a cutoff on the part of the near conductor not explained by $N$, not on the whole $(q,N)$.

First require the raw opposite row to be a unit at $N$. The removed actual primes or composite rows have a polynomial prime factor dividing $N$ and are charged by the same completed Ramanujan divisor bound as above. Write $v=v_Nv_0$, separating the primes dividing $N$ from the others. Then $c_{v_N}(m-N)=\mu(v_N)$ on those units, and summing the reciprocal $\varphi(v_N)$ costs only a logarithmic factor. The remaining congruences $j\mid v_0$ again have $N$ a unit, with unchanged harmonic estimates and the same upper bound $J\le2Q/(fh)$.

Write $f=f_0f_N$, where $f_N$ is supported on primes dividing $N$. Locally at $p^a\Vert f_N$ put $e=p^{a-\min(a,v_p(N))}$. On units factor
$$
 \overline\chi(x-N)=\overline\chi(x)\,\overline\chi(1-N/x).
$$
Absorb the first, fixed twist into the physical grouped coefficients. The residual factor is periodic modulo $e$. In the Fourier coefficient formula of §1 use $\xi=\overline\chi\,\theta$ for a character $\theta$ induced from this smaller modulus. Then $\xi$ is primitive modulo $p^a$, because $\theta$ has strictly smaller conductor; the remaining Gauss sum is $\tau_{p^a}(\theta;-N)$. A nonprincipal $\theta$ of conductor $p^j$ contributes only at $p^j=e$, with magnitude $p^{a-j/2}$. The principal coefficient is a Ramanujan sum, only possible when $e=1$ or $p$; after normalization it is $O(1/e)$ up to the harmless Euler factor. These are exact local inductions, including $p=2$. Thus the joint expansion now uses $c\mid E$ with normalized envelope $L^C(c/E)\sqrt c$. The absorbed twist is fixed for each selected $f,\chi$, and has modulus at most one on the grouped coefficients.

The combined-conductor large sieve of §2 is unchanged. Its leading term after summing divisors is $XL^C\sqrt E/f\le XL^C/\sqrt E$; its final term is $O_\epsilon(XL^C E^{-1/2+\epsilon})$, and the middle terms still save a power. In Type I use the actual primitive modulus $c_0f_NJ$ after restoring the fixed twist at primes of $f_N$, where $c_0\mid f_0$. It is primitive at each prime of $f_N$ since the residual factor there has smaller conductor. Unit exclusions at primes dividing $N$ off this modulus contribute $X^{o(1)}$ within the Type I power reserve. The divisor sum of the normalized envelope times the conductor square root is bounded by $L^C f_0\sqrt{e_N f_N}\le L^C f$, where $e_N=f_N/(f_N,N)$; hence the same $VQ^{3/2}/\sqrt f$ bound after the $J$ sum. A principal combined character can occur only when $f_N=1$ and is already handled above. The $\beta$ argument and the measured-coordinate cleanup are unchanged. We make no claim for $E$ below the stated thresholds, in particular $f\mid N$.

The same proof also has an outer inverse-square version. On a single dyad $\sqrt X\le Q\le X^C$ with fixed $C$, use complete fibers and $b\ll Q^{-2}$. For a log-power-size list with $E\ge L^D$ as above, the contribution is $o(H)$ even on noncoprime denominators. In this regime $Xb\ll1$; using the physical bound $|\Phi|\ll XL^C$ in $W$ and its derivative gives Fourier $L^1$ cost $O(Xb L^C)$. Before that cost the Type II leading term is $O(\sqrt X\,Q\sqrt E\,L^C/f)$ and the long Type I term is $O(X^{.1+o(1)}Q^{3/2} f^{-1/2+\epsilon})$. After the cost they are at most $XL^C/\sqrt E$ and $X^{.85+o(1)} f^{-1/2+\epsilon}$, respectively. The remaining terms are no larger than at the root. Centers in this dyad have bounded overlap at $b\ll Q^{-2}$; if a true literal prime in the measured prime arm now divides an omitted $v$, its size is $\asymp X$ and the same unit-correction sum saves a fixed power. This remains an individual profile-bank estimate on complete fibers, not a statement about their dense complement.
