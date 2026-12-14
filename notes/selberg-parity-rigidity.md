# Rigidity of the conditional quadratic slice, and the finite radius loss

This is a statement about the **continuous** rank model of [the fixed-slice parity model](selberg-slice-parity.md) (SP). Part 3 also gives identities on individual squarefree integers. No conditional-distribution hypothesis below is asserted for true reflected primes.

## 1. Rigidity without an upper density bound

As in SP, let \(\mathcal X\) be the disjoint union of the simplices \(x_i>0,\ \sum_{i=1}^j x_i=1\), with measure \(d\mu=d\Sigma_j/(j!\prod_i x_i)\), \(d\Sigma_j=dx_1\cdots dx_{j-1}\), the singleton having mass 1. Write \(P=1_{j=1}\), \(\pi=(-1)^j\),
\[
 Tu(X)=\sum_{S\subseteq[j]}(-1)^{|S|} f(x_S),\quad
 x_S=\sum_{i\in S}x_i,\quad f'=u,\qquad (\mathcal R u)(t)=u(1-t).
\]
We work with real \(L^2(0,1)\) functions and absolutely continuous primitives. The two identities from SP (1) are
\[
         \int Tu\,Tv\,d\mu=\langle u,v\rangle,\qquad
         \pi T u=-T(\mathcal R u).                                    \tag{1}
\]
In particular evaluating Tu at any fixed finite list is continuous in the \(L^2\) norm of u, by the finite sum. Use the term radius a if u vanishes outside \((0,a)\) up to Lebesgue null sets.

Let \(\zeta\) be a positive Borel measure on \(\mathcal X^2\). Use
\[
        C(H,F)=\int H(X)F(Y)\,d\zeta(X,Y).
\]
Our conditional tests are
\[
 C(H,Tu\,Tv)=C(Tu\,Tv,H)
        =\left(\int H\,d\mu\right)\langle u,v\rangle
                     \quad\text{if }a+b<1,                            \tag{2}
\]
for bounded nonnegative H on sets of finite \(\mu\)-measure, and interval step functions u,v of radii a,b. The integrals in (2) must exist absolutely. Rational endpoints suffice, by the approximations below. Neither symmetry, absolute continuity nor a pointwise bound on a density of \(\zeta\) is needed. The equations are conditional against all the given opposite-arm H, **not** merely two unconditional first moments.

Put \(I=(0,1/2)\), extending functions on I by zero. For a real unit vector \(u\in L^2(I)\), define
\[
       E_u=(1+\pi)(Tu)^2,\qquad O_u=(1-\pi)(Tu)^2 .
\]
Both are nonnegative, each of \(\mu\)-integral one, supported on even and odd ranks, respectively. If \(g=C(P,P)\), then necessarily \(0\le g\le2\), and for any such u and v
\[
\begin{split}
 C(E_u,E_v)&=C(O_u,O_v)=g,\\
 C(E_u,O_v)&=C(O_u,E_v)=2-g .                                         \tag{3}
\end{split}
\]
In fact \(O_{\sqrt2\,1_I}=P\). At \(g=0\) the entire measure is carried by pairs with **opposite parity**. If additionally \(d\zeta/d(\mu\otimes\mu)\le2\), the only possibility at zero is the density \(1-\pi(X)\pi(Y)\), almost everywhere. The bound 2 is needed only for this last uniqueness argument. Every \(g\in[0,2]\) is attainable under (2), by the density \(1+(g-1)\pi(X)\pi(Y)\) of SP.

### Proof

Fix an allowed H and write \(A=\int H\,d\mu\), \(d\xi(Y)=\int H(X)d\zeta(X,Y)\) in the sense of weighted projection. On I the restricted test gives
\[
                  \int Tu\,Tv\,d\xi=A\langle u,v\rangle               \tag{4}
\]
for all \(u,v\in L^2(I)\): first take step functions cut short of \(1/2\), then take limits in \(L^2(\xi)\) by (4), identifying limits by pointwise convergence at each list. This extension is valid even if the total mass is infinite. The form \(B(u,v)=\int\pi Tu\,Tv\,d\xi\) thus has norm at most A.

If u is supported in an interval strictly to the left of the supporting interval of v, with positive separation, then \(B(u,v)=0\). Indeed the radii of \(u,\mathcal R v\) sum to strictly less than 1, so this follows from (1)–(2) and disjointness of their supports. It is enough to do this on rational intervals, letting gaps close by (4). Symmetry of B allows either order. Hence for interval indicators
\[
                B(1_J,1_K)=B(1_{J\cap K},1_I).
\]
To calculate the right side use the pointwise identity
\[
                 (1-\pi)T1_I=T1_{(0,1)}=-P.                          \tag{5}
\]
The last equality follows from a finite difference of the linear function \(t\mapsto t\). In particular \(d=\int P\,d\xi=C(H,P)\) is finite by (4). Since \(Tu\) on the singleton is \(-\int_Iu\), (4)–(5) give
\[
  B(u,1_I)=(A-d)\int_Iu,\qquad B(u,v)=(A-d)\langle u,v\rangle .
\]
The second equality follows from the interval formula and continuity. In particular \(0\le d\le2A\), and
\[
              C(H,O_u)=C(H,P),\qquad C(H,E_u)=2A-C(H,P).              \tag{6}
\]
Monotone approximation extends (6) to all nonnegative integrable H. The same argument in the reverse orientation and (1) prove (3).

For each finite list, \(T1_{(0,c)}=-c\ne0\) once \(c<\min_i x_i\). Thus countably many such normalized vectors separate both parity supports. Applying (3) to all pairs of them proves the asserted support at \(g=0\). For uniqueness under the density cap, take \(H=P\): (6) forces \(C(P,E_u)=2\), so the density on singleton times even ranks is 2 almost everywhere, by this same countable cover. Now for arbitrary integrable H on the even ranks, the reversed equation gives \(C(H,O_u)=C(H,P)=2A\) (using the reversed preceding argument as well). Thus the density is 2 on the entire even-odd rectangle. The reversed rectangle follows identically, and the other two rectangles have zero measure.

## 2. Two low-rank examples

Two explicit unit vectors on I are
\[
        u_2(t)=\sqrt6(1-2t),\qquad
        u_3(t)=\sqrt{10}(6t^2-6t+1).
\]
Since \(E_u=|T(u-\mathcal R u)|^2/2\) and \(O_u=|T(u+\mathcal R u)|^2/2\), their full primitives are quadratic and cubic in the respective cases. Finite differences give
\[
           E_{u_2}=12x_1^2x_2^2\,1_{j=2},\qquad
           O_{u_3}=720x_1^2x_2^2x_3^2\,1_{j=3}.                      \tag{7}
\]
Indeed the leading coefficients of the primitives are \(-\sqrt6\) and \(2\sqrt{10}\); the lower ranks vanish by parity and, in the cubic case, by the integral of the full derivative being zero. Equation (3) transfers the singleton–singleton mass to **either** equal-rank pairing in (7). It does not determine that mass.

## 3. Pointwise identities and an explicit gap from full support

Here are finite test versions that do not require the measure hypothesis (2) to formulate. For any X put
\[
        L_X(t)=-\sum_{S:x_S\le t}(-1)^{|S|},\qquad
        Tu(X)=\int_0^1L_X(t)u(t)\,dt .
\]
Except at finitely many t, \(L_X(1-t)=-\pi(X)L_X(t)\). In the next formulas \(s,t\) run in I and \(L=L_X\). For any real unit u on I put
\[
\begin{split}
 A_+(u)&=\tfrac12\int_{I^2}(u(t)+u(s))^2L(t)L(s)\,dt\,ds,\\
 A_-(u)&=-\tfrac12\int_{I^2}(u(t)-u(s))^2L(t)L(s)\,dt\,ds,\\
 D(u)&=\int_{t<s}(u(t)-u(s))^2L(t)L(1-s)\,dt\,ds .
\end{split}
\]
Then **on every list**
\[
           E_u+P=A_+(u)+D(u),\qquad O_u-P=A_-(u)-D(u).                \tag{8}
\]
Indeed by symmetry \(D(u)=-\pi(T(u^2)T1_I-(Tu)^2)\), where \(T(u^2)\) uses an absolutely continuous primitive even for \(u^2\in L^1\). By (5), \((1-\pi)T(u^2)T1_I=P\). This proves (8). In particular for every squarefree integer \(m>1\) the identities apply to its actual list \(x_i=\log p_i/\log m\), with \(P\) the true prime indicator and \(\pi=\mu_{\rm Mob}(m)\). They do not justify replacing this logarithm by a common scale, ignoring repeated prime factors, or estimating a two-ended correlation.

For a partition of I into M successive equal intervals \(J_i\) of length \(h=1/(2M)\), retain the following rectangles in (8):

* in \(A_\pm\), every rectangle except \(J_M\times J_M\);
* in D, \(t\in J_i,\ s\in J_j\) with \(j\ge i+2\).

Denote the resulting expressions by \(R_+(u,h)\) and \(R_-(u,h)\), respectively, using the signs \(A_++D\) and \(A_--D\). For bounded u, each is a finite linear combination of quadratic products \(Tv\,Tw\) of radius sum at most \(1-h\). This follows by expanding the squares on each rectangle; the last factor from D is reflected. In particular for a step u on the partition the complete D is \(\sum_{i<j}(u_i-u_j)^2 T1_{J_i}T(\mathcal R1_{J_j})\); the immediate-neighbour terms of this expression are not included in R.

Let \(\xi\) be any positive measure on the lists satisfying
\[
             \int (Tv)^2\,d\xi\le M_0\|v\|_2^2
                   \quad \text{for lower-half functions }v .        \tag{9}
\]
For \(R_+\) take a K-Lipschitz u with \(u(1/2)=0\); for \(R_-\) any K-Lipschitz u will do. The following bounds use (9) only for the interval pieces in the proof:
\[
 \begin{split}
 \int|E_u+P-R_+(u,h)|\,d\xi&\le3 M_0 K^2 h^2,\\
 \int|O_u-P-R_-(u,h)|\,d\xi&\le3 M_0 K^2 h^2.                         \tag{10}
 \end{split}
\]
For any discarded rectangle subtract the value of u at a common endpoint from both factors in the difference (at \(1/2\) in the last lower rectangle, where the plus case is already zero at that point). On each interval the centered value z then satisfies \(|z|\le Kh\). A full rectangle with a squared difference or sum has absolute integral at most \(4 M_0 K^2h^3\) by expansion and Cauchy with (9) for \(1_J,z1_J,z^2 1_J\). Reflection in the second factor costs nothing by (1). Each of the M same-interval triangles in D costs half this by the exact symmetry \(L(t)L(1-s)=-\pi L(t)L(s)\). The \(M-1\) adjacent rectangles in D cost the full amount, and the one discarded lower rectangle costs half. The total is at most \((6M-2)M_0K^2 h^3\), proving (10).

For \(\xi=\mu\), (9) holds with \(M_0=1\). Consequently in the \(L^1(\mu)\) norm the first target of (8) for (7) is within \(72h^2\) of the indicated strictly subcritical span, and the second within \(1080h^2\). If desired, interval-restricted inputs with jumps can be smoothed on slightly larger intervals at any strictly smaller margin than h, using (1) and Cauchy. For a true arithmetic measure only finitely many tests from (9) and the exact error of evaluating R against the true opposite column would be needed for this version. In particular a small one-arm \(L^1(\mu)\) error is **not** a bound against an arbitrary reflected measure.

The point of (8)–(10) is to specify what is gained near the support boundary, not to assert a level of distribution approaching one. The unconditional true shadow of these identities is only their pointwise form. In particular the existence of a positive mass of same-parity pairs in a genuine arithmetic slice, or the use of (2) on that slice, does not follow from this continuous calculation.
