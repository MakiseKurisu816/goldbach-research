# Alternating signs on the actual low-gap strips

This is about the original absence gate, not an assertion that the sign of a divisor of a particular integer is predictable from its label. We measure the contribution **after summing on each exact label and each reflected cell**. For the small-least-prime column the error in the wrong direction is smaller than every fixed power of the small parameter. This is different from a fixed power estimate which would be larger than the principal term here.

## 1. Orientation, true labels, and statement

Use the even N, strict halves of \(J=[N/L^8,N-N/L^8]\), \(L=\log N,\ \nu=\log_N\), and \(H=\mathfrak S(N)N/(2L^2)\) of [the actual sign classes](maximal-sign-classes.md) (HX). Take the limits first in N, then in sufficiently small fixed positive \(\eta\) tending to zero. As there, ls bounds the first absolute limsup; rapid means \(O_{{\rm ls},q}(\eta^q)\) for every fixed q. Write
\[
  \sigma=\eta^{.9995},\quad \rho=\eta^{.9988},\quad
  Y=N^\sigma,\quad Z=N^\rho,\quad
  B=\sqrt N/L^A,\quad A\ge10^6\ {\rm fixed},\quad
  \delta=\eta^{.999},\quad D=B/N^\delta.
\]
Write \(m+r=N\), r in **either one fixed strict half**, m in the other, and use the gap \(\gamma(r)=.5-\max_{e\mid r,\ e\le\sqrt N}\nu e\). On m put
\[
 R_Y(m)=\mu^2(m)1_{P^-m>Y},\qquad
 s(m)=\prod_{p\mid m,\ p\le Z}p,\qquad L_s(m)=1_{s(m)=s}.
\]
Use precisely the cells of WP (*Two-sided erasure by actual small products, with the exact left prime payment*) through gap .048: their widths are at most \(\theta=\eta^{.9}\) or \(\eta^{.99}\), the first is \([0,\theta]\), and \(a_j=\sup I_j+10\theta,\ b=.099\). On a cell the **original** strip, restricted to \(P^-m>Y\), is
\[
 C_j(m)=R_Y(m)\!\!\!\sum_{\substack{d\mid m,\ D<d\le B\\
           \nexists\,v\mid d:\ a_j\le \nu v\le b}}\!\!\!\mu(d).
\]
There is no two-divisor exclusion on these cells.

On r restrict to \(z<P^-r\le N^{.012}\), with any fixed choice \(Y\le z\le Z\), including both endpoints. Use the positive magnitude of U on the left, or the positive and negative magnitudes of U **separately** on the right, with U from WP. Thus on these rows the underlying weight before the sign selection is \(M(r)=\mu^2(r)\sum_{d\mid r,d\le B}\mu(d)\); neither a prime nor two primes both above B have this minimum. The left weight is \(M_+\); on the right take \(M_+\) or \((-M)_+\), the latter entering the U product with a subsequent minus sign. Denote the chosen nonnegative magnitude by G, its restriction to \(I_j\) by \(G_j\). No nonzero weight is lost. Indeed if \(r=ph,\ p=P^-r\), squarefree, and \(M(r)\ne0\), there is \(e\mid h\) with \(B/p<e\le B\). Use e if \(\nu e\ge .5-\nu p/2\); otherwise use \(pe\) if \(pe\le\sqrt N\), or its complement if not. This gives \(\gamma(r)\le .006+O_A(\log L/L)<.048\).

Define
\[
    b_j=(L/N)\sum_rG_j(r),\qquad b_G=\sum_j b_j,\qquad
    T_{s,j}=H^{-1}\sum_{m+r=N} L_s(m)C_j(m)G_j(r).
\]
Labels in all sums are squarefree products \(s\le N\) of primes in \((Y,Z]\), including the unit. Write \(D_b(x)=\varrho(x/b)\) with the Dickman convention of HX. Then
\[
 \boxed{\displaystyle
         \sum_{s,j}(-\mu(s)T_{s,j})_+\quad\text{is rapid}.}           \tag{1}
\]
For each **fixed** \(k\ge0\),
\[
 \sum_{\omega(s)=k,j}
 \left|T_{s,j}-2\delta D_b^{(k+2)}(.5)\frac{b_j}s
                                     \prod_{p\mid s}\nu p\right|
       \ll_{{\rm ls},k} \delta\rho(\rho-\sigma)^k b_G+\text{rapid}.  \tag{2}
\]
Here and below an estimate with \(b_G\) on the right means the inequality before limsup, allowing in addition \(o_\eta(1)\). We also have
\[
      \sum_{\omega(s)\ge K_1,j}|T_{s,j}|
          \ll_{{\rm ls},K_1}\delta\rho^{K_1} b_G+\text{rapid}        \tag{3}
\]
for every fixed nonnegative integer \(K_1\). In particular, uniformly on all sufficiently small \(\eta\) and then large N, the full contribution of rank k has strict sign \((-1)^k\) and absolute size asymptotic to
\[
                2\delta|D_b^{(k+2)}(.5)|\, b_G
                               \frac{(\rho-\sigma)^k}{k!}.            \tag{4}
\]
The asymptotic is in the stated order of limits. It applies to the positive magnitudes as specified; a minus sign for the negative part of the right U reverses the sign. In particular \(s=1,\ z=Z\) is the actual doubly Z-rough strip tested against the soft portion of that magnitude. No hard-column sign will be inferred from (1)–(4).

## 2. Exact scalar from the least-prime estimate

Put \(R=\log^2(1/\eta)\). For \(s\le N^{\rho R}\), \(x\mid s\), write \(\omega=\nu x\) and
\[
 f(v)=D_b(.5-v)-D_b(.5-\delta-v),\qquad
 I_j(\omega)=\int_{[0,a_j-\omega)}
                    f(\omega+t)\,d\varrho(t/\rho).
\]
In this formula only, \(I_j(\omega)\) denotes the integral, not the cell. The Stieltjes measure includes the unit atom at zero. Up to rapid error **in summed absolute value** over \(s,j\), the answer is
\[
     T_{s,j}=\frac{2e^{-\gamma_E}b_j}{\rho s}
                   \sum_{x\mid s}\mu(x) I_j(\nu x)                    \tag{5}
\]
with zero on the right for larger s.

Here are the details. Use SPf (*A maximal physical-prefix estimate on the small-least-prime column*) §§2–3 with the free prime \(p=P^-r\). The gap decision is a Boolean test on the divisors of h and p times those divisors. At fixed h each comparison is a point, an interval or a constant in p; \(p\mid h\) gives only isolated contacts. Thus the weights, and their absolute values, meet the variation conditions of LS (*A fixed-target distribution estimate for the full small-least-prime arm*) (1). There are finitely many cells at fixed \(\eta\), and \(\sum_j G_j=G\le\tau(r)\). In particular \(b_G\) is at most polynomial in \(1/\sigma\) by SPf §2. The large-label and common-prime exceptions there apply unchanged: use the same absolute envelope and charge no cell count to the large-label bound.

On the actual squarefree line \(m=sv,\ P^-v>Z\), the strip divisor is uniquely \(d=xq,\ x\mid s,\ q\mid v\). Its test depends on \(x,q\) and the fixed cell only. Thus it can be inserted without change into SPf (3), with progression modulus \(sqe\) and \(e\mid v\) from the through-Z approximating polynomial. This leaves \(\nu(sqe)\le .5+\rho R+(2K+6)\rho<.50025\), for \(K=2\lceil R\rceil\). At each modulus the factor q is its whole part above Z, and the remaining list has at most \(4^{1/\sigma}\) choices of \(s,x\). Such factors and the number of cells enter only the \(o_\eta(1)\) errors. The model approximation uses the survival at rates \(1/p\) for \(p\mid s\), \(1/(p-1)\) otherwise off N, giving SPf (4). The error polynomials are charged with the complete sums of the b-masses and the same reciprocal upper bounds of SPf. Their gains are rapid. Consequently the inner scalar before replacing primes by integrals is the reciprocal sum of \(\mu(q)\) on the indicated strip and absence test with \(P^-q>Z\). The reciprocal weights \(1/\varphi(q)\) are interchangeable with \(1/q\) here. Restoring primes of N in this scalar and in the label sums has negligible cost, as in SPf.

Factor \(q=t_0Q\) at threshold \(N^b\), with \(t_0\) its entire small part. Since \(2a_j<b\), absence is exactly \(xt_0<N^{a_j}\). In fact either a single prime is in the prohibited interval, or all the small primes have exponent below \(a_j\) and a first crossing ends below \(2a_j\). No argument on the true minimum of an unmarked quotient is used. The reciprocal \(Q\)-sum is \(f(\omega+\nu t_0)+o_\eta(1)\), by the finite-slot evaluation in WP §2 and *A nonnegative left arm and the exact sign of its calibration* (LC) §2. The cumulative for \(t_0\) is \(\varrho(t/\rho)\) in the limit by SPf (5): its upper prime cutoff is now automatic. Uniformity follows from uniform convergence of the nonconstant cumulatives at fixed parameters, with the unit atom kept exactly; the variation of f is bounded. This proves (5).

## 3. The label differences and their signs

Fix \(r_j=\min(.001,a_j/2)\). Since \(\omega\le\rho R=o(\theta)\), partial summation and the factorial Dickman tail give, uniformly on the indicated labels,
\[
 \begin{split}
 I_j(\omega)
 &=f(a_j)\varrho((a_j-\omega)/\rho)
          -\int_0^{a_j-\omega} f'(\omega+t)\varrho(t/\rho)\,dt\\
 &=\int_0^{r_j}\int_0^\delta
             D_b''(.5-\omega-t-v)\,dv\,\varrho(t/\rho)\,dt
                     +\text{rapid}.                                  \tag{6}
 \end{split}
\]
In the first equality there is **no** subtraction of \(f(0)\). The truncated tail and endpoint are rapid even after the reciprocal sums and other polynomial factors: \(r_j/\rho\gg\eta^{-.0088}\). The function f and its first derivative are bounded in the full range, including any fifth-prime transition.

For any squarefree s with k prime factors \(p_i\), set \(y_i=\nu p_i\). Summing the main term of (6) with the signs of (5) gives exactly
\[
 \int_0^{r_j}\!\!\int_0^\delta\int_{\prod_{i=1}^k[0,y_i]}
 D_b^{(k+2)}(.5-t-v-u_1-\cdots-u_k)
     \,d\mathbf u\,dv\,\varrho(t/\rho)\,dt .                          \tag{7}
\]
For \(k=0\) the innermost integral is evaluation. This follows by k successive applications of \(F(x)-F(x-y)=\int_0^yF'(x-u)\,du\).

All arguments in (7) lie in \([.497,.501]\) for small \(\eta\). This compact interval lies strictly between \(5b\) and \(6b\). On every interval between successive multiples of b the function \(D_b\) is real analytic by induction using
\(xD_b'(x)=-D_b(x-b)\) for \(x>b\) and the constant initial segment. For \(x>b\) off the transition points,
\[
 xD_b^{(j+1)}(x)=-D_b^{(j)}(x-b)-jD_b^{(j)}(x).
\]
Positivity of Dickman's function and induction on j show that every positive derivative order has strict sign \((-1)^{j+1}\) on the left-hand side. Derivatives of positive order on the initial constant interval are zero. This gives the exact sign \((-1)^k\) of (7), including for unbounded k at the intermediate parameter stage. The discarded errors in (6) cost at most a rapid factor times the polynomial bound \(O((\rho/\sigma)^2 b_G/\rho)\), since the sum over x costs \(\tau(s)\). Hence (1).

For fixed k the integrand in (7) is its value at .5 plus \(O_k(t+v+k\rho)\). The moments \(\int_0^\infty\varrho(t/\rho)\,dt=\rho e^{\gamma_E}\) and \(\int_0^\infty t\varrho(t/\rho)\,dt\ll\rho^2\) give (2), since \(\delta<\rho\). For the first normalization, the Laplace transform F of \(\varrho\) on the positive axis satisfies \(zF'(z)=(e^{-z}-1)F(z)\) by integration by parts, and \(F(z)\sim1/z\) at positive infinity. Thus \(\log F(0)=\lim_{z\to\infty}(\int_0^z(1-e^{-u})\,du/u-\log z)=\gamma_E\). Also
\[
 \lim_{N\to\infty}\sum_{\omega(s)=k}\frac{\prod_{p\mid s}\nu p}{s}
      =\frac{(\rho-\sigma)^k}{k!}
\]
by prime reciprocal summation and the negligible repeated diagonals; \(k\rho<\rho R\) eventually for fixed k.

For a uniform tail apply the analytic derivative bound \(|D_b^{(k+2)}(x)|\le C^{k+1} k!\) on the compact interval above. It follows by a finite cover of complex neighborhoods there and Cauchy's estimate, with the factor \((k+2)(k+1)\) absorbed into the exponential. For each fixed \(\eta\) the sum over k is finite. The upper bound for the reciprocal sum at rank k is \((\rho-\sigma)^k/k!\) in limsup, by enlarging to all ordered choices. In (7) this yields the geometric bound (3) after summing \(k\ge K_1\).

Finally \(b_G\) is bounded below by an absolute positive constant on the three indicated magnitudes. For the positive part use five prime exponents near \((.009,.24775,.24775,.24775,.24775)\); every pair is below .5 and every triple above .5. The true value is \(1-5+10=6\). For the negative part use three near \((.009,.494,.497)\), giving \(1-3=-2\). In both choose disjoint ordered prime intervals by tiny perturbations within the open inequalities while preserving sum one. Hold all but the last exponent in small fixed intervals and take the last prime so that r lies in \([N/4,N/3]\) or \([2N/3,3N/4]\) as appropriate. Ordinary PNT and reciprocal summation give \(\gg N/L\) rows without repetitions. This proves the strict aggregate assertion (4). The much larger absolute errors that arise on the hard columns cannot be used to extend this sign assertion to them.
