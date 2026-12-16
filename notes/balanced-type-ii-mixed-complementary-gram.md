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

## 5. Arbitrarily located thin dual packets in the two-unit mixed sum

The remaining Kloosterman sum has an additional useful feature: its two inverse-frequency factors can be bounded in a mean over their unit arguments, even though they have different original smooth labels. At the scales of §2 this estimates every set of at most $N^{.04}$ dual $c'$ frequencies per label pair, including sets lying entirely in the natural high-frequency range. It leaves the full two-unit term open.

We first record the elementary mean-square bound used here. For $a\asymp A$ define
~~~math
 B_a(z)=\sum_{\substack{q\asymp Q\\(q,a)=1}}\alpha_q
           \sum_{n\asymp F}\beta_n e_a(zn\bar q).
~~~
Assume the sequences are independent of $a$, bounded by fixed divisor powers, and treat positive and negative nonzero $n$ separately. Then
~~~math
      \sum_{a\asymp A}\sum_{z\in(\mathbb Z/a\mathbb Z)^\times}
                    |B_a(z)|^2
               \ll N^{o(1)}\big(A^2 QF+(QF)^2\big). 
~~~
To check the conductor accounting, separate $v=(n,a)$ by divisor Cauchy and write $a'=a/v$ and $n'=n/v$. The unit arguments modulo $a$ lift from $a'$ with multiplicity at most $v$. Expand $e_{a'}(zn'\bar q)$ in multiplicative characters and apply orthogonality in $z$. On conductor size $k$, the squared induced Gauss factor with this normalization is at most $N^{o(1)}v^2 k/A$. Here the standard induced Gauss formula gives modulus at most $\sqrt{k}$ for the unnormalized sum, even when the induction quotient and conductor share factors. For fixed $v$ and induction quotient $\ell'=(a/v)/k$, the extra unit masks on $q,n'$ are fixed, and the remaining unit conditions follow from the primitive character. By conjugating one coefficient sequence if needed, the product of the absolute character sums has the norm of an ordinary multiplicative convolution of length $O(QF/v)$ and squared norm $O(N^{o(1)}QF/v)$. The [multiplicative large sieve](https://doi.org/10.1112/S0025579300004708) costs $O((k^2+QF/v)QF/v)$ on a dyad of conductors. The $O(A/(vk))$ choices of $\ell'$ at that scale leave $O(N^{o(1)} QF(k^2+QF/v))$. Sum conductor dyads up to $A/v$ and then $v$ harmonically (or by $v^{-2}$ in the first term), proving the displayed bound.

In the mixed Kloosterman sum expand over $x\in(\mathbb Z/L\mathbb Z)^\times$ first. The precise lifts from §1 put $s_1\Theta/\ell$ and $s_2\Theta/\ell$ on the respective inverse phases; both multipliers are units at the applicable left moduli. Thus the two independent factors are $B_{r d_1}$ and $\overline{B_{r d_2}}$ evaluated at unit multiples of $x^{-1}$, with $(Q,F)$ equal to $(U,ACU h_1/N)$ and $(V,ACV h_2/N)$, respectively. Dyadically smaller frequency lengths are allowed. The unit lifts of $x$ to each individual modulus are equidistributed, with the same multiplicity on every unit residue of that modulus. Therefore the average of the absolute product over $x$, with normalization $1/L$, is at most the product of the two unit root-mean-square norms
~~~math
      E_i(a)=\left(\frac1a\sum_{z\bmod a}^{*}|B_a(z)|^2\right)^{1/2}.
~~~
The outer test $e_L(mx)$ has modulus one. All scaled smooth factors from the original completions and the Poisson transform can be separated before this bound by Fourier expansion in their normalized variables, with the usual arbitrarily small reserve loss; no smoothness of the frequency selection is used. This includes separation from $m$ before using the triangle inequality. The arithmetic sequences within each component are independent of the left modulus.

On the stated box $QF\ll A^2$ by a power for both factors. Summing $E_1(rd_1)E_2(rd_2)$ over the actual labels and rows costs at most
~~~math
   D\left(\sum_{r,d_1} E_1(rd_1)^2\right)^{1/2}
    \left(\sum_{r,d_2} E_2(rd_2)^2\right)^{1/2}
          \ll N^{o(1)+O(\gamma+\kappa)} D A^2 .
~~~
Here $rd_i$ has divisor-bounded multiplicity and
$\sqrt{(UF_1)(VF_2)}\ll A N^{O(\gamma+\kappa)}$ at the natural cutoffs. With the $1/L$ already assigned to the normalized Kloosterman sum, the prefactor from §2 and Poisson is bounded by $NRC/(A^2\ell)$ up to small reserves. It follows that a packet of cardinality at most $K$ per $(r,d_1,d_2,h_1,h_2,\ell)$ costs at most
~~~math
              \frac{N A C K}{\ell} N^{o(1)+O(\gamma+\kappa)}
~~~
before summing the small primitive divisors and the divisor mask. With $A=N^{.60}$, $C=N^{.35}$ and $K=N^{.04}$, the exponent is $1.99$ up to those reserves. The proof permits arbitrary untranslated or translated packets of that cardinality and either full primitive-conductor regime. If one requires $r\nmid T$, the terms with $r\mid T$ in the corresponding packet can be subtracted using the absolute deletion in §3; likewise remove $T=0$ by §2. No multiplication by the count of all possible packets is justified; at the natural $c'$ cutoff, the full frequency length may have exponent $.44$, and remains uncontrolled.

## 6. Conditional Parseval extends the packet width to exponent .10

The previous estimate pays for every frequency of a selected packet in absolute value. A second mean square, conditional on the residue at the literal row prime, makes the cost proportional to the square root of the packet size for the remaining frequency factors. At the parameters of §2 one may remove any packet of cardinality
~~~math
                        K\le \ell N^{.10-\delta}
~~~
for fixed $\delta>0$, with a power saving (take the divisor and smoothing reserves sufficiently small). The packet may still depend on $(r,d_1,d_2,h_1,h_2,\ell)$, but not on $Q,y,n_1,n_2$. This is not a bound for the whole $.44$ frequency range.

### Conditional norm for each smooth frequency factor

Use the notation $B_{rd}$ of §5. Write $F=N^{f-t}$ up to arbitrarily small reserves, with natural $f=.20$ and $Q=N^{.25}$ on the first side, or $f=.35$ and $Q=N^{.40}$ on the second. For now assume $0\le t<.11$. Put $V_0=N^{.125-t}$ and restrict the smooth $n$ sum to $(n,d)\le V_0$. Since $|n|<r$, this is also $(n,rd)\le V_0$. Denote the restricted factor by $B_{rd,\mathrm{good}}$. For each fixed $r$ and each nonzero $z_0\bmod r$ we claim
~~~math
       \sum_{d\asymp D}\frac1d
            \sum_{\substack{z\bmod rd\\z\equiv z_0\bmod r}}
                      |B_{rd,\mathrm{good}}(z)|^2
                       \ll N^{o(1)+O(\kappa+\gamma)} D F Q .
~~~
Here and below $\kappa,\gamma$ account for small reserves and retain strict power margins. It is enough to prove the estimate for each separated component with a smooth scaled $n$ weight; this is how the original completion amplitudes occur, even though the restriction $(n,d)\le V_0$ is not smooth.

To prove the claim, take the full smooth $n$ sum first and write $z=z_0+rj$, $0<z_0<r$. Poisson summation in $n$ expresses the full factor as a sum with scalar $F$ over $q\sim Q$ and $y$ with $q y\equiv -z_0\bmod r$, and remaining condition
~~~math
       j+\frac{q y+z_0}{r}\equiv0\bmod d .
~~~
The smooth weight is the transformed $n$ weight at $y F/(rd)$ (a harmless choice of Fourier sign fixes the sign of $y$). Truncate $|y|\ll N^\kappa rD/F$. The integer $s=(q y+z_0)/r$ then has size $O(H_0)$, $H_0\asymp N^\kappa QD/F$. The Fourier projection in $j\bmod d$ to indices with gcd at most $V_0$ selects exactly the desired $n$ labels, since $q$ is a unit modulo $d$. This projection is applied after Poisson to their full smooth sequence.

Expand $(q,d)=1$ by divisors $k\mid d,q$, and use divisor Cauchy over $k\mid d$. The remaining masks such as $(q,N)=1$ are allowed. The dependence of the smooth transform on $d$ can be separated by Fourier expansion in the scaled dyads, with only reserve losses. For each fixed $k$, the resulting sequence $w_k(s)$ is supported on a single residue class modulo $k$ because $q y=rs-z_0$ and $r>2D$. This integer product never vanishes. There are at most divisor-bounded many pairs $q,y$ at an actual $s$, so
~~~math
                         \sum_s |w_k(s)|^2\ll N^{o(1)} H_0/k ;
~~~
we used $H_0>2D$ by a power here. All additional weights from the separated smooth functions obey this same bound with the reserves.

Normalized Parseval in $j$ gives the factor $F^2/d^2$. Group the kept additive indices by their gcd $v_0\le V_0$ with $d$, producing reduced frequencies of denominator $d/v_0\asymp D/v_0$. For fixed $k,v_0$, one can drop $k\mid d$ in the nonnegative large-sieve sum. The additive large sieve at that denominator scale gives $O(H_0+D^2/v_0^2)$ times $\sum_s|w_k(s)|^2$. Summing $v_0$ costs $O(D^2)$ because
~~~math
        H_0 V_0\ll N^{.365+O(\kappa+\gamma)}<D^2=N^{.38}.
~~~
Summing $k$ harmonically now gives the claimed bound $F^2 H_0 N^{o(1)}\ll D F Q N^{o(1)+O(\kappa+\gamma)}$. This argument averages in the complementary divisor, not the target.

### Apply it jointly to the selected dual frequencies

First discard the full pairs with $g>G=N^{\delta/4}$ using §4. For either factor with $t\ge.11$, the global mean square in §5, compared with the natural scale, gains $N^{-.11+o(1)}$ in that squared norm. In a dyad with $t<.11$, the complementary part $(n,d)>V_0$ has global mean square
~~~math
             \ll N^{o(1)}
                  (A^2 QF/V_0+(QF)^2).
~~~
This follows from the $v$ sum in §5 restricted to $v>V_0$. Compared with $A^2 Q N^f$, it saves at least $N^{-.125+o(1)}$ up to reserves, because $F/V_0=N^{f-.125}$ and the second term has more slack. For any such short dyad or large-gcd component on at least one side, the original $K$-linear estimate consequently makes the packet negligible (the square root gains at least $.055$ against the exponent $2.05$).

For the remaining two good factors, use Cauchy and normalized additive Parseval across the actual packet of $m$ before taking absolute values of the $x$ summands in the Kloosterman expansion. Since the natural range $|m|\ll \ell L N^\kappa/C$ has only $N^{O(\kappa)}$ representatives of each residue modulo $L$ ($\ell\ll C$), the normalized $m$ sum costs at most
~~~math
       N^{O(\kappa)}\sqrt K
        \left(\frac1L\sum_{x\bmod L}^{*}
                   |B_{r d_1,\mathrm{good}}(\lambda_1 \bar x)
                     B_{r d_2,\mathrm{good}}(\lambda_2 \bar x)|^2\right)^{1/2},
~~~
where $\lambda_i=(N/h_i)\bar\ell$ is a unit. Separate the smooth amplitudes as in §5 before this step, so that the two factors inside the last sum are independent of $m$ in each component. Conditioning on $x\bmod r$, the two inverse arguments occupy their fixed nonzero classes modulo $r$; their class labels are independent of $d_i$ when $r,h_i,\ell$ and that residue of $x$ are fixed. The CRT lift into the pair of moduli $rd_1,rd_2$ is injective on the compatible pairs. Enlarging the normalized nonnegative sum to all pairs in the two fixed classes costs a factor of at most $g$ in the squared norm, since $L=r d_1d_2/g$.

Now sum the square roots over the left divisor pairs by Cauchy, use $g\le G$, and use the conditional estimate on both sides. For each $r$ the cost before the $\sqrt K$ is
~~~math
                   \ll N^{o(1)+O(\gamma+\kappa)}
                          D^2\sqrt G\,\sqrt{F_1 U F_2 V}.
~~~
The prefactor of §5 then gives $NAC\sqrt{GK}/\ell$ up to those reserves. At $K\le\ell N^{.10-\delta}$ and $G=N^{\delta/4}$, this is at most $N^{2-3\delta/8+o(1)+O(\gamma+\kappa)}/\sqrt{\ell}$, apart from fixed log-power costs. Choose the reserves smaller than the available margin and sum the divisor indices. The deletions of §2 and §3 allow the same packet to be restricted to both indices nonzero and units at $r$, using their absolute bounds on the excluded indices. The gain does not cover a union of arbitrary many such packets.

## 7. A large frequency gcd on either leg allows the full dual range

The last packet bound did not use any shortening of the unit modulus when an original frequency shares a divisor with its complementary left label. That shortening can be used to sum the **entire** dual $m$ range. On the concrete box of §2, after restricting to small $g=(d_1,d_2)$ as in §4, the part with
~~~math
             (n_1,d_1)\ge N^{.175}\quad\hbox{or}\quad
             (n_2,d_2)\ge N^{.175}
~~~
is negligible, even with no cardinality restriction on $m$. This covers a particular nonprimitive frequency sector of the mixed comparison, not the fully primitive dense sector.

Split both factors exactly by $v_i=(n_i,d_i)$; the original frequencies are smaller than $r$ by a power. The factor at leg $i$ now depends on its unit argument modulo $r d_i/v_i$. Let
~~~math
     L'=r\operatorname{lcm}(d_1/v_1,d_2/v_2),\qquad W=L/L'.
~~~
Then $W\ge v_1v_2/g$. The product $f$ of the two reduced factors is a function on the units modulo $L'$, extended by zero outside the units. To describe its contribution, denote by $\widehat f$ its normalized discrete Fourier transform. In the normalized sum over the units modulo $L$, the extra unit conditions from primes not dividing $L'$ can be inverted over $t\mid W$ with $(t,L')=1$. Substituting $x=t y$ gives the exact transform, up to the choice of Fourier sign,
~~~math
  \frac1L\sum_{x\bmod L}^{*} f(x)e_L(mx)=
       \sum_{\substack{t\mid W,\ (t,L')=1\\W/t\mid m}}
           \frac{\mu(t)}{t}
                 \widehat f\big((m/(W/t))\bar t\bmod L'\big).
~~~
For $0<|m|\le M\ll \ell L N^\kappa/C$, each divisor has $O(Mt/W)$ eligible nonzero integers, and each frequency modulo $L'$ has multiplicity $O(1+Mt/L)\ll t N^{O(\kappa)}$ in that count. Thus Cauchy and normalized Parseval give the absolute $m$-sum at most $N^{o(1)+O(\kappa)}\sqrt{M/W}\,\|f\|_2$. This upper bound includes any bounded separated smooth weight on the natural $m$ range.

For each leg let $H_{i,d_i,v_i}(z_0)$ be its conditional squared mean over arguments congruent to $z_0\bmod r$, with normalization $1/d_i$, including all such arguments rather than only the units. It is unchanged if computed on the shorter modulus with its natural normalization. Conditional CRT as in §6 bounds $\|f\|_2^2$ by $g$ times the $r^{-1}$-normalized sum of the products of the two conditional energies: the shortened complementary gcd divides $g$. Using $W\ge v_1v_2/g$, the combined bound therefore costs
~~~math
 \sqrt M\,g\,N^{o(1)+O(\kappa)}
   \left(\frac1r\sum_{x_0\bmod r}^{*}
       \frac{H_{1,d_1,v_1}(\lambda_1/x_0)}{v_1}
       \frac{H_{2,d_2,v_2}(\lambda_2/x_0)}{v_2}\right)^{1/2}.
~~~
The same fixed $\lambda_i$ as in §6 are used modulo $r$.

Two energy bounds suffice. On an unrestricted leg, the conditional proof of §6, keeping the gcd $v$ exact instead of summing up to $V_0$, gives
~~~math
 \sum_{d\asymp D}H_{i,d,v}(z_0)
       \ll N^{o(1)+O(\kappa+\gamma)}
             \frac{F_i^2 H_0}{D^2}\left(H_0+\frac{D^2}{v^2}\right),
              \qquad H_0\asymp N^{O(\kappa)} Q_i D/F_i .
~~~
The proof uses the single reduced denominator dyad $d/v$ in the additive large sieve, so here no inequality $H_0V_0<D^2$ is needed. Summing after division by $v$ costs $D Q_i F_i+Q_i^2$ up to the reserves and logarithms. This is at most $D Q_i F_i^{\rm nat}$ in power scale, where $F_i^{\rm nat}=A/V$ or $A/U$ for the corresponding leg. This remains valid when $F_i$ is shorter than its natural scale.

For the leg restricted to $v\ge Y=N^{.175}$ use the global argument of §5 instead, summing the gcd-specific bounds after division by $v$. In the normalizations above, summing over $r,d$ and the $r$-normalized unit residues costs
~~~math
     N^{o(1)+O(\kappa+\gamma)}
        \left(\frac{A Q_i F_i}{Y^2}+\frac{(Q_i F_i)^2}{A Y}\right)
         \ll N^{o(1)+O(\kappa+\gamma)}
                     \frac{R D Q_i F_i^{\rm nat}}{Y^2}.
~~~
The extra weight $1/v$ gives the second power of $Y$ on the first term, and $Q_i F_i^{\rm nat}Y<A^2$ by a power makes the other term harmless. The equality of the gcd on $d$ and $rd$ uses $|n_i|<r$.

Now use Cauchy over the actual rows and both tagged divisor labels $(d_i,v_i)$; there are at most $R D^2 N^{o(1)}$ pairs, since $v_i\mid d_i$. Sum the unrestricted energy at each conditional residue first, then the restricted energy globally. Before including the dual transform's $\sqrt M\,g$ factor the cost is at most $R D^2 A/Y$ up to the small reserves. With $g\le G$ and $M\ll \ell R D^2 N^\kappa/C$ the overall comparison is bounded by
~~~math
             N^{o(1)+O(\gamma+\kappa)}\frac{N A C}{\ell Y}
                    \left(\frac{\ell R D^2}{C}\right)^{1/2}G .
~~~
At $\ell=1$ its exponent is $1.995$ before the arbitrarily small reserves and $G=N^\eta$, and the dependence on $\ell$ is decreasing. Choose those reserves within the strict margin. The condition $r\nmid T$ can be imposed by subtracting the absolute deletion of §3 (in this $r$-nonunit test the complete coefficient $T$ is fixed before grouping); the already estimated one-zero terms can likewise be removed. In the surviving fully unit high-frequency problem these large original gcds are no longer needed.

## 8. Structured dual divisibility gives long packets

On the concrete box, one may also delete the terms with $d_1/g\mid m$ or $d_2/g\mid m$ over the full natural dual frequency range, after the already justified deletion of large $g$. Unlike §7 this need not assume a large gcd of either original $n_i$. Since the divisibility concerns the dual $m$, these can be packets of roughly $N^{.25}$ frequencies, substantially larger than the arbitrary packet width in §6.

Fix $g$ and first treat $m=(d_1/g)k$. Write $D_1=d_1/g$ and $L_0=rd_2$, so $L=D_1L_0$ and $e_L(mx)=e_{L_0}(kx)$. At fixed $x\bmod L_0$, the first factor averages over the lifts of its unit argument $z\bmod rg$. It becomes
~~~math
 J_1(z)=\frac1{D_1}
       \sum_{\substack{\zeta\bmod rd_1,\ (\zeta,rd_1)=1\\
                        \zeta\equiv z\bmod rg}} B_{rd_1}(\zeta).
~~~
This is the exact CRT average, not a smoothing of the original $n_1$ coefficients. Invert the unit mask at the primes of $D_1$ not already in $rg$. For a divisor $t\mid D_1$ with $(t,rg)=1$, substitute $\zeta=t w$; then average $w$ over the class $z\bar t\bmod rg$. Orthogonality selects $(D_1/t)\mid n_1$. The resulting factor has coefficient $\mu(t)/t$ and an ordinary inverse sum of type §5 at modulus $rg$, with length $F'_1\ll F_1 t/D_1$, the actual $q$-mask at $d_1 N$, and the unit phase multiplier $\bar t$. A term with no admissible nonzero frequency is absent.

For fixed $d_1,g,t$, apply §5 on the enclosing moduli of scale $Rg$, enlarging to them only after taking the nonnegative unit mean. Here $Q_1F'_1 \ll (Rg)^2$ by a power. If one takes the supremum of $|J_1|^2$ over the residue modulo $g$ at each unit residue $z_0\bmod r$, it is bounded by the sum over those lifts. In the normalization $1/r$ this costs an extra factor $O(g)$ relative to the $1/(rg)$ normalization in §5. Applying divisor Cauchy in $t$, summing $(t^{-2})(t/D_1)$ and then the $O(D/g)$ choices of $d_1$, gives
~~~math
  \sum_{r,d_1}\frac1r\sum_{z_0\bmod r}^{*}
                   \sup_{z\bmod g}|J_1(z_0,z)|^2
         \ll N^{o(1)+O(\kappa+\gamma)}\,R g^2 Q_1 F_1 .
~~~
The supremum ranges only over unit-compatible lifts; $r>2D$ makes $r$ coprime to $g$.

Split the second factor by $v=(n_2,d_2)$. As a function on the units of $L_0$, its product with $J_1$ depends only on the shortened modulus $L'=r\operatorname{lcm}(g,d_2/v)$. With $W=L_0/L'\ge v/g$, the exact lift and normalized Fourier argument of §7 applies to $k$, giving a factor $\sqrt{K g/v}$ times the $L^2$ norm of the product, where $0<|k|\le K\ll N^\kappa\ell R D/C$. The norm, conditioned on $x\bmod r$, is bounded by the supremum for $J_1$ times the normalized conditional energy $H_{2,d_2,v}$ for the shortened second factor. Indeed the first factor is bounded by that supremum, while all second-leg residues of fixed class occur with equal multiplicity on the shortened modulus; one may then enlarge to all of them. The extra weight $1/v$ is summed by the unrestricted conditional energy estimate of §7.

Cauchy over the $O(RD^2N^{o(1)})$ allowable tuples $(r,d_1,d_2,v)$ therefore costs
~~~math
       N^{o(1)+O(\kappa+\gamma)}
          \sqrt K\,g^{3/2} R D^{3/2} A 
~~~
for fixed $g$ before the outer prefactor. Here $\sqrt{Q_1F_1 Q_2F_2^{\rm nat}}\ll A$ up to reserves, and the genuine normalized mean over each $r$ is retained. Smooth coupling factors are separated as in §6. The prefactor $NRC/(A^2\ell)$ and the sum over $g\le G$ give
~~~math
     N^{o(1)+O(\kappa+\gamma)}
                  \frac{N A\sqrt{RC}}{\sqrt{\ell}}\;G^3 .
~~~
For the example the power before reserves is $1.98$, and $G$ can be a sufficiently small fixed power. The other orientation is valid by the same proof since even the larger $Q_i F_i^{\rm nat}$ is smaller than $R^2$, and both conditional energies have the required margin. For the union subtract the overlap once, using the same absolute-in-$k$ bound for that label-dependent subset. The existing absolute estimates for $T=0$ and row-prime nonunits still allow restriction to the genuine two-unit core. Its generic terms have no such dual divisibility and remain unresolved.
