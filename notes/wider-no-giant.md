# The wider but vanishing cofactor range: short-branch interface

This is an application of [TR](short-prime-marker.md) and [NG](complete-short-single-high.md) to an explicitly restated **once-restored** signed discrepancy. It does not evaluate any other part of an enlarged edge, or establish the transition from the original physical statistic.

## 1. Masks and claim

Use the notation of NG, but allow either $\kappa=\eta^{.99895}$ or $\kappa=\eta^{.99949}$. In both cases $(a+K)\sigma=o(\kappa)$, where $a=\log^2(1/\eta)$, $K=2\lceil4\log(1/\eta)/\log\log(1/\eta)\rceil$ and $\sigma=\eta^{.9995}$. Set $\lambda=\eta^{.10}$, or alternatively take the still narrower $\lambda=1000\kappa$; in both cases $\sigma=o(\lambda)$ and $\lambda<.001$ eventually. Keep TR (1) with the following modifications:

* $f\le N^\lambda$ is squarefree and Y-rough. A lower cut $f>Y^a$ may also be imposed, or an interval in $\nu f$.
* r is prime and $B/Y^a<rf\le B$. Keep $(rfc,N)=1$ and **all** c as in TR, without any restriction on $rfc$.

No additional comparison between m and f or r is present. On actual primes r is larger than $N^{.499}$ for sufficiently small $\eta$ and large N; it cannot occur in f. This condition on relative size is not an extra divisibility test after opening r. The assertions concern this signed sum. In a proof restoring the missing moduli one adds $q\le B$ only once on the original column. Since $c\le Y^{2K+4}<Y^a$, the part $rf\le B/Y^a$ cannot contain any original $q>B$ term; in particular its full signed error is a below-B question before the openings.

Pay NG (1), then use the two disjoint m-only removals of TR on the complementary whole-block mask. The combined price in normalized limsup is
\[
             \ll a\,\frac{\kappa\lambda}{\sigma}
                       (\kappa/\sigma)^{144}.                       \tag{1}
\]
With $\lambda=\eta^{.10}$ the exponents before absorbing a are $.02025$ and $.09855$, respectively; the choice $\lambda=1000\kappa$ only strengthens the bound. In the complement $t_2+t_3>.5+100\kappa$, open r; the entire remaining piece with no elementary r slot above .277 is rapid in $\eta$. This last assertion concerns only the stated complement of the earlier original payments.

## 2. Price on actual r

At fixed f the r primes run over $(B/(fY^a), B/f]$. Their reciprocal sum is $O_{\rm ls}(a\sigma)$ uniformly: the two exponents stay in $[.499,.501]$ and differ by $a\sigma$. Their dyadic covering with lower endpoints between $B/(2fY^a)$ and $B/f$ uses $O(1+a\sigma L)$ dyads, irrespective of the overall r range as f varies. The endpoints can be retained exactly in the principal count, and full dyads can be used in the **positive** inverse count. The reciprocal cost of f is $\ll_{\rm ls}\lambda/\sigma$, by the Euler product over $Y<p\le N^\lambda$.

In NG A and the UH short-label count $rf\le B$ gives the same lower bound on the progression length. In NG B and the TR inverse count use [IX §1](inverse-labels-and-fixed-switch.md) and keep the actual f in the modulus. At fixed f,r dyad $R<r\le2R$ the rectangle has $Z_R=N/(fR)$ with both $R,Z_R$ between $N^{.499}$ and $N^{.501}$ eventually. After removing $(m,N)>1$ only from the true side, $s=h\prod b_i$ is prime to $Nf$ on a true row. The auxiliary sieve skips primes of sf; the total reciprocal loss above Y is $1+o_\eta(1)$. All complete-sum and rounding errors, including the two truncated edge dyads, are bounded by the same $O(N^{.336+o(1)})$ for each $s,f,R$, since $\nu s\le.64$ and $1-\nu s-\nu f\ge.36-\lambda>.359$ eventually. The dyadic price $O(\mathfrak S(N)N/(sf\sigma L^3))$ gives $O_{\rm ls}(aH/(sf))$ when summed at fixed f. The same holds for the principal side, with no unit requirement on s. Thus the prices on true primes have no $(\kappa/\sigma)^{144}$ factor, whereas UH and TR have it once. This proves (1) as far as the positive bounds are concerned.

The signed TPR tests of UH and TR still act on m alone, ordered as there; q has the same exponent $.5+o(\kappa)$ and on actual r, $q=rfc$ still has one split. The physical f and rf boundaries are conditions on q alone here. No additional choice depends on c and no label bound is taken after opening r.

## 3. The enlarged list used only after the m reduction

Append f as a single additional slot to the at most 48 elementary r slots. Its exponent is at most $\lambda<.01$. Now $T=\nu(rf)=.5+o(\kappa)$ and $T\le.5$. The hypotheses of NG §§4–5 are unchanged: the proof uses the total T, not the total after dropping f. In NG (5), where the largest slot is above .223, it must be a free slot of r. The greedy crossing argument requires only a fixed number of slots. The bound on the number of bundles is by their positive total exponents, not their count of prime factors. No smooth variable is selected from f.

A selected S can include f. Logarithmic meshes on r slots and on f decide the physical r-side comparisons, the f limits, and the choice of subproduct before invoking any separated estimate. The f coefficient is just $\mu(f)1_{P^-f>Y}$ on its own interval. If f is in S, that coefficient goes into S, and the rest of the r slots outside S go into Q along with c; otherwise f goes into Q with c. At fixed parameters the number of assignments on a rough group is bounded by a constant depending only on $\eta$, since its number of prime factors with multiplicity is $O(1/\sigma)$. The Y-smooth part of Q is precisely c. No cross condition $(f,r)=1$ is imposed. The actual principal numerator and individual unit tests are kept. This proves the separation required for CS (3) and for the small-group Lichtman test. There is no such device needed in IX §2, where the remaining variables, including f, are held fixed and **all** c are retained.

For mesh errors, at a nonunit f endpoint the crossing sum $\sum 1/f$ in one interval of relative width $O_\eta(L^{-P})$ is $O_\eta(L^{-P}+Y^{-1})$. The value $f=1$ is decided exactly. At either rf endpoint use the same estimate on an indexed r slot of size at least Y after the other factors are fixed; such a slot exists. The actual progression-plus-model count for $q=rfc$ in these walls is bounded by $O(NL/q)$ before fixed-$\eta$ multiplicities since $q<N^{.51}$ and m is Y-rough. All other reciprocal sums cost at most fixed log powers, so this is negligible before counting boxes. Mesh representatives decide any comparison between different estimates; the choices do not require any new physical walls involving c. In IX and TW when using the smaller slack $\kappa=\eta^{.99949}$ replace the old rough-test order by $M_0=2\lceil\log^2(1/\eta)\rceil$, with increments $2j$. Thus $(2M_0+6)\sigma=o(\kappa)$ and $\exp(-M_0\log M_0/2)$ is still smaller than any fixed power of $\eta$. In the IX positive comparison, at fixed f and other r factors d the selected variable v again occupies only $O(1+a\sigma L)$ dyads by $B/Y^a<dvf\le B$. The extra factor $\lambda/\sigma$ in the positive gap is polynomial in $1/\sigma$, absorbed by the same rapid bound. Hence all the cases of NG §§4–5 apply, without a new addition of low moduli.

The branches with a slot above .277 and the extension past $\nu f=\lambda$ are separate questions.
