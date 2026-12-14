# The original quarter-rough rows and a crossing of only logarithmic cost

Use [US](unit-prime-shoulder.md), [WC](whole-row-coarsening.md), [SC](strip-scale-crossing.md), and [CR](critical-rank.md). This is an **alternative** to SC's change. It preserves the original columns on every quarter-rough left row, including the actual narrow endpoint shoulders. On the other rows it is a new assignment with its own proof of the original right cap and both original gate bounds. It is not the assertion that the other rows can be erased.

## 1. The two types of test and the actual columns

Use the exact notation and orientation of WC §1, with even N, $`\ell=\log N,\ J_-=[N/\ell^8,N/2)`$, left $`n\in J_-`$, right $`m=N-n`$, $`H=\mathfrak S(N)N/(2\ell^2)`$, $`b_F=(\ell/N)\sum_{J_-}F(n)`$, and $`[P,F]=\sum_{J_-}P(N-n)F(n)`$. Keep

~~~math
    L=\log(1/\eta),\quad \delta=\eta^{.999},\quad
    B=\sqrt N/\ell^A,\quad D=B/N^\delta,\quad w=N^\eta,\quad
    \rho=\mu^2 1_{P^->w},\qquad Q=P+S_B.
~~~
As before $`S_B`$ is the product of two distinct primes above B. The right products $`\mathscr P(F),\mathscr N(F)`$ are the US sums of $`J_0(m)F(n),\Theta(m)F(n)`$ over exactly its retained set, with all original $`K,\tau=10^{-8}/((K+1)(1+L)),\ z=N^\tau,\ \epsilon=\eta^{.9995},\ T,X`$, prime-window cap, right cutoff and both ordered exclusions. The notation $`O_{\rm ls}`$ takes N to infinity first at fixed sufficiently small $`\eta`$; $`\simeq`$ has error $`O_{\rm ls}(\eta^j)`$ for every fixed positive j.

Take a fixed $`C^\infty`$ compactly supported function $`0\le\phi\le1`$, equal to 1 on $`[0,.98]`$, zero from .99 onwards. For $`y\ge\eta`$ define

~~~math
   \Lambda_y(n)=
    \sum_{\substack{q\mid n\\P^-q>w}}\mu(q)\phi(\log_N q/y)
~~~
with the unit included. In particular only primes up to $`N^y`$ can enter q. Put

~~~math
 \begin{gathered}
  \mathcal D=\{1\}\ \cup\ \{p:\ p\text{ prime},\ N^{1/4}<p\le D\},\\
  a_d=\min(1/4,\,1/2-\log_N d),\quad C=10^6,\quad y_d=a_d/C,\\
  F_d(n)=\rho(n)1_{d\mid n}\Lambda_{y_d}(n),\qquad
  G=F_1-\sum_{\substack{p\in\mathcal D\\p>1}} F_p.
 \end{gathered}                                                     \tag{1}
~~~
The large fixed C gives room for the lower grouped sieve in §5. Eventually $`y_d\ge\delta/C\gg\eta`$, with ratio tending to infinity. Each nonunit d is prime and exceeds the entire corresponding smooth cutoff. No observation of the reflected prime values enters (1).

Define $`\mathcal R=\{n:P^-n>N^{1/4}\}`$. On this class each smooth factor is 1, and the divisors through D are exactly 1 and those primes in $`\mathcal D`$ dividing n: two factors above $`N^{1/4}`$ already exceed $`\sqrt N`$. Hence

~~~math
                       G=M_{\eta,D}\quad(n\in\mathcal R).          \tag{2}
~~~
On the other rows (1) uses only **one** copy of its large prime and a small-divisor sum adapted to its distance from the half point. It is not obtained by multiplying $`M_{\eta,D}`$ by a common scalar on n. With $`A_0,B_0`$ from WC, put

~~~math
   S=1_{\mathcal R}\min(A_0,B_0),\qquad
       A^\star=(G-Q)_++S,\qquad B^\star=(Q-G)_++S .
~~~
As $`A_0-B_0=M_{\eta,D}-Q`$, the two new columns coincide with the old ones **separately** throughout $`\mathcal R`$. In particular no common mass has been canceled there to save a cost. The unit test $`d=1`$ is indispensable: G equals 1 at primes and at $`S_B`$, and both new columns vanish there. Off $`\mathcal R`$ there is no Q and no S.

We prove

~~~math
 \boxed{\displaystyle
       \frac{g(N)}{2H}
       =\frac{[P,B^\star]+\mathscr P(A^\star)-\mathscr N(A^\star)}{H}
                           +O_{\rm ls}(\eta^{.0015}).}             \tag{3}
~~~
For $`U=A^\star,B^\star`$ all of

~~~math
       b_U,\quad [P,U]/H,\quad
       \tau\mathscr P(A^\star)/H,\quad \tau\mathscr N(A^\star)/H     \tag{4}
~~~
are $`O_{\rm ls}(1+L)`$; §5 gives matching positive lower order even on the crossing $`n\notin\mathcal R`$. In contrast the corresponding costs on $`\mathcal R`$ are $`O_{\rm ls}(1)`$. These are not leading-constant asymptotics. The signed formula uses the actual right products, not products multiplied by $`\tau`$.

## 2. The unit and every nonunit have small signed prime average

The crucial separate estimates are

~~~math
                 \frac{|[P,F_1]|}H+
             \sum_{p\in\mathcal D,\ p>1}\frac{|[P,F_p]|}H
                           \simeq 0.                               \tag{5}
~~~
In each d test expand q in (1), so $`(d,q)=1`$. Sieve the remaining quotient to w, using the two grouped brackets of WC §2 at even orders $`2\lfloor\delta/(100\eta)\rfloor+2i`$ and adjacent lower corrections. The additional c has exponent at most $`.04\delta+6\eta`$. Since $`a_d\ge\delta`$,

~~~math
     \log_N(dqc)\le\log_N d+y_d+.04\delta+6\eta
                     \le .5-\delta/2
~~~
eventually, including $`d=1`$. The part of the modulus above $`N^{1/4}`$ determines d, the part between w and $`N^{1/4}`$ determines q, and the rest gives c. Thus ordinary prime Bombieri–Vinogradov at the actual reflected endpoints absorbs the logarithmic band costs and arbitrary independent phases on d. This proves the required discrepancy bound **with** the outer absolute values in (5). The common-prime exclusions and dropping the squarefree condition after roughness cost $`o_\eta(H)`$ as in WC. The combined absolute harmonic cost of d is bounded, and that of q is $`O(1/\eta)`$, so the relative bracket errors remain superpower-small after including the factor $`1/\eta`$. One can split both signs before applying the brackets.

The principal sum for fixed d after normalization is, up to these summed errors,

~~~math
       \frac{e^{-\gamma_E}}{\eta d}
             \sum_{P^-q>w}\frac{\mu(q)}q\phi(\log_N q/y_d).
~~~
Here reciprocal totients can be replaced and excluded common factors with N restored in the principal sums as in WC; the nonunit d and all prime factors of q exceed w. At fixed $`\eta`$ the inner sum differs uniformly by $`o_\eta(1)`$ from

~~~math
          -\int_0^\infty\varrho(y_d t/\eta)\phi'(t)\,dt,
~~~
by the uniform rough reciprocal Dickman limit and Stieltjes integration, **including the unit atom**. The derivative starts at .98 on the positive half-line. Since $`y_d/\eta\ge\delta/(C\eta)`$, factorial Dickman decay gives (5). With $`B^\star-A^\star=Q-G`$, and the omitted ends and balanced-semiprime term as in WC, this proves

~~~math
         [P,B^\star-A^\star]/H=g(N)/(2H)+o_\eta(1)
                                        +O_{\rm ls}(\eta^j)
~~~
for each fixed j. This is a signed equality, not an upper bound on the individual costs. The return to the retained products in (3) is justified separately below.

## 3. Absolute prices and the actual progression condition

First,

~~~math
 \limsup_N b_{\,\sum_{d\in\mathcal D}|F_d|}
           \ll \limsup_N \sum_{d\in\mathcal D}\frac1{d y_d}
       =4C+2C\log\frac{.5-\delta}{\delta} = O(1+L).               \tag{6}
~~~
The displayed equality in the middle is the reciprocal PNT at fixed $`\eta`$:

~~~math
    C\int_{.25}^{.5-\delta}\frac{dt}{t(.5-t)}
                   =2C\log((.5-\delta)/\delta).
~~~
To prove the upper bound write $`n=dv`$, where $`v>N^{.48}`$. As in SC (8), by Fourier inversion

~~~math
   |\Lambda_y(v)|\le\frac1{2\pi}\int|\widehat\phi(t)|
                    \prod_{\substack{p\mid v\\ w<p\le N^y}}
                         \min(2,|t|\log_N p/y)\,dt .
~~~
The reciprocal Euler sum on the small primes with these factors is bounded by a fixed polynomial in $`2+|t|`$ independently of the cutoff; this follows by separating at $`N^{y/(1+|t|)}`$. Primes above $`N^y`$ cost $`O(1/y)`$. Extract one prime of v with its logarithm and use Chebyshev, its factor being at most 2. Dividing by $`\log v\gg\ell`$ and integrating gives $`O(N/(d\ell y_d))`$. The same estimate on a small product b alone, with primes in $`(w,N^\pi]`$ and $`\pi\le y`$, gives the useful reciprocal inequality

~~~math
   \sum_{b}\frac1b
        \int|\widehat\phi(t)|\prod_{p\mid b}\min(2,|t|\log_N p/y)\,dt
                            \ll_\phi1                              \tag{7}
~~~
for squarefree b. If $`\pi>y`$, use the product only up to $`N^y`$ and the bound becomes $`O(1+\pi/y)`$.

The true new columns vanish outside squarefree w-rough composites and are bounded by a constant times the divisor count. In detail the number of choices of d times the number of subsets of the eligible small factors is at most $`(j+1)2^k\le 2^{j+k}`$ for j primes above $`N^{1/4}`$ and k below. On $`\mathcal R`$ the old columns have bounded rank at most 3 and bounded magnitude. Their b mass is bounded by counting rough numbers at fixed exponent $`1/4`$, and $`b_Q\ll1`$. Thus (6) suffices for the new b bounds.

For the new columns the old support condition $`P^+n\le N/D`$ is not presumed. Instead, the largest prime p and the complementary product both exceed $`N^\eta`$ on their support. For each fixed complementary product the weight as a function of p has bounded variation at fixed $`\eta`$: besides prime ordering and the finite divisor comparisons, the arguments of $`\phi`$ are monotone log expressions on finitely many intervals, including $`y_p=(.5-\log_N p)/C`$ when p is itself the large slot. The positive-part map preserves bounded variation. This suffices for the interval-tree argument of US §3: on a dyadic product of lengths $`X_1,X_2`$, $`X_1X_2\ll N,\ \max X_i\ll N^{1-\eta}`$, a level has coefficients of total absolute weight $`O_\eta(1)`$ per complementary product. For primitive conductor of size R, at fixed induced multiplier h, the multiplicative large sieve and Cauchy give

~~~math
       \ll_\eta\frac1{\varphi(h)}
            (N/R+N^{1-\eta/2}+R\sqrt N).
~~~
At levels through $`N^{.5-\delta/4}`$ the last term has a fixed-parameter power margin. Small conductors use prime Siegel–Walfisz on the free-prime intervals, retaining coprimality to h. This proves the same ordinary distribution with any fixed logarithmic saving. It applies also on $`\mathcal R`$ or its complement. No distribution of a prime-only left column is used in this argument.

Consequently the fixed absolute upper sieve of US §7 gives $`[P,U]/H\ll b_U+o_\eta(1)`$ for both new U. On a fixed list of ranks through 3 with all factors above $`N^{1/4}`$ the same upper bounds give $`O(1)`$. The principal terms of the full right rough-product and multiplicity-shoulder identities of US (6) are $`2e^{-\gamma_E}b_U/\tau`$ each: the right auxiliary moduli, in particular $`pc\le N^{.5-\delta/4}`$ for the shoulder, are unchanged, and the relative errors multiply only (6)'s bound. The right $`S_B`$ cost is negligible at fixed $`\eta`$ by the same narrow-semiprime count and bounded fixed-rank weights there. This proves the upper bounds for (4) before taking the retained cap, and hence for the two nonnegative products after restriction as well.

## 4. Paying for the original shoulder and the original exclusions

We show for $`U=A^\star,B^\star`$, also restricted to $`\mathcal R`$ or its complement, that

~~~math
 \begin{split}
  \mathscr N(U)/H&=2e^{-\gamma_E}b_U/\tau+O_{\rm ls}(\eta^{.0015}),\\
  \mathscr P(U)/H&=2e^{-\gamma_E}b_U/\tau-[P,U]/H
                                          +O_{\rm ls}(\eta^{.0015}).
 \end{split}                                                       \tag{8}
~~~
These are not consequences of dominance by the old left columns, which need not hold. We verify the transfers from the full-oriented estimates in §3. Write UG for *An unordered-pair deletion for the actual rough critical strip*, especially (4)–(6) and §4.3.

Two harmless tails will be useful. Put $`\pi=L^{-2}`$, $`\xi=10^{-5}`$. On n let b consist of all primes of exponent at most $`\pi`$. For sufficiently small $`\eta`$ we have $`\eta<\pi<\tau`$. We may omit

~~~math
     b>N^\xi\qquad\hbox{or}\qquad \omega_{>N^\pi}(n)>.0001L         \tag{9}
~~~
at $`O_{\rm ls}(\eta^2)`$ cost on the normalized cap and gate errors. To check the second, use UG (4) with threshold $`N^\pi`$ on n instead of z and $`s=e^{100000}`$. The bound for the weighted rough pair count with $`\tau_2(m)\tau_2(n)s^{\omega_{>N^\pi}(n)}`$ is $`O_s(\eta^{-4}\pi^{-2s})`$; only the upper range of the reciprocal prime product changes. Removing its marker past $`.0001L`$ saves $`\eta^{10}`$, sufficient against all fixed powers of L. The first tail forces $`\omega(n)>\xi L^2`$. The same argument with $`s=2`$ and threshold w gives $`O(\eta^{-8}2^{-\xi L^2})`$, which is superpower-small. The coarser divisor-count bound of §3 suffices, since the right cap operation has multiplicity at most two and all right columns have w-rough squarefree support.

**Opposite arm for the cap and for a low-count m.** We need an upper bound on n suitable for joint CRT, not just its one-variable density. The Q and S supports can either be counted separately with their fixed $`1/4`$ rough cutoff, or bounded by a fixed constant times $`\sum|F_d|`$ since $`F_1=1`$ there. For each d outside (9), by Fourier inversion,

~~~math
 |F_d(n)|\le 1_{d\mid n}\,\eta^{-.0001\log2}\,
       K(b,y_d),\quad
 K(b,y)=\frac1{2\pi}\int |\widehat\phi(t)|
        \prod_{\substack{p\mid b\\p\le N^y}}
                    \min(2,|t|\log_N p/y)\,dt .
~~~
The loss covers **all** remaining primes up to the smooth cutoff that lie above $`N^\pi`$. The variable d is 1 or a prime above $`N^{1/4}`$, never part of b. After requiring $`bd\mid n`$, sieve $`n/(bd)`$ to $`N^\pi`$. Thus the full upper cost of this arm, including the sieve, is

~~~math
 \begin{split}
 \mathcal A
 &\ll \frac{\eta^{-.0001\log2}}{\pi}
       \sum_{d\in\mathcal D}\frac1d
          \sum_{\substack{b\le N^\xi\\
                      p\mid b\Rightarrow w<p\le N^\pi}}^{\rm sf}
                                           K(b,y_d)/b\\
 &\ll_{\rm ls} \eta^{-.0001\log2}
            \sum_{d\in\mathcal D}\frac1d\left(\frac1\pi+\frac1{y_d}\right)
   \ll_{\rm ls} \eta^{-.0001\log2}(1+L)^2 .                        \tag{10}
 \end{split}
~~~
The second sum is over squarefree products; the estimate uses exactly (7) on the actual variables, including $`y_d<\pi`$, and (6). In particular we have not pulled a $`1/\eta`$ roughness loss outside the d sum.

On a double hit the right integer is $`m=p_1p_2 t`$ with both primes in $`(T,X]`$; writing $`\lambda_0=\log_N(X/T)<\epsilon/\tau`$, the harmonic costs of t and $`p_1`$ are $`O(\lambda_0/\epsilon)`$ and $`O(\epsilon/\tau)`$ by US §5. Sieve the remaining prime to z. With (10) this gives $`O_{\rm ls}(\lambda_0\mathcal A/\tau^2)`$, much smaller than the permitted error. For m witnessing the low-count deletion use UG §3 with the opposite minimum relaxed to its maximum possible value, that is $`2V=1`$. This costs

~~~math
             O_K((1+L)^2\eta^{.002-.0004\log2}).
~~~
The very long tail on m is first removed as in UG (5). Multiplying by (10) is admissible since $`.002-.0005\log2=.0016534\ldots>.0015`$.

For clarity, in the first application use the two integer coordinates $`tp_1c_1,\ bd c_2`$. In the second they are $`a_m d_m c_1,\ bd c_2`$, where $`d_m`$ is the strip witness and $`a_m`$ the complete small part of $`m/d_m`$ from UG §3. Fix t or $`a_m`$, b, and $`c_1c_2\le N^\xi`$ from the joint upper sieve. The exponents on the fixed multipliers are each at most $`\xi`$; on the varying factors they are at most .5. The two coefficients are separate except for CRT coprimality, since for fixed b the whole integral $`K(b,y_d)`$ depends only on d. In particular $`d=1`$ causes no new varying modulus or residue. As in UG §4.3 the sum and product of dyadic lengths are $`O(N^{.5+3\xi})`$ and $`O(N^{1+5\xi})`$, with at most $`N^{4\xi+o(1)}`$ fixed assignments and coefficients bounded at fixed $`\eta`$. Thus the same two-coordinate discrepancy is $`O_\eta(N^{.999+4\xi+o(1)})=o_\eta(H)`$; a unit coordinate can also be handled by ordinary rounding. The grouped sieve of the two quotients uses z and $`N^\pi`$, omits primes of the fixed divisors and coalesces roots at primes of N. True common-prime exceptions may first be dropped at $`o_\eta(H)`$ cost; all omitted factors of the actual divisors exceed w. This gives the usual joint $`\ll\mathfrak S(N)/(\tau\pi\ell^2)`$ survival used in (10).

**The other direction.** On a low-count n one may bound $`U(n)\ll\tau_2(n)`$ directly, using the original term-by-term witness upper bound UG (6) with $`2V=1`$. The opposite m costs $`O(1/\tau)`$ for the z-rough product or $`O((\epsilon/\tau)/\epsilon)`$ by extracting the genuine shoulder prime and sieving the quotient to $`N^\epsilon`$. This is exactly US §6's reverse bound. All terms are nonnegative when estimating the union of bad pairs. In the actual sum only the original intersection of both good conditions is taken. This proves (8). Combining its two lines with (5) and $`B^\star-A^\star=Q-G`$ proves (3), with the **actual** subtraction $`-[P,A^\star]/H`$ in the positive product.

## 5. A genuine logarithmic crossing on the same rows

It remains to check whether (6)'s logarithm is merely a cost of taking absolute values too early. In fact the orders in (4) are $`\Theta_{\rm ls}(L)`$, both overall and on the crossing $`n\notin\mathcal R`$. The argument does not use the presumed sign of any unchecked row.

Let $`\mathcal P_0`$ be the primes p with

~~~math
                 2\delta<x_p=.5-\log_Np<1/L .
~~~
At fixed sufficiently small $`\eta`$ these lie in $`\mathcal D`$ for all large N. For each p let $`E_p`$ consist of squarefree $`n=pv\in J_-`$ with $`P^-v>N^{y_p}`$; thus $`F_p=1`$ on $`E_p`$. We claim

~~~math
        \liminf_N \frac1H\sum_{p\in\mathcal P_0}[P,1_{E_p}]
               \gg \int_{2\delta}^{1/L}\frac{dx}{(.5-x)x}
               \gg L .                                            \tag{11}
~~~
Use the actual reflected prime progression $`m\equiv N\pmod p`$ and sieve v to $`N^{y_p}`$ by groups of even orders $`2000+2i`$ and adjacent lower corrections. The auxiliary product has exponent at most $`4006 y_p<.005x_p`$. Each modulus has unique large p whose value determines all its groups. Thus the sum of the discrepancies is $`o_\eta(H)`$ by ordinary prime BV through $`N^{.5-\delta}`$; at fixed parameters the number of bands is $`O(1+\log\ell)`$. Square and common-prime exceptions cost $`o_\eta(H)`$ by the rough lower exponent $`2\delta/C`$. In the principal models the survival is $`(1+o_\eta(1))e^{-\gamma_E}\mathfrak S(N)/(y_p\ell)`$, uniformly since p exceeds the sieve and $`y_p\in[2\delta/C,1/(CL)]`$. The relative bracket error is less than .02 by the same bounded group rates and factorial bound as IP §4. Consequently the normalized count is bounded below by a positive constant times $`\sum_{p\in\mathcal P_0}1/(p y_p)`$, which proves (11).

To remove a second prime of this near-half class, fix p and write $`n=pqv'`$ with $`q\in\mathcal P_0`$ distinct. On $`E_p`$, $`P^-v'>N^{y_p}`$ and $`v'\le N^{2/L}`$. For fixed $`p,v'`$, count q and $`N-pv'q`$ prime by the elementary two-root upper sieve. If $`(pv',N)>1`$ there is no pair; otherwise its bound is

~~~math
                       \ll \mathfrak S(N) N/(pv'\ell^2).
~~~
Indeed the free length $`N/(2pv')`$ is $`\gg N^{.4}`$ whenever nonempty, both primes exceed a fixed small power of N, and the omitted coefficient primes exceed $`N^{2\delta/C}`$. A fixed small two-root sieve to $`N^{10^{-9}}`$ with a grouped upper level $`N^{10^{-5}}`$ suffices, including the common root at 2. By the rough Euler sum
$`\sum_{v'\le N^{2/L},\,P^-v'>N^{y_p}}1/v'\ll (2/L)/y_p`$.
Hence the full normalized cost of the second prime, with multiplicity, is

~~~math
            \ll_{\rm ls} \frac1L\sum_{p\in\mathcal P_0}\frac1{p y_p}
                    =O_{\rm ls}(1).
~~~
The labels left from (11) therefore give disjoint rows with
$`\sum_{p\in\mathcal P_0}F_p(n)=1`$ exactly.

The complementary terms of (1) have normalized absolute prime cost $`O_{\rm ls}(1+\log L)`$. Indeed use (6) on the restricted d range: the integral over $`x\ge1/L`$ is $`O(\log L)`$, and the terminal slice from $`\delta`$ to $`2\delta`$ costs $`O(1)`$. The transfer to the prime upper bound is the fixed upper sieve of §3 on **composite** test rows; if needed remove the prime rows of the unit test separately with $`[P,P]\ll H`$ by the elementary two-root upper sieve. The same argument gives $`[P,Q]\ll H`$. By the triangle inequality on the disjoint rows we conclude that $`[P,|G|]/H\gg_{\rm ls}L`$. Since (5) gives small signed average, both positive and negative parts cost $`\gg_{\rm ls} L`$ against true reflected primes. Subtracting Q or adding S changes these lower estimates by at most a bounded amount. The quarter-rough part itself costs $`O_{\rm ls}(1)`$ by §3. Thus both $`A^\star,B^\star`$ have true prime costs of order L already on the crossing. Their b costs have the same lower order by the fixed upper sieve $`[P,U]/H\ll b_U+o_\eta(1)`$. Finally (8) and $`\tau\to0`$ give both product lower bounds.

**Scope.** On the quarter-rough test, primes cancel Q and semiprimes with just one prime through D have $`G=0`$. Two-prime rows with both factors above D but not both above B have $`Q-G=-1`$; their normalized prime cost is $`O_{\rm ls}(\delta)`$ by extracting the smaller prime in $`(D,\sqrt N]`$ and applying the same two-root upper bound to its partner. Three-prime rows have $`Q-G=2`$ if all primes are at most D and 1 if exactly one is above D. There is no fourth factor. The crossing is not a free extra gain: even each complete distinguished-prime test has tiny signed average in the aggregate sense (5). Thus the large opposing amounts calculated in §5 are real and cancel to high precision in those complete tests. No estimate here proves a strict lower bound for their residual against the quarter-rough term.
