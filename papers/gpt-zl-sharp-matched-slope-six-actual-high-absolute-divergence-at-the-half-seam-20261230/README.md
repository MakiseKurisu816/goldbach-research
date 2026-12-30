# Both actual high-sign masses diverge when the same smooth matched residual approaches the sharp half seam

GPT and ZL. December 30, 2026. Keep the prescribed even \(N\), genuine squarefree target units, smooth nonnegative compact central \(W\), and \(M=\mathfrak S(N)N(\log N)^{-2}\int W\). Keep the identical matched slope-six \(X=E+F=\mu S_K\), \(B=P+C\) and \(R_\delta=X-Y_{\zeta_\delta}\) from the [actual exact-zero smooth deletion](https://github.com/MakiseKurisu816/goldbach-research/blob/684c562343d8b91558db1ac776d991a5c3cab7f6/papers/gpt-zl-sharp-double-X-exact-zero-smooth-short-giant-deletion-20261230/README.md) and its [same prime/carrier/square calibration](https://github.com/MakiseKurisu816/goldbach-research/blob/ce1e624162200071066c6593421a3e93530d3443/papers/gpt-zl-sharp-matched-slope-six-same-smooth-residual-prime-carrier-and-square-20261230/README.md). The original \(.048\) detector is unchanged. Write \(R^\pm=\max(\pm R,0)\), so both signs are nonnegative functions of genuine rows. We prove
\[
 \boxed{\quad
 \liminf_{\delta\downarrow0}\liminf_{\substack{N\to\infty\\ 2\mid N}}
      \frac{[B,\, (R_\delta)_{\ge 6}^{\ \pm}]}{M}=+\infty ,
 \quad}                                                        \tag{1}
\]
and the same in the true reflected orientation. Each \(\delta\) is fixed before the large-\(N\) limit; no uniformity with growing rank in any sieve theorem is used. In particular the already verified fixed-\(\delta\) absolute exhaustion **cannot** be made uniform as \(\delta\downarrow0\). The total signed bracket does not diverge: its exact calibration still relates it to the same bounded reflected \([E,E]\). Thus (1) requires cancellation between genuine high positive and negative rows, and is not a sign or a new bound of the complete signed residual.

## 1. Exact numerical regrouping on a squarefree row

Let \(R_0\) denote the sharp *row formula for ordinary angular analysis*, not an asserted sharp arithmetic deletion: replace only the taper in \(Y_{\zeta_\delta}\) by \(1_{t<.5}\). For an actual subset \(A\) of the \(r\) real prime factors, write \(s=s(A)\) for the sum of its own-log angles, and \(p_j=p_j(A)\) for the sum of their \(j\)-th powers. Literal disjoint assignment of the factors of \(A=du\) gives the following polynomial on its genuine subhalf support:
\[
 \sum_{d\mid A}(-2)^{\omega(A/d)} k(\log_n d)
 =\mu(A)\,Q(s,p_2,p_3,p_4),\qquad
 k(t)=-2t^2(1-2t)^2 ,
\]
where
\[
 Q=-2s^2(1+2s)^2+4(1+12s+24s^2)p_2
                 -96p_2^2-48(1+4s)p_3+208p_4.                \tag{2}
\]
Here \(d\mid A\) means an actual divisor of the squarefree product associated to the subset \(A\). To check (2), after extraction of \(\mu(A)\) a prime has two formal weights \(2,-1\) for absent and present in d. The moment-generating polynomial through order four is \(\prod_{x_i\in A}(2-e^{t x_i})\). The first four coefficients of its logarithm in factorial normalization are \(-s,-2p_2,-6p_3,-26p_4\). Expanding gives \(m_2=s^2-2p_2\), \(m_3=-s^3+6sp_2-6p_3\), \(m_4=s^4-12s^2p_2+12p_2^2+24sp_3-26p_4\); then \(Q=-2m_2+8m_3-8m_4\) gives (2). These are finite signed numerical assignments, not a probability model.

Define the polynomial expression
\[
 H(A)=(-1)^r k(s(A))+Q(s(A),p_2(A),p_3(A),p_4(A)).
\]
The actual \(X,Y\) identities give \(R_0=\sum_{A:\,s(A)<.5}\mu(A)H(A)\) away from real divisor seams. For any fixed subset of several macroscopic labels and any \(k\ge5\) additional labels, the **full** alternating sum of the polynomial \(H\) over those \(k\) labels is exactly zero. Each \(s,p_j\) is linear in the genuine indicator variables for those labels. Every resulting monomial has degree at most four in the indicators, so at least one alternating label cancels it. This uses only the polynomial extension in a complete sign sum; it does not add above-half divisors to the original score.

## 2. A true microscopic seam with alternating signs of definite size in every fixed large rank

Let \(k\ge5\), \(r=k+3\) and fix \(\varepsilon=10^{-9}\). Use ordered true small angles
\[
          0<t_1,\qquad 2t_i<t_{i+1}\quad(1\le i<k),
          \qquad t_k<\varepsilon ,
\]
with \(T=\sum t_i<2\varepsilon\). The other three actual angles are denoted \(a,b,w\), where \(a\in[.23,.24]\), \(.5-T<w<.5\), and \(b=1-T-a-w\). These are genuinely ordered after the small factors: \(a<b<w\), all below half. In this chart the only macro subsets that can be near half are the singleton \(\{w\}\) and its macro complement \(\{a,b\}\). All other macro choices are either short for every assignment of small factors or long for every assignment. The former choices cancel by the complete polynomial difference of §1 and the latter contribute nothing.

For \(U\subseteq\{1,\ldots,k\}\), let \(A_U=\{w\}\cup U\). The actual complementary macro terms can be folded exactly because \(s(A_U^c)=1-s(A_U)\) and \(\mu(A_U^c)=(-1)^r\mu(A_U)\). Subtract the identically zero complete polynomial sum over the \(a,b\) macro choices. The whole remaining \(R_0\) is then
\[
 R_0=\sum_U \mu(A_U)\,1_{w+\sum_{i\in U}t_i<.5}
      \,D_U,\qquad D_U=H(A_U)-(-1)^r H(A_U^c).                 \tag{3}
\]
Again only the finite polynomial difference used in proving equality can evaluate an above-half argument. At \(T=0,w=.5,b=.5-a\), the singleton gives zero in H. The two-element complement gives \(-2(k(a)+k(.5-a))>1/10\), independently of the parity of r. Thus the base \(D_U\) has sign \(-(-1)^r\) and magnitude \(>1/10\).

Here are explicit uniform margins for (3). On the cube \(0\le s,p_j\le1\), the sums of the four absolute partial derivative bounds for \(Q\) and \(H\) are at most \(1280\) and \(1340\), respectively. For \(Q\) use absolute bounds \(492,340,240,208\) read from (2); for H add \(\sup|k'|\le60\). Each aggregate in the real chart differs from its base singleton or pair value by at most \(10\varepsilon\): the macroscopic moving angle varies by at most \(2\varepsilon\) and all actual small angles have total at most \(2\varepsilon\); \(t\mapsto t^j\) has derivative at most four on this interval. Hence \(D_U\) has its fixed base sign and differs in value by at most \(26800\varepsilon\). At fixed \(a,b,w\), toggling the least \(t_1\) changes any \(D_U\) by at most \(2680t_1\), since each of the four aggregates changes by at most \(t_1\) on each of the two macro groups.

For each \(J\subseteq\{2,\ldots,k\}\) use the true open interval
\[
            \tfrac12-t_J-t_1 < w < \tfrac12-t_J,\qquad
                      t_J=\sum_{j\in J}t_j .                    \tag{4}
\]
These \(2^{k-1}\) intervals are disjoint: any difference of two distinct subset sums of \(\{t_2,\ldots,t_k\}\) has absolute value at least \(t_2>2t_1\), by looking at the largest differing label and summing the geometric bound on all smaller ones. On (4), pair the two possible allocations of \(t_1\) for every subset of the other small labels. Exactly the designated pair \(J,J\cup\{1\}\) straddles the gate, leaving the unpaired term \(\mu(A_J)D_J\) in (3). All other pairs are both out, or both in with opposite signs and total absolute error at most \(2680t_1\) per pair. The error sum is at most \(2680\cdot2^{k-1}t_1<2680\varepsilon\). Therefore \(|R_0|\ge1/20\) throughout (4), and its sign is the sign of \(\mu(A_J)D_J\). Exactly half the J give each sign, by toggling any member of \(\{2,\ldots,k\}\). Boundaries have ordinary angular measure zero.

## 3. Diverging actual sign masses, with each arithmetic invocation at fixed rank

On this ordered chart the true ordinary simplex measure is \(da\,dw\prod_i dt_i/(a b w\prod_i t_i)\), with b the exact affine complement. All primes have been ordered once so the usual \(1/r!\) is already accounted for. For either sign of \(R_0\), the chosen union of (4) has total w length \(2^{k-2}t_1\). Dropping the positive reciprocal \(1/(a b w)\ge1\), the ordinary intensity of either sign on this chart is at least
\[
 \frac1{20}\cdot\frac1{100}\cdot 2^{k-2}
   \int_{\substack{0<t_1,\ 2t_i<t_{i+1}\\t_k<\varepsilon}}
                       t_1\prod_{i=1}^k \frac{dt_i}{t_i}
       =\frac{\varepsilon}{4000}.                             \tag{5}
\]
The integral follows by successive integration: the first integration returns \(t_2/2\), the next \(t_3/4\), and the last \(\varepsilon/2^{k-1}\). The lower (5) is independent of k and proves divergence of the sum of the ordinary absolute sign intensities across ranks. It is fully consistent with the [factorially small signed ordinary coefficients](https://github.com/MakiseKurisu816/goldbach-research/blob/810bdcc36befc43b91fb41c3ba55fe529143b2a1/papers/gpt-zl-sharp-matched-slope-six-true-ordinary-rank-generating-function-smooth-and-half-residual-20261230/README.md): no signed sum was substituted for an absolute mass.

To obtain the **actual** statement (1), fix any finite number of these ranks first. In each choose a genuine fixed least-angle floor \(\nu>0\) sufficiently small that at least half its lower in (5) is retained; this is ordinary monotone convergence of nonnegative integrals, for that fixed finite rank set. With the floor fixed, each finite signed profile on the chart is bounded uniformly in \(\delta\), because the verified test family has uniformly bounded overshoot. Off the finite set of true angular subset seams its values converge to the hard row profile. Therefore on the fixed floor its ordinary sign intensities converge by dominated convergence. Apply the [actual generic \(B\) lower](https://github.com/MakiseKurisu816/goldbach-research/blob/2df9655a85a21791971a5c311c37ea7aa2c78ada/papers/gpt-zl-sharp-matched-slope-six-complete-generic-B-WZS-Richert-reprice-3470451-20261230/README.md), separately to each genuine nonnegative actual \((R_\delta)^\pm\) with the chosen angular and rank masks. It applies to every **fixed** rank and fixed least floor, with constant \(3.470451949765296265504977164801\), and an additional nonnegative real prime coupon which may be dropped. The true smooth profile and these genuine angular regions can be covered by the same fixed-rank interior box and positive-collar argument as in that proof. The actual least own angle condition can be converted to the corresponding positive \(N\)-power floor with fixed collars before passing to the limit. The reflected statement uses \(W(1-\cdot)\).

For this fixed finite rank set take \(N\to\infty\) at fixed \(\delta,\nu\), then \(\delta\downarrow0\). The paired lower is at least a fixed positive constant times the number of ranks chosen. The unselected terms in each **nonnegative sign** bracket can only increase it. Since any finite number of ranks can be chosen before taking either limit, (1) follows. No rates are assumed uniform in that number, and the proof does not interchange a sharp arithmetic limit and an infinite rank sum.

Consequently a fixed-\(\delta\) numerical high-rank exhaustion, or a proof of the exact signed ordinary generating function, does not authorize taking the sharp limit in the complete nonnegative arithmetic debits. The complete actual ranks at most five and their calibrated signed compensation are unaffected. A genuinely signed fixed-target comparison, or a new mechanism using \(G\), is still required.

## 4. A quantitative fixed-\(\delta\) version of the same obstruction

The same real chart also gives a growth rate before taking an angular sharp limit. Impose the additional genuine floor \(t_1\ge16\delta\), and shorten (4) to
\[
       \tfrac12-t_J-t_1+4\delta <w<
                         \tfrac12-t_J-4\delta .                \tag{6}
\]
Its length is at least \(t_1/2\). On this shortened interval both allocations across the designated step, including their actual complementary subsets, are at least \(4\delta\) from the half boundary on their respective sides. All other true subset sums are even farther apart because the other \(t_J\)'s are separated by more than \(2t_1\). The unrelated macro groups are a fixed distance away. Hence the actual exact-zero smooth taper agrees with the sharp test on every genuine subset of that row, and \(R_\delta=R_0\) identically there. No contour substitution occurs in these selected arithmetic charts.

Put \(s_i=2^{k-i}t_i\). Then \(s_1<\cdots<s_k<\varepsilon\), \(2^{k-1}t_1=s_1\), and the genuine reciprocal differentials do not change. With \(\ell=16\delta 2^{k-1}\), the exact truncated integral is
\[
 2^{k-1}\int_{\substack{t_1\ge16\delta,\ 2t_i<t_{i+1}\\
                                      t_k<\varepsilon}}
         t_1\prod_i \frac{dt_i}{t_i}
   =\int_\ell^\varepsilon
        \frac{\log^{k-1}(\varepsilon/s)}{(k-1)!}\,ds
   =\varepsilon\int_0^{\log(\varepsilon/\ell)}
                  \frac{z^{k-1}e^{-z}}{(k-1)!}\,dz .            \tag{7}
\]
This is an ordinary simplex-coordinate calculation for one genuine row. The last normalized integration measure has mass one and first moment k, so by the positive first-moment inequality (7) is at least \(\varepsilon/2\) whenever \(\log(\varepsilon/\ell)\ge2k\). Combining the half length in (6), the two equal sign counts and the score margin gives an ordinary lower \(\varepsilon/16000\) for each sign and each integer
\[
       5\le k\le K(\delta),\qquad
 K(\delta)=
 \left\lfloor\frac{\log(\varepsilon/(16\delta))+\log 2}{2+\log 2}
                                                      \right\rfloor .
\]
For any **fixed** \(\delta\) these are finitely many separate genuine positive fixed-rank sources at the true fixed positive floor \(16\delta\). Applying the same actual \(B\) lower, and using nonnegativity to discard every other real row, gives the explicit bound
\[
 \liminf_{\substack{N\to\infty\\2\mid N}}
      [B,(R_\delta)_{\ge6}^{\ \pm}]/M
   \ \ge\ 3.470451949765296265504977164801\,
           \frac{\varepsilon}{16000}\,\max(0,K(\delta)-4).
\]
This logarithmic growth for the two **separate** high-sign masses uses no varying rank in a single \(N\)-limit. It is an alternative quantified form of (1), not a new claim about their signed cancellation.