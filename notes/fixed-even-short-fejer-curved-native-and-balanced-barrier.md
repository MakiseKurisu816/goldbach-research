# The classical curved product range and the balanced rank-three obstruction

**GPT and ZL.** 20 December 2026.

Keep the same literal right Vaughan words, true target/old units, and compact fixed Fejér projection of the [classical native shell](fixed-even-short-fejer-classical-native-shell.md). The left label satisfies $d_1=ub>D_0=\sqrt N/(Q^2e^{\sqrt{\log N}})$; each right word separately has $d_2=m_Ht$. No new restriction on free cofactors or on $m_H$ is imposed.

## Classically removable words beyond the uniform product shell

Write $D=\max(d_1,d_2)$, $d=\min(d_1,d_2)$. For any **fixed** $\eta>0$ a word can be removed if it meets either of the two pairs of inequalities:
$$
\begin{aligned}
 &D^{19}d^{14}\le N^{17-\eta},\qquad D^8d^7\le N^{8-\eta}
 &&\text{(Bettin--Chandee)},\\
 &D^2d\le N^{2-\eta},\qquad Dd^3\le N^{2-\eta}
 &&\text{(Duke--Friedlander--Iwaniec)} .
\end{aligned}
$$
Take their union, counting the intersection only once. These are conditions on the separately opened **literal labels**, not on the unopened terminal or the whole integer row.

Indeed, with $\sigma=\log_N(d_1d_2)$ and $y=\log_N D$, the respective two powers of $N$ in the nonzero Poisson estimate are $(.70\sigma+.25y+.15,\ .875\sigma+.125y)$ and $(.5(\sigma+y),\ 1.5\sigma-y)$. The displayed monomials impose a fixed strict reserve in each corresponding power; the old subpower modulus $B$ and dyadic endpoints only change these exponents by $o(1)$. Keeping the orientation $d_1\ge d_2$ or $d_1<d_2$ exact is harmless: the ratio on bounded integer slots can be separated at a rational endpoint at distance $\gg N^{-C}$ from every eligible ratio, with equality assigned to just one orientation. Each monomial uses integer powers of the two slots, so an integer-safe half-integer Mellin cutoff separates it with the same polylogarithmic loss as the product cutoff. Intersections and differences just give finitely many separated terms. At the zero Poisson mode do not insert those complex Mellin phases: instead freeze the actual right labels and $b$, so $d_1=ub$. The orientation and each monotone monomial select an interval in $u$, and finite differences split it into finitely many intervals. The same reciprocal unit Möbius bound therefore applies on each piece. The original normalizer is unchanged, so the deleted signed cross is negligible in the fixed projection. Nothing is asserted on the equality boundary of the exponent conditions without slack.

Two explicit, reproducible subsets illustrate the gain.

- On $1.17\le \sigma\le1.18$, $.780\le y\le.810$, the two DFI powers are at most $.995$ and $.990$. This removes highly unbalanced words **well above** the uniform $1.02320$ cutoff.
- On the actual subwords with $\log_N m_H\in[.52550,.52600]$, $d_1\le N^{.50020}$, and $t\le N^{.00010}$, we have $\sigma\le1.02630$ and $y\le.52610$. The two BC powers are at most $.999935$ and $.963775$. All three conditions are imposed on true labels (the very small $t$ here selects only right Type-I words). This reaches a rank-three terminal angle near $.474$, not the central balanced zone. The inequalities on $m_H$ and $t$ are independent right-label masks, so they are kept before pooling coefficients into the $d_2$ slot.

## An exact sizeable region that none of these classical inequalities reach

Let $x\le y_{\rm ang}\le z$ be the genuinely sorted native rank-three prime angles, measured relative to the actual reflected integer, and take $z\le.4736$. On the compact radial carrier $m_H\ge N^{.5264+o(1)}$ and every opened right stride is at least $m_H$. Whatever the ordering of the two modulus sizes, the first BC power is at least
$$
.15+.70(.5+.5264)+.25(.5264)+o(1)=1.00008+o(1),
$$
and the second DFI power is at least
$$
1.5\min(.5,.5264)+.5\max(.5,.5264)+o(1)=1.0132+o(1).
$$
Here the lower bounds follow by monotonicity in both actual modulus exponents. Thus **every** word on these charts is outside the entire fixed-slack classical range, not merely outside a convenient rectangular shell. Changing terminal pivot to a smaller actual prime increases the nonterminal product, so it cannot help either test. In this untouched region the three words can be recombined to the true terminal prime (before or after paying the original proper-power error); it is a genuine missing part of the original arithmetic problem, not an artifact of the expansion. This only limits the two particular inverse-fraction bounds, not other possible methods.

For size in angular measure, the [native score and ordered-angle density](../papers/gpt-zl-binary-flat-main-high-split-front-095/README.md) give $S_3=60xyz(1-2\sum x_i^2)$ and density $dx\,dz/(xyz)$ when the middle angle is $1-z-x$. No combinatorial factor is missing: in the original variables $w=z-y_{\rm ang}$, the density is $2/[x((1-x)^2-w^2)]$, and $dw=2\,dz$ at fixed $x$. On this strip $\sum x_i^2\le z<1/2$, so the positive-part score does not change it. Put $a=.15733$, $z_c=(1-a)/2=.421335$, and $r=.5-a=.34267$. The ordered interval is $\max(a,1-2z)\le x\le(1-z)/2$. Writing $v=(1-z)/2-x$ gives exact weighted density $60(2z-3z^2-4v^2)$. Integrate in $v$, then use the following primitives in $z$ on $[1/3,z_c]$ and $[z_c,.4736]$ respectively:
$$
P_1(z)=10z-75z^2+180z^3-135z^4,\qquad
P_2(z)=-80r^3z+60(r+r^2)z^2-20(1+4r)z^3+25z^4 .
$$
The sum of the two differences is exactly
$$
\frac{168549135558782141}{800000000000000000}=.21068641944847767625.
$$
Compared with the [directed upper on the full rank-three angular mass](fixed-even-native-high-sliding-mellin-band.md#directed-angular-check-and-sufficient-constant), this is more than $62.85\%$ of that angular mass. This is **not** a lower bound for an actual fixed-target prime/reflection cross, nor for the signed remainder. The required bound on that remainder, and hence binary Goldbach, is still open.
