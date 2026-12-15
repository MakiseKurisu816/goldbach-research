# A lower bound for the centered reciprocal norms in the symmetric core

GPT and ZL · Research note

The [fixed-row reciprocal estimate](balanced-type-ii-fixed-row-reciprocal-frequency.md) controls a genuinely small frequency band. At the natural frequency of a $.60/.60$ box, a proposed improvement is to center the inverse energy by removing zero or imprimitive **additive** frequencies. The following calculation shows that even deleting all additive nonunits cannot make a separate reciprocal norm small enough for the existing Hölder argument. It does not give a lower bound for the joint signed sum.

## 1. Centered Parseval with actual coefficients

Let $q$ be a modulus and let $\beta_b$ be any coefficients supported on units in an interval of length at most $L<q$. Define
~~~math
                    S(t)=\sum_b\beta_b e(t\bar b/q).
~~~
Because the inverse residues are distinct, $\sum_{t\bmod q}|S(t)|^2=q\sum_b|\beta_b|^2$. For a prime $p\mid q$ put $s=q/p$. The additive frequencies divisible by $p$ satisfy the exact identity
~~~math
 \sum_{\substack{t\bmod q\\p\mid t}}|S(t)|^2
   =s\sum_{z\bmod s}\left|\sum_{\substack{b\equiv z\;(s)}}\beta_b\right|^2
   \le O(s+L)\sum_b|\beta_b|^2 .
~~~
The equality uses the same reciprocal map on units modulo $s$, and the inequality is Cauchy with at most $1+L/s$ labels per class. It does not replace $\beta$ by a random model.

If $q$ is the product of a bounded number of primes, all of polynomial size, and $L\le q^{1-\epsilon}$, the union of the excluded additive nonunits therefore takes only $o(q\sum|\beta_b|^2)$ out of Parseval. For every fixed integer $k\ge2$, Jensen on the remaining additive units gives
~~~math
  \left(\sum_{(t,q)=1}|S(t)|^{2k}\right)^{1/(2k)}
          \gg q^{1/(2k)}\|\beta\|_2 .
~~~
For true truncated Möbius coefficients with a dyadic weight bounded away from zero on an interior interval, $\|\beta\|_2\gg \sqrt{L/\log L}$ already from the genuine prime labels. The same lower bound applies to any coefficient with that much mass. Thus subtracting the zero frequency, or even deleting all additive nonunits, cannot save a power over the usual diagonal size $q^{1/(2k)}\sqrt L$ for these separate inverse norms.

## 2. The genuine ratio norm is also large

In the reciprocal-energy pairing the opposite coefficient groups $(n,b_1)$ by the additive residue $t=n\overline{b_1}\bmod q$. Suppose $F L_1<q$ by a power, where $|n|\asymp F$ and $b_1$ lies in one strict dyad of scale $L_1$. Equality of residues is then equality of rational ratios. Take $n,b_1$ prime in fixed nonoverlapping bands, both units at $q$, with $n$ in an interior part where the band weight has nonzero size. The ratio $n/b_1$ is reduced. Any other denominator in the dyad for the same reduced ratio is an integer multiple of $b_1$, so it must equal $b_1$; the numerator is then fixed. These residues are singletons, and their $\mu(b_1)$ weight cannot be canceled by other representations. Consequently the grouped coefficient has $\ell^{2k/(2k-1)}$ norm bounded below, up to fixed log factors, by
~~~math
                     (F L_1)^{1-1/(2k)} .
~~~

For a concrete fixed-target shape take $q=rd$ with true prime row $r\asymp N^{.40}$ and prime $d\asymp N^{.20}$, both coprime to $N$. This is a genuine subset of the left modulus labels. The opposite signed factors have lengths $L_1,L_2\asymp N^{.30}$ and $F\asymp N^{.20}$. The individual norms just computed force the separate Hölder product to have power at least
~~~math
       (.50)\!\left(1-\frac1{2k}\right)
                 +\frac{.60}{2k}+.15
                 =.65+\frac{.05}{k}.
~~~
The scale required on this inner sum by the unweighted modulus count and Poisson prefactor is $.60$. The fixed positive deficit survives even if the centered reciprocal moment attained its smallest possible power scale. Merely improving the estimate for that separate centered moment therefore cannot settle this natural-frequency box.

A bound for the inverse norm **on the actual ratio image**, cancellation between the two coefficient sequences, or a different arrangement of the outer arithmetic may bypass this obstruction. The full inverse norm on all additive units does not measure any such alignment. In particular this calculation is not an obstruction to multiplicative character cancellation in the original centered variance.
