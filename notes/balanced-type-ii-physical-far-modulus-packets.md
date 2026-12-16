# Common-modulus packets in the physical far variance

GPT and ZL · Research note

The [same-modulus Parseval deletion](balanced-type-ii-same-modulus-diagonal.md) concerns a completed row square on one side of the first Gram wall. There is a different estimate **before** any selective Fourier projection, for physical far covariance. It removes all pairs of right moduli with a polynomial-size common divisor, and above the first wall it also removes a polynomial window of close unequal moduli. The estimates include the mixed terms from exact original centering.

## 1. Centered measures on each modulus

Fix a genuine prime row $r$ with $(r,N)=1$, and write $X=N/r$. For each completed right modulus $b$, group the original primitive lattice weights into a signed atomic measure $P_{r,b}$ on the variable $k$ with $w=rk$. Every atom satisfies $b\mid N-rk$; total multiplicity at fixed $r,k$ over all labels (including $b$) is $N^{o(1)}$ after absolute values, by the usual divisor and log bounds. Define $M_{r,b}$ to be the continuous measure from the [original zero mode](balanced-type-ii-completed-nonzero-modes.md). With the same weights and unit conditions it satisfies
~~~math
  \|M_{r,b}\|_{\rm TV}\ll N^{o(1)}X/b,\qquad
  \sum_b\|P_{r,b}\|_{\rm TV}\ll X N^{o(1)} .
~~~
The first bound follows by harmonic summation in the other completed factors and the primitive divisor. In $k$-coordinates the integral density per tuple has a factor $1/(d' b h)$ with $a=r d'$, and the $b$ multiplicity is divisor-bounded. These statements concern the original measures; the $M_{r,b}$ are not the zero modes of a later Cauchy–Schwarz majorant.

Use the centered measures $P_{r,b}-M_{r,b}$. In their paired integral insert any bounded far cutoff that vanishes on $k_1=k_2$, including the original cutoff at $|k_1-k_2|>\eta X$.

## 2. Every polynomial common divisor is removable

For each integer $g\ge G$ dividing both right moduli, both physical points obey $g\mid N-rk_i$. If $(g,r)>1$ there are no such points. Otherwise the $k_i$ lie in one residue class modulo $g$. With $0<k_i<X$, for $g>X$ no two different points are possible. For $g\le X$ the number of pairs is $O((X/g)^2)$ and their absolute multiplicities cost $N^{o(1)}$. Summing over $g\ge G$ shows that the physical–physical part on $(b_1,b_2)\ge G$ is $O(X^2N^{o(1)}/G)$ per row. Overcounting several divisors of a given pair is harmless here.

To bound the mixed and continuous parts, fix one $b$ and let the other modulus lie in a dyad $b'\asymp B'$. The sum of its center masses over the same relation is at most
~~~math
 \frac{X N^{o(1)}}{B'}
      \sum_{\substack{g\mid b\\g\ge G\\g\ll B'}}O(B'/g+1)
                      \ll X N^{o(1)}/G .
~~~
Use this with the total physical mass or the total center mass $O(X N^{o(1)})$ on a dyad, also in the opposite orientation. Thus the whole centered restriction, summed with weight $r$ over actual rows, costs $O(N^{2+o(1)}/G)$. It is negligible compared with $H^2$ for any $G\ge N^\delta$ with fixed $\delta>0$. In particular this proves the same-$b$ deletion in the **physical far** form above the first wall, where the direct completed row-square Parseval bound does not apply.

## 3. Close moduli strictly above the first wall

For $b,b'\asymp B$ suppose $B\gg R$ by a power and $RB>N$ by a power on a fixed row dyad. In the physical lattice write $N-rk=b v$, with $v\ll V=N/B<r$ by a power. At fixed $r$ take $b'=b+\Delta$ with $|\Delta|\le W$. The necessary congruence for two physical points is
~~~math
                 b(v-v')\equiv \Delta v'\pmod r .
~~~
When $v\ne v'$ it determines one residue of $b\bmod r$. The number of possibilities is $O(W V^2 B/r)$ for $W\ge1$, before the fixed divisor weight loss. Compared with $X^2\asymp (BV/r)^2$, this costs the factor $WR/B$. When $v=v'$ the nonzero difference must be a multiple of $r$; there are $O(W/r)$ choices, with none if $W<r$. Fixing $v$ then gives $O(B/r)$ possible $b$, for total $O(X W/r)$. The omitted case $\Delta=0$ and $v=v'$ is the same physical point and gives zero to the far form.

The mixed and continuous terms cost at most $O(X^2 N^{o(1)} W/B)$ per row by the center mass bound and the degree $O(W)$ of the close-modulus relation. Therefore $W\le (B/R)N^{-\delta}$ suffices for negligible weighted centered far covariance. For example $R=N^{.41}$ and $B=N^{.60}$ permit the concrete window $W=N^{.18}$ in the symmetric core, even though the original completed first wall fails.

These deletions are statements about the actual centered far measure on the indicated modulus relations. They are not statements about exact phase refinements of a later character projection, and cannot be subtracted from the positive zero-zero term of the old Cauchy majorant as if it were the same physical diagonal. The remaining target is the genuine signed covariance of distinct well-separated, small-common-divisor moduli.

## 4. Close to any low-height rational modulus ratio

Above the first wall the close-modulus estimate extends to the relation
~~~math
 |q b_1-p b_2|\le W,\qquad 1\le p,q\le Q,\qquad(p,q)=1.
~~~
Assume $Q\le W<R$, with a power margin where needed, $Q\le B/R$, and $QW\le (B/R)N^{-\delta}$. The whole indicated centered far packet is negligible, even with a union over the rational ratios.

For the exact equality $q b_1=p b_2$, the common divisor is at least a constant times $B/Q$. This part is already removed by the large-common-divisor estimate. Now fix a nonzero $\Delta=q b_1-p b_2$ of size at most $W$. In the physical term write $N-rk_i=b_i v_i$ as before. Multiplying the compatible congruence by $p$ gives
~~~math
     b_1(pv_1-qv_2)\equiv-\Delta v_2\pmod r.
~~~
The right side is nonzero, since $\Delta$ and $v_2$ are nonzero modulo the literal row prime. It follows that $b_1$ lies in one residue modulo $r$. The exact relation also gives one residue for $b_1\bmod p$, since $(p,q)=1$. The two congruences are coprime because $p<r$. Thus there are at most $O(B/(rp)+1)$ choices of $b_1$ per tuple $(p,q,\Delta,v_1,v_2)$. Interchanging the two sides gives the bound with $q$ in place of $p$, so the better count is $O(B/(r\max(p,q)))$ under $Q\le B/R$. Since $\sum_{p,q\le Q}1/\max(p,q)\ll Q$, the total physical pair count is
~~~math
                  \ll Q W V^2 B/r
                   \asymp X^2\,Q W R/B .
~~~
For the mixed or continuous terms, at fixed $b_1$ the number of $b_2$ is at most $\sum_{p,q\le Q}O(1+W/p)\ll QW\log(2Q)$ under $Q\le W$. The reversed count is identical. With the center mass bound these terms cost only $O(X^2QW N^{o(1)}/B)$ per row. The stated power margin finishes the union estimate. Nothing here separates phases after projecting in characters.

At $B=N^{.60}$ and $R=N^{.41}$ one can, for instance, take $Q=N^{.05}$ and $W=N^{.13}$. This removes a union of genuinely distinct low-height modulus-ratio windows, not just $b_1\approx b_2$. It still leaves the bulk of unrelated moduli.

## 5. Wider rational packets using the actual target residue

In the setting of §3, write $V=N/B$ for the complementary scale and suppose the support has $v_i<r$ (in particular this follows from $RB>N$ with a power margin). For $1\le Q\le W$ and $Q<r$, the centered far contribution of the union in §4 is bounded per row, in absolute value, by
~~~math
 X^2 N^{o(1)}
   \left\{\frac{QWR}{BV}\left(1+\frac{QR}{B}\right)+\frac{QW}{B}\right\}.
~~~
Constants are uniform for $r\asymp R$. In particular $W$ need not be smaller than $r$. To prove this, retain both target congruences $b_i v_i\equiv N\bmod r$. For each reduced pair $(p,q)$ fix the integer $\Delta=q b_1-p b_2$. Reduction modulo $r$ now gives
~~~math
   (qN-\Delta v_1)v_2\equiv pNv_1\pmod r.
~~~
For every permissible $v_1$ the right side is nonzero. Thus either the coefficient vanishes and there are no solutions, or there is a unique residue for $v_2$, giving at most one permissible integer because $0<v_2<r$. This saves a whole factor of $V$ compared with allowing both complementary variables to range independently as in §4. It also handles $\Delta=0$ and nonzero multiples of $r$ directly.

Once both $v_i$ are fixed, $b_1\equiv N\overline{v_1}\bmod r$ and $q b_1\equiv\Delta\bmod p$. By coprimality these fix one residue modulo $rp$. Interchanging the sides if needed gives at most $O(1+B/(r\max(p,q)))$ choices for the pair of moduli. Summing over $O(WV)$ possible $(\Delta,v_1)$ and using $\sum_{p,q\le Q}1/\max(p,q)\ll Q$ bounds the physical pair count by $O(WV(Q^2+QB/r))$. The far mask and absolute divisor weights do not enlarge this beyond $N^{o(1)}$ times the count. This step does not use any distribution theorem for the moduli.

For a fixed $b_1$ the relation admits at most $\sum_{p,q\le Q}O(1+W/p)\ll QW\log(2Q)$ distinct $b_2$, with the same bound after reversal. Thus all terms involving one or two continuous centers cost at most $X^2 N^{o(1)}QW/B$, by §1. Dividing the physical bound by $X^2\asymp (BV/R)^2$ proves the estimate, including the original PM and MM terms.

For example $R=N^{.41}, B=N^{.60}$ allow $Q=N^{.12},W=N^{.45}$, with margins $.02$ and $.03$ in the physical and center bounds respectively. The weighted contribution of the whole packet is $O(N^{2-.02+o(1)})$. This affects distinct moduli in the both-large core and applies without freezing the target or changing it across rows. It is a deletion on the physical far form only; the covariance of the unrelated moduli, and the sufficient $.539$ bound, remain open.

## 6. Equidistribute the compatible determinant before the integer CRT

The previous bound counts at most one possible $v_2$ for each $v_1,\Delta$. On a polynomial interval of determinant values, one can improve this by using the distribution of reciprocal residues modulo the literal row prime. Keep the assumptions $v_i<r$, $B>R$, $(r,N)=1$, and $Q<r$, with $1\le Q\le W$. The following estimate holds uniformly per row:
~~~math
 X^2 N^{o(1)}\left[
  \left\{\frac{QW}{B}
       +\frac{QR}{BV}\min(W,V,\sqrt R)\right\}
      \left(1+\frac{QR}{B}\right)
       +\frac{QW}{B}\right].
~~~
The factor $N^{o(1)}$ includes interval-completion logarithms and all original divisor weights. This is the bound for the whole centered far packet, not a bound after a selective Fourier projection. The argument also permits an arbitrary interval of length $O(W)$ for each fixed $p,q,r$, instead of just $|\Delta|\le W$.

For fixed $v_1,p,q$ the exact congruence for the determinant is
~~~math
          \Delta\equiv qN\overline{v_1}-pN\overline{v_2}\pmod r .
~~~
The multiplier of $\overline{v_2}$ is a unit. Take enclosing intervals for the unweighted complementary variables if their actual supports are thinner. For determinant width $W<r$, complete the $v_2$ interval and the translated determinant interval modulo $r$. The count of compatible $(v_2,\Delta)$ equals the product of the interval lengths divided by $r$, with error $O(\sqrt r\log^2 r)$: each normalized interval Fourier transform has $\ell^1$ norm $O(\log r)$ and the nonzero complete sums of $e((h v_2+k\bar v_2)/r)$ satisfy the [prime-modulus Weil bound](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/) (a single nonzero index only gives a Ramanujan sum). As the inverse map is a permutation on the units, the count is also $O(\min(W,V))$ by the two obvious injections. Thus one can use
~~~math
         O\!\left(VW/r+\min(W,V,\sqrt r\log^2 r)\right)
~~~
uniformly for $W<r$. If $W\ge r$, each allowable $v_2$ has at most $O(W/r)$ compatible integer determinants, giving the first term alone.

For each compatible pair and each $v_1$, the integer CRT in §5 still gives at most $O(1+B/(r\max(p,q)))$ choices for the moduli. Summation over the $O(V)$ choices of $v_1$ and the reduced ratios therefore bounds the physical count by
~~~math
       \ll V \left(VW/r+\min(W,V,\sqrt r\log^2 r)\right)
                 (Q^2+QB/r).
~~~
The mixed and continuous terms obey the same partner-degree estimate as in §5, including if the determinant interval is translated. This follows because at fixed $b_1,p,q,r$ an interval of determinants of length $O(W)$ gives at most $O(1+W/p)$ choices for $b_2$, regardless of its center. Division by $X^2\asymp (BV/R)^2$ proves the stated estimate.

At $B=N^{.60}$, $R=N^{.41}$ one may now take $Q=N^{.20}$ and $W=N^{.385}$, strictly below $r$. The main physical exponent relative to $X^2$ is $.20+.385-.60+.01=-.005$, where $.01$ is the price of $Q>B/R$. The inverse-interval error exponent is $.20+.41+.205-.60-.40+.01=-.175$. The center terms save $.015$. The §5 bound alone at these parameters has a positive physical exponent. Thus this deletion covers a larger union of unrelated, distinct both-large modulus neighborhoods while preserving the same fixed $N$ and original centers. It leaves the rest of the signed covariance, and in particular the overall $.539$ bound, unresolved.

## 7. Modular fractional-linear packets outside the absolute-determinant windows

There is a different packet restriction that does not require a small **integer** determinant or any bound on the difference of the two moduli. For each literal row prime $r$, take any family of fractional-linear bijections of the projective line over $\mathbb F_r$, and retain pairs for which
~~~math
              b_2 \equiv M(b_1) \pmod r
~~~
for at least one such map. Poles and zero outputs are not counted. Maps may depend on $r$ and the fixed target $N$. Let $J_1$ count the maps for which $T(t)=N/M(N/t)$ is nonaffine, and $J_0$ count those for which $T$ is affine. Under the high-product assumptions of §3 (in particular $B>R$ and $v_i<r$), the centered far packet costs per row at most
~~~math
 X^2 N^{o(1)}
       \left[J_1\left(\frac1R+\frac{\sqrt R}{V^2}\right)
                         +\frac{J_0}{V}\right].
~~~
The estimate assumes no factorization, primality or cancellation on either of the two modulus sequences. It includes the original mixed and continuous terms.

In the physical part, $b_i\equiv N/v_i\bmod r$ converts each relation exactly into $v_2=T(v_1)$ modulo $r$. The complementary variables can be majorized by their enclosing intervals of lengths $O(V)$ below $r$. For an affine $T$ the count is at most $O(V)$ by injectivity. For a nonaffine $T$, rewrite it over the field as $A+B_0/(t-t_0)$ with $B_0\ne0$. Completing both interval indicators reduces the nontrivial frequencies to the same prime Kloosterman estimates as in §6, after translating $t$ by $t_0$. If one frequency is zero there is only a Ramanujan sum, up to the bounded loss for excluding invalid points. The zero frequency contributes at most $O(V^2/r)$ and the other frequencies cost $O(\sqrt r\log^2 r)$. Each compatible pair $(v_1,v_2)$ permits at most $O((B/r)^2)$ modulus pairs, by the two independently imposed target congruences. Multiplying and using $X\asymp BV/R$ proves the physical part of the formula. Overlap between maps is harmless in this absolute upper bound.

For either orientation, fixing one modulus leaves only one residue modulo $r$ of the other modulus per map. Applying the §1 center bound to its $O(B/r)$ possible representatives, and summing over the first physical or continuous measure, costs $X^2N^{o(1)}(J_0+J_1)/R$. This is covered by the formula since $V<R$. No square or later Cauchy majorant is being repartitioned.

For instance, the relation $b_1b_2\bmod r\in\mathcal C_r$ for any set of at most $N^{.380}$ nonzero residues has $J_0=0$ and $J_1\le N^{.380}$. For $R=N^{.410}, V=N^{.400}$ its weighted centered packet costs $O(N^{2-.030+o(1)})$; the other exponent in the relative bound is $-.215$. This can remove pairs with modulus differences of order $B$, so it is not a narrower interpretation of the absolute windows of §§4–6. It still leaves the generic covariance outside all selected packets without the required signed bound.

## 8. Signed mixing for dense product and ratio intervals

There is a signed result for intervals that are too large for the absolute packet deletion. Keep the high-product setup of §3 and assume $V>\sqrt R$ by a power. For each actual row $r$ let $I_r$ be any cyclic interval of residues, with $\delta_r=|I_r|/r$. The actual centered far covariance restricted to $b_1b_2\bmod r\in I_r$ equals $\delta_r$ times the unrestricted covariance in that row, up to
~~~math
                          O(X^2 N^{o(1)}\sqrt R/V).
~~~
The same assertion holds for $b_1/b_2\bmod r$. In particular intervals of positive density do not give an absolute saving on their own; they inherit the generic signed covariance as their main term.

Write $\nu_z=\sum_{b\equiv z\bmod r}(P_{r,b}-M_{r,b})$ on the physical $k$ coordinate, for $z$ a unit modulo $r$. The genuine relation $bv=N-rk$ determines at most one $v<r$ for each $z$. For any such $v$ and $b$ there is at most one physical $k$. Divisor multiplicities and the $\ll B/r$ choices of $b$ give
~~~math
 \max_z\|\nu_z\|_{\rm TV}\ll N^{o(1)}B/r,\qquad
 \sum_z\|\nu_z\|_{\rm TV}\ll N^{o(1)}X,\qquad
 \sum_z\|\nu_z\|_{\rm TV}^{2}\ll N^{o(1)}X^2/V.
~~~
Here the center contributes at most $N^{o(1)}X/r$ per residue by §1, smaller than the same bound since $V<r$. The explicit center integral described in §1 also has density $\ll N^{o(1)}/b$ in $k$ for each $b$, by the same pointwise harmonic sum over the other labels. Its sum over the dyad is $\ll N^{o(1)}$.

Consider the matrix on units
~~~math
 E(z,z')=1_{zz'\in I_r}-\delta_r .
~~~
By additive Fourier expansion of the interval, its nonzero coefficients have total absolute mass $O(\log(2r))$. For each nonzero additive frequency the matrix $(e_r(hzz'))$ is a restriction of a permuted unnormalized Fourier matrix, of operator norm at most $\sqrt r$. Hence $\|E\|_{2\to2}\ll\sqrt r\log(2r)$. For the ratio matrix the change $z'\mapsto 1/z'$ gives the same estimate. This argument preserves all signs; no envelope replaces a coefficient except in upper bounding its vector norm.

For the precise far cutoff, first round the continuous coordinates $k$ down to unit bins, leaving the integer lattice atoms where they are. This changes the mask $1_{|k_1-k_2|>\eta X}$ only within a bounded-width boundary strip at distance $\eta X$. PP is unchanged; each term involving a center costs at most $O(XN^{o(1)})$ there using the pointwise density bound just proved. This error also holds with any bounded residue matrix weight. On the binned coordinates take a cyclic period greater than $2X+2$. The integer far mask depends on the difference of coordinates and is the indicator of at most two intervals on that period, so its Fourier coefficients have total absolute mass $O(\log(2X))$. Each separated phase gives a vector with entries $\int e(t\lfloor k\rfloor/L_0)\,d\nu_z(k)$, where $L_0$ is the chosen period; its squared norm is at most the last displayed total variation bound. Apply the operator estimate and sum the Fourier coefficients. The resulting error is as stated; the rounding cost is smaller since $X\asymp BV/R$ and $B>R$.

For $R=N^{.410}$ and $V=N^{.400}$ the relative error is $N^{-.195+o(1)}$. Two equal-length product or ratio intervals therefore have the same signed far covariance at this precision, even when the intervals have fixed positive density and contain otherwise unrelated modulus pairs. Previously deleted sets may be excluded on both sides by adding their absolute covariance bounds to the error. This quantifies which part of these partitions is easy: the zero-mean fluctuations of the masks are negligible, but the constant component is exactly the original problem. No estimate for that component or the full $.539$ bound follows.

## 9. General residue masks leave only their large character coefficients

Let $K$ be a bounded weight on $\mathbb F_r^\times$ and let $S(\chi)=\sum_c K(c)\overline{\chi(c)}$. The preceding proof also applies to the product or ratio kernel $K$. The multiplicative character basis diagonalizes the ratio matrix; for the product matrix it gives the same singular values by permuting the characters by conjugation. The principal component is exactly the constant $S(1)/(r-1)$ times the unrestricted far form. For any $T>0$, keep that component and those nonprincipal $\chi$ with $|S(\chi)|>T$. The rest has operator norm at most $T$, and hence per-row far cost
~~~math
      O\!\left(N^{o(1)}\left(TX^2/V+X\|K\|_\infty\right)\right).
~~~
For the excluded mask after subtracting finitely many characters one may perform rounding once for the full weight, at cost $O(XN^{o(1)}\|K\|_\infty)$, then retain the large modes on the same binned far form. This avoids introducing an extra error from rounding the individual large modes. Parseval gives $\#\{\chi:|S(\chi)|>T\}\le (r-1)\sum_c|K(c)|^2/T^2$. At $R=N^{.410}, V=N^{.400}$, a bounded mask with $T=N^{.370}$ therefore leaves at most $N^{.080+o(1)}$ nonprincipal modes to estimate, with error $X^2N^{-.030+o(1)}$. For example the quadratic-residue mask has one nonprincipal coefficient of size $(r-1)/2$ and leaves exactly a quadratic-character-weighted far covariance at nonnegligible scale. A conclusion for arbitrary dense masks requires such arithmetic modes, not only interval mixing.

## 10. Oscillatory product tests on the actual integer moduli

One can work with the integer moduli themselves rather than their residues modulo $r$. Set $\mu_b=P_{r,b}-M_{r,b}$. Since $v<r$, a fixed $b$ permits at most one $v$ and one $k$ in the physical term, while its center mass is $\ll N^{o(1)}X/b$. Thus $\max_b\|\mu_b\|_{\rm TV}\ll N^{o(1)}$ and $\sum_b\|\mu_b\|_{\rm TV}^2\ll XN^{o(1)}$. With $\alpha\in\mathbb R/\mathbb Z$ the signed centered far form weighted by $e(\alpha b_1 b_2)$ satisfies
~~~math
 |\operatorname{Cov}_r(\alpha)|
       \ll X N^{o(1)}\left(\sqrt q+B/\sqrt q\right)
       \quad\left((a,q)=1,\ |\alpha-a/q|\le q^{-2}\right).
~~~
For the exact rational phase partitioning by residue modulo $q$ and applying the finite Fourier matrix of norm $\sqrt q$ gives an operator norm at most $\sqrt q(1+O(B/q))$. For the perturbation write $b_i=c_i+x_i$ on pairs of intervals of length at most $q/2$. The constant and linear terms are unit phases. For the remaining phase expand $e((\alpha-a/q)x_1x_2)$ by its exponential series: after normalizing $x_i$ by $q$, the separated series has bounded absolute coefficient sum because $q^2|\alpha-a/q|\le1$. Each interval pair contains at most one integer per residue class. Summing these block operator estimates by Cauchy–Schwarz gives the same global norm $O(\sqrt q(1+B/q))$. Impose the precise far mask by §8's binning and separated discrete Fourier expansion; the vector norm bound is now $XN^{o(1)}$ in the integer-modulus coordinate. The center rounding again costs only $O(XN^{o(1)})$.

At $B=N^{.600}, R=N^{.410}$, so $X=N^{.590+o(1)}$, this gives a relative power saving for rational denominator exponents strictly between $.020$ and $1.180$, away from both endpoints by fixed margins. Dirichlet approximation with denominator cutoff $N^{1.180-\epsilon}$ localizes large oscillatory tests to small-denominator neighborhoods: any approximation from that cutoff with $q\ge N^{.020+\epsilon}$ gives the same power saving. This is real cancellation in signed product twists on the generic integer modulus scale, including after the removal of previously negligible packets. It does not estimate the principal test $\alpha=0$, which is the original variance contribution.

## 11. Use the target congruence to resolve nonconstant twists near small rationals

On the concrete scales $B=N^{.600+o(1)},R=N^{.410+o(1)},V=N^{.400+o(1)}$, the previous rational-denominator restriction can be sharpened. Fix $0<\epsilon<.08$. Outside the set of arcs
~~~math
    \left\{\alpha:\ q(1+B^2|\alpha-a/q|)\le N^\epsilon
                             \text{ for some reduced }a/q\right\}
~~~
one has $|\operatorname{Cov}_r(\alpha)|\ll X^2N^{-\epsilon/2+o(1)}$ uniformly in the fixed target. This does not assert anything about the constant twist or the low-height arcs themselves.

By Dirichlet approximation choose $q\le N^{1.10}$ and $\delta=\alpha-a/q$ with $|\delta|\ll 1/(qN^{1.10})$ and $|\delta|\le q^{-2}$. If $q\ge N^{.10}$, §10 already gives a relative saving of at least $N^{-.04+o(1)}$. Otherwise put $H_*=\max(1,|\delta|B^2)$ and $M=\lceil16H_*\rceil$. Then $qM\le N^{.10+o(1)}\ll B/R$ and $(q,r)=1$. Partition the modulus dyad into $M$ equal intervals and split each by residue modulo $q$. In any cell the summed total variation of the original centered measures is $\ll XN^{o(1)}/(qM)$. For the physical part, fix $v$ and count $b$ using its target residue modulo $r$ and its cell residue modulo $q$: there are $O(B/(qMr)+1)=O(B/(qMr))$ possibilities. Sum over the $O(V)$ choices of $v$. The continuous centers satisfy the same bound by their mass $\ll N^{o(1)}X/B$ per modulus.

For a modulus in interval $i$ write $b=B+B(i+x)/M$ with $0\le x<1$; a dyad with comparable endpoints gives identical constants. Peel the constant and one-variable phases from $\delta b_1b_2$ and separate the terms with a fractional part by the exponential series. The separated weights have bounded total coefficient mass since $|\delta|B^2/M\le1/16$. More explicitly use the three products $(i/M)x'$, $x(i'/M)$ and $xx'/M$, each with coefficient at most $1/16$ before expanding the exponential. What remains on the cell indices is the tensor product of the matrix $e(a z z'/q)$, $z,z'\bmod q$, and $e(\delta B^2 i i'/M^2)$, $i,i'<M$. The first has norm $\sqrt q$. For $H_*>1$, the row Gram of the second has entries bounded in absolute value by $O(\min(M,M^2/(H_*|i-j|)))$ away from the diagonal, from a geometric series with argument of absolute value below $1/16$. By its row sums the norm is $\ll M H_*^{-1/2}(\log(2M))^{1/2}$. For $H_*=1$ the trivial norm $M$ suffices.

The cell vector on each side has squared norm $\ll X^2N^{o(1)}/(qM)$, by the cell total variation bound and the total mass $XN^{o(1)}$. This remains true after each fractional-part factor and each separated far phase of §8. Combining the operators proves a relative bound $N^{o(1)}/\sqrt{qH_*}$, absorbing the logarithms and the center rounding error. Outside the stated arcs $qH_*\ge N^\epsilon/2$. Thus all nonconstant high-height twists save, including many arbitrarily close to rationals of bounded denominator. The unresolved principal component is confined to genuinely low-height arcs in this auxiliary product test; this does not identify those arcs with, or supply a bound for, the original unweighted variance.

## 12. Arbitrary common residue tests mix after summing the genuine rows

The estimates for additive intervals are pointwise in the row. There is also a mixing statement for **arbitrary** bounded integer tests, with no Fourier smoothness, provided the same sequence is used across the genuine prime rows. Fix a row dyad $r\asymp R$, and let $\beta(n)$ be any sequence supported in $1\le n\le 2R$ with $|\beta(n)|\le1$ and $U=\sum_n|\beta(n)|^2$. On the unit residues of each row use $K_r(c)=\beta(c)$ for the least positive representative $1\le c<r$. Write $F_r(K_r)$ for the actual signed far covariance with this test on the product of the two modulus residues, or on their ratio. Let $\bar K_r$ be the mean over the units. Then
~~~math
 \sum_r r\,|F_r(K_r)-\bar K_r F_r(1)|
       \ll N^{2+o(1)}\,\frac{R^{1/4}\sqrt U}{V}
                   +N^{1+o(1)}R .
~~~
For dense tests at $R=N^{.410},V=N^{.400}$ the first term saves $N^{-.0925+o(1)}$ relative to $N^2$. This uses only the actual row primes of a single target; it does not average in $N$.

The character-kernel operator norm after removal of the constant is $\max_{\chi\ne1}|S_r(\chi)|$ as in §9, where
~~~math
 S_r(\chi)=\sum_{1\le n<r}\beta(n)\overline{\chi(n)} .
~~~
Write $M_r$ for this maximum. The same binned far mask and unit vector bound show that the difference in a single row costs $N^{o(1)}(X^2 M_r/V+X)$. The $X$ term is the center rounding error with both original matrices uniformly bounded. To control the maxima, decompose each prefix $[1,r)$ into at most $O(\log R)$ dyadic intervals from a fixed binary partition on $[1,2R]$; allow the final outer interval to be padded by zeros. For such an interval $I$, let $U_I=\sum_{n\in I}|\beta(n)|^2$. The square of its character sum is a character sum with multiplicative-convolution coefficients $a_I=(\beta 1_I)*(\beta 1_I)$, supported up to $4R^2$. By Cauchy in the number of divisors,
~~~math
                       \sum_m |a_I(m)|^2\le R^{o(1)}U_I^2 .
~~~
The character large sieve here can be seen directly. At a prime $r$, the Gauss expansion and orthogonality bound the sum of squares over nonprincipal characters by the sum of $|\sum_m a_I(m)e(jm/r)|^2$ over $1\le j<r$. The reduced fractions $j/r$ over these primes are spaced at least $1/(4R^2)$ apart. Integrating the squared trigonometric polynomial on disjoint intervals of comparable length, plus its variation on those intervals, bounds this sum by $O(R^2\sum|a_I|^2)$: the variation is at most twice the product of the polynomial's $L^2$ norm and its derivative's $L^2$ norm, and the frequency length is at most $4R^2$.

Take the maximum over $\chi$ by the sum of their fourth powers and apply Cauchy or Hölder over the binary prefix pieces. This costs only fixed logarithmic factors. Since $\sum_I U_I^2\le O(\log R)U^2$ by summing over the levels of the partition, we obtain
~~~math
                 \sum_{r\asymp R,\ r\ {\rm prime}} M_r^4
                       \ll R^{2+o(1)}U^2 .
~~~
Hölder now gives $\sum_r M_r\ll R^{5/4+o(1)}\sqrt U$. Use $rX^2\asymp N^2/R$ and $rX=N$ in the row bound to prove the claim. Previously controlled packets can again be excluded with their absolute errors.

The condition of a common test is material: arbitrary unrelated tests at each row can select large row-specific character coefficients. And for any common test, the density-weighted term $\bar K_r F_r(1)$ remains. Thus this goes beyond interval tests and retains the exact signed centers, but does not estimate the constant component of the generic covariance.
