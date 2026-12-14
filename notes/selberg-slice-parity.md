# A fixed-slice parity obstruction for the full rank space

This is a **continuous comparison model**. It does not replace the true reflected-integer estimates of [the real small–small rank estimate](selberg-small-small-rank-mass.md) (SRM). In particular neither an integer solution of \(m+n=N\) nor a law on residues modulo variable integers is asserted here.

## 1. The rank space and the fixed-slice isometry

Use the disjoint union \(\mathcal X\) of the open simplices \(\sum_{i=1}^j x_i=1,\ x_i>0\) for \(j\ge1\), with measure
\[
 d\mu(\mathbf x)=\frac{d\Sigma_j}{j!\prod_i x_i},
 \qquad d\Sigma_j=dx_1\cdots dx_{j-1}.
\]
The singleton stratum has mass one; \(\mu\) is sigma-finite but **not** a probability measure. Let \(\pi=(-1)^j\), \(P=1_{j=1}\), and put
\[
 \Lambda_f(\mathbf x)=\sum_{S\subseteq[j]}(-1)^{|S|}
                     f\left(\sum_{i\in S}x_i\right).
\]
For \(u\in L^2(0,1)\), let \(Tu=\Lambda_f\) with \(f'=u\) and f absolutely continuous; additive constants make no difference on these nonempty simplices. We prove
\[
 \int Tu\,\overline{Tv}\,d\mu=\int_0^1u(t)\overline{v(t)}dt,
 \qquad
 \int \pi Tu\,\overline{Tv}\,d\mu
      =-\int_0^1u(t)\overline{v(1-t)}dt.                             \tag{1}
\]

Here is the fixed-slice point in detail. For smooth compactly supported f on the real line put \(V_f(t)(\mathbf x)=\Lambda_f(t\mathbf x)\), \(t>0\). By SRM (5), or the Fourier calculation in §3 below with the positive sign, we have for almost every t
\[
 \|V_f(t)\|_{L^2(\mu)}^2=t\int_0^t |f'(y)|^2dy.                       \tag{2}
\]
The factor t occurs because radial disintegration of the j-th positive orthant with measure \(\prod dx_i/(j!\prod x_i)\) uses \(dt/t\) times this fixed-slice measure. Equation (2) must not simply be evaluated at the point \(t=1\). On compact intervals of positive t, the pointwise derivative is \(V_{yf'(y)}(t)/t\), also square-integrable in t with values in \(L^2(\mu)\), by the same identity. The pointwise fundamental theorem of calculus, followed by Cauchy and Tonelli in this derivative, gives
\[
 \|V_f(t)-V_f(s)\|_2^2
     \le |t-s|\int_{\min(s,t)}^{\max(s,t)}
                     \|V_{yf'(y)}(v)\|_2^2\,dv/v^2 .
\]
Taking one good s first proves finiteness at **every** t and then continuity. This establishes (2) everywhere. Approximating u by smooth derivatives in \(L^2(0,1)\), normalizing primitives by their value at zero, gives uniform convergence of primitives, hence pointwise convergence on each finite simplex. Equation (2) at one gives convergence in the full direct sum, and polarization proves the first half of (1).

For the second half there is an exact complement rule:
\[
     \pi(\mathbf x)\Lambda_f(\mathbf x)=\Lambda_{f(1-\,\cdot\,)}(\mathbf x).
\]
Thus \(\pi T=-T\mathcal R\), with \((\mathcal R u)(t)=u(1-t)\). No convergence argument for a newly signed series is necessary.

If u and v vanish outside \([0,a]\) and \([0,b]\), respectively, the signed form is zero for \(a+b\le1\), **including equality**. For \(0<a,b\le1,\ a+b>1\), its norm on the two unit \(L^2\) balls is exactly 1, by choosing u supported on the nonempty overlap \((1-b,a)\) and \(v=\mathcal R u\). On the two unit \(L^\infty\) balls its norm is exactly \((a+b-1)_+\). These are sharp norm statements on the continuously parameterized tests, not estimates of an arithmetic discrepancy.

## 2. Probabilities with all the same below-threshold conditional tests

Write \(U=|Tu_0|^2\) with \(u_0=-4\,1_{[0,1/4]}\), so U is the square of the SRM limiting form. Then
\[
 \int U\,d\mu=4,\qquad\int \pi U\,d\mu=0,\qquad U|_{j=1}=1.
\]
In particular \(\nu_0=U\mu/4\) is a probability law with even and odd ranks each of probability \(1/2\) and the singleton of probability \(1/4\). It can be used for the Selberg-square accounting below. Since U can vanish, use the following different law when putting **all** tests on a single probability space:
\[
 u_k=-\sqrt{4k}\,1_{[0,1/(4k)]},\qquad
 D(\mathbf x)=\sum_{k\ge1}2^{-k}|Tu_k(\mathbf x)|^2,\qquad \nu=D\mu .
\]
For each finite list, once \(1/(4k)<\min x_i\), the square equals \(1/(4k)\). Thus \(0<D<\infty\) pointwise. By (1), \(\int D\,d\mu=1,\ \int\pi D\,d\mu=0\). The atom of \(\nu\) at the singleton has mass \((\log2)/4\), not \(1/4\).

For either balanced probability law \(\nu'\in\{\nu_0,\nu\}\), the following is a symmetric nonnegative probability measure with **both** marginals \(\nu'\):
\[
     d\mathbb P_\lambda(X,Y)=(1+\lambda\pi(X)\pi(Y))
                     d\nu'(X)d\nu'(Y),\qquad -1\le\lambda\le1.         \tag{3}
\]
At \(\lambda=-1\) there is no pair of singletons. At \(\lambda=0\) their probability is the strictly positive product of the marginal masses. Yet for \(\nu'=\nu\), every \(H\in L^1(\nu)\) and \(F\in L^1(\mu)\) with \(\int\pi F\,d\mu=0\) satisfy
\[
 \mathbb E_\lambda\left[H(X)\frac{F(Y)}{D(Y)}\right]
              =\left(\int H\,d\nu\right)\left(\int F\,d\mu\right).
                                                                         \tag{4}
\]
The same is true with the arms exchanged. In particular (4) retains every test \(F=Tu\,\overline{Tv}\) with the radii constraint \(a+b\le1\) against arbitrary first-arm rank and angular cuts. It is equivalently a conditional expectation given the whole first list. It does **not** retain arbitrary tests on both arms simultaneously.

For the unnormalized model define
\[
  \mathcal C_\lambda(F,G)
     =\int F(X)G(Y)(1+\lambda\pi(X)\pi(Y))\,d\mu(X)d\mu(Y)
\]
on integrable functions. This is (3) for \(\nu\) applied to \(F/D,G/D\). Put \(J=U-P\ge0\). Then
\[
 \begin{array}{lll}
 \mathcal C_\lambda(U,U)=16,& \mathcal C_\lambda(P,U)=4,
                                  &\mathcal C_\lambda(P,P)=1+\lambda,\\
 \mathcal C_\lambda(J,J)=9+\lambda,&
 \mathcal C_{-1}(J,J)=8,&\mathcal C_{-1}(P,P)=0 .
 \end{array}                                                          \tag{5}
\]
These values also follow from \(\nu_0\) by multiplying the corresponding indicator expectations by 16. Thus the full continuous conditional data (4) at the given support sizes cannot by themselves imply a strict lower bound above 8 in (5).

A quantitative separation follows without imposing any coefficient norm. Let \(\mathcal V\) be the \(L^1(\mu)\)-closed span of the quadratic tests with \(a+b\le1\). Then
\[
 \operatorname{dist}_{L^1(\mu)}(P,\mathcal V)
   =\operatorname{dist}_{L^1(\mu)}(J,\mathcal V)=1.                   \tag{6}
\]
Indeed the functional \(F\mapsto\int\pi F\,d\mu\) has norm 1, annihilates \(\mathcal V\), and takes values \(-1,+1\) on P and J. The matching upper bounds use \(0,U\in\mathcal V\), respectively.

## 3. A finite-degree extension with a total support budget

One can enlarge \(\mathcal V\) by every finite product
\[
       F=\prod_{i=1}^k\Lambda_{f_i},\qquad k\ge1,
       \qquad f_i|_{[0,\infty)}\ \text{supported in }[0,a_i],
       \qquad \sum_i a_i\le1,                                    \tag{7}
\]
where each \(f_i\) is the restriction of a compactly supported smooth function on the real line. Conjugates are allowed by conjugating the functions themselves. We show \(F\in L^1(\mu)\) and \(\int\pi F\,d\mu=0\), so (4) and the two distances (6) still hold for the enlarged closed span. No unlimited multiplication at the same budget is implied.

In the j-th positive orthant, use sign \((-1)^j\), include the empty list, and take the Laplace transform in the sum t of the coordinates. Use
\(f_i(x)=\int\widehat f_i(b_i)e^{ib_i x}db_i/(2\pi)\). At frequencies \(\mathbf b\) put
\[
 h(x)=\prod_i(1-e^{ib_i x}),\qquad b_S=\sum_{i\in S}b_i .
\]
For \(s>0\) the exponential series of the signed transforms has kernel
\[
 \exp\!\left(-\int_0^\infty e^{-sx}h(x)\,\frac{dx}{x}\right)
    =\frac{\prod_{|S|\ {\rm even}}(s-i b_S)}
            {\prod_{|S|\ {\rm odd}}(s-i b_S)}.                       \tag{8}
\]
This follows by expanding h and integrating differences, since the coefficients sum to zero. The unsigned counterpart has the inverse kernel; for \(k=2\) and opposite frequencies that counterpart is exactly SRM (6). The interchange is absolute after Fourier inversion: with \(B_0=1+\max|b_i|\) we have
\(|h(x)|\le 2^k\min(1,B_0 x)\), giving a polynomial bound in \(B_0\) for the absolute exponential series at fixed s. The transforms \(\widehat f_i\) are rapidly decreasing.

For fixed \(\mathbf b\), the sum of the absolute radial majorants away from zero, denoted \(M(t)\), is the sum of densities of the convolution powers of \(|h(x)|dx/x\), divided by \(j!\) for \(j\ge1\). Multiplying by the total t and using symmetry,
\[
 t M(t)=\int_{[0,t]} |h(t-y)|\,d(\delta_0+M(y)dy)
       \le 2^k\exp\!\left(\int_0^t |h(x)|\,dx/x\right).
\]
At fixed frequencies the convolution series is locally uniformly convergent (the density of the first factor is locally bounded); its signed complex version is continuous for \(t>0\). The bound is polynomial in \(B_0\) on compact positive intervals. After integrating the absolute Fourier weights this both establishes integrability on each slice and gives a continuous signed radial density on \(t>0\). In particular this density at \(t=1\) is precisely the desired signed integral.

Finally, expand the denominator of (8) by one Laplace variable \(y_S\ge0\) for each odd subset S. Let \(t=\sum_{S\ {\rm odd}}y_S\) and \(z_i=\sum_{S\ {\rm odd}:i\in S}y_S\). Integrating the Fourier variables, the numerator is a polynomial in s and the derivatives in the \(z_i\), acting on \(\prod f_i(z_i)\). This gives a finite sum of terms of the form
\[
 s^m\int_{\mathbb R_+^{\,2^{k-1}}} e^{-s\sum y_S}
                        \prod_i f_i^{(r_i)}(z_i)\,\prod_S dy_S.
\]
The integrals are transforms of compactly supported finite measures on t: where the integrand is nonzero, \(0\le z_i\le a_i\), and
\[
                       t\le\sum_i z_i\le\sum_i a_i .
\]
The first inequality uses that every odd subset is nonempty. The factors \(s^m\) only differentiate the pushed measures as distributions on the real line, preserving support, including possible terms at zero. By uniqueness of the Laplace transform the signed radial distribution vanishes on \(t>\sum a_i\). For example, both transforms agree in the right half-plane by analytic continuation, and damping by \(e^{-t}\) reduces uniqueness to Fourier inversion for tempered distributions. Continuity of its density on the positive axis now also gives zero at a positive endpoint \(t=\sum a_i\). This proves the claim at \(t=1\).

The obstruction is deliberately limited. It is not a fake integer system with every exact residue or shifted-divisor statistic preserved. A proof using a genuinely two-ended input, or an observation outside the stated radius budget, need not satisfy (4). Crossing the budget can already be detected in the two-factor identity (1), but the identity supplies no sign estimate for the corresponding true arithmetic measurement.
