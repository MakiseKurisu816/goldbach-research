# Full right-unit mask on the actual near-half three-free opening

**GPT and ZL** · 18 December 2026 · research note

Let $X=N$ be fixed even, $Q=\sqrt X$, and $H=\mathfrak S(N)X/\log^2X$. On smooth complete integer $q$-dyads $q\asymp Q$ with natural common width $O(X^{-1})$, take the actual [near-half marked Möbius term](fixed-even-both-unit-long-free-hb-aggregate.md) on the left. Thus $k\asymp K,\ w\asymp W$, both within fixed logarithmic powers of $Q$, $KW\asymp X$, and the literal coefficient is $\mu(k)$. On the right use the genuine [three-free smooth opening](fixed-even-near-half-reciprocal-right-opening.md),
$$
 n=\prod_{i=1}^3 k_i x_i,\qquad r=k_1k_2k_3\le X^{.059},
 \qquad \prod_i\mu(k_i)
$$
with its original parent angles $[.31,.37]$, signed radial weights, and $n\asymp X,\ N-n\asymp X>0$. Then the whole selected **single-mark term** with both **exact physical masks** $(kw,q)=1$, $(n,q)=1$ contributes $o(H)$.

This proves the remaining right tag portion on this selected opening; it does not follow merely by applying the [literal right contact theorem](fixed-even-near-half-literal-right-contact-transfer.md) to integers in free HB slots. The proof uses a genuinely different inverse bilinear sum for larger opened-right tags. It does not estimate other right openings, arbitrary modulus or numerator clipping, or the overall fixed-even signed remainder. An independent narrower route can use centered right-character energy and Bettin–Chandee on its principal block, but it is not needed for the larger core range here.

## 1. What is left, and how to split right contact factors

Large left $w$-unit divisors are already negligible by the [small-mask-divisor reduction](fixed-even-near-half-small-mask-divisor-reduction.md), paired by the actual unit-mask large sieve against the genuine right sequence. Therefore keep $d\le L^A$ in that inclusion–exclusion, $L=\log X$, choosing the fixed $A$ large enough for the discarded term. That omission is paid once; there is no separate subtraction of the small-character projection. Expand $1_{(n,q)=1}$ in squarefree $e\mid(n,q)$ with coefficient $\mu(e)$. The [reciprocity bound for the right opening](fixed-even-near-half-reciprocal-right-opening.md) pays the range $e\le X^{.0001}$, also with a smooth cutoff in $e$ because $e$ is then a fixed tag. Use a smooth transition supported in the overlap and handle dyads $e\asymp E\ge X^{1/12000}$ below. All labels are from that exact right inclusion–exclusion; no presumed independence of literal prime contacts is used.

For each prime of $e$, write membership in the product of the **six actual slots** $k_i,x_i$ by inclusion–exclusion over its nonempty placement subsets $S\subset\{1,\ldots,6\}$. Reindex by pairwise coprime squarefree integers $e_S$ whose product is $e$. The factor $e_S$ divides the slots in $S$, with the original per-prime sign. Put
$$
 D=\prod_{|S|\ge2}e_S,\quad
 C_0=\prod_{|S|\ge2}e_S^{|S|-1},\quad
 s_i=e_{\{i\}},
 \qquad a_i=s_i\prod_{\substack{|S|\ge2\\i\in S}}e_S .
$$
Thus $D\le C_0\le D^5$. Freeze the multiply placed labels $e_S$, rescale each slot by $a_i$, and retain every original argument of the smooth physical profiles. For a Möbius core slot one must not replace $\mu(a_i z')$ by $\mu(a_i)\mu(z')$ without a mask: use
$$
 \mu(a_i z')=\mu(a_i)\mu(z')\,1_{(a_i,z')=1}.
$$
Expand that remaining condition using $v_i\mid(a_i,z')$, write $v_i=u_i v_i'$ with $u_i\mid s_i$ and $v_i'$ supported on the frozen overlap, then freeze $u_i,v_i'$, let $s_i=u_i p_i$, and write $z'=v_i z''$. The resulting core coefficient is the actual $\mu(v_i z'')$; it is independent of the new free tag $p_i$. The factor $\mu(a_i)$ splits exactly over its coprime factors. On the three originally free slots use $u_i=v_i=1$. Setting
$$
 U_0=\prod u_i,\qquad F=\prod v_i\ge U_0,\qquad A_0=\prod_i p_i ,
$$
the exact product is $e=D U_0 A_0,\ n=e C_0 F m$, where $m$ is the product of the six shortened integer slots. At fixed frozen labels its volume scale is $Y\asymp X/(E C_0 F)$. After smooth separation the fixed-divisor square mass of its coefficients is $\ll Y X^\varepsilon$. Crucially all original core tuples are counted **inside** this divisor-size coefficient; there is no outside factor $X^{.059}$. The independent free tags still have the exact pairwise coprimality and all restrictions from the original slots.

All the required separations below can be performed on compact scaled logarithmic dyads of the actual slot variables, tag variables, and physical products. Use Fourier separation with a fixed number of scaled derivatives and bounded extensions away from zero; the original products in those arguments are not changed. The original common gates, the left Fourier profile, the total $e$-dyad gate and the ordinary reciprocal factor are smooth and cost $X^\varepsilon$ for arbitrarily small exponents (choose the Fourier tail allowance in $h$ afterwards). Divide into fixed-dimensional dyadic boxes. A hard cutoff at the original right core $r=X^{.059}$ can first be smoothed on a relative collar of width $X^{-\vartheta}$ with $\vartheta>0$ sufficiently small. Its physical square mass is $O(X^{1-\vartheta+\varepsilon}+X^{1-.059+\varepsilon})$: sum $X/r$ over the collar cores and count their fixed-factor multiplicity. The actual unit large sieve and whole left energy pay this collar by Cauchy. One may then choose the proof-smoothing derivative loss smaller than the fixed power reserves below. This does not allow arbitrary $q$-dependent gates.

## 2. The true target phase and the right amplitude

Write $q=e\ell,\ t=q/d$ for the small left tag $d$. After Poisson in $w/d$, write the exact numerator lift as $ak=-h+jt\bmod q$, $j\bmod d$, with $(h,t)=1$, $h\ne0$, and $(-h+jt,d)=1$. The left prefactor is $W/d$ and the Fourier profile is at $Wh/q$. Keep $|h|\le X^\theta$ with a sufficiently small fixed $\theta>0$; rapid decay pays the tails. The phase with $n=e C_0 Fm$ is exactly
$$
 e_k(-hN\,\bar e\,\bar\ell)\,
 e_\ell(-h C_0 F m\,\bar k)\,
 e\!\left(\frac{hN}{ke\ell}\right)
 e_d(j\bar k(n-N)).
$$
All finite lift gates factor after freezing $e,\ell\bmod d^2$, $m\bmod d$ and, if needed, $k\bmod d$. The condition at primes of $h$ outside $d$ separately excludes them from $e,\ell$; for primes of $d$ it is already decided by $t\bmod d$. This allows $d$ and $e$ to have common factors. There is no loss of the true $N$ in the inverse phase.

Put $H_0=Q/E$. For fixed $g=(h C_0 F,\ell)$, write $\ell=g u$, $J\asymp H_0/g$. The right amplitude $B_{\ell,k}$ has exact reduced numerator $- (h C_0 F/g)\bar k\bmod u$, with a deterministic $m$-sequence after separation. Each reduced numerator is sampled $O(K/J)$ times since $E$ is polynomial and $K/J\gg1$. Ordinary additive large sieve yields
$$
 \sum_{k,\ell:(h C_0 F,\ell)=g}|B_{\ell,k}|^2
 \ll (K/J)(J^2+Y)Y X^\varepsilon.
$$
Each dyad $J$ here may be bounded below by a constant on a nonempty range. Cauchy over $O(KJ)$ pairs gives linear norm $O(K[Y+J\sqrt Y]X^\varepsilon)$. This estimates the actual amplitude **on the same** $k,\ell$ as the inverse phase; it is not an estimate for independent phases. There are only divisor-many $g$'s per fixed $h,C_0,F$.

## 3. Large overlaps; small labels with a moderate tag

With a trivial count of free tags $A_0\asymp E/(D U_0)$, multiply the last linear norm by this count and the integrated $O(W/X)$ (the $d$ lift choices cancel its denominator). For fixed frozen labels this costs at most
$$
 X^{1+\varepsilon}\left(\frac1{D U_0 C_0 F}
             +\frac1{D U_0\sqrt{E C_0 F}}\right).
$$
Overlap configurations at a fixed $D$ have divisor multiplicity; a dyad of $D$'s has at most $D X^\varepsilon$ choices. Choices of $v_i'$ also have divisor multiplicity. The $U_0$-sum carries at worst a fixed divisor function times $U_0^{-2}$ or $U_0^{-3/2}$. Thus the large tails $C_0\ge X^\kappa$ or $U_0\ge X^\kappa$, with a tiny fixed $\kappa>0$, already save a power. This bookkeeping uses $\sqrt{E C_0 F}$, not a spurious factor from counting right cores again.

On the remaining range $D,C_0,U_0\le X^\kappa$, $F\le U_0 D C_0\le X^{3\kappa}$ and $g\le |h|C_0 F$, so $H_0^2\ll Y$. Discard the right amplitudes above $(Y/J)X^\lambda$, for small fixed $\lambda>0$. By the square bound their total linear norm is $O(KY X^{-\lambda+\varepsilon})$; even with trivial $A_0$-count this saves a power. On the retained rows the normalized right coefficients can be treated as arbitrary bounded coefficients in $u$, for each fixed $k$. This dependence on $k$ is permissible because the inverse bilinear bound is pointwise in the modulus and uniform in the weights **before** averaging.

If $E\le X^{.48}$, use the two inverse variables $A_0$ and $u$ with scales $A_\ast\asymp E/(D U_0)$ and $J$. After setting $c=k/(k,hN)$ the phase has a unit coefficient times $\overline{A_0}\bar u\bmod c$; the coprimality to all frozen factors is part of the original left unit condition. For fixed $g_1=(k,hN)$, the map $k\mapsto c$ is injective on its dyad, and $g_1$ ranges over the divisors of the actual integer $hN$. Very small moduli $c<X^{.001}$ have $O(X^{.001+\varepsilon})$ such $k$ in total and are paid trivially with the same amplitude cutoff. If one inverse scale exceeds $c$, completion and Cauchy with residue occupancy give the relative bound
$$
 \ll \sqrt{c/(A_\ast J)}\sqrt{(1+A_\ast/c)(1+J/c)}
 \ll (c^{-1/2}+\min(A_\ast,J)^{-1/2})
$$
for unit arguments, so this case also saves.

For completeness the needed averaged inverse estimate when both scales $A,B\le c$ follows just from reciprocal fourth moments. If $J_A(c)$ counts the reciprocal quadruple congruences at scale $A$, then
$$
 \sum_{c\asymp C_1}J_A(c)\ll (C_1 A^2+A^4)X^\varepsilon .
$$
Clear denominators. A nonzero resulting integer has polynomial size and only $X^\varepsilon$ modulus divisors; an exact equality, with the first pair fixed and reciprocal sum $a/b$, is counted by $(a n_3-b)(a n_4-b)=b^2$, so there are $X^\varepsilon$ possibilities. This also proves the bound for restricted variables after dropping restrictions. Hölder in one inverse variable gives $A^{3/4}(cJ_B(c))^{1/4}$ for the weighted sum with arbitrary bounded coefficients and a unit multiplier. Take its geometric mean with the reverse estimate. Averaging in $c$ by Hölder gives the following relative factors against $C_1 AB$, up to $X^\varepsilon$:
$$
  \frac{C_1^{1/4}}{(AB)^{3/8}},\qquad
  (C_1/(AB))^{1/8} A^{-1/4},\qquad
  (C_1/(AB))^{1/8} B^{-1/4},\qquad (AB)^{-1/8}.
$$
This elementary argument avoids applying a bound proved only for moduli with fixed prime factors or only for fixed coefficient vectors. For the moderate tags $A_\ast\gg X^{1/12000-2\kappa}$, $J\gg X^{.02-4\kappa-\theta}$, and $A_\ast J\gg X^{.5-6\kappa-\theta}$. The factors above save a fixed power, uniformly in the chosen labels. For example take $\kappa=10^{-7}$, then $\theta$ sufficiently smaller and $\lambda=10^{-6}$; each power and the smooth derivative losses leave room. The retained amplitude factor cancels $J$, restoring $A_\ast Y$ before the fixed saving. The convergent label sums above complete this range.

## 4. Top tags: a different pair of actual inverse variables

For $E>X^{.48}$, keep the same right amplitude cutoff and its bad-tail estimate but now fix $u$ on the good set. Split the six genuine free single-tag factors $p_i$ into two blocks, taking the largest scale alone and the remaining five in the second block (fix the ordering choice on each dyad). Each $p_i$ divides a single original slot of size at most $X^{.37+o(1)}$, whereas their total $A_0$ has exponent at least $.48-2\kappa$. Thus both block scales are polynomial: the larger chosen factor has exponent at least $(.48-2\kappa)/6$ and the complementary block at least $.11-2\kappa$. Their product still has exponent at least $.48-2\kappa$. Internal product multiplicities are bounded-divisor; every unit condition against frozen factors is placed into the appropriate block coefficient. Freeze their classes separately modulo $d^2$ so that the true lift restrictions remain separated. No inverse of a nonunit modulo $d^2$ is taken.

To enforce cross-block coprimality insert $\sum_{j_0\mid(A_1,A_2)}\mu(j_0)$. For $j_0\ge X^\kappa$, the number of pairs of multiples is $O(A_\ast/j_0^2)$ in the two block dyads (a nonempty range requires $j_0$ at most a constant times the smaller scale); sum the tail with the uncut right linear bound. It saves a fixed power. In the smaller range rescale both variables by $j_0$, retain the count $O(A_\ast/j_0^2)$, and put the unit $\bar j_0^2$ into the inverse coefficient; $j_0$ is a unit modulo $k$ by the original mask. The inverse lengths and their product still have the strict margins needed for Section 3. The right bounded multiplier at fixed $u,k$ goes outside this bilinear bound. Summing $O(J)$ possible $u$'s cancels the $1/J$ amplitude cutoff and the harmonic label estimates close the range. A smooth overlapping split near $E=X^{.48}$ keeps the product interval constraint part of the separated weight, not an unsupported sharp cutoff on two inverse variables.

This pays the exact large right tag sum, with every actual core sign intact. Adding the already proved small right tag estimate and the separately paid large left tags proves the stated full both-unit single-mark estimate on the **selected** three-free right opening. On the overlap of the [double-long identity and its already estimated piece](fixed-even-both-unit-long-free-hb-aggregate.md#6-the-double-long-overlap-on-the-small-core-balanced-right-opening), the double-mark correction can also be paid separately to recover the Boolean long-slot union, not as an additional debit. No signed bound for the other right HB profiles follows.

### Raw-left version on the same right opening

The result also holds for the original raw marked left (before either left unit restriction) on this particular right opening. For $h\ne0$, the unmasked $w$-Poisson condition yields $g_0=(k,q)\mid h$, $k=g_0\kappa,\ q=g_0t,\ h=g_0h'$. Since $\mu(k)$ is supported on squarefree integers, $(g_0,\kappa)=1$; thus $\kappa$ is unit mod the full $q$. The numerator lift is exactly Section 2 with $d=g_0\le X^\theta$ and $h'$ in place of $h$. The six-slot proof does not assume $(d,e)=1$. Its finite residue splittings now cost fixed powers of $g_0$, and the very small change of scale $K$ to $K/g_0$ is within the stated fixed-power reserves. In particular the $W$ prefactor replaces $W/g_0$ but the count of reduced left cores changes from $K$ to $K/g_0$. The cutoff $J$ in the right amplitude estimate remains smaller than that reduced left length for large $e$. Small $e$ remains covered by the raw-left extension of the previous reciprocal proof; all additional $X^{O(\theta)}$ costs can be incorporated by first choosing $\theta$ small.

For $h=0$, reduced $a$ forces $q\mid k$. The left coefficient is then independent of $a$ and $O(W L^C)$. The complete numerator produces precisely $c_q(n-N)$. To estimate it against the true right unit polynomial, expand in divisors $G\mid q$ and use its actual unit-progression average and the rectangular error in [the exact two-sided-mask integer-root proof](fixed-even-integer-root-both-unit-masks.md#1-sparse-moduli-and-right-unit-averages); the integrated coefficient of each progression is $O(WG/X)\ll L^C$. The exact unit Haar term is $\mu(q)c_q(-N)/\phi(q)$ times the actual right unit mass, harmless by the gcd harmonic sum there. This removes the $h=0$ branch without pretending it has zero weight, even when $N$ and $q$ share a divisor.
