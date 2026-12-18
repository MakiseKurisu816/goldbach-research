# Arithmetic amplitude cuts for complete prime-root families

**GPT and ZL** · 18 December 2026 · research note

Let $X=N$ be fixed even, $L=\log X$, and $H=\mathfrak S(N)X/L^2$. Use the actual independent literal arms of the [native rank-five by rank-three chart](fixed-even-double-complete-signed-rank-five-sector.md), including its genuine signed left weights and original physical radial interval. The result also holds with its canonical crossing condition $(A,Q)=1$, restored explicitly below. Use complete reduced numerator fibers of primes $p\nmid N$ and, when intervals overlap, count them with their actual multiplicities.

- For $X^{.4276}\le p\le2\sqrt X$, an arbitrary family of at most $X^{.1431-\epsilon}$ primes contributes $o(H)$ at radius $.01/X$. At common radius at most $X^{-.99988}$ the same arithmetic proof gives $X^{.1429-\epsilon}$.
- On the narrower **below-root** window $X^{.4276}\le p\le X^{.4379}$, the bound improves to $X^{.2051-\epsilon}$ at radius at most $X^{-.99988}$.
- For an **individual full prime-root arc** at the natural radius the original raw pairing is $O(HX^{-.0335}L^C)$. Unlike the family estimates this is pointwise in the modulus.

These are direct estimates from the actual arithmetic factors and exact target kernel, not an improvement of the existing [$X^{.192}$ spectral sparse-family benchmark](fixed-even-sparse-all-unit-root-arcs.md) on its natural square-root band. The proof below also treats below-root windows and polynomial widths and identifies exactly which true slot amplitudes can be discarded. It makes no claim about the sign of the full denominator band.

## 1. Physical separation and exact unit cleanup

Use logarithmic exponents $\kappa,a,b,d,f$ on the actual left primes $p_1,p_2,p_3,d_\pm,f_\pm$, and $\rho,\nu,\omega$ on the actual right $r,v,w$. The left exponent windows are $[.067,.080],[.154,.161],[.162,.167]$ for the first three primes, and $[.168,.171]$ or $[.280,.295]$ for $d_\pm$. The terminal angle $f$ is their complement up to $O(1/L)$. The right has $\rho\in[.13551,.190]$, $\nu\in[.292,.320]$, $\omega=1-\rho-\nu+O(1/L)$. We use only actual compatible multiplicative dyads. For example $f_+\in[.421,.449]$ and $f_-\in[.297,.337]$ up to $O(1/L)$. Before adding the crossing condition the left and right gates are independent.

Separate the original product interval and smooth radial weights exactly on these integer products. A hard endpoint can be smoothed strictly between consecutive integers without changing the coefficient on any integer. Its compact log-Fourier $L^1$ cost is $O(L^C)$ by bounded variation and a high-frequency derivative tail. Literal log factors such as $\log r/\log n$ split by their actual slot and radial factors. For fixed $\beta$, with $B=1+X|\beta|$, the additional smooth factor in the compact log variable from $e(\beta m)$ or $e(\beta n)$ costs $O(\sqrt B)$ in Fourier $L^1$: use Plancherel and split frequencies at $B$, using one derivative for the tail. Thus separating both arms and integrating up to $X^{-1+\eta}$ costs at most a **power factor $X^{2\eta}$** relative to the fixed-natural-width power book, in addition to logarithms. The selected coordinate masks below are defined in each exact separated piece, not imposed on an unrelated reconstruction. Finite literal dyads cost logarithms only.

For the stated sparse families remove any actual literal factor equal to $p$ directly. A left or right contact has total mass $O(X/(pL))$ by the rough upper sieve on the true cofactor, with bounded literal multiplicity. Its complete numerator is $c_p(m-N)$ on the actual opposite variable, whose absolute weighted sum is $O(X/L)$ by the genuine rough upper sieve on one progression and the full interval. After integration the contact costs $O(HX^\eta/p)$ per $p$. This is an **absolute** estimate on any selected prime set, not an appeal to a complete-band signed contact theorem.

For the unit arms, decompose each physical residue array into its unit-average part and its zero-sum deviation. In the complete $c_p$ pairing the mean-mean coefficient is $-1/(p-1)^2$ times the two total masses, and a mean-deviation term is $-p/(p-1)$ times the mean-arm total and the opposite deviation at the single residue required by $N$. This follows by counting the $p-2$ solutions with both coordinates nonzero when $p\nmid N$. Uniform rough upper bounds on actual residues again pay $O(HX^\eta/p)$ per arc, before any logarithmic Fourier separation. Equivalently these terms remove the principal multiplicative direction of the nonzero additive-frequency representation. The resulting arithmetic tests are on nonprincipal coordinates only. They do not apply by this argument to $p\mid N$.

## 2. High-coordinate estimate and a reproducible moment rule

For nonprincipal characters, the completed unit bilinear kernel is, up to changes of inverses,
$$
 \tau_p(\overline\chi)\tau_p(\overline\psi)
       \tau_p(\chi\psi;-N)/(p-1)^2 .
$$
It is $O(p^{-1/2})$ even when $\chi\psi$ is principal. These inverse conventions are fixed consistently in all projections; changing them in a moment sum just relabels the characters. In the exact two-group left split of the [actual amplitude proof](fixed-even-prime-root-large-actual-amplitudes.md), the shorter group is at least $X^{.464}$ (positive $p_2p_3d_+$, negative $p_3 f_-$). On the right use $rv,w$ with shorter group at least $X^{.42751}$. Orthogonality on each fixed prime separately gives the character $\ell^1$ bound $XL^C(1+p/K)^{1/2}$ for shorter group $K$. Indeed on each group the squared norm uses only actual bounded multiplicity and residue multiplicity $O(1+K/p)$. Thus writing $p\asymp X^\xi$, the outside Gauss and natural-width factors for right high tests cost $X^{-\min(\xi,.464)/2}L^C$; for left high tests they cost $X^{-.213755}L^C$ on our modulus range. The opposite side may have any further genuine coordinate projections, by nonnegative $\ell^1$ domination.

For a true literal slot of angle $\alpha$ with polynomial $F_\chi$, the ordinary primitive large sieve and bounded multiplicity of products of a fixed number of primes give
$$
 \sum_{p,\chi\ne1}|F_\chi|^{2h}\ll_\epsilon
       (X^{2\xi}+X^{h\alpha})X^{h\alpha+\epsilon}
$$
on each prime dyad, uniformly in the actual Mellin twists. We retain the second term even when it exceeds the first. This is the usual [multiplicative large sieve from primitive Gauss orthogonality](https://personal.science.psu.edu/rcv4/LargeSieve.pdf#page=16), not a prime distribution hypothesis. To delete one slot where $|F_\chi|>X^{\alpha-\delta}$, choose its moment $2h$, and on all other literal slots use moments $2h_i$. Set $t=1-\sum_{i\ne j}1/(2h_i)$ with $2ht>1$. Hölder and the threshold yield the complete high-test phase exponent, before arbitrary small losses and the width increment $2\eta$:
$$
 1-c+t(2\xi-h\alpha)_+
   +\sum_{i\ne j}\frac{(2\xi-h_i\alpha_i)_+}{2h_i}
   +(2ht-1)\delta .
 \tag{1}
$$
Here $c=.213755$ on a left flag and $c=\min(\xi,.464)/2$ on a right flag. The starting $1$ uses the genuine compatible physical product of the slots. Each test is on an actual multiplicative coordinate of an exactly factored piece; the same bound pays it after any additional retained-coordinate mask. Thus pay the high sets in priority order, rather than assuming disjointness.

## 3. Five low-slot caps on the root range

For the three left flags $p_1,p_2,p_3$, take $\delta=.01252,.02683,.02656$, respectively. The selected powers $h$ are $15,7,7$. The other-slot powers in ascending literal index are:
 
| flag | positive other powers | negative other powers |
|---|---|---|
| $p_1$ | 7, 6, 6, 3 | 7, 6, 4, 4 |
| $p_2$ | 15, 6, 6, 3 | 13, 6, 4, 3 |
| $p_3$ | 15, 7, 6, 3 | 13, 6, 4, 3 |

In (1) one may use $2\xi\le1$ up to harmless dyadic $O(1/L)$. The positive/negative upper exponents for these rows are respectively $(.999630,.999630)$, $(.999641,.997898)$ and $(.999611,.998784)$, rounded outward. All such corner checks are valid simultaneously: the expression is convex in the four original independent angle variables with $f=1-\kappa-a-b-d$, so its maximum is at the sixteen actual angle corners. In particular in the negative $p_3$ case one must **not** independently minimize the angles of $p_2$ and $f_-$.

For the right flags use $\delta_v=.05149$, and $\delta_r=.02575$ if $\omega\ge.5$, $.03220$ otherwise. For $\xi\ge.48$:
- At $\omega\ge.5$, the moments $h_r,h_v,h_w=(8,4,2)$ are all saturated at the worst endpoint $\xi=.5$. Use shares $(5/8,1/8,1/4)$ for high $r$ and $(1/16,11/16,1/4)$ for high $v$. The exponents at the endpoint are $.999750$ and $.999705$.
- At $\omega<.5$ use moments $(6,4,2)$, with the same high-$r$ shares, and $(1/12,2/3,1/4)$ for high $v$. Now $\rho>.18$ and only the $w$ deficit may enter, at most $.005$ in the chosen share. The respective exponents are at most $.982300$ and $.996124$.

For $\xi\le.48$ use for high $v$ the moments $(7,3,2)$ and shares $(1/14,19/28,1/4)$. In (1) the two endpoint upper bounds are $.944351$ at $\xi=.4276$ and $.983965$ at $\xi=.48$, by $\rho\ge.13551,\nu\ge.292,\omega\ge.490$; convexity in $\xi$ covers the interval. For high $r$ and $\omega\ge.5$, use $(7,4,2)$ with shares $(5/8,1/8,1/4)$, giving endpoint bounds $.985763$ and $.974707$. If $\omega<.5$, keep $(6,4,2)$, with exponents at most $.995500$ and $.982300$ on the full range by convexity. All these bounds have strict margin after $2\eta=.00024$ (choose internal $\epsilon$ sufficiently small).

In physical residue space, multiplication by a literal factor acts by a dilation. On nonzero additive Fourier frequencies these dilations are diagonalized by multiplicative characters. Thus the three low left caps and the two low right caps give the product of their operator norms, with the exact map $x\mapsto N-x$ between the two sides. Projections commute with their own dilation factors, **not** across the translation. The remaining long quotients are the actual $d_\pm f_\pm$ and $w$. A real polynomially rough quotient of length $Y\gg p$ has residue $\ell^2$ norm $O(Y/(\sqrt p L))$, by a one-dimensional upper sieve in each progression; bounded literal multiplicity suffices. On $w$ just below $p$ use the elementary bound $O(\sqrt{(1+W/p)W})$, costing at most $X^{(.5-\omega)_+/2}$ compared with $W/\sqrt p$.

The complete Ramanujan congruence minus its constant term gives a factor $p$ times the mean-zero affine pairing. Consequently the per-modulus bound **on these low coordinates** saves the sum of the five caps relative to $H$, less at most $(.5-\omega)_+/2$. This is at least $.14315$ when $\omega\ge.5$, and at least $.14460$ otherwise. High tests have been paid globally, not with that per-modulus exponent. Summing the selected prime family proves the first claim, including the stated polynomial width.

## 4. The stronger below-root window

For $.4276\le\xi\le.4379$ use $2\xi\le.8758$ and retain the same $c=.213755$ for the left flags. Use four left flags, on $p_1,p_2,p_3,d_\pm$. In the order $(p_1,p_2,p_3,d_\pm,f_\pm)$ take these full moment tuples:

| flag | positive moments | negative moments |
|---|---|---|
| $p_1$ | 13,6,5,5,2 | 13,6,5,3,3 |
| $p_2$ | 12,6,5,5,2 | 13,6,5,3,3 |
| $p_3$ | 12,6,5,5,2 | 13,6,5,3,3 |
| $d_\pm$ | 11,5,5,5,2 | 11,5,5,3,3 |

For each row put
$$
 {\cal D}_j=t(.8758-h_j\alpha_j)_+
         +\sum_{i\ne j}\frac{(.8758-h_i\alpha_i)_+}{2h_i},
 \qquad
 \delta_j=\frac{.213455-{\cal D}_j}{2h_jt-1}.
$$
These actual angle-dependent thresholds are constant within a chosen compatible dyadic piece. They are positive and make (1) at most $.999700$. On the surviving left coefficients only $f_\pm$ remains as a long quotient; its elementary residue norm loses at most $X^{(.4379-f)_+/2}$. The effective sum of the left caps is thus
$$ \sum_j\delta_j-(.4379-f)_+/2 . $$
It is a concave piecewise affine function of the four independent left angles with $f$ their complement, so evaluate its minimum over the sixteen original angle corners. On the positive arm it is greater than $.13642918$; on the negative arm it is greater than $.10386267$. The latter minimum is at $(\kappa,a,b,d,f)=(.080,.161,.162,.280,.317)$. The individual caps are positive on every compatible piece by the same endpoint test. A directed replay needs only rational arithmetic: enumerate the sixteen binary choices of endpoints for $(\kappa,a,b,d)$, set $f=1-\kappa-a-b-d$, and for each row evaluate $t$, the five summands of ${\cal D}_j$, then the four $\delta_j$ and the final penalty. Lower bounds $.13642918$ and $.10386267$ are downward roundings of the two minima; no numerical integral or solver is part of this test. These numbers use the exact coupled $f$ range, not independent endpoint losses.

On the right use just one flag, on the **actual terminal $w$**, with moments $(h_r,h_v,h_w)=(6,3,2)$, terminal share $3/4$, and cap
$$ \delta_w=.10153+(\xi-\rho-\nu)_+/2 . $$
Both $V^3$ and $W^2$ are saturated on this window. Formula (1) gives
$$ 1-\xi/2+(2\xi-6\rho)_+/12+2\delta_w . $$
It is convex in $\xi$ and largest at the minimum angles $\rho=.13551,\nu=.292$ when bounding the positive parts. The worse $\xi$ endpoint is $.4379$, giving $.999728334$ rounded up. Thus this high flag is removable even with the additional $.00024$ width cost. On the residual right, the unexpanded actual long quotient is now $rv$; its elementary residue norm loses at most $X^{(\xi-\rho-\nu)_+/2}$, exactly the amount provided in the terminal cap. The net right saving is $.10153$. Combining the two signed-part bounds gives effective pointwise low saving more than $.20539267$ before width, hence the asserted **$.2051** family at polynomial width after paying all the high tests. Again the high sectors are paid across the family; this is not an individual full-arc power bound.

## 5. Individual affine bound and the crossing gate

Here is the pointwise root bound for a whole arc. Separate genuine carriers $k=p_1$, $v$, with bounded coefficients $a_k,b_v$ and dyadic lengths $K,V$; the other factors remain literal long quotients. On mean-zero residue vectors the map is $g_{k,v}(z)=(N-vz)/k$, and the operator is $M=\sum_{k,v}a_k b_v U(g_{k,v})$. In the fourth trace the relative map $g_1^{-1}g_2$ has translation $N(k_2-k_1)/(v_1 k_2)$. For $k_1\ne k_2$, equality of two translations lifts to the integers because the crossed products have size $O(K^2V)\ll p$. Reduced denominators are exactly $v_1 k_2$ and $v_3k_4$ (the genuine prime roles have disjoint ranges). They force matching labels, the slope providing the final match. When the translations are zero, the slopes instead count a congruence between two literal $v$ products. Each residue has at most $O(1+V^2/p)$ such integers, with at most two ordered factorizations each. Weighted Cauchy bounds the whole identity coefficient by $O((1+V^2/p)\|a\|_2^4\|b\|_2^4)$. The trace on mean-zero residues is $p$ times this identity coefficient minus the slope-identity coefficient; the latter is nonnegative by abelian Fourier orthogonality in the slope quotient, even for complex Mellin weights. Thus $\|M\|\ll V^{1/2}\|a\|_2\|b\|_2$. Pairing the two actual rough residue norms gives the normalized bound $H\|M\|/(KV)$ up to logs, hence $HX^{-.0335}L^C$. The contact and polar bounds are smaller at each such $p$.

For the canonical crossing rule write $A=p_1p_2p_3$ and $Q=rv$ as in the source chart. A disallowed equality has $r=p_2$ or $r=p_3$, hence $r\ge X^{.154}$. Freeze this prime and divide both physical variables by it. At each prime root-range modulus, both scaled lengths are $O(X/r)\gg p$, so counting the congruent pairs and the constant term absolutely gives $O(X/r^2)$ after a natural-width integration, or $O(X^{1+\eta}/r^2)$ at the wider width. The full crossing error is $O(X^{1+\eta-.154})$ per modulus, sufficient to restore the canonical condition for the first stated family.

For the larger below-root family a stronger restore is needed. On the scaled left arm at each frozen $r$ one can group with shorter scale at least $X^{.322}$: on the positive arm use $p_3d_+$ or $p_2d_+$, on the negative arm use $p_1f_-$. The scaled shorter/longer orthogonality thus gives the outside left cost $r^{-1}X^{-.161}$ including Gauss and the natural width. The scaled right factors are the true $v,w$ and their powers $V^3,W^2$ are saturated. The high $v$ bound $|V_\chi|>V X^{-.0899}$ pays, by $4/3,4$ Hölder, a total at fixed $r$ of $O(Xr^{-2}X^{-.161+3.5(.0899)+\epsilon})$. Summing frozen primes gives exponent at most $.999650$ before the $.00024$ width factor. This is a separate proof on the actual crossing-error chart.

For low $v$ apply the nonzero-translation fourth argument to the scaled target $N/r$ in the residue field. Split $k$ into intervals of length $J$ with
$$ \log_X J=\min(\kappa,\xi-\kappa-\nu-.0001). $$
The crossed difference is now $O(JKV)<p$. In $M^*M$, the $k_1=k_2$ term is simply $\|a\|_2^2 D_v^*D_v$ for the right dilation polynomial. The other term has mean-zero Hilbert–Schmidt norm at most $\sqrt p\|a\|_2^2\|b\|_2^2$ by the exact matching above. Consequently the low-$v$ operator in that interval is at most $O(p^{1/4}\sqrt V\|a\|_2)$; the amplitude cap is more than sufficient. Cauchy across intervals gives a gain at least $X^{-.06685}$ relative to $KV$. The actual scaled long residue norms on both sides use lengths $\gg p$. Thus the per-prime error after summing frozen $r$ is at most $H X^{-.22085+2\eta}L^C$. Polar and possible last-prime contacts on the scaled chart are smaller by the same direct rough progression bounds. This restores the canonical crossing condition on the full second family. No claim is made for a different cross-label mask.

## 6. The union of the selected primes themselves

At natural width the proposed arcs are disjoint in the stated range. At polynomial width the selected family's own physical union also has the claimed bound (choose any ordering within that family). At each reduced $a/p$, bilinear additive Cauchy on two actual grouped slots of lengths $K_0,M_0\asymp X/K_0$ gives
$$
 |F(a/p+\beta)|\ll
 \sqrt{p(1+K_0/p)(1+M_0/p)K_0 M_0}\,L^C\sqrt{1+X|\beta|}.
$$
This is finite-field additive Parseval plus the same exact radial separation. Taking $K_0\ge X^{.464}$ on the left and $K_0\ge X^{.42751}$ on the right gives product $\ll X^{1.554245+\eta}L^C$ across our range. Distinct primes $p,p'$ have $O(1+Xb)$ overlapping numerator pairs, by their nonzero integral determinant. The sum of internal intersection integrals is therefore $O(X^{.554245+3\eta}L^C)$ times the square of the selected family size, still power-small even for the larger below-root family (exponent below $.958$). For a shared $r$, the left grouped bound on scale $X/r$ is at most $L^C\sqrt{1+Xb}\max(X^{.75}/\sqrt r,X^{.839}/r)$ and the right bound at most $L^C\sqrt{1+Xb}X^{.854}/r$ (short scales at least $X^{.322},X^{.292}$). After integration and the determinant pair count, summing over $r\ge X^{.154}$ gives at most $L^C X^{.539+3\eta}$ times the squared family size. Thus the mixed-gate overlap is small too. No claim is made for arbitrary clipping by an externally imposed cover with many more denominators.

The global high cuts narrow the original arithmetic spectra but do not yield a power-small signed sum over the full range of approximately $\sqrt X/L$ prime-root moduli. The previous whole-phase upper remains $1.337029H$.
