# A signed super-half gate for the actual single-high edge

This note gives an unconditional reduction, **not** a bound of the necessary sign. The test has coefficients in $`\{0,\pm1\}`$ and contains no roughness test on the *cofactor* at an unknown residue. The two sides of the cutoff are distinguished. We also indicate exactly what the new trilinear estimate can and cannot cover.

## 1. One short arithmetic statistic

Use [OB §§1–3](terminal-one-prime-balance.md) including the order $`N\to\infty`$ first, $`\eta\downarrow0`$ afterwards. In particular $`L=\log N`$, $`B=\sqrt N/L^A`$ with fixed $`A\ge10^6`$, $`\sigma=\eta^{.9995}`$, $`Y=N^\sigma`$, $`a=\log^2(1/\eta)`$, $`H=\mathfrak S(N)N/(2L^2)`$ with the full binary singular series. Write $`F`$ for the actual terminal triple on $`m>N/2`$, $`n=N-m\in I=[N/L^8,N/2)`$, $`A_F=\sum F`$, $`b_F=L A_F/N`$. Write $`\mathcal Z_F`$ for OB's edge, with its **unique** edge prime and the true signed cutoff $`A_{\min(a,\log_Y(B/r))}(n/r)`$; $`Z_F`$ is OB's subfamily $`f\le Y^a`$ of signed strip occurrences, not the entire one-high branch.

For an even integer $`K\to\infty`$ with $`K\le a/8`$, use

~~~math
 I_j=(Y^{2^{-j-1}},Y^{2^{-j}}],\qquad K_j=K+2j\qquad(j=0,1,\ldots).
~~~
Only nonempty prime bands count. Let $`\mathcal Q_K`$ consist of squarefree $`q`$ coprime to N with

~~~math
 \begin{split}
  &q=rfc>B,\quad B/Y^{2a}<r\le B\text{ prime},\quad
       P^- f>Y,\qquad f\le \min(Y^a,B/r),\\
  &P^+c\le Y,\qquad \#\{p\mid c:p\in I_j\}\le K_j \quad\text{for all }j.
 \end{split}                                                        \tag{1}
~~~
The unit is allowed in either small part by the usual conventions. Every q has just one such split: r is the largest prime and c is its entire small part. In particular

~~~math
           B<q\le B Y^{2K+4}.
~~~
For each q use only the indicated residue:

~~~math
 \Delta_F(q)=\sum_{\substack{n\in I\\q\mid n}} F(N-n)-A_F/\varphi(q),\qquad
 \mathfrak D_K(F)=\frac1H\sum_{q\in\mathcal Q_K}\mu(q)\Delta_F(q).
~~~
Then

~~~math
 \boxed{\quad
  \mathcal Z_F=4b_F-\mathfrak D_K(F)
       +O_{\rm ls}\big(a^3\sigma+a^2e^{-\frac12 K\log K}\big),\qquad
  Z_F=\mathfrak D_K(F)
       +O_{\rm ls}\big(\eta^{.998}+a^2e^{-\frac12 K\log K}\big).
       \quad}                                                       \tag{2}
~~~
Here and below $`O_{\rm ls}`$ bounds the limsup in N at the fixed parameters. With $`K=2\lceil 10\log a/\log\log a\rceil`$ the errors are $`o_{\rm ls}(1)`$; with $`K=2\lceil 4\log(1/\eta)/\log\log(1/\eta)\rceil`$ the second error is $`O_{\rm ls}(\eta^{.998})`$. Both choices are eventually admissible. The old contribution $`-U`$ times this subfamily is $`2Z_F`$.

Thus a sufficient and, up to vanishing error, necessary **one-sided** condition for $`\mathcal Z_F\le4 b_F+o_{\rm ls}(1)`$ is

~~~math
       \liminf_{\eta\downarrow0}\liminf_{N\to\infty,\ 2\mid N}
                   \mathfrak D_K(F)\ge0.                           \tag{3}
~~~
This does not assert the pointwise inequality for each finite N. A fixed positive margin in (3) would give the corresponding strict margin in (2). It is not necessary to have a maximum over residues, an absolute sum over q, or distribution for arbitrary near-half q. This is a minimal condition in the sense of a single prescribed signed statistic, not a claim that the range of exponents is optimal.

## 2. A truncation estimate on the true upper side

In $`\mathcal Z_F`$ sum **all** the edge occurrences r instead of unique ones; by OB §3 the normalized error is $`O_{\rm ls}(a^3\sigma)`$. Expanding its small divisors gives $`\mu(f)`$ with $`f`$ as in (1). Restrict to $`(n,N)=1`$, since the other rows have a prime of m above $`N^{.22}`$ dividing N, and cost $`N^{1-.22+o(1)}`$ before normalization, even with divisor weights. Remove squarefreeness of n while still imposing its true roughness through Y: the error is $`N^{1-\sigma+o(1)}`$. Now permit all n in the coprime progressions, sieving only by $`p\le Y,\ p\nmid N`$. This last restoration, even with the truncated sums below, costs the same negligible common-prime error by the uniqueness of q.

In each band count the distinct such primes dividing n by $`t_j`$. The upper polynomial

~~~math
 U_j=\sum_{i=0}^{K_j}(-1)^i{t_j\choose i}
 \quad\text{satisfies}\quad
 0\le U_j-1_{t_j=0}\le {t_j\choose K_j+1}.
~~~
Indeed for $`t_j>0`$ its value is $`\binom{t_j-1}{K_j}`$. In the product the total error is bounded by the sum over nonempty subsets $`\mathcal J`$ of bands of

~~~math
       \prod_{j\in\mathcal J}{t_j\choose K_j+1}
       \prod_{j\notin\mathcal J}1_{t_j=0}.                          \tag{4}
~~~
This keeps **real** roughness on the unmarked bands. Dropping it would lose a logarithm at an inadmissible step. Expand (4) with c consisting of $`K_j+1`$ primes in every marked band and no others; $`c\le Y^{2K+6}`$. At any such fixed $`r,f,c`$, the number of reflected triples satisfying the remaining roughness is

~~~math
                  \ll \frac{H\,C^{|\mathcal J|}}{rfc\,\sigma}       \tag{5}
~~~
for an absolute C.

Here is an elementary proof. For a prime $`p_3`$ of m in $`(N^{.22},N^{.389})`$ coprime to $`N rfc`$, write $`n=rfc\,t`$ and enforce $`t\equiv N\overline{rfc}\pmod{p_3}`$. The length scale $`X=N/(rfc p_3)`$ exceeds $`N^{.10}`$. In that progression require $`(N-rfc t)/p_3`$ rough through $`N^{.001}`$ and t free of primes of the unmarked bands up to Y not dividing N. With all bands present there are two roots through Y off N, and one on N, followed by one root through $`N^{.001}`$. Omitting roots on marked bands and primes of c costs at most $`C^{|\mathcal J|}`$ by Mertens on each band, including the last bands near 2 (the baseline prime 2 has just one root). The primes of $`rf`$ cost $`1+o_\eta(1)`$ as all exceed Y. The resulting survival product is $`\ll C^{|\mathcal J|}\mathfrak S(N)/(\sigma L^2)`$. The ordinary Selberg upper square of divisor length $`N^{.02}`$ costs a bounded factor, since the mean log divisor under its full reciprocal product is at most $`(.002+o(1))L`$; its rounding $`N^{.04+o(1)}`$ is harmless at this X. Sum over $`p_3`$ using $`\sum1/p_3\ll1`$. If $`p_3\mid rfc`$ the progression is impossible unless $`p_3\mid N`$, already discarded. This proves (5) on the coprime rows.

Now $`\sum_{r\ {\rm edge}}1/r\ll_{\rm ls} a\sigma`$ and $`\sum_{f\le Y^a, P^-f>Y}1/f\ll_{\rm ls}a`$. For each marked band the reciprocal c-cost is bounded by $`C_0^{K_j+1}/(K_j+1)!`$ for absolute $`C_0`$. By (4)–(5), the whole normalized error is

~~~math
 \ll_{\rm ls} a^2
 \left[\prod_{j\ge0}\left(1+C\frac{C_0^{K_j+1}}{(K_j+1)!}\right)-1\right]
 \ll_{\rm ls}a^2\exp(-K\log K/2).
~~~
Consequently the retained expansion uses exactly the conditions (1) **without** $`q>B`$ for now, and coefficient $`\mu(f)\mu(c)=-\mu(q)`$. It is legitimate to use a single truncation for both signs because we just bounded the absolute truncation error, not an assumed signed saving.

## 3. Removing subcritical moduli, and evaluating the full model

For the real F,

~~~math
  \sum_{\substack{q\le B\\(q,N)=1}}|\Delta_F(q)|\ll N L^{-10}.       \tag{6}
~~~
To avoid treating a fixed logarithmic gap as a fixed exponent gap we spell out the budget. Use OB §2's symmetrized three-prime expansion (also for a fixed bin by subtracting two cuts on the maximum). Omitting repeated primes and restoring the principal unit test in aggregate costs $`N^{1-.22+o(1)}`$. Use multiplicative mesh $`1+L^{-100}`$, fewer than $`O(L^{303})`$ boxes. End walls of the product interval have total length $`O(NL^{-100})`$ and cost $`O(NL^{-48})`$ by Cauchy and the second divisor moment at $`N-m`$; restrict to the original interval on the walls. For an interior box split off one free prime of scale P and use its other two as a coefficient bounded by 2 at scale $`U\asymp N/P`$. Through primitive conductor $`L^{1000}`$, ordinary Siegel–Walfisz with saving $`L^{-3000}`$ absorbs the character multiplicity $`O(L^{1002})`$ as well as box count. The extra exclusions of primes dividing a modulus cost $`O(L)`$ individual terms on that prime slot. At larger primitive conductor $`k\sim R`$ write $`q=kj`$, impose the unit test at j on both coefficients, and apply the multiplicative large sieve as in OB (3). The cost at fixed j,R is

~~~math
  \ll \frac{N/R+\sqrt{NP}+\sqrt{NU}+R\sqrt N}{\varphi(j)}.
~~~
Use $`P,U\le N^{.79}`$, $`R\le\sqrt N/L^A`$, and $`O(L^2)`$ for dyads and reciprocal totients, then sum the boxes. This proves (6). No maximum modulus, individual prime theorem at level one half, or fixed-$`\eta`$ assertion with a varying $`\eta`$ is needed.

Insert $`\Delta_F(q)+A_F/\varphi(q)`$ throughout the retained expansion. By (6) only $`-\mathfrak D_K(F)`$ survives on the discrepancy side up to $`o_\eta(1)`$. In the model side, at a prime $`p\le Y`$ not dividing N the density is $`1/(p-1)`$. All bands have bounded sum of these densities and survival bounded away from zero, since $`2\mid N`$. As in (4) or by multiplication of the independent band means, the relative truncation error is $`O(e^{-K\log K/2})`$. The full survival is

~~~math
       \prod_{\substack{p\le Y\\p\nmid N}}\left(1-\frac1{p-1}\right)
        =\mathfrak S(N)\frac{e^{-\gamma_E}+o_\eta(1)}{\sigma L}.
~~~
As in OB, restoring $`r,f`$ sharing factors with N in the model and replacing $`1/\varphi(rf)`$ by $`1/(rf)`$ cost $`o_\eta(1)`$ after normalization. The full model is therefore, within $`O_{\rm ls}(a^2 e^{-K\log K/2})`$,

~~~math
 \frac{2e^{-\gamma_E} b_F}{\sigma}
 \sum_{\substack{f\le Y^a\\P^- f>Y}}\frac{\mu(f)}f
           \sum_{\substack{B/Y^{2a}<r\le B/f\\r\ {\rm prime}}}\frac1r .
~~~
The inner sum at $`x=\log_Y f`$ equals
$`2\sigma(2a-x)+O(a^2\sigma^2)+o_\eta(1)`$ uniformly. Integrate the signed reciprocal measure of f, with limiting cumulative $`\varrho`$ including its unit atom as in OB §2. The result is

~~~math
  4 e^{-\gamma_E} b_F
       \left(\int_0^a\varrho(x)\,dx+a\varrho(a)\right)
             +O_{\rm ls}(a^3\sigma)
       =4b_F+O_{\rm ls}(a^3\sigma).
~~~
This proves the first formula of (2); use OB (1) for the second. The boundary terms at a in these two computations have different signs and coefficients.

## 4. A diagnostic and what it does not prove

For the two nonnegative **synthetic** weights $`F^\pm`$ of [HD §§1–4](terminal-edge-half-divisor-obstruction.md), define $`\Delta_{F^\pm}`$ with the same target $`A_F/\varphi(q)`$, not a new normalization. The first formula in (2) holds with $`\mathcal Z_{F^\pm},\mathfrak D_K(F^\pm)`$ instead. Indeed (6) for those weights is part of HD (2), and repeated edge primes have negligible price as in HD §4. For (5) it suffices to use the upper weight $`O(1/(L V_0(Z)))1_{P^-m>Z}`$, $`Z=e^{\sqrt L}`$, $`V_0(Z)=\prod_{p\le Z}(1-1/p)`$. No $`p_3`$ is needed: on $`n=rfc\,t`$ the same sieve now imposes roughness through Z on m instead of through $`N^{.001}`$ on $`m/p_3`$. Its survival is $`\ll C^{|\mathcal J|}\mathfrak S(N)V_0(Z)/(\sigma L)`$, giving (5) after weighting. The common-prime exceptions have $`p\mid N`$ above Z; their total remains negligible by Cauchy with the second divisor moment since their count is $`O(NL/Z)`$. This proves the assertion.

Consequently for either choice of K in §1,

~~~math
        \mathfrak D_K(F^\pm)=\mp b_F|\Pi|/2+o_{\rm ls}(1).
~~~
The models already have arbitrary logarithmic saving in the absolute discrepancy sum all the way through $`N^{.5+\sigma/3}`$. On these columns the entire difference in this test is necessarily **above** that height. This is not a counterexample to (3) for F: neither synthetic column requires that m be a triple of primes.

## 5. Status of a possible transfer

For the statistic (1) the modulus need not split into a prime of exponent about $`1/4`$ and another factor. Indeed it **cannot**: it has only one prime of exponent above $`.49`$ and its other part has exponent at most $`(a+2K+4)\sigma`$. Thus neither the near-quarter modulus estimate nor an automatic choice of two approximately equal modulus factors applies.

For clarity, [TVL (1)](trilinear-variable-lift.md) can be used on eligible elementary subboxes after opening m as in [HB §3](terminal-hb-overshoot.md). Here only one whole modulus coefficient is needed, and it is bounded by 1. Choose $`\kappa`$ small and $`\epsilon`$ as there so that $`(2K+4)\sigma<\epsilon`$ for sufficiently small $`\eta`$. Take two disjoint elementary groups of exponents $`k,l`$ and put $`u=k+l`$. On boxes with a fixed strict margin for

~~~math
       .5+\kappa\le u\le .61,\qquad
       2u-1+\kappa\le l,\qquad
       u+1.53125\,l\le .890625-\kappa,                               \tag{7}
~~~
the other slots form the complementary coefficient. Both selected groups are rough through $`N^{1/(\log\log N)^3}`$; their convolution meets the required distribution for small conductors by HB §3.2 using any elementary constituent of fixed positive exponent, and the other coefficient is divisor-bounded. Dyadic product cuts are allowed on the grouped sequence. The mesh and denominator variations are paid before applying TVL by the bounded divisor multiplicity at m and the single $`\tau(N-m)`$, as in HB. The principal unit restriction is restored on the original sum before the opening. Thus these are deletions of **discrepancy boxes**, not evaluations of a physical prime subrow.

The original triple itself has no such grouping because each pair has exponent above $`.6116`$ eventually and a single prime is below $`.389`$. Even the elementary opening alone does not imply coverage. For example take three blocks of exponents $`.330,.332,.338`$ with the third split into $`.233,.105`$ and the first two unsplit. Tiny additional slots do not affect this obstruction. The only subsets of exponent in $`(.5,.61]`$ pair $`.233`$ with either $`.330`$ or $`.332`$, and even taking the shorter constituent as l violates the last inequality. The alternative $`.329,.335,.336`$ with the last split into $`.250,.086`$ fails even the proposed relaxation $`u/2+1.5 l\le .640625`$. Such configurations are consistent with the elementary sizes of the Heath–Brown opening (free slots may split and the truncated Möbius variables may be units). This checks failure of the numerical cover, not a lower bound on their signed discrepancy. A different estimate on these boxes, or a different opening, is required. No portion with $`f>Y^a`$ has been evaluated by (2).

