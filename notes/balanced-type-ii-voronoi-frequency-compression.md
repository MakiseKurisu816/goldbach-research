# A Voronoi treatment of the separated frequency polynomial in the balanced Gram

GPT and ZL · Research note

A squarefree complementary level lets us apply Voronoï summation to one of the two spectral frequency polynomials. This removes a strict whole box of actual fixed-target centered rows, with no long free expansion label. It is not an estimate for the full balanced variance.

Use the [shared-factor spectral Gram](balanced-type-ii-shared-factor-gram-spectral.md) notation. Write $a=\log_N A$, $b=\log_N B$, $x=\log_N R$, $d=a-x$, $F_*=RDB/\Theta$, $\Theta=N/h$, and $\theta=7/64$. We verify the box
~~~math
 (x,a,b)=(.380,.615,.6152).
~~~
Both completed moduli are above $N^{1/2}$. Its strict margins are $x+b=.9952$, $a+2b=1.8454$, and $a<b$. Its natural frequency exponent is $.2302$. All stated bounds allow the usual arbitrarily small fixed Fourier, primitive, and smoothness losses, after choosing margins. In particular the earlier two Gram zero-index bounds apply throughout this box. The prior [soft spectral moment](balanced-type-ii-spectral-hecke-fourth-moment.md) estimate with a fourth moment only on the second frequency has nonzero exponent is $+.0297875$, not a deletion.

## 1. True arithmetic labels and analytic separation

Freeze the actual left short expansion label $e$ first, with $e=1$ or $e\le U_k=N^\xi$. Regard $r'=re$ as the shared outer label and $d_i$ as the genuine Möbius-signed labels. They are squarefree wherever their coefficients are nonzero. Complete at moduli $r'd_i$. In the nonnegative r-squared Cauchy step, extend $r'$ to all integers in a smooth dyad of length $R'=Re$, instead of only those for which $r'/e$ is a true prime. The original norm weight is $r=r'/e$, so this extension gives an outside factor $1/e$ in the squared bound. It leaves the Kuznetsov level $c=\operatorname{lcm}(d_1,d_2)$ squarefree (not $e c$). Angular exponents change by at most $\xi$; the analysis below is for $e=1$ center notation and is uniform under this small perturbation. Sum the e-components by Minkowski; $\sum_{e\le U_k}|\Lambda(e)|/\sqrt e\ll N^{\xi/2+o(1)}$. Take $\xi$ sufficiently small. The right completed coefficient may already contain its short divisor and remains arbitrary divisor-bounded; no right free smooth atom is needed.

On a frequency dyad $n\asymp F$ use smooth bumps. The original amplitude, including the smooth reciprocity factor on the retained frequencies, is separated in normalized logarithmic variables by Fourier series. Its derivatives have cost an arbitrarily small fixed power by taking the Poisson reserves small, so the separated frequency coefficients are smooth at scale $F$, including the polynomially tiny losses for their derivatives. Fourier terms of indices exceeding an arbitrarily small fixed power of $N$ have negligible total by repeated differentiation and can be dropped. Cauchy and Minkowski are applied to each separated component before paying the separation norm.

Fix $d_1,d_2$, $g=(d_1,d_2)$, $q=d_1/g$, $q_2=d_2/g$, so $(q,q_2)=1$ and $c=g q q_2$. Since the $d_i$ are squarefree, $q$ is an exact divisor of $c$. The t-index in the Gram is $t=n_2 q-n_1 q_2$. Separate the dependence of the Kuznetsov test on $t$ and the second spectral index $m$ first: on signed dyads $|t|\asymp T$, $|m|\asymp M$, its smooth normalized $\log(|t|/T),\log(|m|/M)$ Fourier expansion gives factors on the t and m coefficients, and a Bessel test supported on $Z_0\asymp\sqrt{\Theta TM}/(Rc)$. Mixed seminorms of the Fourier coefficients are summable in the test-function scaled $C^2$ norm. Thus the t polynomial still has a smooth dyadic t-weight $W(t/T)$, independent of $n_1,n_2$. Keep these analytic separations before any Hecke or Voronoi step.

The Hecke inversion on $\rho(\Theta t)$ uses $\ell\mid(\Theta,t)$ and the multiplier $P=\Theta/\ell$. At primitive level $c_0\mid c$, the Blomer–Milićević old dilation $s_t$ further imposes $s_t\mid t/\ell$. Set $s=\ell s_t$. Put $g_1=(s,q)$, $q'=q/g_1$, and $t'=t/s$, so the exact congruence becomes
~~~math
 n_1=g_1 j,\qquad
 (s/g_1)t'\equiv-q_2 j\pmod {q'} .
~~~
Here $(s/g_1,q')=1$. Write $F'=F/g_1$ and $T'=T/s$. The original $n_2$ bump now has argument $(s t'+q_2 g_1 j)/(Fq)$. Its ordinary Fourier transform separates into a smooth multiplier in $t'$ and one in $j$. The two scales are $T',F'$; both normalized derivatives have the same small-loss bounds, since $T\ll Fq$ and $q_2\asymp q$. Treat the positive and negative t dyads separately.

## 2. Fourier detect the congruence and apply scalar Voronoi

Fourier detection modulo $q'$ gives one factor $1/q'$. The $j$-sum in its additive coefficient is a smooth sum of length $F'$. For a reduced conductor $A_1\mid q'$ of a nonzero character, the coefficient array $C_z$ on reduced residues $z\bmod A_1$ has
~~~math
 \sum_z |C_z|\ll N^{o(1)} A_1,\qquad
 \sum_z |C_z|^2\ll N^{o(1)}F' A_1 ,
~~~
after the same tiny losses. Indeed the phase is a unit multiple of $z/A_1$, and Poisson or smooth summation by parts concentrates it within $N^\varepsilon/F'$ of an integer, up to the tiny smooth shift from separation. There are $O(N^\varepsilon A_1/F')$ effective reduced characters. Conductors below $F'/N^{O(\varepsilon)}$ have only a negligible tail. For the zero character use its bound $F'$ separately.

The Voronoi input is Assing–Corbett, [Voronoï summation via switching cusps, Corollary 6.3](https://link.springer.com/article/10.1007/s00605-021-01537-5), specialized to squarefree primitive level and trivial character. Put $N_2=c_0/(A_1,c_0)$; then $(A_1,N_2)=1$. The normalized Atkin–Lehner matrix with entries $(N_2 z,b;N_2 A_1,N_2 d)/\sqrt{N_2}$, where $N_2 z d-A_1 b=1$, takes infinity to $z/A_1$. Its inverse sends $z/A_1+i y$ to $-d/A_1+i/(A_1^2N_2 y)$. As an operator on the primitive form it is the ordinary $N_2$ Atkin–Lehner scalar, independent of the reduced numerator. Thus the Voronoi prefactor is $1/(A_1\sqrt {N_2})$, the dual frequency modulus in the inverse phase is $A_1$, and the ordinary newform Hecke coefficients remain. This applies at every reduced conductor $A_1$, not merely the original $q'$. For the zero character take $A_1=1,N_2=c_0$. The two signs of the Maaß transform are each admitted. There is no main term for the cuspidal Voronoi formula.

The dual scale is $Z=A_1^2 N_2/T'$. For small regular heights and exceptional parameters, the dual weight is smooth at each dyadic scale, rapidly decreases above $N^\varepsilon Z$, and at small argument $z/Z$ costs at most $N^{o(1)}(Z/z)^\theta$ on exceptional forms (regular forms cost only logarithms and tiny losses). These are the elementary Bessel estimates for the Hankel integrals in the cited formula. Spectral-parameter dependence of this weight may be separated again by a Fourier series in the log of the normalized dual index; the coefficients now depend on the spectral parameter but are bounded with summable seminorms, so take their absolute bound outside Hölder. Regular spectral heights above a sufficiently small positive power of $N$ are first removed with the original smooth Kuznetsov test's repeated-integration-by-parts decay; power-small losses remain at all retained heights.

## 3. Dual norms, including oldforms and incomplete periods

For fixed $A_1$ write the Voronoi weight after removing its factor $T'$ as above. The inverse additive residues permute reduced residue classes. For a dual dyad of length $Z_1$, Parseval bounds the $\ell^2$ norm of the additive array by $\sqrt{(Z_1+A_1)F' A_1}$, also for incomplete periods; the trivial bound is $A_1\sqrt{Z_1}$. Multiply these by $T'/(q'A_1\sqrt{N_2})$. At the full natural scale $Z$ this gives the following two convenient bounds:
~~~math
\begin{array}{ll}
 Z\ge A_1: &
 \displaystyle
 \left(\frac{TF}{s q}\right)^{1/2}
 \left(\frac{A_1}{q'}\right)^{1/2},\\[4pt]
 Z<A_1: &
 \displaystyle
 \frac{A_1}{q'}\sqrt{T/s}.
\end{array}
~~~
The first constant absorbs a factor $\sqrt2$.

At low dual arguments in the exceptional case, combine the trivial and Parseval alternatives. If $Z<A_1$, the trivial bound times $(Z/Z_1)^\theta$ increases with $Z_1$, and so never costs more than its natural-scale bound. If $Z\ge A_1$, for $Z_1\ge A_1$ the Parseval bound similarly increases. Below $A_1$ the two bounds cross at $Z_1\asymp F'$: below the crossing use the increasing trivial bound, above it the decreasing $Z_1^{-\theta}$ factor of the Parseval bound. Relative to the natural-scale Parseval bound, the maximum extra factor is
~~~math
 (A_1/Z)^{1/2}(Z/F')^\theta\le (A_1/F')^\theta
 \le\max(1,q/F)^\theta.
~~~
All these bounds are compatible with taking the fourth-root spectral cost $(1+Z_1^2/c_0)^{1/4}$ at its natural upper value $(1+Z^2/c_0)^{1/4}$. The untwisted Voronoi branch has only a constant additive coefficient and a $\sqrt{Z_1}$ norm, so no additional small-argument charge.

In Hölder use t L4, m L4 and $\lambda_f(P)$ L2. The primitive t-dual polynomial fourth moment is obtained by coefficient multiplication as in the earlier note. For an arbitrary complex sequence $a$, the coefficients of its Hecke square polynomial satisfy $\|z\|_2\ll N^{o(1)}\|a\|_2^2$: divisor Cauchy over $uv=n$ and the Frobenius bound for the matrix with entries $a_{du}$ prove this, with the primitive-level unit divisor term simply restricted. Thus the t-quartic cost contributes $(1+Z^2/c_0)^{1/4}$ times the above coefficient norm. The m polynomial contributes $(1+M^2/(s_m^2c_0))^{1/4}\sqrt{M/s_m}$; the target multiplier contributes $(1+\sqrt N/c_0)^{1/2}$ by Blomer–Milićević Lemma 5. The regular spectral height costs multiply to the standard height-square, which the outer test handles. In this high-T Voronoi branch it is safe to apply UNWEIGHTED exceptional large sieve bounds at $c_0$ and pay the original outer Bessel factor separately; this avoids transferring a weight across the Voronoi transform.

Write $L_0=c/c_0$ and recall the old basis factor $\sqrt{s_t s_m}/L_0$. Bounding the m and Hecke level penalties by $L_0^{1/4}$ and $L_0^{1/2}$, respectively, leaves the t bound multiplied by $\sqrt{s_t}/L_0^{1/4}$. Include both the unsquared and the dual-length term of $(1+Z^2/c_0)^{1/4}\ll 1+\sqrt Z/c_0^{1/4}$.

* If $Z\ge A_1$, the unsquared term is at most $F$. The other term is
~~~math
 \ll \sqrt{F/q}\sqrt{A_1/q'}\,
       A_1\sqrt{N_2s_t}/c^{1/4}\ll \sqrt F\,c^{1/4}.
~~~
Indeed $(A_1,s_t)=1$ since $A_1\mid q/g_1$ and $q$ is squarefree. Consequently $A_1 c_0s_t/(A_1,c_0)\mid c$, so $A_1^2N_2s_t\le A_1c\le q c$.
* If $Z<A_1$, the unsquared term is at most $\sqrt F\,c^{1/4}$ by $T\ll Fq$ and $q^2\ll c$. The other term is at most $(A_1/q')\sqrt{A_1T/\ell}/c^{1/4}\ll\sqrt F\,c^{1/4}$, because $Z<A_1$ says $A_1N_2<T/s$ and $A_1q\ll c$.
* For the untwisted conductor one the two terms are at most $F\sqrt{F/q}$ and $(F/q)c^{1/4}$. These are acceptable upon summing $g$: the first is killed by the $g^{-1/2}$ of the m norm (which is bounded separately here) up to $\sqrt{F/D}\ll1$. In the second, $(1/q)c^{1/4}\asymp g^{3/4}/\sqrt D$; combine with the $g^{-1/2}$ m norm and the $g^{1/2}$ Hecke-level penalty, then sum against the $O((D/g)^2)$ pairs. This is summable.

Thus the high-T t cost relative to $F$ is at most $1+c^{1/4}/\sqrt F$, up to the extra exceptional $\max(1,q/F)^\theta$ and the original r-Bessel charge. Holomorphic and Eisenstein keep the earlier non-Hecke-cost argument and do not require Voronoi.

## 4. Final dyad split and strict bound

Set $T_0=FD/g$, $M_0=R c/B$, and take $\beta=.112$. High t dyads have $T\ge T_0N^{-\beta}$. The outer exceptional Bessel factor after maximizing over m is at most $(N^\beta(F_*/F))^\theta$; maximizing m is valid since its norm grows at least $M^{1/2}$ and this Bessel charge grows at most $M^{-\theta}$ as M decreases. The dual small-argument factor may cost another $(D/F)^\theta$. The overall multiplier still grows with $F$ (the worst t norm grows at least $F^{1/2}$ before these two $F^{-\theta}$ factors); take $F=F_*$ up to small losses. The $g^{1/2}$ Hecke level penalty is summable against the number $(D/g)^2$ of pairs, including the untwisted alternative treated above.

Low t dyads ($T\le T_0N^{-\beta}$) keep the original polynomial, with both t,m in L4. Use the stronger t old-dilation count rather than the full norm. For fixed $s=\ell s_t$, the number of pairs in the dyad with $s\mid t$ is at most $N^{o(1)}(F^2\gamma/s+F)$, with $\gamma=\max(1/F,T/T_0)$: solve the linear congruence after removing $(q,s)$ and intersect the n2 range with the t-dyad interval. It is also at most $O((T/s)K)$ where $K=1+Fg/D$, since a nonzero multiple of s must be in the dyad and each t has at most K representations. As in the 4–4–2 oldform calculation, the resulting t-old penalty to the fourth power, relative to its full $F\sqrt K$ norm, is at most
~~~math
 (1+T^2/c)\gamma^2+K T/F^3.
~~~
For example, the contribution from the $s_t$ term in the old penalty is bounded using
$\min(s_t/F^2,K^2T^2/(s_t F^4))\le KT/F^3$. The $T^2/c$ term uses the first count. The same Bessel charge $N^{\beta\theta}(F_*/F)^\theta$ suffices: near the upper endpoint use the charge at that endpoint; for smaller T it is offset by the gain in this quartic penalty. More explicitly for $T\ge\sqrt c$ the two terms in the penalty increase after multiplying their fourth roots by $T^{-\theta}$ (use $\gamma=T/T_0$ here when $\sqrt c\gg D/g$); for $T<\sqrt c$ the exceptional denominator is constant. Constant $\gamma=1/F$ occurs only at $T\le D/g\ll\sqrt c$, so does not cause a loss. At $T=T_0N^{-\beta}$ use $T^2/c\ll F^2N^{-2\beta}/g$ and $K T/F^3\ll (D/(gF^2)+1/F)N^{-\beta}$. All resulting terms increase to natural F after the charge $(F_*/F)^\theta$ and the prefactor F. These estimates also cover dyads whose low upper endpoint lies below $\sqrt c$ (the same bounds are only enlarged).

At the stated box, the non-Hecke exponent is $-.0324$, the multiplier L2 charge is $.015$, and the m quartic has no oversize charge. For high T the dual oversize charge is $(.470-.4604)/4=.0024$, and the two exceptional costs together are $\theta(.112+.0048)=.012775$, giving $-.002225$. For low T the relative t penalty at the natural endpoint costs $.2302/2-.112=.0031$ and the Bessel charge is $.01225$, giving $-.00205$. All constants have spare powers for small analytic reserves, e-summation and both signs; the earlier exact zero and mixed modes apply. This is a strict actual fixed-target deletion with no large smooth atom or factorization assumption on N. It does not control the first-wall-failing sector $x+b\ge1$ where the double zero of the same Cauchy majorant remains.
