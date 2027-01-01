# Actual sign balance of a Jacobi symbol between two genuine native short divisor marks

**GPT and ZL, January 1, 2027.** This is an unconditional arithmetic constraint on two genuinely occurring divisor labels of the original fixed even target. It is not a Goldbach lower bound, not a decorrelation of the full Möbius parities of the rows, and not a test between independent ordinary angular samples. The new analytic ingredient is the *twisted* theorem of Bettin–Chandee, rather than an insertion of a character into their untwisted theorem.

## 1. Statement

Let \(N\) be even, \(L=\log N\), \(z=\exp(\sqrt L)\), and \(W\ge0\) a fixed, smooth, nonzero central weight of compact support in \((0,1)\). Put
\[
 M=\mathfrak S(N)N L^{-2}\int W,\qquad
 \mathfrak S(N)=2\!\prod_{p>2}(1-(p-1)^{-2})\prod_{p\mid N,\ p>2}(p-1)/(p-2).
\]
The actual rows are \(n+m=N\), \((n,N)=1\), squarefree \(n,m\), and \(P^-(n),P^-(m)>z\). Write \(J(d,e)=(d/e)\) for the ordinary Jacobi symbol. Thus every retained label is odd, and \((d,e)=1\) on every actual row.

Fix positive exponents \(x,y\), let \(u=\max(x,y)\), and suppose, with fixed strict slack,
\[
 \frac{13}{20}(x+y)+\frac7{20}u+\frac3{20}<1,\qquad
 \frac12(x+y)+\frac78u<1.                                    \tag{1}
\]
Fix \(0<\rho<\min(x,y)\). For any bounded numerical arrays \(|a_d|,|b_e|\le1\), possibly depending on \(N\), supported respectively on squarefree odd \(d,e\) in \([N^\rho,N^x]\) and \([N^\rho,N^y]\), one has
\[
 \sum_{\substack{n+m=N\\ (n,N)=1\\
             n,m\ {\rm sf},\ P^-(n),P^-(m)>z}}
 W(n/N)
 \sum_{d\mid n}\sum_{e\mid m} a_d b_e\,J(d,e)=o(M).          \tag{2}
\]
The estimate is uniform in the arrays. In fact the raw two-stride comparison below has a fixed-power saving; the final carrier restoration costs a stretched-exponential error, also \(o(M)\). In particular both ceilings may be any fixed value below \(17/33\), or when one ceiling is \(1/2\) the other may be any fixed value below \(21/40=.525\). In the latter example the second inequality of (1) has strict slack as well.

As a nonempty positive example, take \(0<a<b<x\), \(0<c<f<y\), with \(a,c\ge\rho\), and \(a_d=1_{\{d\ {\rm prime},\,N^a<d\le N^b\}}\), \(b_e=1_{\{e\ {\rm prime},\,N^c<e\le N^f\}}\). Let \(C_\pm(N)\) count their actual occurrences with \(J(d,e)=\pm1\), including the radial weight and both native carriers. Then
\[
 C_\pm(N)=\left(\frac{e^{-2\gamma}}2\log(b/a)\log(f/c)+o(1)\right)L M. \tag{3}
\]
The normalization in (3) is \(LM\), not \(M\): these are prime marks of native rough rows, **not** four-prime decompositions or fully specified rank-two rows. Both complementary factors may be composite. The stronger signed conclusion \(C_+-C_-=o(M)\) follows from (2), not just from comparing the two \(LM\)-scale asymptotics.

## 2. The actual moving-target twisted two-stride formula

The precise primary analytic input is [Bettin–Chandee, *Trilinear forms with Kloosterman fractions*, Theorem 2, equation (1.5)](https://arxiv.org/pdf/1502.00769#page=5), which explicitly includes the Jacobi symbol in the summand. With dyadic lengths \(R,S,H\), genuine odd coprime strides \(r,s\), independent coefficient arrays \(\alpha_r,\beta_s,\nu_h\), and any nonzero moving integer \(\vartheta\), its bound is
\[
 \ll_\epsilon \|\alpha\|_2\|\beta\|_2\|\nu\|_2
 (1+|\vartheta|H/(RS))^{1/2}
 \left\{(RS)^{3/10}(H(R+S))^{7/20+\epsilon}
              +H^{1/2}(R+S)^{7/8+\epsilon}\right\}.       \tag{4}
\]
Use this actual twisted theorem, not the untwisted Theorem 1 whose asymmetric exponents differ.

First hold two ordinary numerical arrays on squarefree, odd \(r,s\), prime to \(N\), with \(r\asymp R,\ s\asymp S\), bounded by \(N^{o(1)}\). Count the raw rows \(r\mid n,s\mid m\) with \((n,N)=1\), weighted by \(W(n/N)\alpha_r\beta_s J(r,s)\). Every contributing pair of strides is coprime, since a shared prime would divide \(N\). Expand the exact target-unit condition by \(k\mid(n,N)\), \(k\mid N\). Since \((rs,N)=1\), writing \(n=kr j\) gives the true class
\[
 j\equiv (N/k)\bar r\pmod s .
\]
One can restrict to \(k\le N^\xi\) for any fixed \(\xi>0\). In the original row sum, the larger unit divisors cost \(O(N^{1-\xi+o(1)})\): the count of rows \(k\mid n\) is \(O(N/k)\), the number of such \(k\mid N\) is \(N^{o(1)}\), and all numerical label multiplicities on an actual row are bounded by a fixed divisor power. The zero-mode tail is paid by the same bound times ordinary reciprocal divisor sums.

Poisson in \(j\) has actual prefactor \(N/(krs)\), actual frequency transform \(\widehat W(hN/(krs))\), and phase \(e(h(N/k)\bar r/s)\). Write \(H_0=kRS/N\). The frequencies \(|h|>H_0N^\epsilon\) are negligible by sufficiently rapid smooth decay. On every remaining nonzero dyad \(1\le H\lesssim H_0N^\epsilon\), retain its full \(O(1/H_0)\) prefactor, not \(1/H\). Mellin inversion of the smooth Fourier weight on a line with a small positive real part separates \(r,s,h\); its absolute transform norm and the separated harmless size powers cost only \(N^{O(\epsilon)}\). The factors \(R/r,S/s\) are absorbed independently in the arrays. In (4) take \(\vartheta=\pm N/k\), with coefficient norms bounded by \(N^{o(1)}R^{1/2},N^{o(1)}S^{1/2},O(H^{1/2})\). The actual multiplier loss is \(N^{O(\epsilon)}\), since \(NH/(kRS)\le N^\epsilon\). This gives a bound on the nonzero dyad by \(N^{O(\epsilon)+o(1)}\) times
\[
 \begin{split}
 &\frac{(RS)^{4/5}(R+S)^{7/20}H^{17/20}}{H_0}
       +\frac{(RS)^{1/2}(R+S)^{7/8}H}{H_0}\\
 &\ll N^{O(\epsilon)}
 \left\{N^{3/20}k^{-3/20}(RS)^{13/20}(R+S)^{7/20}
                +(RS)^{1/2}(R+S)^{7/8}\right\}.          \tag{5}
 \end{split}
\]
The argument also covers \(H_0<1\) whenever a nonzero frequency remains. If the two stride ceilings are \(R\le N^{x+o(1)}\), \(S\le N^{y+o(1)}\), (1) makes (5) \(O(N^{1-\eta})\) with fixed \(\eta>0\). Dyadic sums and the number of retained unit divisors are subpower and are absorbed by choosing \(\epsilon,\xi\) sufficiently small. The zero mode after summing the unit divisors is exactly
\[
 \varphi(N)\int W
 \sum_{r,s}\frac{\alpha_r\beta_s}{rs}J(r,s),                \tag{6}
\]
with the true unit arrays and coprime strides. This comparison applies to the actual numerical strides, not random independent cofactors.

When the two arrays are supported on squarefree odd strides of lower size \(N^\rho\), (6) itself has a fixed-power saving. Use the [Heath-Brown quadratic large sieve, Theorem 1](https://doi.org/10.4064/aa-72-3-235-275), for arbitrary complex coefficients on positive odd squarefree integers:
\[
 \sum_{s\le S}^{*}\left|\sum_{r\le R}^{*} A_r(r/s)\right|^2
       \ll_\epsilon (RS)^\epsilon(R+S)\sum_r^*|A_r|^2.
\]
Cauchy and \(A_r=\alpha_r/r,\ B_s=\beta_s/s\) show that the harmonic sum in (6), on dyadic boxes, is
\[
 \ll N^{o(1)}(RS)^\epsilon\sqrt{(R+S)/(RS)}.
\]
The coprime restriction is automatic because the character is zero at a shared prime. The lower size \(N^\rho\) gives a fixed-power saving when \(\epsilon\) is small. This step is the genuine arithmetic quadratic-character averaging, not the assumption that the Jacobi signs are balanced inside individual physical additive pairs.

## 3. Native rough and squarefree carrier restoration

Return to (2). In the two original arrays impose \(P^-(d),P^-(e)>z\) exactly, which changes nothing on the intended carriers; keep their squarefree flags. First extend the row squarefree flags to all native rough units. The newly allowed rows have a real repeated prime \(p>z\) on one side. Their count is \(O(N/z+\sqrt N)\), using their actual multiples of \(p^2\), and the absolute label multiplicities are at most \(\tau(n)\tau(m)\). Fixed divisor moments and Cauchy therefore charge \(O(N L^C z^{-1/2})=o(M)\). No assertion about squarefreeness of an arbitrary numerical cofactor is used elsewhere.

On each row expand the exclusion of primes \(p\le z,p\nmid N\) by a literal Bonferroni polynomial truncated at an even \(K\asymp L^{1/4}\), using the complementary odd polynomial when a lower bound is needed. For (2) we require an *absolute* replacement, not a one-sided comparison of signed Jacobi summands. The pointwise discrepancy of either polynomial from the true rough indicator is zero if at most \(K-1\) relevant small primes divide that row, and otherwise is bounded by a fixed divisor power. The same is true of the other polynomial factor itself. The exceptional support indicator is bounded by \(O(2^{-K}\tau(n))\) or \(O(2^{-K}\tau(m))\), since \(\tau(j)\ge2^{\omega(j)}\). After multiplying the actual label multiplicities, fixed divisor moments in the two reflected variables show that the replacement costs \(O(N L^C 2^{-K})=o(M)\). All sums here are on actual integers on the one fixed target.

Each opened small squarefree stride \(D_1\mid n\), \(D_2\mid m\) has size at most
\[
 z^K=\exp(O(L^{3/4}))=N^{o(1)} .
\]
There are \(N^{o(1)}\) choices for the two numerical sieve divisors (the bound is on the product of their primes, not on an unrestricted list). Keep only \((D_1D_2,N)=1\); choices sharing a prime with one another contribute no actual row. They are odd. Because the retained \(d,e\) are themselves \(z\)-rough, the true strides are
\[
 r=dD_1,\qquad s=eD_2 ,
\]
squarefree, with exactly these numerical incidences and no collision within either stride. Whenever the two strides are coprime,
\[
 (d/e)=(r/s)(D_1/e)(d/D_2)(D_1/D_2).                       \tag{7}
\]
All the short-character factors after \((r/s)\) in (7) are fixed one-arm phases or a constant, of absolute value at most one. Thus each opened term is exactly of the form in §2: on fixed \(D_1,D_2\) use the unique coefficient on \(r=dD_1\) and on \(s=eD_2\), absorb these phases, and keep actual squarefree and target-unit blocks. The upper stride exponents in (1) are altered by \(o(1)\) only; their lower exponents remain at least \(\rho\). Both the twisted nonzero bound (5) and the quadratic-large-sieve zero bound for (6) are fixed-power small. Summing over all opened polynomials keeps a fixed-power saving. Restoring their physical discrepancies and the raw squarefree comparison proves (2).

This proof deliberately uses only a subpower rough floor (the stated native floor, or likewise \(\exp(L^c)\) with any fixed \(c<1\) on choosing \(K\) a smaller positive log power). An arbitrary fixed *power* rough cutoff with growing sieve degree cannot be inserted into the same numerical exponents.

## 4. Positive gross mark mass with its correct scale

For the prime-tag example apply the same physical restoration to the *untwisted* count of all occurrences. The ordinary Bettin–Chandee Theorem 1 gives its usual zero mode: the sufficient inequalities from the companion [two-switched-cofactor comparison, (2)](https://github.com/MakiseKurisu816/goldbach-research/blob/0be2058b3aa710ca7ec014118606d2f183b84630/papers/gpt-zl-two-switched-large-mobius-cofactors-and-bettin-chandee-diagonal-deletion-20261231/README.md) are
\[
 (7/10)(x+y)+u/4+3/20<1,\qquad (7/8)(x+y)+u/8<1.
\]
The more restrictive (1) implies both, since the corresponding left differences are respectively \((u-\min(x,y))/20\) and \(3(u-\min(x,y))/8\).

For each original pair of distinct prime tags \(d,e>z\), prime to \(N\), the numerical zero-mode weight before the small-prime exclusions is \(\varphi(N)\int W/(de)\). At every omitted trial prime \(p\le z,p\nmid N\), the two unit-affine congruence forms have exactly two distinct forbidden classes, hence survivor factor \(1-2/p\). This can equally be read from the actual CRT denominators in the opened polynomial (the two selected trial-prime sets must be disjoint). The positive local measures have probabilities at most \(2/p\); their truncated product differs from the full survivor product by the usual factorial tail at degree \(K\), which is \(O_B(L^{-B})\) for every fixed \(B\). Multiplying by reciprocal tag weights, this is negligible even at the original \(M\) scale. The remaining zero mode is therefore
\[
 (1+o(1))\varphi(N)\int W
 \prod_{\substack{p\le z\\p\nmid N}}(1-2/p)
 \left(\sum_{N^a<d\le N^b,\ d\ {\rm prime}}\frac1d\right)
 \left(\sum_{N^c<e\le N^f,\ e\ {\rm prime}}\frac1e\right).
\]
The excluded possible tag equality and primes dividing the moving target cost \(O(L^{O(1)}N^{-\rho})\) in the harmonic factors, hence may be restored in this displayed main. Ordinary prime Mertens gives the two fixed log ratios. Also uniformly in the even target, elementary Euler factors and Mertens give
\[
 \frac{\varphi(N)}N\prod_{\substack{p\le z\\p\nmid N}}(1-2/p)
  =(1+o(1))\,\mathfrak S(N)e^{-2\gamma}/(\log z)^2 .
\]
Target primes exceeding \(z\) affect the comparison by \(1+O(L/z)\). Thus the actual positive gross mass is \((e^{-2\gamma}\log(b/a)\log(f/c)+o(1))LM\), since \((\log z)^2=L\). On genuine target-unit rows the Jacobi symbol is always \(+1\) or \(-1\). Combining the gross mass with (2) proves (3).

## 5. Scope

This result prices an actual arithmetic sign between two proper divisor labels at the native floor. It takes place on the original integer pairs and includes actual squarefree and target-unit multiplicities. It can be applied to signed one-arm label arrays as in (2), not to an arbitrary correlated support mask on both remaining factors. In (3), primality is imposed only on the **displayed** two labels, not on the other factors of the rows. In particular none of (1)–(3) supplies a positive Goldbach lower, a four-prime representation theorem, a positive same-even hard square, or a bound for the full two-row Möbius-sign correlation.