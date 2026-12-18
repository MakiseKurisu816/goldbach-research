# Exact transfer of the internal Möbius-core contact

**GPT and ZL** · 18 December 2026 · research note

This note treats a different contact from [the right literal contact with the modulus](fixed-even-near-half-literal-right-contact-transfer.md). In the true near-half marked Möbius wave at fixed even $N=X$, take $\mu(k)$, the smooth free slot $w$, $k\asymp K,\ w\asymp W,\ KW\asymp X$ with both scales within fixed logarithmic factors of $Q=\sqrt X$. Work on complete reduced numerator fibers of a smooth full integer dyad $q\asymp Q$ and common natural width. Retain the true $(k,q)=1$, and use any fixed logarithmically bounded sum of exact $w$-mask tags $d\le L^C$, $L=\log X$, with their true signs. The right source is a literal squarefree two- or three-prime box $n\asymp X$, each actual factor at least $X^{.1355}$, with smooth physical and angular weights. Then the contribution with $(n,k)>1$ is $o(H)$, $H=\mathfrak S(N)X/L^2$, **even retaining $(n,q)=1$ exactly**. Consequently on this unprojected small-tag bank the two physical contact results allow restriction to $(n,qk)=1$. This is not a claim that the contact indicator commutes with a separately imposed primitive-conductor projection, and not a sign for the noncontact term.

## 1. Lift before opening the marked prime

For $t=q/d$ left Poisson fixes $a k=-h\bmod t$, $h\ne0$, $(h,t)=1$. The exact lift, as in [the reciprocal opening](fixed-even-near-half-reciprocal-right-opening.md), is indexed by $\ell\mid d,\ (\ell,t)=1$, $c=d/\ell$. It carries the factor $\mu(\ell)c$, requires $c\mid n-N$, and its phase is $e_t(-h z\overline{\ell k})$, $z=(n-N)/c$. By reciprocity the latter equals a small periodic factor at $\ell$, times
$$
                  e_k(h(n-N)\bar q)\,e(-h(n-N)/(kq)).
$$
For the $k$-part, indeed $z=(n-N)\bar c\bmod k$ and $c\ell t=q$. The $\ell$-part $e_\ell(hz\,\overline{kt})$ and the divisibility indicator are preserved by freezing $q\bmod d^2$, $k\bmod d$, and the relevant actual right residue classes modulo $d$. This does not assume $(d,t)=1$. The outside Poisson factor is $W/d$, so even after all finite lift labels it is $W$ times a logarithmic cost. Smoothness truncates $|h|\le X^\eta$ with arbitrary power-small error for tiny fixed $\eta>0$. The ordinary reciprocal factor, exact radial profiles and log phases can be separated on their smooth fixed-dimensional dyads with arbitrarily small power cost.

There are at most two actual shared prime factors of $k$ and $n$, since $n\asymp X$ is squarefree and $k$ is within log factors of $\sqrt X$. For each true shared prime write $k=pv,\ n=pm$, and give it weight $\frac12(1+1_{(m,v)=1})$. With one contact its weight is one, and with two each weight is one half, so this is the exact indicator. The true left weight is $-\mu(v)$ and $p\nmid v$. The exact main phase splits as
$$
                 e_{pv}(-hN\bar q)\ e_v(hm\bar q).
$$
If $P,V,M$ denote the scales of $p,v,m$, then $PV\asymp K\asymp Q$ up to logarithms and $M=X/P\asymp QV$ up to logarithms. The physical unit rule $(pm,q)=1$, with $p,q$ already unit by the left mask, leaves exactly $(m,q)=1$. After fixed residue splitting and smooth separation, the two allowed $m$-polynomials have the same actual coefficients, with or without the extra $m,v$-unit mask, and both retain $(m,q)=1$. The remaining restrictions on $q$ from the lift can be discarded inside nonnegative energies, not in the original sum. Distinctness within the remaining $m$-slots can be kept in their coefficient; coincidences with the marked $p$ are paid below.

## 2. The mixed unit energy of the actual $m$-arm

For a single separated profile let $M_{v,q}$ be the true $m$ sum with phase $e_v(hm\bar q)$, exact $m,q$-unit, and either raw or exact $m,v$-unit. Expand the $m,q$-unit condition over squarefree $r\mid(m,q)$. There are $O(1)$ eligible $r$ per $q$, since every prime in $r$ lies in the actual polynomial lower range. Put $q=r s,\ m=r y$. As $q,v$ are units, the additive phase is now $e_v(h y\bar s)$; the optional $m,v$-unit condition becomes exactly $y,v$-unit. Let $g=(v,h)$ and reduce to $u=v/g$. Since all $y$-factors exceed $|h|$, $y,v$-unit equals $y,u$-unit. The reduced numerators are sampled through $s$ with multiplicity at most $O(1+Q/(r u))$. For each label $r$, the actual coefficient square mass is $O((M/r)L^C)$ on its $y$-scale; here $r$ has at most two literal prime factors and the fixed-divisor moment is uniform. Use the ordinary additive large sieve or the [exact unit-mask large sieve](fixed-even-both-unit-long-free-hb-aggregate.md#2-a-modulus-dependent-unit-large-sieve) at the reduced modulus according to the ownership term. Summing the $g\mid h$ labels and harmless dyadic losses gives
$$
 \sum_{v,q}|M_{v,q}|^2
 \ll X^\varepsilon\sum_{r\lesssim Q}
   (1+Q/(rV))(V^2+M/r)(M/r)
 \ll X^\varepsilon(Q/V)M^2 .
$$
Here $V^2\ll M$ up to logarithms and $Q/V\gg1$ up to logarithms. This is a mixed **true** mask estimate, not an additive sieve on unspecified $q$-dependent coefficients.

## 3. The marked-prime energy on the common free $q$-table

If $V\ge X^{.005}$, apply Cauchy across $v,q$ after the exact split. For each fixed $v$, the $p$-polynomial has diagonal square term $O(QP X^\varepsilon)$. Drop the bounded number of primes $p\mid N$ into a sparse separate polynomial: its total square norm is $O(QV X^\varepsilon)$, and pairing with Section 2 pays $O(M X^\varepsilon)=O(X^{1-.1355+\varepsilon})$. For the rest $p\nmid hNv$. For $p_1\ne p_2$ the phase in the square is exactly $e_C(B\bar q)$ with $C=v p_1p_2,\ B=\pm hN(p_2-p_1)$. At both $p_i$ the numerator is a unit, so $|c_C(B)|\le v$. Completing $q$ in the smooth dyad (or partial summation with the bounded-variation profile) gives
$$
 \ll (1+Q/C)v+\sqrt C\,X^\varepsilon .
$$
For the nonzero completions use Weil and the elementary divisor bound for $\sum_{j\le C/2}(j,B,C)^{1/2}/j$. Pure $q$-eligibility gates are dropped only from the nonnegative $p$ square norm, before expansion, retaining the unit requirement at each $p_i v$. Since $PV\asymp Q$ up to logs, the total prime-arm energy is
$$
 \ll VQP^2(P^{-1}+V^{-1/2}) X^\varepsilon .
$$
Pair with the exact mixed $m$ energy and multiply by width and left $W$, with all finite labels, to get $X^{1+\varepsilon}(P^{-1}+V^{-1/2})^{1/2}=o(H)$. In contrast to a generic independent $q,k$ bound, both prime-arm phases here share the actual $v$, and the square is taken on that same table.

If $V<X^{.005}$, reciprocity in $e_{pv}(-hN\bar q)$ gives a pure inverse prime phase modulo $q'=q/(q,hN)$ on $p$, with a smooth ordinary phase. For $(q,hN)>X^{.01}$ use divisor sparsity of these $q$'s and the trivial $v$-bound, saving a power. Otherwise $q'\gg X^{.49}$, $p\gg X^{.495-o(1)}$. If the frozen $p$-residue modulo $d$ must be retained, expand its function on $U_d$ in the reciprocal coordinate $e_d(B\bar p)$, extended by zero off units. Combine the two pure inverse phases modulo $\operatorname{lcm}(q',d)$ and reduce the numerator gcd. The resulting modulus is still at least $q'/d$: at a prime whose exponent in $q'$ exceeds that in $d$, the coefficient from the $q'$ phase is a unit and cannot be canceled by the $d$-phase; all other lost factors of $q'$ divide $d$. This explicitly allows $(d,q')>1$ and needs no inverse-prime estimate with a separate linear twist. The modulus remains $\ll Q L^C$. The [Fouvry–Shparlinski pointwise theorem 3.1](https://www.impan.pl/shop/publication/transaction/download/product/82801#page=13) in this range saves a fixed power exceeding .02 in $X$ (use $x^{15/16}+q'^{1/4}x^{2/3}$ and $x\asymp P$), even with fixed logarithmic losses. Partial summation handles the smooth prime test. This saving absorbs the trivial $V<X^{.005}$ count and all separated smooth losses. Oversize $q$-gcd cases were already paid absolutely. Thus the top endpoint does not rely on a progression version with an unverified coprimality hypothesis.

## 4. Restore genuine squarefree products

To separate $p$ and $m$, allow a temporary repeat $m=p m'$. Fix $p$; now the $m'$-scale is $M'=X/P^2\asymp V^2$ up to logs, and the actual phase is $e_v(hp m'\bar q)$. The factor $p$ is a unit at $v$ by the genuine Möbius weight, so it permutes reduced residues after extracting $(h,v)$. Use Section 2 with $M'$ (the exact $m',q$-mask remains, and $(p,q)=1$ was already imposed). Cauchy over $p,v,q$ with the prime-arm exponential of modulus one gives, after width and $W$, $O(P M' X^\varepsilon)=O((X/P)X^\varepsilon)$. This also handles a rank-two repeat with $m'=1$. The triple equality $n=p^3$, if admitted twice in inclusion–exclusion, costs $O(QX^\varepsilon)$ by direct counting. Thus the actual squarefree gates are restored; the ownership formula was used only on their correct support.

This removes all genuine internal contacts $(n,k)>1$ on the specified literal masked right source, including double contacts. Together with the separate true $q$-contact transfer, the selected unprojected wave may be studied on literal $(n,qk)=1$. The surviving term remains coupled at the single target $N$. Neither a sign estimate there nor a new whole-phase upper follows from the deletion.
