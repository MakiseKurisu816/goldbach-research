# One unit prime shoulder on the same retained pairs, and the size of the compensation

We start from [EC](../PROGRESS.md#both-signs-survive-the-old-gate-but-cancel-in-a-new-endpoint-cut) (3) with its **original** unordered gate, endpoint choice and collision column. The left adjustment will be the full strip, not a maximum of angular tests. No signed deletion from another comparison is restricted to a new set. We show that the entire negative right support can be assigned to one interval of prime divisors. We also quantify the compensation: the negative mass in the new formula is **larger** than the prime payment by an unbounded factor in the iterated limit, unless that payment vanishes, and a positive mass of essentially the same size must be kept.

## 1. The assigned amounts

Use EC's even $`N,\ \ell=\log N,\ J=[N/\ell^8,N-N/\ell^8]\cap\mathbb Z,\ B=\sqrt N/\ell^A,\ H=\mathfrak S(N)N/(2\ell^2)`$. Throughout use the one orientation

~~~math
    m\in J_+=\{m\in J:m>N/2\},\quad n=N-m\in J_-,\qquad
    [X,Y]=\sum_{m\in J_+}X(m)Y(N-m),\quad
    b_Y=\frac{\ell}{N}\sum_{n\in J_-}Y(n).
~~~
For the full ordered prime count use $`g(N)`$. First fix sufficiently small $`\eta>0`$, then let N tend to infinity through even numbers, then take $`\eta\downarrow0`$. Write $`O_{\rm ls}(f)`$ for a normalized error whose absolute limsup in N is $`O_K(f)`$; write $`\simeq`$ for errors $`O_{\rm ls}(\eta^j)`$ for every fixed $`j>0`$. The implicit constant can then also depend on j.

Use

~~~math
 \begin{gathered}
  L=\log(1/\eta),\quad\delta=\eta^{.999},\quad D=B/N^\delta,\quad
  \epsilon=\eta^{.9995},\quad w=N^\eta,\quad \xi=10^{-5},\\
  \tau=\frac{10^{-8}}{(K+1)(1+L)},\quad z=N^\tau,\quad K\ge4,\qquad
  u=\log_N P^-m,\quad v=\log_N P^-n.
 \end{gathered}
~~~
Let $`\sum_{\rm ret}`$ denote the same right-left sum restricted by $`u>\epsilon`$ and the two failures of the opposite-sign cluster comparison §5. In detail, delete an ordered bad pair $`(i,j)`$ if both are squarefree w-rough, some $`d\mid i`$ is in $`(D,B]`$, and for $`k=(\omega_{\le z}(i)-K)_+`$,

~~~math
  k\le L,\qquad
  k(1+\log(4L/k))\le .997L-.956986\log(1/\log_N P^-j).
~~~
Use zero on the left at $`k=0`$. Retain the pair only if **neither** order is bad. As in EC the further upper-end cutoffs on its individual mixed terms are not a common restriction on all terms.

Write $`\rho_a=\mu^2 1_{P^->N^a}`$ and $`M_{a,Y}(j)=\rho_a(j)\sum_{d\mid j,d\le Y}\mu(d)`$. Write $`Q=P+S_B`$ for the prime and the squarefree two-prime indicator with both factors above B. On the **left** use the following exact weights:

~~~math
 \begin{split}
 U&=(M_{\eta,B}-Q)_+,\qquad T^-=(Q-M_{\eta,B})_+,\qquad
 C_L=M_{\eta,B}-M_{\eta,D},\\
 H_0&=(C_L-U)_+,\qquad
 A_0=U-C_L+H_0,\qquad B_0=T^-+H_0.
 \end{split}
~~~
In particular $`A_0,B_0\ge0,\ A_0-B_0=M_{\eta,D}-Q`$. These are the full-strip columns of [DB](dynamic-odd-rank-balance.md) (1). On the **right** put

~~~math
 \begin{gathered}
 X=B/N^{\delta/2},\qquad T=X^{\exp(-\epsilon/\tau)},\qquad
 \lambda=\log_N(X/T),\\
 J_0=\rho_\tau-Q,\qquad
 \Theta(m)=\rho_\epsilon(m)1_{\{\exists\ p\mid m:\ p\text{ prime},\ T<p\le X\}}.
 \end{gathered}                                                     \tag{1}
~~~
For sufficiently small fixed $`\eta`$ and large N we have
$`\epsilon/(5\tau)<\lambda<\epsilon/\tau=o_{\eta\downarrow0}(\delta)`$, so $`D<T<X<B`$. In particular the prime window lies **strictly inside** the original strip. No real weight is fitted to the diagonal or to a prime count.

Let

~~~math
  \mathscr P=\sum_{\rm ret}J_0(m)A_0(n),\qquad
  \mathscr N=\sum_{\rm ret}\Theta(m)A_0(n).
~~~
Our formula and sizes are

~~~math
 \boxed{\begin{aligned}
 g(N)/(2H)
   &= [P,B_0]/H+(\mathscr P-\mathscr N)/H+O_{\rm ls}(\eta^{.0015}),\\
 \mathscr N/H&=2e^{-\gamma_E} b_{A_0}/\tau+O_{\rm ls}(\eta^{.0015}),\\
 \mathscr P/H&=2e^{-\gamma_E} b_{A_0}/\tau-[P,A_0]/H
                                        +O_{\rm ls}(\eta^{.0015}).
 \end{aligned}}                                                     \tag{2}
~~~
Here $`\gamma_E`$ is Euler's constant. The two positive summands defining $`\mathscr P,\mathscr N`$ have **disjoint support on retained pairs**. Indeed $`J_0`$ is zero except on squarefree z-rough composites outside $`S_B`$; if such an m has a strip divisor, the ordered deletion applies with $`k=0`$ whenever $`A_0(n)>0`$, since $`v>\eta`$. Every negative assignment thus needs a real shoulder prime and necessarily fails the low-count test on m. In particular no pair without a strip witness receives a negative assignment. This is a change in signed sums, not the sign of the old row.

For the one-variable means and ratios,

~~~math
 \begin{gathered}
 b_{B_0}-b_{A_0}\simeq\tfrac12,\qquad
 1\ll\liminf_N b_{A_0}\le\limsup_N b_{A_0}\ll \eta^{-1+\kappa},
       \quad \kappa=.0430356660\ldots,\\
 \limsup_N [P,B_0]/\mathscr N\ll_K\tau,\qquad
 \limsup_N |1-\mathscr P/\mathscr N|\ll_K\tau .                     \tag{3}
 \end{gathered}
~~~
In particular the same upper ratio holds for the correction payment $`[P,H_0]`$ separately. No positive lower bound for g is inferred: the leading terms in (2) cancel.

## 2. From the actual EC comparison

We detail this step to distinguish a transfer of EC on true pairs from assigning a sign to a removed block. Use EC's $`R`$ and $`Z`$ on n, and write $`Z_R=M_{\tau,B}-Q`$ on m, $`C_e=M_{\epsilon,B}-M_{\epsilon,D}`$.

First restore the excluded pairs and upper endpoint ranges **in the old summands**. EC (6)–(7) bound each high tail absolutely, and OC §5 controls both unordered deletions at cost $`O_{\rm ls}(\eta^{.0015})`$ after normalization. On the U product the right threshold $`u>\epsilon`$ changes the right column to $`M_{\epsilon,B}-Q`$; on $`Z_R`$ it is automatic. On the unrestricted pairs restore each angular coefficient to its full strip in the signed sum by OC (6) and EC §2: the two left tests $`R,Z`$ against the right strip use the threshold $`\epsilon`$, and the reverse strip uses $`Z_R`$ at the original threshold $`\eta`$. This costs $`O_{\rm ls}(\eta^{.042})`$. Thus

~~~math
 g(N)/2=[P,T^-]+[M_{\epsilon,B}-Q,U]+[C_e,R-Z]
             -[Z_R,C_L]+O_{\rm ls}(\eta^{.0015}H).                  \tag{4}
~~~
Use the following three estimates on the **full** oriented pairs:

~~~math
 [M_{\epsilon,D},U]/H\simeq0,\qquad
 [C_e,U+R-Z]/H\simeq0,\qquad [M_{\tau,B},C_L]/H\simeq0.
~~~
The first is the ordinary prefix of EC §2. For the second, on the left $`U+R-Z=L_++O_{\rm over}`$ in OC §3. Apply the same CRT proof as EC (5) with q restricted to the strip, replacing $`J_{N^\epsilon}(B)`$ there by $`J_{N^\epsilon}(B)-J_{N^\epsilon}(D)`$ in the signed factor. For the third use the joint integer brackets of the grouped sieve §2 with the two cutoffs $`z,w`$ and both divisor variables at most B. Omit primes in the modulus coordinates as in OC §2: a missed same-side test costs a square, and an opposite hit requires a common prime with N. The common-prime exceptions on the true rows cost $`O(N\ell/w)`$ before divisor powers. The bracket error at maximum cutoff z is smaller than every fixed power of $`\eta`$ by factorial decay; absolute cost after normalization is $`O((\tau\eta)^{-2})`$. There is no extra fixed multiplier in the CRT, hence the OC rounding proof applies. In this last separated model it is the **left** signed factor $`J_w(B)-J_w(D)`$ that is superpower-small by the rough Möbius prefix estimate (3); no such assertion at z is needed.

For any left column here bounded at fixed $`\eta`$ and supported on w-rough rows, a pairing with $`S_B`$ is $`o_\eta(H)`$. Extract a prime in $`(B,N/B]`$ of reciprocal mass $`O_A(\log\ell/\ell)`$; sieve the remaining factor and the reflection to w by the two-root upper bound, with length $`\gg B`$, omitting shared primes with N as above. The bound per extracted prime p is $`O_\eta(H/p)`$ plus negligible rounding. Equation (4) therefore gives

~~~math
 g(N)/(2H)=([P,B_0]-[P,A_0])/H+O_{\rm ls}(\eta^{.0015}).           \tag{5}
~~~
This intermediate equality by itself is nearly tautological. It is also checked directly by the ordinary prime progression estimate applied to the left prefix $`M_{\eta,D}`$. The rest of the proof gives the precise support and amounts in a real-pair completion of (5).

## 3. The matched prime interval before deletion

Let G be $`A_0,B_0,H_0,U`$ or a sign part of $`C_L`$. For every fixed $`\eta>0`$ each has ordinary convolution BV as in the rough critical-strip comparison (3), to $`N^{.5-\delta/4}`$ with arbitrary logarithmic saving. To check the extension, their rows are squarefree w-rough composites. A nonzero U or $`T^-`$ has largest prime below $`N/B`$, and a strip witness in $`C_L`$ requires the largest prime to be at most $`N/D`$. For fixed complementary product, the walls $`B,D`$, ordering, J and the sign decisions have fixed-$`\eta`$ bounded variation in that prime. The same dyadic interval-tree proof of RC (3) applies, with the large-sieve term $`R\sqrt N`$ using this new power margin. Thus the principal-mass replacements and the $`o_\eta(1)`$ discrepancy errors in the following argument are valid. A crude $`b_G\ll_\mathrm{ls}\eta^{-2}`$ follows by counting each rough divisor and its quotient.

Use the multiplicity version $`\Theta_\#=\rho_\epsilon\sum_{T<p\le X,p\mid m}1`$ over primes p. Then

~~~math
       [\rho_\tau,G]/H\simeq2e^{-\gamma_E}b_G/\tau,\qquad
       [\Theta_\#,G]/H\simeq2e^{-\gamma_E}b_G/\tau.                \tag{6}
~~~
For the first statement sieve m to z with logarithmic dyadic orders $`2\lfloor\xi/(100\tau)\rfloor+2i`$ as in SS §2. For the second fix the displayed p and sieve $`m/p`$ to $`N^\epsilon`$, using orders $`2\lfloor\delta/(1000\epsilon)\rfloor+2i`$. The auxiliary modulus c then satisfies
$`c\le N^{.004\delta+6\epsilon}\le N^{\delta/4}`$, so $`pc\le N^{.5-\delta/4}`$. The only variable prime above $`N^\epsilon`$ in the modulus is p. All group coefficients and any fixed-rank multiplicities cost only logarithmic factors at fixed $`\eta`$ in the discrepancy. At the level of the model use the actual nonnegative reciprocal sums.

For both estimates omit sieving primes of N: hits require the same prime in the rough G row, hence exceed w and give $`O(N\ell/w)`$ true exceptional rows before divisor powers. Similarly dispose of prime squares and of $`p\mid N`$ before expansion. In the principal term deleting coprimality of the true column costs $`o_\eta(H)`$ after summing reciprocal totients, since every common prime exceeds w. The one-root rates are $`1/(r-1)`$ for $`r\nmid N`$. The survival factor including $`1/\varphi(p)`$ in the second estimate is $`(1+o_\eta(1))\mathfrak S(N)V_0(N^\epsilon)/p`$, and in the first estimate it is $`(1+o_\eta(1))\mathfrak S(N)V_0(z)`$. Here $`V_0(x)=\prod_{r\le x}(1-1/r)`$ over primes r. The relative group errors cost at most the sum of $`C^{k_i+1}/(k_i+1)!`$ for the indicated orders $`k_i`$, which is superpower-small even after polynomial losses, since $`1/\tau\gg_K 1+L`$ and $`\delta/\epsilon=\eta^{-.0005}`$. Finally

~~~math
        \sum_{T<p\le X}1/p=\log(\log X/\log T)+o_\eta(1)
                          =\epsilon/\tau+o_\eta(1).
~~~
Multiplying by $`2 b_G\,\ell V_0(N^\epsilon)`$ gives the second main term in (6), with the **same** constant as the first. Thus $`[J_0-\Theta_\#,G]/H\simeq-[P,G]/H`$. There is no phase choice based on an individual reflected value.

## 4. A divisor check on the source of the transfer

The following independent calculation shows how to turn the original signed divisor block into a shoulder before choosing its simple unit representative in (6). On m write $`s=\prod_{p\mid m,\ p\le z}p`$, and $`F_s(x)=\sum_{d\mid s,\ \log_Nd\le x}\mu(d)`$. Consider

~~~math
 K_0(m)=-\rho_\epsilon(m)
      \sum_{\substack{1<q\mid m,\ q\le T\\P^-q>z}}
                 \sum_{\substack{c\mid m/q\\c\le X/q}}\mu(c).
~~~
For every $`G`$ from §3 we have $`[K_0,G]/H\simeq0`$. Use the same sieve to $`N^\epsilon`$ as in (6) with the modulus $`qc c'`$, $`c'\le N^{\delta/4}`$ the auxiliary factor. Here $`q,c`$ are squarefree, coprime, with $`P^-c>N^\epsilon`$; the part above $`N^\epsilon`$ is $`qc`$, and q is recovered by choosing a divisor of it. There are at most $`2^{1/\epsilon}`$ choices at fixed $`\eta`$, charged only in the progression error. The absolute harmonic cost of $`q,c`$ is $`O(1/(\tau\epsilon))`$; the external survival costs $`O(1/\epsilon)`$ after normalization. All prime exclusions and principal replacements are as in §3. Releasing $`(q,c)=1`$ in the model costs $`o_\eta(1)`$ by the reciprocal-square tail above z.

The signed factor for c is $`J_{N^\epsilon}(X/q)`$ with $`\log_N(X/q)\ge\lambda`$. For clarity the bound needed at this narrow scale follows without a conjectural cancellation estimate. At fixed $`\epsilon>0`$, uniformly for $`0\le t\le1/\epsilon`$, the limit of $`J_{N^\epsilon}(N^{\epsilon t})`$ is

~~~math
      j(t)=\sum_{k\ge0}\frac{(-1)^k}{k!}
       \int_{\substack{x_i>1\\\sum_i x_i\le t}}\prod_i dx_i/x_i .
~~~
The unit term is 1; only finitely many ranks occur. Reciprocal PNT yields the formula after removing repetitions. Convergence is uniform by monotonicity of each unsigned term and continuity of its limiting integral. Differentiating the simplex integrals and canceling one denominator using $`\sum_i x_i=t`$ gives $`t j'(t)=-j(t-1)`$ for $`t>1`$, with $`j=1`$ on $`[0,1]`$. Hence $`t j(t)=\int_{t-1}^t j(v)\,dv`$, so j stays positive by a first-zero argument, is decreasing and satisfies $`j(t)\le1/\lfloor t\rfloor!`$. Since $`\lambda/\epsilon>1/(5\tau)`$, the upper bound is superpower-small after the N limit. This proves the signed assertion including all q.

To see the exact row algebra, write each divisor $`d\le X`$ of m as $`d=d_0r`$, $`d_0\mid s,\ P^-r>z`$. If $`1<r\le T`$, the coefficient in $`K_0`$ is $`\mu(d)`$; if $`T<r\le X`$, every proper divisor of r is below T because $`N^\tau>N^\lambda`$, so its coefficient is $`\mu(d)+\mu(d_0)`$. When $`r=1`$ the coefficient is zero. Thus

~~~math
 M_{\epsilon,X}-K_0
  =\rho_\epsilon\left(F_s(\log_N X)-
      \sum_{\substack{r\mid m,\ T<r\le X\\P^-r>z}}
                 F_s(\log_N(X/r))\right).                         \tag{7}
~~~
For $`s\le X`$ the first term is exactly $`\rho_\tau`$ after applying the outside factor. The larger s cost a superpower absolute error against G: use OC §3 with $`s>X>N^\xi`$, both rough cutoffs relaxed to w and both weights majorized by fixed multiples of the number of divisors up to B. The same two-root rounding applies on the entire range of these divisors, and the harmonic Rankin factor $`\exp(-c\xi/\tau)`$ is available for **each** fixed c. The full $`M_{\epsilon,X}`$ against G is superpower-small by the ordinary prefix with level $`N^{\delta/4}`$. Therefore the signed shoulder sum in (7) has the same total against G as $`\rho_\tau`$ and as $`\Theta_\#`$, at superpower accuracy. This is not a pointwise equality. This entire bridge takes place before reimposing the gate; only the final real products are used below.

## 5. Capping multiplicity on actual rows

There are at most two distinct prime factors $`p\in(T,X]`$ in m since $`T>N^{.49}`$. We prove

~~~math
                 [\Theta_\#-\Theta,A_0]/H=O_{\rm ls}(\eta^{.042}).
                                                                    \tag{8}
~~~
On a double hit write $`m=p_1p_2 t`$, so

~~~math
       N/(2X^2)\le t\le N/T^2,\qquad P^-t>N^\epsilon .
~~~
In particular $`N^\delta<t<N^{2\delta}`$ for large N. The harmonic mass of t is $`O(\lambda/\epsilon)`$: there are $`O(1+\lambda\ell)`$ dyads and each costs $`O(1/(\epsilon\ell))`$ by the elementary rough count. That count applies even at this small power: for integers of size $`Y\ge N^\delta`$, extract a prime with its logarithm, use Chebyshev and the reciprocal Euler product on the remaining rough factors up to $`2Y`$, and divide by $`\log Y`$. The harmonic mass of $`p_1`$ is $`O(\epsilon/\tau)`$. Keeping $`tp_1\mid m`$, sieve the last prime $`p_2`$ only to z; this costs $`O(1/\tau)`$ in the normalized joint estimate.

Here are details for the second arm and the joint step. Pointwise $`0\le A_0\le2|M_{\eta,B}|+|M_{\eta,D}|`$. For $`Y=B,D`$ let b be the full n-product at primes in $`(w,z]`$. With $`b\le N^\xi`$, write the numerator as the sum over $`d\mid n/b,\ d\le Y`$ of $`\mu(d) F_b(\log_N(Y/d))`$, using $`P^-d>z`$. Sieve $`n/(bd)`$ to z. The harmonic mass including this sieve is

~~~math
          O\big(\tau^{-2}+\tau^{-\kappa}\eta^{-1+\kappa}\big)
~~~
by OC (5), with $`b=1`$ costing $`\tau^{-2}`$. Replacing B by D changes only the translation of the step function: $`D/b>N^{.48}`$ and the integral and total-variation estimates are unchanged. The overloaded $`b>N^\xi`$ is negligible by OC §3 as in §4 above, since $`\Theta_\#\le2`$.

For fixed t,b and auxiliary moduli $`c_1c_2\le N^\xi`$ the coordinates are $`tp_1c_1,\ bd c_2`$; each coefficient depends on its own variable. The two true cofactors are sieved together as in the divisor discrepancy estimate §3. Exclude shared primes with N on the real pairs first. Omitting the primes of $`tp_1bd`$ for an upper bound costs $`1+o_\eta(1)`$ in the model since all exceed w, and count the common root once at primes of N. The number of fixed choices is at most $`N^{3\xi+o(1)}`$, and the sum/product bounds for dyadic lengths are respectively $`O(N^{.5+3\xi})`$, $`O(N^{1+5\xi})`$. Thus the rounding cost is $`O_\eta(N^{.999+3\xi+o(1)})`$. We have not charged a complete two-prime modulus of size close to N to ordinary BV. Altogether the normalized bound is

~~~math
       \ll \frac{\lambda}{\tau^2}
                    \big(\tau^{-2}+\tau^{-\kappa}\eta^{-1+\kappa}\big)
                   +o_\eta(1)=O_{\rm ls}(\eta^{.042})+o_\eta(1)
~~~
since $`\lambda<\epsilon/\tau`$ and $`\kappa-.0005>.042`$. This proves (8).

## 6. Reimposing both directions of the original gate

Before the gate, (5), (6) and (8) prove (2) with the full oriented sums in place of $`\sum_{\rm ret}`$. The right endpoint cutoff $`u>\epsilon`$ is automatic for both new products. We justify the absolute cost of the **original** bad pairs; no sign calculation is performed on just a bad set.

* If m is the endpoint with the strip witness and low count, $`J_0,\Theta\le1`$. Use UG = *An unordered-pair deletion for the actual rough critical strip* §§2–4.1 on m and $`A_0(n)\le2|M_{\eta,B}(n)|+|M_{\eta,D}(n)|`$. The upper bound for the shifted prefix D is identical to the one just checked: on each minimum band $`V<v\le2V`$, truncate the roughness to $`y=\min(V,V_*)`$ and use UG's $`\tau_y=10^{-9}y^{.0005}`$. Only the translation of the step wall changes and all d in the nonunit-b case remain above $`N^{.48}`$. The n cost in that proof is $`O(V^{-.956986})`$. UG (6) provides $`O_K((1+L)^2\eta^{.002-.0004\log2}V^{.956986})`$ on m. After summing the bands and treating the long-prime tail by UG (5), the loss is $`O_{\rm ls}(\eta^{.0015})`$.
* If n has the witness and low count, majorize $`A_0(n)`$ by $`3\tau_2(n)`$. Use UG §§2–3 with the count condition relaxed to its largest threshold, i.e. replace its right side by $`.997L`$. This is the same calculation as UG (6) with $`2V=1`$, costing $`O_K((1+L)^2\eta^{.002-.0004\log2})`$. On m the $`J_0`$ cost is $`O(1/\tau)`$ by sifting to z. For $`\Theta\le\Theta_\#`$ the harmonic prime cost is $`O(\epsilon/\tau)`$ and the remaining $`N^\epsilon`$-rough factor costs $`O(1/\epsilon)`$. In this estimate use the actual two progressions $`a d\mid n,\ p\mid m`$, where a is UG §3's complete small part of $`n/d`$, not an extra test of the prime p. Use p=1 for the first product. The grouped upper sieve to $`z,N^\epsilon`$ (or $`z,z`$) with one root counted at primes of N and UG §4.3's separate coordinates applies unchanged. The number of scans only decreases, as there is no extra b on m. The same exponent $`.002-.0004\log2>.0015`$ absorbs the additional logarithms. The long-prime tail is covered by UG (5) before this estimate.

The union costs at most the sum of these bounds. This proves (2) on exactly the retained pairs. If the payment $`[P,B_0]`$ itself is restricted in this way, the first bad direction is impossible since m is prime, and the second is covered by the same argument with $`P\le\rho_\tau,\ B_0\le 2|M_{\eta,B}|+|M_{\eta,D}|`$; thus this convention has the same error. In (2) the payment is left unrestricted, as in EC.

## 7. Means, ratios and the far triple

All b's in (2)–(3) are **one-variable** means before conditioning on the right endpoint. By (1) of DB,

~~~math
 b_{A_0}-b_{B_0}=(\ell/N)\sum_{n\in J_-}(M_{\eta,D}(n)-P(n)-S_B(n)).
~~~
The prefix has superpower-small mean: expand its rough divisor $`d\le D`$, sieve its quotient to w by SS §2 with one forbidden root, and use $`J_w(D)`$ from PE (3) in the separated signed sum. With level $`N^{.1}`$ the total rounding is $`O(N^{.6+o(1)})`$; absolute harmonic costs are polynomial in $`1/\eta`$. PNT gives $`1/2+o(1)`$ for the left prime mean; $`S_B`$ has mean $`o(1)`$ by prime extraction in $`(B,N/B]`$ and the ordinary prime upper bound on its partner. This proves the mean difference in (3).

For the lower bound use $`N/4\le n<N/2`$ with five distinct prime factors of exponent in $`(.1995,.2005]`$. Every pair lies below D and every triple exceeds B, giving $`U=A_0=6`$. The ordinary mass is $`(c+o(1))N/(4\ell)`$ with $`c>4\cdot10^{-14}`$ by [the five-slot calculation](../PROGRESS.md#both-signs-survive-the-old-gate-but-cancel-in-a-new-endpoint-cut) §2. This is a one-variable lower bound, not a count of prime reflections. The upper estimate follows from the joint rough estimate (2) and the same estimate with D in place of B as checked in DB §2. If only the two unordered exclusions are applied, the one-variable means change by $`o_\eta(1)`$: an excluded pair is necessarily w-rough on both sides and the two-root bound gives $`O_\eta(H)`$ such pairs with fixed-rank weights, with $`H\ell/N=o(1)`$. One must **not** additionally impose $`u>\epsilon`$ inside the definition of b: the conditional unnormalized left sums on such real pairs have a different scale. Equations (6) and §6 are what transport the full b's to those actual products.

Finally for $`G=A_0,B_0`$ we have

~~~math
                       0\le[P,G]/H\ll b_G+o_\eta(1)
~~~
with an absolute constant. Apply the first upper sieve of §3 on m with a small **absolute fixed** roughness exponent, say $`10^{-9}`$, and a fixed admissible level $`N^{.01}`$. The same actual progression and coprimality checks apply: an omitted prime of N dividing m would also divide the w-rough left row. Only a bounded relative upper factor is needed. Hence $`b_{A_0}\gg1`$ and $`b_{B_0}=b_{A_0}+1/2+O_{\rm ls}(\eta^j)`$ give (3) after taking the N limit first. In particular the elementary comparison here costs

~~~math
  \mathscr N/H\gg 1/\tau,\qquad
  \limsup_N \mathscr N/H\ll_K \tau^{-1}\eta^{-1+\kappa}
~~~
in the corresponding iterated lower and upper sense: this is **not** a vanishing absolute error.

For the specific far triple, if $`m\in J_+`$ is a product of three distinct primes all $`\le B`$ with $`\gamma(m)>.048`$, all three have exponent $`\le.452`$ and the least has exponent $`\ge.096-o(1)`$. The three pair products exceed B. Thus the old right value is $`-2`$, while $`J_0=1,\Theta=0`$. With no opposite correction its assigned contribution has changed from $`-2U(n)`$ to $`+A_0(n)`$; this is not a pointwise inequality used in the proof. We have not asserted a positive density of such triples with $`U(n)>0`$. Indeed outside an $`o_\eta(H)`$ set of rough pairs, $`U(n)>0`$ itself forces odd rank: a divisor $`B<d<n/B`$ costs $`O_\eta(H\log\ell/\ell)`$ by rough dyadic counting and sieving the two remaining factors to w, and in its absence complementary divisors force the half-sum to vanish at even rank. The inputs do not give a free count of simultaneous odd ranks.

**Remaining issue.** In (2) the subtraction between $`\mathscr P`$ and $`\mathscr N`$ has to be resolved beyond their shared large main term. Their difference is $`-[P,A_0]+O_{\rm ls}(\eta^{.0015}H)`$. Neither the prime payment nor the nonnegative support away from the shoulder gives the needed strict comparison on its own.

