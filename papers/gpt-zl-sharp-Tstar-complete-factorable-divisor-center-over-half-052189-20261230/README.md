# Whole sharp parity-complement cancellation against complete factorable numerical divisor families above the half-root

GPT and ZL, December 30, 2026. Fix the prescribed even \(N\), central smooth \(W\), and the literal sharp parity-complement
\[
 T_*(n)=1_{(n,N)=1}\mu(n)\sum_{d\mid n}\mu(d)K(\log_n d),\qquad
 K(t)=1_{0\leq t\leq1/2}t(4(1-t)^2-1).
\]
This is the same unpresieved squarefree function as in the [subhalf numerical center](https://github.com/MakiseKurisu816/goldbach-research/blob/fc5262fca247e10acd2fe17953f36c0462283082/papers/gpt-zl-original-p5-sharp-parity-complement-complete-arbitrary-short-divisor-zero-20261230/README.md). No rough condition is added to its true rows. Let \(c^{(i)}_{b_i}\) be independent numerical coefficient arrays bounded by fixed powers of the divisor function, and let
\[
 C(m)=\sum_{b_1\cdots b_s\mid m}\prod_{i=1}^s c^{(i)}_{b_i}.
\]
We prove the complete signed center
\[
                  \sum_n W(n/N) T_*(n) C(N-n)=O_A(NL^{-A})
                  \tag{1}
\]
for every \(A>0\) on the following two genuinely factorable families, separately:
* \(s=5\), actual \(\log_N b_i\) in the fixed intervals of radius \(.00004\) about \((.22,.14,.08,.055,.02)\). The total physical modulus has upper exponent \(.51520\).
* \(s=9\), actual \(\log_N b_i\) in the fixed intervals of radius \(.00001\) about \((.22,.14,.08,.046,.0005,.0015,.004,.008,.0218)\). The total physical modulus has upper exponent \(.52189\).

The answer is about the entire actual signed \(T_*\), not merely a selected decomposition summand on its own arm. The coefficients on \(C\) are not required positive, prime-supported, squarefree, smooth, or independent in the realized arithmetic row; their *numerical factor arrays* are independent. Genuine common prime factors inside the factorization are allowed. These two families are alternative cases, not cumulative gains on a common word. Arbitrarily chosen numerical coefficients of a full modulus in this range are not admitted by the argument.

## 1. Exact same principal before all selections

The exact squarefree opening and real small-\(g\) inclusion-exclusion of the pinned subhalf center are unchanged:
\[
 n=g^2 D A_1,\quad g\le L^H,\quad (g,N)=1,\qquad
 \mu^2(D)1_{(D,gN)=1}\mu(A_1)1_{(A_1,gN)=1}
 K\!\left(\frac{\log(gD)}{\log n}\right).
 \tag{2}
\]
Here \(g^2\) is the actual square divisor from opening \((d,a)=1\); the original squarefree row and its original sign are recovered only after this inclusion-exclusion. The raw \(g>L^H\) tail is \(O_A(NL^{-A})\) by the actual \(g^2\mid n\) sparse row event, shifted divisor moments and a sufficiently large fixed \(H\). Its empirical principal tail is also \(O_A(NL^{-A})\): the same positive one-row divisor moments and the genuine \(\sum_B\tau(B)^C/\varphi(B)\ll L^{O(1)}\) bound apply. The outer \(g\) is summed only over this fixed logarithmic power.

Use the completely analogous finite identity for the blocked Möbius function \(\mu_0=\mu1_{(\cdot,gN)=1}\), \(V_0=1_{(\cdot,gN)=1}\), \(A_0=\mu_0 1_{n\le (2N)^{1/5}}\). Since \(\mu_0*V_0=\mathbf1_{\{1\}}\), identically on actual \(a\le N\),
\[
 \mu_0(a)=\sum_{j=1}^5(-1)^{j-1}\binom5j
           (A_0^{*j}*V_0^{*(j-1)})(a).
 \tag{3}
\]
Indeed \((\mu_0-A_0)^{*5}*V_0^{*5}\) is supported strictly beyond \(2N\); expand this identity and convolve with \(\mu_0\). Thus in every summand of (2)--(3) there are at most ten actual variable factor slots, including \(D\): the bounded squarefree slot \(\mu^2(D)\), small signed slots at most \((2N)^{1/5}\), and genuine unweighted \(V_0\) slots. Keep the actual \(g^2\) multiplier; every variable slot has the \(gN\) unit mask.

We will compare **every** generated numerical rectangle to exactly the same empirical arbitrary-modulus expression. With \(B=b_1\cdots b_s\), discard \((B,N)>1\) from the outset (it gives no actual target-unit pair). The expression for each numerical summand of (2)--(3) is
\[
 \frac1{\varphi(B)}\sum_{\substack{n\ {\rm in\ that\ exact\ summand}\\
                                      (n,B)=1}}
       W(n/N)\,(\text{its actual numerical weight}).
 \tag{4}
\]
Only after all its selected arithmetic transports have been performed do we recombine its full signed convolution (3), the true weight in (2), and the actual \(g\)-inclusion-exclusion. Formula (4) then vanishes to arbitrary logarithmic precision. In fact, at fixed genuine \(g,D,B\) the remaining sum is the ordinary blocked \(\mu(A_1)\) sum with blocker \(gNB\) and the real half-root \(A_1\ge D\) in the compact radial support. Both radial endpoints are of positive power (since \(g\le L^H\) and \(A_1\ge\sqrt n/g\)); the published uniform reciprocal-blocker argument for ordinary additive Möbius sums and Abel gives arbitrary-log cancellation on the genuine interval. The fixed Lipschitz truncation of \(K\) at the root is harmless. Sum the actual reciprocal \(D\) and \(g^2\), and the genuine \(B\)-harmonic. This use of blocked ordinary Möbius cancellation in the *empirical* term has no half-root limitation on \(B\) provided it is of polynomial size. Its proof in the pinned subhalf comparison already gives that precise uniform blocker statement.

All separations below are into fixed log-fine interval rectangles on the genuine numerical slots, on the actual radial variable, and where needed on a slot's extracted two factors. The mesh is sufficiently fine, \(L^{-J}\) relatively; the number of cells is a fixed log power. The weight \(K(\log(gD)/\log n)\) is globally Lipschitz with the written zero extension and vanishes at the true midpoint, so it can be approximated uniformly (not moved to an artificial root). A frozen product gate on a positive-power slot with moving endpoint has a collar of relative width \(O(L^{-J})\): at a fixed small factor \(u\) the number of the other factors in the collar is \(O(Y L^{-J}/u+1)\) when the true product scale is \(Y\). Multiply by the actual harmonic over the remaining slots. All such split positive-power slots below are bounded below by a fixed power, and the small factors are subpower; thus the floor error here is power-small. For the \(D=s_0^2 u\) case below the factor \(s_0\) is only log-sized. There is no need to approximate a hard support on a short unit or tiny signed slot: retain its original literal interval. Original continuous weight errors and true collars are \(O_A(NL^{-A})\) by shifted divisor moments, and the empirical versions by one-row divisor moments and the full \(B\) harmonic. These statements also permit fixed numerical angular multipliers with bounded variation within a common radial piece of the subsequent application. After transport restore the exact same original multiplier in (4).

## 2. The genuinely long free-slot or squarefree-density branch

For the five-factor example choose a long-slot threshold \(\kappa=.47190\); for the nine-factor example choose \(\kappa=.47635\). If any individual \(V_0\) slot or \(D\) has log exponent at least \(\kappa\) in a log-fine rectangle, select one by a fixed priority order on its genuine numerical labels. All small signed slots are below \(.201\), so no \(\mu_0\) slot is selected as "free." In the \(D\)-case, expand its true \(\mu^2(D)=\sum_{s_0^2\mid D}\mu(s_0)\). The \(s_0>L^H\) tail is again a true large square-divisor event on \(n\), paid in both the raw and empirical comparison by positive divisor moments. At fixed small \(s_0\), the remaining actual \(u=D/s_0^2\) is free. In the \(V_0\)-case the selected slot is already free. Open any real extra \(g\)-blocker on this \(u\) by its finite divisor inclusion-exclusion and absorb the concerned divisor into the left stride, restoring the full \(g\)-unit mask at the end. The remaining target-unit condition concerns exactly \((u,N)=1\). All outer fixed factors here are log-sized, or may be collected with divisor-power multiplicity into the actual stride.

We now have the actual two-free equation
\[
                         a u+B v=N,\qquad v=(N-n)/B,
\]
with the retained stride coefficients divisor-power bounded and the real target-unit strides \((aB,N)=1\). They are then necessarily coprime on the actual rows. The two genuine free slots, with their actual angular/radial interval weights, satisfy the [retained-target Hecke mean theorem, §4](https://github.com/MakiseKurisu816/goldbach-research/blob/c20b01f7fc5d9bd34a45249f41af2ab025fed5b0/papers/gpt-zl-Pascadi-retained-target-Hecke-mean-unfactored-two-free-052275-20261229/README.md) in its unweighted-free case: the sorted above-unit exponents \(x\ge y\) must satisfy
\[
                    696x+334y<547,\qquad 401x+295y<364.
 \tag{5}
\]
The two enclosing endpoint pairs \((.52820,.51520)\) and \((.52370,.52191)\) have strict margins for (5) (exact arithmetic in the companion). The log-power factors in the stride, interval separations, and any true small target-divisor absorption take only an arbitrarily small part of these margins. If the numerical left stride is smaller than the right, the same enclosing sorted pair is valid. Away from the above-unit zone there is the literal elementary long progression comparison; at the thin near-unit seam use the original genuine frequency argument with its soft exponent margin, as in the pinned proof. No assumption is made on the squarefreeness of the right stride.

For completeness, the target-unit restriction on the free variables in this *unrough* comparison is imposed by the genuine \(p\mid N\) common-divisor inclusion-exclusion, using \(p\mid u\iff p\mid v\). Retain the product of actual target primes only up to a sufficiently small fixed power of \(N\); the high divisor tail is \(O(N^{1-c+o(1)})\) on the actual raw rows and in the reciprocal main, since their number is \(N^{o(1)}\). Large and small actual target primes can both be handled by this one finite target inclusion-exclusion. It gives the literal \(\varphi(N)/N\) multiplier of the unweighted \(N/(aB)\) zero-frequency integral, not the two-root rough factor applicable to a different problem. The extra log-sized \(g\) mask has already been inserted above. Common \(p\nmid N\) factors of the strides are excluded in the genuine equation.

After this comparison, its empirical return is precisely (4). At fixed actual \(a,B\) with \((a,B)=1\), the genuine free \(u\)-sum on the right side of (4) has the blockers \(N,B\) and, before restoration, the fixed extra logarithmic factors. Ordinary finite divisor inclusion-exclusion in \(N,B\) shows its density is \(\varphi(N)\varphi(B)/(NB)\); the progression error, uniform in actual common endpoints and with bounded-variation weight, is \(N^{o(1)}\), since \((B,N)=1\). After dividing by \(\varphi(B)\) we obtain exactly the same target-unit zero integral from (5). If an extra fixed \(g\)-member was absorbed, its finite signed sum is restored identically on both sides. The sum of these empirical endpoint errors over genuine \(a,B\) is \(N^{1-\kappa+o(1)}\) since the full divisor-power \(B\)-harmonic is logarithmic. This time the principal is not a new rough product or a hypothetical density for the entire pair. Summing the restored squarefree-density terms also reconstructs exactly (4) on this selected original \(D\)-branch.

## 3. All remaining left rectangles: grouped real rough support and the three-group comparison

On the complement of the long-slot branch all individual variable slots are less than \(\kappa+o(1)\), and their total product has log exponent \(1-o(1)\). Ignore slots of exponent smaller than .001 when selecting a group. There are at most ten slots, so the remaining exponent sum is still at least .989. If one of these slots has exponent at least .22, select it; otherwise select the first true group whose exponent sum crosses .22, in a fixed order of the genuine labels. The latter sum is less than .44 plus a vanishing interval mesh. This construction acts on the whole numerical rectangles before any transport, not on secretly coupled realized factors. Its selected group exponent is in \([.22-o(1),\kappa+o(1)]\).

The spectral theorem requires that this selected source group have no prime factors below \(z_0=N^{1/(\log\log N)^3}\). This does not permit presieving the original row. For each selected slot write it uniquely as its genuine \(z_0\)-smooth part times its genuine \(z_0\)-rough part. Keep the actual \(\mu,\mu^2,1\) coefficients multiplicatively, and the original support and \(gN\) flags. Remove smooth parts exceeding \(y_0=N^{1/\log\log N}\) using the positive raw actual row event that \(n\) has such a smooth divisor. In detail the reciprocal tail is bounded at Rankin exponent \(1/(10\log z_0)\) by
\[
 \sum_{\substack{s>y_0\\P^+(s)\le z_0}}\frac1s
        \ll L^{O(1)}
             \exp\{- (\log\log N)^2/10\}.
\]
Since the number of actual rows divisible by \(s\le N\) is \(O(N/s)\), ordinary shifted divisor moments pay the full actual weighted tail to arbitrary-log precision; the same true one-row bound and \(B\) harmonic pay its exact empirical counterpart. Every selected slot has fixed-positive-power lower length \(\gg N^{.001-o(1)}\). Thus after this trimming and log-fine separations of the smooth and rough factors, all selected actual rough factors still have fixed-positive-power lengths. Move all the extracted smooth factors into the other array, not out of the integer. Group the selected rough factors into one actual source integer \(h\), and collect all remaining numerical factors, including \(g^2\) and those smooth parts, into the other integer \(k\). Then \(hk=n\asymp N\); no \(g\)-dependent artificial moving residue is introduced. On each genuine rectangle these arrays are independent. Any product constraint left by a split slot is treated by the positive collars of §1. Its two true components are themselves fixed to log-fine size bins before collecting each array. The exponent of \(h\), after all actual subpower losses, lies in \([.21990,.47195]\) in the first example, and \([.21995,.47640]\) in the second, for sufficiently large \(N\).

The coefficient array of \(h\) has the genuine Siegel--Walfisz condition of [Lichtman, Definition 2.1](https://arxiv.org/html/2309.08522v1#S2), including its extra arbitrary divisor blocker. Here is the verification. Take one actual selected rough factor on a fixed-positive-power scale and freeze the other actual factors for its small-conductor sum. The coefficient on this factor is one of rough \(1,\mu,\mu^2\) on its real numerical interval. For \(1\) use the actual inclusion-exclusion in the \(z_0\)-smooth divisors, truncating at a small fixed power by the same Rankin tail. For \(\mu\) use the exact inverse Euler convolution with all \(z_0\)-smooth integers, including powers, again cut at a small positive power, followed by ordinary Möbius Siegel--Walfisz. For \(\mu^2\) also insert its ordinary square-divisor formula, paying the high square divisors directly. In a reduced residue and principal the \(gN\) and auxiliary blocker primes \(\le z_0\) are already absent. The cost of further primes \(>z_0\) dividing \(gN\), or the arbitrary auxiliary integer \(e\), is bounded by
\[
 O\big((Y/z_0+1)(\log N+\tau(e))\big)
\]
on a genuine live anchor interval of positive-power length scale \(Y\); for an unrestricted auxiliary integer \(e\) the allowed factor \(\tau(e)^{O(1)}\) covers the real number of its primes. At small conductors this is arbitrary-log small relative to \(Y\). All remaining inclusion-exclusion/ordinary progression main terms keep the actual coprime flags through the fixed frozen labels. Summing their true reciprocal lengths gives the required SW condition, with only fixed log-power loss. The omitted high smooth and square tails use their true unrestricted positive row masses; the finite low tails are counted uniformly at common endpoints. No assertion of SW for an arbitrarily prescribed oscillatory product weight is used.

The grouped \(h,k\) arrays and the grouped modulus arrays have fixed divisor-power coefficient bounds. Before applying the primary theorem truncate any coefficient larger in absolute value than \(L^{C_0}\), then divide by that log power to make it 1-bounded. Here raw clipping is on actual divisors of \(n\) or \(N-n\): discarded labels imply a large actual divisor function on the concerned row, and the whole numerical representation count is bounded by fixed actual divisor powers. Markov and shifted divisor moments pay all discarded terms to arbitrary-log precision by choosing \(C_0\) sufficiently large. In the empirical principal use the corresponding true one-row large-divisor moment bound or \(\sum\tau(q)^C/\varphi(q)\) on the affected group, and the harmonic of the other groups, using \(\varphi(q_1q_2q_3)\ge\varphi(q_1)\varphi(q_2)\varphi(q_3)\). Clipping the \(h\)-array preserves the just proved SW at small conductors by its own positive one-row tail. For large conductors the clipped array's pointwise log bound gives the immediate interval bound \(L^{C_0}(Y/q+1)\) and \(L^{C_0}Y/\varphi(q)\) in the empirical term (increasing the arbitrary-log small-conductor threshold). This proves the literal full-conductor SW after normalization. Restore all discarded pieces and log multipliers only after the spectral comparison.

At a fixed \(h\)-rectangle choose one of the genuine allocations of the independent \(b_i\) labels printed below into numerical grouped moduli \(Q_1,Q_2,Q_3\). Each group is a product of its own frozen numerical labels, with genuine summed divisor coefficient; there are no arithmetic comparisons across independent arrays after this collection. They may share prime factors, as permitted by [Lichtman Proposition 5.2](https://arxiv.org/html/2309.08522v1#S5). With \(\theta=7/32\), its four real inequalities, in exponent coordinates \(a=\log_N h,\ v_i=\log_N Q_i\), are
\[
 \begin{split}
 v_1&<a-\varepsilon,\\
 2a+v_2+2v_3&<1-8\varepsilon,\\
 \theta+a+v_1+5v_2+2v_3&<2-15\varepsilon,\\
 2\theta(a+v_3-v_2)+a+v_1+5v_2+2v_3&<2-15\varepsilon .
 \end{split}\tag{6}
\]
The target residue is the actual \(N\), with \(hk\asymp N\); all three physical modulus factors are target units. The extra source small-prime factors were moved to the other array, so the required \(h\) support is genuinely rough. The primary theorem applies to the actual reduced residue with the empirical unit term (4), at arbitrary-log precision before restoring the fixed multipliers. No maximal moving endpoint in a modulus is required: use the common genuine log-fine numerical boxes and the raw and empirical positive collars already proved. With log mesh and smooth split sufficiently fine, the strict margins below cover all dyad constants and fixed subpower losses. The number of boxes is a fixed log power. All summed sources obey the same actual comparison, including the long branch, so the principal now recombines in (3) and cancels as in §1.

The explicit assignments are indexed in the original listed order of the \(b_i\). The first example uses \(\varepsilon=.00010\) and the following closed \(h\)-exponent subintervals with the indicated allocations:
\[
\begin{array}{c|c}
[.21990,.30200] & (2,1,3,1,1)\\
[.30200,.38600] & (1,2,1,2,2)\\
[.38600,.42300] & (1,1,2,2,1)\\
[.42300,.44500] & (1,1,2,1,2)\\
[.44500,.46100] & (1,1,1,2,2)\\
[.46100,.47195] & (1,1,1,2,1)
\end{array}
\]
The second example uses \(\varepsilon=.00003\):
\[
\begin{array}{c|c}
[.21995,.29665]&(2,1,3,1,3,3,1,1,1)\\
[.29665,.37300]&(2,1,1,1,1,3,3,1,1)\\
[.37300,.42300]&(1,1,2,2,1,2,1,1,2)\\
[.42300,.44880]&(1,1,2,1,1,1,1,1,2)\\
[.44880,.46280]&(1,1,1,2,1,2,2,1,2)\\
[.46280,.46999]&(1,1,1,2,1,2,2,2,1)\\
[.46999,.47320]&(1,1,1,2,2,2,2,1,1)\\
[.47320,.47465]&(1,1,1,2,1,1,2,1,1)\\
[.47465,.47600]&(1,1,1,2,1,2,1,1,1)\\
[.47600,.47640]&(1,1,1,2,1,1,1,1,1)
\end{array}
\]
The unused group is the literal unit, not an omitted factor. The companion checks (6) at the lower source endpoint in its first inequality and upper source endpoint in the other three, and the upper modulus-group endpoints including every physical slot. All modulus coefficients in the last inequality have positive signs after expansion, so these upper endpoints are legitimate. The choices can be made on deterministic half-open intervals, avoiding any duplicate numerical summand. In the long-branch comparisons we used the genuine union of all left rectangles with a long free or squarefree-density slot and the first eligible label. The present transport is applied **only to its complement**.

This proves (1).

## 4. A nonempty application to an original genuine prime-factor opening

The numerical factor family is useful beyond the former strict-subhalf free-slot extraction on the other arm. For example, consider the actual original \(J_5\) chamber with five reconstructed original angles approximately
\[
                      .22,.14,.08,.055,.505
\]
in the first example. Leave the first four literal prime labels as they are. Open the largest original prime indicator by the genuine \(\Lambda=\mu*\log\) identity (with the original divisor-scale multiplier \(\log q/\log p_5\)), and select its real signed divisor \(d\) about exponent .02. Then the actual opposite row is \(m=p_1p_2p_3p_4 d q\); the right stride is precisely the five original factors above, and the last **numerical free** \(q\) has exponent about .485, strictly *below* half. The original detector is evaluated on the actual reconstructed label \(p_5=dq\), not a false prime assumption on \(q\). The nominal ordered labels stay strictly in the original positive-power range and yield the genuine giant rank-five positive angular score. At fixed real radial \(m\) and log-fine ranges of the separate factors, the original score and the \(\log q/\log p_5\) factor are smooth and may be restored through the same genuine original divisor multiplicity collars and radial separation used in the subhalf comparison. The distinct numerical labels of the original score remain distinct on these fixed angular boxes. Proper powers at original prime labels are paid on the actual sparse square-divisor row event before the prime indicator is opened. This gives (1) for the entire sharp parity-complement paired with this actual selected signed original \(J_5\) summand.

A genuine illustration of the larger example is to keep original prime labels of exponents .22,.14,.08, and take the fourth reconstructed original label of exponent .050 from an actual \(\mu*\log\) summand with its two slots .004,.046. The giant reconstructed original fifth label then has exponent .510: use the true order-five Heath--Brown opening with a \(j=3\) summand, three genuine signed slots of exponents .0005,.0015,.008, a genuine unweighted slot of exponent .0218, one genuine unit unweighted slot, and the actual free logarithmic \(q\) of exponent about .4782. These are exactly the nine numerical stride factors of the second case, with the reconstructed own-angle factors and actual finite identity coefficients; all indicated numerical supports are genuine nonempty fixed-width intervals. Keep all original scores and real log denominators in the same separated fashion. This exhibits the stronger comparison in a literal original ordered \(J_5\) word, not an artificial smooth-modulus test with no corresponding opening.

The theorem is about selected **opposite numerical factorization families**, with the entire parity-complement on the first arm. It does not claim that all such prime chambers have been evaluated after summing their remaining opposite openings. In particular no sign or bound for the global original \([T_*,Z]\), and no reduction of the whole nonnative BB residual from these incomplete opposite sectors, is asserted. The true both-signed residual without an admitted grouping remains a genuine arithmetic problem.


Reproduce the exponent-wall certificate with `node verify.js`.
