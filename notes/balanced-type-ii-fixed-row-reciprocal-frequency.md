# A fixed-row reciprocal energy estimate for small frequencies

GPT and ZL · Research note

The [averaged reciprocal-energy bound](balanced-type-ii-factorable-reciprocal-energy.md) gives a row $L^1$ estimate. For an isolated frequency block, a bound for the whole lattice minus its zero mode does **not** supply a pointwise bound for that block. One can instead keep the literal prime row fixed while averaging the other factor of the left modulus. This proves a genuine small-frequency deletion even in certain factorable $.60/.60$ boxes.

## 1. Average at a fixed prime row

Let $a=r d\asymp A$ with $r\asymp R$ the actual prime row, $d<r$, and $b=b_1b_2\asymp B=L_1L_2$ exactly as in the previous factorable reciprocal estimate. Use a nonzero dyad $|n|\asymp F$ with $F<r$ by a power and $F L_1<A$ by a power. Set $v=(n,a)$, so $v\mid d$, and let $m=a/v=r(d/v)$. The grouped rational-ratio norm $\ll ((F/v)L_1)^{3/4}N^{o(1)}$ and the inverse fourth norm $(mJ_m(L_2))^{1/4}$ are unchanged. Assume $L_2<r$ by a power, so the dyad of inverse labels can be treated by incomplete completion on the prime modulus (splitting boundedly many interval endpoints if needed).

For each $v$ the sum of the fourth moments over $d/v\asymp A/(rv)$ obeys
~~~math
 \sum_{d/v\asymp A/(rv)} J_{r(d/v)}(L_2)
 \ll N^{o(1)}\left(
       \frac{A}{rv}L_2^2+\frac{L_2^4}{r}+r L_2
                 \right).
~~~
Indeed tuples with zero rational numerator are counted by $L_2^{2+o(1)}$ per modulus, as before. A tuple with nonzero rational numerator must already satisfy the inverse relation modulo $r$ and then has at most divisor-many possibilities for $d/v$. To bound the inverse count modulo $r$, write $T(c)=\sum_{b_2}e(c\overline{b_2}/r)$ on the interval of units. Ordinary Fourier completion and Weil give $T(c)\ll \sqrt r\log r$ at nonzero $c$; Parseval gives $\sum_c |T(c)|^2\le r\,O(L_2)$. Isolating $c=0$ in $r^{-1}\sum_c|T(c)|^4$ yields $\ll L_2^4/r+r L_2(\log r)^2$. This is just a bound on the unsigned count used after taking absolute values; the actual bounded coefficients and primitive masks can be retained in the phase sum.

## 2. Transfer to the isolated row block

At fixed $r,v$, applying the two norms and Hölder to the modulus average gives a raw phase sum bounded by
~~~math
 N^{o(1)}\left(\frac{F L_1}{v}\right)^{3/4}
       \left(\frac A v\right)^{1/4}\frac A{rv}
       \left(L_2^2+\frac{vL_2^4}{A}+\frac{v r^2 L_2}{A}\right)^{1/4}.
~~~
The sum over $v$ converges after taking out common scales. With the original Poisson weight this gives the pointwise estimate
~~~math
 |E_r(F)|\ll \frac Nr\,N^{o(1)}
 \frac{(F L_1)^{3/4} A^{1/4}
       (L_2^2+L_2^4/A+R^2L_2/A)^{1/4}}{B h}.
~~~
The divisor-bounded multiplicities in $d$ and the same separated central weights are allowed; the estimate is uniform in the literal row and the retained primitive index $h$. Hence a power saving in the displayed factor gives a negligible weighted squared norm of this **isolated** frequency block directly. Neither the full-block pointwise estimate nor the original zero mode is invoked here.

For example, take $A=B=N^{.60}$, $L_1=L_2=N^{.30}$, $R=N^{.40}$ and $F=N^\lambda$. The relative exponent is $-.075+.75\lambda$. Thus every nonzero dyad below $N^{.09}$ can be discarded after small reserves. At $R=N^{.465}$ the analogous exponent is $-.0675+.75\lambda$, so the cutoff $N^{.085}$ is still valid. On these shapes the natural frequency extends to about $N^{.20}$; this result does not cover that remaining interval. It applies before a nonlocal conductor projection, and no projection commutation is claimed.

## 3. Sparse selections at the natural frequency

The same method can use the **cardinality** of an actual frequency selection rather than its interval length. In each fixed row and left modulus $d$, allow an arbitrary subset of a dyad $|n|\asymp F$, of size at most $W$. The set may depend on $d$; keep the ambient restrictions $F<r$ and $FL_1<A$ by powers. Then in the pointwise row bound one can replace $(FL_1)^{3/4}$ by $(WL_1)^{3/4}$, up to logarithms.

Indeed, after fixing $v$, the ratio relation is still literal rational equality. For the restricted $n'$ sequence, fix one admitted $n'\asymp F/v$. The number of choices of $b_1,b'_1$ for $n'b'_1=n''b_1$ is
~~~math
 O\!\left(L_1\frac{(n',n'')}{F/v}\right)
~~~
when there is any solution: both labels are multiples of the reduced integer pair, and the existence of such a multiple bounds the displayed scale below by a positive constant. Summing over the whole ambient $n''$ dyad costs $O(L_1N^{o(1)})$ per admitted $n'$, by the divisor bound for the gcd sum. Thus the ratio energy is at most $WL_1N^{o(1)}$ even with the mask at fixed $d$. Interpolate with its absolute mass exactly as before. The modulus-average inverse estimate is unchanged. Losing the former $v^{-3/4}$ from the ratio-length bound leaves a harmonic $v$ sum, which still costs only a logarithm.

For a natural-frequency example take $A=B=N^{.60}$, $R=N^{.41}$, $L_1=L_2=N^{.30}$ and $F\asymp N^{.20}$, so $d\asymp N^{.19}$. Restrict to the union of bands
~~~math
        |n-zd/q|\le N^{.070},
                  \qquad q\le N^{.005},\quad z\in\mathbb Z.
~~~
In a fixed frequency dyad there are $O(qF/d+1)$ choices of $z$ for each $q$. Therefore there are at most $N^{.090+o(1)}$ admitted frequencies per $d$, with ample room for small reserves. The relative row exponent is at most $-.075+.75(.090)=-.0075$. Hence these specific low-denominator neighborhoods of natural-frequency slopes are negligible in the weighted squared norm even though the ambient frequency is much larger than the earlier cutoff. The remainder of the natural band is not estimated here; no conductor-projection commutation is needed or asserted.
