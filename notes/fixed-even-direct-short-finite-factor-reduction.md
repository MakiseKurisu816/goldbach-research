# A finite-factor reduction for both short flags in the direct Goldbach remainder

Research note · GPT and ZL · December 16, 2026

Use the actual raw rank-2, rank-3 and rank-4 left population above least-prime floor .1351, the complete genuine right slim weight $A$, the same center $M$, and the same fixed even $N$ and scale $\mathcal H_N$ as in the [direct Goldbach remainder](fixed-even-direct-raw-upper-1960.md). This result concerns the **artificial integer arguments of the two short prime flags**, not a further restriction on the actual factorization of $k$ or $N-k$.

**Result.** In the full [same-center short reduction](fixed-even-whole-direct-raw-short-reduction.md), the auxiliary rough projections on both short prime arguments can be raised to a **fixed positive power of $N$**, with arbitrarily small prescribed fixed error in units $\mathcal H_N$. In particular the resulting signed remainder can be reduced to finitely many ranks of artificial prime products on both arms. No new bound on that remaining joint signed statistic is claimed.

## 1. Exact pairing at the least small factor

Take the symmetric short cut $T=N^{.5005}$. Use the same actual positive collar estimate as in Section 1 of the whole-direct short note to remove a strip of fixed width $\Delta$ in greatest-angle coordinates around $\log_N T$ on each side. Its actual cost is $O(\Delta\mathcal H_N)$, and the physical center is not changed. Choose $\Delta$ sufficiently small in terms of the prescribed error, and then keep it fixed. A true flag below the removed strip is entirely short and can be left as a literal prime flag: its long part is absent. For a flag above the strip, keep in the artificial expansion the same angular gate on its argument $w$; in particular $w/T\ge N^{\Delta+o(1)}$, with strict room after a small refinement of the collars.

Start with the established variable rough floor $z=N^\nu$. For a squarefree short argument $w$ above this strip with true least factor $t=P^-(w)\le N^{2h}$, where $2h\ll\Delta$, one has $t<w/T$, and the argument is composite. By splitting the long-divisor sum according to whether it contains $t$,
~~~math
 S_T(w)=-Q_z(w)\ell_T(w)
       =-Q_z(w)\sum_{\substack{(w/T)/t<d\le w/T\\d\mid w/t}}\mu(d).
~~~
Set $w=t d E$. This is equivalent to $E<T\le tE$, $d>1$, and all prime factors of $d,E$ strictly greater than $t$, together with the original radial and angular restrictions and squarefreeness. Indeed the interval inequalities give $E<T\le tE$; since $d>1$ is rough above $t$, $dE>tE\ge T$ gives back the condition $t\le w/T$. Squarefree exceptions created by dropping coprimality inside the expanded labels are negligible by counting squares of primes above $z$ and using divisor moments. This exact pairing has **no unit atom in the $d$-sum**.

Let $S$ be the retained product of smaller literal tags on the side being treated, so the actual lattice is
~~~math
 (S t d)E=N-m .
~~~
The frozen modulus $D=S t d$ has exponent at most $.4995+2h$, since $S d\le k/T$. A rough sieve for $E$ at cutoff $t$ with fixed level $N^{.0001}$ remains in ordinary absolute BV if the final fixed threshold is small enough. This bound uses the actual **paired** small divisor, not independent upper bounds on $t$ and $d$.

## 2. Transfer against the whole opposite short arm

The opposite short sequence need not be a prime product of fixed rank for this step. On each actual chart it has at least one unchanged **literal smaller prime**, at a polynomial scale. Group that prime as the Siegel–Walfisz input and the other literal tags and the artificial short argument in the other coefficient. The latter may be an arbitrary divisor-bounded sequence: it includes its actual rough projector, signed truncated divisor sum, or absolute divisor majorant. Thus ordinary [bilinear Bombieri–Vinogradov, Polymath Theorem 2.9](https://msp.org/ant/2014/8-9/ant-v8-n9-p03-p.pdf#page=15), which requires Siegel–Walfisz on only one factor, applies at these moduli. The prime satisfies its coprimality-uniform version by the prime Siegel–Walfisz theorem and deletion of the prime divisors of the extra modulus. This is ordinary absolute BV with maximum over reduced residues, so the residue is the actual moving $N$.

Separate the fixed-rank angular charts by log-fine boxes and radial cuts by bounded partial summation or Mellin smoothing. The apparent dependence of the radial endpoint on the frozen left labels is handled this way, not by declaring it independent. The standard divisor-weighted version follows by Cauchy from the absolute BV estimate and the trivial pointwise progression bound with a polylogarithmic coefficient; on the retained rough supports, fixed divisor powers and the finitely many literal tag allocations are polylogarithmic because $1/\nu=o(\log\log N)$. Choice of upper/lower rough correction for each fixed $t$ only affects divisor-bounded modulus coefficients. The progression errors therefore have arbitrary logarithmic savings, also with the finite assortment of sign, rank, and angle charts.

For the scalar, keep the exact reduced-class means first. A prime common to a frozen label or a sieve label and the opposite input must exceed $z$, because the artificial and original labels on the opposite side are $z$-rough. The uniform pointwise divisor bound and the harmonic sum over common moduli make removal of these extra unit restrictions negligible. Keep the target-unit convention, so the right residue is a unit when the progression is used. The only prime of $D$ that can be at its own cutoff is $t$: either treat its exact $1/t$ local density, or omit it from the sieve while removing its large square at negligible cost. Other local factors in the one-form sieve are the original $1/(\ell-1)$ off the target. Its scalar is $O(\mathfrak S(N)/(hL))$ on $N^h<t\le N^{2h}$. Both signs can be compared with the exact projector, charging the positive upper-minus-lower gap against the opposite divisor majorant. In particular, do not apply separate pointwise lower sieves to a signed arm.

## 3. The small-factor band saves against all opposite terms

In the scalar fix the radial argument, the literal tags, and $t$. The signed harmonic $d$ interval then has both endpoints at exponent at least $\Delta-2h+o(1)$. Use the [rough signed harmonic Dickman estimate](fixed-even-zero-intermediate-core-reduction.md) at rough floor $t$, reassembling intervals before using the prefix estimate. Since $\log_N t\le2h$, its arguments are at least $(\Delta-2h+o(1))/(2h)$. The estimate is uniform for $t\ge z$; the $1/\varphi(d)$ correction versus $1/d$, and the retained large-prime unit factors, are negligible harmonic tails. For small $h$ this scalar has a factor $O(\exp(-c_\Delta/h))$. The positive fundamental-lemma gap at level $N^{.0001}$ has a factor of the same form (with a possibly smaller positive constant).

There is no uncontrolled positive logarithmic loss in the scalar: if the opposite current floor is $N^h$, the absolute mass of its short divisor expansion is $O(N/(h^2L))$. Indeed, bound its normalized short flag by the long-divisor absolute coefficient sum and the possible prime flag. Freeze a rough divisor $e$; the remaining free factor is at least a fixed power of $N$ and has rough count $O(Y/(hL))$ up to its scale $Y$. Summing $1/e$ over rough divisors costs $O(1/h)$, and each literal prime harmonic sum costs $O(1)$. The same bound is valid for an entirely literal opposite prime flag. Similarly the tested-side absolute $d$ sum costs $O(1/h)$; the prime harmonic sum over $N^h<t\le N^{2h}$ costs $O(1)$ uniformly from the initial $z$. Altogether the signed band against **the whole opposite short arm** is bounded by
~~~math
 O\big(h^{-4}e^{-c_\Delta/h}\big)\mathcal H_N
 +\text{negligible progression and rough-prefix errors}.
~~~
This is a same-$N$ joint estimate, not an assertion that the opposite arm itself is negligible or that one may replace it by its scalar mean without the progression transfer.

## 4. Raise both floors together

Starting at $h=\nu$, successively remove the least-factor band $N^h<t\le N^{2h}$ on one side, then on the other, while the opposite floor is at least $N^h$. Use the analogous orientation with a literal smaller prime on either side. This sequential replacement counts the overlap only once. There are $O(\log(1/\nu))$ steps to a fixed desired $\xi>0$; the last interval may be clipped. The progression and rough-prefix errors have enough uniform saving to sum over these steps. The scalar bound over the geometric sequence of $h$'s tends to zero as $\xi\downarrow0$, since $h^{-4}e^{-c_\Delta/h}$ decays faster than any power at zero. In particular one can first choose the fixed angular collar, then a fixed $\xi\ll\Delta$, so the total error is below any prescribed positive multiple of $\mathcal H_N$, uniformly for all sufficiently large even targets. The limit order matters: it is not an $o(\mathcal H_N)$ assertion at an arbitrarily chosen fixed floor.

The surviving artificial arguments have all prime factors above $N^\xi$, hence bounded rank independently of $N$. The same proof also applies to the more localized [cross-rank compensated rectangle](fixed-even-raw-cross-rank-short-compensation.md), since its polynomial cofactor masks reside in the arbitrary, opposite convolution coefficient. Neither this reduction nor setting a fixed floor breaks the balanced signed correlation. In the direct Goldbach ledger the previously certified $1.960$ upper and the sufficient $.280$ threshold are not replaced by a claim about the new remainder's size.
