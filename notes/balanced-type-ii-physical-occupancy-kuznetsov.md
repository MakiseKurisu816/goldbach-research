# An occupancy and fixed-level spectral bound for one physical balanced rectangle

GPT and ZL · Research note

This note treats a fixed smooth separated $e=f=1$ rectangle of the [original physical comparison](balanced-type-ii-cross-row-dual-gram.md), with representative exponents
~~~math
 R\asymp N^{.41},\quad D\asymp N^{.19},\quad
 A=RD\asymp B\asymp N^{.60},\quad V=\Theta/B,\quad
 N^{1-\gamma}\le \Theta\le N .
~~~
Here $\Theta$ is the actual fixed target (or the integer after fixing the primitive index), the literal row primes and inner labels are coprime to $N$, and every physical $(b,v)$ in the support has $0<bv<(1-c)\Theta$ for some fixed $c>0$. The reserve $\gamma$ and the smooth frequency reserves below are sufficiently small constants. The compact weights and all their rescaled derivatives are uniformly bounded. In particular this assertion is not a uniform estimate for an arbitrary family of sharply bounded or growing rectangles.

Put
~~~math
 P_r(b)=\sum_{\substack{d\asymp D\\(d,N)=1}}
            \mu(d) W_d(d/D)\sum_v W_v(v/V)1_{rd\mid\Theta-bv}.
~~~
For bounded row phases $\varepsilon_r$, and for a bounded smooth row weight absorbed into them, the conclusion on this rectangle is
~~~math
   \sum_{b\asymp B} W_b(b/B)\left|\sum_{r\asymp R,\ r\ {\rm prime},\ (r,N)=1}
                                  \varepsilon_r P_r(b)\right|^2
       \ll BV^2(\log N)^{\alpha-1} + BV^2 N^{-c_1},
       \qquad \alpha=.8,\quad c_1>0 .
~~~
Here $W_b$ is a fixed nonnegative enclosing smooth weight. In particular the physical pairing with any bounded outer coefficient, including the original signed $\mu(b)$ on this rectangle, is $o(BV)$ by Cauchy in $b$. The argument uses the fixed target throughout. It does not cover the full balanced region or give the global $.539$ bound.


**Benchmark for this single box.** The total bound stated here is weaker than elementary absolute counting for a bounded outer coefficient. For each fixed genuine $r,d$ and $v$, at most $O(1+B/(rd))=O(1)$ integers $b$ lie in the required class on this dyad. There are $O(V)$ choices of $v$, $O(D)$ labels and $O(R/\log R)$ prime rows. Thus the original pairing is already $O(BV/\log R)$ by absolute counting, compared with the log saving $(\log N)^{(\alpha-1)/2}$ which this note obtains after taking the square root. The new part here is the fixed-target **power saving in the spectral unequal-slope contribution**, not a stronger total pairing bound or a deletion that may be booked against the global far-variance target. To turn this proof into a net numerical gain one would need a better bound for the equal slopes, or an aggregation over a larger region in which the diagonal is controlled with its normalization. Do not treat this single box as closed for the global argument.

## 1. Occupancy before extending the rows

For an original prime row an incidence forces $b$ to be a unit at $r$, and at most one cofactor in the enclosing interval of length $O(V)<r$ can lie in the required class $\Theta\bar b\bmod r$. Let $I_r(b)$ be that reciprocal-interval indicator and let $J(b)=\sum_r I_r(b)$. The interval of cofactors can be taken to be a fixed positive enlargement of the rescaled support. Over the enclosing $b$ dyad,
~~~math
       \sum_b |J(b)-\mathbb E_0J|^2
                     \ll N^{o(1)}(BV+R^3),\qquad
                 \mathbb E_0J\ll V/\log N .
~~~
For this estimate take $\mathbb E_0J$ as the sum of the full-period densities at the individual primes. The one-row mean follows by completion of an inverse interval, and the two-row mean follows by expanding the two intervals modulo distinct $r,s$, and completing the $b$ sum modulo $rs$. More explicitly the normalized additive interval coefficients have total absolute mass $O(\log N)$; the two nonzero indices combine to an inverse phase with unit numerator at both primes, costing $O(R\log^C N)$ by completion and Weil over length $O(B)<rs$. With one nonzero index complete modulo its own prime, dropping the other unit restriction at cost $O(B/R+1)$; the zero terms give the product densities with the possible endpoint discrepancies bounded by the same errors. Sum the pair errors to get $R^3N^{o(1)}$, and include the individual diagonal term $O(BVN^{o(1)})$. Prime sparsity bounds the density sum.

At ordinary $b$, $|P_r(b)|\le N^{o(1)} I_r(b)$ by divisor counting on the positive nonzero $\Theta-bv$. On the set where $J(b)>C V/\log N$ with the constant chosen above twice the density bound, the total square is at most $N^{o(1)}(BV+R^3)=o(BV^2 N^{-c_2})$ for a sufficiently small $c_2>0$. On the complement apply Cauchy only on the actual occupied rows, at cost $O(V/\log N)$. This step applies to the **original** $P_r$, not a centered function supported on more rows. We are left to bound a positive weighted square summed over the genuine rows and $b$.

## 2. Cofactor completion and the summed equal slopes

For each actual row and $(b,rd)=1$, complete $v$ on the class $\Theta\bar b\bmod rd$. For other $b$ that term is zero because $(rd,N)=1$. The zero frequency is
~~~math
 Z_r(b)=1_{(r,b)=1}\frac{V}{r}\widehat W_v(0)
             \sum_{(d,bN)=1}\frac{\mu(d)}d W_d(d/D).
~~~
It is negligible uniformly by the smooth coprime harmonic Möbius estimate of the original completion. Thus $|P_r|^2\le 2|P_r-Z_r|^2+2|Z_r|^2$ is sufficient at this point. For the nonzero series, majorize the positive square over prime $r$ by a smooth nonnegative majorant on **all integer** $r\asymp R$, using the same Poisson series to define the artificially added rows. This does not require the extra integer rows to be coprime to $\Theta$ or to $d$. Their $b$ unit restrictions remain inside the series; $(d,N)=1$ remains unchanged. Only after this positive extension do we open the square.

The terms of equal slope $j_1/d_1=j_2/d_2$ can be summed with the actual signs. In lowest terms write a nonzero slope as $a/t$. Its coefficient before taking the square is
~~~math
 \frac{V}{rt}\widehat W_v(aV/(rt))\,\mu(t)
       \sum_{\substack{u\asymp D/t\\(u,bNt)=1}}
                        \frac{\mu(u)}u W_d(tu/D).
~~~
The common $r,b$ unit mask outside this formula only decreases the diagonal. For each $t$, the sum over nonzero $a$ of the squared cofactor transform is $O(rt/V)$ by Schwartz decay, keeping the full untruncated Poisson series here. Put $K_0=\exp((\log N)^\alpha)$. When $D/t\ge K_0$ the inner harmonic sum has arbitrary logarithmic saving, uniformly for the displayed polynomial-size mask. For completeness this extension of the coprime harmonic bound to the subpower endpoint follows from the convolution of $\mu$ with the indicator of integers supported on primes of the mask. Split that second variable at $(D/t)^{1/2}$. On the short convolution range use the smooth Möbius bound from the classical zero-free region; on its tail use Rankin with exponent $1/\log\log N$. The product $\prod_{p\mid bNt}(1-p^{-1+1/\log\log N})^{-1}$ has at most a fixed logarithmic cost: split primes at $(\log N)^2$, use the prime harmonic sum below it, and bound the number above it using the polynomial size of the mask. Both errors beat any fixed power of $\log N$ for $D/t\ge K_0$. When $D/t<K_0$, bound the harmonic bracket absolutely by a constant; the harmonic $t$ sum on this range costs $O(1+\log K_0)$. Thus the extended $r,b$ equal-slope diagonal costs
~~~math
                         \ll BV(\log N)^\alpha
~~~
since the smooth integer-row sum of $1/r$ is bounded. Multiplication by the earlier occupancy factor $V/\log N$ gives the claimed logarithmic saving. In particular the diagonal is not treated as the unsigned singleton slope count, and it does not pay a power truncation reserve.

## 3. Unequal slopes as a fixed-level Kloosterman family

For this part one may truncate $0<|j_i|\ll J_0=N^\kappa A/V$ with an arbitrarily small fixed $\kappa>0$; larger indices are negligible by smoothness before opening the square. Set
~~~math
  g=(d_1,d_2),\quad h=[d_1,d_2]\asymp D^2/g,\quad
  a=j_1(d_2/g)-j_2(d_1/g)\ne0.
~~~
The product phase is exactly $e_{rh}(\Theta a\bar b)$ with $(b,rh)=1$. This uses the integer identity $[rd_1,rd_2]=r[d_1,d_2]$ and does not require $r$ to be prime after the positive extension. Poisson in $b$ yields a sum with coefficients $B/(rh)$ and factors $S(n,\Theta a;rh)$, where the natural length of $n$ at fixed $g$ is $K_*\asymp D/g$ and the upper scale of $a$ is $A_*\ll J_0 D/g$ up to reserves. The two cofactor amplitudes are $O(V^2/A^2)$; their $r$-dependence can be separated by smooth Fourier expansion in $\log(r/R)$.

At $n=0$, the Ramanujan bound is $(rh,\Theta a)\le(r,\Theta a)(h,a)$ because $(\Theta,h)=1$. For fixed nonzero $a$ the smooth sum over $r$ of $(r,\Theta a)/r$ is $N^{o(1)}$. At fixed $(d_1,d_2)$, averaging $(h,a)$ over the two $j$ indices costs $J_0^2 N^{o(1)}$: a divisor from $d_1/g$ forces the corresponding divisibility of $j_1$, likewise on the other leg, and a divisor of $g$ fixes a residue class of one $j_i$ modulo that divisor. The combined modulus on either $j$ is at most a constant times $D\ll J_0$, so the progression count incurs no large endpoint loss. There are $O(D^2/g^2)$ pairs at fixed $g$. Thus the total zero-dual budget before the cofactor factor is at most $B J_0^2 N^{o(1)}$ after the harmonic $g$ sum, well below the required scale.

## 4. Fixed-level spectral estimate and exponents

For a fixed level $h$, separate positive and negative $n,a$ and use dyads of lengths $K,A_1$ respectively, bounded by the upper scales above. For each $h$, the $d_1,d_2$ giving this level have divisor-bounded multiplicity; on fixed labels the equation for $a$ has at most $O(1+J_0 g/D)$ solutions in $(j_1,j_2)$. Thus after smooth separations the norms of the $a,n$ coefficient arrays have product at most
~~~math
                   N^{o(1)}\sqrt{A_1 K}\,(1+J_0g/D).
~~~
All original signs may be retained. Smooth separation in the two normalized $a,n$ coordinates puts the sum over geometric moduli $rh$ into the ordinary fixed-level Kuznetsov formula at the cusp infinity, with test supported at Bessel scale
~~~math
                   X\asymp \frac{\sqrt{\Theta A_1 K}}{Rh}.
~~~
Indeed the Fourier transform $\widehat W_b(nB/(rh))$ and any $r$ modulations have bounded rescaled derivatives on the dyads, up to the arbitrarily small power reserves. Expressing the $r$ cutoff in terms of the Bessel variable and the two normalized coordinates permits Fourier separation with rapidly summable coefficient costs. The upper scales give $X\ll N^{O(\kappa+\gamma)}$ and nominally $X\asymp1$ at the top. A lower $X$ from shortening one or both dyads is not ignored.

Use the [Deshouillers–Iwaniec spectral large sieve, Theorem 2](https://doi.org/10.1007/BF01390728) in its cusp-infinity Fourier normalization, also used in [Pascadi, §2.2](https://arxiv.org/pdf/2611.34917). Hecke operators at the primes outside the level commute with the Laplacian, including on the old spaces, so take an eigenbasis there. With that normalization the identity at $(\Theta,h)=1$ is
~~~math
         \rho_f(\Theta a)=
                  \sum_{\delta\mid(\Theta,a)}
                        \mu(\delta)\lambda_f(\Theta/\delta)\rho_f(a/\delta).
~~~
This follows from the unramified Hecke recursion and does not require $(\Theta,a)=1$. It replaces the input length $\Theta A_1$ by at most $A_1$ in the spectral large sieve. The divisor sum costs $N^{o(1)}$. The [Kim–Sarnak bound](https://doi.org/10.1090/S0894-0347-02-00410-1) contributes at most $\Theta^{7/64+o(1)}$ on the Maass spectrum; the other spectra do not enlarge this. The two length factors are bounded by $(1+A_1/h)^{1/2}(1+K/h)^{1/2}$ up to the small reserves. For real spectral parameter the smooth Bessel transform decays rapidly beyond polynomially bounded size in $1+X$; when $X\le1$ use the small-argument Bessel series and integration by parts in its logarithmic variable. The holomorphic transform has the usual large-weight decay. For an exceptional parameter $i\nu$, the bound at $X\le1$ is $O((1+|\log X|)X^{-2\nu})$, from the small-argument Bessel terms; $0\le\nu\le 7/64$. The factor $\sqrt{A_1K}$ in the array norm absorbs this penalty on the lower dyads, since their relative lengths enter $X$ to power $1/2$ and $7/64<1/2$. At $X$ up to the indicated small power, the test and spectral-parameter losses can be included in the small reserves. The geometric diagonal of the trace formula is absent for the nonzero $a,n$ here: $\Theta|a|\gg|n|$.

Consequently the absolute spectral budget for each fixed level, before the cofactor amplitudes, is at most
~~~math
  N^{O(\kappa+\gamma)+o(1)}
       B J_0^{3/2}(1+J_0/D)^{1/2}\Theta^{7/64}.
~~~
Indeed $\sqrt{A_* K_*}(1+J_0 g/D)\ll N^{O(\kappa+\gamma)}J_0^{3/2}$ and $A_*/h\ll N^{O(\kappa+\gamma)}J_0/D$, while $K_*/h\ll N^{O(\kappa+\gamma)}/D$. The number of distinct levels with a fixed common divisor $g$ is at most $O((D/g)^2)$ by counting the two actual labels; their sum is $O(D^2)$ even if levels with different $g$ are retained separately. Combining with $V^2/A^2$ and the occupancy multiplier at most $V$, the nominal squared exponent is
~~~math
 .60+1.5(.20)+.005+7/64+.38-.40+.40
                  =1.394375<1.400 .
~~~
The preceding lower-dyad, zero-mode, and tail estimates fit inside this margin for sufficiently small reserves. Together with the separately signed equal-slope diagonal this proves the asserted bound for the specified physical rectangle. Its logarithmic saving is used only against a bounded outer coefficient (or one with squared norm $O(B)$), not against an arbitrary divisor-power loss. Extending the box exponents, treating other genuine branches, and connecting this to the global signed far-variance bound are separate steps.


## Refinement of the equal-slope bound, still short of a net dyadic saving

The loss $(\log N)^\alpha$ in the equal-slope sum can be removed uniformly, without making any assertion about how many primes divide the local coprimality masks. For every $x\ge2$ and integer mask $Q$, the smooth dyadic harmonic sum satisfies
~~~math
      \sum_{(u,Q)=1}\frac{\mu(u)}u W(u/x)
                           \ll_W (1+\log x)^{-.60}.
~~~
Here $W$ has fixed smooth norms and compact support away from zero. One proof uses [Halász's theorem in the bounded multiplicative form](https://arxiv.org/abs/1706.03755). Put $S=\sum_{p\le x}1/p$ and $C_j(t)=\sum_{p\le x}\cos(jt\log p)/p$. The prime values of $\mu 1_{(\cdot,Q)=1}$ are either $-1$ or $0$, so for every real $t$ the squared pretentious distance is at least
~~~math
       S+\tfrac12 C_1(t)-\tfrac12\sum_{p\le x}\frac{|\cos(t\log p)|}{p}
       \ \ge\ S+\tfrac12 C_1(t)
                     -\tfrac12\sqrt{S(S+C_2(t))/2}.
~~~
For $|t|\le (\log x)^K$ with $K$ fixed, one has $C_1(t)\ge-o(S)$ and $C_2(t)\le C_1(t)+o(S)$ uniformly: the truncated cosine sums equal $\log|\zeta(1+1/\log x+ijt)|+O(1)$ by the Euler product and the prime harmonic bounds. Near the pole use its Laurent expansion and $|1/\log x+2it|\ge |1/\log x+it|$; away from a fixed neighborhood of zero the usual upper and reciprocal zeta bounds at $\Re s\ge1$ give $O(\log\log(3+|t|))=o(S)$ in this height range. It follows that the distance is at least $(1-1/(2\sqrt2)-o(1))S$: after substituting $C_2\le C_1+o(S)$ the right side is increasing as a function of $C_1/S\ge-o(1)$. Apply Halász with sufficiently large $K$, and use partial summation on the dyad. The smaller exponent $.60$ absorbs its logarithmic prefactor. No bound on $Q$ is needed for this argument.

Since $\sum_{t\ll D}t^{-1}(1+\log(2D/t))^{-1.20}\ll1$ (extend the bounded treatment of $D/t\asymp1$ if the dyad constants require it), the equal-slope diagonal of the smooth **integer**-row extension is now $O(BV)$ instead of $O(BV(\log N)^\alpha)$. Before the final Cauchy on the outer coefficient, this gives $O(BV^2/\log R)$ from occupancy. It is a strengthening of the calculation, still not a net gain over the elementary dyadic pairing benchmark.

One can save a further prime-density factor up to $\log\log N$ by choosing the nonnegative extension on the integer rows with a small Selberg upper-sieve weight $\nu(r)=(\sum_{d\mid r,\ d\le z}\lambda_d)^2$. Support its squarefree coefficients on $(d,\Theta)=1$, take $z=N^{\eta}$ for a sufficiently small fixed $\eta>0$, and take $\lambda_1=1$. It equals one on the genuine large prime rows. The usual finite quadratic minimization gives main mean $1/G(z)$ with $G(z)=\sum_{j\le z,(j,\Theta)=1}\mu^2(j)/\varphi(j)\gg \log z\cdot\varphi(\Theta)/\Theta$, by squarefree inclusion and partial summation over $j\ge\sqrt z$. The error in summing this weight on the smooth row dyad costs $z^{O(1)}/R$ after dividing by $r$; for example the crude $|\lambda_d|\le d$ suffices. Hence the equal-slope contribution multiplied by occupancy is $O(BV^2\log\log N/(\log N)^2)$. For unequal slopes, expand the short Selberg weight after opening the square and substitute $r=[d,e]r'$ in each term. The fixed spectral level becomes $h[d,e]$, which is still coprime to $\Theta$; the total modulus, Bessel scale and numerator scales are unchanged, and the two large-sieve length ratios do not increase. The cost $z^{O(1)}$ is absorbed by taking $\eta$ inside the strict spectral power margin. Thus the final bounded-coefficient dyadic pairing is $O(BV\sqrt{\log\log N}/\log N)$ by this variant. It **still does not improve** $O(BV/\log R)$ from absolute counting. Its role is to isolate the remaining diagonal loss accurately, not to book a deletion against the full far term.


## A prime-dilation test of the remaining outer Möbius correlation

It is possible to introduce the actual outer $\mu(b)$ by a prime-dilation identity with a rigorously small error on the **physical incidence measure**. But if the subsequent estimate uses only same-row covariances, it encounters a new diagonal at the natural scale. In particular the existing unequal-slope spectral saving is not enough for this use of prime dilations.

Let $a_b^+$ denote the positive physical incidence on a fixed enclosing smooth rectangle, obtained by replacing the inner and row weights by nonnegative bounded majorants. Its total mass is $O(S_0)$ for $S_0=BV/\log R$ by the original progression count. Take a wide subpower prime set $\mathcal P$ in
~~~math
       \exp((\log\log N)^K)\le p\le
                              \exp((\log\log N)^{2K})
~~~
with fixed $K>1$, omitting $p\mid N$, and set $\omega(b)=\sum_{p\in\mathcal P,\ p\mid b}1$ and $\lambda=\sum_{p\in\mathcal P}1/p$. Then $\lambda\to\infty$ by the prime harmonic sum; removing the primes of $N$ costs $o(1)$ by their size.

For $s=1,p,p^2$ or $pq$ from this prime set, count the progression $s\mid b$ against $a_b^+$. For a label modulus $c=rd$ coprime to $s$, put $b=s z$ and complete $z$ on its class modulo $c$. The zero main term is $B\widehat W_b(0)/(s c)$ times the cofactor unit mass, precisely $1/s$ times the corresponding mass for $s=1$. A label with $(s,c)>1$ contributes nothing because $\Theta$ is a unit modulo $c$. The mass omitted in the main coefficient before dividing by $s$ is $O(S_0\sum_{p\mid s}1/p)$: such a $p$ is smaller than the literal row primes, so it divides $d$ and costs $O(D/p)$ labels. For the nonzero dual terms use the incomplete inverse bound $N^{o(1)}\sqrt c\sqrt{(j,c)}$ in the $v$ sum. The $z$ weight has coefficient $O((1/s)(1+|j|/s)^{-C})$ on this rectangle. Summing the gcd factors over nonzero multiples gives $O(s N^{o(1)})$ before $1/s$, hence a total error $O(N^{.90+o(1)})$ over all labels for each $s$. The same argument covers the case $s=1$ and exact cofactor unit masks.

Expanding the variance and using these local densities now gives
~~~math
        \sum_b a_b^+(\omega(b)-\lambda)^2
                         \ll S_0\lambda+N^{.90+o(1)} .
~~~
In fact the common leading mass has exactly the independent Bernoulli variance $\lambda-\sum_{p}p^{-2}$. Unit-sector omissions contribute at most $O(S_0(1+\lambda)\sum_p p^{-2})$; summing the completion errors over the subpower number of prime pairs remains $N^{.90+o(1)}$. The same progression count shows that the total positive mass weighted by $\sum_p1_{p^2\mid b}$ is $O(S_0\sum_p p^{-2}+N^{.90+o(1)})$.

Let $F(b)$ be the actual signed row aggregate, so $|F(b)|\le a_b^+$ after choosing the enclosing weights. Weighted Cauchy replaces $\lambda\sum_b\mu(b)F(b)$ by $\sum_b\omega(b)\mu(b)F(b)$ with error $O(S_0\sqrt{\lambda})+o(S_0)$, and the square-divisibility bound permits the exact prime identity $\mu(pn)=-\mu(n)$ apart from negligible terms. Thus the remaining question is to obtain $o(S_0\lambda)$ for
~~~math
                          \sum_{p\in\mathcal P}\sum_n
                                              \mu(n) F(pn) .
~~~
This derivation uses the true signed outer weight; it has not invoked an unweighted orthogonality criterion for bounded sequences after rescaling them by a divisor bound.

At fixed literal row $r$, the same-row covariance of $P_r(pn)$ and $P_r(qn)$ with distinct subpower $p,q$ forces $p v_1=q v_2$ on unit incidences, since the two sides are below $r$ by a fixed power. Hence $v_1=q w,v_2=p w$, and the two congruences act on the same actual $\Theta-pqnw$. By contrast the $p=q$ term retains the full length $V$ of a single cofactor, not $V/p$. This distinction creates the following obstruction to using only same-row covariances. For comparable primes $p,q\asymp P$, the variable $n$ has length $O(B/P)$ and the union of occupied rows has the available upper scale $(P/\log P)V/\log R$. Even if the same-row off-diagonal covariance were negligible, its diagonal has the natural budget
~~~math
               \sum_{p\asymp P}\sum_{r,n}|P_r(pn)|^2
                        \ \lesssim\ \frac{BV}{\log R\log P}
~~~
at the scale needed here, not an additional factor $1/\log P$ smaller. Combining this budget with the length and union occupation in Cauchy gives $BV/(\log R\log P)$ for the block, exactly its harmonic share of $S_0\lambda$. Thus a bound of this quality supplies no saving for the requested signed sum. One cannot charge the diagonal only its individual occupation after Cauchy on the whole union: vectors with disjoint supports for different $p$ can have zero same-row cross covariance while their scalar products with one common row sign vector all align. This is a limitation of that proposed comparison, not a lower bound on the true Möbius correlation. The next requirement is either a distinct-row and distinct-prime estimate with the actual signs or a different way of avoiding this diagonal.


## Preserve the outer signs before squaring: the enlarged slope diagonal is small

There is a different ordering that keeps the true $\mu(b)$ **inside** the row square. Its equal-slope diagonal is much smaller than the one above. Its zero dual frequency is also power-small. It leaves a sharply different nonzero dual problem at much larger moduli; no bound for that problem is claimed here.

Consider the same smooth physical rectangle, now with the actual $\mu(b)$ and smooth multipliers, and write its row sum as $S=\sum_b \mu(b)W_b(b/B)\sum_r\varepsilon_r P_r(b)$. We may first discard $b$ with $(b,\Theta)>N^\eta$, for any sufficiently small fixed $\eta>0$. Indeed there are $O(B N^{-\eta+o(1)})$ such $b$, by summing over divisors of $\Theta$ (each such divisor that occurs is at most $O(B)$); at fixed $b$ the absolute incidence summed over $v$ and the genuine labels is at most $V N^{o(1)}$ by divisor counting on the positive nonzero $\Theta-bv$. This omission is power-small even relative to $BV/\log R$.

Complete $v$ as before and remove its harmonic zero mode. Truncate nonzero $j$ smoothly at $J_0=N^\kappa A/V$ with a small reserve. **Before summing over $b$ take no absolute values in $b$.** Instead use Cauchy once in the literal row to bound $|S|^2$ by a row-count factor times the sum over $r$ of the squared $b,d,j$ sum. Now the nonnegative row sum can again be enlarged to smooth integer $r\asymp R$, retaining the individual unit masks. Reciprocity in each $b,d,j$ term gives $e_{bd}(-\Theta j\bar r)$ times a smooth archimedean factor. This factor and the cofactor transform have uniformly controlled rescaled $r$ derivatives, up to small reserves, since $\Theta J_0/(A B)\ll N^\kappa$. The outer $\mu(b)$ is still in the coefficient of every term.

Write $T=BD$ for the size of the new individual slope denominator $t=bd$. Every such $t$ is squarefree because the two Möbius factors are nonzero only on squarefree $b,d$ and the original unit condition forces $(b,d)=1$. The multiplicity and size of its coefficients for fixed $j$ are divisor-bounded, with the factor $V/A$ separated from the smooth weights. After opening the row square, the equal slopes are now
~~~math
                              j_1/(b_1d_1)=j_2/(b_2d_2),
~~~
not just $j_1/d_1=j_2/d_2$ at a fixed outer $b$. Their number is at most $T J_0 N^{o(1)}$ by counting the equal reduced fractions as in the earlier slope argument. Bound each $r$ sum absolutely by $O(R)$. With the outer row-count factor and the cofactor amplitudes, the total equal-slope budget is
~~~math
                       N^{o(1)} R^2(V/A)^2 T J_0 .
~~~
Its nominal exponent is $1.410$, whereas the elementary squared pairing benchmark here has exponent $2$ (apart from logarithms). Thus this ordering does not reintroduce the problematic diagonal of the previous, pointwise-in-$b$ row square.

For unequal slopes put $g=(t_1,t_2)$, $Q=[t_1,t_2]$ and $a=j_1(t_2/g)-j_2(t_1/g)\ne0$. The remaining $r$ phase is the combined inverse $e_Q(-\Theta a\bar r)$ with $(r,Q)=1$. Poisson in the smooth integer $r$ produces Kloosterman sums $S(n,-\Theta a;Q)$ with coefficient of size $O(N^{O(\kappa)}R/Q)$ and effective $n$ length at most $N^{O(\kappa)}Q/R$. For $n=0$ the Ramanujan bound is
~~~math
          (Q,\Theta a)
                    \le N^{2\eta}\,g\,(t_1/g,j_1)(t_2/g,j_2).
~~~
Here $(t_i,\Theta)\le N^\eta$ by the discarded sector and the actual units of $d_i$ at $N$. The remaining gcd inequality uses the pairwise coprime parts of squarefree $t_1,t_2$. For each fixed $g$ the $O(T^2/g^2)$ pairs, the weighted divisor bound in the two $j$ ranges, and $Q\asymp T^2/g$ give at most $N^{2\eta+O(\kappa)+o(1)} R J_0^2$ before the common outer row-count and cofactor factors. Summing $g\ll T$ gives normalized cost controlled by the squared budget
~~~math
                N^{2\eta+O(\kappa)+o(1)}
                                    R^2(V/A)^2 T J_0^2 ,
~~~
with nominal exponent $1.610<2$. Hence the equal slopes and the zero dual frequency are both negligible while retaining the genuine outer signs.

The remaining nonzero-$n$ problem is not the fixed-level family from the positive physical square. Its typical modulus is now $Q\asymp (BD)^2=N^{1.58}$ at small mutual gcd, with true signed weights from **both** $\mu(b_i)$ and $\mu(d_i)$, and with $a$ depending on both modulus labels. Applying individual completion bounds on that family does not give the required savings. This ordering avoids the earlier diagonal loss but leaves the nonzero doubled-modulus covariance; it does not establish a new total pairing bound.


## Two bounds inside the enlarged-modulus nonzero family

The signed-outer ordering above can dispose of two parts of its nonzero dual terms without any further replacement of the actual weights. For clarity let $T=BD$, $J_0=N^\kappa A/V$, $t_i=b_i d_i$, $g=(t_1,t_2)$ and $Q=[t_1,t_2]$. Continue to exclude $b_i$ with $(b_i,\Theta)>N^\eta$ as above. All estimates here concern **parts of the comparison**, taken absolutely only on the stated support.

First, for any fixed dyad $G\le g<2G$, and any $H\ge1$, the subtotal $0<|n|\le H$ has squared comparison cost bounded by
~~~math
     N^{O(\kappa)+o(1)}R^2(V/A)^2\,T J_0^2\,\frac{H}{\sqrt G}.
~~~
For fixed labels the Fourier coefficient in the smooth $r$ completion is at most $N^{O(\kappa)}R/Q$. Use the [Estermann bound](https://doi.org/10.1112/S0025579300002187) in the form $|S(n,-\Theta a;Q)|\ll N^{o(1)}\sqrt{Q}\sqrt{(n,Q)}$. The sum of the gcd factor over nonzero integers $|n|\le H$ is $O(HN^{o(1)})$, by divisor expansion and counting nonzero multiples. Thus this remains uniform even when $H$ is much shorter than a full dual period. There are $O(T^2/g^2)$ denominator pairs for each fixed $g$, up to divisor-bounded splittings of $b_i d_i=t_i$, and $Q\asymp T^2/g$. Sum $J_0^2$ cofactor indices, then sum over the dyad of $g$, and restore the outer row-count factor and cofactor amplitudes. Against the elementary squared pairing benchmark $(BV)^2$ this saves a power whenever $H/\sqrt G\le N^{.38}$ with sufficiently small reserves. This does not reach the typical natural length $Q/R$, which is $N^{1.17}$ when $g$ is bounded.

Second, there is a deletion over the **entire natural dual height** when a joint local degeneracy is large. Write $t_i=g q_i$ and let $q_i'$ be $q_i$ with primes dividing $\Theta$ removed. Put
~~~math
                 X_*=(n j_1,q_1')\,(n j_2,q_2').
~~~
The contribution from the support $X_*\ge X$ is, relative to $(BV)^2$, at most
~~~math
       N^{O(\kappa+\eta)+o(1)}
            \frac{ R(V/A)^2 T^3 J_0^2}{(BV)^2 X^{3/2}} .
~~~
Thus $X=N^{.53}$ saves a power on the representative scales; the nominal exponent before $X^{-3/2}$ is $.78$. The two definitions are genuinely joint: one constrains a short switched dual height, while the other allows the whole height and uses the **actual** cofactor indices at the exclusive denominator factors.

For the second bound note that for $p\mid q_1'$ the Kloosterman numerator $\Theta a$ vanishes locally exactly when $p\mid j_1$; on $q_2'$ the analogous condition is $p\mid j_2$. Relative to $\sqrt p$ in the Weil bound, a local factor with just one zero argument costs $p^{-1/2}$ (the Ramanujan sum has magnitude one), and one with two zeros costs at most $p^{1/2}$. At fixed exact gcd choices, the count of $n,j_i$ supplies $p^{-1}$ for a single divisibility and $p^{-2}$ for two. Thus including the count costs $p^{-3/2}$ either way, for each prime included in $X_*$. This uses counts of nonzero multiples in the centered ranges, with no added constant. Sum over the divisor-bounded choices of these conditions. The primes not included in the two exclusive good-prime factors can be bounded by the general Weil bound with a worst extra factor $N^\eta\sqrt g$: the shared part divides $g$, and the part dividing $\Theta$ divides $(t_1,\Theta)(t_2,\Theta)$, at most $N^{2\eta}$ because the inner $d_i$ are units there. Hence $\sqrt Q\,\sqrt g\asymp T$ is a valid baseline factor. The number of admissible nonzero $n$ in the enclosing range is $O(N^{O(\kappa)}Q/R)$, canceling the completion amplitude $R/Q$. Finally sum $T^2/g^2$ denominator pairs at each $g$, the $J_0^2$ cofactor selectors, and the row prefactor $R(V/A)^2$, which proves the stated cost. Smooth tails can be discarded before selecting the supported tuples.

These bounds still leave most of the window $|n|\asymp Q/R$ when the two arguments have small gcds at their exclusive local factors. There is no savings for that generic range from the absolute Kloosterman bound used here. To reach the required signed norm requires using its correlations with the true outer weights, not extrapolating the two deletions.
