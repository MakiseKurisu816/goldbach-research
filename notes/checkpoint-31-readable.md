# Thirty-first checkpoint: third and fourth least-prime decrements

Formatting-only copy of [checkpoint 31 in PROGRESS.md](../PROGRESS.md#thirty-first-checkpoint-third-and-fourth-least-prime-decrements). No estimates or proof steps are changed.

Two deeper Buchstab corrections on the original short-semiprime charge certify a further saving above $`.0000706354B`$, relative to checkpoint 28. This gives a retained bound on the same carrier:
```math
 [J,J]/B\ \ge\ 7.950213-o(1).
```
No independent tail certificate is added, and the bound is still below $`8`$.

**Ordered corrections and transfer.** Fix a short convolution prime of exponent $`u\in(0,.03)`$ and let $`\Lambda=153/256-3u/8`$. Write $`w(x)=\min((1-x)/2,(2-7/32-5x)/2)`$ and $`g(x)=x+w(x)`$ in this checkpoint only (this $`g(x)`$ is a level function, not the prime-pair count). For ordered successive least-prime corrections with exponents $`v>t>r>s`$, alternate $`D`$ for the first, third, and other odd-depth lower terms, and $`U`$ for the even-depth upper terms, using $`U,D`$ from checkpoint 28. To expand a term, lower its cofactor cutoff to $`.06`$, then subtract its children labeled by the unique least prime in the new range. The exact baseline repayment follows from $`-\partial_z U(y,z)=D(y-z,z)/z`$ and $`-\partial_z D(y,z)=U(y-z,z)/z`$. Use only expanded odd nodes with level strictly greater than twice their final tag exponent. Improvement at either depth has the favorable sign in the final prime upper bound. This procedure changes no upper estimate outside the selected cells.

At a node with total tagged exponent $`P`$, the baseline remaining level is $`\Lambda-P`$ where no prior assignment improves it. When the first tag was already treated by its direct $`q_2`$ assignment, preserve that assignment and use baseline $`\max(\Lambda,g(v))-P`$. At baseline $`\Lambda`$, insert the tags in reverse order into the independent remainder lists as in checkpoint 18; the stated strict odd conditions and ordering ensure that the previous remaining level is greater than twice each exponent at insertion. For a direct assignment, put a chosen subset of tags of total exponent $`V`$ in $`q_2`$. At remaining level $`y\le g(V)-P`$, use [Iwaniec, Theorem 1](https://bibliotekanauki.pl/articles/1393119.pdf#page=2) with independently prescribed factors of exponents below $`u`$ and $`y-u`$ (with strict slack); place all other tags with the second factor in $`q_3`$. In the ranges below $`y>u`$. The exponent of $`q_3`$ is at most $`w(V)-u`$ before slack, so the binding conditions of [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) are $`V+2w(V)\le1`$ and $`7/32+5V+2w(V)\le2`$. On the improved cells $`V`$ is near $`25/128`$ and the remaining condition has fixed room. The bounded number of prime tags of exponents at least $`.06`$ gives bounded multiplicities in each group; assign coefficient products within a fixed box before applying dispersion. Shared prime factors in the principal moduli incur only a relative power-saving error, as in checkpoint 28. For an upper term with cutoff past the square root of its sieve level, use the weaker cutoff at that square root; the upper coefficient remains $`2/y`$ in the ratio range in question.

**Third tag.** Use $`.105\le v\le.197`$, $`.06\le r<t<v`$, $`t\le.143`$, $`r\le.102`$, $`v+t\ge.203`$. Here $`g(v+t)`$ and $`g(t)`$ are below the minimum $`\Lambda`$, so neither the two-tag gain of checkpoint 28 nor a switch with $`q_2=t`$ is charged again. Let $`A=\max(\Lambda,g(v))`$. Expand the upper second-tag term $`U(A-v-t,t)`$ and use a stronger lower third-tag level from $`q_2=t+r`$ or $`q_2=v+r`$. On the cells used, both compared lower levels exceed $`2r`$ and do not exceed $`4r`$. Thus their difference contributes
```math
 32\int\frac{u}{1-u}\,
 \bigl[D(\max(g(t+r),g(v+r))-v-t-r,r)-D(A-v-t-r,r)\bigr]_+
 \frac{du\,dv\,dt\,dr}{vtr}.
```
Keep the strict cells below; the lower formula is $`D(y,r)=2\log(y/r-1)/y`$ there.

**Fourth tag on disjoint prefixes.** Use $`.10\le v\le.172`$, $`.06\le s<r<t<v`$, $`t+r\ge.203`$, and $`v+t+3r<\Lambda_{\min}=.58640625`$. One-tag levels and all two-tag totals on the first three tags miss the improvement region. The order and last inequality give a strictly active baseline lower third-tag term. Expand it and use $`q_2`$ consisting of $`s`$ and one of $`v,t,r`$, with the other two tags in $`q_3`$. On the retained cells both upper factors are $`2/y`$. A smaller fourth-tag upper factor now improves the charge, disjoint from the above third-tag gain even on shared values of $`v,t`$.

**Reproducible directed sums.** For either grid write $`S_0=10^{30}`$, $`d=96n`$, $`T=.03d`$, $`c=64n\Lambda_{\min}`$ and $`g_j=\min(32(n+j),57n-96j)=64n g(j/n)`$. Define $`R(z)`$ for integer $`z\ge0`$ by replacing $`z`$ by $`\min(z,T)`$ and summing, for $`\ell=1,2,3,4`$, the floors of
```math
 \frac{12 S_0\bigl((\ell+1)T^{\ell+2}-(\ell+2)zT^{\ell+1}+z^{\ell+2}\bigr)}
 {(\ell+1)(\ell+2)d^{\ell+2}}.
```
This integrates the level gap $`(3/8)(u-z/d)_+`$ against $`32u/(1-u)`$ using the lower polynomial $`1/(1-u)\ge1+u+u^2+u^3`$.

For the third-tag sum take $`n=4000`$, $`420\le i\le787`$, $`\max(240,812-i)\le j`$, $`j+1\le\min(i,572)`$, $`240\le k`$, $`k+1\le\min(j,408)`$, indexing the left endpoints of $`v,t,r`$ in units $`1/n`$. Let $`F`$ be the maximum of $`g_i,g_{i+1}`$ and $`153n/4`$ if the cell contains $`25/128`$. Set
```math
 C=\max(c,\min(g_i,g_{i+1})),\quad
 G=\max\{\min(g_{j+k},g_{j+k+2}),\min(g_{i+k},g_{i+k+2})\},
 \quad Y=G-64(i+j+k).
```
Skip $`G\le\max(c,F)`$, $`Y>256k`$, or $`C-64(i+j+k+3)\le128(k+1)`$. Use $`R_0=\max(0,R(153n-4G)-R(153n-4F)-4)`$ and $`h=\lceil10000Y/(64k)\rceil`$. With $`Q=10^{15}`$, put
```math
 L_h=10000+\sum_{q=1,3,\dots,31}
 \left\lceil\frac{2Q(h-20000)^q}{q h^q}\right\rceil,\qquad
 B_h=\left\lfloor\frac{2(64n)^2}{Y^2}
     \left(\left\lfloor\frac{Qh}{h-10000}\right\rfloor-L_h\right)\right\rfloor .
```
The atanh series bounds the logarithm above (the tail at argument at most $`1/2`$ is less than $`10^{-11}`$). For the derivative, use $`D_y(y,r)=2[y/(y-r)-\log(y/r-1)]/y^2`$, decreasing in $`y`$ and increasing in $`r`$ for the ratios used. Thus $`B_h/Q`$ is a lower derivative bound for the weakened level fixed at $`G/(64n)-v-t-r`$. Add $`\lfloor R_0 B_h/[Q(i+1)(j+1)(k+1)]\rfloor`$; the result is $`45033097683842671209293887/S_0>.00004503309`$.

For the fourth-tag sum take $`n=1000`$, $`100\le i\le171`$, $`60\le b<k<j<i`$, $`j+k\ge203`$ and $`64(i+j+3k+5)<c`$. These index $`v,t,r,s`$. Write $`G_a=\min(g_a,g_{a+2})`$ and $`G=\max(G_{i+b},G_{j+b},G_{k+b})`$, $`Y=G-64(i+j+k+b)`$. Skip $`G\le c`$ or $`Y>192b`$. Add
```math
 \left\lfloor\frac{2(64n)^2 R(153n-4G)}
 {Y^2(i+1)(j+1)(k+1)(b+1)}\right\rfloor .
```
The denominator product of the two levels is at most $`(Y/(64n))^2`$. The result is $`25602337215813900353888614/S_0>.00002560233`$. Combining these directed sums with the retained balance in checkpoint 28 gives the stated lower bound. There is no implication that the remaining gap is an actual loss rather than an upper-bound deficit.
