# Removing whole rows on a nested range of true least-prime cutoffs

This is a separate operation on the **original** comparison of [US](unit-prime-shoulder.md). It does not apply any proposed sieve label, alter the right shoulder, or substitute a new angular test. The signed preservation below does not require the sharp absolute estimates; those estimates quantify the amounts removed.

## 1. Exactly what is changed

Use US §1 throughout, with the original $`\eta,\ L=\log(1/\eta),\ \delta=\eta^{.999},\ \epsilon=\eta^{.9995},\ \tau=10^{-8}/((K+1)(1+L)),\ w=N^\eta,\ B=\sqrt N/\ell^A,\ D=B/N^\delta,\ \ell=\log N`$. Keep the actual $`m=N-n>N/2,\ n\in J_-=[N/\ell^8,N/2)`$, $`[P,G]=\sum P(m)G(n)`$, $`b_G=(\ell/N)\sum_{J_-}G(n)`$, $`H=\mathfrak S(N)N/(2\ell^2)`$. Also keep the two products

~~~math
 \mathscr P(G)=\sum_{\rm ret}J_0(m)G(n),\qquad
 \mathscr N(G)=\sum_{\rm ret}\Theta(m)G(n).
~~~
Here ret is literally US §1: the right cutoff $`u=\log_NP^-m>\epsilon`$ and neither of the two original ordered bad-pair tests. In particular their old narrow strip $`(D,B]`$, count through $`N^\tau`$, parameter K and thresholds involving L and the actual opposite minimum are **not recomputed at a new scale**. The right columns $`J_0,\Theta`$, the endpoints $`T,X`$ of the prime shoulder and its one-hit cap stay unchanged. All ordinary and superpower errors below take N to infinity first at fixed sufficiently small $`\eta`$, then take $`\eta\to0`$; $`\simeq`$ means an $`O_{\rm ls}(\eta^j)`$ error for every fixed $`j>0`$.

Let $`\alpha=\alpha(\eta)`$ be chosen before the N limit, with

~~~math
            \eta\le\alpha\le \delta/L,\qquad
            I_\alpha(n)=1_{P^-n>N^\alpha}.
~~~
In particular $`\alpha=\eta^{.9992}`$ is permitted eventually. Replace only the **left columns** by

~~~math
           A_\alpha=I_\alpha A_0,\qquad B_\alpha=I_\alpha B_0 .   \tag{1}
~~~
Here $`B_\alpha`$ denotes a column, not the number B. The right membership of each surviving pair, its value on each product and the price of each surviving prime reflection are identical to the old ones. There is no increase on any row.

Write $`M_{\alpha,Y}=\mu^2 I_\alpha\sum_{d\mid n,\ d\le Y}\mu(d)`$, $`Q=P+S_B`$ with $`S_B`$ the indicator of two distinct primes above B. At large N, $`I_\alpha Q=Q`$ **exactly**, since a prime in $`J_-`$ exceeds $`N^\alpha`$, as does B. Therefore the old $`U=(M_{\eta,B}-Q)_+`$, $`T^-=(Q-M_{\eta,B})_+`$, $`C_L=M_{\eta,B}-M_{\eta,D}`$, $`H_0=(C_L-U)_+`$, $`A_0=(U-C_L)_+`$, $`B_0=T^-+H_0`$ can equivalently be restricted by replacing only $`M_{\eta,Y}`$ by $`M_{\alpha,Y}`$ for both Y. Indeed multiplication by an indicator commutes with the positive part. In particular

~~~math
 \begin{split}
 B_\alpha-A_\alpha&=Q-M_{\alpha,D},\\
 (B_0-B_\alpha)-(A_0-A_\alpha)&=M_{\alpha,D}-M_{\eta,D}.
 \end{split}                                                       \tag{2}
~~~
No prime or $`S_B`$ term is missing on the deleted rows. In a stand-alone prime pairing of the first line, $`  [P,Q]/H=g(N)/(2H)+o_\eta(1) `$ uses the usual omitted ends and balanced-semiprime bound of US; the second line does not need this replacement.

## 2. The two signed prime averages, with their actual levels

For **each** $`a=\eta,\alpha`$,

~~~math
       \frac{[P,M_{a,D}]}H
             \simeq \frac{e^{-\gamma_E}}a\,
                     \varrho\!\left(\frac{.5-\delta}{a}\right)
             \simeq 0,                                             \tag{3}
~~~
where $`\varrho`$ is the Dickman function. We give the details to make explicit the uniformity as a is increased.

Expand $`d\mid n,\ d\le D`$ with $`\mu(d)\ne0,\ P^-d>N^a`$. Sieve $`n/d`$ to $`N^a`$. A reflected prime $`m>N/2`$ is automatically prime to the even N, so $`(d,N)=1`$ and primes of N may be omitted from the quotient sieve. Dropping the squarefree projection on these rough n costs $`O(N^{1-a+o(1)})=o_\eta(H)`$ at fixed parameters by the sum over repeated primes and the divisor bound. Split signs before taking sieve inequalities. Use the logarithmically halved bands down from $`N^a`$, with upper orders $`k_i=2\lfloor\delta/(100a)\rfloor+2i`$ and adjacent odd corrections as in [IP](isolated-subset-payments.md) §4. The auxiliary product c satisfies

~~~math
    \log_N c\le\sum_{i\ge0}a2^{-i}(k_i+1)\le .04\delta+6a,
 \quad
    dc\le \ell^{-A}N^{.5-.96\delta+6a}\le N^{.5-\delta/2}.          \tag{4}
~~~
The same calculation gives the two distinct order scales $`\delta/\eta=\eta^{-.001}`$ and $`\delta/\alpha\ge L`$ (at $`\alpha=\eta^{.9992}`$ this is $`\eta^{-.0002}`$). In each modulus $`dc`$, d is exactly its part above $`N^a`$. Ordinary prime Bombieri–Vinogradov at the two endpoints of the actual m interval applies to residue N with only logarithmic group costs. It gives total discrepancy $`o_\eta(H)`$.

The common quotient survival has rates $`1/(p-1)`$ for $`p\le N^a,\ p\nmid N`$ and equals
$`(1+o_\eta(1))\mathfrak S(N)e^{-\gamma_E}/(a\ell)`$.
The group error relative to this model is bounded by $`\sum_i C^{k_i+1}/(k_i+1)!`$ up to an absolute constant, because rate sums and inverse survival per band are absolutely bounded and 2 divides N. As $`k_0\ge .02L-2`$, this is smaller than every power of $`\eta`$, even after the absolute cost $`O(a^{-2})`$ of the rough d reciprocal sum and the $`1/a`$ factor. In the main term replace $`1/\varphi(d)`$ by $`1/d`$ and restore d with a prime of N at $`o_\eta(1)`$ normalized cost: all such primes exceed $`N^a`$. The interval contributes $`(1+o(1))N/(2\ell)`$. Finally

~~~math
  \sum_{d\le D,\ P^-d>N^a}\mu(d)/d
             \longrightarrow \varrho((.5-\delta)/a)
~~~
by the finite-rank reciprocal prime formula at fixed a, the endpoint $`\log_N D=.5-\delta+o(1)`$, and continuity. Explicitly the limiting sum is the alternating exponential of $`1_{x>1}dx/x`$ integrated up to $`(.5-\delta)/a`$; canceling one denominator on the boundary gives $`t\varrho'(t)=-\varrho(t-1)`$ and $`\varrho=1`$ up to 1. The identity $`t\varrho(t)=\int_{t-1}^{t}\varrho(s)ds`$ yields factorial decay. This proves (3). The identical one-root count without the reflected prime gives $`b_{M_{a,D}}\simeq0`$.

## 3. Preserving the original signed comparison

For $`G=A_\alpha`$ or $`A_0-A_\alpha`$, we have

~~~math
  \begin{aligned}
    \mathscr N(G)/H&=2e^{-\gamma_E}b_G/\tau+O_{\rm ls}(\eta^{.0015}),\\
    \mathscr P(G)/H&=2e^{-\gamma_E}b_G/\tau-[P,G]/H
                                       +O_{\rm ls}(\eta^{.0015}).
  \end{aligned}                                                     \tag{5}
~~~
For the unrestricted orientation these are US (6) before capping. The new minimum test concerns n alone and, with all but the largest prime fixed, has boundedly many changes at each fixed $`\eta`$. The original support bound $`P^+ n\le N/D`$ and the convolution distribution margin are unchanged. Explicitly the ordinary distribution is used through $`N^{.5-\delta/4}`$; the auxiliary modulus for the shoulder prime $`p\le B/N^{\delta/2}`$ is at most $`N^{.004\delta+6\epsilon}\le N^{\delta/4}`$. The separate unsuppressed right roughness sieve uses the old level $`N^\xi,\ \xi=10^{-5}`$. Relative errors multiply $`b_G\le b_{A_0}`$, and the right $`S_B`$ remains negligible. For the transition to the original retained set all cap errors and both ordered deletion errors are **absolute bounds for nonnegative products** in US §§5–6. They pass to these two subsets by domination, without moving any threshold on m or n. We have not restricted a previously signed angular cancellation to an arbitrary subset.

Apply (5) to $`G=A_0-A_\alpha`$ and (2)–(3) to the change of prime payments. The full signed amount removed, normalized by H, is

~~~math
 \begin{split}
 \frac{[P,B_0-B_\alpha]+\mathscr P(G)-\mathscr N(G)}H
   &=\frac{[P,(B_0-B_\alpha)-G]}H+O_{\rm ls}(\eta^{.0015})\\
   &=O_{\rm ls}(\eta^{.0015}).
 \end{split}                                                       \tag{6}
~~~
In particular it is the **actual prime correction** in the second line of (5), not zero, which cancels the removed prime payment. Thus

~~~math
 \boxed{\displaystyle
  \frac{g(N)}{2H}
      =\frac{[P,B_\alpha]+\mathscr P(A_\alpha)-\mathscr N(A_\alpha)}{H}
          +O_{\rm ls}(\eta^{.0015}) .}                             \tag{7}
~~~
The same argument applies to a difference of two nested cutoffs. In the direct prime comparison the net $`[P,(B_0-B_\alpha)-(A_0-A_\alpha)]/H`$ alone is superpower-small. No statement of (6) is made about an intermediate signed expression from before US.

## 4. Size and the new rank location

The following uses the two-sided order estimates of [PR](peak-rank.md), **not** a leading asymptotic constant. Let

~~~math
    L_\alpha=\log(1/\alpha),\quad
    \beta=1/\log2,\quad f=\beta(1-\log\beta),\qquad
    X(\alpha)=\alpha^{-f}L_\alpha^{-3/2}.
~~~
For each of $`G=A_\alpha,B_\alpha,I_\alpha H_0`$, both $`b_G`$ and $`[P,G]/H`$ have order $`\Theta_{\rm ls}(X(\alpha))`$. The same is true for $`\tau\mathscr P(A_\alpha)/H,\ \tau\mathscr N(A_\alpha)/H`$ with **the old $`\tau`$**. Explicitly these orders mean two-sided positive liminf and finite limsup after division by $`X(\alpha)`$ and the N limit first. Here are the compatibility checks with the possibly different D:

* In PR §§1–3 and [CR](critical-rank.md) §3 the small product uses lower threshold $`N^\alpha`$. The support of a nonempty step still requires the free divisor $`d>Y/b>N^{.49}`$ for $`Y=B,D`$ and $`b\le N^\xi`$. The adaptive-layer and tilted moment proof uses only this size, not an identity between $`\alpha`$ and $`\delta`$. The true fixed sieve upper bound for $`[P,G]`$ uses unchanged $`P^+n\le N/D`$. The nonnegative majorizations before capping give the weighted rank bound for both actual products.
* In PR §4 and CR §4.1 replace the tiny exponent $`\eta`$ in the two base ranges, the two equal-width windows, the separation tolerance and the Poisson dyad by $`\alpha`$; retain the **true shifts** $`j\delta`$ for $`j=0,\pm1,\pm2`$. The complement check needs only $`\delta/\alpha\to\infty`$ and $`2\delta+\log_N b<\sigma`$ for the fixed auxiliary $`\sigma=10^{-10}`$ and $`\log_N b\le10^{-40}`$. The five forbidden intervals still cost length $`100\alpha`$ regardless of their centers. The prime progression slots and the two whole crossover windows have the same level margins and fixed relative error. For the original gate impose at least $`.8L`$, not $`.8L_\alpha`$, factors through $`N^\tau`$: the bin count is $`\beta L_\alpha+O(1)`$, $`L_\alpha\ge .999L`$, and the expected number above the old $`\tau`$ under the constrained event is $`O(1+\log L)`$ by PR §4. Thus that lower-bound argument survives without shrinking the probability order. The actual positive and negative labels meet the old gate on their prime reflections.
* The two product lower bounds follow from (5) and the fixed upper sieve $`[P,A_\alpha]/H\ll b_{A_\alpha}+o_\eta(1)`$, since $`\tau\to0`$. There is no change of right-hand normalization. The same reasoning with the rank tilts of PR shows that the fractions of these costs beyond $`\omega(n)\ge\beta L_\alpha+h`$ and $`\omega(n)\le\beta L_\alpha-h`$ are $`O_{\rm ls}(e^{-.019h})`$ and $`O_{\rm ls}(e^{-.32h})`$ respectively.

Consequently the retained fraction of **each** cost, relative to its original value on the same target, has order

~~~math
          \Theta_{\rm ls}\!\left(
             (\eta/\alpha)^f (L/L_\alpha)^{3/2}\right).
~~~
At $`\alpha=\eta^{.9992}`$ this is $`\Theta_{\rm ls}(\eta^{.000731142934\ldots})`$; the factor-count center has moved down by $`.0008\beta L`$. At the admissible upper endpoint $`\alpha=\delta/L`$ it is $`\Theta_{\rm ls}(\eta^{.001 f}L^f)`$. The exponents here refer to ratios of positive costs, not the absolute error of (7). In either example the old and new fixed-width centers separate without a bounded overlap for sufficiently small $`\eta`$. The remaining positive costs still diverge, and (7) has not been shown positive.
