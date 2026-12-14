# A complete surviving divisor sector: opposite masses of order 1/η and a sign change at order δ

Use [WP](two-sided-profile-erasure.md), formula (3), [HG](../PROGRESS.md#a-two-divisor-deletion-on-the-original-high-gap-strip), [OS](../PROGRESS.md#reaching-the-one-tenth-boundary-of-the-rough-strip), [RC](../PROGRESS.md#transferring-the-entire-mixed-term-to-a-rough-divisor-strip) and [SW](surviving-high-gap-witnesses.md). We count **actual divisor occurrences on reflected pairs** in one of WP's two mixed terms. Within the indicated sector there is no further selection by isolation, rank, a marked prime, or whether another divisor occurs. Multiple strip divisors on the same integer count with exactly the multiplicity in that mixed term. We do not identify an individual occurrence with a whole-row sign.

## 1. The complete sector and the result

Put $`\nu(v)=\log_N v`$, $`\ell=\log N`$, $`H=\mathfrak S(N)N/(2\ell^2)`$ with the full Goldbach singular series, $`J=[N/\ell^8,N-N/\ell^8]`$ on integers, $`B=\sqrt N/\ell^A`$, $`D=B/N^\delta`$ and

~~~math
       \delta=\eta^{.999},\quad \epsilon=\eta^{.9995},\quad Y=N^\epsilon,\quad
       \theta=\eta^{.9}\ \text{or}\ \eta^{.99},\quad b=.099,\quad c=.100 .
~~~
As usual fix sufficiently small $`\eta>0`$, take even $`N\to\infty`$ first and then $`\eta\downarrow0`$. The symbol $`o_{\rm ls}(\delta)`$ means that the N-limsup of the absolute error divided by $`\delta`$ tends to zero in the second limit, and analogously for bounds from below.

Write $`m`$ for the high-gap endpoint on a chosen strict half of J, and $`n=N-m`$ for the endpoint with the strip divisor on the other half. Use the actual WP tests $`U`$ and $`\widehat C`$. Partition $`.048<\gamma(m)\le.098`$ by the original bins $`I_j`$ of width at most $`\theta`$, $`\gamma(m)=.5-\max_{d\mid m,\ d\le\sqrt N}\nu(d)`$. Let $`a_j=\sup I_j+10\theta`$ and put $`G_j=U1_{\gamma\in I_j}`$ on the chosen half. We can also take a sign part and impose any **fixed** collection of prime-slot interval and rank tests, such as the two five-prime tests in §5. Let $`b_G=(\ell/N)\sum_m G(m)`$.

For a squarefree strip divisor $`D<d\le B`$ put

~~~math
                   h(d)=\prod_{p\mid d,\ \nu(p)\le c}p .
~~~
The sector consists of all the original retained occurrences with

~~~math
                          b<\nu(h(d))\le c.                          \tag{1}
~~~
In detail, put

~~~math
 \mathcal W(G)=\frac1H\sum_j\sum_{\substack{m+n=N\\ P^-(mn)>Y}}
        G_j(m)\mu^2(n)
        \sum_{\substack{d\mid n,\ D<d\le B,\ (1)\\
            \nexists\, r\mid d:\ a_j\le\nu(r)\le b}}\mu(d).
~~~
Here and below m,n lie in the chosen halves of J. There is **no missing two-slot test**: in either alternative of HG (1)–(2), the two disjoint factors individually have exponent $`<c`$ and together exponent $`>c`$, impossible under (1). Thus the sector's actual contribution to the normalized WP sum is $`-\mathcal W(G)`$, with the minus sign.

With Dickman's function $`\varrho`$, define, for $`u>\lambda>0`$,

~~~math
       A_\lambda(u)=\frac{\varrho(u/\lambda-1)}u,\qquad
       D_0(w)=A_c(.5-w).
~~~
Define the following **signed** coefficient, using the partial derivative in u at fixed lower cutoff:

~~~math
 C(a)=D_0(b) A_{b-a}(b)+
             \int_b^c D_0(w)\left.\partial_u A_{w-a}(u)\right|_{u=w}\,dw .
                                                                         \tag{2}
~~~
Derivatives at isolated corners of the integral may be taken from either side. We prove

~~~math
 \boxed{\displaystyle \mathcal W(G)=2\delta\sum_j b_{G_j} C(a_j)
                                      +o_{\rm ls}(\delta).}            \tag{3}
~~~
In fact the sum of the absolute errors over bins has the same bound, so no regularity of the bin weights across j is needed. In particular the **whole** sector (1) on either orientation is $`O_{\rm ls}(\delta)`$ and may be omitted at WP's original precision. On the two explicit tests of §5 all $`U(m)=6`$, yet $`-\mathcal W`$ is respectively negative and positive, of order $`\delta`$. The sum of the positive occurrences and the absolute sum of the negative ones are **each of order $`\eta^{-1}`$** on either test, and also on the unrestricted high bins. This is a cancellation estimate at the stated sector, not an estimate of the complementary signed product.

## 2. Complementary divisors and the exceptional last bins

On the support of these $`G_j`$, the actual least-prime estimate of OS, recalled in HG §2, gives $`\nu(P^-m)\ge 2\gamma(m)-O_A(\log\ell/\ell)>.09`$. Thus $`P^-m>Y`$ automatically, the nonzero coefficients are bounded absolutely and $`\sum_j b_{|G_j|}\ll1`$ by the rough count. There is no strip on m. All assertions apply also to either sign separately.

For $`a=a_j`$ set $`w=\nu(h(d)),\ x=w-b,\ g=b-a`$. Thus $`0<x\le .001`$ and $`g\ge .001-10\theta>.0009`$ eventually. A prohibited single divisor of d must divide $`h(d)`$. Taking its complement **inside h**, the prohibition is precisely the existence of a divisor of h with exponent in $`[x,x+g]=[w-b,w-a]`$.

Except for a set estimated below, the absence of such a divisor is equivalent to the following decomposition:

~~~math
 \begin{gathered}
       d=t Q R,\quad z=\nu(t)<x,\quad \nu(Q)=w-z>b,\qquad
       P^-Q>N^{w-a},\qquad P^-R>N^c,\\
       w=\nu(tQ)\in(b,c],\qquad P^-t>Y .
 \end{gathered}                                                       \tag{4}
~~~
All three factors are squarefree and pairwise coprime. Indeed take t to be the entire product of the primes of h with exponents $`<x`$. The other primes must exceed $`N^{x+g}`$, and (4) is sufficient because every divisor of t lies below $`N^x`$. The decomposition is unique. Conversely, if the exponent of t reaches x, multiply its primes in **decreasing order** up to the first crossing. This step must overshoot $`x+g`$, so its own exponent exceeds g. It is not the first prime, hence at least two prime exponents lie in $`(g,x)`$. This is possible only if $`a>.098`$ and $`w>c-10\theta`$, and those two exponents both lie in $`(.001-10\theta,.001)`$.

We record two elementary bounds for the estimates here and below.

* For any collection of squarefree $`Y`$-rough d in the strip, the absolute normalized count against the entire high side, with no other conditions, is

~~~math
             \ll\frac1\epsilon\sum_d\frac1d+o_\eta(1).               \tag{5}
~~~
Indeed write $`n=df`$ and upper-sieve f to Y and $`m=N-df`$ to $`N^{10^{-4}}`$. There are two roots below Y off $`dN`$, one root at primes of N when $`(d,N)=1`$, and at most one root between the thresholds. Real shared primes of N cost $`o_\eta(H)`$ in total: they exceed Y and give $`O(N\ell/Y)`$ pairs before divisor bounds. Primes dividing d cost $`1+o_\eta(1)`$ in the Euler model. For instance the Selberg upper square at level $`N^{.01}`$ has Euler mean log modulus at most $`(2\cdot10^{-4}+o_\eta(1))\ell`$, so at least half of the Euler sum remains. Mertens gives the upper density $`O(\mathfrak S(N)/(\epsilon\ell^2))`$, and even after summing $`O(N^{.02+o(1)})`$ rounding per d the error is negligible. This proves (5), including the coprimality omissions.
* At fixed lower cutoff $`\lambda>0`$, the limiting harmonic measure of squarefree $`N^\lambda`$-rough integers in their exponent u is the unit atom at zero and the density $`\omega(u/\lambda)/\lambda`$, zero below $`\lambda`$, bounded by $`1/\lambda`$; $`\omega`$ is Buchstab's function. Its Möbius-signed counterpart has cumulative $`\varrho(u/\lambda)`$ and hence density $`-A_\lambda(u)`$ above $`\lambda`$. This follows from reciprocal PNT in each unordered prime rank, i.e. from the convolution exponentials of $`\pm1_{u>\lambda}\,du/u`$. Multiplying the density by the total and canceling one prime denominator gives the Buchstab and Dickman recursions. On bounded exponent ranges there are finitely many ranks for fixed $`\eta`$. Repeated primes cost $`o_\eta(1)`$ in the harmonic sums, and the same calculation applies in several groups with linear exponent restrictions by the product measures, preserving the unit atoms. In particular when computing a density at fixed group total one may use a cutoff depending on that total: substitute the total as the last coordinate (Jacobian one), then use that cutoff inside the slice, without differentiating a moving cumulative.

For the exception above, the two specified primes cost $`O(\theta^2)`$ in harmonic mass, the remaining product of h has total in a translated interval of length $`10\theta`$ away from zero, costing $`O(\theta/\epsilon)`$, and R has total near .4 in a translated interval of length $`\delta`$, costing $`O(\delta)`$. These upper estimates allow every bin at once; m belongs to only one bin. Thus the actual normalized exception, and also the corresponding harmonic majorant multiplied by $`1/\epsilon`$, are

~~~math
                   O_{\rm ls}(\delta\theta^3/\epsilon^2)
                                           =o_{\rm ls}(\delta).       \tag{6}
~~~
The three powers of $`\theta`$ here avoid a loss at the last bins.

## 3. The true distribution, including the corner where both margins vanish

For each bin let $`\mathcal D_j`$ be the squarefree d with $`P^-d>Y,\ D<d\le B`$ and (4), using that bin's a. Let

~~~math
                  S_j=\lim_{N\to\infty}\sum_{d\in\mathcal D_j}\frac{\mu(d)}d .
~~~
These limits are computed at fixed parameters, with the vanishing displacement $`\nu(B)-1/2`$ suppressed by reciprocal PNT. For bin endpoints chosen with N the same integral at the current parameters gives the uniform replacement, by a finite mesh and the absence of mass on nonconstant walls. We prove

~~~math
        \mathcal W(G)=\frac{2 e^{-\gamma_E}}{\epsilon}\sum_j b_{G_j}S_j
                         +O_{\rm ls}(\epsilon+\delta\theta^3/\epsilon^2).
                                                                         \tag{7}
~~~
Here $`\gamma_E`$ is Euler's constant. The same assertion with the same absolute errors applies on (4) to separate sign classes and additional fixed prime-box or divisor inequalities determined by d, with their own harmonic integrals. In fact only (5)–(6) and positive sieve errors will be used on the portions where a relative estimate is unavailable.

The second modulus factor in [Maynard III, Proposition 5.3](https://arxiv.org/pdf/2006.08250#page=9) will be **Q itself**, possibly composite. Set

~~~math
                 p=\nu(B/d),\quad q=c-\nu(Q),\quad s=p+q .
~~~
Here p,q are real exponents, not primes. We have $`0\le p<\delta`$, $`0\le q<c-b`$, and $`0\le z\le q`$ from (4). For $`s<2L`$ the unsigned harmonic cost on d is

~~~math
                       O\big(L^2(1+L/\epsilon)\big)+o_\eta(1) .      \tag{8}
~~~
Indeed the t mass through $`N^{2L}`$ is at most $`1+2L/\epsilon`$ in the limit. The Q total lies in a $`2L`$-interval at c, with its primes above $`N^{.0009}`$, and after t,Q the R total lies in a translated $`2L`$-interval near .4 with minimum exponent $`>.1`$. Use the bounded densities of §2. This argument also bounds the **union** over the bins: Q is a subproduct with all factors above $`N^{.0009}`$, its possible labels of bounded multiplicity for an upper bound, and on (4) the decomposition from $`h(d)`$ and x is independent of a. Thus the whole corner $`s<10^5\epsilon`$ costs $`O_{\rm ls}(\epsilon)`$ on the real rows by (5), and has the same upper bound in (7)'s main expression by $`\sum b_{|G_j|}\ll1`$.

On the other shells $`L\le s<2L`$, $`L=2^i10^5\epsilon,\ i\ge0`$, put $`K=\lfloor L/(1000\epsilon)\rfloor`$. Sieve $`n/d`$ through Y by the grouped Bonferroni brackets of RC §2. Specifically use even orders $`2K+2j'`$ on $`(Y^{2^{-j'-1}},Y^{2^{-j'}}]`$ and the adjacent odd orders for the individual group gaps. The product of the upper polynomials is the upper bound. Subtracting the sum of one gap times the other upper polynomials gives a lower bound, by telescoping the actual group indicators. The auxiliary modulus $`v`$ is squarefree and

~~~math
                 \nu(v)\le (4K+6)\epsilon<.005 L.
~~~
At primes not dividing N the model forbidden rates are $`1/(r-1)`$ for primes r, since we impose $`m\equiv N\bmod dv`$ on the high column. No sieve prime divides d. Primes of N through Y cannot divide $`n/d`$ on the actual high support, and we remove common primes of d with N on real rows first. Restoring squarefreeness of n costs $`o_\eta(H)`$ since a repeated prime exceeds Y after sifting. As in RC, all of these real exceptions cost $`O(N\ell/Y)`$ before fixed-$`\eta`$ divisor bounds. We split signs before using the brackets.

Here are the distribution margins. For fixed $`\eta`$ use the multiplicative boxes of OS §2 on the actual sorted primes of m, with the first qualifying subproduct in $`[N^{.5-\sup I_j},\sqrt N]`$ grouped as its first sequence. Its exponent is in $`[.402,.5]`$ up to vanishing errors. Bin, rank, order, half, signs, and any indicated additional box tests are finitely many comparisons on a bounded number of prime slots. The mesh $`1+\ell^{-T}`$ boundary tuples are $`O_\eta(N\ell^{-T+O_\eta(1)})`$ by holding all but one participating prime fixed. Charge the boundary before the box count by Cauchy with a divisor moment of $`N-m`$, and by harmonic totient sums for the principal terms. Take T large, then the final log saving large relative to the box count. The first sequence satisfies Siegel–Walfisz by fixing all its prime slots but one and using the prime theorem on that slot, as spelled out in OS §2; it and the second sequence are divisor bounded.

In a nonempty dyad let the product scale of m be $`X=N^{1+o(1)}`$, and use dyadic lengths $`Q_1,Q_2`$ of $`dv/Q,Q`$. Set $`Q_1Q_2=X^{.5+\Delta}`$ and $`\beta=\log_X Q_2`$. We have

~~~math
       \Delta\le -p+.005L+o(1),\qquad \beta=c-q+o(1),\qquad
       \Delta\ge-\delta-o(1).
~~~
In particular for a sufficiently small fixed $`0<\varepsilon_M\le L/1000`$,

~~~math
\begin{aligned}
 \log_X(Q_1^7 Q_2^{12})
   &=3.5+7\Delta+5\beta
     \le4-7p-5q+.035 L+o(1)<4-10\varepsilon_M,\\
 .5+3\Delta-\beta+\varepsilon_M
   &<.4011<.402,\qquad .5+\beta-\Delta-\varepsilon_M>.59.
\end{aligned}                                                        \tag{9}
~~~
Indeed $`L\le.001+\delta`$ and $`\beta>b-o(1)`$. The strict margins persist for fixed $`\eta`$. Negative $`\Delta`$ is allowed by the paragraph following Proposition 5.1. Both nested residues are N; the first is independent of Q when the first factor is fixed. The part of $`dv`$ above Y recovers d, and d fixes Q, so the selected factorizations have no uncontrolled multiplicity. The group coefficients have at most logarithmic multiplicity. Proposition 5.3 now gives total discrepancy $`o_\eta(H)`$ over the indicated real progressions for all shells and bins. It matters in (9) that the depth p below B contributes slack **as well as** the aperture q. Keeping q alone would not justify a first-order answer at scale $`\delta`$.

On the principal term, dropping coprimality from m is harmless because every common prime exceeds $`N^{.09}`$, by summing the reciprocal-totient multiples of each such prime for each m. Restoring $`(d,N)>1`$ only in the model costs negligible harmonic mass by the prime divisors of N above Y. The local survival including $`1/\varphi(d)`$ is

~~~math
              (1+o_\eta(1))\frac{\mathfrak S(N)e^{-\gamma_E}}
                                              {d\epsilon\ell}.
~~~
Indeed the primes through Y dividing N are omitted, all others have the rates above, and the tail correction for primes of N above Y is $`1+O(\ell/Y)`$. Within each logarithmic group the total rate is bounded and the Euler survival is bounded below absolutely since $`2\mid N`$. The relative bracket gap is therefore $`\ll\sum_{j'\ge0} C_1^{2K+2j'}/(2K+2j')!\ll e^{-c_1L/\epsilon}`$ for absolute positive constants. This error multiplies the real masses $`b_{|G_j|}`$, not the number of boxes or bins. By (8) the normalized total error from these shells is

~~~math
           \ll\sum_L \frac{L^2}{\epsilon}(1+L/\epsilon)e^{-c_1L/\epsilon}
                          \ll\epsilon .
~~~
This proves (7), also with absolute errors summed over j. In particular $`\epsilon/\delta=\eta^{.0005}\to0`$.

## 4. The signed harmonic calculation

Set $`v=\nu(d)`$ and continue to write $`w=\nu(h(d))`$, $`z=\nu(t)`$. In (4) the harmonic signed t measure is

~~~math
        d\varrho(z/\epsilon)
~~~
in the Stieltjes convention including the positive unit atom at 0 (extend the cumulative by zero below 0). There is no other cutoff on t since $`z<w-b`$. The signed densities of Q and R are $`-A_{w-a}(w-z)`$ and $`-A_c(v-w)`$ respectively. For clarity, the transformation from the three group totals to $`(z,w,v)`$ has determinant one. The Q cutoff $`w-a`$ is **held fixed on the slice**. It is below $`w-z`$ since $`z<.001<a`$, and the Q primes are automatically $`\le N^c`$ since their total is at most c. The t,Q,R prime ranges are disjoint as required. We get, at $`a=a_j`$,

~~~math
 S_j=\int_{.5-\delta}^{.5}\int_b^c A_c(v-w)
           \left(\int_{[0,w-b)} A_{w-a}(w-z)\,d\varrho(z/\epsilon)\right)dw\,dv .
~~~
Here the notation means the innermost Stieltjes integral in z followed by integration in w. For $`w>b`$ integrate by parts in z to obtain for the inner integral

~~~math
   A_{w-a}(b)\,\varrho((w-b)/\epsilon)
         +\int_0^{w-b}\varrho(z/\epsilon)\,\partial_u A_{w-a}(w-z)\,dz .
                                                                         \tag{10}
~~~
The plus sign in the second term comes from the derivative of $`w-z`$; the partial derivative itself is nonpositive.

All functions $`A`$ on these ranges are bounded and Lipschitz uniformly since $`w-a>.0009`$ and each argument exceeds its cutoff by a fixed amount. Their u derivatives are bounded off the corners. Thus (10) integrated in w in absolute value costs $`O(\epsilon)`$, using $`\int_0^\infty\varrho=e^{\gamma_E}`$. Replacing $`A_c(v-w)`$ by $`D_0(w)`$ costs $`O(\delta^2\epsilon)`$ in $`S_j`$. In the first term of (10) the rescaling $`w-b=\epsilon r`$ now gives the first term of (2) times $`\epsilon e^{\gamma_E}`$, up to $`O(\epsilon^2)`$. For the second term reverse w and z. Uniformly in a,

~~~math
 \int_{b+z}^c D_0(w)\partial_u A_{w-a}(w-z)\,dw
          =\int_b^c D_0(w)\partial_u A_{w-a}(w)\,dw+O(z)
                  \qquad(0\le z\le c-b).
~~~
Indeed the only possible jump in the derivative occurs at $`u=2(w-a)`$, so in shifting u by z its exceptional w interval has length at most z. Away from it $`\varrho'`$ is Lipschitz on either side of 1 in the ranges used, by $`\varrho'(r)=-\varrho(r-1)/r`$ for $`r>1`$. The omitted integration interval also has length z. Integrating against $`\varrho(z/\epsilon)`$, with its finite first moment and rapidly decaying tail, proves uniformly

~~~math
                  S_j=\delta\epsilon e^{\gamma_E}
                                  (C(a_j)+O(\epsilon+\delta)).
~~~
The facts about the Dickman integral follow, for instance, by Laplace transforming the signed convolution exponential: $`s\int_0^\infty e^{-st}\varrho(t)dt=\exp(-\int_s^\infty e^{-v}dv/v)`$, and $`\varrho(r)\le\varrho(r-1)/r`$ for $`r\ge1`$ by its integral recurrence. Equation (7) proves (3).

## 5. Strict signs, the five-prime normalizations and the unsigned size

The following deliberately loose margins require no numerical integration:

~~~math
 \begin{array}{ll}
       C(a)>.36 & (.050\le a\le .052),\\
       C(a)<-10^{-146} & (.096\le a\le .0975).
 \end{array}                                                         \tag{11}
~~~
First, for $`w\in[b,c]`$ we have $`D_0(w)>.07`$, $`D_0(w)\le1/(3\cdot.4)`$ and $`0\le D_0'(w)<15`$ away from corners. Indeed the Dickman argument lies in $`[3,3.01]`$, and

~~~math
   \varrho(3)=1-\log3+\int_2^3\frac{\log(v-1)}v\,dv
        \ge1-\log3+(1-2\log(3/2))\log2>.032 .
~~~
Use concavity on $`[1,2]`$, $`\varrho(3.01)\ge\varrho(3)-.01/3`$, $`\varrho(3)\le1/3`$ and $`|\varrho'(s)|\le1/s`$ for $`s>1`$. For the first range in (11), $`a/(b-a)\le .052/.047`$ so $`\varrho(a/(b-a))>.89`$. We have $`|\partial_u A_{w-a}(w)|\le b^{-2}+(.047b)^{-1}<318`$. Hence $`C(a)>.07\cdot.89/.099-.001\cdot318/(3\cdot.4)>.36`$.

For the second range a useful exact derivative is

~~~math
          \partial_u A_{w-a}(w)=-\frac1a\frac{d}{dw}
                                            \big((w-a)A_{w-a}(w)\big).
~~~
Integration by parts in (2) gives

~~~math
 a C(a)=D_0(b)\varrho(a/(b-a))
       -D_0(c)\frac{c-a}c\varrho(a/(c-a))
       +\int_b^c D_0'(w)\frac{w-a}w\varrho(a/(w-a))\,dw .
~~~
Call the magnitude of the middle term M. Here $`a/(c-a)\ge24`$ and $`a/(b-a)-a/(c-a)\ge8`$, so by the integral recurrence the first term is at most $`40\cdot25^{-8}M`$. The last term is at most $`(D_0(c)-D_0(b))M/D_0(c)`$ since both factors multiplying $`D_0'`$ increase with w. Since $`D_0(c)>.032/.4=.08`$ it is $`<.1875M`$. Therefore $`aC(a)<-.8M`$. On this whole interval $`\varrho(a/(c-a))\ge\varrho(39)\ge 78^{-76}>10^{-144}`$: use $`\varrho(v)\ge\varrho(v-1/2)/(2v)`$ from the integral recurrence 76 times. With $`(c-a)/c\ge.025`$ and $`a<.1`$ this proves (11).

For the true rows, take the **high-gap** endpoint m on $`[N/4,N/2)`$, or on $`(N/2,3N/4]`$ in the other orientation. Require it to be the product of five primes in the disjoint exponent intervals of radii $`.0001`$ around the following centers:

~~~math
 \begin{array}{c|ccccc|c}
        &1&2&3&4&5&\gamma(m)\\ \hline
  F_1&.174&.182&.195&.220&.229&[.0508,.0512]\\
  F_2&.198&.199&.200&.201&.202&[.0968,.0972] .
 \end{array}
~~~
Each row of centers sums to 1. Every pair of factors is below B, every triple above $`\sqrt N`$, and $`U(m)=1-5+10=6`$ in both orientations. The largest two give the displayed gap. Thus $`a_j`$ lies in the corresponding range of (11) for **every** bin that meets the test, once $`\eta`$ is small. Use $`G_j=6F_i1_{\gamma\in I_j}`$. As in SW §3,

~~~math
 \sum_m F_i(m)\sim c_i N/(4\ell),\qquad
 c_i=\int_{\substack{x_j\ \mathrm{in\ the\ five\ slots}\\
                     x_5=1-x_1-x_2-x_3-x_4}}
                                 \frac{dx_1dx_2dx_3dx_4}{x_1x_2x_3x_4}
                \ \ge (.00004)^4\,5^5=8\cdot10^{-15}.
~~~
Indeed use PNT in the fifth slot off arbitrarily small fixed wall collars, reciprocal PNT for the others and the elementary prime upper bound in the collars. Restricting the first four coordinates to distance $`.00002`$ of their centers gives the lower bound by AM–GM. There is no permutation factor for the disjoint slots. Consequently the **actual contribution** $`-\mathcal W/\delta`$ is, up to $`o_{\rm ls}(1)`$, $`-3c_i`$ times the mean of $`C(a_j)`$ with weights $`b_{F_i1_{\gamma\in I_j}}`$ normalized to sum to one. In particular the upper limiting value for $`F_1`$ is at most $`-1.08c_1`$ and the lower limiting value for $`F_2`$ is at least $`3\cdot10^{-146}c_2`$. These statements concern the original WP gate; a further external deletion known only to precision coarser than $`\delta`$ cannot automatically retain the first-order sign.

Finally, all absolute occurrences have normalized upper bound $`O_{\rm ls}(\delta/\epsilon^2)`$ by (5) and the positive rough harmonic density in the d strip. For a lower bound of each sign, inside (4) choose Q prime in exponent $`(.0992,.0995]`$, restrict $`\nu(t)`$ to $`(.0001,.0002]`$, and take R either prime or a product of two primes with the smaller in exponent $`(.17,.18]`$. These are admissible in every indicated bin; the t factors lie below $`w-b`$ and the R factors exceed $`N^c`$. The Q mass is bounded below by a constant. The t mass is $`\gg1/\epsilon`$ by the positive density, since $`\omega(v)\ge1/2`$ for $`v\ge1`$ by its integral recurrence. For either R choice its translated interval of length $`\delta`$ has harmonic mass $`\gg\delta`$ uniformly, by the prime density near .4 or the two-prime simplex with the other coordinate near .225. These R choices give **opposite** signs for every t and Q. Use (7) for the individual nonnegative sign counts: its real arithmetic errors tend to zero, and the harmonic mass for either sign is $`\gg\delta/\epsilon`$ before the exterior factor $`1/\epsilon`$. Thus both actual absolute amounts are $`\asymp_{\rm ls}\delta/\epsilon^2=\eta^{-1}`$ as asserted.

This completes exactly (1) on the original bins $`.048<\gamma\le.098`$ for either mixed term, including all allowed composite Q and all ranks of R. It does not complete the HG domain outside this sector, the $`U(m)U(n)`$ term, or the left prime payment. In particular the large individual masses cannot be used again after their signed cancellation has been spent.
