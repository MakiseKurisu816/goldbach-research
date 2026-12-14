# Three free slots and the trimmed switch wall

This is a statement about part of the **signed opening** of the single-high test. It is not a partition of the original primes into nonnegative pieces. We use the estimate of [CHS](collapsed-hecke-switch.md) and the two-slot estimate [ADL (1)](all-difference-lift.md), in addition to [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20). The claim below is subject to these input estimates, with their stated ranges.

## 1. Exact convention and the trimmed claim

Use [SG §§1–3](single-high-signed-gate.md), its actual terminal three-prime function F on $`N/2<m\le N-N/L^8`$, $`n=N-m`$, $`L=\log N`$, $`\nu=\log_N`$, $`B=\sqrt N/L^A`$, $`A\ge10^6`$ fixed, $`H=\mathfrak S(N)N/(2L^2)`$, $`\sigma=\eta^{.9995}`$, $`Y=N^\sigma`$, $`a=\log^2(1/\eta)`$. Take $`N\to\infty`$ at small fixed $`\eta`$, then $`\eta\downarrow0`$. Write

~~~math
 \kappa=\eta^{.99895},\quad \lambda=10^{-5},\qquad
 K=2\left\lceil4\log(1/\eta)/\log\log(1/\eta)\right\rceil.
~~~
All needed inequalities below hold eventually; in particular
$`(a+K)\sigma=o(\kappa)`$ and $`10^4\kappa<\lambda`$.

In the discrepancy $`\mathfrak D_K(F)`$ first restore $`q\le B`$ at cost $`o_\eta(1)`$ by SG (6), **before** making any opening. Use the coprime principal model. Thus the terms have the form

~~~math
 -\frac{\mu(f)\mu(c_1)}H
       \left(1_{q\mid n}-\frac{1_{(m,q)=1}}{\varphi(q)}\right),
 \qquad q=rf c_1,\quad (q,N)=1,                                  \tag{1}
~~~
summed over the prime r, $`B/Y^{2a}<r\le B`$, squarefree $`P^-f>Y`$, $`f\le\min(Y^a,B/r)`$ and squarefree $`c_1`$ with $`P^+c_1\le Y`$ having at most $`K+2j`$ primes in each band $`I_j=(Y^{2^{-j-1}},Y^{2^{-j}}]`$. Thus $`rf\le B`$, $`c_1\le Y^{2K+4}`$ and $`q\le B Y^{2K+4}`$ automatically: **there is no remaining joint cutoff on $`c_1`$ and $`rf`$**, including after the below-B terms were restored. The true m has three ordered prime factors of exponents in $`(.22,.389)`$ and the exact cuts of SG. At this point r is automatically coprime to $`fc_1`$; no new gcd test between those variables is applied after opening.

Insert

~~~math
              1_{P^-r>Y}\prod_{i=1}^3 1_{P^-p_i>Y}=1
~~~
on the four actual primes. Use $`\Lambda/\log`$ and the order 24 Heath-Brown identity of [SB §2](switched-prime-boxes.md), now with **Y** as the roughness cutoff rather than $`z_0`$. The replacement by prime powers, restoration of the principal unit restriction on F and logarithmic meshes in SB cost $`o_\eta(1)`$. Every elementary slot is Y-rough. The denominator on each block divides its one log slot, so the absolute weight of the ratio is at most 1.

Consider only the following portion of (1):

* The r block has a free slot v with $`\nu v>.32`$, and its complementary product d has

  ~~~math
                  .01<\alpha=\nu d\le .16.                          \tag{2}
  ~~~
* Among the free slots of the three m blocks together let $`t_1\ge t_2\ge t_3`$ be the exponents of the largest three, breaking ties by index. They exist and $`t_2+t_3>.5+100\kappa`$.

A free slot is a $`\mathbf1`$ or log slot, not a truncated Möbius factor. Call this portion $`\mathcal W`$. We show

~~~math
 |\mathcal W|\ll_{\rm ls}
       a^2(\kappa/\sigma)^{145}\frac{\kappa^2}{\sigma}
       \ll_{\rm ls}\eta^{.918}.                                   \tag{3}
~~~
Here the limsup is in N; the power before absorbing $`a^2`$ is
$`2(.99895)-.9995-145(.00055)=.91865`$. The constant can depend on the fixed $`\lambda`$, not on $`\eta`$.

The complementary terms of the opening remain. In particular (3) does **not** claim to remove $`\alpha\le .01`$, $`\alpha>.16`$, absence of a giant slot on r, fewer than three free slots on m, or $`t_2+t_3\le .5+100\kappa`$. The extra terms with $`q\le B`$ were restored in aggregate; we do not restore them separately within any chosen portion.

## 2. Coefficient on the giant and the available tests

The giant v is unique since $`r\le B`$. In (2), $`\nu v=.5-\alpha+O(a\sigma+\log L/L)>.32`$ automatically. **Combine the residual slots before making any tests on their prime factors.** Put $`M=\mu1_{[1,N^{.025}]}`$, $`T=M*\mathbf1`$ and $`b_j=(-1)^{j-1}\binom{24}j`$. The contribution with v occupying the log position is

~~~math
 \log v\sum_j b_j(T^{*j}*\mu)(d)=\mu(d)\log v .
~~~
The other $`j-1`$ possible positions give
$`\sum_j b_j(j-1)(T^{*j}*\mu*\Lambda)(d)=-(\mu*\Lambda)(d)=\mu(d)\log d`$.
Indeed the two polynomials in T before the remaining convolutions are
$`1-(1-T)^{24}`$ and $`24T(1-T)^{23}-1+(1-T)^{24}`$ in convolution notation. The terms with powers 23 or 24 vanish here since $`d\le N^{.16}`$. The roughness is unchanged on all factorizations of a fixed $`dv`$. Dividing by $`\log(dv)`$ gives **exactly $`\mu(d)`$**, with $`v`$ an unrestricted Y-rough integer in its range. In particular we did not estimate a signed residual by a number of HB representations.

We give details on using the two-slot estimates. The total modulus exponent differs from $`.5`$ by $`O((a+K)\sigma+\log L/L)`$; at fixed sufficiently small $`\eta`$ take the slack in ADL to be $`\kappa`$ and its exponent error $`<\kappa/10^5`$. In the tests we use either $`d`$ or $`de`$, with e an extracted Y-rough divisor of v, as the short modulus slot S. All other modulus factors go to Q. The coefficients on Q and S must be separated. Logarithmic meshes of relative width $`L^{-P}`$ on each large variable as in SB freeze the conditions on $`rf`$, the r edge and all slot comparisons. The small sieve part $`c_1`$ has no cut involving other variables, and is recovered as the entire part of Q through Y. All factorizations of the Y-rough remaining part of Q, of S, and of either m group have multiplicity bounded at fixed $`\eta`$ since their total number of prime factors is bounded by $`2/\sigma`$. Thus after a fixed scaling they give separated one-bounded coefficients, not a weight depending jointly on Q and S. The scaling depending on $`\eta`$ is used **only** in estimates with arbitrary log savings as $`N\to\infty`$.

More explicitly, in an extracted slot g take the primes of g at most $`N^\lambda`$ in increasing order with multiplicity. If their product exceeds $`N^{1000\kappa}`$, use the first crossing product e. Then

~~~math
             1000\kappa<\nu e\le \lambda+1000\kappa.                \tag{4}
~~~
One can use the ordered list of prime factors at fixed $`\eta`$, apply the cuts at Y and $`N^\lambda`$ exactly, and separate the comparison of the last selected and first unselected prime by the same mesh. This is a unique selection. At this step one may discard repeated prime factors within m or r since the offending prime exceeds Y: the count in m and reciprocal sum in r save a fixed power by $`\sum_{p>Y}p^{-2}`$, and $`r\mid n`$ on the true side. Recombining separate groups without a no-repetition test costs the same. Earlier unselected slots tested for a first failure have only individual restrictions. For these extracted-variable applications only, one may subdivide m or r into their finite lists of prime factors, preserving the HB weights and all slot cutoffs. No such subdivision is made on the free variables in §3.

For clarity about this discretization, at fixed $`\eta`$ its box count is a fixed power of L. A crossing of a product or ordering wall concerns either identical unit factors (decided exactly) or a variable $`\ge Y`$ that lies in a relative $`O_\eta(L^{-P})`$ interval when the other factors are fixed. The count, or reciprocal sum, over such an interval saves $`O_\eta(L^{-P}+Y^{-1})`$ relative to the dyad. For a wall comparing an m factor with d, instead freeze **only the deletion decision on mesh representatives**, not the definition (2); all comparisons in the actual definition including (2), the m cutoffs and r walls involve just m or just the modulus factors. The SB §2 integer and harmonic bounds therefore apply before paying box counts. First-crossing tests can equally be made on representatives, allowing a factor 2 in the tiny part cutoff and a change of $`o_\eta(1)`$ in (4). When these tests are represented by exact restrictions, deal with mesh walls on the individual side as just described. The margins below allow all such perturbations. Smooth overlaps use a nonnegative partition; if further refinements are needed the weights sum to the former weight. We use enlarged supporting inequalities in all upper bounds, so no box count is charged there.

The short m group is Y-rough. It satisfies [Lichtman (2.2)](https://arxiv.org/pdf/2309.08522) with every logarithmic saving, also with auxiliary coprimality. To see this, list the bounded number of prime factors of each elementary slot, discarding repetitions as above. At least one prime is present and has scale $`\ge Y/2`$. Fix all others; the grouped dyadic cut on this prime is an interval. For log-power moduli use ordinary Siegel–Walfisz, with an arbitrarily large saving on that prime; omission of primes dividing the auxiliary integer costs at most its number of distinct factors. The other factors cost at most fixed log powers by reciprocal summation. Smooth weights and log ratios allow partial summation with fixed log losses. At larger moduli the elementary progression count on the grouped integer, with $`O_\eta(1)`$ multiplicity, suffices. This verifies the short-side input at the **original Y**, not by treating fixed $`N^\sigma`$ as subpower. Dyadic groups can use a common scale parameter $`X=N`$ and residue N, with their product lengths $`\asymp N`$.

Use the following disjoint choices on the mesh.

1. If some pair has $`t_i+t_j<.5+\alpha-100\kappa`$, use the complementary m group of exponent $`u=1-t_i-t_j+o(1)`$, with $`S=d`$. Then $`u\le .5-90\kappa`$, $`u+\alpha\ge .5+90\kappa`$, and $`\alpha\le .16`$. ADL gives arbitrary log savings.
2. Otherwise, if some pair has $`t_i+t_j>.5+\alpha+100\kappa`$, use §3 on that pair and v. In either case use the first suitable pair in a fixed order.
3. On what remains,

~~~math
       \left|t_i+t_j-(.5+\alpha)\right|\le101\kappa\quad(i<j).       \tag{5}
~~~
If **any** elementary m slot has the crossing (4), use its first such e as the short m group, $`S=d`$. Apply Lichtman Proposition 5.2 with $`(q_1,q_2,q_3)=(1,d,Q)`$ as in [HB §3.2](terminal-hb-overshoot.md). With $`u=\nu e`$ the first condition has $`u\gg\kappa`$, the second exponent is $`1+2u-\alpha+o_\eta(1)<.992`$ and the next at most
$`1+7/32+u+3\alpha+o_\eta(1)<1.71`$, with no larger spectral replacement since $`u+.5-2\alpha+o_\eta(1)<.5`$. In these fixed decimal checks the small deviations of $`\nu q`$ from $`.5`$ are included and can be made arbitrarily small by first choosing $`\eta`$ sufficiently small.
4. If the giant v has (4), use $`S=de`$ and $`u=1-t_1-t_2+o(1)`$. Now $`s=\alpha+\nu e<.161`$, $`u+s>.5+800\kappa`$, $`u<.5-\kappa`$. ADL again applies. The full residual d was combined before this test; no attempt was made to separate d's constituent factors in that combination.

All these uses of ADL and Proposition 5.2 are on **true minus coprime principal** differences from (1). In particular no nonnegative contribution has been inferred from their signs.

## 3. Positive comparison on the switched side

For step 2, the selected exponents $`t_i,t_j,w=\nu v`$ exceed $`.10`$ (each original m prime block has exponent $`<.389`$), and

~~~math
                      t_i+t_j+w>1+90\kappa.                         \tag{6}
~~~
The proof of SB with its former $`z_0`$-tail cannot be used directly for Y. Here are the details replacing that argument.

Keep every other m variable, f and d fixed, and first split the sign of their coefficient, including the HB combinatorial coefficients. Retain the full sum over $`c_1`$ on **each** such piece. The true kernel on the selected variables, before their three rough tests, is

~~~math
       1_{(dvf,N)=1}1_{dvf\mid n}\, U(n/(dvf)),\qquad
       U(z)=\sum_{\substack{c_1\mid z\\(c_1,N)=1}}\mu(c_1),           \tag{7}
~~~
with the same band caps on $`c_1`$. This kernel is nonnegative since each band uses the even Bonferroni upper polynomial. Formula (7) is valid for arbitrary v, including those with small factors, as $`q=dvf c_1`$ is the product, not the lcm. The extension of the principal kernel is

~~~math
      \frac{1_{(dvf,N)=1}1_{(m,dvf)=1}}{\varphi(dvf)}\,\bar U(m,v).
~~~
Here $`\bar U(m,v)`$ is the same product of even upper polynomials evaluated in independent Bernoulli probabilities, one per $`p\le Y,\ p\nmid N`$, with values

~~~math
       0\quad(p\mid m),\qquad
       1/p\quad(p\nmid m,\ p\mid v),\qquad
       1/(p-1)\quad(p\nmid mv).
~~~
This follows by taking the ratio of the two totients, since d and f are Y-rough. Hence this kernel too is nonnegative. In particular, **one may not replace the signed sieve sum by the sum of absolute coefficients here**. The bands have bounded total probability, all rates at most $`1/2`$ since $`2\mid N`$, and their even caps increase by 2. Comparing to the full survival product with the first omitted factorial term gives, for an absolute C,

~~~math
   0\le \bar U(m,v)\ll
   \frac{\mathfrak S(N)}{\sigma L}\prod_{p\le Y,\ p\mid m}(1+C/p).
                                                                       \tag{8}
~~~
Indeed changing $`1/(p-1)`$ to $`1/p`$ costs $`1+O(p^{-2})`$ and deleting the rate costs $`1+O(p^{-1})`$. For the original product use Mertens and the binary local factors, with $`p>Y`$ giving $`1+o_\eta(1)`$. Similarly $`dvf/\varphi(dvf)\ll\prod_{p\le Y,\ p\mid v}(1+C/p)`$.

Call the three selected variables $`x_0,t_0,v`$. On their product of rough tests use a joint upper $`U_3`$, the product of even band polynomials through $`M_j=M_0+2j`$ with $`M_0=2\lfloor\eta^{-.0002}\rfloor`$. These use **all** primes through Y. A lower $`L_3`$ is obtained by subtracting, for each individual band and variable in turn, its even-minus-next-odd difference times the other uppers. This sandwiches the product pointwise by telescoping nonnegative upper errors, including when some lower is negative. Every monomial uses three small divisors $`e_i`$ each of exponent $`\le(2M_0+6)\sigma=o(\kappa)`$.

Write $`\mathcal A,\mathcal P`$ for the true and principal nonnegative kernels, including the nonnegative mesh and remaining weights, and R for the product of the three rough tests. On the piece under consideration,

~~~math
 |(\mathcal A-\mathcal P)(R)|
 \le \max_{D\in\{U_3,L_3\}}|(\mathcal A-\mathcal P)(D)|
                  +\mathcal P(U_3-L_3).                             \tag{9}
~~~
This is the only point at which the sandwich is used. The sign splitting was **not** applied to $`c_1`$.

The discrepancies in (9) cost $`o_\eta(H)`$ in aggregate by [SB §3](switched-prime-boxes.md). To spell out the interface, insert $`(s_0,N)=1`$ on the product of the other m slots while they are still Y-rough (the omitted terms cost $`N^{1-\sigma+o(1)}`$ before normalization). Expand $`c_1`$ and the three $`e_i`$, and write $`m=cxt,\ q=av'`$ with $`c=s_0e_1e_2,\ a=dfc_1e_3`$. Choose the shorter remaining m variable as x **after** division. Hold $`(q,N)=1`$ while putting $`(cx,q)=1`$ on both sides, $`(t,q)=1`$ on the principal side only. Keep $`(a,N)=1`$, expand $`(v',N)=1`$ using $`b\mid N`$ and discard $`b>N^\kappa`$ by the same true divisibility and harmonic bound as SB. With $`a'=ab`$ the exact difference now has the form [CHS (4)](collapsed-hecke-switch.md), even when an individual remaining modulus is not coprime to N. Its hypotheses hold with

~~~math
           \nu(a'c)<.5-80\kappa,\qquad (a'c,N)\le b e_1e_2\le N^{2\kappa}
~~~
by (6), and with individual lower exponent $`.02`$. The harmonic sum over $`a',c`$ and the divisor multiplicities of SB absorb the resulting power saving. The extra choice of an odd extension in one band costs at most a log power. There is no assumption that $`v'`$ remains rough or that $`e_3`$ is coprime to $`c_1`$.

For the model gap in (9), put $`D_C(h)=\prod_{p\mid h,p\le Y}(1+C/p)`$. Bounds (8) reduce the calculation to independent sums on the three variables, each tilted by $`D_C`$, since every other m slot is Y-rough. On a dyad $`h\asymp X\ge N^{.09}`$ the normalized mean of an individual divisor monomial $`1_{e\mid h}`$ with that tilt is

~~~math
       \prod_{p\le Y}(1+C/p^2)
           \prod_{p\mid e}\frac{1+C/p}{p+C/p}
       +O\left(X^{-1} L^{O_C(1)}\right)
~~~
for squarefree $`e`$ through Y (normalize by the interval length). Indeed expand the tilt into squarefree divisors j with weight $`C^{\omega(j)}/j`$ and count multiples of $`[j,e]`$. The absolute error before normalization is bounded by $`\prod_{p\le Y}(1+C/p)\ll L^{O_C(1)}`$, even for $`j>X`$. This proves the corresponding three-variable product rule on dyads, with power-saving errors after summing all $`e_i`$. The displayed rates are bounded strictly below 1, equal $`1/p+O_C(1/p^2)`$, and have bounded sum per band. In the independent model each band upper differs from the exact survival by at most $`C_0^{M_j+1}/(M_j+1)!`$ and each band survival is bounded away from zero. The normalized joint gap is thus

~~~math
            \ll (\sigma L)^{-3}\exp(-M_0\log M_0/2).
~~~

For this upper bound reassemble all nonnegative mesh weights before summing dyads, retaining $`m\asymp N`$, $`dv\asymp B`$ up to the edge factor $`Y^{2a}`$, and enlarging cuts by bounded factors. At fixed $`s_0`$, the $`x_0,t_0`$ dyads number $`O(L)`$ with product $`O(N/s_0)`$, and the v dyads number $`O(1+a\sigma L)`$, with reciprocal weight $`1/v`$. The other at most 144 m slots each cost $`O(1/\sigma)`$ harmonically by Mertens; d costs the same and f costs $`O(a)`$. The remaining principal factor is $`O(\mathfrak S(N)/(\sigma Ldf))`$ after removing $`1/v`$ and the tilts. Thus the normalized total gap is at most a fixed polynomial in $`1/\sigma,a`$ times $`\exp(-M_0\log M_0/2)`$, rapid as $`\eta\downarrow0`$. The fixed combinatorial factors, choices of sign and distinguished slots do not alter this conclusion. This proves the asserted deletion on the switched side.

## 4. The real wall price

Only (5) with no crossing (4) on any elementary m slot or on v remains. In particular each such slot is $`b_i w_i`$ with

~~~math
            b_i\le N^{1001\kappa},\qquad P^-b_i>Y,\qquad
            P^+b_i\le N^\lambda,\qquad P^-w_i>N^\lambda.
~~~
These are the actual small and large parts, not an extra choice of a witness. The reciprocal toll per $`b_i`$ is $`O(\kappa/\sigma)`$ by the product over $`Y<p\le N^{1001\kappa}`$ including all powers, and each unconstrained $`w_i`$ costs $`O_\lambda(1)`$. We may take absolute values of the non-sieve weights, counting all actual HB representations on m. This uses **at most 145** such small parts, including v, with no factor exponential in $`1/\sigma`$. In particular the constant in separated-box bounds of §2 is not used here.

Let g denote m with the three selected elementary factors divided out. By (5),

~~~math
          t_i=.25+\alpha/2+O(\kappa),\qquad
          \nu g=.25-1.5\alpha+O(\kappa).
~~~
Consequently at fixed g the exponent of d lies in an interval of length $`O(\kappa)`$ bounded below by $`.01`$; its Y-rough harmonic cost is $`O(\kappa/\sigma)`$. At fixed d and $`b_v`$ the large part of v lies in an exponent interval of length $`O(a\sigma)`$, lower exponent $`.31`$, with $`N^\lambda`$-rough harmonic cost $`O_\lambda(a\sigma)`$. At fixed d and $`b_1`$ the large part $`w_1`$ of the first distinguished slot lies in an exponent interval of length $`O(\kappa)`$ above $`.24`$, of cost $`O_\lambda(\kappa)`$. Each bound follows by dyadic summation of the ordinary one-dimensional upper bound $`O(X/\log z)`$ for $`z`$-rough integers at $`X\gg z^3`$. The f sum costs $`O(a)`$.

To see the remaining price on **actual fixed-N rows**, put

~~~math
          s=g b_1w_1 b_2 b_3,\qquad q_0=dvf,\qquad M=w_2 w_3.
~~~
The number of possible splits of M is bounded by $`2^{1/\lambda}`$, independent of $`\eta`$. We have $`\nu s=.5-\alpha+O(10^4\kappa)<.491`$ and $`q_0\le B`$. Keep $`(q_0,N)=1`$ and $`(s,N)=1`$; the latter was free up to a power saving by Y-roughness. A true row forces $`(s,q_0)=1`$. At fixed $`s,q_0`$ the rows satisfy

~~~math
            s M+q_0 z=N,\qquad P^-M>N^\lambda,
~~~
weighted by the **nonnegative** $`U(z)`$ of (7). Parametrize the solutions by one integer in an interval of length $`O(N/(s q_0))`$, with $`N/(s q_0)>N^{.008}`$. The linear forms have steps $`q_0`$ and $`-s`$.

Majorize the test on M by even band orders $`8+2j`$ starting at $`N^\lambda`$. Together with (7) the total exponent of the two sieve divisors is at most $`20\lambda+(2K+4)\sigma<.001`$, so the total row-count rounding error is $`O(N^{.001})`$. In the complete-residue model there are two distinct roots at $`p\le Y,\ p\nmid N`$, one at $`p\le Y,\ p\mid N`$ (only M tested), and one at $`Y<p\le N^\lambda`$ unless $`p\mid q_0`$, when M is automatically a unit. Lost factors above Y cost $`1+o_\eta(1)`$ since $`q_0\le N`$. The product of full survival probabilities is

~~~math
             \ll_\lambda \mathfrak S(N)/(\sigma L^2).
~~~
For detail on the upper polynomials with differing cutoffs, partition the primes by the union of the two dyadic-in-log band boundaries. Equivalently expand each upper as the exact no-hit indicator plus a nonnegative error bounded by the elementary symmetric sum of the first omitted degree. For any collection of chosen error bands, drop the exact tests inside their union. The inverse survival cost there is at most $`C_1`$ per chosen band, since each has bounded reciprocal sum and no local survival is below $`1/3`$. The hit factorial moments are at most the product of $`C_2^j/j!`$ for their respective omitted degrees j: common hit primes of two tests cannot occur, and all other prime residues are independent. Summing the product of these bounds costs an absolute constant. Thus this genuine row count is $`O_\lambda(H/(\sigma s q_0))`$ with the rounding error absorbed. The principal model has the same upper bound by counting rough M at length $`N/s`$, using (8) with all m factors Y-rough and $`1/\varphi(q_0)\ll1/q_0`$.

Multiplying the reciprocal costs gives

~~~math
 \frac{C_\lambda}{\sigma}
     (\kappa/\sigma)^{145}
     \underbrace{\frac{\kappa}{\sigma}}_{d}
     \underbrace{a\sigma}_{w_v}
     \underbrace{\kappa}_{w_1}
     \underbrace{a}_{f}.
~~~
This proves (3). Step 4 of §2, on v itself, is essential to this accounting: using only Y-roughness for v would replace $`a\sigma`$ by a and lose a factor $`1/\sigma`$. No conclusion is drawn on the sign of the retained complementary opening or on the unrestricted single-high term.
