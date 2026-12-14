# Fractional matching across a fixed-power sector of a genuine left collision

This note applies to [EC](../PROGRESS.md#both-signs-survive-the-old-gate-but-cancel-in-a-new-endpoint-cut) (3), with the original opposite-sign cluster formula and the negative-witness cut notation. The change concerns only $`+C(m;n)R(n)`$. We remove real edges of a matching **in a signed sum**. Each sign separately has mass bounded away from zero on the actual retained pairs.

## 1. Setup and result

Keep $`m+n=N`$ for even N, $`m\in J_+`$ the strict right arm and $`n\in J_-`$ the strict left arm, $`\ell=\log N,\ B=\sqrt N/\ell^A,\ \delta=\eta^{.999},\ D=B/N^\delta,\ w=N^\eta,\ \epsilon=\eta^{.9995},\ \theta=\eta^{.99},\ \xi=10^{-5}`$, and

~~~math
 \tau=\frac{10^{-8}}{(K+1)(1+\log(1/\eta))},\qquad z=N^\tau,\qquad
 H=\mathfrak S(N)N/(2\ell^2).
~~~
Use $`u=\log_N P^-m,\ v=\log_N P^-n`$, and denote by $`\mathcal E`$ the pairs passing **both** unordered exclusions of OC §5 (i.e. neither deletion applies) and satisfying $`u>\epsilon,\ \eta<v\le\tau,\ u\le y(v)`$ with EC (2). Use C with the actual opposite-gap bins through .048 and width at most $`\theta`$. In particular C sums $`\mu(q)`$ over actual divisors $`q\mid m,\ D<q\le B`$ having no divisor in $`[N^{\sup I_j+10\theta},N^{.099}]`$ when the opposite gap falls in $`I_j`$, and requires squarefree w-rough m.

On squarefree w-rough n let b be the **full** product of primes of n at most z. For $`1<b\le N^\xi`$, use the signed clusters

~~~math
 F_b(x)=\sum_{c\mid b,\ \log_Nc\le x}\mu(c),\qquad
 A_d=\mu(d)F_b(\log_N(B/d)),\quad d\mid n/b,\ d\le B,\qquad
 R(n)=\min\bigg(\sum_d(A_d)_+,\sum_d(-A_d)_+\bigg).
~~~
Take R and all matching weights zero elsewhere. The limit order is fixed sufficiently small $`\eta`$, then $`N\to\infty`$, then $`\eta\downarrow0`$, as in EC. Before the N limit choose

~~~math
          10^4\tau\le a\le10^{-14},\qquad
          \mathcal P=\{p\text{ prime}:N^a<p\le N^{1.01a}\}.
~~~
In particular a can be an absolute fixed constant. It can also be $`\sqrt\tau`$ or $`10^4\tau`$ for sufficiently small $`\eta`$. There is no claim of a practical lower threshold for N.

We construct $`0\le R_{\rm sw}\le R`$ such that

~~~math
 \boxed{\displaystyle
 \sum_{\mathcal E} C(m;n)R_{\rm sw}(n)
      =O_{\rm ls}(\eta^{.0015}H),\quad
 \liminf_{2\mid N\to\infty}\frac1H
 \sum_{\mathcal E}(\pm C(m;n))_+ R_{\rm sw}(n)\ \gg\ 1/a.}           \tag{1}
~~~
Here the lower bounds hold for each sign with absolute positive constants for every sufficiently small $`\eta`$ (depending on K). The upper bound has EC's meaning: the normalized limsup is $`O_K(\eta^{.0015})`$ uniformly in the indicated choice of a. Thus in EC (3) one can replace R by $`R-R_{\rm sw}`$, at the same error, keeping the **same** $`U(m)U(n)`$, other tests and gate. If also using NW's negative-only deletion, use its error as there.

## 2. The cap and a low-degree reciprocal

Join two labels $`d=kr,\ d'=ks`$ if $`r<s`$ lie in $`\mathcal P`$, $`krs\mid n/b`$, both labels are at most B, and $`A_dA_{d'}<0`$. These unordered edges are counted once: $`k=\gcd(d,d')`$. Define $`t=\omega_{\mathcal P}(d)=\omega_{\mathcal P}(d')`$, $`S=\omega_{\mathcal P}(n)-t`$, where $`\omega_{\mathcal P}`$ counts distinct prime factors in the sector. Both are positive on an edge. A vertex of this type has at most $`tS`$ neighbors: choose one sector prime inside it and another outside it.

Write $`M=\lceil1/a\rceil,\ j=\lceil\sqrt M\rceil,\ c=1-\cos(\pi/(2j))`$. Let $`T_i`$ be the Chebyshev polynomial of the first kind, and set

~~~math
 P(x)=T_j(1-cx)
 \frac{T_{10j}((M+1-2x)/(M-1))}
      {T_{10j}((M+1)/(M-1))},\qquad
 Q(x)=\frac{1-P(x)^2}{x}.
~~~
Since $`P(0)=1`$, Q is a polynomial of degree at most $`22j-1`$. Since $`cM\le\pi^2/8<2`$ and
$`\operatorname{arcosh}((M+1)/(M-1))=2\operatorname{artanh}(1/\sqrt M)\ge 2/\sqrt M`$, we have

~~~math
 Q(1)=1,\qquad 1-10^{-15}\le xQ(x)\le1\qquad(1\le x\le M).
~~~
In fact $`P(1)=0`$ and $`P(x)^2\le1/\cosh^2(20)`$ on the interval. Give the edge weight

~~~math
           \frac{Q(S)}{t}\min(|A_d|,|A_{d'}|)                       \tag{2}
~~~
and define $`R_{\rm sw}`$ to be the sum of the weights. At each vertex the incident weights sum to at most its absolute capacity. Each edge uses one positive and one negative vertex, so $`R_{\rm sw}\le R`$. When n has just two primes in the sector, every edge has $`t=S=1`$; such edges are disjoint and receive the **full** minimum.

The key separation is exact. On a true edge write $`n=bkrs f`$. Let $`x_r=\log_N(B/(kr))`$ and $`x_s=\log_N(B/(ks))`$. Both Möbius factors equal $`-\mu(k)`$. Hence the minimum with its sign test is precisely

~~~math
 W(b,k,r,s)=1_{F_b(x_r)F_b(x_s)<0}\min(|F_b(x_r)|,|F_b(x_s)|)
 \le 2^{\omega(b)} .
~~~
It depends only on these four labels; $`t=1+\omega_{\mathcal P}(k)`$ also does. No summand on the other arm has been used to decide the sign. Finally $`S=1+\omega_{\mathcal P}(f)`$. On squarefree rows,

~~~math
 Q(S)=\sum_{\substack{c'\mid f,\ p\mid c'\Rightarrow p\in\mathcal P\\
                  \omega(c')\le22j-1}}\lambda_{\omega(c')},
 \qquad \lambda_i=\Delta^i Q(1),                                  \tag{3}
~~~
by the Newton polynomial identity with forward differences. As $`22j\le M`$, the evaluated values $`Q(1),\ldots,Q(22j)`$ all lie in $`[0,1]`$. Consequently

~~~math
 |\lambda_i|\le 2^i,\qquad
 \sum_{c'}|\lambda_{\omega(c')}|/c'\le\prod_{p\in\mathcal P}(1+2/p)\ll1,\qquad
   rsc'\le N^{1.01a(22j+1)}\le N^{.0000023}.                        \tag{4}
~~~
The harmonic bound uses squarefree sector products and holds uniformly after taking the N limit. Thus neither high polynomial degree nor the dependence of S on the free cofactor introduces a growing absolute loss.

## 3. Signed comparison, and only then the gates

First work on **all** right-left pairs with $`u>\epsilon`$. Replace C by the unrestricted signed strip $`C_\infty`$ of OC. We claim

~~~math
        H^{-1}\sum_{m\in J_+,\ u>\epsilon} C_\infty(m)R_{\rm sw}(n)
                                     \simeq0,                      \tag{5}
~~~
with OC's superpower convention in $`\eta`$. Use (3), $`m=q e,\ n=bkrs c' f'`$. Keep the squarefree and coprime product $`bkrs c'`$ and the squarefree $`N^\epsilon`$-rough $`q\in(D,B]`$, and $`P^-k>z`$. Before any small-prime expansion discard true common primes with N and allow repeated primes in the free cofactors: the cost is $`O_\eta((N\ell/w)N^{o(1)})=o_\eta(H)`$ as in OC §2. All such costs here are for fixed $`\eta`$, not multiplying the uniform relative model error. Impose $`(q,bkrs c')=1`$ and coprimality with N. Sieve e to $`N^\epsilon`$ and $`f'`$ to z by the joint brackets of the grouped two-root sieve §2, omitting primes of the displayed two moduli. An omitted same-arm hit costs a repeated prime and the other hit would force a common prime with N. Count coincident forbidden residues only once. The survival factor is
$`\mathfrak S(N)V_0(N^\epsilon)V_0(z)(1+O(\ell/w))`$
as in OC §2; $`V_0(x)=\prod_{p\le x}(1-1/p)`$.

For signed brackets separate the signs of $`\mu(q)`$ and $`\lambda_i`$. For fixed $`b,r,s,c'`$ and the auxiliary moduli $`c_1c_2\le N^\xi`$, the two variable coordinates $`q c_1,\ brs c' k c_2`$ are separately injective, with coefficients depending only on q and on k respectively, and sole joint condition coprimality. The weight $`W/t`$ on k need not be smooth. By (4) there are at most $`N^{3\xi+o(1)}`$ fixed choices, since $`brs c'\le N^{\xi+.0000023}`$ with divisor multiplicities. The sum and product of dyadic upper lengths are $`O(N^{.5+3\xi})`$ and $`O(N^{1+5\xi})`$. The actual rounding discrepancy is therefore $`O_\eta(N^{.999+3\xi+o(1)})`$ by the divisor discrepancy estimate §3 as in OC §2. In the model only, release cross-arm and N coprimality at $`o_\eta(1)`$ normalized cost by the reciprocal-square and N-prime tails above w. Same-arm restrictions may be kept.

The absolute condition number after normalization is

~~~math
 \ll (\epsilon\tau)^{-1}\epsilon^{-1}
           (\tau/\eta)^2\tau^{-1}\ll \eta^{-4},
~~~
from survival, q, b with $`2^{\omega(b)}`$, k, and the bounded extra sector sums over $`r,s,c'`$ of (4). The bracket error of OC §2 with maximum cutoff z is superpower-small even after this factor. The separated signed main term contains
$`\sum_{D<q\le B,P^-q>N^\epsilon}\mu(q)/q =J_{N^\epsilon}(B)-J_{N^\epsilon}(D)`$,
superpower-small by the rough Möbius prefix estimate (3). This proves (5). Cancellation was used only on q, not inside a minimum.

Next restore the actual bin by OC §4 and EC §2. For clarity, on squarefree w-rough n of fixed rank, the complete b, cap, sector memberships, gcd via the prime index sets, products $`c kr,c ks\le B`$, signs of their finite sums, counts t and S and all edge weights are constant on the same product-comparison cells as OC (6). The additional comparisons are only prime sector endpoints or subset products. The moving boundaries therefore have the same fixed-$`\eta`$ negligible cost. The near-bin subset product is available on every nonempty test as in NW (3). Use the **nonnegative** $`G=R_{\rm sw}`$ before expansion (3); the sum of the disjoint bin masses is at most $`b_R\ll\tau^{-\kappa}\eta^{-1+\kappa}+o_\eta(1)`$. EC §2's selected-strip estimate at threshold $`N^\epsilon`$ bounds the normalized change by

~~~math
 O\!\left((\delta+\epsilon^{-2}e^{-c_0\delta/\epsilon})
                  \tau^{-\kappa}\eta^{-1+\kappa}\right)+o_\eta(1)
              =O_{\rm ls}(\eta^{.042})+o_\eta(1)
~~~
for an absolute $`c_0>0`$. Finally, the cost of applying the actual unordered exclusions and $`u\le y(v)`$ is bounded absolutely by OC §5 and EC (6), since $`0\le R_{\rm sw}\le R`$. The condition $`\eta<v\le\tau`$ is automatic. NW (2) similarly covers its optional deletion. This proves the first part of (1).

## 4. A fixed-scale witness on the actual reflection

Here we count true tuples, not simultaneous densities inferred from one-arm estimates. Write $`x_p=\log_N p`$ in this section for prime exponents. Take $`N/4\le n\le N/3,\ m=N-n`$, with

~~~math
         m=h_0 e,\qquad n=b_1 b_2 k r s f,\qquad b=b_1 b_2,
~~~
and impose squarefreeness on both. Require the following:
* $`h_0`$ is prime with $`.4\delta<\log_N(B/h_0)<.6\delta`$ and $`P^-e>N^{10\delta}`$.
* $`b_1,b_2`$ are primes with $`x_{b_1}/\tau\in(.69,.71),\ x_{b_2}/\tau\in(.89,.91)`$.
* $`r,s`$ are primes with $`1.001a<x_r<1.005a,\ .98\tau<x_s-x_r<1.02\tau`$. Thus both lie in the sector.
* $`1.2\tau<\log_N(B/(kr))<1.3\tau`$. The integers k and f are z-rough, with **no** prime in the sector.

On m the only divisor in $`(D,B]`$ is $`h_0`$. Indeed $`e>B`$, a proper divisor of e is $`\le e/N^{10\delta}<D`$, and multiplying $`h_0`$ by any nonunit divisor of e exceeds B. The prime $`h_0`$ has no forbidden slot, hence $`C(m;n)=-1`$ independently of the opposite bin; also $`u>\epsilon`$. On n the displayed b is the true small product. The arguments of $`F_b`$ for $`kr,ks`$ belong to $`(1.2,1.3)\tau`$ and $`(.18,.32)\tau`$, respectively. Thus the values are $`-1,+1`$. The edge has full weight 1 since $`t=S=1`$. The assignments $`h_0,b_1,b_2,r,s`$ are unique on an eligible pair. Distinct choices of k give distinct edges, all of them counted in $`R_{\rm sw}`$. No uniqueness of a near-half divisor k is used or needed.

We give the simultaneous lower bound. The harmonic mass of $`h_0`$ is $`\gg\delta`$, that of $`b_1,b_2`$ is $`\gg1`$, and that of $`r,s`$ is $`\gg\tau/a`$. The last bound is Mertens on the fixed relative range for $`x_r`$, then on the interval of length $`.04\tau`$ for $`x_s`$, which lies inside the sector. In all such estimates take N to infinity with the exponents fixed.

For each r the allowed k have harmonic mass $`\gg1`$, uniformly for sufficiently small $`\eta`$ after the N limit. Indeed the window in $`\log k`$ has length $`.1\tau\ell`$, all $`k>N^{.49}`$. On full dyadic intervals within it the z-rough count has density $`V_0(z)(1+o_{\eta\downarrow0}(1))`$ in the iterated limit. This follows directly from SS §2's grouped brackets with one forbidden root per prime and level $`N^\xi`$, the integer rounding on an interval of length $`X\ge N^{.49}`$ costing $`N^{\xi+o(1)}`$. To bound k having a sector factor, take a union upper bound for $`p\in\mathcal P`$ and apply the same upper estimate on the interval divided by p, still of length $`>N^{.48}`$. Summed rounding is negligible and the relative main cost is at most

~~~math
             (1+o_{\eta\downarrow0}(1))\sum_{p\in\mathcal P}1/p
                  <.02
~~~
in the iterated limit. Repeated prime squares above z cost negligibly. Thus each such dyadic interval contributes $`\gg1/(\tau\ell)`$ to the harmonic sum and there are $`\gg\tau\ell`$ intervals. All constants here are absolute. As in §3 the removal of any remaining coincidences in the fixed labels and of primes dividing N has negligible harmonic cost at fixed $`\eta`$.

Fix $`b_1,b_2,r,s`$ in the rounding step, not $`h_0,k`$. On the real congruences $`h_0\mid m,\ b_1 b_2 r s k\mid n`$ sieve e to $`N^{10\delta}`$ and f to z, initially ignoring the sector condition on f. Here $`10\delta<\tau`$ eventually. The two-sided brackets, removal of exceptional primes and discrepancy proof of §3 apply to the nonnegative labels with $`q=h_0`$. The interval length is $`N/12+O(1)`$ and the common survival factor is

~~~math
        (1+o_\eta(1))\mathfrak S(N)V_0(N^{10\delta})V_0(z)
           \asymp \mathfrak S(N)/(\delta\tau\ell^2)
~~~
before the relative bracket error. The main term is this factor times the interval length times the product-sum of reciprocal labels, including the k window depending on r. To remove an extra sector prime $`p\mid f`$ use a union **upper** bound with the additional factor p in the n modulus. The quotient $`f/p`$ is still sieved to z. Repeated factors have already been discarded on the true rows. The identical model upper bound costs at most $`(1+o_{\eta\downarrow0}(1))\sum_{p\in\mathcal P}1/p<.02`$ of the preceding main term, and the additional scan is allowed since $`rsp\le N^{3.03a}`$. Here and above the bracket error means the relative model error; discrepancy is $`o_\eta(H)`$ separately. In particular the lower bound has not used a distribution hypothesis on pairs of primes.

It follows that the count of true tuples divided by H has liminf

~~~math
           \gg \frac{1}{\delta\tau}\ \delta\cdot 1\cdot
                                      \frac{\tau}{a}\cdot1=\frac1a .
~~~
The tuple count is bounded by $`\sum (C)_- R_{\rm sw}`$ on the stated orientation with $`u>\epsilon`$. The further absolute deletions used in §3 cost $`O_{\rm ls}(\eta^{.0015}H)`$; thus the same lower bound holds on $`\mathcal E`$. The signed estimate in (1) then gives the other sign there as well.

**Limit of the result.** The bounds concern weighted matched mass and not a count of distinct Goldbach pairs. They do not show $`R-R_{\rm sw}`$ is small, nor do they control a term of the rough square merely because the same row supports an edge. Even on the original retained region the signed cancellation in (1) is not an extra positive term.

