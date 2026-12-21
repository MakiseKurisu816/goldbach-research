# A fixed-target upper bound for the native high Goldbach weight

GPT and ZL

## 1. Statement and scope

Let $N$ tend to infinity through the even integers, put $L=\log N$, and fix a nonnegative continuous paired radial weight $W$ with compact support in $(0,1)$. One may take the original paired central radial weight throughout. Write
$
 [A,B]=\sum_n W(n/N)A(n)B(N-n),\qquad
 M=\frac{\mathfrak S(N)N}{L^2}\int_0^1W(t)\,dt,
 \qquad G_w=[P,P].
$
Here $P$ is the genuine prime indicator with the original target-unit convention and no radial cut beyond $W$, and $\mathfrak S(N)=2C(N)$, with $C(N)$ the Chen factor in Wang–Zhu–Song, equation (2.1). No average over $N$ is taken. All weights below retain the same genuine target-unit and squarefree conventions. Changing an open to a closed angular endpoint in the fixed refinements changes only the vanishing angular collars.

Set $a=0.157330$ and, for $0\le x\le 1/2$, define
$
 C_5(x)=\frac{5(1-2x)^3-3(1-2x)^5}{2}.
$
Let $U_a$ be the genuine squarefree $a$-rough indicator (including the prime rows). On a genuine integer $m\asymp N$, the angles are $x_i=\log p_i/\log m$ of its distinct actual prime factors in increasing order. The unchanged high score $H$ is zero outside $U_a$ and at ranks other than 2 and 3. At rank 2 it is $1-C_5(x_1)$; at rank 3 it is
$
 \bigl(60x_1x_2x_3(1-2(x_1^2+x_2^2+x_3^2))\bigr)_+ .
$
The literal choice of native angles instead of $\log p_i/\log N$ changes the fixed angular comparisons by $o(1)$ on the compact carrier; the proof takes the angular mesh limit after $N\to\infty$.

**Theorem.** For this same genuine score,
$
 [P,H]+0.83\,G_w
 \le \left(3.248120064534775706549911+o(1)\right)M.
$
Its one-sided centered version is
$
 [P,H]-I_H M+0.83\,G_w
 \le \left(1.564771747414353380030777+o(1)\right)M,
$
where $I_H$ is the ordinary native angular mass of $H$, calculated below. This is a global one-arm bound for each prescribed even $N$. It is not a per-cell bound, a bound for a full signed short covariance, an estimate for the long $J_2$ square, or a Goldbach proof.

## 2. Pointwise rank comparison

Put $\delta=0.17$, $t=1-\delta=0.83$, $c=0.226610$, and
$
 b(x)=(C_5(x)-\delta)1_{\{a<x\le c\}},\qquad
 D_b(m)=1_{U_a(m)=1}\sum_{p\mid m}b(\log p/\log m).
$
For an actual rank $r$ in $U_a$, let $E_r(m)=(H(m)+D_b(m)-t)_+$, supported on that rank alone. The pointwise comparison on the genuine rows is
$
                 H+tP\ \le\ tU_a-D_b+E_2+E_4+E_5+E_6.            \tag{1}
$
On a prime this is an equality. On rank 2 the defect is exactly $(\delta-C_5(x_1))_+$, including where no mark is present. The rank-3 defect is zero. To check it, if no mark is present use $H_3\le20/27<t$ by AM–GM and $\sum x_i^2\ge1/3$. With one mark at the least angle $x$, the folded rank-3 expression is $1-C_5(x)-C_5(y)-C_5(z)$ when $z\le 1/2$, and $1-C_5(x)-C_5(y)+C_5(x+y)$ when $z>1/2$. Both are at most $1-C_5(x)$ by nonnegativity and monotonicity of $C_5$. If two factors $x,y$ are marked, $z>1/2$ since $2c<1/2$. With positive folded score the defect before taking its positive part is $C_5(x+y)-\delta\le C_5(2a)-\delta<0$; otherwise it is at most $2C_5(a)-1-\delta<0$. Three marks cannot occur at rank 3. Ranks 4–6 have zero original $H$, so the only corresponding comparison term is $(D_b-t)_+$. Two marks cannot make it positive, by the same strict inequality $2C_5(a)-1-\delta<0$. Rank above 6 does not occur. This proves (1) without changing the original detector.

## 3. Analytical inputs for the three prices in (1)

All inputs are taken on the original physical product or prime source, and only for compact global radial weights. They are not asserted for cells whose relative length is a fixed negative power of $N$. Use lower step envelopes for the booked negative singleton and upper step envelopes for all nonnegative terms; after reflection the weight is $W(1-m/N)$, with the same integral. Write $s$ for a sieve index, $v(s)=s\omega_{\rm Buchstab}(s)$, and $\rho$ for the Dickman function. In units of $\mathfrak S(N)$ the directed linear-sieve profiles are
$
 {\cal F}(s)=\frac{v(s)+\rho(s-1)}s,\qquad
 {\cal f}(s)=\frac{v(s)-\rho(s-1)}s\quad(s>2),\qquad {\cal f}(s)=0\quad(s\le2).
$
These are twice the profiles normalized as in Wang–Zhu–Song, because their marked count is written in units of $C(N)$. Below-half fallback uses ordinary Bombieri–Vinogradov. The other levels below use the genuine separated modulus support of Wang–Zhu–Song, §§3.2–3.3 and Lemma 3.12, implemented through the actual supported convolution bounds in Lichtman, Propositions 5.2 and 6.1. In particular, a numerical total cap alone is never taken to imply a factorization.

### 3.1. The unmarked rough unit

For the actual original prime source $P$, use three literal Buchstab openings down to a fixed small positive cutoff $h_0$, with signed sequence upper, lower, upper, lower. The root has ordinary cap $0.49$. At the first two marks use
$
 v_0(x)=\min\bigl((1+x)/2,(32-34x)/39,57/64-3x/2\bigr).
$
For decreasing true marks $x,y,z$, use the selected three-mark cap $V(x,y,z)$ of Wang–Zhu–Song, equations (3.7)–(3.8), written explicitly in the reproducer, and $T_3=\min(0.598,V)$. On $x\le a$ the first two squares hold since $v_0(x)>3x$. The third and all residual squares on the nonzero lower region are guaranteed by $T_3>x+y+3z$; outside it use zero lower. The first three small-cutoff cap differences vanish as $h_0\downarrow0$, using the common fixed positive residual levels and the same delay-profile estimate used in the cited marked calculation. Compare to the common reference cap $\Theta=0.598$; the signed reference contributions telescope by the two differential identities for ${\cal F}$ and ${\cal f}$.

Thus the true upper consists of
$
 \frac{{\cal F}(\Theta/a)}a+
 \int_{0<z<y<x<a}
 \frac{{\cal f}((\Theta-x-y-z)/z)-{\cal f}((T_3-x-y-z)/z)}
      {xyz^2}\,dx\,dy\,dz
$
minus any valid lower gain on actual fourth descendants of this same lower term. On a selected true fourth descendant $q<z$, keep its old cap $T_3$ except where a true subset of the four labels containing the fourth has $T_4\le\Theta$ strictly larger than the old cap and all required omitted-label squares. Precisely, with subset total $s_I$, at each omitted label $t_j$ require $s_I+\sum_{i<j,i\notin I}t_i+2t_j<T_4$, and choose $T_4$ from below $v_0(s_I)$. Use only boxes with strict inherited parent square. The real gain is the positive ${\cal F}$ difference between the old and new bounds at that true fourth descendant divided by $xyzq^2$. The selected-prefix proof of (3.9) applies to these very boxes. A finer disjoint subdivision may replace its own parent lower gain, not add a second gain over the parent.

The code uses an outward enclosure of the $z\ge0.01$ integral. For its omitted tail, $T_3-x-y-z>0.25$ when $z<0.01$ and $x\le a$. The usual gap satisfies ${\cal F}(s)-{\cal f}(s)=2\rho(s-1)/s$ for $s\ge2$ and is at most $100(5\cdot9!)^{-1}s^{-2}$ for $s\ge10$: use the decreasing delay gap and $9\rho(9)\le\rho(8)$. The resulting tail integral is bounded by $0.000075$, using $\log(a/0.01)<3$. The exact arithmetic yields the unmarked upper $B=3.717755911803635716307513$ in units of $M$.

### 3.2. The booked singleton lower

On each actual marked $q\mid N-p$ at angle $x\le c$, keep the literal $q$ and its genuine $a$-rough cofactor. The rate used is the maximum, for that same $q$-cell, of three complete supported lower comparisons:
1. The old direct endpoint of the original [prime-facing upper-endpoint proof](https://github.com/MakiseKurisu816/goldbach-research/blob/main/papers/gpt-zl-binary-flat-main-prime-facing-upper-endpoints/README.md#original-high-cut-endpoint). On $[x,X]$ it uses total cap $\max(0.499,\min((1+x)/2,0.890625-1.5X,1.44784-4X)-0.0001)$, with the real outside-slot clipping and the two corresponding sets of support inequalities verified there.
2. The direct genuine marked cap $v_0(x)$ from the primary selected-prefix transfer, trimmed inward at the finite box. The full singleton square has strict margin and a residual with nonpositive linear lower index is assigned zero.
3. The genuine $q$-fixed Buchstab comparison: keep $q$ and open the cofactor twice, obtaining a lower, an upper with the next actual label $y$, and a lower with next actual $y,z$, with signs $+,-,+$ and $0<z<y<a\le x$. The first two small-cutoff terms use $v_0(x)$; their square tests hold since $v_0(0.227)>0.227+2a$. For the selected third term use $T_3$ on the true $x\le25/128$ boxes, with the same positive lower and fourth-descendant tests as above. Where that optional comparison is not selected, retain the direct rates. Comparing to $\Theta$ gives the direct reference ${\cal f}((\Theta-x)/a)/a$ less the third-level deficit integrated in $dy\,dz/(yz^2)$, plus only the genuine disjoint fourth-descendant gains. For each fixed $x$, the omitted small-$z$ tail is less than $0.00010$: $T_3-x-y\ge0.165795$, and the same delay bound gives the stated tail using $s>0.155/z$ and $\int_0^{.01}\log(a/z)\,dz<.04$.

This is a lower on the exact original cofactor count and does not require $q$ to be least. On each fine true $q$-cell the maximum lower rate is multiplied by the positive lower $b(X)$ and the lower reciprocal-prime harmonic $dx/X$, and no two candidate rates are added. The exact lower $L_b=0.222475183760803375933288$ follows. The score $b$ changes none of the actual marked selections or analytic support.

### 3.3. Positive deficits

Use Proposition 4.1 of Wang–Zhu–Song, with directed certificate (4.7). The genuine nonnegative fixed-rank product box price there is $6.78273257$ in units $C(N)X/\log N$ for its actual reflected prime remainder. Its Cartesian prime intervals have positive-power floors and fixed rank at most 11; real rank-2 boxes with both factors above $1/3$ are included. The corresponding normalized constant here is
$
                         K=6.78273257/2=3.391366285.
$
In (1) each $E_r$ is an actual nonnegative weight on such literal rank-2 or rank-4–6 product tuples. Use the true distinct-factor ordering, the compact original radial envelope, and fixed inner/outward Cartesian refinements; apply the same positive box bound to boundary collars before taking their mesh limit. This gives $[P,E_r]\le (K A_r+o(1))M$ for its outward native angular mass $A_r$. The compatible factorwise support and compact product normalization are also explained in the [public factorwise proof](https://github.com/MakiseKurisu816/goldbach-research/blob/main/papers/gpt-zl-binary-flat-native-factorwise-prime-product-transfer/README.md). There is no use of a short-cell version of the external proposition.

## 4. Directed angular prices and final arithmetic

The rank-2 angular price is the outward integral of $(\delta-C_5(x))_+/[x(1-x)]$ on $[a,1/2]$. For rank 4 or 5, fix outward boxes for the first $r-1$ increasingly ordered factors, with lower limits $\ell_i$ and widths $h_i$. The last actual factor is dependent. The real final order cuts the free rectangle by
$
 \sum_{i<r-1}x_i+2x_{r-1}\le1.
$
The elementary truncated-simplex volume is
$
 \frac1{2(r-1)!}\sum_{J\subset[1,r-1]}(-1)^{|J|}
    \left(1-\sum_{i<r-1}\ell_i-2\ell_{r-1}
                     -\sum_{i\in J}d_i h_i\right)_+^{r-1},
 \qquad d_i=1+1_{i=r-1}.
$
Divide this upper by the factorial of each equal-bin group to respect the true order: permuting an already ordered tuple preserves the cut except for the coefficient 2 on the last free coordinate, where assigning another member of its equal-bin group can only decrease that coordinate. The images lie disjointly inside the same clipped free rectangle up to boundaries. For rank 4, exactly the first three true marks can support a positive deficit, so clip their actual top bin at $c$. Let $\ell_r$ be the larger of the preceding lower angle and the lower endpoint imposed by the total sum. Then all $\ell_i\le x_i$, and expanding the positive product through degree 1 gives
$
 \prod x_i \ge \prod\ell_i\left(1+\frac{1-\sum_i\ell_i}{\ell_r}\right).
$
On rank 5 there is also a genuine score improvement: $-C_5'(x)>3$ on $[a,c]$, as checked exactly at the endpoints using monotonicity there. A label whose lower angle is below $c$ loses at least three times its move from that angle: this follows by differentiation below $c$, and if it crosses $c$ the mark vanishes while $C_5(c)-\delta>0.01$ and its full box move is at most $0.002$. The minimum total marked move is the nonnegative part of $1-\sum_i\ell_i$ less the allowed moves of the labels whose lower angle is already at least $c$. The code uses that guaranteed decrease only and then takes the positive part. These are true positive-angle envelopes, not changes of the original rank score.

At rank 6 all six true factors lie below $c$. Put $e_6=1-6a$. The genuine defect is $\sum_i C_5(x_i)-1-5\delta>0$ by convexity on this interval and symmetry. On the uniform simplex each $x_i=a+e_6 Z$ with $Z$ of Beta $(1,5)$ law, so $\mathbb E Z^j=5!j!/(5+j)!$. The density is at most $1/[a^5(a+e_6)]$, by the same positive-product expansion, and the sorted free volume is $e_6^5/(6!5!)$. This gives the stated exact directed upper $A_6$.

At scale $Q_*=10^{24}$, the resulting directed integers are:
$
 \begin{array}{c|r}
 B&3717755911803635716307513\\
 L_b&222475183760803375933288\\
 K&3391366285000000000000000\\
 A_2&111231668119332855093171\\
 A_4&1306366657732256356798\\
 A_5&943177284855548437193\\
 A_6&437856221826437627 .
 \end{array}
$
The two positive prices in (1) use the whole unmarked upper and the sum of actual rank deficits; the booked singleton uses its lower because of the minus sign. Round upward in $\lceil 83 B/100\rceil-L_b+\lceil K\sum_r A_r/Q_*\rceil$. This gives exactly $3248120064534775706549911$ at scale $Q_*$.

## 5. The independent angular center

The rank-2 part is $F(1/2)-F(a)$ with
$
 F(x)=12x^4-24x^3+14x^2-2x-2\log(1-x).
$
For rank 3 the density simplifies to $60(1-2\sum x_i^2)_+$ in the free coordinates $dx_1dx_2$. The physical-plane area element within $\sum x_i=1$ is $\sqrt3\,dx_1dx_2$; divide the complete symmetric triangle by 6 for its true sorted part. In polar coordinates about the planar center $(1/3,1/3,1/3)$, the quadratic is $1/3-2r^2$. Write $e=1-3a$, $d=e/\sqrt6$, and $r_0=1/\sqrt6$. Each of six congruent half-side sectors has radius $\min(d\sec\theta,r_0)$, $0\le\theta\le\pi/3$, with switch at $\theta=\arccos e$. Integrating $r^2/6-r^4/2$ and combining all six sectors gives
$
 I_3=\frac{5}{18\sqrt3}
  \left(e\sqrt{1-e^2}(5-2e^2)+3\arcsin e-\frac\pi2\right).
$
The companion code uses only directed positive log and arcsine series, integer square roots, and Machin's formula with alternate arctangent bounds. It gives $I_H=I_2+I_3\ge1683348317120422326519134/Q_*$. Subtracting this LOWER endpoint gives exactly $1564771747414353380030777/Q_*$ in the centered inequality. No probabilistic phase, different H, or mean over $N$ is used in this subtraction.

## Reproducing the finite arithmetic

The companion self-contained Node.js file may be saved as reproduce.js. No libraries are needed. Run its modes rough3, rough4, coupon, defects, and angular to reproduce the five stages; combine prints the exact final ledger from the published stage ticks, and all reruns every stage, asserts all ticks, and combines them. For the delay arrays use a suitable Node heap, e.g. the command node --max-old-space-size=2048 reproduce.js all. The three finite-dimensional cap/mass programs use directed BigInt arithmetic; Number is used only for bounded array indices and exact small integer box bookkeeping. The comparison is a sufficient upper bound on genuine objects, not an arithmetic substitute for the analytic hypotheses above.

## References

- Wang–Zhu–Song, [The $1+1.745928$ Bound in Goldbach's Problem via a Quadratic Refinement of Chen's Weight](https://arxiv.org/pdf/2612.04863v1), version 1, §2 normalization, §§3.2–3.3 and Lemma 3.12 supported marked transfer, §4 positive fixed-rank box bound and directed certificate.
- J. D. Lichtman, [Primes in arithmetic progressions to large moduli, and Goldbach beyond the square-root barrier](https://arxiv.org/pdf/2309.08522), Propositions 5.2 and 6.1 for the actual supported modulus convolutions, with the companion no-short cases as specified by the marked transfer.