# Both true signs without a second D-window occurrence

This is an obstruction to discarding the lower-event failure by absolute value, or by collisions within one D prefix. It is **not** an obstruction to estimating the signed payment after summing those rows. Indeed the two witnesses here belong to the signed range of [HS](signed-high-slot-payment.md), where such a cancellation was proved. We use only the positive progression calculation HS (4), with the actual prime $`n=N-m`$. No auxiliary pool estimate or Riemann hypothesis is needed.

## 1. What is being counted

Use HS §1 on either strict orientation of each sufficiently large even N. Thus $`L=\log N,\ l=\log L,\ \log Y=L^{.2}`$, $`\sigma=L^{-.8},\ \eta=\sigma^{1/.9995},\ \delta=\eta^{.999},\ \rho=\eta^{.9988},\ Z=N^\rho,\ D=\sqrt N L^{-A}N^{-\delta}`$, fixed $`A\ge10^6`$, and
$`L^{.49}/2<\log W\le L^{.49}`$. Write $`\nu=\log_N`$. Put

~~~math
            \mathcal P=\{p\text{ prime}:Y<p\le Y^2,\ p\nmid N\}.
~~~
This range is eventually inside $`(Y,Z]`$. In it $`\sum_{p\in\mathcal P}1/p\sim\log 2`$.
We require genuine squarefree $`m=pjv`$ in the chosen half of $`[N/L^8,N-N/L^8]`$, $`n=N-m`$ prime, $`P^-(jv)>W`$, and the true **uniqueness** condition

~~~math
               \{ j'\mid jv:\ D/p<j'\le D\}=\{j\}.                  \tag{1}
~~~
Then the entire lower small product is $`s=f=p`$, all lower bands above Z are empty, and

~~~math
      W_p(m)=\sum_{d\mid m,\ d\le D}\mu(d)=\mu(j)
~~~
by exact pairing at p. Thus (1) is about the whole surviving coefficient of this row, not just a favourable summand.

For each sign $`\epsilon\in\{+1,-1\}`$ there are such rows with $`W_p(m)=\epsilon`$. More precisely, **simultaneously for both signs**, outside a subset of $`\mathcal P`$ of reciprocal sum $`O(L^{-.011})`$, the number at each p for each sign is at least

~~~math
             \frac H p L^{.207},\qquad H=\frac{\mathfrak S(N)N}{2L^2}. \tag{2}
~~~
They can also be required to satisfy both high-band occupation conditions of [UB (3)](two-upper-bands-unconditional.md). In particular both the positive and negative masses exceed a constant times $`HL^{.207}`$ in aggregate on the actual lower-pool failure. This does **not** give a lower bound for the absolute value of any signed label sum.

## 2. Positive main term before testing uniqueness

For each sign choose an integer $`k=.4l+O(1)`$ with $`(-1)^{k+3}=\epsilon`$. Require

~~~math
 \begin{split}
  D/p< j \le D,\qquad j&=r_2 r_3 q u,\\
 .029<\nu r_2<.030,\quad & .079<\nu r_3<.080,\\
 u&=\text{product of k distinct primes in } (W,N^{.01/l}].
 \end{split}                                                       \tag{3}
~~~
Here $`r_2,r_3,q`$ are primes and all factors of j must be coprime to N. These are disjoint ranges: $`\nu u\le.0041`$ eventually, so $`.385<\nu q<.393`$ for sufficiently large N. The factorization (3) is unique, and $`r_2,r_3`$ supply (2) of HS with fixed slack. None of this puts a supplementary arithmetic test on v.

For uniformity in p we give the harmonic count. The pool for u has reciprocal sum $`(.51+o(1))l`$, since its logarithmic upper endpoint is $`.01L/l`$ and the lower one is $`\asymp L^{.49}`$. Removing primes of N costs $`O(L/W)`$. In ordered draws of k primes with these reciprocal weights, repetitions have relative weight at most

~~~math
            \binom{k}{2}\frac{\sum_{r>W}r^{-2}}
                        {((.51+o(1))l)^2}=o(1).
~~~
After division by $`k!`$ and Stirling's formula,

~~~math
         \sum_u\frac1u=L^{c+o(1)},\qquad
          c=.4\{1+\log(.51/.4)\}=.4971784714\ldots .
~~~
Both fixed prime intervals for $`r_2,r_3`$ have reciprocal sums bounded above and below by positive constants. At fixed $`p,r_2,r_3,u`$, q lies in an interval of ratio p with both log endpoints between $`.385L,.393L`$; its prime reciprocal sum is $`\asymp(\log p)/L\asymp L^{-.8}`$ by the ordinary prime number theorem on dyads, again unaffected by the primes of N. As $`j/\varphi(j)=1+o(1)`$ uniformly, the eligible j have

~~~math
               \sum_j\frac1{\varphi(j)}=L^{c-.8+o(1)}.             \tag{4}
~~~
Let $`T_{p,\epsilon}`$ count the resulting tuples with prime n before checking (1), and $`M_{p,\epsilon}`$ their HS (4) main term. All uniformities needed here are in that formula: take the coefficient zero off (3) and allow a separate unit phase for each p. Therefore

~~~math
 \begin{split}
  &\sum_{p\in\mathcal P}|T_{p,\epsilon}-M_{p,\epsilon}|
                  \ll_C NL^{-C}\quad(C>0),\\
  &M_{p,\epsilon}=\frac H p L^{\lambda+o(1)},\quad
              \lambda=c-.29=.2071784714\ldots .                   \tag{5}
 \end{split}
~~~
The latter follows from $`\pi(J_n)\asymp N/L,\ {\cal V}_N(W)\asymp\mathfrak S(N)L^{-.49}`$, the denominator $`\varphi(p)=p-1`$, and (4); its exponent error is uniform. The first line is a total discrepancy, **not** a pointwise distribution claim from a single p.

## 3. Excluding every competing window divisor

For each fixed $`p,j`$ in (3), any distinct $`j'`$ in (1)'s window can be written

~~~math
       j=db,\qquad j'=dc,\qquad d=(j,j'),\quad (b,c)=1,\quad c\mid v.
~~~
Then $`1/p<c/b<p`$. Both b and c exceed 1, since a nontrivial divisor of jv is greater than W, and $`p<W`$. We identify in every case a W-rough divisor $`w>1`$ of v, $`w\le N^{.28}`$, lying in a controlled interval determined by $`p,j,b`$, not by the particular v.

* If $`b\le N^{.23}`$, take $`w=c`$, with $`b/p<w<bp`$.
* Otherwise take $`w=v/c`$. Then $`d\le N^{.27}`$ and

  ~~~math
    \frac{w}{d}=\frac{m}{pjj'}\in
                \left[\frac N{pD^2L^8},\frac{Np}{D^2}\right].
  ~~~
  The lower endpoint tends to infinity uniformly because
  $`\log p\le2L^{.2}`$, whereas $`\delta L=L^{1-.8(.999)/.9995}`$ has exponent strictly above .2. The upper endpoint is $`N^{o(1)}`$ and in fact below W. Hence $`1<w\le N^{.28}`$. In particular the case $`d=1`$ cannot give an omitted unit or other exceptional divisor.

For a fixed b either interval has log length $`O(L^{.2})`$, including the $`8l`$ variation of m in the second. In both cases

~~~math
          \sum_{\substack{w\ \text{as above}\\P^-w>W}}\frac1w
                         \ll L^{.2-.49}.                           \tag{6}
~~~
To see this, use dyads from $`w>W`$. For each $`[U,2U]`$ with $`U\ge W/2`$ a dimension-one upper sieve through $`W^{.001}`$ costs $`\ll U/\log W`$, by the same exponent-halved even brackets as UB §3. There are $`O(L^{.2})`$ dyads.

For **each** such w, count $`v=w h`$ by an upper sieve on h in $`[1,N/(p j w)]`$ imposing $`P^-h>W`$ and $`P^-(N-pjwh)>N^{10^{-6}}`$ on the counted rows. Here h is a new variable, not the hard endpoint parameter. The true n primes pass these conditions. If $`(pjw,N)>1`$, no actual n can occur since $`pjw<N^{.8}`$ and $`n\ge N/L^8`$. Otherwise

~~~math
             \#h\ll\frac{\mathfrak S(N) N}{p j w\,L\log W}.          \tag{7}
~~~
Indeed the length exceeds $`N^{.2}`$. At primes not dividing pjw in both tests there are two roots unless they divide N; at those dividing N they coincide, including 2. The root losses at primes of pjw cost only a $`1+o(1)`$ relative factor since all exceed Y. The same even brackets of orders $`8+2i`$ in UB §3 give a constant times the survival product and additive error $`O(N^{.000024+o(1)})`$, absorbed by this length. This is an upper count on the **same** line with w fixed. It uses no independence of this condition from the two-prime sieve or from the selection of j.

Summing (7) by (6) over the $`\tau(j)=2^{k+3}=L^{.4\log2+o(1)}`$ choices of b, then over the actual list of j in (3), bounds all colliding tuples for each p by

~~~math
         \ll L^{.2-.49+.4\log2+o(1)} M_{p,\epsilon}
                  =L^{-.0127411277\ldots+o(1)} M_{p,\epsilon}.
~~~
Here the comparison on the right is with the explicit positive normalization in (5), **not** a lower bound deduced for $`T_{p,\epsilon}`$ at every p. Multiple covering of bad tuples is harmless. This proves that uniqueness costs a vanishing fraction of the reference mass.

## 4. Simultaneous signs and extra occupation tests

By (5) and Markov's inequality, the p on which the discrepancy is larger than $`M_{p,\epsilon}/4`$ have reciprocal sum $`O_C(L^{-C})`$ for each C. Subtracting collisions above leaves at least half the main term outside that exception. To impose both occupancy conditions, the unconditionally proved absolute estimate of UB §3 on omitted individual occurrences is $`O(HL^{-.009})`$. Those p on which it costs more than $`M_{p,\epsilon}/4`$ have reciprocal sum $`O(L^{-.009-\lambda+o(1)})`$. Taking the union for the two signs proves (2) with the stated exception (in fact with $`O(L^{-.21})`$). Distinct surviving tuples at a given sign and p give distinct m by (1); signs cannot overlap. The result therefore counts actual integer rows. Both signs survived **inside** the high-slot split regime, not in the remaining unsplit regime of HS.
