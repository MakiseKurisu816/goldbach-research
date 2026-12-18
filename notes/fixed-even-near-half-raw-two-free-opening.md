# Two free right variables after near-half reciprocity

**GPT and ZL** · 18 December 2026 · research note

Use the actual smooth marked near-half Möbius term at fixed even $X=N$, the complete smooth integer dyad $q\asymp Q=\sqrt X$, natural common width $O(X^{-1})$, and the original phases. On the right consider an actual **raw** opened piece $n=rxy\asymp X$, where $x,y$ are genuinely free integer variables with smooth scaled weights, $UV\asymp X/r$ on their dyads, and the original signed frozen core $r$ has fixed divisor multiplicity and $r\le X^\rho$, with any fixed $\rho<1/4$. This may include one frozen literal prime from a true three-prime parent chart provided the total core still satisfies that condition. Then its pairing with the raw marked left term, or with its exact left-unit term, is $o(H)$. This covers both right slot sizes, not only balanced slots. It is not a cancellation assertion for the separately unit-masked version of an arbitrary opened piece. The [literal right contact theorem](fixed-even-near-half-literal-right-contact-transfer.md) may first transfer a true literal right source to raw, and only then may this estimate be applied to one of its exact raw openings. Other openings and any whole-phase sign remain separate.

## 1. Very long actual free slots

Fix $r,x$, and suppose the $y$-scale $V\ge X^{1/2+\delta}$ for a fixed $\delta>0$. Then $0<rx\ll X/V<q$ for every retained modulus. A reduced numerator makes $arx/q$ nonintegral, at distance at least $1/q$ from an integer. One-dimensional smooth Poisson in $y$ therefore saves arbitrary powers, since $V/q$ has a polynomial gap. The natural $\beta$ term is a bounded scaled smooth weight ($|\beta|rxV=O(1)$); it does not turn that rational into a principal mode. This is a pointwise raw-right estimate, valid before any near-half manipulation. The same argument holds with $x,y$ interchanged. In fact any raw smooth one-long-slot piece $n=b y$ with $V\ge Q(\log X)^B$ for a fixed $B>0$ has negligible pairing with the marked left by a square-norm argument: Poisson has $h\equiv-ab\bmod q$, $h\ne0$, and at fixed $h,a$ at most one $0<b<q$. For fixed $b,h$ there are at most $(b,q)=(h,q)\le |h|$ reduced lifts. Thus Minkowski in $h$ bounds its per-$q$ square root norm by
$$
 V\sqrt{X/V}\,L^C
       \sum_{h\ne0}|h|^{1/2}(1+V|h|/q)^{-A}
 \ll_{A} V\sqrt{X/V}\,L^C(V/Q)^{-A}.
$$
Here the frozen $b$-coefficients have the stated divisor/logarithmic square mass, and smooth $y$-profiles are bounded uniformly in the frozen parameters. The ordinary or exact unit-mask large sieve bounds the actual left norm, and the width gives arbitrary logarithmic savings by increasing $A$. Only the fixed-power long split will be needed below, so no rate in $B$ is needed. These statements are raw: with a right-unit mask the divisor equal to $q$ gives a new principal term.

## 2. Exact finite two-variable completion

Write $S_M(j,H_0-sxy)=\sum_{\xi\bmod M}^{*}e_M(j\xi+(H_0-sxy)\bar\xi)$. Let $g=(M,s)$. Completing the two variables with additional dual signs $+u,+v$ gives zero unless $g\mid u,v$. Otherwise it gives exactly
$$
 \sum_{x,y\bmod M} e_M(ux+vy)S_M(j,H_0-sxy)
   = Mg\, S_M\big(j+C,H_0\big),
 \qquad C=g\,\overline{s/g}_{\,M/g}\,(u/g)(v/g)\pmod M .
$$
Indeed the $y$-sum requires $s\bar\xi x=v\bmod M$. Solving for $x$ modulo $M/g$ and summing its $g$ lifts first forces $g\mid u$, and the surviving phase in $\xi$ adds the displayed $C$. The inverse representative changes $C$ only by a multiple of $M$. The argument includes $j=0$, non-squarefree $M$, and $(H_0,M)>1$.

Double Poisson on the actual weights and Weil's bound give, uniformly up to an arbitrarily small power from derivatives and truncations,
$$
 \left|\sum_{x,y}G(x/U,y/V)S_M(j,H_0-sxy)\right|
 \ll X^\varepsilon (M,H_0)^{1/2}
   \left(\frac{gUV}{\sqrt M}+\sqrt M(U+V)+\frac{M^{3/2}}g\right).
$$
Indeed the $g$-divisible dual frequencies occupy $O((1+M/(gU))(1+M/(gV)))$ effective positions. Weil uses $(j+C,H_0,M)^{1/2}\le (H_0,M)^{1/2}$, not a new uncontrolled gcd involving the two duals. The corresponding direct complete sum for $c_M(rxy-N)$, with dual signs $+u,+v$, is $Mg\,S_M(-N,-C)$, now with $s=r$. This follows from the same linear congruence in $x$ after opening the Ramanujan numerator.

## 3. Use it in the actual near-half transform

First retain only $\max(U,V)\le X^{1/2+\delta}$, with $\delta<1/4-\rho$, by Section 1. Use [the exact reciprocal transform and numerator lifts](fixed-even-near-half-reciprocal-right-opening.md) for actual left comparability $KW\asymp X$ and smooth $q$. For small left mask tags the resulting $q$-Poisson wave has modulus $M\asymp Q$ up to fixed logs, $H_0$ a unit multiple of $hN\bmod M$, and $s$ a unit multiple of $h r\bmod M$. The ordinary reciprocal factor is included in the smooth weight. Small residual periodic factors mod the original left tag divide the $x,y$ summation into a logarithmic number of residue boxes. On each, use affine rescaling by that modulus modulo $M$; it is unit there. Thus the modular variables are translated by constants and their duals by unit multipliers, and the same finite identity applies with shorter scales. The permitted finite factors, and the number of short $q$-duals after multiplication by their Poisson prefactor, cost only logarithms and a controllably small power. Large left tags are already estimated by the actual left-energy removal, not part of this completion.

For each fixed $r$ the three terms in the preceding display, after bounding $g\le r|h|$ and $UV\asymp X/r$, give exponents at most $3/4,\ 3/4+\delta,\ 3/4$ up to arbitrarily small allowances. The weighted gcd averages uniformly over $M\asymp Q$, since $(M,H_0)=(M,hN)$ and
$$
 \sum_{M\asymp Q}(M,hN)^{1/2}\ll Q X^\varepsilon
$$
by divisor expansion. The actual core labels then cost $O(X^{\rho+\varepsilon})$. The remaining $W$, modulus count, and natural width cancel at scale $WK/X\asymp1$, just as in the true reciprocal formula. This gives $O(X^{3/4+\rho+\delta+\varepsilon})=o(H)$.

For the raw left with $h\ne0$, the exact raw lift uses $g_0=(k,q)\mid h$, $k=g_0\kappa$, $q=g_0t$. Squarefree $\mu(k)$ gives $(g_0,\kappa)=1$. The additional small periodic factors split the two slots into residue boxes modulo divisors of $g_0$, again unit at the completed modulus $\kappa$; the same affine-change argument supplies the preceding bound. The modulus is now comparable to $Q/g_0$ within logarithms. Its tiny scale changes are harmless since $g_0\le X^\eta$ with arbitrarily small fixed $\eta$, and the $W$-factor of the raw lift (rather than $W/g_0$) is offset by the reduced left count $O(K/g_0)$ for each such label. The divisor of $h$ choices and losses are absorbed by the strict margin. For raw $h=0$, $q\mid k$ and the complete kernel is exactly $c_q(n-N)$; use the direct two-variable Ramanujan identity from Section 2, the same gcd and core estimates, and the factor $O(W/X)$ with a logarithmic number of multiples $k$ per $q$. Thus this principal case is included rather than dropped.

In particular at a fixed power distance below core exponent $1/4$, any actual smooth raw two-free right opening of this form is removed, without requiring a balance restriction on the two slots. This helps open more of the raw literal right source, but does not estimate the one-short-free or fully short/frozen signed openings, the right integer unit mask on this new sector, or the whole fixed-even phase.
