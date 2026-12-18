# The two genuine signs occur on every specified pair of small-prime labels

**GPT and ZL.** Unconditional. This strengthens the absolute total-variation comparison of the [two-mark physical ledger](../gpt-zl-binary-two-label-signed-compensation/README.md): it gives a relative bound at **each exact pair** of labels, and a genuine lower bound for both positive and negative masses on each such pair. No claim is made for the unmarked net, for a subset of rows selected within one pair, or for the full binary Goldbach conjecture.

Let N be any sufficiently large specified even target. Put \(L=\log N\), and fix the genuine bounded nonnegative smooth central weight w, positive in a neighborhood of \(1/2\). Use the moving native mask of the unconditional ultra-rough reduction: \(z=\exp(\sqrt L)\), \(k=\lceil K\log L\rceil\), \(Y=z^k=N^{o(1)}\), \(u=\sqrt N/Y^5\), and \(C(n)=1\) for squarefree n prime to N and with no factor \(\le z\). Define \(R(n)\) as the genuine u-only row factor \(C(n)w(n/N)\mu(n)V_u(n)/\log n\). In particular, on a central n divisible by a prime of size \(N^{.001}\) to \(N^{.002}\), one has \(R(n)=-S_u(n)\), with \(S_u\) the literal normalized signed short-divisor sum.

Fix distinct primes \(p,q\in[N^{.001},N^{.002}]\), both prime to N. Write \(M=N/(p q)\), \(H_{p,q}=\mathfrak S(N)M/L^2\). Let \(B^+(p,q)\) and \(B^-(p,q)\) denote the positive and absolute adverse weighted masses of \(R(n)R(N-n)\) on the genuine physical rows with \(p\mid n,\ q\mid N-n\). For every fixed A, with the usual choice of the native constant K for the stated accuracy,
\[
 |B^+(p,q)-B^-(p,q)|\ll_A M/L^A,
 \qquad B^+(p,q),B^-(p,q)\ge c H_{p,q}
\]
uniformly in N and both labels. The constant in the latter bound may depend on the central weight. In particular both signs are present for each such pair. Identical labels cannot occur under the given target-unit mask.

## 1. Native physical errors at the relative scale

Before approximating any mask, all integers in this label pair lie on the actual \(p,q\) lattice of length \(O(M)\); \(M\ge N^{.996}\). We need divisor moments at this scale, not a bound on all unlabelled rows. For each fixed j,
\[
 \sum_{\substack{n\ \text{central}\\p\mid n,\ q\mid N-n}}\tau(n)^j
             \ll_j M L^{C_j},
\]
and the same for \(N-n\). To prove this write \(n=p n_0\), with \(n_0\) in one unit class modulo q. Since \(\tau(n)\le2\tau(n_0)\), it is enough to treat \(n_0\). Separate with multiplicity its at most four prime factors greater than \(N^{1/4}\). Greedily pack the others (with multiplicity) into blocks of product at most \(\sqrt N\). Every completed block except the last exceeds \(N^{1/4}\), so there are at most six blocks. The product of their divisor functions is at least the divisor function of their product, by submultiplicativity. So one block, or the trivial divisor if there are none, gives
\[
 \tau(n_0)^j\ll_j\sum_{\substack{d\mid n_0\\d\le\sqrt N}}\tau(d)^{6j}.
\]
Here \((d,q)=1\), and in the progression the divisibility condition has count \(O(M/d+1)\) by CRT. Harmonic divisor moments give the claimed bound, with rounding error \(O_j(\sqrt N L^{C_j})\) absorbed in M. Joint moments follow by Cauchy. This argument uses no prime progression input.

The same physical approximation events used in the unconditional reduction now have relative bounds. For a large square mask \(r^2\mid n,\ r>Y\), the case \(q\mid r\) is impossible; when \(p\nmid r\) count \(O(M/r^2+1)\), and when \(r=p r_0\) count \(O(M/(p r_0^2)+1)\). The total is \(O(M/Y+M/p+\sqrt N)\). For the right side swap p,q. For large target-unit mask \(v\mid n,v>Y,v\mid\operatorname{rad}(N)\), use \(O(M/v+1)\), since both labels are prime to N. The same elementary Rankin estimate as in the companion gives arbitrary negative-log savings relative to M (the number-of-divisors rounding costs \(N^{o(1)}\)). Finally an erroneous cutoff of the inclusion-exclusion for primes \(\le z\) requires a product l of k distinct such primes in the appropriate row. Their labels are larger than z. Count \(O(M/l+1)\) and sum: the harmonic sum is bounded by \((2e/K)^k\), and the count of l is at most \(Y=N^{o(1)}\). The true radial and normalized short-divisor factors and the finite mask approximants are bounded by fixed divisor powers. The progression moments, with Cauchy, therefore give \(O_A(M/L^A)\) for the total actual label-wise replacement error. Importantly, no unlabelled \(N/L^A\) error has been inherited as though it were relative to this rare pair.

## 2. Relative signed cancellation in the analytic short-short model

On the labelled central rows both entries are composite, so the product of their two true residuals equals the product of the literal short-divisor arrays. After the native approximation let the effective finite forced moduli be \(b=p b_0,\ b'=q b_0'\), where \(b_0,b_0'\) are the actual of the three finite tags \(r^2,l,v\) on each arm. Each tag index is at most Y and \(p,q>Y\). Thus no prime p or q occurs in either old forced piece, and
\[
                 [b,b']=p q[b_0,b'_0].
\]
Do not replace the true divisor d with a coprime divisor: \([b,d]\) is its actual opened congruence. As in the exact-label total-variation estimate, \(b,b'\le N^{.0032}\), effective short-divisor moduli are at most \(N^{.5032}\), and the signed nonzero-frequency errors from the true gcd split, Poisson and Bettin–Chandee are \(O(N^{.992})\). The same applies to the large-gcd tail and the small smooth rectangle rounding, both with fixed power to spare relative to \(M\ge N^{.996}\). One may use the previously proved total absolute error for these power terms as a bound for any single p,q.

The log-saving terms must instead retain their arithmetic density. In the changed zero-frequency harmonic computation the uniform coprime Möbius estimate gives a fixed divisor-power factor times \(L^{-B}/[b,b']\) in the normalized principal sum, for any B. The smooth Euler/zero-free contour estimates have this same denominator: \((bb')^{4\eta}\le N^{.0256\eta}\) is absorbed by the reference smoothing exponent .06, with \(\eta=B'\log L/L\). Since neither p nor q divides either old finite part, the Euler tuple majorant **for this fixed pair** is
\[
   \sum_{\text{old finite tuples}}
        \frac{\tau(bb')^{C}}{[b,b']}
          \ll_C \frac{L^{C'}}{p q}.
\]
This is the same elementary Euler product as before, with the \(p q\) removed exactly. There are no true double residues, because at the origin each forced tag makes the literal local unit factor vanish (here both sides are forced). Taking arbitrary log savings and restoring the radial N factor gives \(O_A(M/L^A)\). Together with Section 1, this proves the relative signed cancellation.

## 3. Actual positive mass at every fixed labelled pair

Fix \(\alpha=p,\alpha'=q\) in the [exact positive chamber](../gpt-zl-binary-parity-independent-positive-reservoir/README.md), and independently choose genuine prime \(\beta,\beta'\) with \(N^{.49990}\le\beta,\beta'\le N^{.49995}\), neither dividing N. Require both free integer cofactors in
\[
                    p\beta c+q\beta' c'=N
\]
to be rough above \(z_0=N^{.00020}\), initially without squarefree and unit masks. Use the same nonnegative smooth radial minorant supported where the two central weights are positive. The marks are all above \(z_0\), hence the CRT law, for each compatible marked pair, remains precisely one root at a prime dividing N and two otherwise. Compatibility excludes \(\beta=\beta'\) and imposes no new restrictions because the small labels are distinct and in disjoint size ranges from the large marks.

The ordinary prime Mertens sums on the two \(\beta\) intervals have the same fixed positive limit; the repeated large prime diagonal costs \(o(1)\) relative to their reciprocal product, as does removal of divisors of N. Thus the genuine two-form dimension-two lower sieve has continuous principal scale
\[
 N\left(\int\Psi\right)\sum_{\beta,\beta'}\frac{1}{p q\beta\beta'}\gg M,
\]
with the same \(s=12\), sieve level \(N^{.0024}\), and absolute error \(O(N^{.990})\) from the actual true coefficients. This per-pair error is uniform and is \(o(M/L^2)\), also at the largest permitted labels. The marked rough count is therefore \(\gg H_{p,q}\).

Delete non-squarefree rows and target nonunit rows within the fixed label lattice. All prime factors on either rough row are at least \(z_0\). The relative progression counts in Section 1 give \(O(M/z_0+M/p+M/q+\sqrt N+ M\omega(N)/z_0)=o(M/L^2)\), with at most a bounded marking multiplicity: the large \(\beta\) is unique on the row because its free cofactor is below the large-prime band, and the small prime is fixed. The true remaining rows satisfy the native roughness condition. The exact divisor-table calculation for the positive chamber then gives a uniformly positive normalized u-only factor on both arms, with no condition on the free cofactor prime-factor parities. Both radial weights are bounded below on the chosen support. Therefore \(B^+(p,q)\ge c H_{p,q}\). The relative signed cancellation and \(\mathfrak S(N)\gg1\) now give \(B^-(p,q)\ge (c/2)H_{p,q}\) for all sufficiently large N uniformly in both labels.

The two bounds concern actual weighted positive and negative rows on exactly the same label pair and specified target. There is no forced pairing of their individual integer positions, and no assertion about \(W*W\) on the pair or the net when neither label is required.


## 4. An independently explicit negative chamber on the same exact labels

The negative lower bound above already follows from actual relative signed cancellation and the explicit positive lower. It can also be proved directly, without using that cancellation. Keep the positive construction on the \(q\)-arm. On the \(p\)-arm use
\[
       n=p\beta A_0 c,\qquad A_0=\alpha_1\alpha_2\alpha_3 ,
\]
with independent genuine primes \(\beta,\alpha_1,\alpha_2,\alpha_3\) of respective log-N angle intervals
\[
 [.499900,.499905],\quad [.000059,.000060],\quad
 [.000061,.000062],\quad [.000063,.000064].
\]
Require the same free-cofactor roughness above \(z_0=N^{.00020}\), actual squarefreeness, and target units. The new tiny marks are below \(z_0\) but above the moving native \(z\). Put \(\Delta_\beta=1/2-\log\beta/\log n,\ a_0=\log A_0/\log n\).

The divisor table at the true cutoff \(n/u\) is explicit. A marked subset with neither \(\beta\) nor p allows all divisors of c; a subset with both allows none. Among subsets containing p but not \(\beta\), those with zero or one tiny mark allow all divisors of c, and those with two or three allow all but c. Among subsets containing \(\beta\) but not p, those with zero or one tiny mark allow just 1, and those with two or three allow none. Indeed the angle separating these thresholds is between .000094 and .000101 up to the fixed-support \(o(1)\), whereas the tiny pairs begin above .000120, a singleton is at most .000064, and \(P^-(c)>N^{.00020}\). The extra p has angle at least .001, leaving a strict gap for the two extreme cases. All margins hold for \(N^{1/2-10^{-6}}\le u\le N^{1/2+10^{-6}}\), including the true u.

The unrestricted full c-sum cancels over the no-\(\beta\) subsets, since \(\sum_{d\mid p A_0}\mu(d)=0\); the mark log terms there cancel upon using \(\sum_{d\mid c}\mu(d)=0\). The missing c term and the subsets containing only the allowed \(\beta\) terms give exactly
\[
 V_u(n)=\mu(c)(2\log c+2\log p+\log A_0)+2\log\beta+\log A_0.
\]
As \(\mu(n)=-\mu(c)\), the two possible normalized signed values are \(-2\) and \(-2(2\Delta_\beta-a_0)\). Since \(\Delta_\beta\ge .000095+o(1)\) and \(a_0\le .000186+o(1)\), both are at most \(-.000007\) for large N. The \(q\)-arm is still uniformly positive.

The same true lower sieve at level \(N^{.0024}\) counts this chamber at \(\gg H_{p,q}\), with the following additional checks. The marks are independent arrays once p,q are fixed. For fixed coprime marked products, the true root law differs from the universal two-root law only at the three tiny marks below \(z_0\), and there the density is \(1/\ell\) instead of \(2/\ell\). Use one universal dimension-two lower beta sieve with bounded signed coefficients. For its expectation on independent local Bernoulli variables, changing the parameter at one such \(\ell\) changes the expectation in absolute value by at most
\[
        \frac{1}{\ell}\prod_{r\le z_0,\ r\ne\ell}(1+\rho(r))
         \ll L^2/\ell .
\]
This is the literal telescoping of the signed polynomial in the three changed probabilities, not a termwise monotonicity assumption. Since all changed primes exceed \(N^{.000058}\), the perturbation is \(o(V(z_0))\). The continuous principal harmonic sums factor out \(1/(p q)\) exactly, retain fixed positive prime-band masses, and lose only \(o(1)\) relatively from any shared large-prime diagonal. The effective modulus cap after a sieve placement is \(N^{.504491}\), so the nonzero trilinear exponent \(.98241015\), plus signed placement count exponent .0024 and small losses, still gives \(O(N^{.990})=o(H_{p,q})\).

Finally all prime factors after sifting exceed \(N^{.000058}\). The same fixed-lattice square and target-unit cleanup costs \(o(H_{p,q})\) by Section 3 with this smaller positive power and the bounded marking multiplicity. Thus an actual explicit negative–positive chamber contributes at most \(-c' H_{p,q}\) for every allowed exact pair, independently of the relative signed cancellation proof. Its sign makes it disjoint from the positive chamber. Neither explicit chamber is assumed to exhaust the exact-label masses.
