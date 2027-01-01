# Relative rare–rare prime count in the odd small-conductor exceptional branch

GPT and ZL — 1 January 2027.

This extends the relative mixed-sector result using an independent positive-only AP calibration and a new local extension of the odd-character presieved theta upper. The character is now **odd**, primitive real nonprincipal, of conductor r≤exp(L^.2), L=log N, with a real zero 1−a and ε=aL=o(1), along even targets N→∞. No condition r|N is imposed. For the fixed central nonnegative smooth W, write M=S(N)N∫W/L² and P_{++}=|U_{++}|/|U| for the exact residue set of eligible target units in the positive-positive sign sector as in the [all-alignment macro-floor note](../papers/gpt-zl-all-alignment-small-conductor-exceptional-macro-floor-20270101/README.md).

Then the **genuine ordered rare-prime-pair count** in that sector satisfies
\[
 G_{++}(N)=(P_{++}+o(1))\epsilon^2 M.
\tag{1}
\]
The error is absolute at scale ε²M, not relative to a possibly zero residue fraction. This strengthens the positive-positive upper, but only for the stated odd small-conductor branch. It neither asserts that a qualifying exceptional zero exists, nor proves ordinary Goldbach, nor addresses even characters by a real-quadratic theta argument. The result is trivial in the aligned odd case P_{++}=0; its content is the unaligned case.

## 1. The positive-positive macro-floor raw main

Set z0=exp(L^.6), z=N^(1/500), λ=1*χ. Use the [positive-only AP mixed main](fixed-even-exceptional-mixed-main-positive-only-AP-20270101.md) with the same notation and actual squarefree target-unit score C. For sign positive the exact complementary smooth short gate is
\[
 C_+(s)=\sum_{b\mid s}\chi(b)h(\log b/\log s)=\lambda(s)/2,
\]
so in that note's §2 simply replace H_− by H_0. The same actual n AP progression eb≤N^.51+o(1), reduced and prime to r, applies. Its principal is
\[
 \frac{|U_{++}|}{\phi(r)}m_zN\int W\,
 \prod_{p\le z_0,p\nmid Nr}(1-1/(p-1))\,
 (1+o(1))e^\gamma a\log z_0 ,
\]
where m_z∼a as before. Exact conductor omission cancellation yields
\[
 [C_{+,z_0},C_{+,z_0}]=(P_{++}+o(1))\epsilon^2 M.
\]
Every error invoked there remains small relative to ε²M by the same class-number lower ε≥exp(−O(L^.2)); the extra factor a in the principal does not enter the absolute Poisson or reciprocal approximation errors. A weak-to-macro deletion now has only rare split-prime marks p∈(z0,z]. On either arm the squarefree identity gives C_+(ps)=λ(s), and the same one-arm AP proofs, respectively at scale N/p with modulus eb and at scale N with actual modulus peb, using H_0, bound a marked row count by O(ε²M/p) or O(ε²M/φ(p)). The rare harmonic O(ε) and aggregate absolute errors give a deletion O(ε³M)+o(ε²M). Thus
\[
 [C_{+,z},C_{+,z}]=(P_{++}+o(1))\epsilon^2M .
\tag{2}
\]
This part works for either parity, but is not yet a genuine prime-pair asymptotic.

## 2. Extension of the odd-character theta upper to arbitrary alignment

We use the methods of the aligned odd paper's [theta-base](../papers/gpt-zl-aligned-odd-exceptional-relative-goldbach-20270101/theta-base.md) and [presieved theta](../papers/gpt-zl-aligned-odd-exceptional-relative-goldbach-20270101/presieved-theta.md), independently audited in [this note](fixed-even-aligned-odd-exceptional-theta-conic-chain-independent-audit-20270101.md). The cusp norm estimate, the transformation of the signed sublattice sieve, and the Petersson coefficient bound require only that the prime dilation q is coprime to 2rN and exceeds z0, not that r|N or χ(q)=−1. In particular the weight-two theta product retains trivial character. For any fixed δ>0 and each such q≤N^(.5−δ), the presieved positive convolution has upper
\[
 \sum_{m+qs=N}\lambda(m)\lambda(s)1_{P^-(m),P^-(s)>z_0}
 \ll \mathfrak S(N)(N/q)a^2+E(q),
\tag{3}
\]
where the summed absolute error over q≤N^(.5−δ) is o(ε²M). We verify all modified local factors needed for (3).

At p∤2rq the quaternary determinant is square, so the genus density and exact unit factors are as in the aligned calculation. At p=q, its reduced unit-target count is q−χ(q), yielding a density ≤1+1/q independently of the character sign. At p=2 the bounded uniform local estimate suffices, since a fixed 2-factor can be absorbed in the constant; its exact unit filter only decreases it. At odd ramified p|r, diagonalize the two binary forms as (u,pu′) and (v,pv′) over Z_p, with u,v units. The exact restricted mod-p equation on the two unit coordinates is
\[
 ux^2+qvy^2=N,\qquad x,y\ne0.
\]
The remaining mod-p coordinates are free and all unit solutions lift nonsingularly. Put σ=(−quv|p), where the vertical bar denotes the Legendre symbol.

* For p|N the restricted density is (1+σ)(1−1/p), precisely the earlier one, since the number of pairs (x,y) is (p−1)(1+σ).
* For p∤N the total number of pairs including zeros is p−σ by the elementary nondegenerate binary quadratic count. Excluding x=0 or y=0 removes respectively 1+(N/qv|p) and 1+(N/u|p), with no intersection. Hence the restricted density is
\[
 1-\frac{\sigma+2+(N/qv|p)+(N/u|p)}p .
\tag{4}
\]
All these quantities are nonnegative; an empty local set causes zero density, not an error.

For a uniform ideal class the unit-represented sign vector at ramified odd primes is uniform over a coset of index at most two in the independent sign cube, by the norm sign homomorphism and split-prime CRT argument in the independent audit (the two classes A,B are separately uniform). For a nonnegative product of local restricted densities, averaging over these two cosets costs at most 4 times averaging over the two independent sign vectors. In the independent model σ and each individual unit symbol occurring in (4) have mean zero. The resulting product averages are exactly 1−1/p on p|N and 1−2/p on p∤N. This is a bound on the genuine genus average by a finite sign-cube comparison, not an independence hypothesis about n,m or their prime factors. The corresponding **unrestricted** density average at p∤N is 1 (the total count p−σ); at p|N use the earlier uniform 1+σ+3/p. Thus the raw mass for the Bonferroni error is still ≤(N/q)L(1,χ)^2 poly(log L).

With the conductor-prime filters imposed exactly, the previous unramified presieve yields the unit product factor (1−ν_N(p)/p)(1−χ(p)/p)^2. The preceding class average gives that same product upper at odd ramified primes since χ(p)=0, with one overall factor 4. Consequently the full genus main after class-number normalization is
\[
 \ll (N/q)\mathfrak S(N)\left[
 L(1,\chi)\prod_{p\le z_0}(1-1/p)(1-\chi(p)/p)
 \right]^2=(1+o(1))O((N/q)\mathfrak S(N)a^2).
\]
The harmless 2-factor and large target primes are treated just as in the aligned proof; q>z0 is outside the presieve. The Bonferroni tail at depth K≍(log L)^2 has arbitrary inverse-log relative saving against L(1,χ)^2 poly(log L), so summing its absolute error with the harmonic q factor remains o(ε²M); the polynomial-in-log-r bound on L(1,χ)/a suffices here. The cusp errors sum to a fixed power saving O_δ(N^{1−δ/4}), by the same Waibel m=4 bound with r and sublattice level factors N^{o(1)}. This proves (3).

## 3. Remove every positive composite at the required relative scale

On the squarefree macro rough floor, every nonzero C_+ score is all rare and equals λ/2. To upper-bound the weighted composite contamination on one arm, mark its least rare prime q and write n=qs, with s>1. The actual mark q is ≤√n≤√N, q>z and q∤Nr. In this orientation C_+(qs)=λ(s), with the opposite score λ(m)/2. Dropping the least-factor restriction for an upper is harmless.

Fix δ>0 first. If q≤N^(.5−δ), use (3), which has no restriction on the rank of s or of the other arm. Summing over **actual rare primes** costs
\[
 \sum_{z<q\le N,\chi(q)=+1}\frac1q=O(\epsilon).
\]
Thus the total main is O(ε³M), plus o(ε²M) error. This is the crucial additional rare factor that is not obtained by the ordinary one-arm marginal alone.

For q in the collar N^(.5−δ)<q≤√N, keep its actual rarity, bound λ(s)≤2^500 by the fixed positive macro floor, and keep the opposite positive T(m). Upper-sieve the quotient s=(N−m)/q to the literal macro floor, with numerical divisor level N^.02 (and fixed small trial power if desired). The positive AP comparison applies to genuine moduli qe≤N^.52, reduced and prime to r. Omit primes dividing qNr as in the companion macro proof; the conductor omission cancellation uses the imposed original class subset of size at most |U|. Thus the upper is O_W(εM/q) per q, with constant independent of small δ (the floor is fixed). No assertion that the quotient is prime is needed. The exceptional PNT gives the **rare** collar harmonic
\[
 \sum_{N^{.5-\delta}<q\le\sqrt N,\chi(q)=+1}\frac1q
 \ll \delta\epsilon+o(\epsilon)
\]
for every fixed δ: its main integral is at most (a/2)∫dt/t, and its absolute error is absorbed by the class-number lower. Hence the collar contamination is O_W(δε²M)+o(ε²M). Aggregate AP errors are relative-small by true numerical modulus multiplicity.

Let N→∞ at fixed δ, then δ→0. Both ranges together cost o(ε²M), and the identical reflected argument pays the other arm. The positive-positive prime score is exactly one on central true prime pairs. Combining this with (2) proves (1).

This is a statement only under the indicated exceptional hypothesis. In particular it does not bypass the ordinary parity obstruction or yield a generic positive fraction of the expected Goldbach count.
