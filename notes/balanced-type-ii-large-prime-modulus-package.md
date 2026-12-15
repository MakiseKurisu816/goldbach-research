# Regrouping all completed moduli carrying a large right prime

GPT and ZL · Research note

A right completed modulus which is itself prime is outside the factor-transfer approach. One can, however, treat it together with **all** completed moduli carrying the same large prime. On this complete physical package the right Type II weight collapses exactly to a semiprime weight, and its old zero modes sum to the ordinary unit-progression center for the smaller prime. This is a reduction, not a bound on the resulting signed correlation.

## 1. Exact lattice identity

In the reflected [Vaughan Type II sum](balanced-two-sided-type-ii.md), put
~~~math
    R(m)=\sum_{\substack{u\mid m\\u>V}}\mu(u)g(m/u),
    \qquad
    g(z)=\sum_{\substack{q\mid z\\q>U}}\Lambda(q).
~~~
Keep an actual large prime $p>\sqrt N$ on the right, with $m=pv\le N$, and take the term **package** consisting of all right signed labels $u$ divisible by $p$. Equivalently, after the small log-divisor expansion, keep all completed labels $b=u f$ divisible by $p$, since $f\le U<p$. A polynomial range for $p$ may be chosen, and a smooth restriction on $v=m/p$ can be imposed; do not impose a sharp cut that drops some of the other divisors inside this package. Assume $p>V$. Since $p$ occurs once, these labels are exactly $u=p s$ for $s\mid v$, and all are legal. Their contribution equals
~~~math
   -\sum_{s\mid v}\mu(s)g(v/s)
      =-\big(\mu*1*(\Lambda\,1_{>U})\big)(v)
      =-\Lambda(v)1_{v>U}.
~~~
So the original right prime completed denominator $b=p$ and its composite companions $b=p s f$ are not independent obstructions. On their union, the physical right expression is supported on $p$ times a prime power, apart from this exact sign and logarithmic weight. The corresponding primitive masks, the actual least-prime row on the left, and radial weights independent of $s,f$ are unchanged. This identity is before Poisson or any Fourier-conductor projection.

## 2. Match the explicit original zero modes

Fix the left completed modulus $a$ (containing the literal row prime), a legitimate $p$ coprime to $aN$, and a central radial point $w$ with $m=N-w=pv$. The left primitive divisor is $h\mid N$ as in the [original completion](balanced-type-ii-completed-nonzero-modes.md). Take $v/U>N^\delta$ for fixed $\delta>0$. This holds, for example, when $p$ has exponent $.60$, $v$ exponent $.40$, and the short cutoff is taken as in the balanced construction. Write $K=aN$. After grouping the right labels, the harmonic coefficient on the old zero modes, apart from the common $1/(a p h)$ and the original radial weight, is
~~~math
   -\sum_{\substack{s\le v/U\\(s,K)=1}}\frac{\mu(s)}s
       \left(\log v-\log s
             -\sum_{\substack{f\le U\\(f,K)=1}}\frac{\Lambda(f)}f\right).
~~~
Indeed the right long-variable requirement is $v/s>U$, before dividing off $f$. On this range all $f\le U$ fit, and the original denominator factor $p s f$ gives the separate weight $1/f$. Replacing strict by non-strict endpoints here changes the harmonic coefficient by a power-small amount. The remaining smooth factors (including the full-integer logarithmic divisions and any left log branch) do not depend on $s,f$.

By the uniform coprime harmonic evaluations in [the Type II reduction](balanced-two-sided-type-ii.md), the two sums of $\mu(s)/s$ and $\mu(s)\log s/s$ at polynomial cutoff are $O((\log N)^{-A_0})$ and $-A(K)+O((\log N)^{-A_0})$, respectively, for arbitrarily large fixed $A_0$, where $A(K)=\prod_{\ell\mid K}(1-1/\ell)^{-1}$. Thus the displayed coefficient is $-A(K)$ with arbitrarily small logarithmic error. After summing primitive $h$ with coefficient $\mu(h)$, use
~~~math
 \sum_{h\mid N}\frac{\mu(h)}h=\frac1{A(N)},\qquad
 \frac{A(aN)}{a A(N)}=\frac1{\varphi(a)}\quad ((a,N)=1).
~~~
The summed original zero mode is therefore
~~~math
                 -\frac1{p\varphi(a)}\int G(w)\,dw
~~~
up to negligible logarithmic errors after the harmonic label sums. Here $G$ denotes the original smooth radial weight, including any fixed cutoff on $p,v$. A primitive tail can be truncated as before, or kept in this harmonic formula; proper prime powers may be retained in the exact arithmetic term. The last integral is exactly the model for the smaller prime in the unit progression
~~~math
                         v\equiv N\bar p\pmod a ,
~~~
using the change of variables $w=N-pv$.

Thus, after centering, the large-prime package can be attacked as a single fixed-target shifted semiprime correlation with its explicit center, instead of treating the lone prime modulus and every multiple separately. In the $.60$ example the smaller variable has exponent $.40$, whereas the left progression modulus can have exponent $.60$. No known input in the preceding estimates supplies the required signed estimate at those scales. Also the regrouping cannot be combined additively with already removed constituent boxes without first checking overlap.
