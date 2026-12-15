# Moving the shared-factor Gram to an actual factor of the opposite modulus

GPT and ZL · Research note

A factorable opposite modulus gives a choice of which label to share across the Gram pairing. The genuine prime $r$ need not be the shared label. Cauchy on the original row and an independent right factor allows the existing **enlarged** Gram estimate to be used with the right factor as its common variable. This removes a whole $.60/.60$ denominator sector with no exposed smooth atom.

## 1. The nonnegative comparison

Use the [original completed phase](balanced-type-ii-completed-nonzero-modes.md) in the direction
~~~math
             e\!\left(\frac{n\Theta\bar a}{b_1b_2}\right),
             \qquad a=r d e,\qquad \Theta=N/h .
~~~
Treat the short divisor $e$ and primitive index $h$ as fixed first. Write $A$ for the size of $a$, $B=B_1B_2$ for the right size, and $D$ for the length of $d$; thus $R D e\asymp A$. Assume the right coefficient really separates into independent smooth-dyadic factor labels $b_1,b_2$, with coefficients bounded by divisor powers. This can be an expanded factor box, or an actual denominator sector with a unique marked factorization as in the example below. After the standard Fourier separation of the smooth completion weights and reciprocal logarithms, a typical row sum has the form
~~~math
 E_r=P\sum_{b_1,d}\alpha_{r,d}\beta_1(b_1)K(b_1,r d e),
 \qquad P\asymp \frac{N}{ABh},
 \qquad
 K(b_1,a)=\sum_{b_2,n}\beta_2(b_2)\nu(n)
             e\!\left(\frac{n\Theta\bar a}{b_1b_2}\right)
~~~
with the original arithmetic unit conditions. Smooth dependence on $r$ alone stays in its row coefficient. The frequency ranges are the natural retained completion ranges, with the usual arbitrarily small reserves. In particular the $\beta_2$ coefficients do not depend on $a$ or the literal prime label.

Cauchy in $(b_1,d)$, followed by $r\ll R$ and divisor-bounded multiplicity of $a$, gives
~~~math
 \sum_r r|E_r|^2
 \ll N^{o(1)}P^2 B_1 D
          \sum_{b_1,r,d}r\,|K(b_1,rde)|^2
 \ll N^{o(1)}P^2 B_1 A\sum_{b_1,a}|K(b_1,a)|^2 .
~~~
All enlargements are on the nonnegative square. In the last sum $a$ may vary over its enclosing dyad of integers; smooth majorants and unused target-unit masks are handled as in the existing Gram. Keep the true condition $(b_2,N)=1$, so the new complementary level $[b_{2,1},b_{2,2}]$ is a unit at $\Theta$. Keep also $(a,b_1b_2)=1$ for the inverse phase itself.

The last expression is the [enlarged shared-factor Gram](balanced-type-ii-shared-factor-gram-spectral.md) with common scale $B_1$, complementary scale $B_2$ and opposite modulus length $A$. One can see this directly by expanding $K$: the common complete denominator is $b_1[b_{2,1},b_{2,2}]$, and the prefactor $P^2B_1 A$ is exactly that obtained by Cauchy in the opposite modulus of length $A$, with row weight of scale $B_1$. The argument being invoked already estimates the all-integer enlarged nonnegative norm. It does not require the new shared label to be prime, nor does it introduce a fictitious average over $N$. Consequently the existing Gram sufficient walls apply with the new scale assignments. Sum over $h$ and the short left divisor $e$ with the same arbitrarily small reserve as usual; a strict power saving absorbs their cost.

## 2. A whole actual denominator sector

Take the original scales $A=B=N^{.60}$ and genuine primes $r\asymp N^{.41}$. Let the right completed denominator have exactly three true prime factors in the pairwise disjoint exponent bands $.19,.20,.21$ (with sufficiently small fixed dyadic neighborhoods). Group the first two as $b_1$ of exponent $.39$, and the third as $b_2$ of exponent $.21$. The marked factorization is unique as a grouping, with independent prime ranges. The right short log-divisor cutoff is much smaller than $N^{.19}$, so all nontrivial small-prime log branches are absent on this actual denominator sector. The surviving $\log y$ weight in the original right free variable splits into $\log(N-w)-\log b_1-\log b_2$ at radial point $w$. Thus this is not only a single analytic term from expanding the signed coefficient.

In the original orientation the first Gram wall fails because $.41+.60=1.01$. In the moved orientation its first two walls become $.39+.60=.99$ and $.60+2(.60)=1.80$. The [soft fourth-moment spectral wall](balanced-type-ii-spectral-hecke-fourth-moment.md) with the new shared exponent $.39$ and modulus exponents $.60,.60$ gives exponent
~~~math
        1.20+.30-1-.585+.0546875+.020=-.0103125.
~~~
The oversize term here is zero at the power scales; the soft version permits the equal modulus exponents with a small residue reserve. Thus the entire centered modulus sector has negligible weighted squared row norm at every fixed target. The original explicit zero term is still kept as the center, and the argument does not require a long smooth atom on either side.

This comparison uses an independent factor grouping, so it does not extend automatically to prime denominators or to a product cut whose chosen factors do not have separable coefficients. It is applied before any selective Fourier-conductor projection, and does not prove the full symmetric core.

## 3. Grouping an independent factor on the same side

There is a companion comparison when the original common label is too short. Suppose the first completed modulus is $a=r s d$ with an independent factor $s\asymp S$, so in a separated component the row has the expression $\sum_s\alpha_{r,s}K(rs)$, where $K$ still sums $d,b,n$. Retain any dependence on the literal row in $\alpha_{r,s}$. Cauchy in $s$ and grouping $r'=rs$ give
~~~math
  \sum_r r\left|\sum_s\alpha_{r,s}K(rs)\right|^2
     \ll N^{o(1)} S\sum_{r,s}r|K(rs)|^2
     \ll N^{o(1)}\sum_{r'} r'|K(r')|^2 .
~~~
The last inequality uses divisor multiplicity and $S r\asymp r'$. This is exactly the usual enlarged Gram with shared scale $RS$, while the full left modulus size is unchanged. The same fixed-target and centering qualifications apply.

For a whole actual example at $A=B=N^{.60}$, use true least-prime exponent $.35$ and take the grouped complementary left label to be the product of two primes in disjoint bands of exponents $.04,.21$. Choose the left short log cutoff strictly below the smaller prime band; the nontrivial left log-divisor branches then do not enter this sector. Group the $.04$ prime into $r'$. The new shared exponent is $.39$, giving the same last wall $-.0103125$ as above even if the right full exponent remains $.60$. Neither that opposite coefficient nor the target has to be factorized in this comparison. For equal original exponents $.60$, the soft fourth-moment criterion allows a genuine independent common factor with exponent anywhere strictly between $.3796875$ and $.40$, in either of the two comparisons of this note.

## 4. A canonical whole sector, not a prescribed three-prime example

The independent factor comparison also applies to all **squarefree** right moduli in the following explicit sector of the symmetric $.60/.60$ chart. Sort the primes of $b$ in increasing order and take $b_1$ to be the first prefix product to reach $N^{.381}$. Keep those $b$ for which $b_1\le N^{.398}$, and put $b_2=b/b_1$. The factor is unique. For example this includes every such $b$ whose product of primes at most $N^{.017}$ is at least $N^{.381}$. In particular it includes the whole squarefree $N^{.017}$-smooth sector of this right modulus dyad.

The unique-factor condition consists of the individual restrictions
~~~math
       b_1\ge N^{.381},\qquad
       b_1/P^+(b_1)<N^{.381},\qquad b_1\le N^{.398},
~~~
and the single joint order condition $P^+(b_1)<P^-(b_2)$; each factor is independently squarefree. To separate the latter condition exactly, take a smooth step in $\log P^+(b_1)-\log P^-(b_2)$, equal to $1$ below $-N^{-2}$ and $0$ at and above $0$, with a smooth enclosing cutoff outside the possible log range. Distinct positive integer primes of polynomial size in this chart have log separation larger than $N^{-2}$; equality is also excluded by the step. Its Fourier $L^1$ norm is $O(\log N)$: use the minimum of the size, first integration-by-parts, and second integration-by-parts bounds at frequency $\xi$, respectively $O(\log N)$, $O(|\xi|^{-1})$ and $O(N^2|\xi|^{-2})$. Each Fourier character then twists only the two individual arithmetic factor coefficients by unit powers; their possible rapid variation is irrelevant to the Gram bound for arbitrary bounded coefficients. No large derivative of the step enters a spectral test function.

Before applying this separation, use the [exact squarefree completed regrouping](balanced-type-ii-squarefree-completed-regrouping.md) on the interior support so that all right small-prime branches are included. Its coefficient $\mu(b)(\log y+\sum_{p\mid b,\ p\le U}\log p)$ separates over the two now-coprime factors and the radial weight, by expanding the sum of logarithms. The possible squareful remainder with a large prime power is already power-small as in the regrouping argument. Each dyad of the new shared factor has exponent between $.381$ and $.398$, so the soft fourth-moment exponent is at most $-.0013125$ and the first wall has a fixed margin. The logarithmic Fourier-separation cost and the label dyads are absorbed by this power saving. This proves a deletion for the whole specified true-modulus sector, without double-counting alternative factorizations.

## 5. Combining the factor move with Voronoï compression at larger scales

The nonnegative comparison of §1 also transfers the [Voronoï-compressed Gram estimate](balanced-type-ii-voronoi-frequency-compression.md). Take original left and right exponents $.6152$ and $.615$ and actual least-prime exponent $.41$. Choose the right factor $b_1$ with exponent $x'\in[.380,.384]$ and keep squarefree complementary labels $b_2$. The moved orientation has $(a',b')=(.615,.6152)$, and $x'+b'\le.9992$. Its level is squarefree, as required for the cusp switch in the Voronoï proof. No true primality of the pseudo-row factor is used there.

For completeness, the strict high- and low-$t$ margins from that proof are uniform over this interval, not only at its left endpoint. Keep the same split exponent $\beta=.112$. The natural frequency exponent is the fixed number $.2302$ and the complementary exponent is $d'=.615-x'$. Throughout the interval $d'>.2302$. The high-$t$ exponent is the non-Hecke part plus the target $L^2$ cost, the dual quartic cost $(2d'-2(.2302))/4$, and the exceptional cost $(7/64)(\beta+d'-.2302)$; it decreases with derivative $-1-7/64$ in $x'$. The low-$t$ exponent has fixed additional quartic cost $.2302/2-\beta$ and exceptional cost $(7/64)\beta$ and decreases with derivative $-1/2$. The left endpoints are already negative: $-.002225$ and $-.00205$. Hence both estimates hold with small uniform reserves.

For a concrete genuine right sector take three increasing prime factors with the first two in disjoint dyads of exponent $.19$ and the last of exponent $.235$. Or use the canonical increasing prefix reaching $N^{.380}$ and keep it up to $N^{.384}$, separating its exact order mask as in §4. This includes the whole squarefree right sector whose primes up to $N^{.004}$ have product at least $N^{.380}$. The original first wall fails ($.41+.615=1.025$), and neither a target factorization nor a long free expansion label is needed. This is another complete deletion of the stated right modulus sector, not an estimate for the remaining prime or poorly factorable right moduli.
