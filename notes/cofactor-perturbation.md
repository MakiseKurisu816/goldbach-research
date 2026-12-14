# A perturbation in the true cofactor and one smooth m slot

This addresses $\nu f>\eta^{.10}$, **not** just $\nu f>.10$. It concerns the once-restored signed discrepancy. Its scope is the no-giant branch with three long free m slots. In particular this is not a proof of the m-only short-branch bounds for this whole f range.

## 1. Masks, quantifiers and order

Use the parameters in [NG](complete-short-single-high.md), except that $\kappa=\eta^{.99949}$ is allowed (also $\eta^{.99895}$). Thus $Y=N^\sigma,\ \sigma=\eta^{.9995},\ a=\log^2(1/\eta)$ and $K=2\lceil4\log(1/\eta)/\log\log(1/\eta)\rceil$ still give $(a+K)\sigma=o(\kappa)$ in the limits $N\to\infty$ first, then $\eta\downarrow0$. Work on the original terminal triple of [OB](terminal-one-prime-balance.md), $m=p_1p_2p_3,\ N/2<m\le N-N/L^8,\ n=N-m,\ u_i=\nu p_i$ increasing, $\Gamma=25/224<\gamma=.5-u_3$. Use exactly
\[
      -\frac{\mu(f)\mu(c)}H
       \left(1_{rfc\mid N-m}-\frac{1_{(m,rfc)=1}}{\varphi(rfc)}\right)
                                                                    \tag{1}
\]
with a prime r, squarefree Y-rough f, $B/Y^a<rf\le B$, $(rfc,N)=1$ and **all** squarefree Y-smooth c with the caps $K+2j$ on $(Y^{2^{-j-1}},Y^{2^{-j}}]$. In particular there is no unremoved condition $rfc>B$. The mask on f is
\[
                        \eta^{.10}<\nu f\le.168.
\]
In the [outer gate](regular-outer-gate.md) (2), use the enlarged interval above with the pair exclusion $\neg\Xi(f)$; do not reimpose the former angular upper bound on f after that enlargement. **Alternatively**, as a separate application, one may keep the exact regular one-high restrictions: on each original angular bin $I_i$ take $\nu f<a_i=\sup I_i+10\theta$, $\theta=\eta^{.9}$ or $\eta^{.99}$, with the [original pair exclusion](adaptive-angular-cutoff.md) $\neg\Xi(f)$. Indeed the remaining prime r has exponent above .331, and none of its factors can enter a forbidden pair on the original d. The cut on f makes all its factors smaller than the high cutoff $b_i>.223$. In either application keep the specified restrictions on f and the m block products, not a new pair test on opened r slots. Arbitrary unit phases on the disjoint original bins are allowed by treating them separately in the log-saving estimates and summing common positive upper bounds before removing original bin restrictions.

Use **all of f** as a single, predetermined perturbation of exponent $\zeta=\nu f$. There is no selection on the factors of r involved in this choice, and no dependence on c. In particular $\zeta\ge \eta^{.10}\gg\kappa$. We make **neither** original-column prepayment of [NG](complete-short-single-high.md). The new proof does not use a deduction from NG on an already selected subfamily.

Open the three m blocks as in [UH](under-half-slot-deletion.md). Consider just
\[
                t_1\ge t_2\ge t_3,\qquad t_2+t_3>.5+100\kappa,        \tag{2}
\]
where the $t_j$ are the three largest elementary free exponents. On (2) open r, also by the order-24 Y-rough Heath–Brown identity, retaining all indices, signs and log ratios of [TW §1](trimmed-switch-wall.md). No new test $(r,f)=1$ is imposed. We prove that the entire part with every elementary r exponent at most .277 costs
\[
       O_{\rm ls}\!\left(a\,\frac{\kappa^2}{\sigma}
                              (\kappa/\sigma)^{192}\right)
                 = O_{\rm ls}(\eta^{.89})                             \tag{3}
\]
in absolute value after normalized signed summation. For $\kappa=\eta^{.99949}$ the exponent before absorbing a is $.99756$; even for $\eta^{.99895}$ it is $.89280$. There is no fresh low-modulus restoration and no cut internal to an m slot from another branch. The result also holds if the lower bound on $\zeta$ is replaced by $1000\kappa$.


## 2. The arithmetic tests

For the separated [CS (3)](composite-short-slots.md) test keep the r slots and the additional slot f as a whole. Their total exponent is $T=\nu(rf)\in[.5-.01\kappa,.5]$ eventually. For each subset of exponent $s\le.25$, use its product S as the rough modulus factor, the remaining factors times c as Q, and the independent third factor in CS equal to 1. A short m group of exponent u is eligible when
\[
                .5-s+10\kappa\le u\le .5-s/2-10\kappa .              \tag{4}
\]
Indeed the two CS margins are at least $10\kappa$ and $20\kappa$, and one can use the theorem parameter $\kappa$ with error $\kappa/20000$. As always the dyadic perturbations are $o_\eta(\kappa)$ and $|\nu(rfc)-.5|=o(\kappa)$ in the stated limits.

Here is why the choice on f leaves the required separation. The tests on the exponent of f can be made on its own interval. The original exclusion $\neg\Xi(f)$ is retained as part of its own coefficient. If a further subdivision is needed, the ordered prime list of f has at most $.168/\sigma$ factors, and the resulting original angular and pair restrictions are finitely many log-linear comparisons; use the mesh of TW §2. Equalities on nonvariable supports are decided exactly. At a changing boundary, fixing all but one participating prime puts it in a relative $O_\eta(L^{-P})$ interval with that prime above Y. This costs $O_\eta(L^{-P}+Y^{-1})$ harmonically on the actual union of walls. Repeated primes inside f are handled by disjoint ordered cells; near coincidences of distinct primes have the same cost. At the physical rf endpoints vary one r slot larger than Y. The remaining reciprocal sums and multiplicities cost at most fixed log powers, by the progression-plus-principal estimate $O(NL/(rfc))$ with fixed-$\eta$ scaling and $rfc<N^{.51}$. The m walls are treated by the integer and divisor moments of TW §2. Do not charge the number of fine boxes to these wall bounds.

Once frozen, f with its full signed coefficient $\mu(f)$ goes into the group containing it. No test on prime factors of f refers to the assignment of any constituent of an r slot. The whole Y-smooth part of Q is c and there is no extra cut on c. No common-prime condition between Q and S is inserted. Fixed-$\eta$ multiplicity normalization and the verification of the short Siegel–Walfisz condition by one prime in the m group are exactly as in NG §3. For clarity, prime-list refinement of m is made **after** choosing a separated estimate, not on a free slot held for a smooth test. In the smooth test f stays a whole factor. Cross-comparisons used only for choosing an estimate are made on elementary mesh representatives.

On the group with all r slots below the block deficit, we may also refine r to its ordered prime lists after choosing this group. Costs of repetitions in the signed estimates are negligible: on any Y-rough slot summation they are bounded by a fixed power of L times $\sum_{p>Y}1/p^2$, or by the same power saving in the m integer count. For positive estimates keep the complete rough support or drop extra predicates only after nonnegative reassembly. There are no prime-list restrictions on a free slot later used as smooth.

The second test uses the following one-smooth range:
\[
     t=t_2>.375-10\kappa,\qquad
     .110<k=t_3\le.25+21\kappa,\qquad k+t>.5+99\kappa .              \tag{5}
\]
Every box in (5) is rapid in $\eta$ in aggregate, with the masks above. We give details in §4, including the fixed-Y replacement; no rough factor is simply assumed to be smooth.

## 3. Reaching one of the two tests

Small changes at original walls are absorbed as in NG, so use $\Gamma-.01\kappa\le\gamma\le1/6+.01\kappa$ and $t_2+t_3>.5+99\kappa$ on representatives. Look first for
\[
        \gamma+10\kappa\le s\le2\gamma-20\kappa,\qquad s\le.25 .      \tag{6}
\]
This is (4) at $u=u_3$. Let w be the largest of the elementary r exponents and $\zeta$, so $w\le.277$.

### 3.1 The larger-slot case

If $w\ge\gamma+10\kappa$, take $s=\min(w,T-w)$. We have $T-w\ge.223-.01\kappa>\gamma+10\kappa$. If (6) fails then $.223<2\gamma-20\kappa<s\le.25$. Try (4) on each whole block. Failure forces two block exponents above $.5-s/2-10\kappa$ because $2(.5-s+10\kappa)+.389<.95$. Thus $u_1\le s+21\kappa$. The three free slots in (2) belong to three distinct blocks since the sum of any two exceeds the upper block bound .389, so $t_3\le u_1$. It follows that $t_2>.5-s+78\kappa$. Either (4) works with $u=t_2$, or $t_2>.5-s/2-10\kappa\ge.375-10\kappa$. Now $t_3\le.25+21\kappa$ and $t_3>.5-t_2>.11$ since $t_2<.389$. These are exactly (5). No prime-factor refinement has been imposed on either free slot to reach this choice.

### 3.2 The smaller-slot case

Suppose $w<\gamma+10\kappa$. Only in this case refine all the r slots into individual primes, retaining f as **one** additional slot. All the new atoms still have exponents below $\gamma+10\kappa$. Refine m too if necessary; none of this case uses a smooth test. We now assume that (4) fails on all pairs of subsets of the m and modulus lists, subject to the stated exponent range. For a signed estimate choose the first admissible pair in a deterministic order. For a positive bound it suffices to use the following necessary consequences of failure.

First any modulus subset of total P in
\[
                   [\gamma+10\kappa,\,2\gamma-30\kappa]              \tag{7}
\]
would work, since $s=\min(P,T-P)$ satisfies (6) by $T\ge.5-.01\kappa$ and $\gamma\le1/6+.01\kappa$. Build the first modulus bundle using **only r**, up to the first sum P at least $\gamma+10\kappa$ in a fixed order. This is possible since $\nu r=T-\zeta>.331$. As (7) fails, we have
\[
       2\gamma-30\kappa<P<2\gamma+20\kappa,
       \qquad \gamma-40\kappa<P_0<\gamma+10\kappa                    \tag{8}
\]
for its predecessor sum $P_0$. The last atom obeys the same bounds as $P_0$. Since $\zeta\ge1000\kappa$, the sum $P_0+\zeta$ would satisfy (7) if $\zeta\le\gamma-40\kappa$. Hence
\[
                         \gamma-40\kappa<\zeta<\gamma+10\kappa.       \tag{9}
\]
Continue greedily with all remaining atoms including f until less than $\gamma+10\kappa$ remains. Every completed bundle obeys (8). There are at most two since $2\gamma-30\kappa>.223$. A final remainder in $[60\kappa,\gamma-40\kappa]$ adjoined to the last atom of the first bundle would satisfy (7). Hence it is within $60\kappa$ of 0 or $\gamma$. Thus $|.5-j\gamma|<121\kappa$ with $j=2,3,4,5$. The cases 2 and 5 are impossible. In particular,
\[
                     \min(|\gamma-1/6|,|\gamma-1/8|)<50\kappa.       \tag{10}
\]
These are **two** thin restrictions (9)–(10); neither was imposed on the original statistic.

Let the small part of a Y-rough integer mean its complete factor through $N^{.0005}$. The full small part of r has exponent at most $100\kappa$: otherwise a first small-prime group of exponent in $[100\kappa,.001]$ together with f would satisfy (7). On m, no small-prime group of exponent $\omega\in[1000\kappa,.001]$ exists outside the third parent block. Indeed use $u=u_3+\omega,\ s=\zeta$ in (4); (9) gives $u+s>.5+960\kappa$ and $2u+s<.90$. For a group within the third parent, if $|\gamma-1/6|<50\kappa$, use $u=u_2+\omega$ instead. The deficit $u_3-u_2\le .5-3\gamma+.01\kappa<151\kappa$ follows from $u_2\ge1-2u_3-.01\kappa$. If $|\gamma-1/8|<50\kappa$, use $u=u_3-\omega$ and $s=\min(P,T-P)$ from (8). Then $.25-140\kappa<s\le.25$, $u+s>.60$ and $2u+s\le1-1900\kappa$. Thus (4) always works in those events. First crossing on each group of small primes gives
\[
       \nu(\text{small part of }m)\le2000\kappa,\qquad
       \nu(\text{small part of }r)\le100\kappa.                      \tag{11}
\]
On real supports one may double the widths in (9)–(11): the fixed-$\eta$ number of refined factors times the mesh errors is $o_\eta(\kappa)$. These remainders are paid in §5, not by treating an individual r constituent as prime.

## 4. Releasing exactly one smooth slot on (5)

On each selected elementary box write $m=d v m_0$ with $d$ the third free slot ($k=t_3$), v the second ($t=t_2$) and $m_0$ the product of all others. The slot v is a free integer with a smooth dyadic weight after partition and any log factor divided by the frozen parent log. Before freeing v retain $(d,N)=1$: discarded m have a prime $p\mid N$ above Y, at most $O(NL/Y)$ integers times $N^{o(1)}$ divisor weights on m and on the positive $N-m$ and a fixed logarithmic power on the principal term. Thus d is odd. The remaining m variables and all r and f factors are still Y-rough.

Fix signs of the weights other than c by separating their positive and negative parts, or the constant phases on a bin, with the elementary mesh weights nonnegative. This can be done by factor, using separate Möbius signs and the fixed HB signs; it is not an arbitrary sign depending on the progression. Sum the **entire c polynomial** before testing v for roughness. With $w_0=rf$ the true kernel extended to arbitrary v is
\[
            1_{w_0\mid N-m}\,U((N-m)/w_0),
\]
where U is the band upper of TW (7) omitting primes of N. The extended principal kernel is
\[
        \frac{1_{(m,w_0)=1}}{\varphi(w_0)}\,\bar U(m),\qquad
        \bar U(m)\ll\frac{\mathfrak S(N)}{\sigma L}
                        D_C(v),\quad D_C(v)=\prod_{p\mid v,\ p\le Y}(1+C/p).
\]
Both kernels are nonnegative with $(w_0,N)=1$ retained. Indeed $w_0$ remains Y-rough, and the second uses rates 0 on $p\mid v$ and $1/(p-1)$ on $p\nmid Nv$; use TW (8). No factor of the c polynomial was estimated by its absolute value here.

For the Y-rough test of v use the upper and telescoped lower of TW §3 on **one** variable, testing all primes through Y, with even orders
\[
               M_0=2\lceil \log^2(1/\eta)\rceil,\qquad M_j=M_0+2j .
\]
Thus each sieve divisor h satisfies $\nu h\le(2M_0+6)\sigma=o(\kappa)$ for either choice of $\kappa$. The two nonnegative kernels allow TW (9): for each fixed sign one needs only the two signed bracket discrepancies and the principal gap.

For the former expand c and h, put $v=h v'$ and group h into the nonsmooth coefficient on $m_0 h$. Use dyads of h and $v'$ and the logarithmic Fourier separation of [OST §5](one-smooth-trilinear.md) on the smooth weight of $hv'$. At a fixed Fourier parameter the separated smooth weight on $v'$ has the required derivative bounds, with a summable parameter price by integrating by parts in the h coordinate. This costs fixed log powers. Recombination of $m_0 h$ and of $q=rfc$ has at most fixed divisor-power multiplicity. The support of every coefficient is separated, as all original comparisons are frozen, and $(q,N)=1$ remains imposed. In particular the progression is
\[
               d(m_0 h)v'\equiv N\pmod q ,
\]
with the true unit projection on the product in the principal term. The multiplier is **N**, not $N\bar h$ or a supremum over shifts. Apply [OSM (1)](one-smooth-merged.md) at $X=N$. The three lengths have product $\asymp N$, $|\nu Q-.5|\le\kappa/200000$ eventually, and after division $t'=t-o(\kappa)$ with dyadic errors $o_\eta(\kappa)$. We have
\[
  .25+\kappa<t'<.4,\quad .10<k<.31,\quad k+t'>.5+90\kappa,
\quad 1.5k-.5t'-.25+(.25-k)_+<-.06 .
\]
For $k\le.25$ the last expression is $(k-t')/2$; otherwise use $k\le.25+21\kappa+o_\eta(\kappa)$. This leaves room for the OSM exponent error $\kappa/200000$. The power saving absorbs the meshes and sieve dyads; no count of all values of h is charged against it.

For the positive gap pool the nonnegative mesh weights before dropping the remaining restrictions. At fixed $d m_0$, v has $O(1)$ dyads on $m\asymp N$, each of length $\gg N^{.37}$. By the one-variable tilted mean in TW §3, its normalized weighted gap is
\[
            \ll (\sigma L)^{-1}\exp(-M_0\log M_0/2).
\]
In detail, the mean of $D_C(v)1_{h\mid v}$ on such a dyad is
$\prod_{p\le Y}(1+C/p^2)\prod_{p\mid h}(1+C/p)/(p+C/p)$
up to $O(N^{-.37}L^{O_C(1)})$, by summing multiples of the lcm with the squarefree divisors in the expansion of $D_C$. These rates are strictly below 1 and differ from $1/p$ by $O_C(p^{-2})$. The factorial bound in each band gives the displayed gap, including the single-survival factor $O((\sigma L)^{-1})$. At most $N^{o(\kappa)}$ divisors h occur in the iterated-parameter sense, so the rounding terms are negligible. The remaining principal factor costs $O(\mathfrak S(N)/(\sigma L rf))$, since $rf$ is Y-rough. All other at most 143 m slots and 48 r slots and f have harmonic price $O(1/\sigma)$ each. After normalization the gap is polynomial in $1/\sigma$ times $\exp(-M_0\log M_0/2)$, hence rapid. This proves the smooth case without an assumption that a fixed-power rough threshold can be removed for free.

## 5. Paying the remaining true wall after both openings

Here the noneligible pieces of §3.2 carry their actual HB and Möbius signs. Keep them as such until **after** the entire c sum, since none of the refinements or selection tests involves c. At fixed indexed m and r slots and f, the tests are unchanged for every c. Consequently the identity UH (10) holds literally with $w_0=rf$:
\[
   1_{w_0\mid N-m}\,U((N-m)/w_0)
        -\frac{1_{(m,w_0)=1}}{\varphi(w_0)}\,\bar U .
\]
Here $\bar U$ is the unmodified rate product, since m too is Y-rough. Both terms before subtraction are nonnegative. Bound the remaining coefficients by their absolute values only now. The original signs have been used in the separated tests; this positive argument is only for the still unpaid support. In particular it neither assigns any sign to an opened row nor cancels the same c polynomial twice.

Fix the complete small part through $N^{.0005}$ of every elementary m and r slot, including units. There are at most 192 positions. Each small part is at most $N^{4000\kappa}$ on the enlarged support (11), Y-rough, and has harmonic price
\[
    \ll_{\rm ls}\prod_{Y<p\le N^{4000\kappa}}(1-1/p)^{-1}
                     \ll_{\rm ls}\kappa/\sigma .
\]
Write $b_m,b_r$ for the products of these respective small parts; retain the total bounds $\nu b_m\le4000\kappa,\ \nu b_r\le200\kappa$. All other prime factors of m and r exceed $N^{.0005}$. Thus assignments of those factors to the indexed slots have absolutely bounded multiplicity (at most $192^{4000}$ after enlargement), including repetitions. The fixed HB coefficients are bounded, the log ratios are at most 1, and sorted prime lists are used once. The union of nonnegative smooth partitions on each actual tuple has bounded total weight, independent of $\eta$. In particular no factor of the form $C^{1/\sigma}$ is used in the positive estimate.

Write $g_3$ for the large part of the third original block, i.e. that block divided by its complete small part, and put $g=b_m g_3$. Then $m/g$ is rough through $N^{.0005}$. On the enlarged (9)–(11) we have, at fixed complete small parts,
\[
 \begin{array}{lll}
  \nu g_3=1/3+O(\kappa) \text{ or } 3/8+O(\kappa),
     &.30<\nu g<.40,&\displaystyle\sum_{g_3}1/g_3\ll_{\rm ls}\kappa,\\
  \nu f=1/6+O(\kappa) \text{ or } 1/8+O(\kappa),
     &&\displaystyle\sum_f1/f\ll_{\rm ls}\kappa/\sigma,\\
  r=b_r r',\quad B/Y^a<rf\le B,
     &\nu r'>.30,&\displaystyle\sum_{r'}1/r'\ll_{\rm ls}a\sigma
                      \quad\text{at fixed }f,b_r .
 \end{array}                                                        \tag{12}
\]
The first and third use the ordinary count $\ll X/L$ for integers through scale X rough through $N^{.0005}$ at fixed lower exponent .30; the second uses $\ll X/(\sigma L)$ for Y-rough integers above $N^{.11}$. Cover by $O(1+\kappa L)$ or $O(1+a\sigma L)$ dyads, respectively. At the last endpoints we can enlarge the dyads by constant factors for these upper bounds. The f test and angular bins are dropped only after positivity. There is no need to sum a constant over bins, since the three ordered parent blocks of each assignment specify the bin. No primality of the opened r is used.

We detail the true and principal counts at fixed $g,w_0$. On the true side use UH (11), marking the bands in which a first omitted factorial monomial is used. For a selected set $\mathcal J$ and a corresponding squarefree $c'$ of marked primes outside N, $c'\le Y^{2K+6}$. We count
\[
       g\mid m,\quad w_0c'\mid N-m,\qquad
       P^-(m/g)>N^{.0005},
\]
retaining the exclusions $p\nmid N-m$ on unmarked bands for $p\nmid N$. Since $(w_0c',N)=1$, a true solution implies $(g,w_0c')=1$. As $g<N^{.40}$ and $w_0\le B$, the progression for $m/g$ has length scale $N/(gw_0c')>N^{.09}$. On unmarked primes through Y outside N there are two different roots, and on primes dividing N just the zero root. Continue with one root up to $N^{.0005}$ except at primes of $w_0$, whose loss is $1+o_\eta(1)$. Drop whole marked bands at cost $C^{|\mathcal J|}$. These are exactly the root hypotheses of UH (12)–(13), with .0005 in place of .001: the mean log divisor is at most $(.0005+\sigma+o_\eta(1))L$, and the same Selberg length $N^{.008}$ costs only $N^{.016+o(1)}$ in rounding. The two-root survival is $\ll\mathfrak S(N)/(\sigma L)^2$ and the continuation costs $O(\sigma)$, giving $O(C^{|\mathcal J|}H/(\sigma gw_0c'))$. The first omitted factorial prices sum over all marked bands as in UH. On the principal side, without any coprimality requirement on g, the count for $m/g$ is $O(N/(gL))$ at length at least $N^{.60}$, and $\bar U\ll\mathfrak S(N)/(\sigma L)$ with $w_0/\varphi(w_0)=1+o_\eta(1)$. Both sides therefore cost $O(H/(\sigma gw_0))$ after their respective c sums.

Summing over (12) and the small parts gives the normalized bound
\[
       \ll_{\rm ls} (\kappa/\sigma)^{192}
                    \,\kappa\,\frac{\kappa}{\sigma}\,
                                  \frac{a\sigma}{\sigma},
\]
as in (3). The extra saving is from the simultaneous **real** restrictions on f and on the third parent block, not from a free choice of label after sieve cancellation. The one-giant and m-only branches are not estimated by this argument.
