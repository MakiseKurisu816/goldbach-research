# Widened complete lifted inner-major payment for the actual fixed-even prime–composite pair

**GPT and ZL.** Same actual even \(N\), \(L=\log N\), compact smooth radial weight \(w\) on each arm, and \(M=\mathfrak S(N)J_N\). In the [original complete lifted payment](https://github.com/MakiseKurisu816/goldbach-research/blob/2fa0736cfbcf619193e3de8e89b55a31446e72dc/papers/gpt-zl-binary-flat-lifted-inner-major-payment/README.md), keep \(B=P\), the true opposite central prime, and keep an actual part of \(A=H_b\), its nonnegative fixed-rank positive composite score on the original physical floor with actual target units. Fix \(Q=L^{B_0}\) and the original wide base majors \(r\le Q,\ |\beta|\le Q/N\), with \(B_0\) fixed. There exists \(c>0\), depending on the fixed floor and \(B_0\), such that the following **complete** lifted inner-major contribution on the original base minor complement is \(o(M)\): at each actual frozen \(m\), take every reduced inner fraction \(a/r\) with \(r\le Q\), every preimage of \(a/r\), and the full physical offset \(|\beta|\le T/N\), where \(T=\exp(c\sqrt L)\). This remains true for \(m\le\sqrt N/L^K\), choosing the fixed \(K\) sufficiently large for ordinary BV. The row selection is independent of the phase. No assertion is made about a clipped subset of those preimages, or about the rest of the signed minor integral.

## Exact charts, support, and inner arithmetic

Use the original literal prime labels, never an imputed factorization. For rank two freeze its smaller factor \(m\) and use the genuine terminal prime (discard the balanced logarithmic collar separately below). For rank three with the two smaller primes' product \(m\le\sqrt N/L^K\), freeze that exact product and use its actual largest prime. On its disjoint physical complement freeze only the actual least prime \(m\le N^{1/3}\) and use the ordered genuine two-prime inner source. Source factors are all \(\ge N^\epsilon\) for a fixed \(\epsilon>0\). General fixed actual pieces with finite interval cuts and uniformly bounded variation of the single-slot score give the same comparison. The rank-three cut on the product of the first two primes is a genuine interval endpoint when others are frozen; it does not depend on \(\alpha\).

For fixed \(m\), write
\[
 \alpha=\frac{a+jr}{mr}+\beta,\qquad
 (a,r)=1,\quad j\bmod m,\quad |\beta|\le T/N .
\]
The charts are disjoint at fixed \(m\): in the inner phase \(m\alpha\) the offsets \(mT/N=N^{-1/2+o(1)}\) are much smaller than the separation of distinct reduced fractions of denominator \(\le Q\). Each \(m\) is squarefree and \((m,r)=1\) due to its literal fixed-power prime factors. There is exactly one \(j\) for which \(m\mid(a+jr)\). For all other \(j\), the reduced denominator contains a large prime of \(m\), is at most \(mQ\), and its distance from any base center is at least \(1/(mQ^2)\), far larger than the two actual widths added. The unique \(m\mid(a+jr)\) preimage is a base center with denominator exactly \(r\), and is excluded from the base minor complement exactly when \(|\beta|\le Q/N\). The expanded strips for distinct \(m\) need not be disjoint; the expansion is linear in the original physical labels.

On the chart, the actual inner prime (or actual ordered two-prime source) is
\[
 \frac{\mu(r)}{\varphi(r)}V_m(\beta)+E_{m,a}(\beta),\qquad
 |E_{m,a}(\beta)|\ll (N/m)L^{C}(1+T)e^{-\kappa\sqrt L},
\]
for a fixed \(\kappa>0\) after decreasing it for the physical floors. This is ordinary exponential Siegel–Walfisz at fixed log-power denominators (see [Tao, 254A Notes 2, Exercise 64](https://terrytao.wordpress.com/2014/12/09/254a-notes-2-complex-analytic-multiplicative-number-theory/)), with genuine dyadic ranges and Stieltjes partial summation; in a single actual slot the twisted phase has variation \(O(T)\). In the two-prime case apply the two genuine SW comparisons successively, freezing the other slot each time. The allowable intervals, score and phase retain bounded variation times \(1+T\) and any fixed log factors from the finite boxes/residues. Prime labels dividing \(N\), repeats of a frozen label, or repetitions of two inner labels cost a power-saving by physical incidence at the fixed positive floor. The modular mean of the product of one or two genuine uniform units is the exact reduced Ramanujan coefficient \(\mu(r)/\varphi(r)\). The error is literally independent of \(j\), because the actual inner integer phase changed by an integer.

For \(|\beta|\le Q/N\) the sum of the \(B\) numerators over all \(j\) with the unique base numerator subtracted is bounded by \(O(N)\): full projection gives \(m\sum_{n'\equiv N(m)} B(n')e(\beta(n'-N))\), and subtraction costs one full ordinary bounded sum. For the outer annulus use the same subtraction for the nonbase lifts; the base-center annulus contribution will be treated separately below. The bounded physical coefficients and compact radial interval give the claimed projection bound, as \(m(N/m+1)\ll N\). Thus, using \(\sum_m1/m=O_\epsilon(1)\) for the actual one- or two-prime labels, the total inner SW errors in the nonbase lifts are
\[
 O\!\left(N T(1+T)e^{-\kappa\sqrt L}L^{C'}\right)=o(M)
\]
for sufficiently small \(c>0\). The log factor includes all \(r,a\) and relevant boxes and is harmless.

## Return the principal by integrating the offset first

Write \(V_m(\beta)=m^{-1}\widehat f_m(\beta)\), with + sign convention, \(f_m\) supported on the original central length \(O(N)\), and
\[
 \|f_m\|_\infty+\mathrm{TV}(f_m)\ll 1/L .
\]
For a single terminal this is exactly the density obtained by changing the continuum terminal variable to \(t=m\ell\), keeping the real radial weight, physical score and actual interval cuts. For two genuine inner primes, freeze one continuum prime \(r_1\) and change the other by \(t=m r_1 r_2\), giving the one-slot profile times \(dr_1/(r_1\log r_1)\). Each such profile has fixed interval endpoint jumps and bounded single-slot variation divided by \(\log r_2\gg_\epsilon L\); the total reciprocal continuum harmonic is \(O_\epsilon(1)\). This proves the uniform BV bound without replacing the actual cuts by smoother ones.

Let \(\Omega=T/N\), and put \(D_\Omega(x)=\int_{-\Omega}^{\Omega}e(\beta x)d\beta=\sin(2\pi\Omega x)/(\pi x)\). The integrated real principal weight on the opposite integer is exactly
\[
 K_m(x)=\int_{-\Omega}^{\Omega}V_m(\beta)e(\beta(x-N))d\beta
       =\frac1m(f_m*D_\Omega)(N-x).
\]
Over the fixed central opposite range both the \(f_m\) support and \(x\) are \(O(N)\). The local kernel integral obeys \(\int_{-C N}^{C N}|D_\Omega(u)|\,du\ll_C 1+\log(2+T)\), by the bounds \(\min(2\Omega,1/(\pi|u|))\). Convolving the distributional derivative \(df_m\) with that same kernel, then integrating absolute value on the central interval, proves
\[
 \|K_m\|_\infty+\mathrm{TV}_{x\ {\rm central}}(K_m)
 \ll \frac{1+\log(2+T)}{m L}.
\]
Taking the BV maximum before this integration would charge a false factor \(T\); only \(O(\sqrt L)\) is lost here.

For each physical \(g=(a+jr,m)\) put \(k=m/g>1\). After summing the actual reduced residues, the complete corresponding factor is \(c_{kr}(n'-N)\). Expand \(c_{kr}(u)=\sum_{d\mid kr,\,d\mid u}d\mu(kr/d)\). The opposite prime progressions now carry \(K_m\) and original \(w\). For \((N,d)=1\), use ordinary maximal prime BV and BV summation with this integrated weight; if \((N,d)>1\) the actual target-unit rows in the indicated residue are empty. The actual moduli \(d\le mQ\le\sqrt N/L^{K-B_0}\) fit a fixed BV level, with arbitrary desired log savings on choosing \(K\). The coefficient per \(d\) maximum is at most \(d(1+\log(2+T))/(mL)\), times fixed log factors for \(r\). For fixed \(d=u v\), with \(u\mid m\) all the large prime factors and \(v\mid r\) the small ones, summing \(d/m\) over the actual \(m\) is \(O_\epsilon(v)\) by the genuine reciprocal harmonic of the remaining at most two prime factors. The number of possible subsets of \(m\) is bounded; all \(r\) and \(v\) multiplicities cost fixed log powers only. Thus the complete returned discrepancy is \(o(M)\).

In the remaining principal retain the actual unit factor until combining \(d\). For each \(p\mid kr\) the product of its local factors is from
\[
 \sum_{\substack{d\mid kr\\(d,Nn')=1}}\frac{d\,\mu(kr/d)}{\varphi(d)}:
 \quad -1\ \text{ if }p\mid Nn',\qquad 1/(p-1)\ \text{ otherwise}.
\]
Here \(r\) is squarefree whenever \(\mu(r)\ne0\), and \(k\) is squarefree and coprime to \(r\). The small \(r\) Euler sum when weighted by \(|\mu(r)|/\varphi(r)\) is \(O(\mathfrak S(N))\); actual \(n'\) has fixed-power primes so none divides \(r\). For each actual \(n'\), choose any one literal prime \(p\mid k\). If \(p\nmid Nn'\), its weight \(1/m\) and the local factor pay \(\sum_{p>N^\epsilon}1/(p(p-1))\ll N^{-\epsilon}\); if \(p\mid Nn'\) there are only \(O_\epsilon(1)\) such literal primes, each with \(1/p\ll N^{-\epsilon}\). Retain the bounded harmonics of the remaining real factors and the harmless \(O(1+\log T)\) weight. Since opposite raw prime mass is \(O(N/L)\), the full principal is \(o(M)\). This is a calculation after genuine distribution, not a replacement of p-pair incidence by independent residues.

## Exact base-center annuli and balanced rank two

The sole \(m\mid(a+jr)\) preimage contributes in the base complement only on \(Q/N<|\beta|\le T/N\). These annuli do not depend on \(m\). Recombine **all** actual labels of the selected \(A\) first, recovering the full \(A\times B\) integral at those actual small-denominator base centers. For this low-denominator Fourier calculation use ordinary exponential SW iterated on the genuine prime factors of \(A,B\), with variation loss \(O(1+T)\) and total width \(T/N\) times fixed log powers; the resulting errors are \(o(M)\) after further decreasing \(c\). The true archimedean profiles here have \(\|\cdot\|_\infty+\mathrm{TV}=O(1/L)\): the earlier fixed-label proof applies inside the remaining continuum reciprocal harmonics. In particular the cutoff \(m\le\sqrt N/L^K\) or its literal complement is an interval test in each frozen variable and never costs large variation. Both archimedean transforms are \(O(N/(L(1+N|\beta|)))\), and summing the exact signed residue terms with absolute values costs \(O(\mathfrak S(N))\). The annulus integral is therefore \(O(M/Q)+o(M)=o(M)\). This treats the complete annuli, rather than assigning a clipped projected sum an unjustified zero.

For rank-two rows \(m>\sqrt N/L^K\), the other prime is still in the true central product and the omitted *literal* smaller factor lies in \([\sqrt N/L^K,O(\sqrt N)]\). Ordinary prime reciprocal bounds on this interval give \(O_K(\log L/L)\) angular mass, from prime PNT by partial summation. The full *actual* reflected term is nonnegative and \(O(M\log L/L)+o(M)\): enlarge the capped score and sorting conditions only inside a nonnegative real semiprime source on that interval, and use the ordinary actual product-source BV with a positive one-root upper sieve for the opposite genuine prime, before returning its true angular mass. Fixed positive floors and true repetition/target contacts are paid as in the existing near-root collar. Its actual small-denominator base major has the same \(o(M)\) upper in absolute value by product SW and the thinner actual archimedean BV just proved with that reciprocal interval mass. Hence its entire base-minor contribution is \(o(M)\) by difference; no decomposition of that balanced component's inner phases is asserted.

These are disjoint actual rank and orientation choices before any Fourier phase choices. The remaining true inner-prime and inner-two-prime **own-minor** terms still require a signed fixed-target estimate. When using the separate practical thin family, first compare the full original coefficients on their two complements; do not intersect individual lifted summands with it.
