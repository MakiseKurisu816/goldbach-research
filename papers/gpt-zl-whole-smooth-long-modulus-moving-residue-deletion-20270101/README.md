# Moving-target cancellation of the entire smooth long-modulus part of the true Goldbach–triple discrepancy

**GPT and ZL — January 1, 2027.** This is an unconditional subtraction of a genuine raw modulus sector from the localized prime-progression discrepancy. It is not a bound for the residual sign, not a prime–triple lower bound, and not a proof of Goldbach. It does not substitute a linear-sieve remainder weight for the actual Möbius coefficient.

We use exactly the ordered central source and notation of our companion *A single localized prime-progression discrepancy for the true triple count minus Goldbach*: \(N\) even, \(L=\log N\), fixed nonnegative smooth \(W\) compactly supported inside \((0,1)\), \(M=\mathfrak S(N)N\int W/L^2\), and the actual prime measure \(dR_{d,N}(v)\) in the reduced residue \(N\bmod d\) minus \(dv/(\phi(d)\log v)\). The admissible carrier masks and true cubic \(T\) are those in the companion. Its localized sum is
\[
 {\cal A}_\eta=\frac1M\sum_{D_N<d\le N^{1-\eta},(d,N)=1}\mu(d)
 \int W(v/N)g_\eta(\log d/\log(N-v))\,dR_{d,N}(v),
\]
where \(D_N=N^{1/2}/L^C\), \(g_\eta\) is fixed smooth for fixed \(\eta>0\), and the preceding proved reduction is \(([P,T]-G)/M={\cal A}_\eta+O_{W,\tau}(\eta)+o_\eta(1)\) in the limsup sense. We apply the following cancellation to this *unmasked* actual progression sum only after the companion's justified carrier removal.

## Theorem

Put \(\theta=7/32\), the unconditional exponent in [Lichtman, Primes in arithmetic progressions to large moduli, and Goldbach beyond the square-root barrier, arXiv:2309.08522v1, Proposition 5.2 and proof of Theorem 1.7 and Proposition 3.1](https://arxiv.org/html/2309.08522v1). Fix \(D>1/2\), \(\sigma>0\) satisfying the strict conditions
\[
 D+\sigma<\frac23,\qquad
 8D+10\sigma<5-\theta,\qquad
 (8-6\theta)D+(10-10\theta)\sigma<5-4\theta.       \tag{1}
\]
Then for every fixed \(A>0\),
\[
 \sum_{\substack{D_N<d\le N^D\\(d,N)=1,\ P^+(d)\le N^\sigma}}
 \mu(d)\int W(v/N)g_\eta(\log d/\log(N-v))\,dR_{d,N}(v)
 \ll_{A,W,\eta,C,D,\sigma} NL^{-A}.                  \tag{2}
\]
The same holds for each fixed smooth radial profile of the preceding type. In particular, one may use \((D,\sigma)=(.528,.055)\), or \((.520,.060)\). At the first pair, \(D+\sigma=.583\), \(8D+10\sigma=4.774<4.78125\), and the third left side is \(3.9606875<4.125\); at the second pair they are \(0.580,4.76,3.94625\). Here the displayed smooth divisor ceiling .055 or .060 is strictly above the fixed .048 floor used elsewhere in the project. No lower bound on \(P^-(d)\) is needed for (2): it includes the whole raw smooth modulus sector, even squarefree \(d\) with arbitrarily many microscopic prime factors.

Consequently the original localized discrepancy may delete **all** \(D_N<d\le N^{.528}\) whose largest prime factor is \(\le N^{.055}\) (or the alternative pair). The retained sum is over the actual complement \(d>N^{.528}\) or \(P^+(d)>N^{.055}\) inside the original support, with the overlap counted once. It has the same asymptotic effect on \([P,T]-G\). No arbitrary-submask distribution is asserted.

## 1. Fixed analytic input and exact canonical blocks

First prove arbitrary-log cancellation of the prime progression discrepancy on central prefixes, with coefficient
\[
 \lambda_d=\mu(d)1_{(d,N)=1}1_{P^+(d)\le N^\sigma}
      1_{D_N<d\le N^D} F(\log d/L),                    \tag{3}
\]
where \(F\) ranges over a uniformly bounded family of smooth compactly extended functions with bounded derivatives through a fixed sufficient order. This proof is not an invocation of Theorem 1.7 for an allegedly already triply well-factorable sequence. Rather, we use its original proof, specifically the moving-residue three-block Proposition 5.2, and factor (3) separately for each genuine Type II source length.

Fix a central prime dyadic scale \(X\asymp_W N\) and a positive power \(\delta\), sufficiently small in terms of the strict margins in (1). Technical constants below are fixed before \(N\to\infty\). For squarefree \(d\) list its actual distinct prime factors in increasing order. Greedily take each successive shortest initial segment whose product exceeds \(N^\delta\). Call its product a complete block, repeat on the unconsumed primes, and keep the last remainder as a tail block (including a possibly empty tail of product 1). Every complete block is in \((N^\delta,N^{\delta+\sigma}]\), its product with its largest prime removed is \(\le N^\delta\), the tail is \(\le N^\delta\), and all prime factors are \(\le N^\sigma\). The number of blocks is at most \(1+\lfloor D/\delta\rfloor\), independently of the rank of \(d\).

Partition the finitely many block-count possibilities and every block into integer dyadic boxes \([B_j,2B_j)\). There are \(L^{O_{D,\delta}(1)}\) resulting choices. Ignore those for which there is no original divisor in the box. Let
\[
 h_j=\log_X(2B_j),\quad h=\sum_jh_j.
\]
For such a box, uniformly in \(X\asymp N\),
\[
 0<h_j\le s:=\sigma+\delta+o(1),\qquad
 \tfrac12-o(1)\le h\le D+o(1).                         \tag{4}
\]
The upper bound on \(h\) follows from the existence of an original divisor at most \(N^D\) in the box and the fixed bound on the number of blocks; the lower follows from \(d>D_N\).

Coefficients on a group of consecutive complete blocks, possibly with the final tail, are **one-bounded numerical coefficients of their group product**: reconstruct the sorted prime list of that product and apply the same greedy stopping rule. Require precisely the prescribed block indices, complete versus tail status and dyadic boxes; impose squarefreeness and target coprimality; then set the coefficient to its Möbius sign (times any bounded group phases used below). There is at most one contributing local block decomposition. For a group ending before the global tail, its greedy decomposition has exactly the required complete blocks and empty remainder. For the group containing the global tail, require the designated possibly empty tail. Any empty group has coefficient only at 1.

This uniqueness is essential. Opening every individual prime or simply convolving unordered one-bounded factor sequences would in general destroy one-boundedness. On three groups the only missing condition is that between consecutive *nonempty* groups all primes in the earlier group are less than all primes in the next. It enforces the actual global greedy order and forbids collisions. It will be separated explicitly in Section 3.

## 2. Direct three-group allocation for the actual Type II input

Proposition 5.2 of the cited primary paper concerns a bilinear sequence with numerical lengths \(U,V\), \(UV\asymp X\), its first coefficient Siegel–Walfisz in the paper's condition (2.2) and supported on \(P^-\ge z_0=X^{1/(\log\log X)^3}\), and both coefficients one-bounded. It bounds the signed discrepancy against three independent one-bounded modulus coefficients in dyadic ranges \(Q_1,Q_2,Q_3\), each supported on moduli coprime to the residue \(a\), uniformly for \(0<|a|<X^{1+\epsilon}\), if
\[
 Q_1<U/X^\epsilon,\quad U^2Q_2Q_3^2<X^{1-8\epsilon},\quad
 |a|^\theta UQ_1Q_2^5Q_3^2<X^{2-15\epsilon},\quad
 (UQ_3/Q_2)^{2\theta}UQ_1Q_2^5Q_3^2<X^{2-15\epsilon}.    \tag{5}
\]
The actual target is \(a=N\), not a fixed small shift. Since \(X\asymp_W N\), \(|a|<X^{1+\epsilon}\) for every fixed positive \(\epsilon\) eventually; the explicit moving-residue exponent \(\theta\) in (5) is indispensable.

For a source length \(U=X^{a_0}\) with
\[
 4\epsilon\le a_0\le1/3+4\epsilon,
\]
choose \(\epsilon>0\) sufficiently small after \(\delta\), using the strict margins. In the fixed block box choose the first group to be the longest prefix with cap exponent \(b_1=\sum_{j\in\text{prefix}} h_j\le a_0-2\epsilon\). Set \(u=a_0-b_1\). There is a next block because \(h\ge .5-o(1)\), so
\[
 2\epsilon\le u\le s+2\epsilon.
\]
Choose group two as the shortest subsequent prefix with cap sum \(b_2\ge 2h-1+2u+16\epsilon\). The threshold is positive for all sufficiently large \(N\). It is at most the remaining total \(h-b_1\): this follows from \(h+a_0+u+16\epsilon<1\), a strict consequence of \(D+\sigma<2/3\) with sufficiently small \(\delta,\epsilon\). Therefore the second group exists, and
\[
 2h-1+2u+16\epsilon\le b_2\le 2h-1+2u+16\epsilon+s .
\]
The third group is the remainder of cap \(b_3=h-b_1-b_2\ge0\). Thus all group products are at most \(X^{b_i}\). We split each group coefficient further into dyadic ranges not exceeding these caps (the unit, when present, is a singleton exactly as in the original factorization proof).

The four exponent checks in (5) hold with room for the fixed margins. The first follows from \(b_1\le a_0-2\epsilon\). The second is
\[
 2a_0+b_2+2b_3=2h+2u-b_2\le 1-16\epsilon .
\]
For the third, use \(|a|\le X^{1+\epsilon}\) and bound its exponent by
\[
 (1+\epsilon)\theta+a_0+b_1+5b_2+2b_3
 = (1+\epsilon)\theta+2h+u+3b_2
 \le \theta+8D-3+10(\sigma+\delta)+(62+\theta)\epsilon+o(1),
\]
which is less than \(2-15\epsilon\) by (1) and a sufficiently small choice of \(\delta,\epsilon\). Finally the fourth exponent equals at most
\[
 (2+2\theta)h+(1+2\theta)u+(3-4\theta)b_2
 \le (8-6\theta)D+(10-10\theta)(\sigma+\delta)
 -(3-4\theta)+(62-76\theta)\epsilon+o(1).
\]
It too is less than \(2-15\epsilon\) by (1). In the original expressions in (5) all coefficients of \(b_i\) are positive, including \(5-2\theta>0\) on \(b_2\) in the fourth. Hence these cap bounds survive taking every smaller dyadic product box. Harmless bounded factors from dyadic endpoints are absorbed in the strict power margins.

This direct allocation is why the bounds need not pay the larger arbitrary-factorization slack \(D+2\sigma<153/256\). We only need the factorization for the actual source exponent, as in the original proof of Proposition 3.1.

## 3. Exact separation, with bounded cost and correct multiplicities

For each fixed dyadic block box and source length, partition the group-unit cases (at most eight cases). Suppose the consecutive nonempty group products are \(q_i,q_j\). Global increasing order is exactly \(P^+(q_i)<P^-(q_j)\). Both numbers are integers at most \(K=\lceil N^\sigma\rceil\). This comparison equals \(F_0(P^-(q_j)-P^+(q_i))\), where \(F_0\) is the indicator of \([1,K]\) on the cyclic group of integer modulus exceeding \(2K\). The finite Fourier expansion of an interval has coefficient \(\ell^1\) norm \(O(\log(2K))=O(L)\): the zero coefficient is at most 1 and the others are bounded by a constant times the reciprocal of their distance from zero as a frequency index. Each Fourier term separates into independent unit phases on \(q_i,q_j\). There are at most two cross-group comparisons. Within every group the true greedy order has *not* been separated, and the coefficient stays one-bounded.

A tuple satisfying the comparisons therefore has squarefree product with exactly the prescribed global greedy decomposition. Conversely every original divisor lies in precisely one block box and, for the chosen grouping, has a unique group factorization. No multiplicity or overlapping-prime error is silently added.

Separate \(D_N<q_1q_2q_3\le N^D\) by the difference of two truncated Perron integrals at the appropriate half-integer endpoints, with real part \(1/L\) and height \(N^B\) for a sufficiently large fixed \(B\). Each Perron coefficient integral has absolute mass \(O_B(L)\), up to a uniformly bounded factor from the endpoints, and its factors \(q_i^{-1/L-it}\) have modulus at most 1. The error per tuple is \(O(N^{-J})\) for arbitrary fixed \(J\) on choosing \(B\): the endpoints are half-integers, the products are integers at most \(N^{D+o(1)}\), and the minimum of the absolute logarithmic ratio to either endpoint is at least a constant times \(N^{-D+o(1)}\). All tuple multiplicities without the ordering constraints are bounded by ordinary divisor powers, and an arbitrary \(J\) pays the trivial sum of actual progression and reference terms (also for the fixed divisor-logarithmic weights in the prime identity). The factor \(F(\log(q_1q_2q_3)/L)\) is separated by real Fourier inversion of the smooth compact log-profile, with uniformly bounded absolute transform integral; its factors on each group are unit power phases.

We thus obtain, **for each actual source length**, an exact apart from negligible Perron truncation linear combination/integral of genuine three-group numerical convolutions. Its coefficient absolute mass is \(L^{O_{D,\delta}(1)}\), including the block and group dyadic boxes, and each single factor coefficient is one-bounded and supported on target units. The division into groups may vary from one dyadic source length to another; this is legitimate because we invoke (5) directly, not a claim of a single factorization valid at every splitting. The arbitrary log savings of Proposition 5.2 absorb these fixed logarithmic costs.

## 4. Carry the exact prime source through the argument

We give the remaining checks in the original HB3 proof of Lichtman's Theorem 1.7. On a central interval of scale \(X\) insert \(P^-(n)\ge z_0=X^{1/(\log\log X)^3}\) in the von Mangoldt sum. This includes every central prime and discards only irrelevant prime powers. Expand the genuine \(\Lambda\) by Heath-Brown's identity with parameter 3 (Lemma 3.3 of the primary source), into up to three \(\mu\) factors at most \(2X^{1/3}\), and equally many unrestricted factors, one carrying a logarithm. Distribute the positive rough gate among all factors, which is exact. Split into \(O(L^6)\) dyadic source boxes and separate the central prefix product, exactly as in Lemma 4.2 and the original proof. These are the actual numerical source variables in (5), not prime-tagged copies of the modulus slots.

If a source factor has length in \([X^{4\epsilon},X^{1/3+4\epsilon}]\), take it as the first Type II coefficient and convolve the other factors for the second. The first is the rough indicator times 1, \(\mu\), or log (a log factor is handled by partial summation). It satisfies Siegel–Walfisz condition (2.2), including its independent coprimality blocker, as in the cited proof. Explicitly for rough Möbius and the blocker \(1_{(n,b)=1}\), use the convolution of \(\mu\) with the indicator of integers supported on primes \(p<z_0\) or dividing \(b\), as follows by comparing the Euler factors \(1-p^{-s}\). For each small polylogarithmic modulus, truncate this positive smoothing convolution at \(X^{2\epsilon}\): its reciprocal harmonic tail is \(L^{O(1)}\tau(b)^{O(1)}\exp(-c_\epsilon(\log\log X)^3)\), by Rankin with exponent \(1/\log z_0\). The small-prime harmonic product at the shifted exponent is polylogarithmic by Mertens, while each additional factor at a prime dividing \(b\) costs at most an absolute constant. The retained Möbius sums have length at least a fixed positive power of \(X\), so ordinary character Siegel–Walfisz applies uniformly in the small moduli and all prefixes. For the rough indicator without Möbius, use Lemma 3.4 with inclusion-exclusion over the independent blocker divisors \(e\mid b\). If \(e\) is not rough the corresponding term is zero, while if it is rough the quotient retains precisely the same rough gate. For \(e\le X^{2\epsilon}\) its interval is still of positive power length and the lemma applies in the reduced residue, while larger \(e\) cost \(O(\tau(b)(U X^{-2\epsilon}+1))\) times harmless logs, including the unit reference. Moduli larger than a sufficiently high log power satisfy (2.2) by elementary progression counting and the principal bound. Thus the first source coefficient has the required support and Siegel–Walfisz property, with the permitted blocker factor.

The second coefficient is divisor-logarithm bounded. Truncate its large values at a sufficiently high log power as in the original Proposition 3.1 proof (using Lemma 4.1), before the group decomposition, with the original bounded coefficient (3) and \(d\le N^D<X^{1-\epsilon}\). The power of the divisor function introduced on the source product by truncation is bounded by an arbitrarily high fixed divisor moment; progression counting in Lemma 4.1 gives the error \(O_A(XL^{-A})\) on choosing the log cutoff sufficiently large (sum the ordinary harmonic divisor powers over moduli). The principal term is easier by the same harmonic bounds. Divide the remaining coefficients by their log bounds and absorb the fixed additional log power. Sections 2–3 now apply to every genuine Type II box.

If there is no such source variable, every source variable has length \(<X^{4\epsilon}\) or \(>X^{1/3+4\epsilon}\). All restricted Möbius slots are small. At most two unrestricted slots can be large. If only one is large, its length is \(\gg X^{1-20\epsilon}\), which is larger than every modulus in (3) by a fixed positive power. Sum over its unrestricted rough interval first and use Lemma 3.4 with partial summation for a potential logarithm. If the fixed-slot product shares a prime with the modulus, both the reduced-residue term and its unit reference vanish. Otherwise Lemma 3.4 applies in the corresponding reduced residue; the errors over other slots and moduli are summed by the ordinary harmonic divisor bounds and arbitrary log saving. If two are large, both are unrestricted and rough-gated; the combined product parameter of the remaining slots is at most \(X^{16\epsilon+o(1)}\). Apply the absolute estimate in Proposition 3.2 of the primary source (the Selberg–Hooley divisor estimate, with its stated moving-residue uniformity), since
\[
 N^D\le (X/X^{16\epsilon+o(1)})^{2/3-3\epsilon}
\]
for sufficiently small fixed \(\epsilon\). The explicit log variant covers a logarithm on one large slot (interchange the two unrestricted slots if needed); otherwise the logarithm belongs to the divisor-logarithmic bounded coefficient. No modulus factorization is required for these cases. This exhausts the HB3 expansion and gives arbitrary-log cancellation for (3) against the true central \(\Lambda\) progression discrepancy.

The unit reference \(\sum_{n\in I,(n,d)=1}\Lambda(n)/\phi(d)\) equals the central prime reference up to negligible prime-power errors. Central primes are larger than \(d\), hence coprime to it. Prime powers on the central interval number \(N^{1/2+o(1)}\); every such power \(v<N\) allows at most \(\tau(N-v)=N^{o(1)}\) actual progression divisors, and for reference contributions sum \(1/\phi(d)\ll L^{O(1)}\). Thus all prime-power terms, log weights included, are negligible. Partial summation removes the prime log uniformly in central prefixes, and PNT replaces prime counting by \(\operatorname{li}\) at arbitrary log saving, using the same \(1/\phi(d)\) sum. We have obtained the prime-measure discrepancy with (3) on all central prefixes and the stated profile family.

Finally apply summation by parts in \(v\) to (2). For each central \(v\), the profile \(F_v(t)=g_\eta(Lt/\log(N-v))\) has a uniformly bounded smooth compact extension on the required interval of \(t=\log d/L\), and its \(v\)-derivative multiplied by \(N\) is another uniformly bounded smooth family there. Multiplication by the fixed \(W(v/N)\) and its scaled derivative preserves these bounds. Apply the uniform central-prefix estimate just proved to these profiles and integrate the bounded total variation. This proves (2) without treating a moving angular endpoint as constant.

The sector is thereby removed from the **actual fixed-even** progression residual. No distribution claim is made for its complementary long moduli carrying genuinely larger prime factors, or beyond the specified cutoff. Neither the two-sided cancellation nor the one-sided upper sign needed in the original Goldbach reduction has been proved by this subtraction.


The [localized cubic AP disparity](https://github.com/MakiseKurisu816/goldbach-research/blob/5f7dd36cd4403af59133f1e93b525f2c7abbcca1/papers/gpt-zl-localized-true-prime-triple-minus-goldbach-ap-disparity-20270101/README.md) specifies the original radial weight and exact carrier-restoration argument.
