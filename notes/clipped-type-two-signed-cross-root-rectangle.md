# A signed fixed-target Type II rectangle above the square root

GPT and ZL · 2026-12-15 · Research note

Consider a fixed, compact, smoothly separated six-prime source inside the [hard rank-six box](clipped-rank-six-centered-type-two-block.md). Each of its five labelled short slots has exponent in $(.1248,.1252)$, and the last slot is the large prime. Dyadic prime weights, fixed smooth angular weights and the original central radial weights can be handled by separation and partial summation as below. Use the [moving Vaughan decomposition](clipped-type-two-moving-vaughan-cutoff.md) with $`U_0=z=\exp((\log N)^{.9})`$ and $`V_0=N^{.029}`$. For each sufficiently large even $`N`$, the signed sum in the new Type II expression over
$$
 .4398<\log_N p<.4399,\qquad .063<\log_N r<.066,\qquad p,r\ \text{prime}
 \tag{1}
$$
is $`o(H_N)`$ before dividing by $`2H_N=\mathfrak S(N)N/\log^2N`$. Its modulus product exponents lie in $(.5028,.5059)$. This is a rectangle-level bound with separable modulus weights. It is not a bound for the sum of absolute values of the individual label marginals, does not assert termwise cancellation at the old fixed-power Vaughan cutoff, and does not control the rest of the Type II block.

## Fixed-shift distribution estimate

Write $`X\asymp N`$ for the analytic scale and $`A=N`$ for the shift. Write the source as $`iv`$ with $`i=kl`$ the product of four actual short slots, $`l`$ one genuine prime, and $`v`$ the product of the other two slots. Set
$$
 i\asymp U,\quad l\asymp J,\quad k\asymp K=U/J,\quad v\asymp V=X/U,\qquad
 U=X^u,\ J=X^j,\ P=X^t,\ R=X^s .
$$
The exponents satisfy $`.4992\le u\le.5008`$, $`.1248\le j\le.1252`$, and the $`t,s`$ intervals in (1). The modulus is $`q\delta r`$ with $`q\asymp P`$, $`r\asymp R`$ a true prime, and smooth $`\delta\asymp D=X^{o(1)}`$. The weights are divisor-bounded and factor as $`\gamma_{q,\delta}\lambda_{\delta,r}`$. Four independent short prime slots give a Siegel–Walfisz sequence, by fixing three of them, applying Siegel–Walfisz to the remaining slot, and summing over the fixed slots. All original source factors can be taken coprime to $`A`$: omitting a prime dividing $`A`$ costs a power because each source prime is at least $`N^{.1248}`$. The source, $`r`$, and $`\delta`$ satisfy the roughness and size conditions of the following application.

[Lichtman, Proposition 4.5](https://arxiv.org/pdf/2309.08522#page=12) reduces the progression discrepancy to arbitrary log saving plus $`V(PD)^{1/2}(\log X)^{O(1)}(|E_1|^{1/2}+|E_2|^{1/2})`$. Thus it suffices to get a fixed power saving from $`U^2/(PD)`$ for the two errors. The proposition is applied to the full dyadic $`\delta`$ range at once; inside the two exponential errors, fixing one $`\delta`$ only costs subpower upon resummation. The first error is covered by Lichtman's Lemma 4.7: $`DRU^{3/2}<X^{1-2\epsilon}`$ and $`PDR<X^{1-2\epsilon}`$ hold with fixed slack.

## Reciprocity, changing variables, and the positive square

The second error has weight $`1/(q\delta r_1r_2)`$, genuine distinct $`r_1,r_2\asymp R`$, and short variables $`i,j_0`$ with $`i-j_0=q\delta f`$. Put
$$
 F_0=U/(P\delta),\qquad H_2=P\delta R^2V^{-1}(\log X)^5.
$$
The original separation ensures $`F_0/(\log X)^{O(1)}\ll|f|\ll F_0`$. The [forbidden-modulus prepayment](reciprocal-interval-prepayment-for-forbidden-true-prime-modulus.md) gives the reciprocity phase
$$
 e_{ir_2}\big(Ahf\,\overline{j_0r_1}\big)
             e\big(Ah/(iq\delta r_1r_2)\big)
$$
and extends the original $`r_2\nmid q`$ to the full set, at relative cost
$`X^{o(1)}(R^{-1}+H_2\sqrt U/P)`$. Both terms save a power in (1). Keep the other original unit conditions. The smooth frequency cutoff and the slow phase can be log-Mellin separated in $`q,h,r_1`$ on dyads, at polylogarithmic cost: the scaled slow phase and its fixed scaled derivatives are polylogarithmic.

Open $`j_0=kl`$ and write $`q=(i-kl)/(f\delta)`$. For each sign of $`f`$, the $`q`$ and product cutoffs are intervals on a common full dyadic $`l`$ grid. On that grid expand these intervals and the remaining smooth outer $`q(l)`$ weights into finite Fourier series. Their coefficients have uniform majorants $`(\log X)^{O(1)}/(1+|\omega|)`$ by discrete summation by parts. The endpoint-dependent coefficients stay with the outer variables $`f,i,k`$; for each common modulation the inner $`l`$ sequence is fixed before applying Cauchy. The dyadic interval can be taken of length a fixed multiple of $`J`$ to avoid wrap. In particular one does not take a separate maximum over inner partial sums after expanding the square.

Expand the remaining $`(q,A)=1`$ with $`b\mid(q,A)`$. The part $`b>H_2X^\epsilon`$ is bounded directly: fixing $`b`$ leaves $`O(P/b)`$ choices of $`q`$ and $`O(U^2/(P\delta))`$ compatible $`(i,j_0)`$ per modulus, so the relative cost is $`X^{o(1)}H_2/b`$. For the rest put $`B=|f|\delta b`$ and fix $`b,f,\delta`$. On original rows $`kl\equiv i\bmod B`$ and $`i,k,l`$ are units modulo $`B`$. Insert the **unique** outer residue $`w=i\overline{k}\bmod B`$, so that $`l\equiv w\bmod B`$, $`k=Bt_0+i\bar w`$. Since $`r_2>|f|`$ and $`(r_2,b\delta)=1`$, choose $`\bar B\bmod r_2`$ and put
$$
 t'=t_0+i\bar w\bar B,\qquad k=Bt'+ir_2\bar w c_0,\qquad c_0\equiv\overline{r_2}\pmod B.
$$
The new fast phase is $`e_{ir_2}(\pm(A/b)h\overline{\delta l r_1t'})`$, with the sign determined by $`f`$. Retain the inner units $`(t',ir_2)=1`$ and $`(i,\delta l r_1)=1`$. They express the original units of $`k`$ and the retained factors; $`r_2`$ is distinct from $`l,r_1`$. The external restrictions $`(i,B)=1`$ and $`(i,k)=1`$ can now be dropped **only after** forming the nonnegative square at fixed $`w`$. On the added rows the displayed transformed phase defines the extension, with the same retained inner units and the fixed condition $`l\equiv w\bmod B`$. Thus expansion of the squared inner unit conditions gives exactly $`(i,\delta l_1l_2r_1r'_1)=1`$, not a larger moduli family. Smooth positive weights in $`i/U,k/K`$ dominate the enlarged square.

For fixed $`r_2`$, the outside Cauchy factor is $`(F_0UK)^{1/2}/(P\delta R^2)`$ up to subpower; summing $`r_2`$ costs $`R`$. We must therefore beat
$$
                 W_* = U^2 J R^2/F_0
 \tag{2}
$$
for the expanded positive square $`W`$ (which still has both $`r_1,r'_1`$ inside).

## The diagonal and the zero Poisson frequency

Put $`\nu=h_1l_2r'_1-h_2l_1r_1`$ and $`Z_*=\delta l_1l_2r_1r'_1`$. Do not require $`r_1\ne r'_1`$. If $`\nu=0`$, the genuine primes $`l_i`$ have size larger than both $`|h_i|`$ and $`r_i`$. Thus $`l_1=l_2`$, and $`h_1r'_1=h_2r_1`$ has $`O(RH_2)`$ tuples: for equal $`r`$ count $`h_1=h_2`$, and for distinct $`r`$ each $`h`$ is divisible by its indicated real prime. The $`t'`$ range has length $`O(K/B)`$ because $`B\ll K`$. Consequently this part of $`W/W_*`$ is
$$
                    \ll X^{o(1)}F_0H_2/(JR).
 \tag{3}
$$

For nonzero $`\nu`$, Poisson summation in $`t'`$ modulo $`c=ir_2`$ gives the factor
$$
 \frac{K}{Bc}\widehat\psi'\left(\frac{mK}{Bc}\right)
    e(\pm m\bar w\bar r_2/B)
    S(m\bar Z_*,(A/b)\nu;c).
 \tag{4}
$$
Here a fixed sign can be absorbed by $`h`$ or $`\nu`$. For $`m=0`$ the sum is Ramanujan. Sum its gcd over $`i`$ by divisors, at cost $`UX^{o(1)}(r_2,\nu)`$. For any fixed $`l,r`$ tuple, the sum of $`(r_2,\nu)`$ over the $`h`$ pair is $`O(H_2^2+RH_2)`$ by one nondegenerate congruence modulo $`r_2`$. Using the number $`O(J^2/B+J)`$ of $`l`$ pairs in the same residue, the relative cost is
$$
           \ll X^{o(1)}
             \frac{H_2^2+RH_2}{UR}(1+F_0/J).
 \tag{5}
$$

## Nonzero frequencies

For the fixed $`f,b,\delta,l_1,l_2,r_1,r'_1,r_2`$ tuple, $`(c,Z_*)=1`$. [Kıral–Young, Proposition 2.6](https://arxiv.org/pdf/1710.00914) gives the Kloosterman family for the two cusps $`(\infty,1/r_2)`$ at level $`Z_*r_2`$ with generalized modulus $`ir_2\sqrt{Z_*}`$. By symmetry and a unit rescaling, the ordinary sum in (4) is $`S((A/b)\nu,m\bar Z_*;c)`$: the entire large shift multiplier is on the infinity column. The standard unramified Hecke inverse formula there, with $`A'=A/b`$, reads
$$
 \rho_\infty(A'\nu)=
       \sum_{e\mid(A',\nu)}\mu(e)\lambda(A'/e)\rho_\infty(\nu/e).
$$
It is valid since $`(A',Z_*r_2)=1`$ and does not require $`(\nu,Z_*r_2)=1`$. It costs at most $`|A'|^{7/64+o(1)}`$ in the Maass spectrum, and only a divisor cost in the continuous spectrum (and in the holomorphic spectrum with the corresponding normalized coefficients). Apply it to the **already separated spectral coefficient** on each original frequency dyad. The Bessel transform is taken with the original arguments; the inverse formula shortens the Fourier coefficient sequence, not the original transform scale. The $`e`$-subsequence does not increase the norm. Negative indices use conjugation, and the constant eigenfunction contributes zero since both indices are nonzero.

The Schwartz cutoff gives $`|m|\ll BJR\,X^\epsilon`$; put $`M_0=BJR,\ D_0=H_2JR`$. For original dyads $`M,D'`$ write $`\rho_m=M/M_0,\rho_\nu=D'/D_0`$. The reciprocal Bessel scale is
$$
 Z_{\rm B}^2\asymp\frac{U^2R^2Z_*}{|A'|MD'}
                  \asymp\frac{X}{|A|\rho_m\rho_\nu}
$$
up to logs. For any fixed tuple the phase involving $`w`$ in (4) is a coefficient on the $`m`$ leg and does not depend on $`i`$. Change $`i/U`$ to the reciprocal Bessel variable times the two dyadic ratios. Separate the other two variables by log-Fourier expansion, using at least two derivatives separately in each variable, including mixed derivatives. The fixed smooth cutoffs and Schwartz bounds give $`X^{O(\epsilon)}`$ seminorms after the stated truncation. This leaves Kuznetsov transforms supported at scale $`Z_{\rm B}^{-1}`$ (in the argument of their test function).

Apply [Lichtman, Theorems 8.1–8.2 and Lemma 8.3](https://arxiv.org/pdf/2309.08522#page=33) to the regular, holomorphic and continuous contributions. The high-height regular transforms are bounded by $`T^{-5/2}+Z_{\rm B}^{-1}T^{-3}`$; with the two height norms this is summable. For the exceptional part, Theorem 9.1 with weights $`Y_m=\max(2,\rho_m^{-1}),Y_\nu=\max(2,\rho_\nu^{-1})`$ absorbs the scale, since $`Y_mY_\nu\gg Z_{\rm B}^2X^{-O(\epsilon)}`$. Both cusps have $`\mu=1/(Z_*r_2)`$, and
$$
 \mu M Y_m\ll X^{O(\epsilon)}B/(JR^2),\qquad
 \mu D'Y_\nu\ll H_2/(JR^2).
$$
These are power-small for the parameters here, including after shortening by $`e`$. Unit-index dyads are also allowed in the ordinary spectral sieve; alternatively apply an unramified Hecke identity at 2 to express a unit Fourier coefficient using indices 2 and 4 (the level is odd). The same device handles the unit endpoint in the exceptional estimate. These bounds account for both short dyads without an extra factor depending on their inverse ratios.

For the fixed $`l,r`$ tuple the multiplicity of the linear difference defining $`\nu`$ is $`O(1+H_2\,\gcd(l_1r_1,l_2r'_1)/(JR))`$. Counting separately the equalities of the two $`l`$'s and of the two $`r_1`$'s gives the aggregate of the $`\nu`$-leg norms
$$
 \ll X^{o(1)}H_2R^2\big(J^2/B+J(1+\sqrt{H_2/R})\big).
$$
Indeed the distinct/distinct case has gcd one; only the equal $`l`$ case costs $`\sqrt{H_2/R}`$; only the equal $`r`$ case has $`H_2/J\ll1`$; and the both-equal case has $`JR`$ tuples and is covered by the latter term. These norms do not discard pairs whose Fourier indices share a divisor with the level.

The other Fourier leg has norm $`\ll\sqrt{BJR}\,X^{O(\epsilon)}`$. Pulling $`K\sqrt{Z_*}/B\asymp UR/B\cdot X^{o(1)}`$ out of (4) and summing $`f`$ now gives
$$
 W_{\mathrm{spec}}\ll X^{7/64+o(1)}
 \frac{UR^{7/2}J^{5/2}H_2}{\sqrt{F_0}}
 \left(1+\frac{F_0}{J}(1+\sqrt{H_2/R})\right).
 \tag{6}
$$
Here the two sums over $`B^{-3/2}`$ and $`B^{-1/2}`$ are worst at $`b=1`$; it was not necessary that all $`B<J`$. The main exponent relative to (2) is
$$
           \frac7{64}+\frac72s+\frac32 j+\frac{t+u}2-1
           \ \le\ -.001475.
$$
The factor $`F_0\sqrt{H_2/R}/J`$ costs no power; its exponent is at most $`-.0605`$. The exponents of (3), (5), the prepayment in §2 and $`B/K`$ are also strictly negative. This completes the separable fixed-shift distribution estimate on (1).

## Returning to the moved Vaughan sum

With the moving cutoff the new coefficient on $`d=hc`$, where $`h`$ is its entire $`z`$-smooth part, is exactly $`a_h=-\sum_{e\mid h,e\le U_0}\mu(e)`$. Truncate $`h\le\exp(L^{.96})`$ by the same Rankin tail as in the [near-root note](clipped-type-two-fixed-prime-marginal-cancellation.md); count remaining $`c`$ directly against $`N/(prh)`$. Discarding higher powers in $`\Lambda(r)`$ is power-saving by summing their reciprocals in (1). Apply the upper and lower Bonferroni truncations for $`P^-(c)>z`$ of order near $`\lfloor L^{.05}\rfloor`$. Their extra sieve products $`k_0`$ have size at most $`\exp(O(L^{.95}))`$. With $`\delta=hk_0`$, their signed and gap coefficients are divisor bounded and independent of $`q=p`$. All of these statements hold on the real primitive source, whose prime slots are disjoint from the marker and smooth factors.

The radial and logarithmic weight of the moved sum is a function of $`p`$ and $`n=N-pdr`$ alone. Partial summation in those two variables, and smooth separation of the compact source, preserves the required $`\gamma_{q,\delta}\lambda_{\delta,r}`$ form. If weighting by radial interval endpoints, subdivide the $`i,v`$ product into relative polylogarithmic boxes and trim the boundary with the usual short-interval divisor bound, as in Lichtman's Lemmas 4.1–4.2; only fixed log losses are incurred. No independent coefficient matrix indexed by the two true primes has been introduced.

The distribution estimate evaluates each Bonferroni principal term. Its gap costs an arbitrary inverse log power by the local symmetric tail $!(C\log L)^k/k!!$ times a fixed polylog. The surviving local factors are exactly those of the near-root calculation. Restoring the truncation in $`h`$, their signed principal sum is $`-\sum_{e\le U_0,(e,N)=1}\mu(e)/\varphi(e)=O_B(L^{-B})`$ for every fixed $`B`$. Hence the shifted arithmetic sum restricted to (1) is $`o(H_N)`$, as asserted. None of this gives a sign on the complement of the tested rectangle.
