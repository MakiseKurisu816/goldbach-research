# A fixed positive fraction can be removed from all four costs in one comparison

Use [PR](peak-rank.md), [CR](critical-rank.md), [JP](joint-packet-pruning.md), [IP](isolated-subset-payments.md), and [US](unit-prime-shoulder.md). The parameters, original gate, orientation and limits are those of CR. This is a **replacement** of CR §5's change on the original $`A_0,B_0`$, not a second independent subtraction on the already changed columns.

## 1. Statement and the real weights

Keep $`X_*=\eta^{-f}/L^{3/2}`$, $`f=\beta(1-\log\beta)`$, $`\beta=1/\log2`$, $`L=\log(1/\eta)`$. We construct nonnegative integer columns $`A',B'`$ on actual left n such that

~~~math
 \begin{aligned}
 \frac{g(N)}{2H}
   &=\frac{[P,B']+\mathscr P(A')-\mathscr N(A')}{H}
                                   +O_{\rm ls}(\eta^{.0015}),\\
 \frac{[P,B_0-B']-[P,A_0-A']}{H}&=O_{\rm ls}(\eta^{.086}) .       \tag{1}
 \end{aligned}
~~~
Each original cost in the first row below, its corresponding new cost in the second, and **the original minus the new cost**, are individually bounded above and below by positive constant multiples of $`X_*`$ in the iterated N-limsup/liminf:

~~~math
 \begin{array}{cccc}
 [P,A_0]/H &[P,B_0]/H&\tau\mathscr P(A_0)/H&\tau\mathscr N(A_0)/H\\
 [P,A']/H &[P,B']/H&\tau\mathscr P(A')/H&\tau\mathscr N(A')/H .
 \end{array}                                                       \tag{2}
~~~
The same holds for $`b_{A_0},b_{B_0}`$ and their replacements. Thus there is a common positive **constant fraction**, independent of small $`\eta`$ and of sufficiently large N at each fixed $`\eta`$, removed from all four original costs. No practical value of that fraction is claimed. The remaining four costs still satisfy the relative rank tails of PR, with width bounded independently of $`\eta`$. The statement is about total changes; it is not pointwise domination or a positive change to the net.

Use PR §4's labels $`h=bQ_4`$ with the first base range $`(1.1,1.2]\eta`$, fixed $`\sigma=10^{-10},\ a=10^{-40},\ Z=N^\sigma`$, and the physical threshold $`w=N^\eta`$. The five separations, both $`q_1`$ windows and their two signs remain unchanged. In particular $`h`$ determines its label and sign even without imposing conditions on its remaining quotient. On $`n=hv\in[N/4,N/2)`$ require n to be squarefree and w-rough. Instead of requiring the remaining v to be Z-rough, put the following exact nonnegative integer weight on it:

~~~math
 \begin{gathered}
    \mathcal I_i=(\max(w,Z^{2^{-i-1}}),Z^{2^{-i}}]\quad
                      \text{for }Z^{2^{-i}}>w,\ i\ge0,\qquad
    k_i=2000+2i,\\
   \nu_i(v)=\#\{p\mid v:p\text{ prime in }\mathcal I_i\},\\
   \Lambda(v)=\prod_i U_{k_i}(\nu_i(v)),\qquad
   U_k(j)=\sum_{l=0}^k(-1)^l{j\choose l}.
 \end{gathered}                                                     \tag{3}
~~~
For even k, $`U_k(0)=1`$ and $`U_k(j)={j-1\choose k}`$ at $`j>0`$. In particular $`\Lambda\ge1_{P^-v>Z}`$ on the w-rough support. Its divisor expansion uses a squarefree auxiliary product of exponent at most
$`\sum_{i\ge0}(2000+2i)\sigma 2^{-i}=4004\sigma<.05\xi`$, where $`\xi=10^{-5}`$.

For either sign let $`Z_\pm(n)`$ be the **sum of (3)** over all these labels h dividing n, with no extra-crossing rejection. This is different from JP's rough-sieved label count. Neither the weights nor the allowed h use an observed prime payment. Set

~~~math
   A'=(A_0-Z_+)_++(Z_--B_0)_+,\qquad
   B'=(B_0-Z_-)_++(Z_+-A_0)_+ .
~~~
For $`\Delta A=A_0-A',\ \Delta B=B_0-B'`$ the exact identities are

~~~math
 \Delta A=Z_+-E,\qquad \Delta B=Z_--E,\qquad
 E=(Z_+-A_0)_++(Z_--B_0)_+.                                       \tag{4}
~~~
It is important to keep E on **both** arms.

## 2. A common polynomial factor in actual prime progressions

Use the limiting reciprocal masses $`\Sigma_\pm^\infty`$ of PR (9) and $`W_*=(\Sigma_+^\infty+\Sigma_-^\infty)/(2\sigma)\asymp X_*`$. In particular

~~~math
 |\Sigma_+^\infty-\Sigma_-^\infty|/\sigma\ll\eta W_* .
~~~
Write

~~~math
  \lambda_i=\log\!\frac{\sigma 2^{-i}}{\max(\eta,\sigma 2^{-i-1})},
  \qquad
  c_\eta=\prod_i e^{\lambda_i}
                           \sum_{l=0}^{k_i}\frac{(-\lambda_i)^l}{l!}.
~~~
All $`\lambda_i\in[0,\log2]`$ and $`\sum_i\lambda_i=\log(\sigma/\eta)`$. In particular $`1\le c_\eta<1.001`$ by the alternating series remainder and the sum of $`2(\log2)^{k_i+1}/(k_i+1)!`$. The **same** number occurs in

~~~math
 \begin{split}
   [P,Z_\pm]/H &\simeq c_\eta e^{-\gamma_E}\Sigma_\pm^\infty/(2\sigma),\\
   b_{Z_\pm} &\simeq c_\eta e^{-\gamma_E}\Sigma_\pm^\infty/(4\sigma).
 \end{split}                                                       \tag{5}
~~~
As in US, $`\simeq`$ allows $`O_{\rm ls}(\eta^j)`$ errors for every fixed $`j>0`$. In particular **the fixed truncation of (3) does not contribute an unpriced error**.

Here is the detailed check. Expand (3) exactly. For the remaining true sieve of v to w use the grouped brackets of IP §4 at even orders $`2\lfloor\xi/(100\eta)\rfloor+2i`$ and adjacent lower corrections. Their additional level is at most $`.04\xi+6\eta`$; the two auxiliary products together have level $`<\xi`$. The inequalities of this low sieve are multiplied by the *nonnegative whole polynomial* (3), before expanding either part. Common-prime and square exceptions are negligible: on real rough rows the primes involved exceed w, so the count is $`O(N\ell/w)`$ before divisor powers. When dropping the squarefree projection under the roughness requirement the same bound applies. On the prime side primes of N are omitted from the low sieve since the reflected prime exceeds $`N/2`$ and is coprime to N; on the one-variable side all low primes are used. Terms at high primes of h or N can be omitted in (3) on true coprime squarefree rows, with the same negligible cost if the conditions are subsequently restored or dropped. All such high primes exceed w.

On actual prime reflections use precisely IP §4's application of Maynard III Theorem 1.2, slots $`b q_1q_4 c,q_2,q_3`$ where c is now the combined auxiliary product. Its exponent bound and the h bound $`h\le BN^a`$ are unchanged. The residue is N on the combined slots independently of the third. The two factors above Z in the first slot are $`q_1,q_4`$; choosing b among the primes above w costs at most a fixed-$`\eta`$ divisor bound in the discrepancy. Then h determines the proposed sign; c splits at w. Arbitrary logarithmic discrepancy saving suffices. On the one-variable side elementary rounding at level $`N^\xi`$ is negligible against the quotient length $`\gg N^{.5-a}`$.

In the principal model the low sieve contributes the usual factor at w, with relative error $`O_j(\eta^j)`$ for every j by the factorial bounds in IP §4. On the prime side its factor is $`\mathfrak S(N)e^{-\gamma_E}/(\eta\ell)`$; on the integer side it is $`e^{-\gamma_E}/(\eta\ell)`$, up to relative $`o_\eta(1)`$. In the high part the rates on the two sides are $`1/(p-1)`$ and $`1/p`$ respectively. At fixed $`\eta`$ each band sum tends to $`\lambda_i`$, the sum of squares tends to zero, and omitting primes of h or N is harmless uniformly in h. Thus its exact model multiplier is

~~~math
              \prod_i\sum_{l=0}^{k_i}(-\lambda_i)^l/l!+o_\eta(1)
                 = c_\eta\,\eta/\sigma+o_\eta(1).
~~~
In particular even a lower correction of the low sieve is multiplied by this same whole factor, not by the absolute coefficient sum. All high expansions are finite at fixed $`\eta`$; any dependent constants here are attached only to errors sent to zero in N. The error of the low sieve multiplies $`O(W_*)`$, which is polynomially bounded in $`1/\eta`$. Multiplying by the two interval constants in IP and JP proves (5).

## 3. The actual capacity and the cost of the extra rows

Call a label good if $`P^-v>Z`$ and it survives the two whole crossover windows of CR §4.1 for every proper nonempty factor of $`Q_4`$. On such a row its weight is 1. Any other label in (3) would have to use exactly the same b: n has precisely the prescribed number of primes through Z, and this number is fixed for all labels here. Its remaining quotient would then also be Z-rough, so the literal divisor proof of CR §4.1 rules it out. In particular this argument excludes competing **failed** labels too. Good rows therefore have exactly the claimed capacity, and E vanishes there.

Let $`Y_{\rm spill}`$ count the other labels with their full weights, including both failed crossings and every positive weight in (3) on a v having a prime at most Z. Then $`0\le E\le Y_{\rm spill}`$ pointwise. By subtraction of the actual good-label lower bounds in PR §4 from (5), in the iterated limsup,

~~~math
   b_{Y_{\rm spill}}\le .1\, e^{-\gamma_E}W_*/4,\qquad
   [P,Y_{\rm spill}]/H\le .1\, e^{-\gamma_E}W_*/2.                 \tag{6}
~~~
For instance in the prime estimate, in units $`e^{-\gamma_E}W_*/2`$, both signs together cost at most $`2(1.001-.98)`$ from the difference of the upper polynomial and the true high sieve, plus at most

~~~math
  4e^{\gamma_E}\cdot(2\cdot28\cdot300\cdot100/10^{-9})(a/\sigma)
~~~
from failed crossings, and a superpower error. The one-variable comparison with denominator $`e^{-\gamma_E}W_*/4`$ has at most twice this last allowance. Both leave room for (6) since $`a/\sigma=10^{-30}`$. Thus

~~~math
    b_{\Delta A},b_{\Delta B}\asymp_{\rm ls} W_*,
       \qquad [P,\Delta A]/H,[P,\Delta B]/H\asymp_{\rm ls} W_* .   \tag{7}
~~~
Their signed prime difference in (1) follows from (4)–(5) **without** (6), because E cancels exactly and $`\eta W_*=O(\eta^{.086})`$. Treating the small relative constant in (6) as an absolute error would not suffice.

## 4. Both original product gates, with the polynomial left in place

For $`G=Z_+,Z_-,E`$ we prove the actual identities

~~~math
 \begin{aligned}
   \mathscr N(G)/H&=2e^{-\gamma_E}b_G/\tau+O_{\rm ls}(\eta^{.0015}),\\
   \mathscr P(G)/H&=2e^{-\gamma_E}b_G/\tau-[P,G]/H
                                               +O_{\rm ls}(\eta^{.0015}).
 \end{aligned}                                                     \tag{8}
~~~
The full oriented products before capping or pair deletion follow from US §3. Indeed $`h>D`$ and its individual factors are below $`N^{.4}`$, so the largest prime of n is at most $`N/D`$. At fixed $`\eta`$, the possible labels, their counts, band tests on individual primes, threshold comparisons and positive parts are fixed-rank tests of bounded variation on the free largest prime. The fixed-parameter cost of the true interval-tree BV estimate is thus allowed; the grouped relative errors multiply $`b_G\ll_{\rm ls}X_*`$, not a pointwise divisor maximum. The narrow $`S_B`$ term is negligible at fixed $`\eta`$. These facts do not require $`P^-v>Z`$ for a label. We next give the cap and gate bounds; all upper estimates can use $`G\le Z_++Z_-`$.

### 4.1. Two-coordinate upper sieve

In the two applications below the n coordinate is $`n=hv`$, with its previously specified h and the weight $`1_{P^-v>w}\Lambda(v)`$. The other coordinate is m with a prescribed divisor $`d'`$, whose free quotient is sieved to $`z=N^\tau`$ as an upper bound. On the actual rows first omit common-prime exceptions with N, costing $`o_\eta(H)`$ by the rough support and the fixed-$`\eta`$ divisor bounds. The two fixed divisors h and $`d'`$ are coprime. Primes of $`hd'`$ can be omitted from the tests of the free quotients on the actual squarefree coprime rows, as can primes of N **above w** on those rows. At primes of N up to w, the two roots coalesce.

For clarity the joint upper bound, including (3), has model survival

~~~math
                  \ll \frac{\mathfrak S(N)}{\sigma\tau\ell^2}.     \tag{9}
~~~
Here it is crucial not to lose the $`1/\sigma`$ by replacing it with $`1/\eta`$. For all sufficiently small $`\eta`$ one has $`\eta<\tau<\sigma`$. At primes through w use the two-root grouped upper polynomial of IP §4, now at cutoff w. At primes in $`(w,z]`$ use a one-root grouped upper polynomial for the m quotient, with groups downwards from z truncated at w and even orders $`2\lfloor\xi/(100\tau)\rfloor+2i`$. Multiply these nonnegative majorants by the whole polynomial (3) on the n quotient. The total auxiliary exponent is at most

~~~math
           .04\xi+6\eta+.04\xi+6\tau+4004\sigma<\xi .
~~~
In the CRT main term, the low part is bounded by a constant times $`\mathfrak S(N)V_0(w)^2`$, with $`V_0(x)=\prod_{p\le x}(1-1/p)`$. In the two high parts each rate is $`1/p`$, with the two roots at a common prime mutually exclusive. The model differs from multiplying the two independent bracket values by an **additive** $`o_\eta(1)`$ in the high part: the absolute error of including the missing simultaneous choices is at most

~~~math
           \sum_{p>w}p^{-2}\prod_{w<p\le Z}(1+1/p)^2=o_\eta(1)
~~~
at fixed $`\eta`$. The low model factor is common to that estimate. The omitted primes above w change the models by $`o_\eta(1)`$ at fixed parameters, uniformly in the coordinates. Thus the two high factors are bounded by constant multiples of $`\eta/\tau`$ and $`c_\eta\eta/\sigma`$ respectively, by the one-root bracket bounds and §2. This gives (9) with constants uniform in $`\eta`$ after taking N to infinity. No absolute high coefficient sum replaces a signed principal bracket.

For the actual discrepancy one expands in the auxiliary products $`c_m,c_n`$, $`c_mc_n\le N^\xi`$. The multipliers in $`d'`$ are specified in the next paragraph. For fixed auxiliary choices, excluding primes of $`hd'`$ from the sieves is a separate coprimality test on each coordinate. In the low two-root part assign the prime to its chosen root, using only one copy for a coincident root. For each auxiliary choice the h weight is an indicator of one-variable labels; h already specifies b and the subset in CR (7). The other variable is either the shoulder prime or the strip witness of m. The two coefficients are separated apart from the coprimality in the CRT. As in JP §4, the dyadic upper lengths have sum and product $`O(N^{.5+3\xi})`$ and $`O(N^{1+5\xi})`$, with at most $`N^{2\xi+o(1)}`$ fixed assignments, one multiplier and the auxiliary products. The same fixed-target discrepancy argument recalled above and in [JP §4](joint-packet-pruning.md) discrepancy is $`o_\eta(H)`$. No new scan over the individual small primes of h has been introduced. This verifies the use of (9) also on the actual reflected pairs.

### 4.2. The two applications

For a double shoulder hit on m, write $`m=p_1 p_2 t`$, $`T<p_i\le X`$ as in US §5, and set $`d'=tp_1`$ with the multiplier $`t\le N^\xi`$. Write $`\lambda=\log_N(X/T)<\epsilon/\tau`$. The reciprocal costs of t and $`p_1`$ are $`O(\lambda/\epsilon)`$ and $`O(\epsilon/\tau)`$; $`p_2`$ is upper-sieved to z. By (9), with $`\sum_h1/h=O_{\rm ls}(\sigma W_*)`$, the total normalized cost is

~~~math
                  O_{\rm ls}(\lambda W_*/\tau^2)
                         =O_{\rm ls}(\eta^{.085}).
~~~
The low-count deletion on n is impossible because (7) of PR is imposed on every label, including spills. For the deletion with m as witness use the very-long-tail argument of UG §2 (*An unordered-pair deletion for the actual rough critical strip*). Here the left bound is $`4^{\omega(n)}`$: at most $`2^{\omega(n)}`$ choices of h times $`\Lambda\le2^{\omega(n)}`$. To check the slight change, UG (4) with $`2^{\omega(m)}4^{\omega(n)}s^{\omega_{>z}(m)}`$ has right side $`O_s(\eta^{-6}\tau^{-2s})`$. In its n prefix proof replace the discarded $`2^{j+1}`$ by $`4^{j+1}`$, the Euler product cost $`\eta^{-2}`$ by $`\eta^{-4}`$, and choose the Rankin constant with both $`4e^{-.1T'}<1/2`$ and $`2s e^{-.1T'}<1/2`$. Everything else in that proof is unchanged. Taking $`s=e^{25000}`$ makes $`\omega_{>z}(m)>.0004L`$ cost $`o_{\rm ls}(\eta^2)`$.

For the rest take $`d'=a_m d`$ as in JP, d an original strip witness and $`a_m\le N^\xi`$ the complete small part of $`m/d`$, with the same restrictions from UG §3. The smallest prime of n can now be in the quotient v. It still has exponent at most $`1.2\eta`$ because of the fixed label, so the relaxed upper endpoint $`1.3\eta`$ used in CR §5 remains valid: the right side of the low-count test increases with the opposite minimum. The bound from (9) combined with UG §3 is therefore

~~~math
      O_{\rm ls}\!\left((1+L)^2\eta^{.002-.0004\log2+.956986} W_*\right)
                          =O_{\rm ls}(\eta^{.044}).
~~~
The weak threshold $`u>\epsilon`$ is automatic for US's two right columns. These estimates prove (8) with the original cap and both original gate directions.

## 5. What has been subtracted

Subtract (8) for $`Z_+-E=\Delta A`$ from US (2). By (7) the two normalized product decreases are

~~~math
 \begin{aligned}
   (\mathscr N(A_0)-\mathscr N(A'))/H
       &=2e^{-\gamma_E} b_{\Delta A}/\tau+O_{\rm ls}(\eta^{.0015}),\\
   (\mathscr P(A_0)-\mathscr P(A'))/H
       &=2e^{-\gamma_E} b_{\Delta A}/\tau-[P,\Delta A]/H
                                           +O_{\rm ls}(\eta^{.0015}).
 \end{aligned}
~~~
Each is of order $`X_*/\tau`$ since the prime term is $`O_{\rm ls}(X_*)`$ and $`\tau\to0`$. Their difference combines with the prime payment change by (4)–(5), yielding precisely (1). The changes are therefore large reductions in opposing absolute amounts, not independent gains of those sizes.

For the remaining lower bounds choose PR §4's second first-prime range $`(1.25,1.35]\eta`$ and genuine Z-rough quotients, keeping the original rejection as there. A good label from this second family has no prime at all in $`(1.1,1.2]\eta`$ in exponent. It cannot have a label from (3) **even one on a non-rough quotient**. This gives the two lower bounds on b and the two on actual primes with $`A',B'`$ in place of $`A_0,B_0`$. By (8) and US (2) the new products still have the same formulas in terms of $`b_{A'}`$ and $`[P,A']`$. The upper bounds for all four new costs follow either by the positive aggregate decreases or the following rank estimate. This completes (2).

For precision the same upper rank estimate (6) of PR holds on the new columns. It suffices to check $`Z_++Z_-`$. Their labels have

~~~math
      \omega(h)=\lfloor\log_2(a/(C_0M\eta))\rfloor+6
                =\beta L+O(1)
~~~
with the fixed constants of PR. For $`r\in(\beta/2,\beta/\sqrt2)`$, uniformly as $`\eta`$ decreases after the N limit,

~~~math
  \sum_{\substack{v\le Y\\P^-v>w,\ \mu^2(v)=1}}
       \Lambda(v)r^{\omega(v)}\ll_{\sigma,r} Y/\ell
                  \qquad (N^{.4}\le Y\le N).                       \tag{10}
~~~
To see this, discard $`v\le N^{.3}`$ at negligible cost at fixed $`\eta`$, then weight by $`\log v`$ and extract a prime p with its logarithm. For $`p>Z`$ the polynomial does not change; Chebyshev on p leaves $`O_r(Y)`$ times the harmonic sum of $`r^{\omega}\Lambda`$ on the cofactor. The factors above Z cost $`O_{\sigma,r}(1)`$. In a band i the unnormalized harmonic factor is bounded by

~~~math
         1+\sum_{j>k_i}(2r C)^j/j!,
~~~
where the reciprocal prime mass per band is at most an absolute C. Their product is bounded. For $`p\in\mathcal I_i`$ the cofactor has j primes in that band and the required polynomial there becomes $`U_{k_i}(j+1)={j\choose k_i}`$. Its harmonic sum is bounded by $`e^{rC}(rC)^{k_i}/k_i!`$; sum over i, using the previous product on all other bands. This proves (10). Summing $`Y\asymp N/h`$ over h, with the exact $`r^{\omega(h)}`$, gives $`b_{r^\omega(Z_++Z_-)}\ll_{\rm ls,r}X_*r^{\beta L}`$. The nonnegative actual prime and product upper transfers of CR §3 then give (6) of PR for the new costs. Consequently the aggregate removal **and** the remaining costs have bounded-width concentration on the same moving $`\beta L`$ scale, with the proviso that pointwise changes have either sign (their absolute values are dominated by the sum of the old and new costs).

The signed remainder in (1) is not evaluated here. Even exact positive-fraction removal on all four costs need not alter the rank location of the unknown term or make its sign automatic.
