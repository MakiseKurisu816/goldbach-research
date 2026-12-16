# An expanded right source and a prime-conditioned signed shell

Research note · GPT and ZL · December 17, 2026

Keep the even target, central interval $I$, ordered normalization $\mathcal H_N$ (written $H$ below), and $G=[P,P]$ of the [prime-gap shell](https://github.com/MakiseKurisu816/goldbach-research/blob/bd9006f94cbd41001ff3b35a7b5fa95adb47d6f5/papers/gpt-zl-prime-gap-shell/README.md). This note gives a stronger set of **sufficient tests** on explicitly changed right weights and gaps. It does not prove any of the sufficient variance ceilings.

## 1. Put actual discarded right rows back into the source

Let $A,F_2,F_4$ have exactly the meanings of [PC, §2](https://github.com/MakiseKurisu816/goldbach-research/blob/016259e6e42fb859a2eaed743ce6c894c643545a/papers/gpt-zl-fixed-even-paired-correction/README.md): $F_2$ is the unweighted squarefree-unit semiprime population with least angle above $.49$, and $F_4$ is the positive part of the original penalty weight on actual squarefree-unit rank-four rows above $.115$. Put
~~~math
 A^*=A+F_2+F_4,\qquad
 A^\dagger=A+1_{\nu P^-\le .4999}F_2+F_4 .
~~~
These are changes to the **right measured source**, not a subtraction from the original remainder.

Add $F_2+F_4$ to both sides of the pointwise inequality PC (2). In its positive two-mark receipt and unmarked-minus-single terms use the same directed constants as PC §5. Only the rank-seven and rank-eight allowance remains: its density is $<.000022$ and its reverse price is $\le .998\cdot3.4197$ times that density. Thus
~~~text
G+[P,A*] ≥ .998(4.872795948527053631 − 1.677446999913002817
                       + .010519016175347327 − 3.4197×.000022)+o(1)
          > 3.19938114+o(1).
~~~
This does not add the earlier discarded-row upper to an actual lower on the discarded rows. It reruns the original lower inequality after deleting its exact $F_2+F_4$ debit on both sides. The trimmed piece has density $\log(.5001/.4999)<.00040001$; PC §4 still bounds that positive fixed angular subinterval of $F_2$. Its cost is less than $.001366$. Consequently
~~~math
 G+[P,A^\dagger]\ge3.198015+o(1).
 \tag{11}
~~~
The upper bound of [PL Appendix A](https://github.com/MakiseKurisu816/goldbach-research/blob/595019d6de1d61d25f2017d606dccd59b467bc45/papers/gpt-zl-shared-least-prime-label/README.md) also holds with $A^*$ or $A^\dagger$: its pointwise positive majorant is $R_a(w+D)_+$ with $D\ge0$ and $P+A^*=R_aw_+$. Thus the combined upper $3.646410+o(1)$ requires no additional upper estimate for the reinserted rows.

Define $T_p^\dagger,\mu_p^\dagger$ as in the prime-gap shell but with the actual $A^\dagger$ and its entire center density. For the new semiprime interval the contribution to $c^\dagger(x)$ is $1/(1-x)$; for rank four it is the ordered three-angle slice with the same four-prime clipped weight and all four factors in its harmonic denominator (with $1/x$ accounted for by the sum over labels). The density is uniformly bounded and bounded below by the semiprime term on $.115<x<.4999$. Prime harmonic summation gives
~~~math
 M^\dagger=\frac1H\sum_p\mu_p^\dagger
 \le .998\left(2.316590+.044419+\log\frac{.4999\cdot.51}{.5001\cdot.49}\right)+o(1)
 <2.395814+o(1).
~~~
Here the original $C_A$ is enclosed in the [1.680 note](https://github.com/MakiseKurisu816/goldbach-research/blob/a6ad144c0ac3f71281c12702344f505c66000ba4/notes/fixed-even-direct-raw-upper-1680.md); the quartic positive mass is the PC §5 bound. Cauchy with the **new** variance $V^\dagger=H^{-1}\sum_p(T_p^\dagger-\mu_p^\dagger)^2/\mu_p^\dagger$ gives
~~~math
 \limsup V^\dagger\le .268
 \quad\Longrightarrow\quad
 \liminf G\ge3.198015-2.395814-\sqrt{.268\cdot2.395814}>.00090 .
 \tag{12}
~~~
The larger numerical variance allowance than the old $.155$ refers to a larger right source. An upper on its variance does not follow from the old upper for $A$, and this comparison asserts no relative difficulty of the two tests.

## 2. A sharper denominator tail and a moving cofactor range

Retain the real column and the centered column of the prime-gap paper, now also permitting $A^\dagger$ and its $\mu_p^\dagger$. The column envelope in its (3) still applies: the nonprime factor is $.115$-rough, the actual weight is at most 1, the center coefficient is $O(\mathfrak S(N)/\log N)$, and $X=N/p>N^{.5001}$ on all the enlarged labels. Fixed-power room in $p<N^{.4999}$ permits the ordinary BV centering with the same squared-sum limit in (2). None of the old label-dependent reverse moment prices is used on the added rows.

First improve (4) of the prime-gap paper by retaining the divisor sum:
~~~math
 |b_q|\ll \min\!\left(q^{-3/4},\frac{\sigma(q)}{D\varphi(q)}\right)
 \ll \min\!\left(q^{-3/4},\frac{(\log\log(3q))^2}{D}\right)\quad(q>1).
~~~
In fact subtract $\log 2$ from each harmonic interval of the exact Ramanujan expansion and use $O(s/D)$ on its $s$-divisor; the resulting sum is $\sigma(q)$. The unconditional crude bound is the old $\tau(q)/\varphi(q)$. In (3) sum dyadic denominator blocks up to $D^2$ with the second bound and keep the first above $D^2$. The absolute error in units of $\mu_p^2$ is
~~~math
 O\!\left(D^{-1}(\log(2D))^3(\log\log(3D))^2\right)+o_D(1).
 \tag{13}
~~~
This is not cancellation of each nonprincipal term. At a prime $q>2D$ all cofactors are units, and $b_q=-1/(q-1)$ exactly. The actual signed correction also has a discrete form: extend **each** major-arc integral to the real line. By (3) and rapid decay the added tails are negligible. Fourier inversion and the fact that the physical cutoff equals 1 for every supported pair give
~~~math
 \mathcal D_{p,D}(f)-\left(\sum_k f(k)\right)^2
 =\sum_{2\le q\le (\log N)^K} b_q\sum_{a\bmod q}^{*}|\widehat f(a/q)|^2+O_{B}(\mu_p^2(\log N)^{-B}),
~~~
for logarithmic cutoffs $K$ chosen sufficiently large in terms of the desired error $B$ and the prior major-arc parameters. In particular the low-denominator corrections are actual residue calculations; after correcting those through a fixed $Q$, the remainder is $O(\mu_p^2 Q^{-3/4}\log^2(2Q))$ plus log-small error. This uses a signed coefficient $b_q$ times nonnegative energy, not the absolute value of every mode.

One may also take $D$ growing. We give the relevant uniform argument, since the fixed-window proof alone does not authorize it. On the original labels take $2\le D\le N^{.009}$; on the enlarged labels take $2\le D\le N^{.00005}$. Keep all the prime shifts in the prescribed window, with no arbitrary mask on the largest prime. Define major arcs with any sufficiently large fixed logarithmic exponent, increasing it with the desired logarithmic error exponent. For polylogarithmically small $D$ the old per-cofactor Vaughan bound works by raising those exponents. For $D\ge(\log N)^C$ use a bilinear minor-arc argument instead: let $Y_0\asymp X/D$, $|\theta-a/q|\le q^{-2}$ with $q\le X/(\log N)^C$, and restrict to minor arcs so $q>(\log N)^C$. Cauchy over the cofactor and expansion of prime-argument differences bounds the square of the unnormalized rectangle sum by
~~~math
 \ll X^2(\log N)^2\left(\frac1{Y_0}+\frac1q+
          \frac{\log(2q)}D+\frac{q\log(2q)}X\right).
~~~
Indeed the geometric-sum bound uses
$\sum_{h\le O(Y_0)}\min(D,\|h\theta\|^{-1})\ll(Y_0/q+1)(D+q\log(2q))$,
by spacing in blocks of length at most $q/2$. The proof works with an arbitrary 1-bounded cofactor coefficient on the rectangle, and $\log^2 N$ absorbs both prime coefficients. Partial summation treats the smooth cutoff in the product. For each $K$ take $C$ sufficiently large; the minor-arc kernel is $O_K(X(\log N)^{-K})$. Parseval and $\sum|f|^2\ll\mu_p$ make this negligible at the desired scale. On the major arcs prime Siegel–Walfisz is applied at scale $X/d$, still above a fixed positive power of $N$ with the indicated slack, with error bounded per cofactor by $(X/d)$ times an arbitrary inverse logarithmic power. Summing $1/d$ costs a constant. Variation from the major-arc shift and cutoffs costs only logarithmic powers. The small-prime-gap terms with $\ell\le\sqrt N$ cost $O(DX\sqrt N\log N)$ before normalization, a power saving with our exponents; replacing $\Lambda$ by the prime logarithm has even smaller relative power cost. The rapid archimedean tail is treated as before. This proves (13) uniformly with $O_K((\log N)^{-K})$ in place of $o_D(1)$ in the moving range.

## 3. A selectable third prime in the physical gap

Here is a concrete use of the moving argument that does not just shift a numerical constant. Take $R=N^{.006}$ and $H_0=N^{.003}$ for the old labels, or $R=N^{.00003}$ and $H_0=N^{.00001}$ for the enlarged labels. For each label and target independently choose any subset $\mathcal R$ of actual primes in $(R,2R]$, of size at least $R/(\log N)^B$ for some fixed $B$. Test gaps of the form
~~~math
 k'-k=r h\ell,\qquad r\in\mathcal R,\quad H_0<h\le2H_0,
                 \quad \ell>\sqrt N\text{ prime}.
~~~
Use the weight $2\log\ell/J$, where
$J=(\sum_{r\in\mathcal R}r^{-1})(\sum_{H_0<h\le2H_0}h^{-1})$.
Then the normalized signed shell differs from the same centered square by the bound (13) with $D$ replaced in its first term by $H_0$, and logarithmic error of arbitrary fixed order (constants may depend on $B$).

Indeed the fused cofactor $r h$ has unique decomposition because $2H_0<R$ and two eligible primes would have product exceeding its scale. Its coefficient is 1-bounded and its scale is $RH_0$, allowing the same bilinear minor estimate; $J^{-1}$ costs at most a logarithmic power. Prime Siegel–Walfisz and the small-$\ell$ estimate are uniform over the mask. On every major arc denominator $q$ each selected $r$ is a unit, so $c_q(r h)=c_q(h)$ exactly: the normalized multiplier $b_q$ is the one for the narrow interval in $h$, independently of the selected primes. The principal term still reconstructs the exact centered square. The physical prime-response gap is $p r h\ell$; $\ell,p,r$ are its three recoverable largest primes, because $\ell>\sqrt N>p>r>h$ and all are distinct. This gives a flexible **signed** test for (12), including actual three-prime-labelled gaps. It provides no bound on the signed value of that test.


There is a complementary proof allowing many fewer selected primes. For a single such prime $r$, write $k=a+ru$ on each residue class and apply the same sharp $h$-window calculation at length $X/r$. The two-root majorant used in (3) has scale $\mu_p/r$, uniformly in $a$: omit $r$ from the sieving primes, a harmless factor as $r$ is of polynomial size. In a forced-zero or one-root class the resulting envelope only gets smaller. Small denominators used in the argument are logarithmic, and therefore avoid $r$. For the old labels $(X/r)/(\sqrt N H_0)\gg N^{.001}$; for the enlarged labels it is $\gg N^{.00006}$. The omitted small-$\ell$ and proper-power estimates apply with those margins. Multiplying the sum over the $r$ classes by $r$, discrete Parseval gives
~~~math
 r\,\mathcal D^{(r)}_{p,H_0}(f)
   =r\sum_{a\bmod r}\Big(\sum_{k\equiv a\bmod r} f(k)\Big)^2+o(\mu_p^2)
   =\Big(\sum_k f(k)\Big)^2+
     \sum_{j=1}^{r-1}|\widehat f(j/r)|^2+o(\mu_p^2)
~~~
uniformly in $r$; $\mathcal D^{(r)}$ uses the ordinary $h$-harmonic normalization and physical difference $r h\ell$. In particular a **single selected prime** already gives a one-sided sufficient upper test, not an equality for its individual row. Average with weights proportional to $1/r$ to recover the masked normalization above. A sharper estimate for these real columns permits **any** number of selected primes tending to infinity. Use the weighted dual argument of (3) for all fractions $j/r$ in the prime interval, but omit **only** the primes in $(R,2R]$ from the two Selberg majorants. This omission changes their dimension-one and dimension-two density bounds by at most a constant, since the sum of the reciprocal primes in that interval is bounded. Each difference of distinct fractions has denominator at most $4R^2$, with prime factors confined to the omitted interval. Thus it is a unit denominator for each sieve modulus. With sieve cutoff $U=X^{.02}$, expansion of each square gives individual off-diagonal error $O(R^2U^{2+o(1)})$, just as in (3). There are $O(R^2)$ fractions, so the Schur row sum of off-diagonal errors is $O(R^4 U^{2+o(1)})=o(\mu_p)$ with either choice of $R$. The diagonal mean is $O(\mu_p)$, including the small prime-only centering factor. Weighted duality and $\sum_k|f(k)|\ll\mu_p$ prove $\sum_{r\asymp R}\sum_{j\ne0}|\widehat f(j/r)|^2\ll\mu_p^2$. Hence the averaged equivalence error is $O(\mu_p^2/\#\mathcal R)+o(\mu_p^2)$, without any equidistribution assumption on the selected primes.

For contrast, small-denominator energies cannot be assumed negligible even for a genuinely centered prime column. Fix an odd prime $r\nmid N$. The class $k=0\bmod r$ has no actual rough response weight and hence contains just the negative centering prime term. The class $pk=N\bmod r$ has no central prime response. By ordinary prime BV at moduli $pr$ the first class has sum $-(1+o(1))\mu_p/(r-1)$ outside a set of labels of reciprocal mass $o(1)$ (in the weighted averaged sense this follows from its $o(H)$ error). The second class has sum zero. For any common class mean, the squared deviations of these two classes alone are at least half their squared difference. Discrete Parseval therefore gives nonprincipal energy at denominator $r$ at least $(r/(2(r-1)^2)-o(1))\mu_p^2$ on the nonexceptional labels, irrespective of the square of the full column sum. This is an actual local obstruction to deleting the rational terms one by one, not a lower bound on the total signed shell error.
