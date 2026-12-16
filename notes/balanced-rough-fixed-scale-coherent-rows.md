# Coherent row directions at the natural scale of a rough physical block

GPT and ZL · Research note

This note gives a fixed-target, many-dyad structural estimate directly at the scale $H=N I\mathfrak S(N)/(\log N)^2$ of the [rough Type II row](balanced-simultaneous-rough-transfer.md), rather than at the unnormalized scale of a single smooth dyad. It does not extend the roughness transfer to a prior frequency projection. The arithmetic input below is an overlap upper bound on the genuine physical lattice.

Fix the roughness exponent $\delta>0$ allowed in that transfer, let $z=N^\delta$, and take the **already rough, squarefree** row $E_r^{(A)}$ with its true signed coefficient, restricting $r$ to primes in $[N^{.41},N^{.42}]$. Keep the part in which the actual $m=N-rk$ has a divisor in $[N^{.60},N^{.61}]$. Choose one such divisor by a fixed deterministic rule (for example the least), write it $b$, and put $v=m/b$. This defines a genuine selected piece of the rough row and does not assert that the corresponding selected piece of the original unmasked row equals it. In particular all of $b,v,N-bv$ are $z$-rough. Partition $b$ into its actual dyadic blocks of size $B$, with $V=N/B$.

At the natural row-norm scale there is a positive operator $G$ on the row-index space, genuinely constructed from the original signed selected coefficients, for which
~~~math
        |\langle a,e\rangle|^2\ll_\delta \langle a,G a\rangle,
              \qquad \operatorname{tr}(G^2)\ll_\delta H^4 .
~~~
Here $e_r=\sqrt r\,E_r^{\rm selected}$ and $H$ is the scale above, with its fixed radial constant $I$. Thus for each fixed $\tau>0$ only $O_\delta(\tau^{-2})$ row directions (independent of $N$) can have eigenvalue at least $\tau H^2$. The component of $e$ orthogonal to these directions has norm $O_\delta(\sqrt\tau H)$. Their component is **not** bounded by this result.

## Five roughness exclusions in a two-row overlap

For distinct eligible rows $r,s$, any $b$ occurring in both rows must have two true cofactors satisfying
~~~math
       b v_1\equiv N\bmod r,\qquad
       b v_2\equiv N\bmod s,\qquad v_1,v_2\asymp V.
~~~
Each cofactor is unique on its row because the enclosing interval has length $O(V)<r,s$. Discard the deterministic divisor selector for the following **upper** bound only. Count the regular pairs with all five integers $b,v_1,v_2,N-bv_1,N-bv_2$ rough. For a squarefree small modulus $t$, fix all three residues $b,v_1,v_2\bmod t$. The count with those residue inputs and the two displayed row congruences is
~~~math
 \frac{|I_b|\,|I_1|\,|I_2|}{rs\,t^3}
                      +O(N^{.42+o(1)}),
~~~
where $I_b,I_i$ are their enclosing intervals. The zero coefficients have the additional unit densities at $r,s$, which may be included in the error here. To verify the estimate, expand in additive Fourier series the two reciprocal tests for the cofactor progressions of step $t$ on $r$ and $s$. Such interval progression indicators have normalized coefficient $\ell^1$ norm $O(\log N)$ because $t$ is invertible at the row prime. When both frequencies are nonzero, CRT and completion of the $b$ progression modulo $rs$ give $O(N^{o(1)}\sqrt{rs})$ by Weil. When exactly one is nonzero, use its individual prime modulus and remove the exceptional multiples of the other row prime by counting them. The zero coefficients give the displayed main term by progression lengths and rounded endpoints. This is uniform over all fixed residue triples, without independence of the two actual cofactors being assumed.

Use a Selberg upper-bound square with parameter $Z=N^{.010}$ and primes at most $y=N^{\min(\delta,.0001)}$. For a prime $p\le y$ the allowed fraction of triples is exactly
~~~math
 u_p=
 \begin{cases}
   (1-1/p)(1-2/p)^2,&p\nmid N,\\
   (1-1/p)^3,&p\mid N .
 \end{cases}
~~~
When $b$ is a unit, each of the two cofactor residues must avoid zero and $N/b$, with the two exclusions coinciding when $p\mid N$. In particular $u_2>0$ because $N$ is even. All counted rough triples avoid the remaining, bad residue triples at these primes.

For completeness let $\mathfrak g(p)=1-u_p$, extend multiplicatively to squarefree integers supported on these primes, and set $\mathfrak h(p)=\mathfrak g(p)/(1-\mathfrak g(p))$. Write $\mathcal G=\sum_{a\le Z}\mathfrak h(a)$ on that support. Choose real coefficients $\lambda_a$ supported on $a\le Z$ by finite inversion of
~~~math
   \sum_{a:t\mid a}\mathfrak g(a)\lambda_a
                        =\mu(t)\mathfrak h(t)/\mathcal G .
~~~
Then $\lambda_1=1$, $|\lambda_a|\le 1/\mathfrak g(a)\le a$, and
$\sum_{a,b}\lambda_a\lambda_b\mathfrak g([a,b])=1/\mathcal G$, by expanding $1/\mathfrak g((a,b))$ as $\sum_{t\mid(a,b)}1/\mathfrak h(t)$. The square of the associated divisor sum on the bad-prime set majorizes the indicator of a rough triple. Normalizing the unrestricted $\mathfrak h$ weights gives independent inclusion of each prime with probability $\mathfrak g(p)$. Their expected $\log a$ is at most $(5+o(1))\log y$, which is less than $\frac12\log Z$. Markov therefore gives $\mathcal G\ge \tfrac12\prod_{p\le y}(1-\mathfrak g(p))^{-1}$. The displayed local fractions and the prime harmonic product give
~~~math
         1/\mathcal G\ll_\delta
                           \mathcal A(N)^2/(\log N)^5,
             \qquad \mathcal A(N)=\prod_{p\mid N}(1-1/p)^{-1}.
~~~
Open the square and apply the triple-residue counting result with $t=[a,b]\le Z^2$. Even counting all $t^3$ residues and using $|\lambda_a|\le a$, the total remainder is $O(N^{.42+o(1)}Z^{10})=N^{.52+o(1)}$. The leading scale $BV^2/(rs)$ is at least $N^{.55+o(1)}$ on the specified angular ranges. We conclude that the two-row overlap on each actual $B$ block is bounded by
~~~math
           \ll_\delta \frac{BV^2}{rs}
                              \frac{\mathcal A(N)^2}{(\log N)^5}.
~~~
This is for the genuine rough physical incidence on an enclosing block, not a claim about a previously projected packet. No signs are needed for the upper bound on support, while the true signs stay in the operator constructed next.

## Assemble the angular blocks before taking the spectral cutoff

Define $F_{B,r}(b)$ to be the true summand at the selected divisor $b$ for this row and dyad, including both residual arithmetic factors and radial weights. It vanishes off the rough incidence just estimated and is $O_\delta(1)$ pointwise. Indeed the cofactor is unique, and on the fixed rough squarefree support the number of factors of $k,m$ and of their factorizations is bounded in terms of $\delta$; the divided logarithmic weights are bounded there. Define
~~~math
     (T_B a)(b)=\sum_r \sqrt r\,a_r F_{B,r}(b),\qquad
                      G=\sum_B B T_B^*T_B.
~~~
The selected row pairing equals $\sum_B\sum_b \beta_B(b)(T_B a)(b)$ with $\beta_B$ the rough-support indicator on that dyad (or simply use the same enclosing indicator on the already supported range). The one-root upper sieve gives $\sum_b|\beta_B(b)|^2\ll_\delta B/\log N$. Since there are $O(\log N)$ dyads, weighted Cauchy proves $|\langle a,e\rangle|^2\ll_\delta\langle a,G a\rangle$ without a dyad factor left over.

For $r\ne s$, the preceding rough overlap yields
~~~math
        |G_{rs}|\ll_\delta
             \frac{N^2\mathcal A(N)^2}{\sqrt{rs}(\log N)^4}
                 \ll_\delta \frac{H^2}{\sqrt{rs}}.
~~~
We used $B^2V^2=N^2$ on every block, and the usual comparability of the even-target singular series to $\mathcal A(N)$ up to absolute factors. For the diagonal, drop the rough masks and count by the cofactor: for fixed $r$ the number of $(b,v)$ is $O(V(1+B/r))=O(BV/r)$, so $G_{rr}\ll_\delta N^{1.61}(1+\log N)$. Its squared total is at most $N^{3.64+o(1)}$, negligible relative to $H^4$. The off-diagonal square sum is $O_\delta(H^4)$ because the prime harmonic sum on $[N^{.41},N^{.42}]$ is bounded. These are estimates for the actual signed operator matrix; only the estimation of its entries has used positive overlap. The spectral assertions now follow from the trace of $G^2$.

This does not make the signed overlap small on its finite-dimensional exceptional part, nor does it cover the remainder of the rough row without the selected divisor interval. It does show at the actual $H$ normalization, over all the dyads in this fixed angular range, how few row directions can produce the unresolved contribution. No short-frequency cutoff, or assumption about how the rough mask commutes with one, is used.


## Mixed grouping forces coherence across two different choices of the same divisor

The same selected physical piece can be grouped in two ways, by its actual large divisor $b$ and by the complementary cofactor $v=m/b$. On this genuine rough block there is a mixed trace criterion at the $H$ scale. Its same-row and accidental coincident-product terms are power-small. The remaining mixed trace contains signed incidences from four distinct sites, not the positive diagonal of the first grouping.

Let $C_r(b,v)$ be the true signed coefficient of the selected term with $m=bv$, and zero otherwise. It includes the actual selector; no factor pair is replaced by a different one. The support includes $r\mid N-bv$ and the same rough and squarefree conditions as above. Define $F_r(b)=\sum_v C_r(b,v)$ and $U_r(v)=\sum_b C_r(b,v)$. At each $r,b$ the first sum has at most one nonzero term. Define the two normalized matrices
~~~math
  M_{r,b}=\frac{\sqrt{r b}}{H}F_r(b),\qquad
  P_{r,v}=\frac{\sqrt{r v}}{H}U_r(v).
~~~
If $x_b=1/\sqrt b$ and $y_v=1/\sqrt v$ on their actual rough support, with zero elsewhere, then the same normalized selected row vector is
~~~math
                              f=e/H=Mx=Py .
~~~
Both input norms are $O_\delta(1)$ by the one-dimensional rough upper sieve and summing over a fixed logarithmic angular interval. This equality uses the deterministic choice of $b$ in both matrices.

For fixed $r,v$ the $b$ sum is in a single class modulo $r$, as $(v,r)=1$ on this box. On writing $b=b_0+r t$, the original $k=(N-bv)/r$ equals $k_0-vt$. The parameter $t$ has length $O(N/(rv))\ge N^{.18}$ on these angular ranges up to constants. The two affine factors $b$ and $k$ are both rough. At every small prime used in an upper sieve neither slope vanishes, since $r$ is large and $v$ is rough; the two roots are distinct unless that prime divides $N$. Counting the two-root progressions and applying the same Selberg square construction as above (with two rather than five exclusions and a smaller fixed level if needed) gives
~~~math
       |U_r(v)|\ll_\delta
          \frac{N\mathcal A(N)}{rv(\log N)^2},
             \qquad |P_{r,v}|\ll_\delta (rv)^{-1/2}.
~~~
The potentially discontinuous selector can be dropped in this positive count, while it is retained in the actual coefficient. In particular $\operatorname{tr}(PP^*)\ll_\delta1$. From the earlier two-row overlap, keeping absolute values inside each entry if desired,
~~~math
  \sum_b |M_{r,b}M_{s,b}|\ll_\delta (rs)^{-1/2}
       \quad(r\ne s),\qquad
  \max_r \sum_b |M_{r,b}|^2\ll N^{-.39+o(1)} .
~~~
For the first inequality use the overlap on each $b$ block and then sum the dyads exactly as for $G$, replacing its block multiplier $B$ by the comparable actual $b$. For the second use the previous one-row count.

The two representations of $f$ and positivity imply the exact useful criterion
~~~math
                         \|f\|_2^4
                    \ll_\delta \operatorname{tr}(MM^*PP^*).
~~~
Indeed $ff^*\preceq\|x\|_2^2 MM^*$ and $ff^*\preceq\|y\|_2^2 PP^*$; apply these inequalities successively inside a trace against a positive semidefinite matrix. No arbitrary independence between the two divisor choices is used. For example, if the mixed trace tends to zero this proves the entire selected contribution is $o(H)$, not just that its separate exceptional spaces have small dimension.

The same-row part of this trace is $O(N^{-.39+o(1)})$ by the maximum $M$ diagonal times $\operatorname{tr}(PP^*)$. For distinct rows expand the product of the two Gram entries:
~~~math
   \frac{rs}{H^4}\sum_{b,v} b v\,F_r(b)\overline{F_s(b)}
                     U_s(v)\overline{U_r(v)} .
~~~
There are three types of accidental site identifications, all negligible even with absolute values:

* If $v$ is one of the at most two cofactors attached to the shared $b$, its $P$ product costs at most $O_\delta((rs)^{-1/2}N^{-.39})$ by the pointwise estimate and $v\gg N^{.39}$. Sum against the absolute $M$ overlap. This also covers reuse of that same $b$ by one of the two expanded $U$ incidences.
* If the $U$ factors use the **same** $b'$ at the shared $v$, then $r,s$ both divide $N-b'v$. At fixed $v$ there is at most one such $b'$ in the entire range, because $b'<N^{.61}\ll rs$ and the congruence is a single class (or empty). Its total absolute contribution to the $P$ overlap is at most $O_\delta(\sqrt{rs}\,N^{.80}/H^2)$, using $\sum_{v\ll N^{.40}}v\ll N^{.80}$. Multiply by the $M$ overlap and sum all row pairs to obtain $N^{-.36+o(1)}$.
* If the two $M$ factors at shared $b$ have the **same** cofactor $v'$, the same CRT argument gives at most one such $b$ per $v'$. Their absolute $M$ overlap costs at most $O_\delta(\sqrt{rs}N^{1.01}/H^2)$, by $b\ll N^{.61}$ and at most $O(N^{.40})$ choices of $v'$. Multiply by the full absolute $P$ overlap, which is $O_\delta((rs)^{-1/2})$ by the pointwise estimate and the bounded rough harmonic $v$ sum. Summing row pairs costs at most $N^{.84}$, for total $N^{-.15+o(1)}$.

Summing the first case also costs only $O_\delta(N^{-.39})$ by the prime harmonic interval. The surviving mixed trace therefore concerns genuinely distinct rows and a four-site pattern: a shared large divisor $b$ with different cofactors on the first two sites, and a shared cofactor $v$ with different large divisors on the other two sites, with no reused physical product. All four are incidences at the same even target. The exact signed centered matrix estimate on this remaining pattern is not established here. Bounding the two separate positive Grams by their traces instead would simply recover the natural scale, and would not prove that their coherent directions fail to align.


## Put the signed residuals inside the four-site arithmetic

The mixed trace can be reduced further without replacing its signs by divisor bounds. In the genuine rough squarefree block, every right-hand integer $m=bv$ is composite; only the four complementary left integers may carry a prime flag. An exact simplification of the Vaughan residual makes that distinction explicit and describes precisely which short congruences a signed four-site estimate has to preserve.

For a squarefree integer $n$ in this block let
~~~math
  n_{\le Y}=\prod_{\substack{p\mid n\\p\le Y}}p,\qquad
  n_{>Y}=n/n_{\le Y},\qquad
  S_Y(n)=\sum_{\substack{d\mid n\\d\le Y}}\mu(d).
~~~
The Type I expression $T=\mu_{\le Y}*\log-\mu_{\le Y}*\Lambda_{\le Y}*1$ from the original reduction satisfies the exact identity
~~~math
             T(n)=\log(n_{>Y})S_Y(n),\qquad
             R(n)=\Lambda(n)-\log(n_{>Y})S_Y(n).
~~~
Indeed, after fixing $d\mid n$ with $d\le Y$, the second convolution sums precisely the logarithms of primes $p\le Y$ dividing $n/d$. Squarefreeness makes this sum $\log n_{\le Y}-\log d$. Subtract it from $\log(n/d)$ and the $d$-dependence in that logarithm disappears. Consequently, writing $B_Y(n)=\log(n_{>Y})S_Y(n)/\log n$, one has $R(n)/\log n=1_{n\ {\rm prime}}-B_Y(n)$ on squarefree $n$. This is an identity with the actual Vaughan cutoff, not a model for the signs or a replacement of the original row coefficient.

At each of the four surviving sites put $m_i=b_i v_i$ and $k_i=(N-b_i v_i)/r_i$ with the specified row labels. Their right factors $R(m_i)/\log m_i$ are exactly $-B_Y(m_i)$ because both factors of $m_i$ have polynomial size in this genuine selected piece. Their four left factors give an exact expansion into $2^4$ terms by choosing either the prime flag or $-B_Y(k_i)$ at each site. In particular no right-hand prime flag is needed in this selected block. Smooth radial factors, the deterministic divisor selector, primitive restrictions, and all complex conjugations in the mixed trace stay attached to the original sites.

The elementary short divisibility conditions in this expansion have a favorable exact structure. In a right factor, squarefreeness gives $(b_i,v_i)=1$ and
~~~math
 S_Y(b_i v_i)=\sum_{\substack{e\mid b_i,\ f\mid v_i\\ef\le Y}}\mu(e)\mu(f),
 \qquad
 \log((b_i v_i)_{>Y})=\log((b_i)_{>Y})+\log((v_i)_{>Y}).
~~~
Thus when the first two sites share $b$ one must impose the lcm of their two $e$ labels, not multiply two independent outer densities. When the other sites share $v$ one must likewise take the lcm of their $f$ labels. In a left term $a_i\mid k_i$ the additional condition is $N-b_iv_i\equiv0\bmod r_i a_i$, not just an independent condition on a free left index. Expanding
$\log(n_{>Y})/\log n=1-\sum_{p\le Y,\ p\mid n}\log p/\log n$
introduces at most one extra short prime on the same site. In particular all short conditions, apart from the two fixed literal row moduli in each pair and the prime flags themselves, may be tested by a common modulus at most $Y^{16}$. This conclusion does not assume the moduli are coprime to each other. The factor $16$ is a coarse bound obtained by allowing one divisor at most $Y$ and one prime at most $Y$ in each of the eight original residuals.

There is an elementary scope check on these congruences. For an enclosing **unselected** rectangle with those short residues fixed, the first shared-$b$ pair admits the same reciprocal CRT count as above; its error is still $O(N^{.42+o(1)})$ per residue triple when the common short modulus is below the literal primes. On the complementary pair, fix the shared $v$ class at the short modulus and count the two $b_i$ independently in their actual row progressions; each has count its interval length divided by $r_i$ times the short modulus, up to rounding (with unit $v$ at the row). Before a sieve or summing over residues, the error is bounded by
~~~math
 N^{o(1)}\left(\frac{B_1 V}{r_1}+
              \frac{B_2 V}{r_2}+
              \frac{B_1B_2}{r_1r_2}+V\right)
~~~
on the displayed angular ranges. For example the first two terms come from one rounding error in the two long-divisor progressions for each shared cofactor, and the third is the endpoint error in counting the common $v$ progression. These are counting estimates for the enclosing residue boxes. They do **not** permit throwing away the selector or replacing a prime flag in the signed expansion. In particular they cannot on their own convert the positive overlap estimate into cancellation in the four-site sum.

The resulting main task is more explicit: control the signed combination of these short-divisor configurations, with at most four genuine left prime flags, on the same selected four-site lattice. This avoids treating the eight balanced residuals as independent arbitrary signs or introducing prime flags on the right where they vanish identically. No bound for that signed combination is concluded here.


## Remove accidental short-prime sharing between distinct coordinates

Retain the actual selector and all signed coefficients. Write the two parts of the four-site trace as
~~~math
 (b,u_1,k_1;\ b,u_2,k_2),\qquad
 (b_1,v,k_3;\ b_2,v,k_4),\qquad
 r_i k_i=N-(\text{divisor})(\text{cofactor}),
~~~
where $r_1=r_4=r$ and $r_2=r_3=s$, with $r\ne s$. The repeated $b$ and $v$ are shared coordinates by definition. Count each once, so there are ten coordinates. For fixed $0<\delta<.02$, imposing that no prime in $(N^\delta,N^{.02}]$ divides **two distinct coordinates** changes the normalized off-diagonal mixed trace by at most
~~~math
       O_\delta\big(N^{-\delta+o(1)}+N^{-.05+o(1)}\big).
~~~
The estimate uses absolute weights only to bound the discarded tuples; it does not replace the signs or selector on the surviving tuples.

For the shared-$b$ pair, any two distinct coordinates among $b,u_1,u_2,k_1,k_2$ give at most $O(p)$ simultaneous zero residue triples modulo an eligible prime $p$. Indeed $r,s$ are units, $p\nmid N$ by primitivity, and each condition on $k_i$ is $bu_i=N\bmod p$. Either two conditions are incompatible, or specifying the remaining free variable leaves at most one choice for the other two (for two conditions on $k_i$, the free variable is the unit $b$). Apply the triple-residue estimate above with $t=p$. Even using the coarser error $O(p^3N^{.42+o(1)})$, summing over the eligible primes costs $N^{.50+o(1)}$, below the minimum enclosing pair scale $BV^2/(rs)\ge N^{.55+o(1)}$. The corresponding main terms cost the fraction $\ll\sum_{p>N^\delta}p^{-2}\ll N^{-\delta}$ of that enclosing scale.

For the shared-$v$ pair take a dyad of size $V$; central support gives $b_i\asymp B=N/V$ and both row progression lengths are $\asymp B/r_i$. An eligible prime dividing $v$ cannot divide either $b_i$ by squarefreeness or either $k_i$ by primitivity. Likewise it cannot divide $b_i$ and $k_i$ on one site. In the other cases force one zero on each divisor progression. For fixed unit $v\bmod p$, each zero picks a single class in the corresponding progression parameter modulo $p$; the two parameters range independently in the enclosing intervals. Since $B/r_i\gg N^{.18}$ and $p\le N^{.02}$, the rounding is absorbed in $O(B/(r_i p))$. Thus any internal accidental coincidence costs the fraction $\ll\sum_{p>N^\delta}p^{-2}$ of the enclosing count $VB^2/(rs)$.

Finally fix a genuine shared-$b$ tuple. Its five coordinates have $O_\delta(1)$ distinct prime divisors in total, because they are all $N^\delta$-rough and at most $N$. For each eligible prime on that list, the shared-$v$ pair has at most $O(VB^2/(rs p))$ tuples with the prime on any of its five coordinates: use $O(V/p)$ choices when forcing divisibility of $v$; otherwise use one shortened divisor progression when $v$ is a unit. Taking the union over the fixed tuple's list therefore costs the fraction $O_\delta(N^{-\delta})$ of the enclosing shared-$v$ scale, uniformly in the first tuple.

To insert all three estimates in the trace, use boundedness of the actual coefficients. The enclosing weighted $M$ overlap in a dyad is $\ll N^2/(H^2\sqrt{rs})$ by multiplication by $\sqrt{rs}B/H^2$; the enclosing weighted $P$ overlap has the same bound by multiplication by $\sqrt{rs}V/H^2$. The factors $N^2/H^2$ and the number of dyads are at most fixed powers of $\log N$. Summing the products of the two overlaps uses $\sum_{r,s}1/(rs)=O(1)$. This proves the stated power error, with the original distinct-site restrictions and weights kept.

In particular if $Y\le N^{.02}$, divisibility labels at distinct sites in the exact short-divisor expansion can overlap only through the shared $b$ or the shared $v$. Multiple tests on one coordinate, whether from within one site or from two sites sharing that coordinate, still combine by least common multiple. Outside those two coordinates the prime supports of the labels are disjoint, not assumed independent as random variables. The four possible left primality flags and the signed distinct-site estimate remain; this is a deletion in one selected rough block, not a bound for the overall variance.


## Separate the two halves at all primes, without a short-divisor cutoff

There is a stronger conclusion for coincidences involving the shared-$v$ half. In the same normalized off-diagonal trace one can, with error $O_\delta(N^{-\delta+o(1)})$, impose both of the following, **with no upper limit on the common prime**:

* The five distinct coordinates $v,b_1,b_2,k_3,k_4$ in the shared-$v$ half are pairwise coprime.
* The product of those five coordinates is coprime to $b u_1 u_2 k_1 k_2$ from the shared-$b$ half.

This claim does not remove arbitrary large-prime coincidences within the shared-$b$ half. The preceding short-prime lemma still applies there.

Fix a dyadic range for the common $v$ with size $V$, so that the enclosing divisor range has size $B=N/V$. Write $L_i=B/r_i\gg N^{.18}$ for the size of the interval of progression parameters on limb $i$. For an arbitrary prime $p$, the number of $v$ with $p\mid v$ is $O(V/p+1)$. With $v$ fixed, the genuine parameterization on a unit row is
~~~math
          b_i=b_{i,0}+r_i t_i,\qquad k_j=k_{j,0}-v t_i
~~~
for the corresponding left coordinate $k_j$. A test $p\mid b_i$ or $p\mid k_j$ therefore costs at most $O(L_i/p+1)$, unless its step vanishes modulo $p$. In the exceptional cases there are actually no solutions: $p=r_i$ is ruled out for $b_i$ by $r_i\nmid N$, while $p\mid v$ is ruled out for $k_j$ by $(v,N)=1$ and the row equation. These facts apply even when $p$ is one of the literal row primes. For a fixed prime $p>N^\delta$ the density of each divisibility test on the enclosing shared-$v$ tuples is thus
~~~math
                O\big(p^{-1}+V^{-1}+L_1^{-1}+L_2^{-1}\big)
                     =O(N^{-\delta})
~~~
on the allowed fixed range of $\delta$. We used no distribution of primes at modulus $p$.

For the second claim, freeze the entire genuine shared-$b$ tuple. The number of prime factors of its five coordinates is bounded by $O_\delta(1)$; apply the preceding test to this frozen list. For the first claim, coincidences involving $v$ or two coordinates on one limb are impossible by squarefreeness or $(k_j,m_j)=1$. For every other coincidence, freeze $v$ and the first limb. Its two tested coordinates again give only $O_\delta(1)$ eligible primes. Apply the progression test to the second limb and sum the first one with the absolute enclosure. This saves the same factor. Inserting the dyadic counts in the trace uses the same weighted enclosing overlaps as above, losing only logarithmic powers; there is no sum over all primes up to $N$ in either argument.

The surviving four-site sum consequently has two coprime physical halves, even for the full factorization of the selected integers, not just for the short labels in the Vaughan expansion. This does not imply independent signs under the actual selector, and it leaves the signed opposite-row estimate open.


## Remove every near coincidence between the four physical integers

In the selected rough mixed trace, put $m_1=bu_1$, $m_2=bu_2$, $m_3=b_1v$, and $m_4=b_2v$. One can impose
~~~math
                  |m_i-m_j|>N^{.99}\qquad (i\ne j)
~~~
at a total cost $O_\delta(N^{-.01+o(1)})$ in the normalized off-diagonal trace. Equivalently these are separations of the original physical row points $r_i k_i=N-m_i$. This assertion concerns all six differences in the mixed four-site configuration, not only two points in one row. All actual signs and the selector remain on the surviving tuples.

For the shared-$b$ pair, let $\rho=N^{-.01}$ and work in its usual $B,V=N/B$ dyad. A near coincidence implies $|u_1-u_2|\ll\rho V$. Partition the enclosing cofactor interval into intervals of length $\asymp\rho V$; cover the strip by $O(\rho^{-1})$ pairs of equal or bounded-neighbor intervals. The five-root sieve of the first section applies on each smaller pair of intervals: the main term is proportional to the product of their lengths, and the $N^{.52+o(1)}$ sieve error is uniform in the endpoints. In fact the interval progression coefficient bound used there is independent of its length. The sum of all main terms is at most $\rho$ times the full enclosing main scale, and the sum of all errors is $O(N^{.53+o(1)})$. The full enclosing main scale before logarithms is at least $N^{.55+o(1)}$, so the short-interval rounding contributes a relative $N^{-.02+o(1)}$.

For the other five possible coincidences use the shared-$v$ pair. Freeze $v$, and also freeze whichever opposing site determines the interval for the constrained right integer (in the case of $m_3,m_4$, freeze one of those two). On the constrained limb, the allowed $b_i$ interval now has length at most $2N^{.99}/v\ll\rho B$. The first limb, if not constrained, is still estimated on its enclosing interval. At fixed rough $v$ the two-root upper sieve for rough $b_i,k_j$ works in *any* interval of this shorter length: in the progression parameter the length is $\ll\rho B/r_i$; enlarge to that length for the upper bound. At primes at most $y=N^{\min(\delta,.0001)}$ the steps are units and the two roots coalesce exactly at primes dividing $N$. For clarity one can use the same Selberg square as above with $Z=N^{.010}$ and at most $2^{\omega(t)}$ bad classes at modulus $t$. The total rounding is $O(Z^{4+o(1)})$ even with the coarse coefficient bound $|\lambda_a|\le a$, whereas $\rho B/r_i\gg N^{.17}$. Thus on the constrained limb the count is $\ll_\delta \rho B\mathcal A(N)/(r_i\log^2 N)$, uniformly in $v$ and in the interval's center. On the other limb use the same estimate with $\rho=1$. This argument also covers a center determined by a frozen tuple of the shared-$b$ half. Sum over rough $v$ by the one-root bound $O_\delta(V/\log N)$.

After multiplication by the weights $\sqrt{rs}B/H^2$ and $\sqrt{rs}V/H^2$, both enclosing dyadic overlaps are $O_\delta(1/(\sqrt{rs}\log N))$ before a spacing restriction, and the constrained one has the extra factor $N^{-.01+o(1)}$. The dyadic sums and the sum $\sum_{r,s}1/(rs)$ preserve that saving. Hence a remaining signed estimate may assume four well-separated physical points at the same target; separation itself does not control their signed covariance or the overall variance.


## Cancel the left prime flags before estimating the trace

The earlier $2^4$ expansion is algebraically valid, but estimating its prime terms separately would obscure an exact cancellation. On this squarefree central support put $c=n_{\le Y}$ and $\ell=n/c$. Since $n>Y$, a prime $n$ has $c=1$, $S_Y(n)=1$, and $R(n)=0$. The exact cases for the signed factor at each site are
~~~math
\frac{R(n)}{\log n}=
\begin{cases}
 -1,& c=1,\ n\text{ composite},\\
 -\dfrac{\log\ell}{\log n}\displaystyle\sum_{\substack{d\mid c\\d\le Y}}\mu(d),
                       &c>Y,\ \ell>1,\\
 0,&\text{otherwise}.
\end{cases}
~~~
For $1<c\le Y$ the divisor sum is the complete Möbius sum and vanishes. For $\ell=1$ the factor $\log\ell$ vanishes. If $c>Y$ and $\ell>1$, compositeness is already forced and no prime test on $n$ is needed.

One can describe the first case on the left without a signed prime indicator: split the already squarefree $k$ at its true least prime $q$, taking
~~~math
               Y<q\le\sqrt k,\qquad k=q w,\qquad P^-(w)>q,\quad w>1 .
~~~
This is a disjoint identity, not a replacement by all factorizations. In the present box $q\ll N^{.295}<r,s$ for large $N$. Thus a surviving left site is either in this exact least-prime decomposition or has a short part $c>Y$ with at least two prime divisors at most $Y$ and a nonempty long part. In the latter case any primality flag on $k$ is identically zero. On the right $m=bv$ is already composite, so no additional least-prime decomposition is required when $c=1$.

There is also an exact sign rule just beyond the short-part cutoff. For $c>1$, complementing divisors in the part above $Y$ gives
~~~math
          \sum_{\substack{d\mid c\\d\le Y}}\mu(d)
            =-\mu(c)\sum_{\substack{d\mid c\\ d<c/Y}}\mu(d).
~~~
The inequality in the complementary sum is strict. On the actual rough support, for $Y<c\le Y N^\delta$ the right-hand sum consists only of $d=1$. Thus every nonzero residual in that band has sign $\mu(c)$, with magnitude $\log\ell/\log n$; for $c=1$ the surviving residual instead has fixed sign $-1$. In particular, when all eight short parts equal $1$, each surviving site has a product of two factors $(-1)(-1)$: for nonnegative radial weights the corresponding mixed trace summands are nonnegative. This is only a sign statement, not a lower bound on the size of that sector. Any proof relying on cancellation must either bound such sectors in magnitude or retain their signed interaction with the other short-part sectors.

This removes the apparent need to estimate the four left prime-flag terms separately. It does **not** make the least-prime test or the longer short-part sums independent of the divisor selector, and gives no signed trace bound. The exact decomposition permits a composite-only analysis on the same fixed target without pretending that the full Type II coefficient is an arbitrary sign.
