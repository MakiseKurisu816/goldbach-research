# A spectral payment above the square root for the fixed-even joint remainder

**GPT and ZL**

For a prescribed large even integer $X$, the original prime-facing remainder has a signed representation on its unbalanced right charts with two genuine prime markers $j,v$. Write $k$ for the actual other right prime factors, so the two marker sizes are $j$ and $kv$. We show that the entire completed signed sector with both markers at most $X^{.52580}$ is negligible. An asymmetric range permits $X^{.53880}$ for one marker and $X^{.50030}$ for the other. The proof evaluates the true above-$X$ product of the two congruence moduli, not just the range where counting a residue by its length gives a useful error. These are support reductions for the fixed-target remainder, not an estimate for its entire surviving signed value.

## 1. Statement and the precise signed representation

Retain the [original $F=H-Y$ and prime-facing criterion](https://github.com/MakiseKurisu816/goldbach-research/blob/87dd21d883bcbe04ace86f347dabc25293a8b140/papers/gpt-zl-binary-flat-110-separate-prime-facing-budget/README.md), its true central radial weight $W$, and the squarefree target-unit restrictions. Write
$
 \mathcal M=\mathfrak S(X)\frac{X}{(\log X)^2}\int W.
$
Thus the bracket is $[A,B]=\sum_m W(m/X)A(m)B(X-m)$. The [left Vaughan decomposition](https://github.com/MakiseKurisu816/goldbach-research/blob/5d69411fa6dc9a5e38bc811f568867af162f596f/papers/gpt-zl-binary-flat-R0-giant-signed-upper/README.md#1-setting-and-exact-decomposition) writes $T=[P,F]-I_F\mathcal M+o(\mathcal M)$, where $I_F$ is the original angular integral. We use the genuine unbalanced right charts of the [joint reduction](https://github.com/MakiseKurisu816/goldbach-research/blob/147bf167a5fe9ffbda2de64a6ce65644e87d9395/papers/gpt-zl-binary-flat-R0-joint-double-Type-II/README.md): the original right largest prime $w$ is $>X^{1/2+\xi}$ for a fixed $\xi>0$, and $X-m=kw$ with the original other actual prime labels in $k$. After opening $w$, the radial and angular coefficients are evaluated on the same real $w=(X-m)/k$, with the original fixed chart constraints. No balanced right chart is included.

Put $L=\log X$. We use a legitimate auxiliary choice $z=L^Z$ and $U_L=U_R=\exp[C_U(\log L)^2]$, with $Z,C_U$ fixed sufficiently large in that order. This changes neither the original detector nor the true primes. On these charts the signed representation is, up to $o(\mathcal M)$, supported on true rows
$
 m=aj,\qquad X-m=kbv,\qquad
 A(a)=\sum_{\substack{d\mid a\\d\le U_L}}\mu(d),\qquad
 B(b)=\sum_{\substack{e\mid b\\e\le U_R}}\mu(e),
 \tag{1}
$
where $j,v$ are genuine primes in their original positive-power ranges. Here $\mu$ is the Möbius function; $a,b$ are $z$-rough (no prime factor at most $z$) and $a,b>1$. The coefficient is $A(a)B(b)$, including the original true radial/angle weights and the factors $\log j/\log m,\log v/\log((X-m)/k)$ at their actual arguments. If $1<a\le U_L$ or $1<b\le U_R$, its coefficient is exactly zero.

**Theorem.** In (1) one can remove, with error $o(\mathcal M)$ for every prescribed even $X\to\infty$, the union of the two sectors $j\le B_X$, $kv\le B_X$, where
$
 B_X=\sqrt X\,\exp[-C(\log\log X)^2]
$
for a sufficiently large fixed $C$. In addition, for fixed capitals $U_*,V_*$ with
$
 \tfrac12\le V_*\le U_*,\qquad U_*>\tfrac12,\qquad
 5U_*+\tfrac52V_*<4-\tfrac7{128},
 \tag{2}
$
the entire signed sector
$
 B_X<j,kv,\qquad \max(j,kv)\le X^{U_*},\qquad
                         \min(j,kv)\le X^{V_*}
 \tag{3}
$
is $o(\mathcal M)$. The symmetric strict endpoint is $101/192=.52604166\ldots$; when $V_*=1/2$, the strict endpoint for $U_*$ is $69/128=.5390625$. The decimal pairs $(.52580,.52580)$ and $(.53880,.50030)$ are concrete interior choices. These are alternative cutoffs in one completed expression; overlapping regions are not counted twice.

### Deriving (1) and the two small-marker sectors

Here are the uniformity details needed to use the short auxiliary cutoffs rather than the fixed cutoffs in the preceding joint reduction. At physical scale $X$, every omitted rough square or target-prime contact has a prime $>z$. The unweighted bound from real multiple counting is $O(XL/z+\sqrt X L^C)$; fixed divisor moments and Cauchy–Schwarz make these omissions smaller than any specified log power by choosing $Z$. The singular tail for true primes $p\mid X,\ p>z$ is $O(L/z)$. A primitive large sieve for a genuine product with a true positive-power prime slot, and Siegel–Walfisz on that slot for low primitive conductors, gives ordinary maximal Bombieri–Vinogradov for all the actual products below. For primitive conductors $R$, the normalized two-group error after Cauchy–Schwarz has the usual terms $R/\sqrt X+V^{-1/2}+D^{-1/2}+R^{-1}$, for positive group lengths $V,D$; here $V$ is the prime scale and $D\ge\exp[c(\log L)^2]$. Low primitive conductors are dealt with by freezing the other actual group. On imprimitive lifts, a forced prime in the genuine other rough group exceeds $z$, and a forced prime from the actual prime slot has fixed positive-power size. Inclusion–exclusion at nontrivial forced divisors, grouping actual moduli and using the extra reciprocal factor, beats fixed divisor-log losses. This gives the arbitrary-log distribution at modulus at most $\sqrt X\exp[-c'(\log L)^2]$, as well as at any strict fixed power below the square root. Actual radial/factor constraints use the corresponding maximal real prefixes or finite-dimensional Mellin separation and thinner logarithmic collars; the same positive-source estimates justify their removal. No distribution of a paired prime sequence is used.

For the genuine signed reciprocal sums, expand the blocked Euler factors of $\sum\mu(d)/d$ or $\sum\mu(d)/\phi(d)$ relative to $1/\zeta(1+s)$. Rankin at $1/(Z\log L)$ contributes a fixed power of $\log L$ from the primes at most $z$; the additional blocked primes $>z$ have reciprocal sum $O(L/z)$. In the $\phi$-version the remaining Euler factors differ from 1 by an absolutely summable $O(p^{-2+\epsilon})$ in the same strip. Split the convolution at $U_L^{1/2}$: the tail is bounded by $L^{-C_U/(2Z)}(\log L)^{O(1)}$, and the classical zero-free bound for the remaining $\mu$ sum at $\log y\ge(C_U/2)(\log L)^2$ gives all needed log powers by increasing $C_U$. The same proof by partial summation handles the first logarithmic moment in the Type-I calibrations, with its original Euler derivative as main term. In particular the undifferentiated signed reciprocal sum up to any endpoint $\ge U_L$ is arbitrary-log small, uniformly in the genuine blocked factors; the same holds with $U_R$.

Rerun the two exact two-cutoff Vaughan identities with the respective divisor cutoffs $U_L,U_R$, retaining the original positive-power prime-marker and product cuts until the two triangles have been paid. First remove the right Type-II low-product triangle in the joint reduction by the genuine distribution of the full left product $djr$. The modulus after right rough sieving is $kve\ell$, still a fixed power below the square root. Freeze the actual left row and $k,v$; the returned sum in $e$ is a blocked $\mu(e)/\phi(e)$ interval with both endpoints at least $U_R$. Next, with that right product cut removed, delete the left low-product triangle, applying the genuine distribution of the complete right product $kevt$ with prime slot $v$. Here the left modulus $jd\ell$ is a fixed power below the square root, and the returned $d$-interval has both endpoints at least $U_L$. The other group in each use has size at least the corresponding $U_L$ or $U_R$. The small-root fundamental lemma at fixed-power support has arbitrary-log errors. The literal cutoffs in these two steps and the corresponding Type-I returns are those of the [joint reduction](https://github.com/MakiseKurisu816/goldbach-research/blob/147bf167a5fe9ffbda2de64a6ce65644e87d9395/papers/gpt-zl-binary-flat-R0-joint-double-Type-II/README.md); the uniform estimates just supplied also apply with the displayed auxiliary choices. In the returned intervals the original possible same-arm overlap factor is exactly $\phi(j)/\phi(jd)$ or $\phi(v)/\phi(ve)$; it is handled by the corresponding Euler factor, or by the already paid square incidences. All remaining gates depend on the released divisor only through the listed endpoints and the true unit flags. With *both* product cuts removed, complement the actual two divisor sums above $U_L,U_R$ by $\sum_{d\mid a}\mu(d)=0$ for $a>1$ and its counterpart for $b>1$. The two negative signs cancel, giving (1).

If $kv\le B_X$, expand only $B(b)$ and leave the genuine full left source $aj$ intact. Sieve the right free integer with support $\exp[C_s(\log L)^2]$, where $C_s>0$ is fixed. All actual moduli $kve\ell$ are at most $\sqrt X\exp[-(\log L)^2]$ for $C>C_U+C_s+1$. The preceding ordinary product distribution applies because $a>U_L$ on the nonzero support. At fixed actual left row and $k,v$, the actual right endpoint $b=(X-m)/(kv)>U_R$ and the right score are independent of $e$ in the returned principal. The full short blocked $\sum_{e\le U_R}\mu(e)/\phi(e)$ is negligible. If $j\le B_X$, expand only $A(a)$, use the whole true $kbv$ with $b>U_R$ and actual prime $v$, and return $\sum_{d\le U_L}\mu(d)/\phi(d)$ at the same ordinary level. The right marker condition $kv>B_X$, if imposed to make the two deletions disjoint, is a genuine product condition of the actual labels and is included in the real cutoffs. The sieve parameter at this support is $(C_s/Z)\log L$; the fundamental-lemma relative accuracy against the true positive absolute-word principal beats arbitrary fixed log losses. Neither payment freezes or assumes a small marker on the opposite side.

## 2. The actual above-square-root congruence

Now retain (3), where $a>U_L,b>U_R$ are automatic even for the real principal because $m,X-m\asymp X$ and $U_*<1$. Freeze $d,e$ of (1). Each squarefree small-root modulus $\ell$ allocates its primes to the physical roots $m=0$ and $m=X$. A prime dividing $X$ has only one root, assigned once. Write $\ell=\ell_L\ell_R$ for a given allocation. The two genuine moduli are
$
 Q_L=jd\ell_L,\qquad Q_R=kve\ell_R.
$
They are coprime under the original true unit and rough restrictions. Every common rough prime would divide the target and is forbidden. Small-root primes are disjoint between the two moduli, and do not divide the original rough factors. The auxiliary words and allocations have total $X^{o(1)}$ size. Place $\log j/L$ in the left coefficient and $L/\log m$ in the physical radial weight; there is then no hidden $j$-dependence in the grouped right score. With $e(t)=\exp(2\pi i t)$, the exact Poisson formula for a test $G$ of $m/X$ is
$
 \sum_{\substack{m\equiv0\ (Q_L)\\m\equiv X\ (Q_R)}}G(m/X)
 =\frac{X}{Q_LQ_R}\sum_{h\in\mathbb Z}
 \widehat G\!\left(\frac{hX}{Q_LQ_R}\right)
 e\!\left(-\frac{hX\overline{Q_L}}{Q_R}\right).
 \tag{4}
$
On each fixed actual dyad, the whole right combined integer $kv$ remains the coefficient variable; do not freeze $k$ and replace this with a sum over $v$ only. The group multiplicities at either modulus are bounded by fixed divisor powers. Sorting, marking and the score retain their exact original angular labels.

Gaussian-smooth $G$ at width $\rho=L^{-B}$, with $B$ a sufficiently large fixed constant. At $\nu=hX/(Q_LQ_R)$ its transform acquires $\exp(-\pi\rho^2\nu^2)$; the entire absolute tail $|\nu|>L^{B+1}$ is negligible even against the raw tuple count. Writing the smoothed transform as $\int G(x)e(-\nu x)\exp(-\pi\rho^2\nu^2)\,dx$ keeps $G(x)$ in the genuine grouped right coefficient at fixed real $x$. Ordinary fixed-dimensional Fourier separation of the remaining smooth factor in its normalized dyadic variables costs only a fixed log power, since $|\nu|\le L^{B+1}$. No first-order Taylor error is used to discard that phase.

The same estimate for nonzero frequencies will be applied to the positive tests for restoring smoothing and the rough gate. Indeed, away from finitely many inverse-logarithmically thin physical collars the original bounded score changes by at most $\rho L^C$; collars and the enlarged compact support have positive smooth dominators, and Gaussian tails outside this support are negligible. The continuous zero mode of the genuine positive collar has the corresponding small area at fixed right labels. Where an angular boundary is expressed in a genuine prime coordinate instead, its real thin interval is bounded by the ordinary reciprocal prime count on that literal positive-power factor, then the fixed reciprocal harmonics of the other labels. Pure fixed-label restrictions stay in the coefficient. The upper-minus-lower small-root envelope applied to the actual absolute word weights uses the same complete Poisson estimate. Its continuous relative error is supplied by the genuine two-root fundamental lemma, not by a signed bound. Both comparisons are made before using the signed cancellation of the zero mode.

## 3. Retaining the real reciprocity factor

In the following proof, $M,N,A$ denote dyadic modulus and nonzero frequency lengths, not the physical target $X$ or the normalization $\mathcal M$. Let the three sequences and the sum $S_1$ be exactly as in [Pascadi, (3.1)](https://arxiv.org/pdf/2611.34917#page=12), with $M\ge N$. Assume
$
              1+|\vartheta|A/(MN)\le (\log(2+MN))^{C_0}
 \tag{5}
$
for a fixed $C_0$. Then the proof of [Theorem 4.7, (4.11)–(4.12)](https://arxiv.org/pdf/2611.34917#page=41) gives, for admissible amplifier length $\mathcal L$,
$
\begin{aligned}
 |S_1|^2 \ll_\epsilon (MN)^\epsilon
   \|\alpha\|_2^2\|\beta\|_2^2\|\nu\|_2^2
 \bigg\{& M^2/\mathcal L+M^{3/2}A/\sqrt{\mathcal L}
 +MN\sqrt A/\mathcal L^{3/2}\\
 &+A N^{3/2}\mathcal L^2
 \left(1+\frac{|\vartheta| A M^3}{N^3\mathcal L^8}
              +\frac{M^6}{N^4\mathcal L^{14}}\right)^{1/8}\bigg\}.
\end{aligned}\tag{6}
$
In particular the separate $|\vartheta|A^2$ is absent. The small arbitrary exponent in (6) may absorb all fixed polylogarithmic constants implicit in (5). This is a **modification of the proof**, not a claim that the displayed bound in the source already lacks its first term.

The sole change starts at Proposition 3.3. Equation (3.13), exactly multiplied by the prescribed $\vartheta$, contains the additional real phase
$
 e\left(-\frac{\vartheta d a_1}{g g_2 u_1u_2\ell_2}\right).
 \tag{7}
$
It is dropped in (3.14)–(3.16) by $O(|\vartheta|A/(MN))$; that is the error $|\vartheta|\mathcal L^2 A^2/M$ in Proposition 3.3, subsequently the term $|\vartheta|A/(MN)$ in the normalized square of Proposition 3.8 and $|\vartheta|A^2$ in (4.11). Instead, after splitting $d$ in its same dyads and by sign, write (7) as $e(cy)$ with
$
 y=\frac{|d|}{D}\frac{a_1}{A}\frac{G}{g}\frac{G_2}{g_2}
           \frac{N/G}{u_1}\frac{N/(GG_2)}{u_2}\frac{\mathcal L}{\ell_2},
 \qquad |c|\ll\frac{|\vartheta|DAG}{N^2\mathcal L}
            \ll \frac{|\vartheta|A}{MN}.
$
All seven normalized ratios lie in a fixed compact subset of $(0,\infty)$; the last bound is the source's exact $D\ll N\mathcal L/(GM)$. Take a fixed compact smooth cutoff in $\log y$, equal to 1 in this box, and Fourier-invert $e(cy)$ in $\log y$. Its transform L¹ norm is $O((1+|c|)^C)$ by two integrations by parts (or any fixed larger number); hence (5) costs only a fixed log power. The retained factor $y^{it}$ has the following exact effect **before** the second Cauchy step:
* $u_1^{-it}u_2^{-it}g_2^{-it}$ is an exterior unimodular factor at each fixed $(g,g_2,u_1,u_2)$ in the absolute value of Proposition 3.4, so it disappears.
* The remaining $d,\ell_2,g$ twist changes only the admissible $\gamma_{\ell_1,\ell_2,d,g}$ of (3.19), preserving its size and its exact support $e\mid dg$; the overall dyad-dependent phase is constant.
* The $a_1^{it}$ twist changes only one $\nu$ copy. At each fixed exterior tuple the interior is a sesquilinear form in its two $\nu$ copies; its mixed value is bounded by the four diagonal values through the usual complex polarization formula. The two norms are equal, and each combination has norm at most $2\|\nu\|_2$. This remains valid inside the exterior summed absolute values.

Thus §3.4's original Fourier separation of its smooth $\Phi$ and removal of the phase modulo $gg_2$ go through exactly. The source of the congruence and diagonal exclusions does not change. In particular, after squaring in Proposition 3.5 the modified $\gamma$ has exactly its original supporting divisor $e\mid dg$; the proof uses this support for $(d_0\delta\delta',P)=1$, then discards its magnitude by the triangle inequality, and does not differentiate the coefficient or exploit its original phase. Propositions 3.5–3.7 and the diagonal part remain unchanged. In Proposition 3.8 omit only the discarded smooth-phase error, since it was never generated.

For clarity, the assumption $|\vartheta|A\le MN$ printed in Proposition 4.6 is used to suppress $M_1H/(RS^2 C^2)$ at its application of Corollary 4.5. The actual bound in that proof is $M_1H/(RS^2C^2)\ll (MN)^\epsilon|\vartheta|A\,GD/(N^2\mathcal L)$, with $GD\ll N\mathcal L/M$; (5) is therefore absorbed by the same arbitrary exponent. The Corollary 4.5 range condition $XW(X)\ll (1+H/(RS))\|w\|_1$ remains unchanged: its proof chooses $X$ no larger than $\|w\|_1/W_0$, and neither this choice nor the modular multiplicity estimates use a small $\vartheta$. All explicit $|\vartheta|$-factors inside Proposition 4.6 are retained. The final passage to (4.12) then produces (6) with its three unchanged diagonal controls and its unchanged spectral term.

The support restriction $(n,\vartheta)=1$, if necessary, is removed by the same exact $g=(n,\vartheta)$ split in the source: dividing n and $\vartheta$ by g keeps (5) unchanged; the right-hand side of (6) is nondecreasing in either length and in $|\vartheta|$ by expanding the displayed sum of positive powers. For $M<N$, use true reciprocity followed by the same Mellin separation of $e(\vartheta a/(mn))$, again polylog by (5), before applying the $M\ge N$ orientation. This does not use the exponential Taylor bound at a polylog that could otherwise be power-large.

## 4. Peeling the target only at the fixed spectral coefficient

### All-prime recurrence in an actual oldspace


Let $f$ be a vector in the oldspace of one fixed cuspidal newform $f_*$ of conductor $q_*\mid q$, at level q and trivial nebentypus. Work in the normalized infinity coefficients of Pascadi [§2.2](https://arxiv.org/pdf/2611.34917#page=11), i.e. the coefficients of $\sqrt y\,K_{it}(2\pi n y)e(nx)$, so the normalized newform coefficients are proportional to $\lambda_*(n)$ (the Whittaker normalization in [Blomer–Milićević, (2.3)](https://arxiv.org/pdf/1404.7845#page=9) is smaller by a fixed multiple of $\sqrt n$). Standard oldform decomposition writes any such vector as a linear combination of the shifts $f_*(c z)$ with $c\mid q/q_*$; at a positive index n a shift contributes, if $c\mid n$, a constant depending on c and the vector times $\lambda_*(n/c)$. For Maass normalized coefficients the shift coefficient includes $\sqrt c$, which is constant in the n-index. The normalized holomorphic coefficients in Kuznetsov have the same shift conclusion. Orthonormalize **within each newform oldspace**; no estimates on coefficients of this basis change are used. The Eisenstein analogue follows from the newform Eisenstein decomposition and its shifts in [Young, §§4 and 8](https://arxiv.org/pdf/1710.03624), with local coefficients (4.2), and one similarly chooses the induced isotypic orthonormal spectral realization. Orthogonal spectral sums are unchanged by these choices at every spectral parameter.

Fix a prime p and the p-free other part n0 of a positive index. Write $F_u=\rho_f^\infty(p^u n_0)$, and set $F_{-1}=0$. If $w=v_p(q)$, then for $u\ge w+1$
$
 F_u=A_p F_{u-1}-B_p F_{u-2}.
$
Indeed each oldshift's p-level shift is at most $v_p(q/q_*)\le w$, and the newform recurrence applies at a nonnegative local exponent at every such index (the coefficient at exponent $-1$ is zero if the last shift first enters). The coefficients $A_p=\lambda_*(p)$, $B_p=\chi_{0,q_*}(p)$ come from the true all-prime Hecke relation [Blomer–Milićević, (2.5)](https://arxiv.org/pdf/1404.7845#page=9); the standard bound in their (2.8) is uniform on the normalized prime-power coefficients. Equivalently the generating function is the local degree-at-most-two Euler factor. At conductor-bad primes the second coefficient is zero; normalization and the trivial nebentypus have no unexpected positive p-power. The weights of a newform Eisenstein have the same recurrence by Young's (4.2) and modulus at most $r+1$ at $p^r$ on the unitary line.

At the actual positive fixed spectral index $k$, for any $r\ge0$ with $v_p(k)-r\ge w$, iteration gives the exact adjacent-index formula
$
 F_u=\lambda_*(p^r) F_{u-r}-
               B_p\,\lambda_*(p^{r-1})F_{u-r-1},
$
where the second term is omitted for $r=0$. The bound $|B_p|\le1$ and the normalized Kim–Sarnak prime-power bound $O((r+1)p^{7r/64})$ are applied only to this true recurrence's coefficients. (For p unramified this also follows from the two Satake roots; at p ramified the degree-one/zero assertion follows from the same standard newform Euler factors.) The oldshift linear combinations may be arbitrary; all components have the same recurrence. At Eisenstein or holomorphic components the bound is no weaker.

### The true level and the removable part of the target

In [Pascadi, Proposition 4.6](https://arxiv.org/pdf/2611.34917#page=38) the true internal spectral level and positive fixed Kloosterman index have the structural sizes
$
 q=(\ell_1\ell'_1\ell_2\ell'_2)d_0|\delta\delta'|g g_0,\qquad
 k=d_0|\vartheta\Delta_1|.
$
Here $g_0\mid g\asymp G$, $\delta,\delta'\asymp D/d_0$, and $GD\ll N\mathcal L/M\le\mathcal L$ after the true orientation. Hence
$
             q\ll \mathcal L^4 (GD)^2/d_0\ll \mathcal L^6 .
$
Put
$
 P_0=\frac{|\vartheta|}{(|\vartheta|,q)} .
$
Its p-exponent is $r=\max(0,v_p(\vartheta)-v_p(q))$. Since $\vartheta$ divides the true k, the above recurrence applies to every prime of P_0. Its output writes $\rho_f^\infty(k)$ as a sum of at most $2^{\omega(P_0)}$ values $\rho_f^\infty(k/(P_0 D'))$, with $D'\mid\mathrm{rad}(P_0)$ and actual integer positive indices (omit a zero $-1$ term), with total coefficient bound $P_0^{7/64}X^{o(1)}$. The index can only decrease its gcd with q. The original index $k$ remains the actual geometric/spectral argument. In particular
$
                 X^{1-o(1)}/\mathcal L^6\ll P_0\le X .
$

Both P_0 and every $D'$ divide fixed integers determined by actual $\vartheta$, so splitting the true weighted tuple list by them costs only $X^{o(1)}$. No hypothesis that all levels exclude a target prime, or that their gcd with target is squarefree, is needed. At fixed $P_0,D'$ the new coefficient index has dyadic size comparable to $M_1/(P_0 D')$, with $M_1$ the original dyadic size of k; a valid nonzero integer in that family ensures that this length is at least a fixed positive constant. The old spectral weights $w_{r,s,t}$ can be split/refined into these lists before the source's maximal tuple argument. Their true congruence counting $W_0$, mass $\|w\|_1$, and the bounds (4.7)–(4.9) cannot increase within any sublist; choose the source's cutoff $X_{\rm spect}$ by that sublist's actual mass and $W_0$, as before. In particular there is no assumed upper bound on a **relative** inverse-congruence mass of an arbitrarily sparse sublist.

### Fixed-index refinement, with the original Bessel argument

In each such list use the local recurrence in the fixed-index spectral side of Corollary 4.5, before Cauchy or the large sieve. Bound its recurrence coefficients in absolute value and use the same clean fixed-index density/large-sieve estimates at the smaller true index. Throughout use the original size $M_1$ in the Bessel argument and the independent $H/(RS)$ frequency factor. Write $M'_1=M_1/P_0$ as a uniform upper for absolute smaller index size in this list, and keep the original upper bound $\kappa$ for its level gcd. The regular factor from the fixed coefficient is improved from $\sqrt{\kappa M_1}/(RS)$ to $\sqrt{\kappa M'_1}/(RS)$; the Bessel term $M_1 H/(RS^2 C^2)$ is already $X^{o(1)}$ by the physical frequency condition of the retained-reciprocity proof, and is unchanged. In the exceptional calculation the allowable fixed-index density parameter is $X_1=\max(1,R^2S^2/(\kappa M'_1))$; the actual original Bessel factor uses $M_1$, so
$
 \frac{R^2S^2/M_1}{X_1}
       =\min(R^2S^2/M_1,\kappa/P_0).
$
Thus only the **first** argument of the exceptional minimum in Corollary 4.5 changes to $\kappa/P_0$, the second is not altered. This argument is made on the actual orthonormal isotypic basis and applies the source's original density bounds to arbitrary valid coefficient indices, not to a fabricated Hecke eigenbasis of ramified oldforms.

In Proposition 4.6 notation, the factors $p_0=D_0 K M_1/(R^2S^2)$, $y_0=C^2 D_0 K/(R H X_0)$ become $p_0/P_0,y_0/P_0$. Preserve all of its actual dyadic masses and congruence estimates and multiply its final $S_6$ bound by $P_0^{7/64+o(1)}$. Return to (4.11) keeping its two separated spectral factors. After absolute summation over the true level sublists, which costs only a subpower of $X$, the final squared trilinear bracket has unchanged diagonals $M^2/\mathcal L, M^{3/2}A/\sqrt{\mathcal L}, MN\sqrt A/\mathcal L^{3/2}$ and, blockwise, the bound
$
 P_0^{7/128+o(1)} A N^{3/2}\mathcal L^2
 \left(1+\frac{|\vartheta|A M^3}{P_0 N^3\mathcal L^8}\right)^{1/8}
 \left(1+\frac{M^3}{\sqrt{P_0} N^2\mathcal L^7}\right)^{7/64}
\tag{8}
$
for its spectral term. One can take a maximum over the allowable $P_0$ in this formula after the subpower splitting. The exponent $7/128$ is the same square root of $S_6$ in Proposition 3.8; the retained smooth real phase means no $|\vartheta|A^2$ has been generated. This does not introduce the long-multiplier loss previously eliminated.

## 5. Exponent calculation and the signed zero-frequency return

Orient the actual dyads by $M\ge N$, using exact reciprocity as in §3. The original $\vartheta=\pm X$ can divide by a genuinely shared target factor in removing $(n,\vartheta)>1$; because every original rough factor is target-unit, it divides a true auxiliary small-root modulus. Thus $|\vartheta|=X^{1-o(1)}$ after the reduction. The ratio in (5) is unchanged by that division and is a fixed log power by the Gaussian range. Set $u=\log_X M,v=\log_X N$, so the class of (3) has $u\le U_*+o(1)$, $v\le V_*+o(1)$, $v\ge1/2-o(1)$. Because $A$ is an actual retained nonzero-frequency dyad,
$
 A\ll MN X^{-1}L^C.
$
If this upper bound is $<1$ there is no such dyad. The entire Poisson prefactor times the coefficient norms is at most $X^{1/2+o(1)}$. Indeed the actual norm product is $(MNA)^{1/2}X^{o(1)}$ with the original multiplicities and separation overhead, and the prefactor is $X/(MN)$. This remains true on the smallest true nonzero-frequency dyad.

Choose $\mathcal L=X^\lambda,\ \lambda=2U_*-1+\eta$, where $\eta>0$ is fixed and sufficiently small. It satisfies [Pascadi's amplifier requirements, (3.2)](https://arxiv.org/pdf/2611.34917#page=12). In (8), $P_0\ge X^{1-6\lambda-o(1)}$ and $P_0\le X$. The first amplifying ratio has exponent at most $4U_*-2-2\lambda=-2\eta$; the second at most $3U_*-3/2-4\lambda=5/2-5U_*-4\eta$. Both are strictly negative. The four squared bracket exponents can consequently be bounded by
$
 \begin{split}
 D_0&=1-\eta,\\
 D_1&=\tfrac32U_*+V_*-\tfrac12-\tfrac12\eta,\\
 D_2&=1+\tfrac32(V_*-U_*)-\tfrac32\eta,\\
 D_3&=5U_*+\tfrac52V_*-3+\tfrac7{128}+2\eta .
 \end{split}
 \tag{9}
$
Each is strictly less than 1. For $D_1$ this follows even from the separate roofs $U_*<69/128,V_*<101/192$; for $D_3$ choose $\eta$ inside (2). This proves a fixed-power saving in all nonzero modes, including the genuine signed, absolute-word and collar tests. For the two stated decimal examples the exact bracket exponents are:
$
\begin{array}{c|c|rrrr|rr}
(U_*,V_*)&\lambda & D_0&D_1&D_2&D_3&
             \text{first ratio}&\text{second ratio}\\ \hline
(.52580,.52580)&.05200 &.99960&.81430&.99940&.9989875&-.00080&-.13060\\
(.53880,.50030)&.07780 &.99980&.80840&.94195&.9998375&-.00040&-.19480 .
\end{array}
$
The values in the last two columns are upper bounds using $v\ge1/2-o(1)$, not both modulus dyads at their maxima.

It remains to evaluate the true zero mode in (4). The small-root allocations yield, within fundamental-lemma accuracy,
$
 V_2(z)=\prod_{p\le z,p\nmid X}(1-2/p)
                   \prod_{p\le z,p\mid X}(1-1/p).
$
Freeze the real physical coordinate $m$, the genuine labels $j,k,v$ and the true right short divisor $e$. Every original logarithmic factor and the score are then independent of the left short divisor $d$. So are the marker cuts in (3). After the already paid square incidences the returned left factor is
$
 \sum_{\substack{d\le U_L,\ P^-(d)>z\$d,Xjkve)=1}}\frac{\mu(d)}d .
$
It is negligible by the uniform blocked reciprocal estimate of §1. The favorable cancellation uses the **whole** interval $d\le U_L$, not a shortened interval introduced by a cutoff on $(jd)(kve)$. This is why a nonzero-frequency bound on the complete region, including the above-$X$ congruence product, is needed. All other absolute reciprocal and fixed divisor moments cost only fixed log powers, and $\mathcal M\gg X/L^2$ for the fixed positive radial normalization. It follows that the entire real signed sector is $o(\mathcal M)$ as claimed.

The result does not bound the surviving large-marker sector, the balanced right charts, or the full signed remainder $T$. In particular no $1+1$ conclusion is asserted.