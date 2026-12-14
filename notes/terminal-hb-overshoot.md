# A genuine terminal overshoot deletion by opening the three prime slots

We continue [OS, terminal overshoot shapes](terminal-overshoot-shapes.md) after its §6 and [AA](adaptive-angular-cutoff.md). All assertions are on the actual oriented pairs $`m+n=N`$, $`m>N/2>n`$, with both roughness tests of those notes. This is not a restriction of a previous signed estimate. We show a further power-saving signed deletion, and verify positive-width examples of both individual signs in the **previously retained** set.

## 1. Statement and parameters

Retain $`\ell=\log N,\ \nu=\log_N,\ H=\mathfrak S(N)N/(2\ell^2)`$, $`J=[N/\ell^8,N-N/\ell^8]`$, $`B=\sqrt N/\ell^A`$, $`D=B/N^\delta`$, $`\delta=\eta^{.999}`$, $`\sigma=\eta^{.9995}`$, $`Y=N^\sigma`$, $`\theta=\eta^{.9}`$ or $`\eta^{.99}`$. The order is first $`N\to\infty`$ for fixed sufficiently small $`\eta`$, then $`\eta\downarrow0`$. As in OS the triple test $`G_i(m)`$ has value $`-2`$ on three ordered distinct primes with $`\gamma>\Gamma=25/224`$ in the refined bin i, zero otherwise. Write

~~~math
 u_j=\nu p_j,\quad u_1<u_2<u_3=.5-\gamma,\qquad
 \gamma'_j=.5-u_j,\qquad l_j\le\gamma'_j\le l_j+\theta
 \quad(j=1,2).
~~~
Each $`u_j>.22`$ and $`u_3<.389`$ for large N. Start on the $`(|M|,|L|)=(2,1)`$ branch of OS (5a) with $`w\ge k_1`$, retaining **all** its tests, including $`\neg\Xi(d)`$, the exclusion of OS (1), and the original $`\mu^2(n)1_{P^-n>Y}`$. In particular each occurrence $`D<d\le B,\ d\mid n`$ is written as

~~~math
 d=f\,r_x r_y r_\zeta,\quad
 x=\nu r_x<y=\nu r_y,\qquad \zeta=\nu r_\zeta,\quad w=x+y,
~~~
where the three r's are prime, f is the entire part through $`N^{b-a}`$, and $`x,y<\alpha=a-\nu f<1/6-30\theta`$. Here $`a,b`$ are OS's bin endpoints. Keep exactly the occurrences additionally satisfying the Boolean test

~~~math
 \boxed{\quad 8x+y\le1-100\theta \quad\text{or}\quad
                  y\ge 3x/2+100\theta .\quad}                       \tag{1}
~~~
Write $`D_i(n)`$ for the signed sum of $`\mu(d)`$ on these occurrences, counting the union only once. Then

~~~math
                  \sum_i H^{-1}\bigg|\sum_{m+n=N}G_i(m)D_i(n)\bigg|
                     \ll_{\rm ls}\eta^{.599}.                       \tag{2}
~~~
This leaves the other $`(2,1)`$ occurrences, the remaining $`(4,0)`$ occurrences and the regular case without a sign.

## 2. An elementary-slot dichotomy

Put $`\tau=\theta/10^6`$ and use auxiliary sieve divisors c of exponent at most $`\tau`$ supported on primes through Y. Set $`\vartheta=7/32`$. The surviving OS inequality $`2x+y>2l_1-10\theta`$ implies

~~~math
 u_1>.5-x-y/2-6\theta,\qquad
 u_3\le 1-2u_1<2x+y+12\theta,\qquad
 2x+y>1/3-12\theta.                                                 \tag{3}
~~~
In particular $`2x-y>48\theta`$. In either case of (1) one has

~~~math
                    x<1/9-14\theta,\qquad y-x>30\theta.              \tag{4}
~~~
Indeed in the first case subtract (3) from $`8x+y\le1-100\theta`$ and use $`y>1/3-12\theta-2x`$. In the other case use $`y<1/6-30\theta`$. Also $`y>1/9`$ and for small $`\eta`$, $`x>.08`$.

Open each of the three primes by a Heath–Brown identity as in §3. This gives at most 96 elementary factors in three blocks of respective total exponents $`u_1,u_2,u_3`$, up to arbitrarily fine mesh errors. We claim that **one** of the following occurs:

* Some elementary subproduct of exponent v lies in one of the intervals

~~~math
             A+10\tau<v<A+C/2-10\tau, \qquad
     (A,C)\in\{(0,y),(x,y),(y,x),(.5-y,y),(.5-x,x)\}.                 \tag{5}
~~~
* Exactly three elementary slots, one per block, have exponent $`\ge y+x/2-10\tau`$. All the others together have exponent at most $`x+1000\tau`$.

To see this, the intervals in (5) with $`A=x,y`$ overlap by $`2x-y>48\theta`$, as do the last two. If none applies, the elementary slots fall into tiny ($`\le10\tau`$), medium ($`[y/2-10\tau,x+10\tau]`$) or large ($`\ge y+x/2-10\tau`$). The total tiny mass is at most $`960\tau`$. Every pair of medium slots has sum at least $`y+x/2-10\tau`$: its sum exceeds $`x+10\tau`$ by (4), so it must miss the entire second-and-third interval union. Thus every block contains at most one large slot, and cannot contain four medium slots or a large and two medium slots, by

~~~math
                   2y+x-20\tau>2x+y+12\theta>u_3 .
~~~
In the second case of (1), any two medium slots would sum to at most $`2x+20\tau<y+x/2-10\tau`$, impossible. In the first case, a medium slot outside block 1 could be grouped with **all of block 1**. Its exponent plus $`u_1`$ exceeds $`.5-y+10\tau`$ by (3)–(4), and is at most $`1/3+x+10\tau<.5-x/2-10\tau`$. This hits the last interval union, a contradiction. Three medium slots and no large slot in block 1 have total, even including the tiny slots, at most $`3x+990\tau<u_1`$ by $`8x+y\le1-100\theta`$ and (3). Fewer medium slots alone also cannot fill any block in this case. In the second case a single medium slot and the tiny slots cannot fill a block either. Each block therefore has a large slot and there is at most one medium slot in total. This proves the claim. All comparisons can be made at a representative of each box; using actual slot sizes changes exponents by $`o_\eta(1)`$.

## 3. Distribution at the same target

We prove AA (4) with its divisor set replaced by the **present** set, denoted $`\mathcal D_i`$. That is,

~~~math
 H^{-1}\sum_{m+n=N}G_i(m)D_i(n)
  = 2b_{G_i}\ell V_0(Y)\sum_{d\in\mathcal D_i}\mu(d)/d
                      +O_J(b_{|G_i|}\eta^J)+o_\eta(1),             \tag{6}
~~~
for every fixed J; $`b_G=(\ell/N)\sum G`$, $`V_0(Y)=\prod_{p\le Y}(1-1/p)`$. Here $`\mathcal D_i`$ is the set on d only; all dependencies on m are through the fixed refined bin i. The right constant $`-2`$ is removed when applying positive counts. The auxiliary sieve in AA §2 can use $`\tau`$ in place of $`\theta`$ since $`\tau/\sigma\to\infty`$ as a power. It suffices to verify the separated, signed progression estimate for $`q=dc`$, $`(q,N)=1`$, with the sign of d fixed, c as in §2, and the independent one-bounded c coefficients of those brackets.

### 3.1 Opening and separating the slots

Use $`z_0=N^{1/(\log\log N)^3}`$. Replace each prime weight by
$`\Lambda(t)1_{P^-(t)>z_0}/\log t`$ in the prescribed interval. Prime powers have power-saving cost since $`t>N^{.22}`$; for instance their reciprocal sum there is $`O(N^{-.11}\ell^{O(1)})`$. On a single slot take $`M_0=\mu 1_{[1,N^{.025}]}`$ and use

~~~math
 \Lambda(t)=\sum_{j=1}^{16}(-1)^{j-1}\binom{16}j
       (M_0^{*j}*\mathbf 1^{*(j-1)}*\log)(t),\qquad t<N^{.4}.
~~~
Indeed $`(1_{\{1\}}-M_0*\mathbf1)^{*16}`$ vanishes there and $`\log=\mathbf1*\Lambda`$. Impose the roughness on all elementary slots. Keep the three separate original blocks; only the Möbius slots have the small truncation. Dyadic scales and logarithmic meshes suffice as in AA §2, with **smooth** multiplicative partitions on the free elementary slots, using relative widths $`O(\ell^{-T})`$. For instance take translates of a compactly supported smooth partition on the log axis with derivatives bounded by $`C^{j+1}(j!)^2`$, rescale by $`\ell^T`$ and choose a containing dyad for each support. Normalized free weights then have derivatives in dyadic coordinates bounded by $`((j+1)\ell)^{O_T(j)}`$ up to a fixed constant. A log on such a slot can be divided by $`\ell`$ at logarithmic cost outside. Freeze the denominators $`\log t`$ on each retained box; their relative variations are $`O(\ell^{-T})`$.

For clarity, the costs here can be summed before multiplying by the number of boxes. At fixed $`\eta`$, use disjoint ordered prime cells for d with the selection inequalities frozen. On d boundaries the reciprocal error estimate of AA §2 applies **before** opening m. On m the decisions are on the three original factors and their products. A changed decision confines one original factor of size at least $`N^{.22}/2`$ to a relative $`O(\ell^{-T})`$ band with the other two fixed, so the number of boundary tuples is $`O_\eta(N(\ell^{-T}+N^{-.22})\ell^{O(1)})`$; handle ties by the same estimate. The multiplicity at a product m, including elementary expansions and absolute values, is bounded by a fixed power of $`\ell\tau_0(m)`$, writing $`\tau_0`$ for the ordinary divisor count. Summed over q, the progression and principal multiplicity is bounded by $`\tau_0(N-m)+O(\ell^2)`$ since the split at Y recovers d and c. These bounds and fixed divisor moments pay for the walls, prime powers and denominator variations by Cauchy with arbitrary logarithmic saving on increasing T. Endpoint walls use the original $`m<N`$ region, with J inset. No progression estimate is applied with simultaneous unrestricted coefficients in different modulus variables.

### 3.2 A subproduct in (5)

Apply [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20), in the notation of QR (3) with local scale N. If $`(A,C)=(0,y)`$ take $`(q_1,q_2)=(1,r_y)`$; for $`(x,y),(y,x)`$ take $`(r_x,r_y),(r_y,r_x)`$ respectively; for $`(.5-y,y),(.5-x,x)`$ take $`(d/r_y,r_y),(d/r_x,r_x)`$ respectively. In all cases put the remaining product, including c, into $`q_3`$. The groups have respective upper exponents $`A,C,.5-A-C+\tau`$ up to $`o_\eta(1)`$; in the last two cases $`q_3=c`$. Assign one subproduct and one allocation per retained box. Disjoint ordered cells and the cutoff at Y recover the factors within each modulus group, so the three one-bounded coefficients are genuinely separated. Dyads may include the unit via $`(1/2,1]`$.

The short exponent v satisfies $`\nu q_1<v-10\tau`$ up to $`o_\eta(1)`$. The second exponent is at most $`2v+C+2(.5-A-C+\tau)<1-18\tau`$. The third is bounded above by

~~~math
          \vartheta+v+A+5C+2(.5-A-C+\tau)
            \le 1+\vartheta+3.5C+2\tau <1.81
~~~
since $`C<1/6`$. The last spectral exponent replaces $`\vartheta`$ by at most $`\vartheta`$ because $`v+.5-A-2C+\tau<.5`$. These margins allow a fixed positive theorem parameter smaller than $`\tau/100`$.

We include the one-boundedness and Siegel–Walfisz check because the short side may now be a product of several elementary slots. On either side clip the grouped coefficient to zero when $`\Omega(n)>\log\log N`$. For every fixed $`D_*>1`$,

~~~math
 \sum_{n\le X,\ P^-n>z_0}D_*^{\Omega(n)}
 \le X\prod_{z_0<p\le X}(1-D_*/p)^{-1}
 \ll_{D_*} X(\log\log N)^{3D_*},\qquad X\le 2N .
~~~
Consequently the omitted absolute mass, even with any fixed divisor and log weights, saves **every** log power by taking $`D_*`$ sufficiently large. This holds also for the full m and pays the $`\tau_0(N-m)`$ cost by Cauchy. On the retained coefficients a fixed log normalization makes the divisor weights one-bounded, since $`\tau_0(n)\le2^{\Omega(n)}`$.

For the short side a constituent has exponent at least $`9\tau/96`$, eventually. Fix the others. The rough $`\mu`$ and rough free weights on this constituent satisfy the needed Siegel–Walfisz bound with auxiliary coprimality by QR §3.3: convolve with a $`z_0`$-smooth index, apply the ordinary estimate through its square-root cut, and use the smooth reciprocal Rankin tail beyond it. Partial summation covers the smooth mesh and the logarithm. The other slots cost fixed logarithmic powers by reciprocal summation. The grouped dyad cut on this constituent is an interval; all fixed factors must be units at the progression and auxiliary moduli. The preceding every-power tail preserves the same Siegel–Walfisz condition after clipping. Thus the short sequence satisfies all the hypotheses, not just a single fixed log-accuracy estimate. Choose the progression saving after the mesh and box-count costs.

### 3.3 Three large elementary slots

In the second outcome of §2 all three large slots are free smooth weights before roughness: their exponents exceed $`.14`$, far above the Möbius cutoff. Remove the roughness of each **large** slot by the exact inclusion-exclusion over divisors composed of primes $`\le z_0`$, truncated to those divisors $`e_j\le N^\tau`$. The discarded contribution has arbitrary log saving even after divisor weights: any affected m has a smooth divisor above $`N^\tau`$, and

~~~math
 \sum_{e>N^\tau,\ P^+e\le z_0}\frac1e
 \ll (\log z_0)\exp(-\tau\log N/\log z_0)
~~~
by Rankin, enough by the same Cauchy argument. Fix the three $`e_j`$, put $`e=e_1e_2e_3`$, and divide out each from its corresponding free variable. If $`(e,q)>1`$ the progression and unit principal term both vanish. Otherwise use the residue $`N\bar e\bmod q`$.

Apply [Maynard III, Proposition 5.4](https://arxiv.org/pdf/2006.08250#page=10) with product scale $`X=N/e`$, modulus factors $`Q\asymp dc/r_y,\ R\asymp r_y`$ in dyads, and the three smooth slots at their rescaled lengths. The normalized shape functions on $`[1,2]`$ have unchanged derivatives. The other elementary slots grouped into M have a divisor-bounded coefficient after log normalization, with $`M\le N^{x+1000\tau+o_\eta(1)}`$. If $`QR=X^{1/2+\Delta}`$ then $`\Delta\le3\tau+o_\eta(1)`$, because $`q\le N^{.5+\tau}`$ and $`e\le N^{3\tau}`$. The proposition also allows negative $`\Delta`$. Its two hypotheses

~~~math
             M<R X^{-4\Delta}(\log X)^{-C_*},\qquad
             M<Q^{1/2}X^{-2\Delta}(\log X)^{-C_*}
~~~
hold with power slack for any fixed $`C_*`$. Indeed $`R=N^{y+o_\eta(1)}`$, $`y-x>30\theta`$, and $`Q\ge N^{.5-\delta-y-o_\eta(1)}`$ with $`y<1/6,\ x<1/9`$. The remaining coefficient may include the unit; if the product is identically one use the dyad $`(1/2,1]`$. For every distinct q take one admissible factorization, as the proposition allows the supremum over units on each modulus and the sum of absolute discrepancies. The sum of the bounds $`O_J((N/e)\ell^{-J})`$ over the three fixed smooth divisors costs at most three log powers, not $`N^{3\tau}`$. The saving parameter may be chosen after the smoothness and box costs. This step is why roughness on the short Type II sequence does not invalidate the Type III alternative.

Restoring the original triple sequence, the unit restriction of the principal numerator can be removed at power-saving cost as in AA §2. Apply the true positive-part sieve brackets there on $`n/d`$, with the smaller exponent budget $`\tau`$ for the auxiliary c. The rate product, squarefree and common-prime exceptions, and the passage from $`1/\varphi(d)`$ to $`1/d`$ are unchanged since every d has the original rough support. This proves (6).

## 4. Signed scalar, actual hits and limitation

Use OS §4 on the precise region (1) within OS (5a). In the scalar alone, dropping the exclusion of OS (1) costs $`O_{\rm ls}(\eta^{.8})`$ by that note. Replace $`\Xi`$ by $`\mathcal P_s^{>g}`$ as there, $`s=\eta^{.19}`$, $`g=\eta^{.20}`$, and first isolate the part $`f_0`$ of f through $`N^g`$, with exponent t. In the remaining signed density at fixed total strip exponent S solve for $`\zeta=S-t-\nu(f/f_0)-x-y`$. It is bounded below by b on the accepted region and cannot occur in the pair test. All new tests in (1) involve only x and y; the branch test $`w\ge k_1`$ is likewise independent of t. A moving face involving $`\zeta`$ uses a free x or y with nonzero coefficient, and the same holds for the upper bounds $`x,y<a-\nu f`$. Thus OS's boundedness and Lipschitz estimate $`O(\delta/g)`$ for the strip density as a function of t applies to this exact family with the Boolean union, not by taking a subset of its signed conclusion. The unsigned reciprocal density through the intervening slots of $`f/f_0`$ costs $`O(1/g)`$ by the exponential sum of reciprocal prime masses. Removing the upper prime cutoff of $`f_0`$ costs one further factor $`O(1/g)`$ in the Lipschitz estimate by translation of the rough reciprocal density. Partial summation with the signed Dickman cumulative of scale $`\sigma`$ then cancels $`\ell V_0(Y)\ll1/\sigma`$, as in OS §4 and AA §3. The final scalar bound summed with the actual $`b_{|G_i|}`$ is $`O_{\rm ls}(\delta/g^2)=O_{\rm ls}(\eta^{.599})`$. This proves (2).

To check that the deletion reaches an actual part of the old remainder, take $`N/2<m\le3N/4`$ and the following centers for the individual prime exponents. Allow width $`10^{-5}`$ on each side of each indicated center, subject to the original strip on d. The prime slot in f, when present, is its only factor.

~~~math
\begin{array}{c|c|ccc|r}
 (u_1,u_2,u_3)&\nu f&x&y&\zeta&\mu(d)\\ \hline
 (.330,.332,.338)&0\ (f=1)&.097&.150&.253&-1\\
 (.330,.332,.338)&.0005&.097&.150&.2525&+1
\end{array}
~~~
Here $`\gamma`$ is near $`.162`$, $`\gamma'_1`$ near $`.170`$, $`w=.247`$ at the center, $`2x+y=.344>2\gamma'_1`$, and $`c_1`$ is near $`.2378125`$. The only available part below $`.1`$ has total below $`.098`$, so neither pair test can hold. The original thin endpoint and all OS deletions are missed with strict margins, while (1) holds. Apply (6)'s positive counting proof separately with these extra interval cuts. The limiting m mass is bounded below by an absolute positive constant by PNT, and the d reciprocal mass is $`\asymp\delta`$ by first shrinking all but the last interval to width $`10^{-7}`$ and then integrating the last one over the strip. The rough factor is $`\asymp1/\sigma`$. Each sign therefore occurs on every sufficiently large even target, with normalized absolute weight $`\asymp_{\rm ls}\delta/\sigma`$. These are divisor occurrences, not counts of distinct whole rows. Neither sign can be booked separately as the signed saving (2).

For instance the old lists $`(u_1,u_2,u_3)=(.330,.332,.338)`$ with d of exponents $`(.120,.130,.250)`$ or $`(.122,.123,.127,.128)`$ still lie outside this deletion after moving the last entry down by $`\delta/2`$. No estimate for all the remaining overshoots, or for the prime-pair count, follows.

