# Peak decomposition for a sharp absolute price and a bounded-width rank window

This companion to [CR](critical-rank.md) proves the sharper upper bound needed for a **fixed-fraction** comparison. All estimates are on absolute amounts, not a net sign. We first prove an integral lemma without quoting any delicate multiplication-table asymptotic. Its application to true integers uses CR §3 in the same order of limits. The final section supplies the matching lower labels. Throughout $`\beta=1/\log2,\ f=\beta(1-\log\beta)`$, $`L=\log(1/\eta)`$, and all logarithms are natural unless marked.

## 1. A walk estimate

Let $`N_0(x)`$ be a unit-rate Poisson process on $`[0,\infty)`$. Put $`S_i=N_0(i)-i`$ for integer $`i\ge0`$. For $`d\ge0,\ u\le d`$ integers,

~~~math
 \Pr\{\max_{0\le i\le j} S_i\le d,\ S_j=u\}
   \ll \frac{(1+d)^{3/2}(1+d-u)^{3/2}}{(1+j)^{3/2}}.              \tag{1}
~~~
Here are details for both asymmetric directions of the walk.

For any integer sequence of n steps $`\ge-1`$ with sum $`-h<0`$, exactly h of its n cyclic shifts counted with starting positions have all nonempty partial sums strictly negative. To see this, negate the steps and extend the partial sums to a two-sided walk by $`a_{i+n}=a_i+h`$. Steps are at most 1 upward. Every integer level is reached and has a last visit. A starting position has all future sums strictly above its own level if and only if it is a last visit, since a later drop below would require a return. Last visits at levels differing by h differ by n in their positions. Checking the first n steps suffices. This proves the assertion.

Consequently the probability of staying at or below 0 through time j is $`O((1+j)^{-1/2})`$: prepend an independent step of value $`-1`$, of probability $`e^{-1}`$, apply the cyclic count conditionally on the final sum, and use $`\mathbb E|S_{j+1}|\le\sqrt{j+1}`$. In the other direction the first hitting time of $`-1`$ has probability $`\Pr(S_i=-1)/i`$ at time i by reversing the steps and applying the same cyclic count for $`h=1`$. This time is almost surely finite: stopping on first exit from $`[0,K)`$ has finite mean by runs of K successive $`-1`$ steps, and mean-zero increments imply probability at most $`1/(K+1)`$ of exiting above, by summing expectations of the stopped increments. Let $`K\to\infty`$. The largest atom of $`S_i`$ is $`O((1+i)^{-1/2})`$ by Stirling, so the probability of staying at or above 0 through j has the same $`O((1+j)^{-1/2})`$ bound.

For either reflected walk, passage above a nonnegative integer d takes at most the sum of $`d+1`$ successive waiting times to exceed the current record by at least 1. These waiting times have the first-passage law just bounded, by independence of future increments. A union bound gives $`O((1+d)^{3/2}/\sqrt{1+j})`$ for no passage by j. Split the path into three disjoint parts of lengths differing by at most one. Apply this bound to the first part with upper barrier d and the sign-reversed backwards last part with upper barrier $`d-u`$. After fixing these pieces the middle sum has a specified value, of probability $`O((1+j)^{-1/2})`$. This proves (1), also for short lengths by enlarging constants.

We will also use the following deterministic change of clock. On $`0\le v\le j`$, let $`A(v)`$ be nondecreasing with $`A(0)=0`$, $`|A(v)-v|\le D+C`$, and $`A(j)=j-D+O(C)`$, $`0\le D\le j`$, with an absolute constant C. For the path $`N_0(A(i))-i`$ the bound (1) holds with an extra factor $`O_C((1+D)^6)`$. In fact let $`n=\lfloor A(j)\rfloor`$, and condition on $`Q=N_0(A(j))-N_0(n)`$, which is independent of the path up to n and has uniformly bounded moments. For integers $`h\le n`$ choose the first integer i with $`A(i)\ge h`$; then $`i\le h+D+C+1`$. The integer-clock path through n has upper barrier $`\lceil d+D+C+1\rceil`$ and endpoint $`j+u-Q-n`$. Applying (1), using $`1+j\ll_C(1+n)(1+D)`$, and averaging Q proves the bound. This allows inhomogeneous intensities, including oscillatory ones, **without** treating a constraint on the clocked path as independent of its endpoint.

## 2. The weighted exact Möbius first moment

Use CR §2's $`s,R=s/\eta,\ E_s(b), F_b`$. For every fixed $`\beta/2<r<\beta/\sqrt2`$,

~~~math
 \boxed{\displaystyle
   \limsup_N\sum_{b>1}\frac{r^{\omega(b)}E_s(b)}b
              \int |F_b(x)|\,dx
       \ll_r \frac{s R^{f+\beta\log r}}{(1+\log R)^{3/2}} .}       \tag{2}
~~~
Take $`s\ge\eta`$. By the fixed-parameter reciprocal limit of CR §2, the left side is an integral over unordered finite sets of coordinates u with measure

~~~math
          \frac1{k!}\prod_{i=1}^k r\, e^{u_i/(2s)}du_i/u_i,
           \qquad \eta<u_i\le s .
~~~
All empty products are excluded from (2). Enlarge the upper endpoint to $`s'=\eta 2^m`$, $`m=\lceil\log_2 R\rceil`$; keep the original exponential in the measure. This increases the integral because it is a sum of nonnegative terms on entire sets, not an operation of adding coordinates to a given set. Write $`v=\log_2(u/\eta),\ A_*(v)=e^{\eta 2^v/(2s)}`$. Then $`du/u=dv/\beta`$, $`1\le A_*\le e`$, and

~~~math
               \int_0^m(A_*(v)-1)\,dv\ll1 .
~~~
In the enlarged integral group the points in the m unit bins of v. The path $`S_i`$ of their cumulative counts minus i ends at $`k-m`$. If its maximum is a and its terminal deficit below that maximum is b, then $`k=m+a-b`$. Here a and b are nonnegative integers and b is not the previous product variable. For a positive maximum choose a time j attaining it. There are $`j+a`$ points in the prefix through j, the prefix path stays below or at a, and the suffix relative path stays below or at 0 with final value $`-b`$. For upper bounds we sum over all possible j. The unordered measure factors exactly on the two intervals, by the binomial choice.

Write $`p_h=(1+h)^{-3/2}`$. For the suffix of length $`h=m-j`$, its mass with these constraints is at most

~~~math
              C(1+b)^{3/2}p_h\, e^h (r/\beta)^{h-b} .             \tag{3}
~~~
Indeed factor out $`(r/\beta)^{h-b}`$, then the integral is the path probability for intensity $`A_*`$ multiplied by the exponential of its total rate, $`e^{h+O(1)}`$. Apply the clocked (1) with $`D=0`$. For a prefix of length j and endpoint a under its barrier, the analogous bound has $`b,h,h-b`$ replaced by $`a,j,j+a`$. With the additional weight $`\sum u_i`$, an upper bound for the support length of the prefix step, this prefix bound holds multiplied by $`O(\eta 2^j)`$. To verify the latter statement distinguish one point in the integral; the remaining path has barrier a and endpoint $`a-1`$, and the integral of the distinguished u against $`A_*\,dv`$ is $`O(\eta2^j)`$. The rank multiplier $`(r/\beta)^{j+a}`$ stays outside.

We need the **squared moment on this same prefix event**. Let $`F_{\rm pre}`$ denote the signed step from just its $`j+a`$ coordinates. For $`j\ge1,\ j+a>0`$, we claim

~~~math
 \int_{\rm prefix\ event}\!\!\|F_{\rm pre}\|_2^2\,d{\rm measure}
     \ll \eta (1+a)^{3/2} p_j e^j(2r/\beta)^{j+a}.                 \tag{4}
~~~
By the exact jump formula,

~~~math
      \|F_{\rm pre}\|_2^2=\frac1{\pi}\int_0^\infty
          \prod_i 2(1-\cos(tu_i))\,\frac{dt}{t^2}.
~~~
Tonelli applies. Extract $`(2r/\beta)^{j+a}`$. For $`t\ge1/(\eta 2^j)`$ let $`D=\max(0,-\log_2(t\eta))`$; then $`0\le D\le j`$. The cumulative intensity

~~~math
          A_t(v)=\int_0^v A_*(x)(1-\cos(t\eta 2^x))\,dx
~~~
is $`(v-D)_++O(1)`$ uniformly on $`[0,j]`$. Indeed $`A_*-1`$ gives a bounded integral; before D use $`1-\cos y\ll y^2`$, and after D use $`\int_c^d\cos y\,dy/y=O(1)`$ for $`1\le c\le d`$. Hence, after the extraction, the constrained integral at this t is at most

~~~math
   C e^{j-D}(1+D)^6(1+a)^{3/2}p_j
~~~
by (1) on the clock $`A_t`$. Its $`dt/t^2`$ integral has the required factor $`\eta`$, since on $`D>0`$ the measure becomes $`\eta(\log 2)2^D dD`$ in absolute value and $`1-\log2>0`$. At $`t<1/(\eta2^j)`$ the total intensity is $`O((t\eta2^j)^2)`$; even the unconstrained nonempty mass is bounded by this times a constant. Its integral costs $`O(\eta2^j)\ll\eta e^jp_j`$. This proves (4).

Cauchy between (4) and the support-length estimate gives the first prefix moment at most

~~~math
        C\eta(1+a)^{3/2}p_j e^j(2r/\beta)^j
                                         (\sqrt2 r/\beta)^a .
~~~
The full step is a sum of $`2^{m-j-b}`$ signed translates of that prefix step, so its first absolute moment is bounded using precisely that multiplicity, not an independence assumption. Multiplication by (3) gives

~~~math
 C\eta e^m(2r/\beta)^m p_jp_{m-j}
       (1+a)^{3/2}(1+b)^{3/2}
       (\sqrt2 r/\beta)^a (\beta/(2r))^b .                         \tag{5}
~~~

If the maximum is 0 take $`j=0`$; the empty prefix itself has no integrable step. Instead on $`k=m-b>0`$ pair on the least coordinate to get the bound $`2^{k-1}u_{\min}`$. For the first occupied bin $`i+1`$, $`u_{\min}\le2^{i+1}\eta`$. Drop the occupancy condition on that bin after requiring the first i bins empty. In the remaining $`m-i`$ bins, the path has upper barrier i and endpoint $`i-b`$. Their constrained mass is at most

~~~math
 C (r/\beta)^k e^{m-i}p_{m-i}(1+i)^{3/2}(1+b)^{3/2}.
~~~
Since $`\sum_{0\le i<m}(2/e)^i(1+i)^{3/2}p_{m-i}\ll p_m`$, this is covered after summation by (5) with $`a=j=0`$. Finally both geometric factors in a and b are strictly below 1. Sum them and use $`\sum_{j=0}^mp_j p_{m-j}\ll p_m`$. Since $`\eta e^m(2r/\beta)^m\asymp_r s R^{f+\beta\log r}`$, this proves (2), including bounded R by enlarging constants.

## 3. From (2) to genuine rank tails

Let

~~~math
             X_*=\frac{\eta^{-f}}{L^{3/2}} .
~~~
In CR (5) and every transfer in CR §3 replace the denominator $`\sqrt L`$ by $`L^{3/2}`$. Indeed the contribution from a nonempty s-part on the first legal layer is bounded by

~~~math
       O_r\!\left(s^{-2r}
              \frac{s R^{f+\beta\log r}}{(1+\log R)^{3/2}}\right)
~~~
before the exponential saving $`e^{-\xi/(2s)}`$ outside the initial layer. Now use $`L/(1+\log R)\le1+\log(1/s)`$; the resulting additional powers of $`\log(1/s)`$ are still summable with that saving. The empty s-part still costs $`O_r(s^{-2r})`$ before the saving. All mesh and BV errors tend to zero at fixed $`\eta`$ as in CR. In particular for any of the quantities

~~~math
      \mathcal C=b_G,\ [P,G]/H\quad (G=A_0,B_0,H_0),\quad
      \tau\mathscr P(A_0)/H,\ \tau\mathscr N(A_0)/H
~~~
with the original columns, true reflection, and both gates as specified in CR §1, one has uniformly after the N limit

~~~math
     \limsup_N \mathcal C(r^{\omega(n)})
         \ll_r X_*\,r^{\beta L}
       \qquad(\beta/2<r<\beta/\sqrt2),                            \tag{6}
~~~
where the extra rank weight acts on the true left integer n. Here $`r^{\beta L}=\eta^{-\beta\log r}`$; the denominator on the right is not affected by r.

## 4. Matching lower labels on the actual comparison

In this section take **fixed** $`\sigma=10^{-10},\ a=10^{-40}`$ and $`Z=N^\sigma`$. We give labels of the form (7)–(8) in CR and keep their actual extra-crossing rejection. The five shifts there are still $`0,\pm\delta,\pm2\delta`$ even though the two base primes have exponent of order $`\eta`$. Keep all four large slots and either choice of first base-prime range there. We change only the k other small primes of $`b_1`$.

Choose sufficiently large absolute constants $`C_0,M`$ as below and take

~~~math
          m=\left\lfloor\log_2\!\frac{a}{C_0M\eta}\right\rfloor,
           \qquad k=m,\qquad M\eta<u_i\le2^m M\eta .
~~~
In the rest of this section m in the counting argument is the number of bins, not the reflected integer. Partition $`v_i=\log_2(u_i/(M\eta))`$ into the m unit bins. Require

~~~math
  \#\{i:v_i\le j\}\le j\quad (1\le j\le m),\quad
  \sum_i u_i\le a/2,\quad \#\{i:u_i\le\tau\}\ge .8L .              \tag{7}
~~~
In particular this last count is **imposed**, since Z need not be less than the threshold $`z=N^\tau`$ in the unordered test. Write $`\mathcal S_*`$ for the integral of the number of subsets satisfying CR (7) on these labels with unordered measure $`\prod du_i/u_i\,/m!`$. Then

~~~math
                \mathcal S_*\asymp
                  \frac{e^m(2/\beta)^m}{m^{3/2}} .                \tag{8}
~~~

Indeed use a standard unit-rate Poisson process on $`(0,m]`$ with each atom marked in or out of I independently with equal probabilities. Let $`\mathcal B`$ be the event of final count m and the first set of inequalities in (7). By (1) and by the cyclic rotation lower bound in CR §4.2, together with $`\Pr(N_0(m)=m)\asymp m^{-1/2}`$,

~~~math
                   \Pr(\mathcal B)\asymp p_m .
~~~
On removing one distinguished atom of a successful path, the remaining path has barrier 0 and endpoint $`-1`$. Its probability is $`O(p_m)`$ by (1). Consequently

~~~math
 \mathbb E\left[1_{\mathcal B}\sum u_i\right]
               \ll p_m\int_0^m M\eta2^v\,dv \ll p_m a/C_0,\qquad
 \mathbb E\left[1_{\mathcal B}\#\{i:u_i>\tau\}\right]
               \ll p_m(1+\log L).
~~~
This uses the elementary insertion identity for Poisson sums: choosing one atom cancels the corresponding factorial and leaves an ordinary process plus an inserted atom integrated with $`dv`$. Since $`m=\beta L+O(1)`$, choose $`C_0`$ large and then L large to make the combined cost of violating either remaining inequality in (7) less than $`\Pr(\mathcal B)/4`$.

For failure of the five-wall separation distinguish the largest differing coordinate as in CR. Suppose its bin is j, and the remaining process there has cumulative count $`j-d`$, $`d\ge0`$. Its endpoint is $`-1`$, it stays below or at 0, and it has value $`-d`$ at j. By independent increments and (1) the probability is

~~~math
                    \ll (1+d)^3 p_j p_{m-j} .
~~~
There are at most $`2^{j-d}`$ candidate sums of the other differences; their signs are specified by the marks of the remaining process. Including the five shifts each candidate forbids a total length at most $`100\eta`$ in the inserted u. In this bin $`dv=du/(u\log2)`$ costs at most $`1/(M\eta 2^{j-1}\log2)`$ per unit u. Hence the probability of failure together with $`\mathcal B`$ is bounded by

~~~math
       \frac{C}{M}\sum_{j=1}^m p_jp_{m-j}
                   \sum_{d\ge0}2^{-d}(1+d)^3
           \ll \frac{p_m}{M}.
~~~
Taking M sufficiently large leaves probability $`\gg p_m`$, and the upper bound is $`\Pr(\mathcal B)`$. Multiplication by $`e^m(2/\beta)^m`$ gives (8). In particular a growing lower cutoff on the first atom is unnecessary.

Now write $`\Sigma_\pm^\infty`$ for the two reciprocal label masses in CR §4.3 and put $`W_*=(\Sigma_+^\infty+\Sigma_-^\infty)/(2\sigma)`$. We have

~~~math
     W_*\asymp \eta\mathcal S_*/\sigma \asymp X_*,
       \qquad |\Sigma_+^\infty-\Sigma_-^\infty|/\sigma
                    \ll \eta W_* .                                \tag{9}
~~~
Here the constants include the fixed small a and $`\sigma`$ and the fixed $`C_0,M`$. This is the same equal-width translation estimate as in CR; all new cuts are on the small product, identical for both translations. There are only finitely many rank and linear tests at fixed $`\eta`$.

For clarity the use of [IP](isolated-subset-payments.md) §§4–5 at **fixed** $`\sigma`$ gives a small constant relative error, not a superpower error. All good labels still satisfy $`M_B=0,\ M_D=\pm1`$ by the exact complementary divisor calculation of CR §4.1. On the actual prime reflection, each sign before rejection has normalized mass $`e^{-\gamma_E}\Sigma_\pm^\infty/(2\sigma)`$ up to relative error $`<.02`$ in limsup. The proper nonempty slot crossings cost at most $`2\cdot28\cdot300\cdot100\,(a/\sigma)/10^{-9}`$ times $`\Sigma_\pm^\infty/\sigma`$, by the same 28 whole windows. For the one-variable b the corresponding principal coefficient is $`e^{-\gamma_E}/4`$ instead of $`e^{-\gamma_E}/2`$, with the same relative bracket error, and the crossing upper constant is no larger. Indeed in the last quotient interval use the same one-root sieve to Z instead of the two-root upper bound, giving at most $`100N/(hj\sigma\ell)`$ for its count at label h and extra divisor j. Thus both good-label masses are bounded below by an absolute positive constant times $`W_*`$. The true prime on the opposite side has no strip divisor and (7) rules out the low-count deletion on the label side. These estimates and the common product identities of [US](unit-prime-shoulder.md) give

~~~math
       \liminf_N\mathcal C\gg X_*
       \qquad\text{for all the original costs in (6)}.             \tag{10}
~~~
Combining (6) and (10), their fractions outside $`|\omega(n)-\beta L|<h`$ are $`O_{\rm ls}(e^{-.019h})`$, and the lower-rank tail alone is $`O_{\rm ls}(e^{-.32h})`$. The constants are absolute with K fixed; the width for any prescribed relative coverage is independent of $`\eta`$. This is a statement about a bounded number of **moving integer ranks**. It does not say that the excluded terms are absolutely $`o(H)`$: even a small fixed fraction of $`X_*`$ diverges. A further argument is needed before subtracting any of the large costs in the signed comparison.
