# At the strip scale itself: a smooth signed test and a genuine opposite crossing

This is a separate comparison on the original [US](unit-prime-shoulder.md) rows, not an extra subtraction after any previously changed comparison. It reaches the scale $`\delta`$ with an explicit **retained crossing**, not by deleting all nonempty small products at that scale. In particular the crossing has both genuine signs and is not known to be negligible in the signed formula.

## 1. Actual rows and assigned amounts

Use the full notation, orientation, original two bad-pair tests, right columns, and iterated limits of [WC](whole-row-coarsening.md) §1. Write $`L=\log(1/\eta),\ \delta=\eta^{.999},\ D=B/N^\delta,\ B=\sqrt N/\ell^A,\ w=N^\eta,\ \ell=\log N,\ Q=P+S_B`$. Here n is the left integer, $`m=N-n>N/2`$, and $`M_{\eta,Y}`$ is the squarefree w-rough Möbius prefix. On every n,

~~~math
     B_0-A_0=Q-M_{\eta,D}.
~~~
Use the unchanged $`b_G=(\ell/N)\sum_{J_-}G,\ [P,G]=\sum_{J_-}P(N-n)G(n)`$, $`H=\mathfrak S(N)N/(2\ell^2)`$, and the unchanged $`\mathscr P,\mathscr N`$. In particular $`u>\epsilon`$, $`\tau,\epsilon,K,D`$ and the cap have their original values.

Choose a **fixed** smooth real compactly supported function $`\phi`$, $`0\le\phi\le1`$, equal to 1 on $`[0,.98]`$ and zero on $`[.99,\infty)`$. For each n put

~~~math
 s=s(n)=\prod_{\substack{p\mid n\\ w<p\le N^\delta}}p,\qquad
 \lambda(s)=\sum_{q\mid s}\mu(q)\phi(\log_N q/\delta),
 \qquad
 \begin{cases}
 A^\phi=\lambda_+ A_0+\lambda_- B_0,\\
 B^\phi=\lambda_+ B_0+\lambda_- A_0
 \end{cases}                                                       \tag{1}
~~~
where $`\lambda_\pm=(\pm\lambda)_+`$. These are nonnegative real columns on **actual** rows. They agree with the original columns for $`s=1`$; they vanish for $`1<s\le N^{.98\delta}`$. All changes of orientation and amplitude when $`s>N^{.98\delta}`$ are retained. No use is made of a measured prime count in choosing them.

Put $`\beta=1/\log2,\ f=\beta(1-\log\beta)`$, and $`X(a)=a^{-f}(\log(1/a))^{-3/2}`$. Then

~~~math
 \boxed{\displaystyle
 \frac{g(N)}{2H}=
   \frac{[P,B^\phi]+\mathscr P(A^\phi)-\mathscr N(A^\phi)}{H}
                       +O_{\rm ls}(\eta^{.0015}).}                  \tag{2}
~~~
The following costs have order $`\Theta_{\rm ls}(X(\delta))`$:

~~~math
 b_{A^\phi},\ b_{B^\phi},\quad
 [P,A^\phi]/H,\ [P,B^\phi]/H,\quad
 \tau\mathscr P(A^\phi)/H,\ \tau\mathscr N(A^\phi)/H .               \tag{3}
~~~
This holds **also separately** on each of the disjoint sets $`s=1`$ and $`\lambda=-1`$. In particular the costs in (3) are of order $`\eta^{.001 f}`$ times the original ones by [PR](peak-rank.md) §§3–4, with no extra power of L. The notation means upper and lower bounds on the iterated limsup and liminf, not a leading constant. The widths needed for any fixed relative coverage in total prime-factor count remain bounded at the new center $`\beta\log(1/\delta)`$.

## 2. The signed identity on true prime rows

Since $`\lambda Q=Q`$, (1) gives $`B^\phi-A^\phi=Q-\lambda M_{\eta,D}`$. We prove

~~~math
                      [P,\lambda M_{\eta,D}]/H\simeq0               \tag{4}
~~~
in WC's superpower convention. Expand $`\lambda`$ by its q and the prefix by d. Both are squarefree, w-rough, and

~~~math
        q\le N^{.99\delta},\quad d\le D,\qquad
        [d,q]\le\ell^{-A}N^{.5-.01\delta}.
~~~
Here $`[d,q]`$ denotes the least common multiple. The primes of q are at most $`N^\delta`$. Sieve the remaining quotient of n to w, omitting primes of N as in WC §2. Use grouped even orders $`2\lfloor\delta/(10^4\eta)\rfloor+2i`$ and adjacent odd corrections. The added product c has exponent at most $`.0004\delta+6\eta<.005\delta`$ eventually. Thus the true progression has modulus $`[d,q]c\le N^{.5-.005\delta}`$. Its part above w determines $`[d,q]`$; decomposing into d and q costs only a fixed-$`\eta`$ factor in ordinary prime BV, since there are at most $`1/\eta`$ prime factors. Splitting the signs before bracketing is permitted. The original squarefree projection can be restored at $`o_\eta(H)`$ cost by the repeated-prime bound on rough n. We have not applied BV to $`dq`$ without handling common factors.

Up to $`o_\eta(1)`$ after normalization the principal signed sum is

~~~math
 \frac{e^{-\gamma_E}}\eta
 \sum_q\frac{\mu(q)\phi(\log_N q/\delta)}q
      \sum_{a\mid q}\mu(a)
       \sum_{\substack{e\le D/a\\P^-e>w,\ (e,q)=1}}\frac{\mu(e)}e.  \tag{5}
~~~
Indeed $`d=ae,\ a=(d,q)`$, so $`[d,q]=qe`$. Coprimality with N and the replacement of reciprocal totients by reciprocals away from w are justified as in WC §2. The absolute cost before cancellation is
$`O(\eta^{-2}\prod_{w<p\le N^\delta}(1+2/p))=O(\eta^{-2}(\delta/\eta)^2)`$.
Thus the relative grouped errors are superpower-small since $`\delta/\eta=\eta^{-.001}`$.

In (5) removing $`(e,q)=1`$ costs $`o_\eta(1)`$ uniformly by the bounded rough harmonic sum and $`\omega(q)\le1/\eta`$. The remaining inner sum equals $`\varrho(\log_N(D/a)/\eta)+o_\eta(1)`$ uniformly, by reciprocal prime summation at each fixed rank, monotonicity on the positive parts and continuity of their limits. The Dickman argument exceeds $`.48/\eta`$ eventually; its decay overcomes all the displayed polynomial costs. This proves (4). The calculation works with any bounded coefficients of the indicated q, even with their phases chosen separately: explicitly

~~~math
 \sum_{\substack{q\le N^{.99\delta},\ \mu^2(q)=1\\
       p\mid q\Rightarrow w<p\le N^\delta}}
       \frac{\big|[P,1_{q\mid n} M_{\eta,D}]\big|}{H}\simeq 0.      \tag{6}
~~~
In (6) absolute values are outside the individual reflected averages, not around the rows. The smoothness will be used solely to control the real costs in (1).

## 3. A uniform weighted bound including the whole crossing

For any fixed $`p_0\ge1`$, $`\beta/2<r<\beta/\sqrt2`$, and $`G=A_0,B_0`$,

~~~math
 \limsup_N b_{r^{\omega}|\lambda|^{p_0}G}
             \ll_{\phi,r,p_0} X(\delta)\, r^{\beta\log(1/\delta)} . \tag{7}
~~~
The same bound holds for the prime and the two product upper estimates after normalization as in (3). The constants may depend strongly on $`p_0`$, not on small $`\eta`$.

First, for every fixed $`C>0`$,

~~~math
 \limsup_N\sum_{\substack{s\ {\rm squarefree}\\
                    p\mid s\Rightarrow w<p\le N^\delta}}
            \frac{C^{\omega(s)}|\lambda(s)|^{p_0}}s\ll_{\phi,C,p_0}1.
                                                                    \tag{8}
~~~
By Fourier inversion in (1), its summand before weights involves the product
$`\prod_{p\mid s}(1-\exp(it\log_N p/\delta))`$. Put $`A_\phi=(2\pi)^{-1}\int|\widehat\phi(t)|dt`$. Jensen or Hölder against the normalized Fourier absolute measure costs $`A_\phi^{p_0-1}`$ on taking the power. The resulting Euler product is bounded by the exponential of

~~~math
       C\,2^{p_0-1}\sum_{w<p\le N^\delta}
               \min(2,|t|\log_N p/\delta)/p
          \ll_{C,p_0} 1+\log(2+|t|).
~~~
For the inequality use the log-prime bound below $`N^{\delta/(1+|t|)}`$ and the reciprocal prime sum above it; if the cutoff is below 2 the whole reciprocal sum still satisfies the bound. Thus only a fixed polynomial growth in t is paid, and $`\widehat\phi`$ is rapidly decreasing. This proves (8) uniformly. No independence of the actual prime factors of n was assumed.

On n with $`s\le N^\xi,\ \xi=10^{-5}`$, write $`n=sv`$ on its squarefree w-rough support. Then

~~~math
        M_{\eta,Y}(sv)=\sum_{d\mid s}\mu(d) M_{\delta,Y/d}(v),
                  \qquad Y=B,D .                                  \tag{9}
~~~
For each of these d,

~~~math
      \frac\ell N\sum_{v:\ sv\in J_-}
         r^{\omega(v)}|M_{\delta,Y/d}(v)|
           \ll_r \frac{X(\delta)}s\,r^{\beta\log(1/\delta)}
~~~
in the limiting-upper-bound sense, uniformly in $`s,d`$. To verify the uniformity, apply [CR](critical-rank.md) §3 with PR (2), with lower exponent $`\delta`$, on the shortened range $`sv\in J_-`$. In each layer its complete small product $`b\le N^\xi`$ leaves the nonempty-step variable $`d'>Y/(db)>N^{.48}`$, and the quotient size
$`v/(bd')\ge N/(s b\sqrt N\,\ell^8)>N^{.48}`$. Thus the dyadic estimate uses $`N/s`$ in the numerator and the same log denominator. The step integrals are translation invariant; their mesh variation errors are bounded independently of the translation by the same $`o_\eta(1)/s`$. The empty b term and the overloading layer factors are identical too. This proves the asserted uniform bound, rather than interchanging a separate limit for each s with a growing sum. Using (9) and summing with (8) at $`C=2r`$ gives (7) for both prefixes.

For $`s>N^\xi`$ use $`|\lambda|\le2^{\omega(n)}`$ and the divisor count on the prefixes. A fixed weight $`C_1^{\omega(n)}`$ therefore suffices. Insert $`e^{-\xi/\delta}\prod_{p\mid s}e^{\log_N p/\delta}\ge1`$ on these rows. Prime extraction with $`\log n\gg\ell`$, Chebyshev on the extracted prime, and the harmonic Euler sum on the rest give $`O_{C_1}(e^{-\xi/\delta}\eta^{-C_1})`$ for the normalized cost. The exponential tilt changes the log Euler sum by $`O_{C_1}(1)`$. This is superpower-small for any fixed $`p_0`$. Since both original columns are bounded by $`2|M_{\eta,B}|+|M_{\eta,D}|`$ (and vanish on Q), (7) follows.

The fixed upper sieve on true reflected primes and the two nonnegative majorizations by the full right rough column and the multiplicity shoulder now give (7) for the normalized products, just as in CR §3. To check the interval-tree hypothesis, at fixed $`\eta`$ there are boundedly many admissible factors, and the small product s is constant as the largest prime varies with the others fixed, unless the largest prime is itself at most $`N^\delta`$. In that case it enters s; each term of (1) has bounded variation in its logarithm at fixed $`\eta`$, and so do the sign parts and powers at issue. The interval-tree proof extends from step tests to bounded variation by Stieltjes integration: for each free-prime variable and fixed complementary product, write its weight as an integral of interval indicators with total variation bounded uniformly at fixed $`\eta`$. Equivalently on each tree level use signed interval coefficients of total absolute weight $`O_\eta(1)`$ per complementary product. This costs a fixed-parameter constant only in the discrepancy. The support bound $`P^+n\le N/D`$ is unchanged, as are the original moduli $`pc\le N^{.5-\delta/4}`$. The principal relative errors use (7), not a bound exponential in $`1/\eta`$.

## 4. Both true gate directions and the crossing lower bounds

For $`G=A^\phi`$, and also with any of the three additional masks $`1_{s=1},\,1_{s>N^{.98\delta}},\,1_{\lambda=-1}`$, we use the two product identities of WC (5), on the original retained set. For the last mask one small regularity detail is useful: choose $`\phi`$ strictly decreasing on $`(.98,.99)`$ with the standard transition

~~~math
 \phi(x)=\frac{e^{-1/(.99-x)}}
              {e^{-1/(.99-x)}+e^{-1/(x-.98)}} \quad(.98<x<.99).
~~~
There is no need for a zero-count result on sums of these transitions. Whenever the largest prime could itself enter s, n would have $`s=n>N^\xi`$. For **any** mask on those overloaded rows, (7)'s overload proof with the weight $`C_1^{\omega(n)}1_{s>N^\xi}`$ and its product transfers work directly: this latter indicator has only interval tests. Its contribution is superpower-small. For the product transfer the majorant is restricted to the original squarefree, w-rough support and to largest prime at most N/D; no new nonzero row is introduced. On all other rows s is independent of the free largest prime after imposing $`s\le N^\xi`$, and any mask on s may be used. In fact the argument establishes the product identities uniformly for every zero-one selection of s.

For the cap and both original low-count exclusions the following check avoids applying a signed identity on an unevaluated subset. In absolute value $`A^\phi\le|\lambda|(A_0+B_0)`$. On $`|\lambda|\le\eta^{-.0001}`$ apply US §§5–6 to the latter original two columns and pay at most $`\eta^{-.0001}`$. Those bounds use only $`\le2|M_{\eta,B}|+|M_{\eta,D}|`$ or $`\le3\tau_2(n)`$, each valid for both columns. Before the final rounding to .0015 the cap exponent there is .042 and the two low-count bounds have exponent $`.002-.0004\log 2=.0017227\ldots`$ up to powers of $`1+L`$. The very long tail there is $`o_{\rm ls}(\eta^2)`$. Thus .0015 remains admissible. On $`|\lambda|>\eta^{-.0001}`$ use instead

~~~math
             |\lambda|\le \eta^{.0001(p_0-1)}|\lambda|^{p_0}
                    \qquad(p_0=30000)
~~~
and the full positive majorants in (7) with $`r=1`$; the resulting cost is $`O_{\rm ls}(\eta^2)`$, even before the gates, since $`\eta^{2.9999}X(\delta)/\tau=O(\eta^2)`$. For this purpose $`\mathscr N`$ is majorized by the entire multiplicity shoulder, not merely its cap. We did not actually truncate the assigned weights. This proves exactly

~~~math
 \mathscr N(G)/H=2e^{-\gamma_E}b_G/\tau+O_{\rm ls}(\eta^{.0015}),
 \quad
 \mathscr P(G)/H=2e^{-\gamma_E}b_G/\tau-[P,G]/H
                               +O_{\rm ls}(\eta^{.0015}).           \tag{10}
~~~
For $`G=A^\phi`$ use (4) and $`B^\phi-A^\phi=Q-\lambda M_{\eta,D}`$, or subtract the original comparison using WC (3). This gives (2).

For the lower bounds use PR §4 and the actual CR §4.1 label calculation at tiny scale $`\delta`$, with the following **changed base windows**. This check is needed because the tiny scale is no longer $`o(\delta)`$. Keep the fixed $`a=10^{-40},\sigma=10^{-10}`$ and the four large slots, complement tests and extra-crossing rejection. In PR §4 take $`M\delta<u_i\le 2^m M\delta`$, $`m=\lfloor\log_2(a/(C_0 M\delta))\rfloor`$ for the number of bins, and require at least $`.8L`$ small primes up to the **original** $`N^\tau`$ as in WC §4. Since $`m=.999\beta L+O(1)`$, this still has the same lower order by the deletion-of-one-atom bound there. For the marks I require simply $`|s_I-s_J|>20\delta`$ for $`J\ne I`$; the total forbidden length per competitor is no more than in PR. In the table all specified exponents and t in $`x=\log_N(D/Q_4)=s_I+t`$ are in units of $`\delta`$.

~~~math
\begin{array}{c|cc|cc}
 &\text{first base prime}&\text{second base prime}&t_+&t_-\\\hline
 s=1&(1.1,1.2]&(5.1,5.2]&(.30,.40]&(5.50,5.60]\\
 \lambda=-1&(.60,.63]&(.66,.68]&(.40,.45]&(.90,.95]
\end{array}                                                        \tag{11}
~~~
The notation $`t_+,t_-`$ refers to the **base** signed step, before the factor $`(-1)^{|I|}`$. The fixed two intervals for either base give positive reciprocal masses. In the first row all primes exceed $`N^\delta`$. In the second the complete product s is exactly the two base primes, both below the .98 cutoff and with total above .99, hence $`\lambda=1-1-1=-1`$. These rows have opposite orientation in (1).

To verify the true divisor signs, the two-prime base step is 1 before the first exponent, 0 between the exponents, $`-1`$ after the second up to their sum, and 0 thereafter. Thus it is $`+1,-1`$ on the indicated t intervals and vanishes at both $`t+\delta`$ and $`t+2\delta`$, with fixed margins in units of $`\delta`$. In the first row $`d_0=\log_N b_0`$ lies in $`(6.2,6.4]\delta`$; the shifts from the first window lie between the primes, and from the second lie above their sum. In the second row $`d_0\in(1.26,1.31]\delta`$, and both shifted windows lie above their sum. The complementary arguments at the two true walls are $`s_{I^c}+d_0-t-i\delta+\log_N(B^2/n)`$, $`i=1,2`$. The error is $`o_\eta(\delta)`$, and reflection of the two-prime base step reverses its sign away from jumps, so these values are zero too. The $`20\delta`$ separation rules out every competing translate. All other divisors are covered exactly as in CR §4.1: $`P^-v>N^\sigma`$ on the remaining quotient, the proper nonempty slot products are checked against the two whole crossover windows, and the unique contributing slot product is $`Q_4`$. Thus $`M_{\eta,B}=0,\ M_{\eta,D}=\pm1`$, with literal capacity 1 on the stated side, and the label is unique. In both rows all primes exceed w eventually.

The label count integral is (8) of PR with tiny scale $`\delta`$. The harmonic weight of each sign is consequently comparable to $`\delta`$ times that integral, and after division by the fixed $`\sigma`$ has order $`X(\delta)`$. Neither the true progression slots nor the size of the extra-crossing windows changes. The fixed positive relative lower estimates after rejection in PR §4 therefore apply to each sign and each table row. This proves the two lower bounds on b and the true prime costs on each disjoint set. Use (10) and the fixed upper sieve $`[P,G]/H\ll b_G+o_\eta(1)`$ on those same sets for the two product lower bounds. This proves (3) in full. The rank-tail bounds follow by taking $`r=e^{-.32},e^{.019}`$ in (7) with $`p_0=1`$ as in PR.

The content of (2) is thus not full deletion at $`N^\delta`$. On the empty s class the true products have their original signs. On the other surviving class a signed term remains: even restricting to $`\lambda=-1`$ leaves costs of the **same order** as those on $`s=1`$. This does not determine the signed size of that crossing or of the complementary comparisons.
