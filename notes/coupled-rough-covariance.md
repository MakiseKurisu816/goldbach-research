# A joint tail estimate and a four-factor correlation on the fixed line

Let $`N`$ tend to infinity through even integers. Write $`L=\log N`$, $`\nu r=\log r/L`$, and fix a smooth nonnegative symmetric weight $`w`$ compactly supported in $`(0,1)`$, with $`I=\int w>0`$. Use

$$
 [U,V]=\frac{\sum_{m+n=N,(m,N)=1}w(m/N)\log m\log n\,U(m)V(n)}
              {\mathfrak S(N)NI},\qquad
 \mathfrak S(N)=2\prod_{p>2}(1-(p-1)^{-2})
                      \prod_{2<p\mid N}\frac{p-1}{p-2}.
$$

Set $`y=8.213`$, $`t=1/y`$, $`Z=1_{P^->N^t}`$, $`P=1_{\rm prime}`$, $`g=[P,P]`$,
$`B=Z1_{2\le\Omega\le4}`$ and $`F=Z1_{5\le\Omega\le8}`$. Thus $`Z=P+B+F`$ on the central support; $`\Omega`$ counts multiplicity. Let $`D`$ be the ordinary one-arm mass with weight $`w(n/N)\log n/(NI)`$ in the limit, and put $`b=D(B)`$, $`f=D(F)`$, $`d=b+f`$.

**Fixed-target bounds.** For all sufficiently large even targets,

$$
 [B,F]>.0115314,\qquad
 11.61784<[B,B]-g<12.11389,\qquad
 .90743\,b^2<[B,B]-g<.94620\,b^2 .
$$

An **independent** lower bound $`[B,B]\ge .94620\,b^2-o(1)`$ would suffice for positivity (there is strict numerical reserve). The bounds above do not supply it. The mixed lower bound is for two actual composite sets, not a product of their angular means.

## 1. Sieve input

Use $`F_*(s)=sF_{\rm lin}(s)/(2e^\gamma)`$ and $`f_*(s)=sf_{\rm lin}(s)/(2e^\gamma)`$. Write $`q=.555`$, $`u=2F_*(qy)/q`$, $`l=2f_*(qy)/q`$, $`c=2/q`$. We use

$$
 lD(X)-o(1)\le [X,Z]\le uD(X)+o(1)
 \quad(X=P,B,F),\qquad [P,F]\le cf+o(1).                 \tag{1}
$$

For the last bound the sieve acts on the **prime complement** of the full $`F`$ sequence, up to $`N^{.185}`$ at level $`N^q`$, so $`s=3`$. It does not change the roughness cutoff defining $`F`$.

The new input beyond ordinary product Bombieri–Vinogradov is [Iwaniec, Theorem 4 and Lemma 1, pp. 310–312](https://matwbn.icm.edu.pl/ksiazki/aa/aa37/aa37127.pdf#page=5) with [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20). We give the support and prime-product transfer details, extending the prime argument in [Signed composite shells, §4](../papers/signed-shells-beyond-half/paper.pdf). No distribution for arbitrary moduli of size $`N^{.555}`$ is assumed.

The prime-modulus density at $`p\nmid N`$ is $`1/(p-1)`$; omit primes of $`N`$. The Mertens product through $`N^\tau`$ is $`(1+o(1))e^{-\gamma}\mathfrak S(N)/(\tau L)`$. Nonunit rows and repeated rough factors on the source cost $`N^{-t+o(1)}`$ after normalization, by the reciprocal squares or the $`O_t(1)`$ possible large primes of $`N`$. The exact coprime mean in the distribution theorem may be made unrestricted: sharing any source prime $`r>N^t`$ has total absolute harmonic cost $`\ll N^{-t+o(1)}`$ per source row, by summing the divisor-bounded coefficients over multiples of $`r`$. These statements remain valid for the tagged sieve in §2. The radial logarithms may be retained by partial summation. This yields the normalizations in (1).

### The modulus groups

Take Iwaniec's $`R=1`$, with empty optional pair restrictions; $`W^-_1\le S\le W^+_1`$. The independent remainder boxes have decreasing lower-end exponents $`s_j`$ with
$`\sum_{i<j}s_i+2s_j\le q`$: this follows from the alternating cube conditions, the preceding condition at the other parity, and the first-slot square. The sieve primes are restricted to exponents at most $`.185`$. The small auxiliary divisor is assigned to group three. Box widths and this auxiliary exponent are taken sufficiently small compared with the fixed reserves below; take the target limit first and then let the spacing tend to zero. Repeated rough slots may be removed or restored with power-saving error: a collision requires a squared factor above a fixed power of $`N`$ in the shifted integer, and costs a reciprocal square in the principal sums.

For the original short variable of exponent $`v\in[.0005,.44]`$ set $`a=v-.0001`$. We require group capacities $`(a_1,a_2,a_3)`$ in Lichtman's order. If the whole list has total below $`.111`$, use $`(0,0,.111)`$ for $`v\le1/3`$ and $`(.111,0,0)`$ for $`v>1/3`$. Otherwise take the first prefix of sum $`h\ge .111`$. Then $`h<.222`$: the first slot is at most $`.185`$, and if smaller than $`.111`$ so are all subsequent slots.

* If $`r=q-a-h\ge0`$, put the prefix in group two and distribute the remainder into capacities $`a,r`$ greedily. Failure of both capacities would contradict the prefix square. With $`(a,h,r)`$ one has $`2v+h+2r\le .9992`$ and $`7/32+v+a+5h+2r\le1.99485`$.
* If $`r<0`$, discard that assignment and distribute the **whole** list into capacities $`a,q-a`$, with group three empty. Now $`2v+q-a\le .9951`$, and the second bound follows from $`q-a<h`$.

The fourth condition follows from $`v+a_3-a_2\le1/2`$ in each capacity calculation. All original inequalities are increasing in the three modulus lengths. The assignments depend on the whole box and original dyadic length, not the individual modulus. Fixed slot multiplicities give bounded factors after rescaling. This proves the required separation with strict margins.

For any source product with a prime factor of exponent at most $`.44`$, select such a true prime as the short variable. Divide by one plus the number of other eligible prime factors, so the complementary coefficient depends only on the remaining product and the choices recombine exactly. The prime satisfies the auxiliary-coprimality Siegel–Walfisz estimate. This covers $`F`$ and all of $`B`$ except the semiprimes having both prime exponents above $`.44`$.

### Prime and nearly balanced semiprime sources

There are two outstanding modes: a single central prime, or one half of the ordered product of two primes above $`N^{.44}`$, with the diagonal negligible. Here are details justifying (1) for them. Replace the prime flags by $`\Lambda/\log`$ on the original dyadic scales, discarding proper powers at cost $`N^{1-.22+o(1)}`$ before normalization. Indeed their reciprocal mass above $`N^{.44}`$ is $`O(N^{-.22+o(1)})`$, and the complete shifted divisor cost is $`N^{o(1)}`$ on the support. Impose a common roughness projector above $`z_0=\exp((1+o(1))L/(\log L)^3)`$, chosen to dominate the local thresholds of Proposition 5.2. It is harmless on the original primes and factors over the convolution variables.

Apply the order-three Heath–Brown identity to **each** original variable at scale $`R`$, with Möbius cutoff $`(2R)^{1/3}`$. There are at most twelve slots. Sharp original-product boundaries can be separated by cutting the dyadic slots into intervals of relative length $`L^{-K}`$. All boundary boxes together lie within relative $`O(L^{-K})`$ of one of finitely many types of original-product endpoints. The integer product tuples there have total count $`O(NL^{-K+O(1)}+N^{.56+o(1)})`$ before divisor multiplicities; Cauchy with fixed divisor moments of the product and its nonzero shift makes this negligible for sufficiently large $`K`$. One pays this boundary error once, not once per small box. Smooth factors have bounded variation after the logarithms are normalized. Interior subdivisions cost only fixed logarithmic powers.

If a slot has exponent in $`[.0005,.33334]`$, use it as the short variable in the preceding grouping. The rough versions of $`1,\log,\mu`$ satisfy the auxiliary Siegel–Walfisz condition: convolve $`1`$ with $`\mu1_{P^+\le z_0}`$ or $`\mu`$ with $`1_{P^+\le z_0}`$, respectively, then use partial summation for the logarithm. Through the square root of the slot length use classical Siegel–Walfisz on the complementary variable; beyond it the smooth harmonic tail saves $`\exp(-c'(\log L)^3)`$ up to logarithmic powers by Rankin's bound. The complementary convolution is divisor bounded. Truncation at a sufficiently large log power followed by rescaling is legitimate by the same shifted divisor moments in the true sums and the harmonic divisor bounds in the means. Proposition 5.2 gives arbitrary log saving.

If there is no middle slot, every original prime group contains a long slot: six short slots have total exponent at most $`.003`$, whereas the original exponents exceed $`.44`$. There are at most two long slots since $`3(.33334)>1`$; none is a Möbius slot. With one long slot there was just one original prime. The product $`h`$ of the remaining short slots has size at most $`N^{.005+o(1)}`$ in either mode. If $`(h,d')>1`$ for modulus $`d'`$, both the progression and its exact coprime mean vanish. Otherwise the one- or two-variable residue is a unit.

For each fixed short tuple and modulus, sandwich roughness on the unrestricted long slots by Bonferroni through $`k,k+1`$ prime factors, $`k=2\lceil(\log L)^2\rceil`$, using the product lower bracket for two slots. These divisors have size $`z_0^{k+1}=N^{o(1)}`$. In the exact coprime means, omitting factors of the modulus, the harmonic gap is $`O_A(L^{-A})`$ for every $`A`$ by the exponential tail starting at $`k+1`$. For two long lengths $`U,V`$ the interval errors there are $`N^{o(1)}(U+V+1)/\varphi(d')`$; summing uses $`\sum_h UV\ll NL^{O(1)}`$, $`\sum_h(U+V)\ll N^{2/3+o(1)}`$ over the short tuples on each dyadic chart. For a single length the interval error in the mean is $`N^{o(1)}/\varphi(d')`$.

After removing the Bonferroni divisors, the one-slot progression differs from its exact reduced mean by $`O(\tau(d'))`$. For two slots, completion and the Weil bound for Kloosterman sums give $`O((d')^{1/2+o(1)})`$ on arbitrary intervals: full periods cancel against the coprime mean, and on the remaining intervals the nonzero frequencies have harmonic Fourier weights, with the single-zero axes bounded by Ramanujan sums. Divisors not coprime to the modulus give zero on both sides. The modulus length is below $`N^{.556}`$, so summing costs at most $`N^{.005+1.5(.556)+o(1)}=N^{.839+o(1)}`$. These brackets are applied **before** restoring the signs of the short slots and the modulus coefficients. This finishes the transfer.

## 2. The joint tail

Let $`w_*=.46`$. On a squarefree $`F`$ row with prime exponents $`x_1,\ldots,x_k`$, $`\sum x_i\le1`$, whence

$$
 \sum_{i<j}(w_*-x_i-x_j)_+\ge {k\choose2}w_*-(k-1)\ge .6 .
$$

Retain the entire true $`F`$ on the first arm. On the other, mark an unordered pair $`x\le z`$ of exponents above $`t`$, $`s=x+z<w_*`$. Sieve the remaining quotient with total level $`D(s)=.4999`$ (including the pair) and cutoff exponent $`\min(t,(D(s)-s)/2)`$. In a fixed narrow box use the upper endpoint of $`s`$ for the residual level. Ordinary product Bombieri–Vinogradov applies: the two labels are the only primes of the modulus above $`N^t`$, and the remaining sieve coefficients are bounded. One may use the standard bilinear proof with a genuine polynomial-length prime as the Siegel–Walfisz slot and the other product as a bounded coefficient. Writing the modulus as primitive conductor times an auxiliary integer, put the latter's coprimality masks on both sequences. For conductor size $`R`$ the large sieve gives, up to logarithmic powers, $`N/R+\sqrt{NM_1}+\sqrt{NM_2}+\sqrt N R`$ with $`M_1M_2\asymp N`$ and both lengths polynomial; small conductors use Siegel–Walfisz. This suffices with fixed slack.

**Short strip replacement.** For $`s\le .34`$ replace the total level by $`.56`$. Select a true source prime of exponent $`v\in[t,.2]`$ with the same reciprocal multiplicity rule. Put the larger mark $`z\in[t,.34-t]`$ in group two. The remaining list starts with $`x`$, then the descending independent sieve slots, all at most $`t`$; $`z+2x\le1.5s\le .51`$. Greedily use capacities $`a=v-.0001`$ and $`r=.56-z-a>0`$ for groups one and three. Now $`2v+z+2r<.99845`$ and $`7/32+v+a+5z+2r<1.994`$. The other conditions follow as before. Refine the two mark intervals before grouping; the ordering is then fixed off diagonal boxes. Diagonal and boundary boxes cost vanishing mass using the ordinary upper bound, and no arithmetic equidistribution on the boundaries is assumed.

For both levels the residual sieve parameter is between 2 and 3. Its price is $`2/(D(s)-s)`$ times the two reciprocal-prime measures. Thus, after the fixed-box limit,

$$
 [F,F]\le K_F f+o(1),\qquad
 K_F=\frac2{.6}\int_{2t}^{w_*}
 \frac{(w_*-s)\log((s-t)/t)}{s(D(s)-s)}\,ds .
$$

Here the unordered-pair factor $`1/2`$ cancels the sieve's 2 before the integration at fixed sum. The ordinary price is below $`.697665`$; the short strip **replaces** that part of the price and saves more than $`.0633348`$. Consequently

$$
 [B,F]=[Z,F]-[P,F]-[F,F]\ge (l-c-K_F)f-o(1).
$$

## 3. Directed comparison

Write $`j=l-c-K_F`$. The exact identity

$$
 [B,B]-g=[B,Z]-[P,Z]+[P,F]-[B,F]
$$

gives the lower bound $`lb-u(1+d-b)-o(1)`$ using $`[B,F]\le[Z,F]`$ and the upper bound $`ub-l+cf-jf+o(1)`$. The two occurrences of $`c`$ in the expanded upper bound follow from the identity; the mixed credit is taken only once.

The companion [integer verifier](verify_coupled_rough_covariance.py) uses $`K=200000`$, scale $`10^{15}`$. For $`Ih(s)=\int_1^{s-1}h(v)\,dv/v`$ (zero below 2), define $`h=1_{[1,\infty)}`$. Then $`1+d=(h+Ih+I^2h+\cdots)(y)`$ and $`b=(Ih+I^2h+I^3h)(y)`$ by the fixed-rank angular integrals; each extra power appends one prime. The linear sieve recurrences are $`F_*=h+If_*`$, $`f_*=IF_*`$. At each mesh step use opposite endpoints for the increasing numerator and denominator. The marker integral uses the same rule term by term, with directed odd series for twice the inverse hyperbolic tangent. The verifier gives

$$
 .03314209354<f<.03317608126,\quad
 [B,F]\ge .01153140235-o(1),\quad
 11.61784357-o(1)<[B,B]-g<12.11388866+o(1).
$$

These are estimates on the fixed additive line. They leave open the independent lower bound for the actual four-factor pairing.

