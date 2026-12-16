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



## Preserve the outer signs before squaring: corrected reciprocity

This section supersedes the incorrect $bd$-modulus calculation in earlier versions of this note. The actual exchange is
~~~math
       e_{rd}(j\Theta\bar b)
          =e_b(-j\Theta\bar d\,\bar r)\,
                               e\!\left(\frac{j\Theta}{brd}\right),
                        \qquad (b,rd)=1 .
~~~
The inverse of $r$ has modulus **$b$, not $bd$**. The previous nonzero frequency thresholds based on $bd$ are withdrawn. The earlier fixed-level unequal-slope estimate completes $b$ directly and is unaffected.

Complete $v$ in the exact physical pairing with $\mu(b)$, subtract its harmonic zero mode, and make the usual smooth cutoff $0<|j|\le J_0=N^\kappa A/V$. Restrict to $(b,\Theta)\le N^\eta$: the number of excluded $b$ is $O(BN^{-\eta+o(1)})$ by counting multiples of divisors of $\Theta$, and at each $b$ the actual absolute incidence is $O(VN^{o(1)})$ by counting labels dividing the positive, nonzero $\Theta-bv$. Apply Cauchy on the literal row, keeping the sum over signed $b$ **inside** its row square. Enlarge this positive row square to smooth integer $r$ before opening. Retain $(r,b)=1$; $(r,d)=1$ held on the original prime rows, and no additional $r,d$ mask is needed on the artificial rows. The displayed reciprocity phase is well-defined because $(b,d)=1$ on actual incidences. The archimedean factor and the cofactor transform have controlled rescaled $r$ derivatives up to the small frequency reserve.

For each term put
~~~math
       k_0=(b,j\Theta),\qquad s=b/k_0,\qquad
              a\equiv -(j\Theta/k_0)\bar d\bmod s .
~~~
Thus $s$ is squarefree because $\mu(b)\ne0$, $(a,s)=1$, and the reciprocal phase is $e_s(a\bar r)$. Also $s\gg B/(J_0N^\eta)\gg D$ by a fixed power. Let $w(s)$ count the original $(b,j)$ pairs giving this $s$. We have $w(s)\ll J_0N^{o(1)}$ and $\sum_s w(s)\ll BJ_0$: for fixed $s,j$ the integer $b=s k_0$ is specified by a divisor $k_0\mid j\Theta$.

Equal reduced fractions must have the same $s$ and the same numerator residue. For fixed $(b_1,j_1),(b_2,j_2),d_1$ with the same $s$, this prescribes $d_2$ modulo $s$, allowing $O(1)$ choices. There are therefore at most $N^{o(1)}D B J_0^2$ such pairs. Bounding the $r$ sum trivially and including row Cauchy and both cofactor amplitudes gives the squared budget
~~~math
                         N^{O(\kappa)+o(1)}
                                     R^2(V/A)^2 D B J_0^2.
~~~
Its nominal exponent is $1.610<2$, so the corrected diagonal is still power-small on the elementary squared pairing scale.

For unequal fractions write $Q=[s_1,s_2]$ and $a_*=a_1(Q/s_1)-a_2(Q/s_2)$. The phase is $e_Q(a_*\bar r)$ with $(Q,a_*)\le(s_1,s_2)$: at any prime appearing in just one denominator, exactly one summand is nonzero. Keep $(r,Q)=1$ and expand the extra unit mask at $k_{0,1}k_{0,2}$ by Möbius inversion. A surviving term restricts $r=l u$ with $l\mid k_{0,1}k_{0,2}$ and $(l,Q)=1$. Poisson in $u$ gives $S(n,a_*\bar l;Q)$ with coefficient of size $O(N^{O(\kappa)}R/(lQ))$ and natural length $N^{O(\kappa)}Ql/R$. The remaining smooth factors are absorbed into the Poisson weight. Multiplication by $\bar l$ does not change the gcd bound, and the sum of $1/l$ costs only $N^{o(1)}$.

For $n=0$ use the exact Ramanujan bound $(Q,a_*)$. The squared budget, including the outer factors, is at most
~~~math
 N^{O(\kappa)+o(1)}R^2(V/A)^2 D^2
        \sum_{s_1,s_2\ll B}w(s_1)w(s_2)
                   \frac{(s_1,s_2)^2}{s_1s_2}
          \ll N^{O(\kappa)+o(1)}R^2(V/A)^2 D^2 B J_0^2 .
~~~
The last step uses $\sum_{s_1,s_2\ll B}(s_1,s_2)^2/(s_1s_2)\ll B$, by writing $s_i=g x_i$ and summing two harmonic sums up to $O(B/g)$. Its nominal exponent is $1.800$, so the zero dual still saves a power.

On $0<|n|\le H$ in each surviving mask-expansion term, the composite [Estermann bound](https://doi.org/10.1112/S0025579300002187) and $\sum_{0<|n|\le H}\sqrt{(n,Q)}\ll H N^{o(1)}$ give
~~~math
 N^{O(\kappa)+o(1)}R^2(V/A)^2 D^2
        \sum_{s_1,s_2\ll B}w(s_1)w(s_2)\frac{H}{\sqrt{[s_1,s_2]}}
          \ll N^{O(\kappa)+o(1)}R^2(V/A)^2 D^2 B J_0^2 H.
~~~
Here $\sum_{s_1,s_2\ll B}[s_1,s_2]^{-1/2}\ll B$ follows by gcd decomposition, $\sum_{x\le X}x^{-1/2}\ll\sqrt X$, and $\sum_g g^{-3/2}<\infty$. This proves a corrected short range $H=N^{.19}$ for small reserves. It does not imply the former $.38$ cutoff, and the earlier joint-gcd cutoff is not asserted. For typical $s_i\asymp B$ with small common divisor and $l=1$, the main dual scale is $B^2/R\asymp N^{.79}$. Nonzero frequencies there, with the actual numerators $-(j_i\Theta/k_{0,i})\bar d_i$, still need a signed joint estimate. The corrected reductions do not yield a net dyadic pairing saving or the global Goldbach bound.


## What the true outer signs become on the reduced moduli

There is an exact signed regrouping of the corrected reciprocal series that keeps the full $j$ range. It distinguishes genuine cancellations in the coefficient of a reduced fraction from a bound for the remaining sum over different reduced denominators.

For each nonzero $j$ and squarefree outer $b$, put $b=s k_0$, $k_0=(b,j\Theta)$ as in the corrected formula. Split $k_0=h\ell$ with $h=(k_0,\Theta)$, and write $j=\ell u$. Then $h\mid\Theta$, $\ell$ is squarefree and coprime to $\Theta$, and $(s,\Theta u)=1$. The reciprocal phase and its correction are
~~~math
           e_s\!\left(-u(\Theta/h)\overline{dr}\right)
               \,e\!\left(\frac{\Theta u}{r d s h}\right);
~~~
both are independent of $\ell$. Also $\mu(b)=\mu(s)\mu(h)\mu(\ell)$, exactly. The remaining $\ell$ factors of a term in a fixed smooth $j$ window occur only in the actual smooth weights
~~~math
                W_b(s h\ell/B),\qquad
                \widehat W_v(\ell u V/(rd)),
~~~
a possible smooth cutoff in $j=\ell u$, and the unit restriction $(\ell,\Theta s d r)=1$. The other fixed unit restrictions remain in the corresponding $(s,h,u,d,r)$ summand. In particular one has not replaced a varying phase by its average: after grouping, there is no $\ell$-dependent phase at all. This follows from $j\Theta/k_0=u\Theta/h$ and the exact squarefree splitting. Conversely, imposing the displayed unit conditions, and the fixed constraints $(h,sdr)=1$, $(s,dr)=1$, $(u,s)=1$, reconstructs the same phase and the original value of $k_0$ for every nonzero term (squarefreeness of the factors is enforced by their Möbius coefficients).

At fixed $(s,h,u,d,r)$, this gives a true smooth coprime Möbius sum of length $\asymp B/(s h)$. On a fixed rescaled main-frequency dyad its derivatives are uniformly bounded. Consequently when this length is at least $N^\delta$ for fixed $\delta>0$, the coefficient has arbitrary logarithmic cancellation relative to the length, by the usual coprime zero-free estimate. This statement is about the coefficient of a fixed reciprocal phase; it does not assert that summing all these coefficient estimates suffices for the operator. In particular $\ell=1$ can be a genuine contribution, so this collapse does not remove the main reduced-denominator family. The remaining phase has the true outer factor $\mu(s)$, rather than an arbitrary unrelated sign at each reciprocal frequency.

### A full-height locally ramified deletion in the corrected dual comparison

There is also a power-saving full-height sector of the **corrected** comparison, independent of the short $n$ range. At a pair of reduced denominators $s_i$ put $g=(s_1,s_2)$ and $Q=[s_1,s_2]$ as above. The exclusive-prime part of $Q$ is $E=(s_1/g)(s_2/g)$. On the support
~~~math
                              (n,E)\ge X
~~~
with $n\ne0$, the squared budget is at most
~~~math
      N^{O(\kappa)+o(1)}R(V/A)^2D^2 B^3J_0^2 X^{-3/2},
~~~
uniformly through the original full natural dual range in each unit-mask expansion. In particular $X=N^{.40}$ gives a power saving on the representative scales against $(BV)^2$ (the nominal exponent before the saving is $2.590$).

To prove it, at every prime $p\mid E$ the combined second argument $a_*\bar l$ is a unit, as noted above. Hence $p\mid n$ makes its local Kloosterman sum a Ramanujan sum of modulus one, gaining $p^{-1/2}$ relative to the square-root prime bound. The number of nonzero $n$ divisible by the specified factor also gains its reciprocal, without an endpoint term in the centered range. At the common primes of the two denominators use the worst possible local value, paying at most $\sqrt g$ against the ordinary $\sqrt Q$ bound. At fixed exact divisor $(n,E)$ this gives its $-3/2$ power; summing over the divisor-bounded number of choices loses only $N^{o(1)}$. The total natural frequency length $O(N^{O(\kappa)}Ql/R)$ cancels the Poisson scalar $R/(lQ)$, leaving $\sqrt Q\sqrt g=\sqrt{s_1s_2}\ll B$. The original Möbius expansion of the row unit condition adds only divisor-bounded costs, even though this estimate has spent the $1/l$ gain. Finally use at most $O(D^2)$ inner label pairs, at most $(BJ_0)^2$ actual $(b_i,j_i)$ pairs, and the outer row-count factor and cofactor amplitudes. This proves the asserted bound with the real $b$, not $bd$, reciprocity modulus.

Ordinary unit dual indices do not have this local degeneracy. For them, gaining from the reduced-denominator signs and the short $d$ coefficients remains a joint problem; the exact coefficient formula above supplies no additional cancellation there by itself.


## Ordinary main frequency: a barrier for a positive prime-sampling bound

On the ordinary portion the reciprocal modulus is $b$ itself. One can group the genuine inner slope $j/d$ **before** using a norm:
~~~math
 T_b(x)=\sum_{d,j}\mu(d)w_d(d)\,w_j(j)
                                  e_b(-xj\bar d),\qquad
              x=\Theta\bar r\bmod b .
~~~
Here a fixed separated smooth profile is understood, and the unit restrictions and spectral coefficient separations must be retained in applications. This formula is on the corrected reciprocal side, with the smooth archimedean factor separated in the dyad scales. Since $JD\ll B$, the equality of two such residues modulo an actual unit modulus $b\asymp B$ reduces to the **integer** equality $j_1d_2=j_2d_1$. Thus grouping slopes does not lose their genuine signs and energies. The ordinary obstruction can instead be located at the next step: a positive sampling bound at the points $\Theta\bar r$ does not have the needed scale even under prime and unit conditions.

For specificity take a genuine prime-$d$ subbox of multiplicative width less than two in $d$, and prime $b,r$ in fixed interior dyads at the representative scales. Take fixed bounded nonnegative $w_d,w_j$ with positive interior portions and $|j|\asymp J=A/V$, restricting to $(j,d)=1$. These are signed terms with actual $\mu(b),\mu(d)$, not a random model. Use a scale parameter $X$ and hold all these dyad scales fixed while varying an even target $\vartheta\in[X,2X]$ just for the following **diagnostic average**, not for an arithmetic deduction at a given target. Keep the unit constraints $(b r d,\vartheta)=1$ as in the ordinary prime subbox. Write
~~~math
 \mathcal A(\vartheta)=\sum_{\substack{b,r\ {\rm prime}\\(br,\vartheta)=1}}
       \left|\sum_{\substack{d,j\\(d,\vartheta)=1}}
             \mu(d)w_d(d)w_j(j)
                      e_b(-\vartheta\bar r\,j\bar d)\right|^2 .
~~~
Then
~~~math
      \frac1X\sum_{\substack{X\le\vartheta\le 2X\\2\mid\vartheta}}
                         \mathcal A(\vartheta)
                     \gg \frac{B R D J}{(\log X)^C}
~~~
for an absolute fixed $C$ on this interior choice of ranges. This lower concerns the **positive sampling expression**, not the signed Möbius pairing or its error at any particular target.

Indeed, first omit the $d,r$ unit exclusions while keeping $b\nmid\vartheta$. For each prime $b$ the frequencies $j\bar d$ from these reduced pairs are distinct: equality modulo $b$ implies the integer equality above, and prime $d$ with $(j,d)=1$ makes the reduced denominator unique. Complete-period Parseval gives exactly $b$ times the coefficient square sum, which is $\gg b D J/\log X$. Omitting the zero residue loses only $O((D J)^2)$, negligible because $DJ\ll b$ by a power. At fixed $b,r$ the even targets run through $\asymp X/B$ full periods, so their averaged norm has this scale uniformly. Summing the prime boxes proves the lower before the additional exclusions.

The unit exclusions do not change this order. If $d$ is excluded, only $O(1)$ primes of its size can divide any one $\vartheta$. For fixed $d,b,r$ sum the resulting single-$d$ squared error over even $\vartheta$ divisible by $d$. This progression has length $\asymp X/d\gg b$ and advances by a unit modulo $b$, so complete-period Parseval for its $j$ sum costs $O((X/d+b)J)$. Summing the primes $d$ gives $O(XJ N^{o(1)})$ per $b,r$, a power smaller than the main scale $XD J/\log X$. The restricted $r$ part can likewise be bounded by at most $O(1+X/(r b))$ complete periods of the whole slope norm for $\vartheta$ divisible by $r$, costing $O((b+X/r)DJ)$ per prime pair. These estimates and the triangle inequality in the squared-sum norm preserve the lower bound. Thus neither forcing the true units nor restricting to prime labels lets this positive sampling method beat its natural scale.

Indeed, on the linear ordinary main band, if one drops the outer $\mu(b)$ oscillation by Cauchy in $b$ and uses an independent positive Cauchy over the row coefficients, the resulting estimate has the form
~~~math
 \left|\frac VA\sum_{b,r}\mu(b)\varepsilon_r
                                     T_b(\Theta\bar r)\right|^2
                    \ \le\ N^{o(1)}(V/A)^2 B R\,\mathcal A(\Theta)
~~~
on a separated profile (masking or omitted weights can only tighten the row-count prefactors). To prove a square below $(BV)^2$ in this manner one would need $\mathcal A(\Theta)$ below $BA^2/R$, nominal exponent $1.390$. The natural positive scale in the diagnostic is $BRDJ$, nominal exponent $1.400$, even on this genuine prime subbox. Therefore a uniform improvement of the positive modulus-and-row sampling estimate to the required exponent cannot be the missing step. The desired fixed-target result must use the joint action of the common row phases and the outer $\mu(b)$ on the sampled ordinary slopes; the averaged lower bound above does not exclude that signed cancellation.
