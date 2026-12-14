# Simultaneously shrinking the two prime costs and the two retained products

Use [IP](isolated-subset-payments.md) and [US](unit-prime-shoulder.md). We work at the same even integer, with the same two half intervals, the same narrow strip, the same unit shoulder, and the same unordered gate. We do **not** assume that a bad packet is signed by its designated label. Instead we cap a proposed cancellation at the true capacity and transfer any excess to the opposite column. The aggregate contribution from those transfers will be estimated.

## 1. A deterministic change of the left capacities

Use $`H=\mathfrak S(N)N/(2\ell^2),\ \ell=\log N,\ L=\log(1/\eta),\ \delta=\eta^{.999},\ D=B/N^\delta,\ \epsilon=\eta^{.9995},\ \tau=10^{-8}/((K+1)(1+L)),\ z=N^\tau`$, $`w=N^\eta`$ and $`B=\sqrt N/\ell^A`$ of US. The left integer is $`n<N/2`$; $`m=N-n`$ is the right. All brackets, one-variable left masses $`b_G`$, $`\sum_{\rm ret}`$, $`A_0,B_0,J_0,\Theta`$ have the precise meanings of US §§1–2. In particular $`[P,G]=\sum_{n\in J_-}P(N-n)G(n)`$ and b does not include any right conditioning. For any nonnegative left column G put

~~~math
             \mathscr P(G)=\sum_{\rm ret} J_0(m)G(n),\qquad
             \mathscr N(G)=\sum_{\rm ret}\Theta(m)G(n).
~~~
These are actual **disjoint** nonnegative products on w-rough squarefree left support, not independent main terms.

Use a third version of IP §2's packets:

~~~math
       a=L^{-3},\qquad \sigma=L^{-2},\qquad Z=N^\sigma,\qquad
              1.41R\le k\le1.43R,\quad R=\log(a/(100M_*\delta)).
                                                                    \tag{1}
~~~
Take $`\eta`$ sufficiently small first, so $`M_*=2^{4000}`$ remains fixed, $`10^{20}a\le\sigma<\tau`$ and all the smallness requirements of IP hold. All other slots, isolation (3), the two windows (4), the total cap on b and the count of primes through z are unchanged. On a squarefree $`N/4\le n<N/2`$, count **every** label $`n=hf`$ with $`P^-f>Z,\ h=bQ_4`$ as in IP §2, **before** applying the extra-crossing test (5) there. Let $`Z_+(n),Z_-(n)`$ count them according to the *proposed* sign $`(-1)^{|I|}`$ in $`E_1`$ or its negative in $`E_2`$; use zero off this support. The sign is not asserted to equal $`M_D(n)`$ until a label passes the crossing test. These integer counts depend only on the actual left factorization, not the primality of m.

Define nonnegative integers

~~~math
 \boxed{\quad
 A_1=(A_0-Z_+)_+ +(Z_--B_0)_+,\qquad
 B_1=(B_0-Z_-)_+ +(Z_+-A_0)_+ .
 \quad}                                                             \tag{2}
~~~
Write $`\Delta A=A_0-A_1,\ \Delta B=B_0-B_1`$. Keep the US limit convention: first fix $`\eta>0`$, then $`N\to\infty`$ through even numbers, and finally let $`\eta\downarrow0`$. Our result is

~~~math
 \boxed{\displaystyle
 \frac{g(N)}{2H}=
        \frac{[P,B_1]+\mathscr P(A_1)-\mathscr N(A_1)}H
                                   +O_{\rm ls}(\eta^{.0015}).}      \tag{3}
~~~
Moreover the amounts actually removed satisfy

~~~math
 \begin{aligned}
 [P,\Delta A]/H,\ [P,\Delta B]/H &\gg_{\rm ls}\eta^{-.90},
 & |[P,\Delta A-\Delta B]|/H&=O_{\rm ls}(\eta^{.090}),\\
 b_{\Delta A},\ b_{\Delta B}&\gg_{\rm ls}\eta^{-.90},\\
 (\mathscr P(A_0)-\mathscr P(A_1))/H,\
 (\mathscr N(A_0)-\mathscr N(A_1))/H&\gg_{\rm ls}\eta^{-.90}/\tau .
 \end{aligned}                                                       \tag{4}
~~~
Here $`\gg_{\rm ls}`$ is the positive lower bound on the N-liminf, with a constant independent of sufficiently small $`\eta`$. These are strict reductions in each aggregate cost, not pointwise domination of the new columns. The errors and the reductions are in the **same** formula. No positive net amount of the sizes in (4) can be added to (3).

## 2. Real label weights, including failures

Use IP §3's marked integral $`\mathcal S`$ with the extra upper count in (1). Under its marked Poisson law the extra cut also has probability tending to 1: the mean of k is $`1.42R`$. The mean number of coordinates below $`\tau`$ is $`1.42R`$ as well, since $`a/100<\tau`$ eventually, and $`R=(.999+o(1))L`$. The maximum-differing-atom proof of isolation is unchanged. The same expectation, bounding $`(2/1.42)^k`$ from above **also** on this cut, gives

~~~math
 \tfrac12e^{s_*R}\le\mathcal S\le e^{s^*R},\qquad
 \begin{cases}
 s_*=1.42+1.41\log(2/1.42)=1.90291133\ldots,\\
 s^*=1.42+1.43\log(2/1.42)=1.90976114\ldots .
 \end{cases}
~~~
For the actual reciprocal label sums $`\Sigma_\pm`$ and their limits from IP (9), write

~~~math
     W_\eta=\frac{\Sigma_+^\infty+\Sigma_-^\infty}{2\sigma}.
~~~
Thus

~~~math
 \eta^{-.90}\ll W_\eta\ll\eta^{-.909},\qquad
   (\Sigma_+^\infty-\Sigma_-^\infty)/\sigma=O(\eta^{.090}).          \tag{5}
~~~
Indeed the exponents before absorbing powers of L in the first two bounds are $`.999(s_*-1)=.9020084\ldots`$ and $`.999(s^*-1)=.9088513\ldots`$. The absolute difference is $`O(\delta^2 e^{s^*R}/\sigma)`$, with $`.999(2-s^*)=.0901486\ldots`$. The equal-width windows are used *before* rejecting failed labels.

The actual prime estimate (10) of IP applies on these labels: first fix $`\eta`$, restore the full h from the first modulus slot at fixed-$`\eta`$ cost only on the discrepancy, and use $`hc\le B N^{a+\xi}`$ with the same two split primes and residue N. The relative grouped error at $`\sigma=L^{-2}`$ is superpower-small by factorial decay. We have

~~~math
       [P,Z_\pm]/H\simeq
          \frac{e^{-\gamma_E}}{2\sigma}\Sigma_\pm^\infty,\qquad
       b_{Z_\pm}\simeq
          \frac{e^{-\gamma_E}}{4\sigma}\Sigma_\pm^\infty .            \tag{6}
~~~
For the one-variable assertion, for each h sieve the free integer f in $`[N/(4h),N/(2h))`$ to Z. The same grouped orders of IP §4 use one forbidden root and level $`N^\xi`$. The interval length is $`\gg N^{.5-a}`$, so rounding is uniformly negligible; outer squarefree exceptions cost $`o_\eta(N/\ell)`$ in total. Multiplication by $`\ell/N`$ gives the coefficient $`1/4`$, not the paired coefficient $`1/2`$. The notation $`\simeq`$ allows errors smaller than any fixed power of $`\eta`$ in the iterated limsup.

Let $`Y_{\rm bad}`$ be the number of these labels of either sign failing IP (5) on n. Then

~~~math
          b_{Y_{\rm bad}}+[P,Y_{\rm bad}]/H
                         \ll_{\rm ls} (a/\sigma)W_\eta
                                      =W_\eta/L .                 \tag{7}
~~~
The prime assertion is IP (11) with the same 28 choices of a proper slot product and a window; the $`1/\zeta`$ there is an absolute constant. For the first assertion use exactly the same $`j\mid f`$ windows of ratio $`b\le N^a`$, of reciprocal cost $`O(a/\sigma)`$ each. The remaining factor $`f/j`$ has interval length $`\gg N^{.0009}`$ and its Z-rough count is $`O(N/(h j\sigma\ell))`$ by the one-root upper sieve. Sum first j, then h with weight $`1/h`$; this proves (7) without any exponential factor in k.

## 3. Accounting at each actual n

The identity

~~~math
               \Delta A-\Delta B=Z_+-Z_-                            \tag{8}
~~~
is immediate from $`x_+-(-x)_+=x`$. More explicitly, put
$`E=(Z_+-A_0)_++(Z_--B_0)_+`$. Then

~~~math
              \Delta A=Z_+-E,\qquad
              \Delta B=Z_--E,\qquad 0\le E\le Y_{\rm bad}.           \tag{9}
~~~
For the last inequality recall IP §2: if any label survives (5), that same proof rules out **every** different label before (5), by the complementary divisor check. The unique good label has unit capacity of the asserted sign, so E is zero. When no label survives, the trivial bound by $`Z_++Z_-`$ is exactly the bad count. This proves that no unit of unmapped negative weight is simply discarded. In particular a row may get additional mass from (2), accounted for on both sides by the *same* E.

Equations (5)–(9) imply

~~~math
 \begin{split}
 b_{\Delta A},\ b_{\Delta B}
      &=\tfrac14 e^{-\gamma_E}W_\eta
                                +O_{\rm ls}(W_\eta/L),\\
 [P,\Delta A]/H,\ [P,\Delta B]/H
      &=\tfrac12 e^{-\gamma_E}W_\eta
                                +O_{\rm ls}(W_\eta/L).
 \end{split}                                                        \tag{10}
~~~
Each comma-separated quantity obeys the equality. In their differences E cancels exactly. In particular the two **prime** reductions differ by only $`O_{\rm ls}(\eta^{.090})`$, not merely $`O_{\rm ls}(W_\eta/L)`$. Every label here, including a bad one, has at least $`.8L`$ primes through z. Thus every pairing with an actual prime on its right survives the original unordered exclusions pointwise.

## 4. Both products on the original retained set

We verify the additional estimates needed to use the same unit prime shoulder without enlarging the error. The following assertions hold for $`G=Z_+,Z_-`$ and E:

~~~math
 \begin{split}
   \mathscr N(G)/H&=2e^{-\gamma_E} b_G/\tau
                                           +O_{\rm ls}(\eta^{.0015}),\\
   \mathscr P(G)/H&=2e^{-\gamma_E} b_G/\tau-[P,G]/H
                                           +O_{\rm ls}(\eta^{.0015}).
 \end{split}                                                        \tag{11}
~~~
For the full oriented sums and the shoulder with multiplicity this follows from US §3. To see this carefully, each true n is squarefree w-rough, and nonzero labels have largest prime at most $`N/D`$: $`h=D N^{d_b-x}>D`$ in IP's notation, the four prime slots and b lie below $`N^{.4}`$, and $`f<N/D`$. Membership, comparisons of subset ratios, the total number of qualifying labels and (2) are all fixed-rank tests with finitely many changes in the largest prime at each fixed complementary factor and fixed $`\eta`$. Thus ordinary interval-tree BV applies. The number of h labels is at most $`\tau_2(n)`$, the divisor count, since h determines the label. The true main term uses (6) and $`E\le Z_++Z_-`$; no $`2^{1/\eta}`$ multiplies a relative error. The $`S_B`$ term on the right is negligible as in US §2.

For the cap and the bad pairs it is enough to majorize G by $`Z_++Z_-`$ and use the actual progressions $`h\mid n`$, with $`h=bQ_4`$ and cofactor f sieved to Z. On this arm the **combined** harmonic cost including its sieve is $`O(W_\eta)`$. We spell out the simultaneous estimates.

* A double hit on the right has $`m=p_1 p_2 t`$, $`T<p_i\le X`$ with $`T=X^{\exp(-\epsilon/\tau)},\,X=B/N^{\delta/2}`$ of US. Put $`\lambda=\log_N(X/T)<\epsilon/\tau`$. As in US §5, t lies in $`[N/(2X^2),N/T^2]`$, is $`N^\epsilon`$-rough, and has harmonic mass $`O(\lambda/\epsilon)`$. The $`p_1`$ mass is $`O(\epsilon/\tau)`$; sieve the free $`p_2`$ only to z. Thus the normalized cap cost is

~~~math
          O_{\rm ls}(\lambda W_\eta/\tau^2)
                        =O_{\rm ls}(\eta^{.089}),
~~~
since $`.9995-.909>.089`$ absorbs $`O_K((1+L)^3)`$.
* The unordered deletion with n as the low-count witness is impossible by the $`.8L`$ cutoff. For m as low-count witness, first remove $`\omega_{>z}(m)>.0004 L`$ as in UG §2 (*An unordered-pair deletion for the actual rough critical strip*), since the weights are dominated by a constant times $`\tau_2(m)\tau_2(n)`$. For the rest the actual minimum on n has exponent in $`(.010,.011]\delta`$, so use UG §3 with the count relaxed using upper endpoint $`.012\delta`$. This costs

~~~math
       O_K\big((1+L)^2\eta^{.002-.0004\log2}\delta^{.956986}\big)
~~~
on m. The right support is majorized there by the existence of an arbitrary original strip witness, without using the shoulder condition or any new angular restriction. Multiplying by $`O(W_\eta)`$ gives $`O_{\rm ls}(\eta^{.047})`$ because
$`.002-.0004\log2+.999\cdot.956986-.909>.048`$.

For both estimates remove real common-prime exceptions with N before the elementary grouped upper sieve. At fixed $`\eta`$ they cost $`o_\eta(H)`$ by the squarefree rough support and the divisor bound. Sieve the two cofactors to $`z,Z`$ together, with level $`N^\xi`$ as in US §5; omit primes of the actual moduli, all greater than w, and coalesce the roots at primes of N. In the first estimate the integer coordinates are $`t p_1 c_1,\ h c_2`$; in the second they are $`a_m d c_1,\ h c_2`$ where d is the m witness and $`a_m`$ is UG's complete small part of $`m/d`$. In either case fix the multiplier $`t`$ or $`a_m`$ (each $`\le N^\xi`$) and the auxiliary factors $`c_1c_2\le N^\xi`$. The h weight is a single-variable indicator, **not** a separate scan over b or the subsets. All variable weights are separated apart from coprimality. Since $`h\le B N^a,\ a<\xi`$, the sum and product of dyadic upper lengths are $`O(N^{.5+3\xi})`$, $`O(N^{1+5\xi})`$. the divisor discrepancy estimate §3's discrepancy with at most $`N^{2\xi+o(1)}`$ fixed choices is $`o_\eta(H)`$. This justifies the stated products of harmonic costs. The right threshold $`u>\epsilon`$ is automatic in US's two new right columns. This proves (11) on the same retained set.

## 5. The two decreases and the residual

Combine (9)–(11) and the US formula for $`A_0`$. By linearity of the *assigned* products,

~~~math
 \begin{split}
  (\mathscr N(A_0)-\mathscr N(A_1))/H
      &=2e^{-\gamma_E} b_{\Delta A}/\tau+O_{\rm ls}(\eta^{.0015}),\\
  (\mathscr P(A_0)-\mathscr P(A_1))/H
      &=2e^{-\gamma_E} b_{\Delta A}/\tau-[P,\Delta A]/H
                                      +O_{\rm ls}(\eta^{.0015}).
 \end{split}
~~~
Both right sides equal $`e^{-2\gamma_E}W_\eta/(2\tau)`$ up to relative $`O_{\rm ls}(1/L)`$ since $`\tau\ll_K1/L`$. These give (4). The total removed from the signed equation is $`[P,\Delta B-\Delta A]/H+O_{\rm ls}(\eta^{.0015})`$, which is within the asserted error by (8) and (5)–(6). This proves (3).

For an equivalent way to see the concentration, the two changes are zero off the explicitly specified label support. Every good row is set to zero on both left arms. A failed row is priced by (2), with exact excess (9), not assumed to be canceled. The comparison still has an unestimated complement. In particular no claim is made that the amount removed is a fixed fraction of the full divergent masses or that a net sign has been proved.

