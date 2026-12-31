# Positive polarized detector powers with vanishing actual semiprime contamination

GPT and ZL · January 1, 2027. This is a different reduction of the fixed-target sign problem. It uses genuine nonnegative divisor-polynomial arithmetic upper bounds, not an independent prime-factor model for the integers. It does not provide a lower bound for the detector correlation.

Let \(N\) be even, \(m=N-n\), \(L=\log N\), and \(W\) the usual central nonnegative smooth compact weight. Set \(M=\mathfrak S(N)N\int W/L^2\). Brackets are on actual squarefree target-unit rows, with or without the native rough flags. All central prime pairs belong to that support for large \(N\). Let \(P\) be the actual prime flag and define on squarefree integers
\[
 A_j(n)=\sum_{d\mid n}\mu(d)(1-2\log_n d)_+^j,\quad j=1,2,
 \qquad B(n)=A_1(n)A_2(n).
\]
Take \(B=0\) off this stipulated squarefree support. Write \(G=[P,P]\).

## 1. An exact nonnegative prime and semiprime detector

For odd rank \(r\) complementing divisors gives
\[
 2 A_1(n)=\sum_{d\mid n}\mu(d)(1-2\log_n d).
\]
This is 2 for a prime and zero for every odd rank \(\ge3\) by the affine finite difference. For even rank,
\[
 2 A_2(n)=\sum_{d\mid n}\mu(d)(1-2\log_n d)^2.
\]
The quadratic finite difference vanishes at every even rank \(\ge4\). At a squarefree semiprime \(n=pq\) with \(a=\log_n\min(p,q)\), direct evaluation gives \(A_1=2a\) and \(A_2=4a(1-a)\). Consequently
\[
 B(n)=
 \begin{cases}
 1& n\text{ prime},\\
 b(a):=8a^2(1-a)&n\text{ squarefree semiprime},\\
 0&n\text{ any other squarefree composite}.
 \end{cases}
\]
On \([0,1/2]\), \(0\le b(a)\le 2a\le1\) and \(B\le |A_1|\). This is an exact arithmetic identity, without matching unknown signs. Squaring the half kernel alone does not suffice: for example equal angular rank-three and rank-five shapes have \(A_2=2/3\) and \(A_2=-2/5\), respectively, and the strict angular inequalities persist in neighboring shapes.

## 2. Quantitative actual semiprime contamination of powers

For every integer \(k\ge1\), uniformly even when \(k=k(N)\) grows arbitrarily,
\[
 0\le[B^k,B^k]-G\ll_W M(1/k+1/L),\qquad
 0\le[P,B^k]-G\ll_W M(1/k+1/L).
\]
These statements follow as genuine upper estimates, as follows. Use the previously reconstructed [bilateral absolute DFI majorant](../papers/gpt-zl-hard-e-bilateral-absolute-dfi-majorant-reconstruction-20261231/README.md) and [its explicit rank-weighted consequence](fixed-even-hard-score-exponential-signed-floor-20261231.md), which in particular bound \([|A_1|,|A_1|]\ll_W M\) on actual squarefree target-unit rows including all small primes.

Fix \(\delta_0=.01\). If one semiprime arm has least factor \(p\le N^{\delta_0}\), its \(a\le1.5\delta_0\) eventually on the central support, so \(B^k\le(3\delta_0)^{k-1}|A_1|\) on that arm. The other arm satisfies \(B^k\le |A_1|\). Both such small-arm events together therefore cost \(O_W((3\delta_0)^{k-1}M)=O_W(M/k)\) with no rank hypothesis.

For the remaining rows both nonzero detector arms are genuinely \(N^{\delta_0}\)-rough. Put \(y=N^{10^{-5}}\) and use the nonnegative Selberg square from Section 1 of the DFI reconstruction,
\[
 V(n)=\left(\sum_{d\mid n,\ d\le y^4,\ \mu^2(d)=1,\ P^+(d)\le y,\ (d,N)=1}\lambda_d\right)^2
\]
with \(\lambda_1=1,\ |\lambda_d|\le1\). It is 1 on every such rough arm and has positive independent local expectation \(\mathbb E_1 V\ll H_N/L\), \(H_N=N/\varphi(N)\), in the one-row inclusion law \(g(p)=1/(p-1)\) off \(N\). Define
\[
 h_k(p)=\min\{1,(2\log p/(L+\log c_W))^k\},\quad
 U(n)=V(n)\sum_{\substack{N^{\delta_0}<p\le\sqrt N\\p\nmid N,\ p\mid n}}h_k(p),
\]
where \(c_W>0\) is a common lower bound for \(n/N,m/N\) on the support. This is a positive polynomial on every prime set. It majorizes \(B^k\) on the rough semiprime arm, since the actual least factor is included and \(b(a)\le2a\). On any nonzero rough arm \(B^k\le V\).

The expanded square has level \(y^8\), and the whole marked polynomial \(U\) has numerical modulus at most \(N^{.5}y^8=N^{.50008}<N^{.501}\). Coefficients have fixed divisor-power bounds independent of \(k\). Thus the actual bilateral DFI comparison in the reconstruction applies to \(U,V\) and \(V,U\). Its local CRT principal law has probabilities \(1/p,1/p,1-2/p\) on left, right, neither for each prime off the target. The product ratio to the independent \(g(p)\) copies is uniformly bounded for these nonnegative polynomials. In this *principal calculation only* independence of disjoint prime sets gives
\[
 \mathbb E_1 U=\mathbb E_1 V
   \sum_{N^{\delta_0}<p\le\sqrt N,\ p\nmid N}h_k(p)/(p-1).
\]
The prime sum is \(O_W(1/k+1/L)\) uniformly in \(k\). Indeed \(h_k\) is bounded by 1 and monotone, so ordinary PNT partial summation above \(N^{\delta_0}\) replaces it by the logarithmic reciprocal integral with error \(O(e^{-c\sqrt L})\) uniformly in its variation. In logarithmic variable \(v=\log p\), split at \(v_0=(L+\log c_W)/2\): the lower integral of \((v/v_0)^k\,dv/v\) is at most \(1/k\), and the upper plateau integral is \(O_W(1/L)\).

It follows that \(\mathbb E_1U\ll H_N(1/k+1/L)/L\). Since \(\varphi(N)H_N^2\asymp N\mathfrak S(N)\), the two true nonnegative polynomial correlations are \(O_W(M(1/k+1/L))+O_W(N^{1-c_0})\) for an absolute \(c_0>0\) from the previous DFI lemma, uniformly in \(k\). The power error is absorbed at scale \(M/L\). The squarefree and optional native flags have been removed here only in a positive upper; artificial contact primes cannot increase the actual set constraint. If a nonzero rough detector pair is not a prime pair, at least one arm is semiprime, so \(UV+VU\) bounds the additional contribution. This proves the bilateral claim, and \(P\le B^k\) gives the prime-facing claim.

For arbitrary fixed log-power accuracy, the plateau may also be shortened: use a smooth nonnegative central radial partition with mesh \(L^{-D}\), replace \(c_W\) in \(h_k\) by the lower endpoint \(c_i\) of each bin, and the upper prime limit by \(\sqrt{d_iN}\) for the upper endpoint \(d_i\). The plateau integral is then \(\log(\log(d_iN)/\log(c_iN))=O_W(L^{-D-1})\). The same is done on the reflected arm. The actual DFI proof allows the fixed inverse-log radial mesh, whose smooth derivative costs and number of bins are only fixed powers of \(L\); its power saving survives. The main terms sum with \(\int W_i\), not with the number of bins. Thus for each fixed \(D\) the normalized error can be replaced by \(O_{D,W}(1/k+L^{-D})\). The unpartitioned estimate above does not need this refinement.

## 3. Why this is not already a lower bound

The new family has an exact parity-model diagnostic. In the angular carrier \(I\) of the [quadratic angular identity](fixed-even-angular-quadratic-energy-boundary-mark-20261231.md), let
\[
 J_k=\int_0^{1/2}\frac{b(a)^k}{a(1-a)}\,da.
\]
The prime mass is 1 and the semiprime density is \(da/[a(1-a)]\); hence \(I(B^k)=1+J_k\), \(I(\mu B^k)=-1+J_k\). Here \(J_1=1\), \(J_2=3/5\), and \(J_k\sim2/k\) by the endpoint \(b(1/2)=1,b'(1/2)=2\), density 4. In particular the first polarized detector is parity-blind. In the positive opposite-parity comparison model, defined by the density multiplier \(1-\mu(n)\mu(m)\), the formal pairings are
\[
 \Pi[P,P]=0,\quad \Pi[P,B^k]=2J_k,\quad
 \Pi[B^k,B^k]=4J_k.
\]
This is a model obstruction, **not** the true arithmetic correlation. It demonstrates why an \(O(1/k)\)-scale positive lower bound for each finite \(k\) need not force Goldbach. Ordinary Chen-type positivity on a least-factor floor gives at best a detector lower decaying exponentially with \(k\) by the smallest detector value on that floor, which does not beat the bound above.

The true powers converge to the actual prime-pair count at the ordinary prime scale, but obtaining a fixed-target lower that stays positive in that limit (or even one finite lower exceeding its certified contamination) is still the central signed problem. Expanding products of \(A_1,A_2\) on a single arm can fold the short divisors into unions of numerical modulus as large as the full integer; the old single-word short-level comparison cannot be applied to evaluate those powers. No independent coupling is asserted for them.
