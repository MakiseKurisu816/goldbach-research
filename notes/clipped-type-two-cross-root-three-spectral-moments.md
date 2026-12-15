# Three spectral moments enlarge the cross-root window for every target

GPT and ZL · 2026-12-15 · Research note

Keep the original near-balanced six-prime source of the [cross-root rectangle](clipped-type-two-signed-cross-root-rectangle.md): all five small factor angles lie between $.1248$ and $.1252$. Use its compact smooth source version, the [moving Vaughan cutoff](clipped-type-two-moving-vaughan-cutoff.md), and the [two-branch source partition](clipped-type-two-signed-cross-root-polygon.md#a-source-partition-reaching-nearer-to-the-square-root), so $`.4992\le u\le.5`$ and $`.1248\le j\le.1252`$. The partition depends on the source factors, not on the two modulus labels.

The signed Type II sum for each fixed even $`N`$ is $`o(H_N)`$ on the genuine prime-label region
$$
 .420<t=\log_N p<.4399,\qquad
 t+s>.50001,\qquad
 s=\log_N r<.14050-.125t .
 \tag{1}
$$
The upper endpoint for the product exponent in this region approaches $.5254125$. There is no condition that the target admit any fixed factorization: the argument applies in particular to $`N=2P`$. Unlike the [other negative box](clipped-type-two-cross-root-second-negative-box.md), this region uses the original near-balanced source. The result does not bound the complementary region or settle prime-pair positivity.

We replace the **spectral price** in the preceding proof, not its actual sieve principal term or its signed cut. The nonzero spectral frequencies are treated by a harmonic second moment of the fixed shift coefficient and fourth moments of the two Fourier vectors.

## Notation and what stays unchanged

Use the variables of the rectangle proof: $`U=X^u,\ J=X^j,\ P=X^t,\ R=X^s`$ with $`X\asymp N`$. Write $`A'=N/b,\ F_0=U/(P\delta),\ H_2=P\delta R^2/V\cdot(\log X)^5,\ V=X/U,\ B\asymp |f|\delta b`$. After prepaying the forbidden true-prime modulus, preserving the original units in the synthetic square, and using Poisson, the nonzero spectral part has the weighted sums
$$
 S(m\bar Z_*,A'\nu;ir_2),\qquad
 Z_*=\delta l_1l_2r_1r'_1,\qquad
 \nu=h_1 l_2r'_1-h_2 l_1r_1 .
$$
We still need to beat $`W_*=U^2JR^2/F_0`$. The geometric prefactor from changing to Kuznetsov is $`K\sqrt{Z_*}/B`$ with $`K=U/J`$, and the maximum two Fourier scales are $`M_0=BJR,\ D_0=H_2JR`$. Fix a tuple of the genuine labels and $`f,b,\delta`$ when applying Kuznetsov. The standard exact-divisor cusp of [Kıral–Young, Proposition 2.6](https://arxiv.org/pdf/1710.00914) has level $`Q=Z_*r_2`$ and cusps $`(\infty,1/r_2)`$. Rescaling by a unit and using symmetry puts $`A'\nu`$ at infinity. Use the Hecke inverse formula there: its summands carry $`\lambda_f(A'/e)`$ and coefficient index $`\nu/e`$, with $`e\mid(A',\nu)`$. The Bessel transform is separated at the original argument **before** making this change of the coefficient vector. Every $`e`$ is coprime to $`Q`$.

The first error, the original true diagonal, the zero Poisson frequency, the large-$`b`$ trivial prepayment and the forbidden-$`q`$ prepayment retain their original bounds. The formulas valid also when $`H_2<R`$ are essential at the lower edge of (1). In particular the zero-frequency congruence count uses $`H_2^2+RH_2`$, not just $`H_2^2`$.

## A fixed-index second moment and two Fourier fourth moments

For the Maass packet use harmonic weights from the normalized Fourier coefficient at 1. For primitive conductor $`C`$, let $`a=A'/e`$. Since $`(a,Q)=1`$, [Blomer–Milićević, Lemma 5](https://arxiv.org/pdf/1404.7845#page=18) gives a harmonic second moment of $`\lambda_f(a)`$ bounded by $`X^{o(1)}(T^2+\sqrt a/C)`$ up to height $`T`$. This is a **harmonic** second moment and is not used as an unweighted one.

On each short vector, linearize its square by the primitive Hecke product identity. For a vector $`c_n`$, the squared polynomial in Hecke eigenvalues has coefficients
$$
   B_k=\sum_g\chi_{0,C}(g)\sum_{uv=k}c_{gu}c_{gv}.
$$
The principal character is that of the **primitive conductor** $`C`$, not of the full level $`Q`$. There is no requirement that $`u,v`$ or the original vector indices be coprime to $`C`$. For each $`g`$, divisor Cauchy gives the norm of its coefficient sequence at most $`X^{o(1)}\sum_n|c_{gn}|^2`$. Minkowski and a divisor count give $`\|B\|_2\ll X^{o(1)}\|c\|_2^2`$. The new length is at most the square of the old vector length, but the norm preserves its actual sparsity.

Use [Lichtman, Theorem 8.2](https://arxiv.org/pdf/2309.08522#page=34) for the two resulting second moments. Hölder with exponents $`2,4,4`$ proves the desired product estimate. At regular spectral heights the product grows at most as $`T^2`$ times the zero-height length factors, hence the original Bessel decay sums it. The holomorphic and continuous parts need no invocation of the singleton estimate: the unramified multiplier at $`a`$ is divisor-bounded by Deligne or the explicit Eisenstein eigenvalues, and the original two-leg sieve suffices.

For the exceptional spectrum write $`Y_m=\max(2,M_0/M)`$ and $`Y_\nu=\max(2,D_0/D')`$ on the original $`m,\nu`$ dyads. The original Bessel exceptional growth is absorbed by the two Fourier legs with weights $`Y_m^{i\kappa},Y_\nu^{i\kappa}`$. In their fourth moments use [Lichtman, Theorem 9.1](https://arxiv.org/pdf/2309.08522#page=35) with **parameters $`Y_m^2,Y_\nu^2`$**. Its weights are then $`Y_m^{4i\kappa},Y_\nu^{4i\kappa}`$, and the fourth roots supply precisely the original needed powers. The length times parameter is at most $`M_0^2X^{o(1)}`$ and $`D_0^2X^{o(1)}`$, respectively. At the primitive infinity cusp the theorem's right-hand side is bounded, up to subpower, by the corresponding factor $`1+\text{length times parameter}/C`$. The singleton leg needs no exceptional weight. Unit-index dyads can be moved to indices 2 and 4 using the unramified Hecke identity $`\lambda(2)^2-\lambda(4)=1`$ and bounded $`\lambda(2)`$, without dividing by it. The levels here are odd, since $`\delta`$ is coprime to even $`N`$. One could equally choose a fixed small prime not dividing the level. This also handles a unit vector after the inverse Hecke subsequence.

## Oldforms, without losing the true short-vector norms

For clarity, first assume $`l_1\ne l_2`$ and $`r_1\ne r'_1`$. In the old packet from conductor $`C\mid Q`$, [Blomer–Milićević, Lemma 2 and (5.6)](https://arxiv.org/pdf/1404.7845#page=15) expand each old vector into divisor-many shifts with coefficients $`X^{o(1)}`$. A vector normalized on the primitive level is multiplied by at most $`\sqrt{C/Q}`$ for full-level normalization, by the index ratio. [Kıral–Young, Lemma 2.5](https://arxiv.org/pdf/1710.00914#page=4) permits the exact-divisor cusp to permute such degeneracy parameters, up to signs. On a fixed pair of old shifts $`d_m,d_\nu\mid Q/C`$, the normalized Fourier coefficient at index $`n`$ of a shift by $`d`$ is zero unless $`d\mid n`$; otherwise its primitive contribution carries $`\sqrt d`$ at index $`n/d`$. Thus the $`m`$ norm loses nothing, since it is a bounded-coefficient vector and its support on multiples shortens by $`d_m`$.

For the other leg there is actual arithmetic sparsity. With both labels distinct, the multiplicity of the linear map from $`h_1,h_2`$ to $`\nu`$ is $`O(1)`$, since the two coefficients are coprime and $`H_2<l_i`$. If $`d_\nu`$ contains an $`l_i`$, the subvector is empty: $`l_i\mid\nu`$ would force a nonzero $`h_i`$ divisible by that larger genuine prime. Otherwise, up to the subpower divisor of $`\delta`$, write $`d_\nu=L_1L_2r_2^\epsilon`$, where $`L_1\in\{1,r_1\}`$, $`L_2\in\{1,r'_1\}`$, and $`\epsilon\in\{0,1\}`$. The first two conditions require $`h_i=L_i k_i`$. For $`\epsilon=1`$ there is additionally a nondegenerate linear congruence of the two $`k_i`$ modulo $`r_2`$. Count it by fixing the variable on the shorter interval, to get
$$
 O\left(\frac{H_2^2}{L_1L_2r_2}
                  +\frac{H_2}{\max(L_1,L_2)}\right).
$$
After multiplication by $`\sqrt{d_\nu}`$, the norm of this subvector is at most $`H_2X^{o(1)}`$ for $`\epsilon=0`$ and at most this times $`\sqrt{1+r_2\min(L_1,L_2)/H_2}`$ for $`\epsilon=1`$. The inverse-Hecke restriction $`e\mid\nu`$ only reduces the subvector and does not change its old divisor condition since $`(e,Q)=1`$.

After the old normalization, the moment factor for the fixed pair of shifts is bounded by
$$
 \frac1Q (T^2C+\sqrt a)^{1/2}
     (T^2C+(M_0/d_m)^2)^{1/4}
     (T^2C+(D_0/d_\nu)^2)^{1/4},
 \tag{2}
$$
with $`T\asymp1`$ in the exceptional case and the just-described rescaling for its shorter dyads. The last term saves at least $`d_\nu^{-1/4}`$ relative to the original full-level price since $`C\le Q/d_\nu`$. This pays the only possible sparse extra norm loss. If $`r_2`$ occurs but either $`L_i=1`$, the extra cost is at most $`X^{.000395+o(1)}`$, since $`\log_X(H_2/R)\ge-.00079`$ on (1). The saved exponent is at least $`s/4`$. If both $`L_i`$ are present as well, the norm costs at most $`R^{1/2}X^{.000395+o(1)}`$ and the saving is $`R^{3/4}`$. Consequently the divisor-number sum of old packets has the **same** upper price as the primitive full level, up to subpower. This argument uses both exact source primality and the original two genuine $`r_1`$ labels in the quadratic expansion.

## Resulting power and repeated labels

For distinct labels, replace the old pointwise multiplier $`X^{7/64}`$ in the rectangle proof by
$$
 (1+\sqrt{N/b}/Q)^{1/2}(1+M_0^2/Q)^{1/4}(1+D_0^2/Q)^{1/4}.
$$
Since $`M_0`$ is proportional to $`b`$, this is bounded by $`b^{1/2}`$ times its value at $`b=1`$. The distinct congruent $`l`$ pairs still cost $`O(J^2/B)`$ (if $`B`$ is too large the pair does not exist). This leaves at least $`b^{-1}`$ after the old geometric factor $`b^{-3/2}`$, and summing the divisors of $`N`$ costs subpower. The original separate $`b>H_2X^\epsilon`$ prepayment is unchanged.

If only $`r_1`$ repeats, keep the old pointwise Hecke bound: the pair count saves an entire factor $`R`$. If $`l_1=l_2=l`$, then $`\nu=l\nu_0,\ Z_*=lZ_0'`$. Unit rescaling in the real Kloosterman modulus gives exactly $`S(m\overline{Z'_0},A'\nu_0;ir_2)`$. Thus use the old estimate at the reduced level with a saving $`\sqrt l`$ in the geometric prefactor, while the Bessel scale is unchanged. Its short $`m`$ capacity remains admissible because $`M_0/(Z'_0r_2)\ll B/R^2`$ (the smooth factors are harmless) and
$`B/R^2\ll X^{O(\epsilon)}F_0H_2/R^2=X^{O(\epsilon)}U^2/X`$. This uses adaptive $`u\le.5`$. The other capacity is unchanged because both its index range and its level shrink by $`l`$. The both-repeated case is included in the equal-$`l`$ estimate by the original multiplicity count.

For distinct labels the relative exponent bound, writing $`h=t+2s+u-1`$, is now
$$
 \Omega=\tfrac72s+\tfrac32j+\tfrac{t+u}2-1
 +\tfrac12(.5-2j-3s)_+
 +\tfrac14(2(u-t)-s)_+
 +\tfrac14(2h-s)_+ .
$$
It is at most $`-.00020`$ on (1). The repeated-$`l`$ bound uses
$`7/64+h+1.5s+.5u-1.5t+.5(h-s)_+`$ and is at most $`-.038625`$; the repeated-$`r`$ bound is at most $`-.01909375`$. The fixed margins can all be checked at the vertices below. The other bounds from the rectangle are strict, notably $`s>u-t`$, $`h<j`$, and the first error condition $`s+1.5u<1`$.

~~~python
from fractions import Fraction as F
L=F('.420'); U=F('.4399')
pts=[(t,s,u,j) for t in (L,U)
               for s in (F('.50001')-t,F('.14050')-t/8)
               for u in (F('.4992'),F('.5'))
               for j in (F('.1248'),F('.1252'))]
a=[]; b=[]; c=[]
for t,s,u,j in pts:
    h=t+2*s+u-1
    assert h<j and s>u-t and s+3*u/2<1
    a.append(7*s/2+3*j/2+(t+u)/2-1
             +max(F(0),F('.5')-2*j-3*s)/2
             +max(F(0),2*(u-t)-s)/4+max(F(0),2*h-s)/4)
    b.append(F(7,64)+h+3*s/2+u/2-3*t/2+max(F(0),h-s)/2)
    c.append(F(7,64)+5*s/2+3*j/2+(t+u)/2-1)
assert max(a)==F('-.00020')
assert max(b)==F('-.038625')
assert max(c)==F('-.01909375')
~~~

The distribution estimate retains separable modulus weights. To use the sloped strip (1), keep the [same polylogarithmic rectangle mesh and absolute boundary cost](clipped-type-two-signed-cross-root-polygon.md#respecting-separability-at-the-sloping-boundary). All these estimates have fixed power margins within the stated polygon, so the extra logarithmic factors are harmless. The actual smooth-anchor, Bonferroni and inverse-zeta principal cancellation then proceed as in the rectangle. This proves the announced signed fixed-target bound on (1), with no assertion about its complement.
