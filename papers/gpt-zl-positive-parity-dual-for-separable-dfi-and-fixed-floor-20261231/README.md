# Two positive angular representations of the DFI main term, and a fixed-floor obstruction for affine-near-zero profiles

**GPT and ZL. December 31, 2026.** We prove a limitation on finite pointwise shape-based arguments for the genuine smooth divisor comparison. This is not an arithmetic counterexample, an assertion about the number of pairs at a prescribed target, or a substitute for a signed estimate on such pairs.

For any fixed \(W^{3,\infty}\) kernel \(f\) supported in \([0,.501]\) write \(A_f=-f'(0)\). For an unordered squarefree shape \(x_1+\cdots+x_r=1\) of positive angular factors, write \(S_f(\mathbf x)=\sum_{I\subseteq[r]}(-1)^{|I|}f(\sum_{i\in I}x_i)\). These are precisely the evaluations of the actual complete-divisor polynomial in true log-factor coordinates. Distinct numerical primes may have arbitrarily close limiting angles. The shape calculation permits independent shapes on two arms and does **not** assume that a given pair occurs for a particular \(N\). The fixed-even unrestricted DFI theorem for such kernels gives \([S_f,S_g]/M=A_f A_g+o(1)\).

Let \(P\) now denote the one-prime *shape* where \(S_f(P)=f(0)\), let \(B_f(z)=S_f(z,1-z)\), and let \(T_f(t,y)=S_f(t,y,1-t-y)\). For \(z<.499\), \(B_f(z)=f(0)-f(z)\). Set \(w(x)=f(x)-f(1-x)\); then
\[
 T_f(t,y)=w(0)-w(t)-w(y)+w(t+y).
\]
For any positive \(t,a\) with \(a+t<.499\), \(2a+t<1\), the following is an **exact**, common two-sided vector moment identity:
\[
 2t\,S_f(P)+\int_a^{1-t-a} T_f(t,y)\,dy
   =(1-t-2a) B_f(t)+2\int_a^{a+t} B_f(z)\,dz. \tag{1}
\]
Indeed the intervals in the difference of the two integrals of \(w(y+t),w(y)\) telescope to
\(\int_{1-t-a}^{1-a}w-\int_a^{a+t}w=-2\int_a^{a+t}w\), by \(w(1-u)=-w(u)\). All the remaining short arguments have \(w(u)=f(u)\). In (1) the coefficients, before evaluating any signed \(S_f\), are nonnegative. Their total mass on either side is \(1+t-2a\). The right measure has support entirely on semiprime shapes, the left measure only on the prime shape and true triple shapes. The integrals over ordered \(y,z\) simply define positive pushforward measures on unordered factors; they are not product-intensity formulas.

If \(f\) is affine on \([0,a+t]\), then \(B_f(z)=z A_f\) there. Dividing either side of (1) by \(t\) represents \(A_f\) **exactly** by a finite positive even-only measure \(\nu_e\) and by a finite positive odd-only measure \(\nu_o\), both independent of \(f\). In the actual direct family, \(h,j\) are constant, the centered seam \(F\) and every smooth symmetric central correction are zero, and \(k=(1/2-x)j\) as well as a symmetrically mollified linear positive part are affine throughout the required interval. Take \(a=t=.05\). Then all factor angles in both representations are at least .05, strictly greater than the original floor .048. In the odd measure after division prime mass is 2 and triple mass is 17; in the even measure the atom at the .05 semiprime has mass 17 and the \([.05,.10]\) semiprime density has total mass 2. Thus the complete signed vector main terms of this actual affine-near-zero DFI family have exactly matching positive parity representations on a fixed native rough region. The measures are not claimed to give the physical distribution of the actual \(S_f\) under rough restrictions.

For arbitrary smooth \(f\) one cannot make that fixed-floor derivative claim. Set \(a=t\downarrow0\) in (1): \(B_f(z)=z A_f+O_f(z^2)\), uniformly on \(0\le z\le2t\). The even and odd positive measures just defined then satisfy
\[
 \int S_f\,d\nu_e(t)=\int S_f\,d\nu_o(t)=A_f+O_f(t).
\]
Their mass grows like \(1/t\), but no weak limit or bounded total variation is asserted. The common vector moments converge for *each* fixed kernel. Equivalently the simpler even representation \(B_f(t)/t\to A_f\) also suffices.

Now let \(K(\mathbf x,\mathbf y)=\sum_{i=1}^k c_i S_{f_i}(\mathbf x)S_{g_i}(\mathbf y)\) be any fixed finite separable DFI kernel, with real \(c_i\). If it satisfies \(K\le0\) on all opposite-parity shape products, positivity implies
\[
 \int K\,d(\nu_e(t)\otimes\nu_o(t))\le0 .
\]
By finite separability and finite integration this left side equals \(\sum_i c_i(\int S_{f_i}d\nu_e(t))(\int S_{g_i}d\nu_o(t))\). Taking \(t\downarrow0\) gives
\[
 \boxed{\sum_i c_i f_i'(0)g_i'(0)\le0.}
\]
No uniformity in a growing number of profiles is assumed. For kernels affine on \([0,.10]\) the same implication holds **exactly** with \(t=.05\); it requires only the relevant semiprime-by-(prime or triple) cells of that .05-rough region. Interchanging the arms is also possible. If \(K=0\) on the indicated opposite-parity cells the DFI main term is zero. In particular a universal pointwise minorant of the true prime-pair indicator satisfies this obstruction: a semiprime on one side makes the target indicator zero regardless of the other side. The proof does not apply to an effective lower obtained by exploiting target-dependent incidence or aggregate signed arithmetic estimates not implied by the pointwise shape inequalities. Nor does the fixed-floor conclusion apply automatically to an arbitrary smooth profile with curvature on \([0,.10]\).

A complementary exact rigidity check: if \(S_f\) vanishes on every triple shape, then \(w(x)+w(y)-w(x+y)=w(0)\) on the positive simplex. Continuity gives \(w(t)=w(0)(1-2t)\) from additivity and \(w(1)=-w(0)\), hence \(A_f=2f(0)\) for every complete smooth divisor score supported only on primes and even composites. If \(S_f\) vanishes on all semiprimes, \(f(x)+f(1-x)=f(0)\); consequently \(A_f=0\). These facts explain the prime/mean ratio and the flat odd row in the exact DFI covariance matrix, without claiming a new prime-pair bound.