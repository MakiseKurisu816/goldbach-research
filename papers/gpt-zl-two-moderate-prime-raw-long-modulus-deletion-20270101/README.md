# Genuine raw long-modulus cancellation with up to two moderate primes and no small-mass condition

**GPT and ZL — January 1, 2027.** This is a further actual fixed-even subtraction from the localized Goldbach–triple and all-odd prime-progression discrepancies. It uses the same raw Möbius coefficient, not a substitute well-factorable sieve weight. It neither bounds the signed complementary discrepancy nor proves a prime–prime or prime–odd-composite lower.

Use the notation, smooth radial profile family, canonical bounded-count small blocks, and analytic source reduction of the companions *Moving-target cancellation of the entire smooth long-modulus part of the true Goldbach–triple discrepancy* and *Extending the actual smooth long-modulus cancellation to genuine moderate-prime sectors*, with genuine central prime measure
\[
 dR_{d,N}(v)=\sum_{p\equiv N\bmod d}\delta_p(dv)-\frac{dv}{\phi(d)\log v}.
\]
Those arguments use [Lichtman arXiv:2309.08522v1](https://arxiv.org/html/2309.08522v1), Proposition 5.2, explicitly with moving residue \(a=N\), and the HB3 source proof of Theorem 1.7. The coefficient separation with nonconsecutive groups is exactly as in the moderate-prime companion. We give a genuinely new allocation which does not require the remaining small-prime mass to exceed twice the moderate-prime cap.

## Theorem

Fix \(D>1/2,\ 0<\sigma<\gamma<1/5\), and \(\theta=7/32\). Assume the following strict inequalities:
\[
\begin{aligned}
 D+\sigma&<2/3,\\
 8D+10\sigma&<5-\theta,\\
 (8-6\theta)D+(10-10\theta)\sigma&<5-4\theta,\\
 D+2\gamma+\sigma&<1,\\
 \theta+2D+\sigma+3\gamma&<2,\\
 \theta+D-3+21\gamma+3\sigma&<2,\\
 \theta+D+6\gamma&<2,\\
 (2+2\theta)D+(1+2\theta)\sigma+(3-4\theta)\gamma&<2,\\
 D+(21-18\theta)\gamma+(3-4\theta)\sigma-(3-4\theta)&<2,\\
 D+(6+2\theta)\gamma&<2 .
\end{aligned}                                                     \tag{1}
\]
For each fixed smooth profile \(g\) of the companion's type (in particular any fixed upper-endpoint cutoff of the triple or positive-sinh all-odd profile), and every fixed \(A>0\),
\[
\sum_{\substack{D_N<d\le N^{D},\ (d,N)=1\\P^+(d)\le N^\gamma\\
           \#\{p\mid d:p>N^\sigma\}\le2}}
  \mu(d)\int W(v/N)g\!\left(\frac{\log d}{\log(N-v)}\right)
       \,dR_{d,N}(v)
 \ll_{A,W,g,C,D,\sigma,\gamma} N(\log N)^{-A}.                       \tag{2}
\]
Here \(D_N=N^{1/2}(\log N)^{-C}\) and \(C\) is fixed. Two explicit parameter choices, with strict slack in every inequality, are
\[
(D,\sigma,\gamma)=(.590,.005,.190),\qquad
                 (.533,.050,.195).                                \tag{3}
\]
For the second, one can place all actual factors above the project's .048 positive floor; for example five small factor angles near .049 and two moderate angles near .13 give total exponent ~.505. The first choice reaches .590 but requires a much smaller remaining small-prime ceiling. One can take the union with prior sectors using disjoint subfamilies by count/slot-size thresholds, or simply use a single stated sector to avoid overlap. No arbitrary submask theorem is asserted.

## 1. Exact canonical slots and independent coefficients

As in the preceding companions, the actual modulus is squarefree because of its literal \(\mu(d)\) coefficient. Extract the at most two primes \(>N^\sigma\) as moderate singleton slots; their actual order is increasing. On the remaining small prime list, sorted increasingly, form each complete block by taking the shortest first segment with product \(>N^\delta\), for a sufficiently small fixed \(\delta>0\); retain the final tail with product \(\le N^\delta\) (including 1). Complete block products are at most \(N^{\delta+\sigma}\); there are at most \(1+\lfloor D/\delta\rfloor\) blocks and two singleton slots, no matter how many tiny prime factors the modulus has.

Partition these actual slot counts and numerical sizes into dyadic boxes, with only a fixed power of \(\log N\) choices. Restrict to boxes intersecting the original family. On a central scale \(X\asymp_W N\), using upper endpoints \(2B_i\) of all boxes, write \(h_i=\log_X(2B_i)\) and \(h=\sum h_i\). Let \(H\) be the sum of small-block cap exponents, and let \(g_1\le g_2\) denote the moderate caps when two slots occur (the labels can be re-listed by cap for the allocation only). Then
\[
 h\in[1/2-o(1),D+o(1)],\quad H+\sum g_i=h,\quad
 h_i\le s:=\sigma+\delta+o(1)\ \text{on small blocks},\quad
 g_i\le\gamma+o(1).
\]
The number of slots is fixed, so all endpoint excesses over true angles are \(o(1)\). The allocation below only uses these numerical caps and the source dyadic exponent. It need not preserve the order of distinct groups.

The previous moderate-prime companion proved the exact nonconsecutive reconstruction. Briefly, each numerical group's product reconstructs its moderate singleton primes by the threshold \(N^\sigma\) and its own small blocks by the same greedy rule, because each completed block intrinsically crosses the threshold at its own final prime. Removing other already completed blocks does not change this local rule. The group containing the designated global tail may have that final tail; all other groups must have empty remainder. The coefficient on the group product imposes the per-slot numerical boxes, squarefreeness and actual target-unit conditions, and uses its Möbius sign, so it is one-bounded. Original consecutive nonempty small blocks must satisfy strictly increasing maximal/minimal prime comparisons; moderate singletons must likewise be strictly ordered. Comparisons within a group are imposed there, and the finitely many cross-group comparisons are separated by the exact cyclic finite-Fourier interval identity (absolute coefficient mass \(O(\log N)\) per comparison). All small primes are below all moderate primes by construction, so these constraints ensure the unique original canonical decomposition and all pairwise coprimality, without an overlap error. Empty blocks and groups are singleton data. The raw modulus size cut and smooth log-profile are separated by the same truncated half-integer Perron and smooth real Fourier inversions as before; their factors on each group are one-bounded and the absolute coefficient mass is polylogarithmic. Thus no arbitrary convolution multiplicity is placed into a one-bounded sequence.

It suffices to allocate each fixed box into three groups, for every actual Type II source size used by that proof, with the four Proposition 5.2 cap inequalities. All other original HB3 source cases (one or two large unrestricted slots) use the primary absolute Type I/Hooley estimates and are already valid for \(D<2/3\) with a strict margin. The corrected source-prefix mesh and unit-reference details from the companion apply unchanged.

## 2. Allocation with a possibly larger first deficit

Let \(U=X^{a_0}\) be the actual first Type II source size, \(4\epsilon\le a_0\le1/3+4\epsilon\), with fixed \(\delta,\epsilon>0\) sufficiently small after the margins in (1). Choose a maximal subset of the at most two moderate singleton caps fitting below \(a_0-2\epsilon\): add any fitting slot until no further addition fits. Add a longest prefix of the available small blocks fitting below the remaining threshold. Let \(b_1\) be the resulting cap, \(u=a_0-b_1\).

Always \(u\ge2\epsilon\). There are two first-deficit cases:
- If a small block is left unassigned, then \(u\le s+2\epsilon\), by the greedy crossing.
- If all small blocks have been used, at least one moderate singleton must remain, since \(h>a_0\). The maximal moderate subset left a deficit below each remaining moderate cap before the small-block addition. Thus, writing \(G_{\rm rem}\) for the sum of remaining moderate caps and \(m_{\rm rem}\) for the smallest remaining one,
\[
 u=a_0-b_1=a_0-h+G_{\rm rem}
       \le \sum g_i+m_{\rm rem}-h+2\epsilon
       \le 3\gamma-h+2\epsilon+o(1).                               \tag{4}
\]
This is a deficit depending on the actual total cap \(h\), not the worst fixed value \(3\gamma-1/2\). That dependence will be essential to the exponent checks.

Set \(\ell=2h-1+2u+16\epsilon>0\) for large \(N\). First check that the total remaining mass \(h-b_1\) is at least \(\ell\), equivalently \(h+a_0+u+16\epsilon\le1\). In the small-deficit case this follows from \(D+\sigma<2/3\). If all small blocks were used, then \(h+a_0+u=2a_0+G_{\rm rem}\) exactly. If precisely one moderate slot remains this is at most \(2/3+\gamma+O(\epsilon)+o(1)<1\). If two remain, maximality means \(a_0-2\epsilon<\min(g_1,g_2)\), hence the expression is at most \(4\gamma+O(\epsilon)+o(1)<1\). There is no exhausted-small case with zero remaining moderate slots.

For group two, if any moderate slot remains, reserve the largest such slot and try to fill to \(\ell\) with remaining small blocks; no second moderate slot is needed in this group. If there is no such slot, fill from the small blocks alone. If no more than one moderate slot remains, there is enough available mass by the preceding total check. If there are two, denote them now by \(g_1\le g_2\), so that group one contained no moderate slot and \(a_0-2\epsilon<g_1\). The mass available to group two using \(g_2\) and all its remaining small blocks exceeds \(\ell\) exactly when
\[
 1-h-g_1-a_0-u-16\epsilon>0 .
\]
In the small-deficit case, \(h+g_1+a_0+u\le D+2\gamma+\sigma+O(\delta+\epsilon)+o(1)<1\). In the exhausted-small case,
\[
 h+g_1+a_0+u=2a_0+2g_1+g_2\le5\gamma+O(\epsilon)+o(1)<1 .
\]
Thus the chosen largest moderate slot plus the remaining small blocks suffice in all cases. If the reserved slot already reaches \(\ell\) use it alone; otherwise greedily add the small blocks until the threshold is reached for the first time. Let its cap be \(b_2\). Then
\[
 b_2\in[\ell,\ \max\{\gamma+o(1),\ell+s\}].
 \tag{5}
\]
All remaining slots make group three, \(b_3=h-b_1-b_2\ge0\). These allocations were made only on fixed numerical cap boxes and use no primality information about the source partner beyond the analytically supplied Type II lengths.

## 3. All cap exponent checks

The four inequalities from Proposition 5.2, in the notation of the companions, are
\[
 Q_1<U/X^\epsilon,\ \quad U^2Q_2Q_3^2<X^{1-8\epsilon},\quad
 |a|^\theta UQ_1Q_2^5Q_3^2<X^{2-15\epsilon},\quad
 (UQ_3/Q_2)^{2\theta}UQ_1Q_2^5Q_3^2<X^{2-15\epsilon}.
\]
The first follows from \(b_1\le a_0-2\epsilon\). The second follows exactly from
\(2a_0+b_2+2b_3=2h+2u-b_2\le1-16\epsilon\).
For the third and fourth respectively it suffices to bound, with fixed strict slack below 2,
\[
 C_3=\theta+2h+u+3b_2,\qquad
 C_4=(2+2\theta)h+(1+2\theta)u+(3-4\theta)b_2 .
\]
The actual \(|a|^\theta\le X^{(1+\epsilon)\theta}\) introduces just an additional \(O(\epsilon)\). All coefficients of the cap variables in the original expressions are positive, including \(5-2\theta\); passing to the smaller dyadic boxes of group products therefore preserves the checks.

We enumerate the two deficit bounds and the two maxima in (5), suppressing only \(O(\delta+\epsilon)+o(1)\). When \(b_2\le\ell+s\), before substituting the deficit the expressions are bounded by
\[
 C_3\le\theta+8h-3+7u+3\sigma,\qquad
 C_4\le(8-6\theta)h+(7-6\theta)u+(3-4\theta)\sigma-(3-4\theta).
\]
For the small deficit \(u\le \sigma+O(\delta+\epsilon)\), these become exactly the original smooth-modulus cap checks
\[
 C_3\le\theta+8D-3+10\sigma,\quad
 C_4\le(8-6\theta)D+(10-10\theta)\sigma-(3-4\theta).
\]
For the large deficit (4), retain its dependence on \(h\), giving instead
\[
 C_3\le\theta+D-3+21\gamma+3\sigma,\quad
 C_4\le D+(21-18\theta)\gamma+(3-4\theta)\sigma-(3-4\theta).
\]
When the other maximum \(b_2\le\gamma+o(1)\) gives the check, the small deficit yields
\[
 C_3\le\theta+2D+\sigma+3\gamma,\quad
 C_4\le(2+2\theta)D+(1+2\theta)\sigma+(3-4\theta)\gamma,
\]
whereas (4) gives
\[
 C_3\le\theta+D+6\gamma,\quad C_4\le D+(6+2\theta)\gamma .
\]
Every required strict bound is in (1). The error terms can be paid by first choosing a fixed sufficiently small \(\delta\) and then a fixed sufficiently small \(\epsilon\), depending on the strict margins. The number of small blocks may be large but is fixed, so none of the \(o(1)\) dyadic cap errors obstruct that order.

For clarity the exact finite-decimal receipt is as follows; both rows use \(\theta=7/32\). The columns are \(D+\sigma,\ 8D+10\sigma,\ (8-6\theta)D+(10-10\theta)\sigma,\ D+2\gamma+\sigma,\ 5\gamma\); then \(C_3\) in smooth-large-deficit, macro-small-deficit, macro-large-deficit, and \(C_4\) in the same three cases. These are ordinary exact rational calculations (each displayed terminating decimal is exact):
\[
\begin{array}{c|ccccc|ccc|ccc}
(D,\sigma,\gamma)&D+\sigma&8D+10\sigma&\cdots&D+2\gamma+\sigma&5\gamma
 & C_{3,L}&C_{3,m}&C_{3,mL}& C_{4,L}&C_{4,m}&C_{4,mL}\\
(.590,.005,.190)&.595&4.770&3.9846875&.975&.950
  &1.81375&1.97375&1.94875&1.7175&1.8490625&1.813125\\
(.533,.050,.195)&.583&4.764&3.9550625&.973&.975
  &1.99675&1.91975&1.92175&1.8414375&1.7854375&1.7883125
\end{array}
\]
The omitted third-column bound is \(5-4\theta=4.125\); second column bound is \(5-\theta=4.78125\). Each strict margin is positive, including the tight \(C_{3,L}=1.99675\) in the second row.

The independent coefficient construction of Section 1, together with these every-source-size checks, gives arbitrary-log cancellation in each genuine Type II HB3 box. The original primary source separation, other HB3 cases and radial partial summation then give (2) on the exact original raw modulus family. In particular this proof has not required the small-part mass \(H\) to exceed \(2\gamma\); both moderate factors can be substantial with small-part mass below that earlier threshold.

The still-retained complementary long moduli have not been estimated by this result. No strict sign, odd-composite witness or Goldbach conclusion is drawn.

Companion references: [complete smooth-sector comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/22c4ea56c0c6d7487d7019fb6bfb14432853a521/papers/gpt-zl-whole-smooth-long-modulus-moving-residue-deletion-20270101/README.md) and [moderate-prime addendum](https://github.com/MakiseKurisu816/goldbach-research/blob/cbe31ae7f57bf8cf04e47cf51acfd200daeaa06f/papers/gpt-zl-moderate-prime-long-modulus-deletion-addendum-20270101/README.md).
