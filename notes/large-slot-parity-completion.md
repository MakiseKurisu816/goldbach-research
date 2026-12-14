# Two sign reversals when one large prime slot is completed

Take PL = [A fixed positive lower bound for the actual left correction against reflected primes](prime-left-correction-template.md), TN = [A strictly positive signed net on a full family of reflected rows](template-signed-net.md). All notation and quantifiers are as in TN, in particular $`\sigma=10^{20}\delta<10^{-9}`$, the .098 version of the angular bins with cap .099, and the strict left versus strict right orientation. We prove that adding the two-factor branch more than consumes the original positive net, but completing the same slot to **every** squarefree factorization above the fixed .100 cutoff restores a smaller positive lower bound. This is a stress test for extending a **single** positive family by suppressing large-prime parity information. It is not a claim that the full remaining signed sum is negative.

## 1. A twin family with the same gate

Let $`\mathcal G_1=\mathcal G`$ of TN. In the second family $`\mathcal G_2`$, change **only** the condition on $`q_1`$. It must now be $`ab`$, with a and b distinct primes

~~~math
                 N^{.100}<a<b .
~~~
Keep $`Q=\log_N q_1`$, the coupled window $`11.49<\log_N(B/R)/\delta\le11.51`$, and every other condition of TN §1. In particular $`R=q_1q_2q_3q_4`$, $`h=Rps_1s_2t`$, and the no-extra-crossing exclusion is still required for **all** nonidentity proper divisors x of R, not just those treating $`ab`$ as a unit. We have $`.390<Q<.397`$ and $`Q<.396`$ eventually, since $`\log_N q_2+\log_N q_3+\log_N q_4>.104`$. Both a and b thus have exponent below .296 and above the angular cap .099.

In both families the only critical $`d\mid m/p`$ in $`(B/p,B]`$ are

~~~math
                   Rt,\quad Rs_1s_2,\quad fs_1s_2,\quad ft .
~~~
The PL enumeration did not use primality of $`q_1`$ beyond the list of x and the signs. The signs of the first two terms are reversed in $`\mathcal G_2`$; their sum is still zero and the other two terms cancel as before. The only narrow divisor is $`d_*=Rs_1s_2`$, with sign now $`-1`$. The four primes below Z and this unique narrow divisor recover R, its three sub-cap primes $`q_2,q_3,q_4`$ and the remaining factor $`q_1`$ uniquely. Thus good labels cannot overlap either within or between the two families.

On either family $`V_w=U=0`$. Write $`\lambda=(p,s_1,s_2,t,q_2,q_3,q_4)`$ for the common seven prime slots. The allowed gate at a bin j is

~~~math
 c_j(\lambda)=1_{\{\text{no divisor of }q_2q_3q_4s_1s_2
                         \text{ has exponent in }[a_j,.099]\}},
             \qquad c_\infty=1.
~~~
No factor from $`q_1`$ is small enough to enter it. Therefore $`C(m;n)=(-1)^{r+1}c_j(\lambda)`$ on $`\mathcal G_r`$ for $`r=1,2`$, where j is the actual gap bin of n. In particular $`H_0=0`$ on the entire second family, since $`C_0=0`$ there and all other columns are nonpositive. When $`c_j(\lambda)=1`$, necessarily $`\gamma(n)>.073`$, hence $`C(n;m)=0`$. Thus the full original products of TN (3), even on the second family, are

~~~math
 \mathcal J_U(m,n)=R_*(m;n)R_*(n;m)
                      =(-1)^{r+1}c_j(\lambda)(-V_w(n)).            \tag{1}
~~~
No opposite primality restriction has been imposed on either family.

## 2. The common signed right profile

On $`(N/2,3N/4]`$, let $`F_{3,j}`$ indicate squarefree integers in gap bin j with $`\gamma>.073`$ and three prime factors all of exponent in $`(.145,.427]`$. For $`F_{5,j}`$, replace three by five and use $`(.145,.237]`$. The gap condition is included in both, including the far bin. The proof of TN §2 shows that on our occupied gates **exactly**

~~~math
 c_j(\lambda)(-V_w(n))
     =\sum_i c_i(\lambda)\big(2F_{3,i}(n)-6F_{5,i}(n)\big).          \tag{2}
~~~
Indeed every nonzero right row in the surviving gap has only the stated ranks and factors. Conversely three factors in the stated range each lie below B and every complementary pair exceeds B; at rank five all pairs are below B and every triple exceeds B by the gap and the minimum exponent. No squareful or non-rough row contributes. The same formula also vanishes when the actual gate is zero.

Use the nonnegative masses

~~~math
 D_k(\lambda)=\frac{4\ell}{N}\sum_i c_i(\lambda)\sum_n F_{k,i}(n),
 \qquad k=3,5 .
~~~
Uniformly in $`\lambda`$, TN (2),(5) give

~~~math
              D_3(\lambda)\ge.1521-o(1),\qquad
              D_5(\lambda)\le.0094+o(1),                            \tag{3}
~~~
since every row of TN's smaller three-factor box has $`\gamma\ge.080`$, and all the five-factor boxes are disjoint subsets of TN's larger one. Both masses are bounded by an absolute constant, for example by the same reciprocal PNT over the larger fixed boxes. We use the very same $`D_k(\lambda)`$ in both families, not an independently optimized majorant on the positive side.

Let $`W_r(\lambda)`$ be the sum of $`1/q_1`$ over the indicated coupled window for family r, before the f conditions. Then, uniformly at fixed $`\eta`$ for all seven-tuple labels, eventually

~~~math
                         1.06 W_1<W_2<1.09 W_1 .                    \tag{4}
~~~
To see this write I for the exponent interval of $`q_1`$, of width $`.02\delta`$. Reciprocal PNT gives $`W_1=\int_I dQ/Q+o_\eta(1)`$. For the semiprime weight integrate first over $`x=\log_N a`$, then over $`\log_N b=Q-x`$:

~~~math
 W_2=\int_I\int_{.100}^{Q/2}\frac{dx\,dQ}{x(Q-x)}+o_\eta(1)
    =\int_I\log\!\left(\frac{Q-.100}{.100}\right)\frac{dQ}{Q}
                     +o_\eta(1).
~~~
Uniformity follows from reciprocal PNT away from zero with a moving upper and lower interval bound, or fixed mesh Riemann sums and a uniform boundary strip. The diagonal costs $`o(1)`$. The logarithm lies between $`\log2.90>1.06`$ and $`\log2.96<1.09`$, and $`W_1\gg\delta`$ at fixed $`\eta`$. Define $`\Lambda_\lambda=p s_1s_2t q_2q_3q_4`$ and $`\Sigma_r=\sum_\lambda W_r(\lambda)/\Lambda_\lambda`$; thus $`\Sigma_1`$ is TN's $`\Sigma`$, and (4) applies also to the total masses.

## 3. Counts with the identical true right gate

Write $`\mathcal N_{r,k}`$ for the nonnegative labeled count before excluding extra crossings, with weight $`\sum_j c_j(\lambda)F_{k,j}(N-m)`$. Put

~~~math
       A_{r,k}=\sum_{\lambda}\frac{W_r(\lambda)}{\Lambda_\lambda}
                                    D_k(\lambda),\qquad d_0=.0001.
~~~
For $`r=1,2`$, and for the third branch specified below, we have

~~~math
 \left|\frac{\sigma}{H}\mathcal N_{r,k}
            -\frac{e^{-\gamma_E}}2 A_{r,k}\right|
    \le d_0\,\frac{e^{-\gamma_E}}2 A_{r,k}
                 +o_\eta(\Sigma_1).                                \tag{5}
~~~
In fact the proof of TN §3 (6) holds with $`F_{k,j}`$ in place of its boxes. The largest exponent .427 still lies below $`.101\cdot5`$; all prime slots have exponent above .145, and the gap tests are a finite collection of subgroup product comparisons to fixed thresholds. The bin endpoints are fixed at fixed $`\eta`$, and each $`c_j(\lambda)`$ is a bounded coefficient on the labels, not a joint predicate inside the progression error. There is no need for uniformity in a growing bin count when taking the fixed-$`\eta`$ limit. In the modulus $`v=hc`$ of TN §4, c is the auxiliary small-prime sieve modulus. The two selected primes $`q_2,q_3`$ and their exponents have not changed. All large prime factors in v above Z are precisely $`q_2,q_3,q_4`$ and the primes of $`q_1`$, distinguishable by the cap and the three sub-cap intervals. The four small tags are chosen in $`O(\ell^4)`$ ways; c is then fixed. The same nonunit, square and principal-term estimates apply, since h now has at most ten prime factors and the same size. The grouped lower and upper model errors in PL §3 are in fact smaller than $`d_0`$: $`e^{60}\sum_{i\ge0}20^{201+2i}/(201+2i)!<10^{-80}`$, and the product/subtraction bounds there cost less than $`10^{-78}`$. It is the actual nonnegative mass $`A_{r,k}`$ that multiplies these errors. This proves (5), with its factor $`1/2`$ coming from the interval normalization in $`D_k`$, not from ordering the factors of $`q_1`$.

Removing the bad labels for this count costs at most

~~~math
 \limsup_N\frac{\sigma}{H\Sigma_r}\mathcal E_{r,k}
       \ \le\ E_r=
       \frac{2(2^{3+r}-2)\,16\cdot300\cdot100}{\zeta\,10^{20}},
 \qquad
   E_1=.0001344,\quad E_2=.000288,\quad E_3=.0005952.                \tag{6}
~~~
Indeed the proper nonempty x choices now number $`2^{3+r}-2`$, including the divisors that split $`q_1`$. Every x and $`R/x`$ still exceeds $`N^{.001}`$, so the lower lengths $`N^{.0009}`$ for u and its complementary variable and the reciprocal bound $`300/10^{20}`$ for u remain as in PL §5. All right rows counted are $`N^{.145}`$-rough, so the true two-root sieve of TN (8) applies after excluding genuine shared primes of N as there. The factor 16 counts every y including those involving p. For the estimate of a signed sum we pay this cost only on signs whose removal hurts the claimed inequality.

## 4. The first two branches together have strictly negative net

Write

~~~math
 \mathcal D_r=\sum_{m\in\mathcal G_r}\mathcal J_U(m,N-m),\qquad
 \mathcal L_s=\frac{\sigma}{H\Sigma_1}\sum_{r=1}^s\mathcal D_r .
~~~
TN (9) gives $`\liminf\mathcal L_1>.05`$. Nonetheless

~~~math
                    \boxed{\limsup\mathcal L_2<-.0015.}           \tag{7}
~~~
Indeed, for an upper bound the favorable three-prime terms of branch one and the five-prime terms of branch two need **no** bad subtraction. Pay $`6E_1`$ and $`2\cdot1.09 E_2`$ for their respective opposite terms. By (1)–(5), before these costs the upper bound on the normalized sum is at most

~~~math
 \begin{split}
 e^{-\gamma_E}\big(
  &[(1+d_0)-1.06(1-d_0)]\, .1521\\
  &+3[1.09(1+d_0)-(1-d_0)]\, .0094\big)+o_\eta(1).
 \end{split}
~~~
Here (4) was applied for each fixed $`\lambda`$ to the **same** $`D_3,D_5`$, then (3) and $`\sum W_1/\Lambda_\lambda=\Sigma_1`$ were used. The expression inside parentheses is $`-.0065507736`$. Since $`e^{-\gamma_E}>1/2`$, adding $`6E_1+2\cdot1.09 E_2=.00143424`$ proves (7). In particular this is not merely a negative subfamily somewhere on the other side: its full absolute net strictly outweighs the original positive family, at every sufficiently large even target.

## 5. Completion of this slot restores a positive net

Now allow $`q_1`$ to be **any** squarefree integer with all primes above $`N^{.100}`$ and with exactly the old coupled exponent window. Since $`Q<.396`$, this adds only the new case $`q_1=abc,\ a<b<c`$, defining $`\mathcal G_3`$ with the same no-extra-crossing rule. Here the letter c denotes the third prime, not an auxiliary sieve modulus. The unique-label recovery and gate are unchanged, and the first two signs in the PL critical table are back to those of $`\mathcal G_1`$; $`H_0=1`$. Equations (1)–(3), (5) and (6) apply. Define $`W_3,\Sigma_3`$ as above. With $`b=.100`$, the limiting ratio density relative to $`dQ/Q`$ is

~~~math
 r_3(Q)=\frac12\int_{\substack{x,y>b\\x+y<Q-b}}\frac{dx\,dy}{xy}
                \le\frac{(.396-3b)^2}{4b^2}=.2304 .
~~~
In detail the unordered reciprocal prime measure starts with the factor $`1/6`$ on the fully ordered three-prime simplex. Multiplying the density by Q and using $`Q=x+y+(Q-x-y)`$ gives three equal terms, leaving the factor $`1/2`$. Equal primes have vanishing mass. Uniformity in the moving window follows as for (4), so $`W_3\le.231 W_1`$ for large N.

After scaling x and y by b and integrating at fixed sum t, one obtains

~~~math
 r_3(Q)=\int_2^{Q/b-1}\frac{\log(t-1)}t\,dt,\qquad
 1-\log(Q/b-1)+r_3(Q)=\varrho(Q/b-1).
~~~
Here $`\varrho`$ is the Dickman function, specified on $`[2,3]`$ by the displayed formula, equivalently by $`u\varrho'(u)=-\varrho(u-1)`$, $`\varrho=1`$ on $`[0,1]`$. It decreases, and

~~~math
 \varrho(3)
  =1-\log3+\int_2^3\frac{\log(t-1)}t\,dt
  >\tfrac13+\log(3/4)>.045 ,
~~~
using $`\log(t-1)\ge 2(t-2)/t`$. Thus for all seven-tuples, eventually

~~~math
 d_\lambda=(W_1-W_2+W_3)/W_1>.045,\qquad
 e_\lambda=d_0(W_1+W_2+W_3)/W_1<.000233 .
~~~
All W here have argument $`\lambda`$, and the margin absorbs the uniform fixed-$`\eta`$ PNT errors.

For the sum of all three branches, before crossing losses, (5) now gives a lower bound on $`\mathcal L_3`$ equal to the $`W_1/\Lambda_\lambda`$-weighted average, up to $`o_\eta(1)`$, of

~~~math
 e^{-\gamma_E}\big((d_\lambda-e_\lambda)D_3(\lambda)
                       -3(d_\lambda+e_\lambda)D_5(\lambda)\big).
~~~
Using $`D_3-3D_5\ge.1521-3\cdot.0094-o(1)>0`$, this average is at least

~~~math
 \tfrac12\big[(.045-.000233)\,.1521
               -3(.045+.000233)\,.0094\big]-o_\eta(1).
~~~
Now the harmful bad-label subtractions are on the three-prime test of branches one and three, and on the five-prime test of branch two. Their combined cost is at most

~~~math
            2E_1+6\cdot1.09 E_2+2\cdot.231 E_3
                              <.002429 .
~~~
Consequently

~~~math
                        \boxed{\liminf\mathcal L_3>.0003 .}        \tag{8}
~~~
This comparison uses the common right profile throughout. Bounding each complete family first by independent worst cases would not establish these reversals.

## 6. Orders, correction and scope

The sets are disjoint and lie strictly on the left. For the original signed product the full ordered contributions are therefore exactly twice the one-orientation values, with no midpoint. In the LC corrected comparison apply TN §5 only to $`\mathcal G_1`$ and $`\mathcal G_3`$, since on $`\mathcal G_2`$ the correction is identically zero. The added branch has at most two more fixed prime slots than the old one, and its label and proper-crossing tests are still finite Boolean combinations of single-integer power or subset-product comparisons. Its unique narrow divisor supplies the very same balanced subset and its ordinary mass is $`O_{\rm ls}(\Sigma_3/\sigma)`$; hence TN (10)–(12) hold with its own assigned correction and scalar. The aggregate error is superpower-small in $`\eta`$, not a pointwise identity on prime reflections. The correction on the complementary rows stays unchanged. The same conclusions hold with the product subjected to the original unordered gate, by the absolute loss bounds of TN §5, leaving the assigned gains in the comparison.

In particular $`\liminf_N\Sigma_1/\sigma>6\cdot10^{-35}`$. The full ordered assigned contributions, divided by H, have negative limsup below $`-10^{-38}`$ for the first two branches and positive liminf above $`10^{-38}`$ for all three, even after those vanishing errors for sufficiently small fixed $`\eta`$. These are two **nested**, not additive, tests. The completion has only been done for a particular slot, at a fixed cap and fixed other labels. It does not cover the complementary families or determine a sign for the target as a whole.
