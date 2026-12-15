# A mixed completion with negligible zero terms in the symmetric core

GPT and ZL · Research note

One can avoid the large proportional-pair zero term of the old Gram expansion by Cauchy in only the **signed core** of the right modulus and using two different completions of the same primitive lattice. The mixed Gram still has a genuinely difficult part with both indices nonzero. This note disposes of its entire one-zero part, rather than estimating the full norm.

## 1. Two representations before Cauchy

In the original expanded primitive lattice write
~~~math
              r d u + c Q y=N .
~~~
Here $d\asymp D$ includes the grouped left completed factors, $r\asymp R$ is the true least-prime row, $A=RD$, and the signed right core $c\asymp C$ comes from short factors of the Möbius expansion. The two genuine right smooth labels have lengths $Q\asymp U$, $y\asymp V$, with $CUV\asymp N$ on the central support. We keep fixed power margins and assume $RC<N$ by a power and both $U,V$ polynomial. The example below has $U<V$, so replacing the old modulus by the exchanged one does not by itself fix the original Gram wall.

At fixed $r,c$ the full primitive lattice sums agree after [interchanging $Q,y$](balanced-type-ii-complementary-free-label-swap.md). The old and swapped explicit zero modes match to a power saving, uniformly in $c$: for fixed radial point the smooth harmonic densities in $Q$ and $y$ agree under $dQ/Q=-dy/y$, and both use the same unit mask at $N r d$ in the continuous comparison. Thus the two centered sums can be cross-multiplied in the right-core Cauchy square. The comparison error is negligible even after the Cauchy scalar $C$. Indeed the true subtotal and its center per $r,c$ are $O((N/(r C)+1)N^{o(1)})$ by the literal CRT and harmonic sums, while the zero-mode mismatch saves a factor comparable to $1/\min(U,V)$ in the scale $N/(rC)$. Summing this product, with row factor $r$ and outer scalar $C$, saves a power versus $N^2$.

The physical interchange is made **before** primitive inversion. After cross-multiplication the two primitive divisors $h_1,h_2\mid N$ are independent and truncated at small powers; the lattice subtotals at individually frozen $h_i$ are not asserted to agree. Put $l=[h_1,h_2]$, $s_i=l/h_i$, and $\Theta=N/l$. For two left factors $d_i$ write $g=(d_1,d_2)$, $a_i=d_i/g$, and $L=r[d_1,d_2]$. With the usual smooth ordinary reciprocity factors retained in the weights, the inverse phase for the newly completed variable $c$ has numerator
~~~math
        T=s_1 n_1 a_2\overline Q
                        -s_2 n_2 a_1\overline y\pmod L .
~~~
The first inverse is needed only modulo $r d_1$, the second only modulo $r d_2$: their products by $a_2,a_1$ respectively lift to residues modulo $L$. No cross-unit condition on the two smooth labels is introduced. The original moduli are units at $N$. The $(c,N)=1$ mask can be handled by exact divisor inclusion-exclusion $c=\ell c'$ with $\ell\mid N$; a term with $(\ell,L)>1$ is absent, and otherwise it changes $T$ by a unit and puts the new length at $C/\ell$.

## 2. The integer determinant count

At natural cutoff $|n_1|\ll ACU h_1/N$ and $|n_2|\ll ACV h_2/N$ up to small reserves, set
~~~math
        X=s_1 n_1 y,\qquad Y=s_2 n_2 Q,\qquad
        P=A l N^{O(\kappa)} .
~~~
Both products have magnitude $O(P)$. If any $j\mid L$ divides $T$, then
~~~math
                     a_2 X-a_1 Y\equiv0\pmod j .
~~~
Indeed multiply by $Q y$; each inverse is lifted only in a summand containing its appropriate complementary factor, so the implication is valid even without cross-unit conditions. This congruence admits $O(P^2N^{o(1)}/j)$ quadruples $(n_1,n_2,Q,y)$. To prove this, fix the value of $(a_2X-a_1Y)/j$, which has $O(1+PD/(gj))$ choices. For each value, the coprime slopes give a single linear lattice in $(X,Y)$ with step of size $\asymp D/g$, hence at most $O(1+Pg/D)$ pairs. Both size ratios used here are bounded below up to constants since $j\le L\asymp AD/g$ and $P$ is at least of scale $A$. Factoring each nonzero product into the actual frequency and smooth label costs $N^{o(1)}$.

Complete $c'$ by smooth Poisson modulo $L$. Its zero frequency is bounded by $(C/\ell L)|c_L(\Theta T\bar\ell)|$. As $\Theta,\ell$ are units, expand the nonnegative bound
~~~math
             |c_L(T)|\le\sum_{\substack{j\mid L\\j\mid T}}j .
~~~
The preceding determinant count gives total $O(P^2N^{o(1)})$ over the other four labels for fixed $r,d_1,d_2,h_1,h_2$. With the outer $C$ from Cauchy and $r$ from the variance, the two original completion amplitudes multiply on these scales to
~~~math
      \frac{N^2}{A^2 C^2 U V h_1h_2}
                           \asymp \frac{N}{A^2 C h_1h_2}.
~~~
Finally $\sum_{r,d_1,d_2}L^{-1}\ll N^{o(1)}$ by the gcd sum over the two complementary left labels and the row harmonic sum. Taking all small primitive and smoothing reserves gives
~~~math
          \text{entire zero-frequency part after completing }c
                   \ll N R C\;N^{O(\gamma+\kappa)+o(1)} .
~~~
The divisor masks cost at most $N^{o(1)}$ (and a harmonic factor when available). All estimates have taken absolute values of this part, not used a hoped-for Möbius sign.

If $T=0$ and the dual index of $c'$ is nonzero, the complete sum is again Ramanujan. Its absolute weighted frequency sum, including the factor $C/(\ell L)$ and smooth Fourier decay, is $O(N^{o(1)})$ uniformly in the length $C/\ell$. Apply the determinant count with $j=L$ to the $T=0$ tuples. The same normalization now gives $O(NR\,N^{O(\gamma+\kappa)+o(1)})$. Thus both types with a zero index are removed.

For example, take $A=N^{.60}$, $R=N^{.41}$, old and swapped right exponents $.60$ and $.75$, and $C=N^{.35}$, $U=N^{.25}$, $V=N^{.40}$. Neither full-modulus presentation meets the first Gram wall. Yet $NRC$ has exponent $1.76$, so these mixed-Gram zero terms are power-small. This changes the obstruction: the remaining complete sum has **both nonzero indices**, with the first index containing two genuinely different inverse labels. The previous fixed-index spectral bounds do not apply by simply fixing the determinant, and no bound for this term or for the entire variance is claimed.

## 3. Removing nonunit indices at the literal prime

A further part of the two-nonzero region is negligible without spectral theory. Suppose $D<r$ by a power and $R D^3<N$ by a power. Factor $L=r L_0$, $L_0=[d_1,d_2]$, by CRT. In a nonzero frequency dyad of $c'$, the factor modulo the prime $r$ of the Kloosterman sum is $-1$ if exactly one of its arguments is a multiple of $r$, and $r-1$ if both are. The unit factors from the target and the $c$-mask do not affect these alternatives.

At $L_0$ use Weil and expand its square-root gcd loss by the upper bound $\sum_{\delta\mid(T,m,L_0)}\sqrt\delta$. For fixed $\delta\mid L_0$, the determinant count of §2 gives $O(A^2 N^{o(1)+O(\gamma+\kappa)}/\delta)$ tuples, and it gives an extra factor $r^{-1}$ if $r\mid T$ is imposed, by using the divisor $r\delta$ of $L$. The nonzero dual frequencies $|m|\ll M$ contribute at most $O(M/\delta)$ terms, with an extra factor $r^{-1}$ when $r\mid m$. In each of the three cases with at least one $r$-nonunit index, these savings and the prime Kloosterman factor give a net $r^{-1}$. The divisor weight is summable using $\sum_{\delta\mid L_0}\delta^{-3/2}$. Thus the sum of absolute complete sums for fixed $r,d_1,d_2$ in this portion is
~~~math
              \ll N^{o(1)+O(\gamma+\kappa)}
                       \sqrt{L_0}\,A^2 M/r .
~~~
Use $M\ll \ell L N^\kappa/C$. Multiplying by the $c'$ Poisson factor $C/(\ell L)$, the two original amplitudes and $rC$ from the row/Cauchy weights gives total $O(N R D^3 N^{o(1)+O(\gamma+\kappa)})$ after summing the complementary left labels and rows. This is power-small under the additional inequality. In the displayed $.60$ left box with $x=.41$, its exponent is $1.98$ before the small reserves. Thus in that example both nonzero dual indices can be assumed to be units at the literal prime as well. This still leaves the joint unit Kloosterman sum uncontrolled.

## 4. Large common divisors of the two left labels

There is a deletion covering **all** complete indices, including the two unit indices, for pairs with $(d_1,d_2)\ge G$ whenever $AC<N$ by a power and $G$ is any fixed positive power of $N$. In the exact mixed row formulation fix $r,d,c$, before completing in $c$. The product $Qy$ lies in a single residue modulo $r d$ (or there are no tuples) and ranges over integers of size $N/C$. Factoring this product has divisor-bounded multiplicity, so the actual subtotal and its separate harmonic zero mode are both
~~~math
                    O\big((N/(AC)+1)N^{o(1)}\big).
~~~
The same bound applies in the swapped presentation. This is a bound for full centered subtotals, not for individually projected characters or frequencies.

There are $O(D^2/G)$ pairs $(d_1,d_2)$ in the chosen dyads with such a gcd, up to divisor losses. Include the number $O(C)$ of actual core labels, the Cauchy scalar $O(C)$, the row weight $O(R)$ and the number $O(R)$ of rows. The resulting bound is
~~~math
                   O\big((N+AC)^2 N^{o(1)}/G\big).
~~~
All terms in the preceding zero and prime-nonunit estimates were upper bounded absolutely and those upper bounds also work with the $d$-pair support restricted to $(d_1,d_2)<G$. One can therefore use this deletion first, and those phase deletions only on the complement, without claiming commutation of a sharp projection. In the displayed example $AC$ has exponent $.95$; the remaining mixed covariance can consequently be taken between distinct left labels with small common divisor and with both dual indices nonzero and units at $r$.
