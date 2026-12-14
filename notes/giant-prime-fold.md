# A signed giant-prime fold and its deletion before refinement

Sections 1–7 give a change of the measured prime column in a **specified part** of [DG, (1)](one-scale-dickman-gap.md). Section 8 gives a separate estimate on the original giant arm, before refining those four slots; neither argument gives a sign for the full remainder. There is no near-full-level assumption and no averaging over even targets.

## 1. Exact measurements and claim

Use \(N,L,J,B,\nu,H,I,Y=N^t,R_Y,\partial_k,D_t\) of DG §1. Thus \(N\) is even, \(L=\log N,\ J=[N/L^8,N-N/L^8]\cap\mathbb Z,\ I=J\) or one strict half, \(B=\sqrt N/L^A\) with the same large fixed A, \(\nu=\log_N,\ H=\mathfrak S(N)N/(2L^2)\), \(m+n=N\), and
\[
 R_Y(m)=\mu^2(m)1_{P^-m>Y},\quad
 \partial_k(n)=\prod_{p\mid k}\left(1_{p\mid m}-\frac{1_{p\nmid n}}{p-1}\right),
 \qquad D_t(v)=\varrho(v/t)
\]
with Dickman's function \(\varrho\) including its value 1 at zero. Write \(P(n)\) for primality. Set
\[
 \mathcal B(G)=\frac1H\sum_{\substack{k=ar\le B,\ \mu^2(k)=1\\
                 (k,N)=1,\ P^-k>Y,\ a\le N^\alpha,\ r>N^{.49}}}
   \theta_a\,\mu(k)D_t(\nu(B/k))
       \sum_{m\in I}R_Y(m)\partial_k(n)G(n,r),
\qquad
 \alpha=t^{.999},\ \lambda=t^{.998},\ \epsilon_0=10^8\lambda .
\]
On either column below, r is recovered uniquely as the product of all primes of k above \(N^{.15}\). The phases \(|\theta_a|\le1\) can be arbitrary and depend on N. In particular they can retain the exact intermediate-prime mark of DG on a; we do not allow arbitrary phases on r, or infer arbitrary phases of profiles of the opposite integer m.

The starting test is \(G_1(n,r)=P(n)P(r)\). Define \(G_4(n,r)\) on n a product of **four distinct primes** and r of **two distinct primes**. Let \(x\ge y\ge z\ge e\) be the four prime exponents using log to base **n**, not N, so their sum is 1. Use \(s\) for the smaller r-prime exponent in base N. Write \(g=y+z-.5\) (a gap, not the Goldbach count). Set \(G_4=1\) exactly when
\[
\begin{split}
 &.0833<g<.1-\epsilon_0,\qquad x-z>\epsilon_0,\qquad
                  z\ge(.5+x)/3-100\lambda,\\
 &s\ge 1/6+g/3-100\lambda,\qquad
              x\le .5-s+100\lambda,\qquad e\ge s/2-100\lambda .
\end{split}                                                        \tag{1}
\]
Use zero elsewhere. For sufficiently small t these imply
\[
 .2916<x<.306,\quad .263<z\le y\le x,\quad .097<e<.126,\quad
           .194<s<.209 .
\]
For example \(x\ge (y+z)/2,\ e=.5-g-x,\ z\ge(.5+x)/3-100\lambda\). The other r-prime has exponent between .290 and .307 for sufficiently large N. A point in the open exponent region is \((x,y,z,e)=(.299,.296,.294,.111),\ s=.198\) at small enough t. 

The signed transfer is
\[
              \boxed{\quad \mathcal B(G_1)
                =-6\,\mathcal B(G_4)+O_{\rm ls}(t^{.99}).\quad}     \tag{2}
\]
Here and throughout, first take the limsup over even N at fixed t, then bound the resulting function for all sufficiently small t. The constants are independent of the phases. The transfer alone is not an estimate.

## 2. A progression identity with the full lower sieve

Write \(\ell=\log(1/t)\), \(K=2\lceil\ell\rceil\), \(\Delta=(2K+4)t\). Discard \(k<BN^{-\Delta}\) on either side at rapid cost (every fixed power of t). Indeed the bound \(O_{\rm ls}(\tau(k)/(tk))\) for the absolute normalized measurement without the Dickman and outer factors follows exactly as in DG (2); the four-prime support also has \(P^-n>N^{.001}\). Sum the reciprocal Euler bound \(O_{\rm ls}(t^{-2})\), and use the factorial tail of \(\varrho(\Delta/t)\). In particular
\[
        \nu r=.5+O(\alpha+\Delta+\log L/L)=.5+o(\lambda)
\]
in the prescribed order; below, any fixed small fraction of \(\lambda\) can be reserved for such errors.

Let c be squarefree on primes through Y, avoiding primes of N, with at most \(K+2i\) factors in \(Y^{2^{-i-1}}<p\le Y^{2^{-i}}\), for every \(i\ge0\). This includes 1. Its exponent is at most \(\Delta\). For \(a=fw\) use
\[
 q=rfc,\qquad
 \mathcal D_q(n)=1_{q\mid N-n}-1_{(n,q)=1}/\varphi(q).
\]
Keep the above restrictions on \(k=ar\) and all of c. For \(i=1,4\) put \(\epsilon_1=-1,\ \epsilon_4=1\). Then
\[
 \mathcal B(G_i)=
 \frac{\epsilon_i}{H}
 \sum_{a,r}\theta_a D_t(\nu(B/(ar)))
     \sum_{fw=a}\frac{\mu(f)}{\varphi(w)}
           \sum_c\mu(c)\sum_{N-n\in I}G_i(n,r)\mathcal D_{rfc}(n)
       +O_{\rm ls,j}(t^j)                                           \tag{3}
\]
for every fixed j. There is **no lower or upper cut near B on the complete q** after this operation, beyond the displayed separate restrictions.

Here are details. In the expansion of \(\mu(k)\partial_k\), the term \(l\mid k\) has coefficient \(\mu(l)/\varphi(k/l)\), and tests \(l\mid m,\ (n,k/l)=1\). A prime of \(k/l\) dividing n may be ignored in the error: its extra factor \(1/p\) in the count at fixed l follows by CRT, since \(lp\le B\), with the reciprocal p already in the coefficient. Summing the resulting \(O(1/p^2)\) over \(p>Y\) is power saving at fixed t. This includes a possible shared large prime of n and r in \(G_4\). Ignore also rows with a prime of N above Y dividing m or n, or with a square above Y in m, at cost \(N^{1-t+o(1)}\) with divisor multiplicities. A prime of N through Y cannot divide m on either n support.

For \(m=lj\), bracket \(P^-j>Y\) away from primes of N by the full c polynomials on j, with the upper \(U(j)=\sum_{c\mid j}\mu(c)\) and the lower from subtracting one even-minus-next-odd difference at a time times the remaining uppers. These are nonnegative upper and upper-minus-lower weights. The latter on the real line costs \(O(H/(tl))\) times a rapid factor. Indeed, additionally upper-sieve \(N-lj\) through \(N^{.001}\), with even orders \(8+2i\) on the analogous bands (omit primes dividing l). The total auxiliary exponent is below .03; simple floor summation over all \(l\le B\), with the complementary weights and multiplicities, costs \(O(N^{.54+o(1)})\). At \(p\le Y,\ p\nmid N\) the two roots are disjoint; at \(p\mid N\) only the n test is needed. Above Y all lost primes from l have product cost \(1+o_t(1)\). The model survival is \(O(\mathfrak S(N)/(tL^2))\). For the polynomial comparison expand any upper as the exact survival plus a nonnegative error dominated by the first omitted factorial count. Dropping exact tests on the selected error bands costs at most a constant per band by bounded reciprocal sums; the two kinds of hits are disjoint where both apply. The resulting product of factorial bounds for at least one error of order \(K+2i+1\) is \(O(\exp(-c_0 K\log K))\) for some \(c_0>0\). This pays all reciprocal l and \(k/l\) costs, which are polynomial in \(1/t\).

Subtract the coprime principal term for every \(lc\). Since \(P^-n>Y\), \((l,c)=1\), and \(\sum_{l\mid k}\mu(l)=0\), its sum is zero with the original \((n,k/l)=1\) and \((n,l)=1\) together. If either of these unit tests is omitted, it is zero up to an error with the same reciprocal-square saving as above, by counting n divisible by the offending prime. Truncate neither the c polynomial nor its principal analogue at q equal to B.

Finally the terms with \(r\nmid l\) have \(lc<N^{.33}\) (on \(G_4\) each r-prime is below exponent .307). They contribute \(o_t(1)\) by ordinary Bombieri–Vinogradov for \(G_1\); for \(G_4\) one uses the same ordinary product estimate after freezing the factor intervals and comparisons. At each such modulus the missing factors have absolutely summed reciprocal weights \(O_t(1)\); the c part is uniquely recovered by the Y cutoff, and \(l\) has bounded multiplicity at fixed t. For this low-modulus use, the two sides of every mixed comparison can be put on separate exponent meshes of width \(L^{-T}\) at fixed t. To justify this without additive frequencies in the Siegel–Walfisz step, the possibly disputed rows have a divisor h of n with \(\nu h<.45\) in a window of reciprocal mass \(O_t(L^{-T}+L^{-1}\log L)\). For \(x\) or e take the corresponding prime; for \(g\) take the complementary pair \(x,e\), because \(x+e=.5-g\); allow \(O(L^{-1}\log L)\) for the change from \(\log_n\) to \(\nu\). The reciprocal estimate follows from the prime number theorem on positive-power intervals, by fixing all but one prime. For each \(l\mid k\), at fixed r, use \(hj+l j'=N\) and the full c upper, with a further upper sieve through \(N^{.00001}\) on j as in §3 below. This costs \(O_{\rm ls}(H/(thl))\), uniformly also for the principal analogue. Incompatible shared primes in \(h,l,N\) are dropped on the true side after discarding the rows nonunit at N. As \(h l\le N^{.95}\), simple floor summation suffices. Summing these errors at fixed t gives \(o_t(H)\), with the missing reciprocal labels as above. All pure n masks on genuine large primes have ordinary mesh errors: a nonconstant log-linear test on those primes has an endpoint layer of relative width \(O(L^{-T})\) after all but one are fixed. Count in that interval and sum the other reciprocals. The same argument handles ordering, and the product endpoints on n. If the comparison involves \(\log_n\), first multiply by \(\log n\). Here and below the negligible losses from replacing the tests can instead be charged by the same upper kernels after reassembling c, as detailed in §3. The four-prime sequence has one prime of exponent at least .25 and the remaining product of exponent at least .69. It satisfies ordinary product distribution: at small primitive conductors use prime Siegel–Walfisz on the free prime, with the additional coprimality to the induction factor, and at larger conductors the multiplicative large sieve on both dyadic groups. Explicitly, for lengths \(U,V\) and conductor dyad F at a fixed induction factor h, after Cauchy the resulting cost is
\[
 \frac{L^{O_t(1)}}{\varphi(h)}
       \left(\frac{UV}{F}+\sqrt{UV}(\sqrt U+\sqrt V)+F\sqrt{UV}\right).
\]
Take the conductor log cutoff after all fixed mesh costs. The estimates are for the fixed target N, and allow any bounded phase of the recovered labels at each modulus. This proves (3).


## 3. Mesh conventions and a uniform wall bound

Use the exact Heath–Brown opening on n, **not on r**, in the \(i=1\) progression sum. On allowing only \(P^-n>Y\) replace \(P(n)\) by \(\Lambda(n)/\log n\). Prime powers with exponent at least two cost \(N^{1/2+o(1)}\) on the true line by divisor counting, and are harmless also in the principal term. Put \(M=\mu 1_{[1,N^{.05}]}\). The identity used is
\[
  \Lambda=\sum_{j=1}^{24}(-1)^{j-1}\binom{24}j
                M^{*j}*1^{*(j-1)}*\log                              \tag{4}
\]
on the needed range: \((1_{\{1\}}-M*1)^{*24}\) vanishes through N. Call the at most 48 variables the elementary slots, allowing 1 with its literal coefficient. All nonunit slots are rough through Y. Repeated primes in n above Y may be discarded at fixed t by the square tail used in §2. They can be restored for a smooth test if that test requires unrestricted products.

Use nonnegative smooth log meshes of relative width \(L^{-T}\) for the elementary slots; individual sharp cutoffs can be kept on nonsmooth variables. Take T sufficiently large depending on t and use arbitrary inverse powers of L in the distribution estimates after fixing these meshes. A chosen smooth nonunit slot is always an unrestricted logarithm or constant slot before roughness, and the factor \(1/\log n\) can be frozen with \(O(L^{-T})\) relative error. All the exponent choices made solely on n below can be made on representatives of these meshes, normalized to total 1. Pure n endpoint layers, including when they are refined into their prime factors, are negligible: fix all but a variable with nonzero coefficient in a cleared log inequality, charge an interval of relative length \(O_t(L^{-T})\) plus rounding, and sum reciprocal products; constants on a whole face are decided exactly. The factors here are 1 or above \(N^t\). A version of this count before refinement uses the same argument on the elementary variables. For the true discrepancy side with c fully summed, one can also bound the multiplicity from the other side by \(L^{O_t(1)}\) in mean square: the part \(rf\) divides \(m=N-n\), the w multiplicity costs \(O_t(1)\) in reciprocal weight, and the absolute c sum is at most \(\tau(m)\). Apply Cauchy and \(\sum_{m\le N}\tau(m)^b\ll_b N L^{2^b-1}\) for fixed integral b. On the principal side the absolute c reciprocal sum is \(O(L^{O(1)})\). These arguments concern mesh errors only, not prices on walls of fixed width in t. The nonsmooth variables on the modulus side have the physical product cut, Dickman weight and coefficient of a kept throughout. Comparisons between their products can be separated with polylogarithmic cost, as recorded in §4.

We will use [LS §1](least-slot-wide-transfer.md) at stages where the selected rows do not require any later smooth tests on their n factorization. In particular on an n-only wall, remove the part with \(P^-n\le N^{.012}\) by that result before an absolute estimate. Here and after the giant switch below the relevant q satisfy \(q<N^{.50025}\). Once the choices of an elementary box are fixed, its coefficient on n is independent of q. In LS take \(p=P^-n,\ h=n/p\), with \(p>Y>\exp(L^{.005})\), \(P^-h> \exp(L^{.005})\), and \((ph,N)=1\); the discarded nonunit rows are negligible on both sides. For each h assign p to the slot containing it, order the other prime lists of h and enforce the chosen box and masks. This gives supremum plus variation at most \(O_t(L^{O_t(1)}\tau(h)^{O(1)})\) in the free prime: logarithms, fixed product comparisons and the smooth mesh all have this variation, and \(p\mid h\) has only divisor-many contacts. Single-prime step interpolation of smooth weights has no larger variation. At each q one recovers c below Y, has at most \(O_t(1)\) rough factorizations and \(O_t(1)\) summed w reciprocal mass. Thus LS applies after summing any such modulus coefficients. It is **not** a bound with a freely varying weight on p.

For the absolute wall estimate, suppose r is a genuine prime or the product of two primes above \(N^{.15}\). Suppose also that \(P^-n>N^{.012}\) and that a condition on n exhibits a divisor h, \(N^{.01}<h\le N^{.660}\), in a list of reciprocal mass \(O(\lambda)\), allowing \(o_t(1)\) in this mass. After c is reassembled, either the true or principal count, divided by H with the absolute remaining coefficients, costs
\[
     O_{\rm ls}\left(\lambda\,\frac{\Delta}{t}
                    \left(\frac{\alpha}{t}\right)^2\right)
          =O_{\rm ls}(t^{.99}).                                     \tag{5}
\]
Here n has at most 84 prime factors, so all HB multiplicities are bounded by absolute constants. One may use a list depending on which of a bounded number of fixed slot positions was selected; no multiplication by the number of fine meshes is permitted in (5).

Indeed the principal c sum is the independent upper-sieve expectation at rates \(1/(p-1)\), \(p\nmid N\) through Y, bounded by \(O(\mathfrak S(N)/(tL))\) as in [IR (3)](inverse-rough-labels.md). The remaining quotient of n costs \(O(N/(hL))\) by the ordinary upper sieve. The reciprocal mass of r in its physical band at fixed a is \(O_{\rm ls}(\Delta)\), by Mertens on the last prime; those of f and w together cost
\(\sum_{fw\le N^\alpha,\ P^-(fw)>Y}1/(f\varphi(w))\ll_{\rm ls}(\alpha/t)^2\).
On the true side write
\[
                  hj+rf j'=N
\]
with weight \(U(j')\). Here h and rf are coprime and prime to N after the nonunit exception. For \(h\le N^{.48}\), sieve j through \(N^{.00001}\) with the uppers of orders \(8+2i\) and use the full \(U(j')\). In the single parameter for this equation the roots are disjoint below Y outside N, and there is just one test there at primes of N. Primes of \(hrf\) lost above Y cost \(1+o_t(1)\). The product survival bound in §2 gives \(O(H/(thrf))\); the floor error is absorbed since the two auxiliary indices have total exponent below .001 and \(hrf<N^{.981}\). The same calculation applies up to \(h\le N^{.45}\) for the l and genuine large-prime h used in §2, and only requires \(P^-(n/h)>N^{.00001}\). For those mixed walls with h-list depending on r, keep r fixed here. In particular, when the smaller r-prime belongs to a bin of exponents of width \(\lambda\), its reciprocal mass including its partner is \(O_{\rm ls}(\lambda\Delta)\); summing \(O(1/\lambda)\) bins still gives (5) for any further n-wall of width \(O(\lambda)\) in that bin, of the indicated type.

For \(h>N^{.48}\), take each dyad \(r\asymp R\) and use the rectangle
\[
            1\le j'\le N/(fR),\quad r j'\equiv N\bar f\bmod h .
\]
The second upper now tests \(r=0\) or \(j=(N-frj')/h=0\bmod p\) at \(p\le N^{.00001},p\nmid hf\), so covers either type of r. Use [IR §§3–4](inverse-rough-labels.md) with \(s=h,\sigma=t\). The survival is \(O(\mathfrak S(N)/(tL^3))\). The combined auxiliary index has exponent \(<.0005\); by IR (6) each residue-pair error, including replacement of the progression lengths, is
\[
     \ll N^{o(1)}(\sqrt h+N^{.501}/h)\ll N^{.330+o(1)} .
\]
All indices and residue pairs together cost \(N^{.0015+o(1)}\) times this, absorbed since \(N/(hf)\ge N^{.339}\). There are \(O(1+\Delta L)\) dyads. This proves (5). The use of a whole rectangle here is why the width of the h-list in this last argument must be independent of the moving r.

We list the pure n walls that will use (5). All widths are at most a fixed multiple of \(\epsilon_0\), and representatives can be replaced by actual exponents by enlarging the walls by \(o_t(1)\).

* A subset sum near .5 marks the corresponding product. A sum \(S+b/2\) near .5, with S a disjoint sublist and \(0<b\le .223\) one atom, marks the union of total exponent \(\le .612\). Fix the b atom first and use the S interval. The harmonic cost \(O_{\rm ls}(\lambda)\) follows by fixing all but one prime in the indicated nonempty interval; all the primes exceed \(N^{.012}\).
* A single exponent near .25 or .4 marks that slot. For a triangle \(x\ge y\ge z>.25\), use the complementary list of exponent \(1-y-z\) for \(y+z-.5\) near .1 or .125. For \(x-z\) near zero, if the remaining exponent \(1-x-y-z=0\), mark x near \(1/3\); otherwise the remainder is at least .012 and \(x+z\le 2(1-.012)/3+O(\epsilon_0)<.660\). Mark x and z and fix one before counting the other.
* For the linear boundary \(3z=.5+x+O(\lambda)\) in such a triangle one does not need to pay a new wide wall: the smooth test will be used with strict slack to one side, and the remaining inequality is kept. Any discrepancy of pure n decisions at fine mesh width is covered by the ordinary vanishing mesh error above.

All pure walls charged at the elementary stage are removed **before** the smooth modulus switch. Refined walls charged after the switch below have genuine semiprime r. We never estimate (5) with an unrestricted signed polynomial replacing the prime support of r.

## 4. Distribution conditions and the elementary triangle

Here are the precise tests used on the n side. Their small fixed margins can be taken to be \(\kappa=\lambda/10\), with allowed scale uncertainty \(\varepsilon=\kappa/10^8\). In all cases \(X\) denotes the total length scale of n, \(N/L^{10}\le X\le 10N\), and the complete modulus has exponent \(.5+o(\lambda)\). Thus \(|\log_X Q-.5|\le\varepsilon\) for sufficiently small t and then sufficiently large N. Individual dyad changes cost \(o_t(1)\) in exponents. All uses are at the original multiplier **N**.

* [TPR (1)](trilinear-pair-retention.md) applies to two disjoint rough groups of exponents \(u-l,l\), with \(.5+\kappa\le u\le .612,\ 2u-1+\kappa\le l,\ u+3l\le 1.28125-2\kappa\). For the change of scale use [MD §2.1](primitive-middle-divisor.md) and the three-factor paragraph in [the two-large-one-intermediate note, §2](primitive-two-large-one-intermediate.md): the internal upper limit on the multiplier in [Lichtman, Proposition 4.5](https://arxiv.org/pdf/2309.08522#page=11) already permits \(N\le X^{1+\varepsilon}\). The proof of [TL §1](trilinear-variable-lift.md) retains that limit with the scale errors absorbed in \(\varepsilon\). In the larger pair ranges use [TPS (3), (4)](trilinear-sparse-phase.md) with the first two lines of its precursor's hypotheses: \(.5+\kappa\le u\le .60,\ .18\le l\le .31,\ 2u-1+\kappa\le\min(u-l,l)\), and both coefficients supported on units at N.
* [OSM (1)](one-smooth-merged.md) and MD §2.1 apply to a smooth slot x and a disjoint rough slot b in the strict range
\[
       .25+100\lambda<x<.48,\qquad .223<b<.31,\qquad
       .5-x+100\lambda<b<(.5+x)/3-100\lambda .                     \tag{6}
\]
For \(x\ge .4\) we use the proof, not the literal upper cutoff .4 of OSM. Indeed use the notation of MD §2.1 with \(T=N^{x+o(\lambda)}, K_1=N^{b+o(\lambda)}, M\asymp X/(K_1 T)\). Now \(B_1/K_1\ll N^{-.019},\ H_1/K_1\ll N^{-.10},\ H_1^2/Q\ll N^{-.29}\); in particular the diagonal and Ramanujan errors still save a power. The individual dyads \(J,D'\) are still power-separated below \(K_1^2\), and \(J D'\ll N^{4\varepsilon+o(1)}K_1^2\) by the same two ratio identities of MD. The ramified estimate uses \(H_1<K_1\), not the size of that power gap. The final relative exponent \(1.5b-.5x-.25+(.25-b)_+\) has strict room by (6). This is as in the one-smooth paragraph of the same two-large-one-intermediate note. The b-coefficient is odd and coprime to N, imposed on the original measured support before releasing the smooth variable.
* An elementary slot at least .48 is deleted by [MD §4](primitive-middle-divisor.md), with smoothness as below. Its estimates for \(Q=N^{.5+o(\lambda)}\) are direct counts above .51 and Poisson followed by Bettin–Chandee otherwise; no assertion that a fixed power below .5 is an ordinary BV range is needed here.

For these tests and the split-modulus tests in §6 the relevant n groups have the auxiliary Siegel–Walfisz property. As in MD §2.2, a positive-exponent rough group can be refined into ordered prime lists with multiplicity bounded at fixed t, fixing all but one actual prime above Y for prime Siegel–Walfisz. Additional coprimality costs at most divisor-many excluded primes; reciprocal summation, dyad and mesh variations cost fixed powers of L. Large progression moduli in the Siegel–Walfisz condition use direct counting with the bounded multiplicity of each product. The two grouped factors of a convolution occupy independent boxes with their product in a single dyad, allowing dyad restrictions as in the cited estimates. For the estimates requiring bounded coefficients on the grouped sequence, divide by their fixed-t bound, used only against arbitrary log savings. Do not refine the internal factors of any slot required to be smooth **on that test**.

In an estimate with separated modulus factors, fix w first. Keep the through-Y part c in the unrestricted group together with f. Refining the rest into ordered prime lists costs only fixed powers of L and bounded multiplicities at fixed t; the coefficient \(\theta_{fw}\) stays on this first group, and \(\sum_w1/\varphi(w)=O_t(1)\) in this range. There is no arbitrary joint weight of the rough modulus groups. Order comparisons, fixed rational product inequalities, the common product cut and the Dickman factor separate with log-power cost as in [MD §3.2](primitive-middle-divisor.md). More explicitly, clear fixed rational powers in an inequality comparing products of positive integers of polynomial size. Round the threshold on the resulting ratio between consecutive attainable rational values (or include its equality on the chosen side); log spacings across this cut are \(\gg N^{-C}\) for a fixed C. A smooth periodic step on a log interval \(O(L)\) with a transition of smaller width has Fourier coefficient sum \(O_C(L)\), by one and then two integrations by parts. Use partial summation for the monotone Dickman factor on its nonnegative argument, including the endpoint at zero. These phases occur on **modulus** factors, not on the free Siegel–Walfisz prime. A cutoff chosen from n representatives is fixed before applying these operations. The decisions in §6 involving comparisons with true n variables can be made using the representatives; the cost of returning to the actual final measurement is justified separately below. Unit conditions at N on rough n slots cost negligible error on the initial sum, since \(P^-n>Y\); the same holds after the switch with still bounded multiplicities at fixed t.

Here is the procedure for opening the smooth roughness tests; we include its three-slot version used in §5. Use [TW §3 (7)–(9)](trimmed-switch-wall.md), with the present K and Y. Before any expansion of c, retain the nonsmooth slots and split the sign or phase of their coefficient (real and imaginary, positive and negative, on each separated group); choose the upper or lower for the entire resulting grouped test, **not** by a maximum taken separately at each nonsmooth tuple. If \(r=dv\) and v is to be freed, the true weight in the selected variables is
\[
       1_{(rf,N)=1}1_{rf\mid m} U(m/(rf)).
\]
The principal weight is \(1_{(rf,N)=1}1_{(n,rf)=1}\bar U(n,v)/\varphi(rf)\). Its independent band probabilities are 0 for \(p\mid n\), \(1/p\) for \(p\mid v,\ p\nmid n\), and \(1/(p-1)\) otherwise, for \(p\le Y,\ p\nmid N\). In a one-slot test take r still prime, without a free v. These formulas follow from the **product** \(rfc\), not an lcm. Both weights are nonnegative. The signed discrepancy with the exact product of the selected rough tests is bounded in absolute value by the largest discrepancy with their upper or lower, plus the principal mass of their gap. Here upper and lower are the telescoping brackets of §2, now on **all** primes through Y, with each divisor exponent at most \((2K+6)t=o(\lambda)\). In each discrepancy expansion absorb the smooth-slot divisors on n into the complementary factor using MD §3.3's summable Fourier expansion in each divisor coordinate, as detailed again in §8; in the OSM test the separated b group is unchanged. No additional unit condition on the freed n variables is inserted.

The principal gap, summed **before** paying any mesh count, is rapid. Indeed TW (8) bounds the principal multiplier by
\[
  \ll \frac{\mathfrak S(N)}{tL\,rf}
           \prod_{p\le Y,\ p\mid nv}(1+C/p)
\]
with an absolute C (omit v when not freed). On each selected variable of dyadic length \(X_1>N^{.09}\), expanding the tilt for a divisor monomial of index j gives independent rates \((1+C/p)/(p+C/p)\) at \(p\mid j\), multiplied overall by \(\prod_{p\le Y}(1+C/p^2)\), with normalized error \(O(X_1^{-1}L^{O_C(1)})\). This follows by counting multiples of \([j,l]\) in the expansion with weight \(C^{\omega(l)}/l\). Thus the model gap on b free variables is
\(\ll(tL)^{-b}\exp(-c_1K\log K)\), by the same factorial estimate. The power errors absorb the total indices. Reassembling the nonnegative mesh weights, at fixed product of the unselected n slots the dyads of i selected n variables cost \(O(L^{i-1})\) times N divided by that product: sum the longest remaining free length geometrically for fixed other lengths. A selected modulus v costs \(O(L)\) dyads with weight \(1/v\); if v is absent r costs \(O_t(1)\) and in fact \(O(1)\) harmonically. Each remaining rough slot costs \(O(1/t)\) harmonically, including any d in §5. Since \(b=i\) or \(i+1\), division by H leaves at most a fixed polynomial in \(1/t\) times the rapid factorial bound. The physical modulus edges and the Dickman weight, if v is selected, are frozen on its mesh; at fixed d,a, the two cutoff layers cost \(O_t(L^{-T}+N^{-.09})\) harmonically in v. Direct counts of multiples of rf and the absolute c divisor expansion give at most log-power losses for these edges. Equivalently sum \(N/(rfc)+1\) over their expanded indices, whose total rounding cost is \(N^{.51+o(1)}\) before any n weights; the latter have bounded multiplicity at fixed t on the original rough support. This proves the required uniformity of the freeing procedure.

We next implement the elementary classification. Before doing so set aside the pure n walls of §3 where needed. Delete any giant smooth slot \(\ge .48\). A crossing by a single small elementary atom \(b\le .223\), i.e. \(S<.5<S+b\) for a disjoint S, is removed by TPR. In fact choose the nearer upper side among \(S+b\) and \(1-S\), both containing b, of total \(.5+d\). Outside the subset and \(S+b/2\) walls, \(d>\!100\lambda\), \(2d<b-100\lambda\), and \(d+3b\le 3.5(.223)=.7805\). Hence \(.5+d<.612\) and the TPR hypotheses hold with \(l=b\). Zero atoms do not cross.

Otherwise every partition of the atoms above .223 has one side of total \(>.5\): if both were below .5, append small atoms until a crossing. Thus there are three or four large atoms. For three, every pair is above .5. For four in descending order \(x,y,z,d\), the pairs \(x+y,x+z\) exceed .5. Either \(y+z>.5\) or \(x+d>.5\). In the second case \(x>.25+\epsilon_0\) outside its wall and \(d\le(1-x)/3\); (6) deletes the box. In the remaining triangle \(x\ge y\ge z,\ y+z>.5\), use (6) with b equal to z whenever \(z<(.5+x)/3-100\lambda\). Here \(z<.31\): for \(x>.4\) one has \(z\le(1-x)/2<.3\), and for \(x\le .4\) the indicated cutoff is at most .3. Consequently \(x<.4-\epsilon_0\) on the remainder. We have
\[
 z\ge(.5+x)/3-100\lambda>.25+\epsilon_0/4,\qquad
 x-z>\epsilon_0,\qquad
 0<g=y+z-.5\le 1/6-\epsilon_0/3 .
\]
The last bound follows by \(x\ge y,\ x\ge z+\epsilon_0,\ x+y+z\le1\). Exclude the listed walls at \(g=.1,.125\). For \(g\le .07\), use TPS (3) with \(u=y+z,\ l=z\). Indeed \(3g<z\), \(u+1.5z\le .875+1.75g\le .9975\), and \(2.5u+z\le1.5+3g\le1.71\); both factors are rough but need not be primes. Thus the elementary remainder has \(g>.07\).

## 5. A single prefix on the giant factor

For each surviving elementary n mesh choose
\[
                     C=1-x-y+10^4\lambda .
\]
Thus \(C>.25\) since \(z>.25+\epsilon_0/4\); also \(C<.44\) since \(y+z>.57\). On the whole physical interval \(BN^{-\Delta}/a\le r\le B/a\), use the Y-rough integers r coprime to N, and subtract
\[
              \Psi_C(r)=\sum_{\substack{dv=r\\ \nu v>C}}\mu(d)
\]
from \(P(r)\). No factor \(\mu(r)\) or sign is inserted in this subtraction: we are working with (3) for \(i=1\), whose exterior sign is already minus. Before subtraction the extra condition \((a,r)=1\) was automatic and is not used on this new sum. Squares above Y in r or shared primes with a can be discarded **after** the subtraction with power saving at fixed t. For the true line this follows from divisibility by the square if the prime is shared with f; for a prime shared with w sum the extra reciprocal there. In either case the principal side has an extra reciprocal, and \(\sum_{p>Y}p^{-2}\) pays the cost. Multiplicities on Y-rough products are bounded at fixed t; the absolute c sum costs at most log powers on average, by the full product modulus.

We claim that the term \(\Psi_C\) costs only rapid error in this progression sum. The selected n slots x,y are free before their roughness tests and \(x+y+\nu v>1+9000\lambda\). Free x,y,v as in §4. On the expanded terms let the selected n divisors be \(j_1,j_2\) and the selected v divisor \(j_3\). The fixed pieces are
\[
        c'=n_{\rm rest}\,j_1j_2,\qquad a'=dfc j_3,\qquad
               n=c' X_1 X_2,\quad q=a' v' .
\]
Here \(X_1,X_2\) denote the integer variables left after division, with \(X_1\) on the shorter length. Require \((n_{\rm rest},N)=1\) while it is still rough. Have \((a',N)=1\), and while \((v',N)=1\) still holds put \((c' X_1,q)=1\) on both terms of the discrepancy, automatic on the true term. Retain \((X_2,q)=1\) on the principal term only. Expand \((v',N)=1\) using divisors \(b\mid N\). Terms \(b>N^\lambda\) cost a power: \(b\mid m\) on the true side, with at most divisor multiplicities for every other integral choice and a bounded fixed-t w sum; the principal side has the corresponding harmonic loss. At this step \(q\) has not been required to be squarefree; no coprimality of \(j_3,c\) is assumed.

With \(a''=a'b\) use [CHS §2 (4)](collapsed-hecke-switch.md) with its fixed coefficients \(a'',c'\). If they have a common factor both terms vanish by the retained unit test. Otherwise
\[
    \nu(a''c')<.5-8000\lambda,\quad
    (a''c',N)\le b j_1 j_2\le N^{2\lambda}.
\]
The lengths of the remaining three smooth slots and \(N/q\) exceed \(N^{.02}\); \(\nu(dfv)=.5+o(\lambda)\) here. Importantly the newly expanded comparison uses **no** extra unit test at N on \(v'/b\). The proof of CHS (4) permits the present \(c'XT\) between \(N/L^{10}\) and \(O(N)\), with \(X\le T\) the remaining n lengths. The two-dimensional completion uses the same \(V=N/(a''R)\), and derivatives of the substituted weight cost only extra log powers since \(N/(c'XT)\ll L^{10}\). The zero-coordinate errors have the same upper bounds. In the nonzero pair
\[
 H_*K_*=(c'X)^2a''/N
    =a''c'\,(X/T)(c'XT/N)\ll a''c',\qquad
      \sqrt{a''H_*K_*}/X=a''c'/\sqrt N ;
\]
these are precisely the upper bound and identity needed there. The support lies strictly below N. This gives a power saving summed with \(1/(a''c')\) and divisor multiplicities, as required. The remaining principal gap was bounded in §4.

We are left with
\[
                   P(r)-\Psi_C(r) .                                 \tag{7}
\]
It is bounded at fixed t; at this point remove all n with \(P^-n\le N^{.012}\) by LS as in §3. This is after the **last** use of smooth elementary slots on the route to (2). For the independent estimate in §8, defer this removal. Restrict henceforth to squarefree n and r. The small-prime removal precedes any further n/r decisions: C is constant on the given n mesh.

## 6. Exact cancellation on the modulus side

Write \(T=\nu r=.5+o(\lambda)\). A subset of the actual r-primes with total exponent s can be used as a rough modulus group S. We need two precise estimates:

1. [CS (3)](composite-short-slots.md) with \(s\le .2528\), \(v=u+\nu R_0\), where u is the exponent of a disjointly selected group **on n**, and \(R_0\) is the product of any other designated r-primes. Use it if \(v+s>.5+10\lambda,\ 2v+s<1-10\lambda\). The unrestricted modulus group contains \(fc\) and the remaining r-primes. We use \(s>.1\) here; for \(.1<s\le.18\) the same direct Proposition 5.2 test has still more room. See the first paragraph of [the two-large-one-intermediate note, §2](primitive-two-large-one-intermediate.md) for the three factors and the actual multiplier N; the same proof through .2528 applies, and we only need \(s\le .25\).
2. [ADL (1)](all-difference-lift.md) with \(R_0=1,\ u=.5-g,\ .07<g<.1-\epsilon_0\). It applies when
\[
                 g+100\lambda\le s<1/6+g/3-100\lambda .            \tag{8}
\]
Indeed \(u+s\) is above .5 by the required slack. For \(s\ge1/6\), \(s<.2-\epsilon_0/3\) and \(u+3s<1-300\lambda\); below \(1/6\), insert \(u\le .43\) in the full ADL exponent \(2.5s-.5+(2u+s-1)_+/2+(.5-3s)_+/2\), which gives strict slack also near \(1/6\). The actual N is allowed by the internal multiplier check in MD §2.1: \(u+s-.5=s-g\) is separated below s, the first frequency is absent and the slow-phase, trace-height and auxiliary conductor estimates there hold without its narrower sufficient subinterval (4).

In both uses the residue coefficients separate as in §4. In particular fix the ordered factor count on r, keep the **entire** expression (7), and use an ordered decision for the first applicable subset and n group. This creates only finitely many comparisons at fixed t. Expand the divisor sum in (7) by the subsets of this fixed prime list; each comparison of a product to \(N^C\) has C fixed by the n box. Ordering and disjointness of the primes are imposed by strict comparisons in the merged lists before Fourier separation. One may decide all subset sum tests in this way, since the boundaries on the r list are fixed exponent inequalities after the n mesh is chosen. The distinguished CS or ADL group is not represented by an arbitrary joint coefficient on two modulus factors. The upper c weights remain encoded on the unrestricted group \(Q_0\), not removed absolutely. The combinations and Fourier costs depend on fixed t **only in terms tending to zero as N grows**, not in (5).

Set \(D=T-C=x+y-.5-10^4\lambda+o(\lambda)\). We have
\[
                 g+10^6\lambda<D<.25 .
\]
If the largest prime of r has exponent \(W\ge .5-g-1000\lambda\), then \(W>D\) and \(T-W<D\). The allowed d in \(\Psi_C\) are exactly **all** divisors of the complementary product; its Möbius sum is 1 for complement 1 and zero otherwise. Thus (7) is zero in both cases. All other r have \(W<.5-g-1000\lambda\).

Suppose \(g>.1+\epsilon_0\). Every subset with
\(g+100\lambda\le s\le T/2\) is removable by CS. For \(s<2g-100\lambda\) take \(u=1-y-z=.5-g,\ R_0=1\), and otherwise \(u=y,\ R_0=1\): in the latter case \(y\ge .25+g/2,\ y\le(1-z)/2<.375-\epsilon_0/8\), so both CS margins hold. Here \(T\le .5\) since \(r\le B\). If \(W>T/2\) use its complement as the subset. Otherwise a remaining W must be below \(g+100\lambda\). Starting with the empty set, add atoms until first reaching \(g+100\lambda\). The sum is below \(2g+200\lambda\), hence its complement is at least \(g+100\lambda\) because \(3g\le .5-\epsilon_0\). The smaller of those two subsets gives the removal. This exhausts this case.

Now \(.07<g<.1-\epsilon_0\). Call primes of exponent below \(g+100\lambda\) small in this paragraph only. Each other prime has exponent at least
\[
                       s_0=1/6+g/3-100\lambda
\]
after (8). The small primes have total exponent below \(g+100\lambda\): otherwise the first crossing lies in (8), since \(2g+200\lambda<s_0\). Thus there are exactly two large primes. Three would exceed T, and zero or one contradicts the bound on W or the total size. Use s for the smaller large prime exponent, so \(s_0\le s\le T/2\).

Take \(E=1-x-y-z=.5-g-x>2\epsilon_0\). If \(E<s/2-100\lambda\), take \(u=E,\ \nu R_0=T-s\); the other two CS inequalities are \(E+T>.5+10\lambda\), \(2E+2T-s<1-10\lambda\). Therefore on the remainder
\[
         E\ge s/2-100\lambda,\qquad
         x\le .5-g-s/2+100\lambda<.336 .
\]
If \(x>.5-s+100\lambda\), use CS with \(u=x,\ R_0=1\), since \(2x+s<.922\). We get \(x\le .5-s+100\lambda\). Consequently
\[
              D\le .5-2s+201\lambda<s.
\]
Since D exceeds the total small exponent, \(\Psi_C\) is now the sum of \(\mu(d)\) over exactly the divisors of the entire small part. This proves the **pointwise** identity on the surviving boxes
\[
 P(r)-\Psi_C(r)=
 \begin{cases}
      -1&\text{if r consists of exactly these two primes},\\
       0&\text{if there is any additional factor}.
 \end{cases}                                                        \tag{9}
\]
The smaller prime is determined by r; there are no two choices, or one copy for each possible d, on the nonzero line. The strict support inequalities used to obtain (9) have slack much greater than the change in C between adjacent mesh representatives.

## 7. Genuine n-primes, the four-slot coefficient and the sign

At this stage r is genuinely semiprime. Refine all n slots into genuine prime lists. If any prime exponent \(u<s/2-100\lambda\), use CS with that prime as the n group and \(\nu R_0=T-s\), exactly as for E: \(u\ge .012\) by LS. Hence every n prime remaining has exponent at least \(s/2-100\lambda>.094\). In particular
\[
                  E\le .25-1.5g<.145
\]
by \(x\ge .25+g/2\), so this remainder consists of a **single prime**. If any of \(x,y,z\) is composite, each constituent is at most
\[
              .5-1.5s+200\lambda<.216 .
\]
The primes above .223 can then occur in at most two other slots, each of total exponent below .4. Put those slots on different sides of a partition of these large primes; both sides are below .5. Append primes at most .223 to one side until crossing .5. The refined subset and half-atom walls cost (5) with actual semiprime r. Outside the walls TPR applies to the **refined** disjoint groups as in §4. Thus \(x,y,z,E\) are four genuine prime exponents.

Only now use the short-prime variant [TPS (4)](trilinear-sparse-phase.md). For \(.07<g\le .0833\) take \(u=y+z,\ l=z\). In particular **the l coefficient is supported on primes**, not on arbitrary smooth integers or unrestricted Y-rough products. Both y and z describe genuine primes coprime to N. Since \(z\le .25+g/2\),
\[
 g>(7/32)z+\lambda,\quad 3g\le .2499<z,\quad
 .5u+1.5z\le .625+1.25g<.73,\quad 2.5u+z\le1.5+3g\le1.7499 .
\]
Thus the additional range has the necessary slack. The support remaining is (1).

For clarity about recovery, all four large n-primes on (1) exceed exponent .05, and the smallest is below .126. A pair of the three largest is strictly above .5, while the largest plus the smallest is below \(.5-.0833\). The small-atom crossing and the half walls thus miss this support; the walls at .25, .4, .1, .125 and the \(x-z\) cut are respected. There are no extra modulus subset removals: the two r-primes satisfy (8)'s lower exclusion, and the two CS choices that were tested directly on E and x do not apply. The refinement by a single short prime is also absent. No deletion used on an earlier mesh is repeated on another representation of the same term. For an exact face of (1), use the conventions there. Pure n fine-mesh disagreements are negligible as in §3. For the mixed comparisons with s the final discrepancy is confined to exponent width \(O(\lambda)\) in x, e or \(x+e=.5-g\) at each s-bin; their exponents are below .45. Apply the mixed version of (5) to each after (9). Sum the bins with the stated \(\lambda\Delta\) reciprocal cost before taking the bound. Thus the recovery costs at most \(O_{\rm ls}(t^{.99})\), without any constant depending on the number of decisions before (9).

For a fixed ordered-by-size list of four distinct primes on n, each nonunit elementary variable still present is exactly one of those primes. The j truncated Möbius entries of (4) must all be 1, since none of the primes fits. Of the j remaining slots one carries the logarithm. Place one of the four primes there and inject the other three into the \(j-1\) constant slots. The empty logarithm slot would contribute zero. Summing its four possible weights \(\log p_i/\log n\) gives 1. The resulting coefficient is exactly
\[
 \sum_{j=1}^{24}(-1)^{j-1}\binom{24}j (j-1)(j-2)(j-3)=-6 .          \tag{10}
\]
The fourth and higher finite differences of the cubic vanish; the missing value of the cubic at zero is \(-6\). No factor \(4!\) is to be inserted. If a different HB term would group two of these primes in one slot, that term is outside the **surviving** elementary pattern and was handled by its own earlier discrepancy estimate; (10) is not a rowwise evaluation of the original prime indicator. The ordered case decisions and the partition of unity recover weight one per surviving assignment up to the errors already charged.

Finally the exterior sign of (3) for \(G_1\) is minus, (9) costs another minus, and (10) gives \(-6\); (3) for \(G_4\) has exterior sign plus. This proves (2) with the actual Dickman weight and the original phase on a. A signed negative multiplicity in such a transfer is not an upper bound. In particular it does not remove the other conductors of DG (1), or supply the missing one-sided estimate on this very four-prime contribution.

## 8. A second conclusion before refining any of the three slots

We now prove for the same measurements that
\[
                    |\mathcal B(G_1)|+|\mathcal B(G_4)|
                              \ll_{\rm ls} t^{.99}.                    \tag{11}
\]
This requires an additional input, [Maynard III, Proposition 5.4, p. 10](https://arxiv.org/pdf/2006.08250#page=10). The argument for the first term does **not** use (10) or the short-prime TPS (4).

Repeat §§2–6 for \(G_1\), but do **not** apply LS at the end of §5. All the earlier elementary walls are estimates of separate discarded pieces. No small-prime mask from their estimation is retained on the complement. In §6 the possible CS and ADL uses involve only positive-exponent groups, including \(E>2\epsilon_0\) when selected. They require roughness through Y and the short-group Siegel–Walfisz property, both already available from the elementary opening. A refinement to verify that property on a deleted piece is not imposed on the remaining boxes. Thus (9) on the remainder still has three **free elementary variables** of exponents x,y,z with their original smooth weights and Y-rough tests. In particular there is no condition that they be prime and no condition \(P^->N^{.012}\) on them.

For \(.07<g<.08\) delete also the boxes with
\[
                      .5+g+1.5z\le1-10\lambda
\]
by TPS (3) on \(y,z\) with \(u=.5+g,\ l=z\). Here \(l>.25\), \(3g<.24\) and \(2.5u+z\le1.5+3g<1.74\); **prime support is not required**. This test may equivalently be done before the replacement of \(P(r)\) in §5. Now
\[
    E=.5-g-x\le .25-1.5g<.145,\quad
    .19-100\lambda\le s\le .5-x+100\lambda,\qquad
    E<\min\{s,\, (.5-s)/2\}-1000\lambda.                            \tag{12}
\]
Indeed if \(g\ge.08\), then \(x\ge .25+g/2\), giving a gap of at least \(1.75g-.125-50\lambda\) in the second comparison. Otherwise \(1.5z>.5-g-10\lambda\) and \(x-z>\epsilon_0\), so \(E<x/2-\epsilon_0\). This covers the transition through \(g=1/14\) without a limiting equality.

Use the positive procedure of §4 on **all three n slots**, leaving r a genuine semiprime. At fixed elementary mesh their coefficient separates from that of the r-primes: the decisions involving \(s,E,x,g\) use the n representatives, and (9) is exact for the modulus support of each piece. Sum all c with their original even caps. There is no principal probability involving a newly released modulus variable here; when \(p\mid n\) the probability is zero, otherwise \(1/(p-1)\) at the tested primes. The independent principal gap of §4 uses three free n variables, and costs at most a fixed polynomial in \(1/t\) times \(\exp(-c_1 K\log K)\); \(r\) has bounded reciprocal cost since both primes exceed \(N^{.15}\). In this sandwich the n-only sign (including the remaining HB factors) and the modulus-side phase are split separately on their whole groups. This permits a discrepancy estimate uniform in the modulus weights; no phase is selected as a joint function of n and the modulus.

Here are the aggregation details for the two bracket discrepancies. Take out the three squarefree divisors \(j_1,j_2,j_3\) of exponents at most \((2K+6)t\) and put
\[
            M'=n_{\rm rest}j_1j_2j_3,\qquad
        n=M' v_1v_2v_3,\quad q=Q'R',
 \quad R'=\text{smaller prime of r},\quad Q'=fc\,r/R'.
\]
The c sieve is in \(Q'\), not in \(M'\). The full group at \(M'\) must be made **before** applying the estimate. On dyads \(j_i\asymp D_i,\ v_i\asymp V_i\) separate the smooth weight of \(j_i v_i\) by Fourier expansion in \(j_i/D_i\), with a compact smooth extension there and an overlapping smooth partition supported inside \([1,2]\) in \(v_i/V_i\). Using Gevrey-2 mesh functions, two integrations by parts as in [MD §3.3](primitive-middle-divisor.md) give for the resulting \(d\)-th derivatives
\[
         \ll (1+|h_i|)^{-2} L^{O_T(1)}
                      ((d+1)L)^{O_T(d)}
\]
at frequency \(h_i\). One can use translates of a fixed Gevrey-2 bump partition on the log scale with step \(L^{-T}\); the displayed powers account for rescaling. After extracting the summable frequency weights and log factors, the coefficient of \(M'\) is bounded by a fixed divisor power, from the fixed number of integer slots. Odd-extension band indices in a lower bracket cost at most log powers. At each pair \(Q',R'\) the multiplicity is bounded at fixed t, with summed w reciprocal weight: c is the whole part through Y, f contains only primes below \(N^\alpha\), and the prime \(r/R'\) is above \(N^{.15}\). In particular arbitrary \(\theta_{fw}\) is harmless.

For scales \(Q,R,M,V_i\) of \(Q',R',M',v_i\), use \(X=M V_1 V_2 V_3\) and \(QR=X^{1/2+\delta'}\). Then
\[
 \log_X R=s+o(\lambda),\quad \log_X Q=.5-s+o(\lambda),\quad
 \delta'=o(\lambda),\quad
 \log_X M=E+o(\lambda).
\]
Thus for any required fixed C,
\[
             M<\min\{R X^{-4\delta'},\,Q^{1/2} X^{-2\delta'}\}
                                      (\log X)^{-C}
\]
by (12). This is the exact range in Proposition 5.4; its left side sums over the two modulus dyads with **the supremum over all unit residues at each pair**, so the actual N is allowed even when \(X<N\). There is no restriction that these two modulus coefficients be independent. All three \(V_i\) exceed \(X^{.24}\). For completeness, on dyads slightly below the half the three requirements in [its proof, (14.11)–(14.13)](https://arxiv.org/pdf/2006.08250#page=77) are satisfied even with \(|\delta'|\) in place of \(\delta'\) in the loss factors: the middle right-hand power \(R^{1/2}Q^{1/4}\) is a geometric mean of \(R,Q^{1/2}\). No negative exponent is used as a gain. The earlier positive power separation of the \(V_i\) also avoids the short-slot alternative in that proof.

Choose the requested log saving in Proposition 5.4 after all mesh costs, divisor powers and derivative exponents are fixed. Summing its bounds gives \(o_t(H)\) for both discrepancies, with no cost of the number of individual triples of divisors. This deletes the entire elementary remainder of §6. Only the uniform wall errors and rapid errors remain, proving the first bound of (11). The second follows from (2) and the first. This is an estimate on two specific test columns, not a deletion for all k in DG (1). In particular no conclusion on the sign of the full fixed-target correlation follows.
