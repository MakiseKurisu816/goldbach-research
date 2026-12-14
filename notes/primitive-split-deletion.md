# A common absolute deletion inside the primitive conductor band

Use the fixed-parameter limits and notation of [HC](single-primitive-band.md), *One primitive conductor band for both prime terms and the hard triples*. In particular we keep the **actual** $`\Theta_G(k)`$ of HC (2), including its squarefree $`Y`$-rough test on $`N-r`$, and the three genuine columns

~~~math
 P1_{J_-},\qquad P1_{J_+},\qquad F_{\rm last}1_{J_-}.
~~~
This is an unconditional restriction on the remaining moduli in the single-label statistic, **not** a sign bound. We give details because a theorem just about the prime column and a sum over separate arithmetic occurrences would not suffice here.

## 1. Statement

Let

~~~math
 \chi=\rho R+\xi,\qquad \lambda=100\chi .
~~~
Both are fixed during the $`N`$-limit, and tend to zero with $`\eta`$. For squarefree $`k`$ write $`\Xi_\lambda(k)=1`$ if $`k`$ has two coprime divisors $`q_2,q_3`$ of respective exponents $`u=\log_N q_2,\ v=\log_N q_3`$ such that

~~~math
      v-u\ge\lambda,\qquad u+v\ge .1+\lambda,\qquad
                  v+.6u\le .1-\lambda .                              \tag{1}
~~~
Otherwise set it to zero. These divisors can use **any** primes of $`k`$, not just primes of a fixed lower size. We claim, for every fixed $`C\ge1`$, that

~~~math
 \boxed{\displaystyle
   \sum_{\substack{k\in\mathcal K\\ \Xi_\lambda(k)=1}}
                     C^{\omega(k)}|\Theta_G(k)|
           \quad\text{is rapid for each of the three columns}.}        \tag{2}
~~~
Here rapid means limsup as $`N\to\infty`$ is $`O_j(\eta^j)`$ for every fixed $`j>0`$. No logarithmic-pool hypothesis is used. The test in (1) is one Boolean selection; multiple pairs are not counted as multiple copies of a conductor.

Consequently in **both** HC (3) and HC (5), and thus in HC (6) with its original error, one can impose $`\Xi_\lambda(k)=0`$. Indeed, for $`k=ab`$ as in HC (1), the absolute sum over the labels in HC (3), apart from the primitive measurement, is at most

~~~math
 \frac{\sigma}{\rho}\,3^{\omega(a)}
                  \prod_{Y<p\le Z}(1+2/p).
~~~
This follows by writing $`s=(s,a)s_2`$ and using $`|A_s|\le\tau(s)`$. Mertens and (2) suffice. In particular the conclusion holds before summation against arbitrary bounded label phases, not just after dropping the label.

A geometric consequence on the surviving $`k`$ is

~~~math
            \prod_{\substack{p\mid k\\p\le N^{.016}}}p
                    <N^{.1+\lambda}.                               \tag{3}
~~~
If not, add such primes until the exponent $`S`$ first reaches $`.1+\lambda`$, so that $`S<.116+\lambda`$. Within this product, add primes until the exponent $`u`$ first reaches $`2.5(S-.1+\lambda)`$. The distance from this lower target to $`(S-\lambda)/2`$ is
$`.25-2S-3\lambda>.016`$ for all sufficiently small $`\eta`$. The step sizes are at most .016. Thus $`u\le(S-\lambda)/2`$, and the complementary product gives $`v=S-u`$ satisfying all of (1), a contradiction. In particular every remaining $`k`$ has from one to 31 primes above $`N^{.016}`$. This is a restriction on the **conductor**, not a prime factorization claim about the full integer $`N-r`$.

## 2. Subtract the principal term before discarding the unit test

We first prove (2) without $`C^{\omega(k)}`$. The general case then follows by Cauchy with HC (15) at $`C^2`$. Throughout $`k\le B N^{\rho R-\delta}<N^{.51}`$. Replace $`R_Y(N-r)`$ by HC (9), the even Bonferroni sum on the small primes:

~~~math
             \sum_{e\in\mathcal B}\mu(e)1_{e\mid N-r},\qquad
                     e\le N^\xi .
~~~
Its **absolute total** error in the unweighted conductor norm is rapid. In fact HC §2 up to the paragraph preceding its character identity uses only $`k\le N^{.51}`$, $`P^-k>Y`$ and squarefreeness and coprimality with $`N`$, not the lower-band cutoff $`B/N^\xi`$. The marked-band upper counts there involve $`v_0\mid k`$ and the marked product $`c`$ with $`\nu(v_0c)\le .51+(2K+6)\sigma`$, leaving the same rounding margin. Thus this substitution can be reversed after the estimate; we are not changing the data in (2).

For $`d\mid k`$, put $`w=k/d`$. The following identity holds for every $`k>1`$ here and each such e:

~~~math
 \partial_k(r)1_{e\mid N-r}
    =\sum_{d\mid k}\frac{\mu(w)}{\varphi(w)}1_{(r,w)=1}
         \left(1_{r\equiv N\bmod de}-\frac{1_{(r,de)=1}}{\varphi(de)}\right).
                                                                    \tag{4}
~~~
Indeed the first terms expand the local factors of $`\partial_k`$. In the second terms the unit test is $`1_{(r,ke)=1}`$ and the denominator $`\varphi(ke)`$ independently of d; the sum of $`\mu(w)`$ vanishes. This retains nonunits exactly and uses $`(e,k)=1`$.

Only **now** remove $`1_{(r,w)=1}`$. At fixed r each possible common prime exceeds $`N^{.19}`$ on our hard columns. Summing $`1/\varphi(w)`$ over such $`w\le N`$ gives $`O(N^{-.19}L^2)`$. The sum of actual congruence indicators over $`d,e`$ is at most $`\tau(N-r)`$, since $`de`$ determines $`d,e`$ by the cut at Y; the sum of reciprocal totients is $`O(L)`$. These estimates prove that this removal contributes $`o_\eta(1)`$ after summing r and dividing by H, even with the outer absolute values. No change to a unit test *inside* the parentheses is made.

Write

~~~math
 \Delta_G(q)=\sum_{r\in J}G(r)
                   \left(1_{r\equiv N\bmod q}
                                  -\frac{1_{(r,q)=1}}{\varphi(q)}\right).
~~~
Reordering $`q=de`$, then summing $`1/\varphi(w)\ll 1`$ with total $`O(L)`$, now bounds the remaining normalized sum by

~~~math
     \frac{O(L)}{H}
        \left(\sum_{\substack{q\le B\\(q,N)=1}}|\Delta_G(q)|
         +\sum_{\substack{B<q\le B N^{\chi}\\(q,N)=1\\
                                \Xi_{90\chi}(q)=1}}|\Delta_G(q)|\right).
                                                                     \tag{5}
~~~
Both sums may be limited to squarefree q. For the high sum the reason is that $`q=ke/w>B`$ implies $`w<N^\chi`$. Intersect each divisor from (1) with d by taking its gcd with d. The exponent lost from each is at most $`\chi`$, and their total loss is at most $`\chi`$. The resulting coprime divisors of q still meet (1) with $`90\chi`$. This step imposes no condition on e that depends on which factor was lost.

The low sum in (5) is $`O_\eta(NL^{-8})`$ by HC §3. For clarity, the prime character estimate and the triple estimate there on frozen interior boxes bound this absolute progression discrepancy by character orthogonality. The triple boundary can be paid directly with $`\tau(N-r)+O(L)`$ for the sum of the two absolute progression and principal tests over q, by the same boundary count and Cauchy as in HC §3. The high sum is treated next.

## 3. Absolute progression estimate for the same three columns

For each fixed $`\eta`$ and $`A_1>0`$ we prove

~~~math
       \sum_{\substack{B<q\le B N^\chi\\(q,N)=1\\
                                    \Xi_{90\chi}(q)=1}}
                            |\Delta_G(q)|\ll_{\eta,A_1} N L^{-A_1}.   \tag{6}
~~~
Here we use squarefree q, although the distribution estimates we use do not need that condition. The input is [Maynard, *Primes in arithmetic progressions to large moduli III*, Propositions 5.2–5.4 and condition (4.1)](https://arxiv.org/pdf/2006.08250#page=8). As noted just after his Proposition 5.1, the exponent offset from $`1/2`$ need not be positive. We give the reduction also for prime columns, since we use the full pair aperture, not just the narrower hypothesis of his prime theorem.

### 3.1 Opening the hard variables

In the triple case start with the true exponents, order and half-interval tests of HC §1, on three prime slots all above $`N^{.19}`$. In the prime case there is one slot occupying the actual half. Replace the prime indicators by $`\Lambda(t)/\log t`$ on these slots. Higher powers cost $`O(N^{1-.19/2}L^{O(1)})`$ tuples, since the sum of the reciprocals of prime powers of exponent at least two above $`N^{.19}`$ is $`O(N^{-.19/2}L^{O(1)})`$. The upper bound $`N`$ is understood. Use the exact convolution identity, on each original slot $`1<t\le N`$,

~~~math
    \Lambda=\sum_{i=1}^{10}(-1)^{i-1}\binom{10}i
                 M_0^{*i}*\mathbf 1^{*(i-1)}*\log,\qquad
             M_0=\mu\,1_{[1,\lceil N^{.101}\rceil]} .
~~~
Indeed this is obtained from $`\Lambda*(1_{\{1\}}-(1_{\{1\}}-M_0*\mathbf1)^{*10})`$, using $`\Lambda*\mathbf1=\log`$ and the lower cutoff of the omitted convolution power. Hence every elementary variable above $`N^{.2-o(1)}`$ is free (possibly logarithmically weighted).

We specify the regularization before charging any factor for the number of boxes. Use multiplicative mesh $`1+O(L^{-T})`$ for a sufficiently large fixed T depending on $`A_1`$, with smooth log-axis partitions on the free variables. One may, for instance, convolve equal-width adjacent log cells with the same compactly supported Gevrey-2 probability bump at a smaller multiple of their width. The resulting translates have bounded overlap, sum to one, and have derivatives in dyadic coordinates bounded by $`((j+1)L)^{O_T(j)}`$ up to fixed constants; for a logarithmic weight divide by $`2L`$ and then pay this factor outside. Each such short smooth piece is supported in an interval $`[N_i,2N_i]`$ with the weight zero near both endpoints. Extend the log mesh just past zero so that the partition still sums to one at the integer 1; a piece containing 1 may for example use $`N_i=3/4`$. Here $`\log 1=0`$ on a log slot and the original prime-sized denominator never vanishes. Keep all comparisons on the products of the **original** slots, including the denominators $`\log t`$, and freeze them in the boxes. Terms in the hard comparisons have fixed nonzero slopes in at least one participating slot as in HC §3. Denominators can be replaced by their values at box points with $`O(L^{-T})`$ relative error. Cutoffs on the $`M_0`$ variables stay exact.

For a changing comparison, fixing the other original slots places a slot of size $`\gg N^{.19}`$ in a relative width $`O(L^{-T})`$, with integer count bounded by its width plus one. Thus the affected original products, with multiplicity of the original factorizations, number $`O(N(L^{-T}+N^{-.19})L^{O(1)})`$. The same power bound suffices if the lower assertion on size is relaxed to $`N^{.18}`$ on enlarged boxes. Products crossing a half endpoint still satisfy $`r<N`$ for $`T>10`$. The elementary multiplicities at each r are bounded by a fixed divisor power times a log power. Over all q of (6) the absolute true and model tests cost $`\le\tau(N-r)+O(L)`$ at r; fixed divisor moments and Cauchy thus pay all these perturbations, the prime powers and the denominator errors for sufficiently large T, to any prescribed log saving. This is before summing estimates on separate interior boxes. Their number is a fixed power of L. The saving parameter in Maynard can be chosen sufficiently large **after** T.

Grouped weights, after removing fixed log powers, are divisor bounded. Each group of fixed positive exponent used for (4.1) has a constituent of fixed positive exponent. Fix the others; extra product ranges on that constituent are intervals. For free variables use elementary progression counts with auxiliary coprimality by inclusion-exclusion. For Möbius variables use ordinary Möbius Siegel–Walfisz at both endpoints and

~~~math
        \mu(n)1_{(n,d_0)=1}
                  =\sum_{\substack{j\mid n\\j\mid d_0^\infty}}\mu(n/j).
~~~
At constituent length X the reciprocal j-tail beyond $`\sqrt X`$ is $`O(X^{-1/4}\tau(d_0)^{O(1)})`$ by the Euler product at $`1/2`$; factors sharing a prime with the reduced progression modulus contribute zero to both tests. The shorter j use Siegel–Walfisz at lengths $`\gg\sqrt X`$ and cost at most $`\tau(d_0)^{O(1)}`$ in reciprocal sum. Partial summation and summing the remaining variables lose only fixed log powers. For progression moduli above a sufficiently large log power the elementary bound from the size of a progression and divisor-square moments gives (4.1) directly. This proves the required uniformity, including the auxiliary unit test. The product scale $`x`$ for a box can be taken to be the product of the dyadic variable lengths after grouping; $`\log x=L+O(\log L)`$ since $`r\in J`$. In all applications the chosen residue is $`N`$ modulo the indicated product, which is reduced.

### 3.2 Scale check and coverage of the opened boxes

For each q choose just one witnessing pair and set $`q_1=q/(q_2q_3)`$. The three factors are binned dyadically, or rebinned as two products when the proposition has two factors. The sum over chosen q is bounded by the full sum of absolute discrepancies over the binned factors; if two groups have been merged **one** representation of each q by the merged groups still suffices. No phase in (2) has to factor through these choices. For the nested supremum in Proposition 5.3 the outer residue is fixed to N modulo the first group and the inner residue is its lift N, independently of any second-group variations.

Write $`\Delta=\log_x(Q_1Q_2Q_3)-1/2`$ for the dyadic exponent offset (with its two-group analogue upon rebinning). Then $`|\Delta|\le 2\chi`$ for sufficiently large N at fixed $`\eta`$. In the following checks the exponents refer to base x, with all dyadic and base changes $`O(\log L/L)=o_\eta(\chi)`$. Thus (1) holds for the new two exponents $`u,v`$ at margin $`s_0=80\chi`$. It gives

~~~math
 u\ge5s_0,\qquad v\le .1-4s_0,\qquad
 u\le .0625-1.25s_0,\qquad u+v\le .125-1.5s_0 .
~~~
Use a sufficiently small positive Maynard parameter $`\varepsilon_M\le\chi`$. The positive slacks below absorb all vanishing bin errors.

If an elementary slot has exponent above .6, it is free. For fixed other slots the discrepancy of that slot is $`O(L^{O_T(1)}\tau(q))`$, by elementary counting in one residue class and inclusion-exclusion for the units in the model, or zero when the other product is not a unit. The remaining product has length at most $`N^{.4+o(1)}`$ and $`q\le N^{.5+\chi}`$; this gives a power saving.

Otherwise, if there is any subproduct with exponent in $`[.4,.6]`$, use the smaller side of this decomposition with exponent $`\alpha`$ in $`[.4,.5]`$, up to vanishing dyadic errors. Take grouped weights as above.
* For $`\alpha\le .5-(u+v)/2`$, use Proposition 5.2. The required inequalities are

~~~math
 v-u\ge6\Delta+5\varepsilon_M,\quad
 v+.6u\le .1-3\Delta-5\varepsilon_M,
~~~

~~~math
  \max\{.5+3\Delta-u-v+5\varepsilon_M,\
             .25+u+v+6.5\Delta+5\varepsilon_M\}
                  <\alpha<.5-u-3\Delta-5\varepsilon_M .
~~~
The first two follow from the $`80\chi`$ margins. The first lower limit is at most $`.4-69\chi`$, the second below .39 for small parameters. The upper limit exceeds the switch by at least $`29\chi`$.
* Otherwise combine the first two modulus groups, keeping v as the second exponent in Proposition 5.3. The lower limit $`.5+3\Delta-v+\varepsilon_M`$ is below the switch by at least $`33\chi`$. The upper limit is $`.5+v-\Delta-\varepsilon_M`$, and $`3.5+7\Delta+5v<4-10\varepsilon_M`$ by the bound on v.

If there is no such subproduct and no free slot above .6, each variable is below .4. Exactly three have exponent above .2. With at most two, start with one such variable if present and add variables of size at most .2 until crossing .4, omitting at most one other large variable. This reaches $`[.4,.6]`$, a contradiction. Four large variables would give two disjoint pairs each exceeding .6, again impossible. These arguments use the elementary box scales before the last group dyads; alternatively take their exponents relative to the product of those scales, of total exactly 1. For the three large variables every pair exceeds .6, so their total exceeds .9. They are free smooth slots. Take $`R_{\rm M}=Q_2Q_3,\ Q_{\rm M}=Q_1`$ up to dyadic rebinning. The remaining product length M (possibly the unit) has exponent at most $`.1+o_\eta(1)`$, below both

~~~math
           u+v-4\Delta,\qquad
                       (.5+\Delta-u-v)/2-2\Delta
~~~
with power slack. These are the size conditions for Proposition 5.4, including any required fixed logarithmic factors. The derivative and coefficient bounds were supplied in §3.1.

This covers every opened box, proving (6) and then (2). Neither (3) nor the availability of a prime above $`N^{.016}`$ on the residual conductors estimates the sign of the residual sum. In particular this is not an assertion that the genuine prime contribution is exhausted by the eligible pairs.
