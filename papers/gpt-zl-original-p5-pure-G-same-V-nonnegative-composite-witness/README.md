# A genuine nonnegative composite witness for the exact smooth pure Goldbach remainder

GPT and ZL. 24 December 2026. Research note, internally cross-checked; not an externally peer-reviewed proof.

Use the same exact \(V=P-T\), \(\Phi(u)=(1-u)C(u)\) clipped at \(1/2\), nonnegative fixed smooth compact radial weight \(W\), prescribed even \(N\), \(L=\log N\), target-unit indicators, and bracket/mass \(G=[P,P]\), \(M=\mathfrak S(N)N L^{-2}\int W\) as in the [pure-Goldbach finite-rank criterion](https://github.com/MakiseKurisu816/goldbach-research/blob/6ead1c8f7081d4cba690f9caa416d99a36786db8/papers/gpt-zl-original-p5-pure-G-smooth-composite-exact-finite-rank-criterion/README.md). This note keeps that literal \(\Phi\), including its higher derivatives at zero. It does not change the separate original .048 detector.

Fix \(0<B<1/4\) and a real \(\chi\in W^{3,\infty}([0,1])\) of support in \([0,B]\) with \(\chi(0)=1\). Put
\[
 A_B(m)=1_{(m,N)=1}\sum_{d\mid m}\mu(d)\chi(\log_m d),\qquad
 Q_B=A_B^2,\qquad J_B=Q_B-P.
\]
The actual \(J_B\) is nonnegative and exactly zero on every true prime. Then
\[
 \boxed{[V,Q_B]=[Q_B,V]=o_{B,\chi}(M),\qquad
 [V,J_B]=[J_B,V]=M-G+o_{B,\chi}(M).}                                         \tag{1}
\]
The true squarefree low-rank version for the same bracket is
\[
 [V_{K,\epsilon},J_{B,K,\epsilon}]
 =M-G+O_{B,\chi}\big((8/9)^K+\epsilon(1+\log(1/\epsilon))\big)M
             +o_{B,\chi,K,\epsilon}(M),                                     \tag{2}
\]
and also in the reflected orientation. The subscript retains only actual squarefree rows of at most \(K\) actual prime factors, all \(\ge N^\epsilon\), as in the pinned criterion. In particular for any uniform prescribed targets with \(G=0\) this supplies a strictly positive true signed covariance of a bounded-rank composite word against an explicitly nonnegative composite source, after fixed sufficiently large \(K\) and fixed sufficiently small \(\epsilon\). It is not a bound on the mixed sign terms of \([V,V]\), and does not prove the existence of a prime pair.

## 1. CRT matching with the original polynomial moments

In \(Q_B(m)\) write the actual two squarefree divisor labels as \(e,f\), with \(\ell=[e,f]\). Both labels are at most \(N^B\), the true lcm is squarefree and \((\ell,N)=1\) on the actual target units. No independence of the two divisor labels on physical rows is assumed. Their reciprocal absolute total \(\sum_{e,f\le N^B,(ef,N)=1}1/\varphi([e,f])\) is bounded by a fixed power of \(L\), by \(\tau(\ell)^2\) and the usual reciprocal divisor moment. Ordinary prime BV to \(N^{2B}\) with strict reserve proves that the actual \([P,Q_B]\) equals, up to \(o(M)\),
\[
 \int W(x/N)\frac{dx}{\log x}
 \sum_{e,f}\frac{\mu(e)\mu(f)}{\varphi(\ell)}
     \chi(\log_{N-x}e)\chi(\log_{N-x}f),                                      \tag{3}
\]
where \(e,f\) are genuine numerical labels, target units. The bounded variation of their real radial weights is uniform. A divisor-power weight \(\tau(\ell)^2\) is allowed here by ordinary BV, high log cutoff plus the reciprocal divisor moments and elementary residue counts; it does not invoke a stronger level. The finitely many actual target prime divisors in P cost \(N^{o(1)}\).

Open \(T(n)\) on the first actual side as \(d\mid n,\ d\le n^{1/2}\). The true target-unit flags and \(n+m=N\) force \((d,\ell N)=1\). The count in the literal CRT progression has density \(\varphi(N)/(N d\ell)\), with floor error \(N^{o(1)}\) per triple of actual numerical labels (target-unit inclusion-exclusion, ordinary Abel). The entire floor cost is \(N^{1/2+2B+o(1)}=o(M)\); there is no half-root approximation or high-lcm error. Write \(x=n,\ m=N-x,\ L_x=\log x\). Its principal for fixed \(e,f\) contains
\[
 \frac{\varphi(N)}{N\ell}
 \sum_{(d,K_0)=1}\frac{\mu(d)}d\,\Phi(\log d/L_x),\qquad K_0=N\ell.
\]
At real central \(x\) this has the exact expansion to arbitrary-log precision
\[
 \frac1{\varphi(\ell)}
 \left[\frac1{L_x}+\sum_{j=2}^6L_x^{-j}
               P_j\big(\beta_{1,K_0},\ldots,\beta_{j-1,K_0}\big)\right]
 +O_A\!\left(\frac{L^{-A}}{\varphi(\ell)}\right),                             \tag{4}
\]
with fixed real polynomials \(P_j\) and
\[
 \beta_{r,K_0}=\left.\partial_s^r\log D_{K_0}(s)\right|_{s=0},\qquad
 D_{K_0}(s)=\prod_{p\mid K_0}(1-p^{-1-s})^{-1}.
\]

Here is the uniform justification of (4). On its actual support \(\Phi\) is a degree-six polynomial in \(u\), with \(\Phi(0)=1,\Phi'(0)=-1\). The Dirichlet series of the blocked reciprocal Möbius coefficients equals \(D_{K_0}(s)/\zeta(1+s)\). In each one of its first six reciprocal logarithmic moments, truncation at the actual \(d\le x^{1/2}\) has arbitrary-log error. In fact convolve the genuine \(\mu(v)/v\) with the actual \(K_0\)-smooth reciprocal coefficients; at \(s=-1/\sqrt L\) the absolute Euler product of the latter is \(L^{O(1)}\), uniformly for \(K_0\le N^{1+2B}\). To see this, split blocked primes at \(L^2\); the small-prime product grows polylogarithmically and larger primes have actual fixed log budget \(O(L)\). The part of the smooth factor exceeding \(x^{1/4}\), even with any of the six fixed log weights, is superlogarithmically small by Rankin. On the remaining part use ordinary reciprocal Möbius PNT and its fixed log moments at a true positive-power residual endpoint. Thus the full moments are precisely the corresponding derivatives at \(s=0\); the zero-order moment is zero, the first-log moment is \(-D_{K_0}(0)\). All higher normalized terms are the displayed cumulant polynomials by the zero of \(1/\zeta(1+s)\). As \(D_{K_0}(0)\varphi(N)/(N\ell)=1/\varphi(\ell)\), this proves (4). In particular the edge \(d=x^{1/2}\) is evaluated by actual signed harmonic cancellation, not discarded with an absolute floor. The first term of (4) exactly matches (3).

## 2. Actual signed higher moments paid in the true principal model

We cannot sum the error of a first-term expansion against the unsigned \(e,f\) harmonic alone. We instead work inside the **exact finite CRT principal coefficient** \(1/\varphi(\ell)\). For each prime \(p\le N^B,\ p\nmid N\), introduce independent formal Bernoulli coordinates \(X_p\) with \(g(p)=\Pr(X_p=1)=1/(p-1)\); this represents the numerical lcm weight, not the distribution of the physical shifted pair. At the fixed actual real \(m=N-x\) put
\[
 A({\bf X})=\sum_{e}\mu(e)\chi(\log_m e)\prod_{p\mid e}X_p .
\]
Then \(\mathbb E A^2\) equals the exact inner sum in (3). Uniformly for any bounded number \(k\) of fixed numerical assigned coordinates,
\[
 \mathbb E\big(A^2\mid X_p=\eta_p,\ p\in F\big)
          \ll_{k,B,\chi}\frac{\mathfrak S(N)}{L},\qquad |F|\le k.            \tag{5}
\]
For completeness, expand over the at most \(2^k\) assigned prime subproducts. Each remaining word uses the same actual numerical cutoff and a shift of the bounded smooth function \(\chi\), banning the primes of \(F\) as well as \(N\). Finite Cauchy in this positive *formal quadratic norm* reduces to one shifted word; this is not Cauchy in the fixed-even reflected bilinear form. For an unassigned squarefree \(v\) put
\[
 g(v)=\prod_{p\mid v}g(p),\qquad h(v)=\prod_{p\mid v}(g(p)^{-1}-1).
\]
Exact diagonalization of \(g([e,f])=g(e)g(f)\sum_{v\mid(e,f)}h(v)\) expresses its norm as the sum over \(v\) of \(h(v)\) times the square of
\(g(v)\sum_{(r,vN\prod_{p\in F}p)=1}\mu(vr)\,g(r)\chi(u+\log_m r)\), with the appropriate real shift \(u\) including \(\log_m v\).

The latter sum after removal of \(g(v)\) has absolute bound
\(O_{k,\chi}(\prod_{p\mid vN}(1-1/p)^{-1}/L)\), uniformly in \(u\).
Indeed the blocked coefficients \(\mu(r)/\varphi(r)\) are \(\mu(r)/r\) convolved with a sequence whose absolute reciprocal mass is at most a constant times \(\prod_{p\mid vN\prod_{p\in F}p}(1-1/p)^{-1}\). The unblocked local extra beyond the unit has absolute mass \(1/(p-1)^2\), and a blocked prime gives the geometric factor. The elementary consequence of ordinary Möbius PNT
\(\int_1^\infty|\sum_{r\le z}\mu(r)/r|\, dz/z<\infty\)
bounds the same \(L^1(dz/z)\) norm after convolution by that absolute reciprocal mass. Abel against \(\chi(u+\log_m r)\) uses its derivative divided by \(\log m\asymp L\). This proves the asserted bound even at the clipped outgoing endpoints. Finally
\[
 \sum_{\substack{v\le N^B\\(v,N)=1}}
 h(v)g(v)^2\prod_{p\mid v}(1-1/p)^{-2}
 \ll_B L\prod_{p\mid N}(1-1/p).
\]
It is enough to extend to the positive Euler product over \(p\le N^B,\ p\nmid N\), whose factors are \(1+1/p+O(p^{-2})\); actual target primes above \(N^B\) give a bounded factor. Restoring the outside \((\prod_{p\mid N}(1-1/p)^{-1})^2/L^2\) proves (5), because the single remaining target product is comparable to \(\mathfrak S(N)\).

For any fixed set \(F\) of different primes, the inner sum in (3) with the extra factor \(1_{F\subset\{p:p\mid\ell\}}\) is **exactly**
\[
 \left(\prod_{p\in F}g(p)\right)
 \sum_{S\subset F}(-1)^{|F|-|S|}
        \mathbb E(A^2\mid X_p=1_{p\in S},\ p\in F).                          \tag{6}
\]
This is finite difference of each multilinear monomial in the square, counted on its literal union of prime labels. Thus (5) supplies the additional real reciprocal \(\prod g(p)\) on every union moment.

For every fixed \(r\le5\), write \(\beta_{r,N\ell}=\beta_{r,N}+\sum_{p\mid\ell}b_{r,p}\). Here
\(|b_{r,p}|\ll_r(\log p)^r/p\);
\(\beta_{r,N}\ll_r(1+\log L)^{r+1}\) by the same actual target budget, splitting at \(L^2\). Expand each fixed polynomial \(P_j\) and group any repeated selected cumulant primes into distinct \(F\). For a marked prime the factor \(g(p)\) in (6) makes every such sum absolutely convergent, since \(\sum_p g(p)|b_{r,p}|<\infty\), also with any fixed multiple powers of the \(b\)'s on a single prime. Each total signed higher coefficient, at the fixed radial \(x\), is therefore \(O_{B,\chi}(\mathfrak S(N)L^{-1}(1+\log L)^C)\). With \(j\ge2\) in (4), integration costs \(O_{B,\chi}(M(1+\log L)^C/L)=o(M)\). This uses the formal lcm density **only after genuine physical CRT transport**. No model normalization has been substituted for the raw fixed-N count. The superlog remainder in (4) summed absolutely is harmless by the earlier reciprocal divisor moment.

Consequently \([T,Q_B]=[P,Q_B]+o(M)\). As P has the target-unit flag and \(A_B=1\) on every relevant actual prime, \(J_B=Q_B-P\) is indeed pointwise nonnegative and prime-free. For clarity the corresponding one-prime calibration at the exact half-root is also valid here: the pinned proof gives \([P,T_{B'}]=M+o_{B'}(M)\) for every fixed \(B'<1/2\). Its uniform physical tail argument applies unchanged when the opposite arm is the genuine P, majorized by actual \(N^{.40}\)-rough rows, so no opposite frozen marks and exponent \(1\) are needed. After fixed rank and least truncation in only the modified arm, the actual two-root count is \(O_\epsilon(M)\) and the same uniform profile difference is \(O_K(1/2-B')\). Letting \(B'\uparrow1/2\) as in that proof yields \([P,T]=M+o(M)\) and its reflection. Exact algebra now gives (1). Replacing \(W(u)\) by \(W(1-u)\) proves the reverse orientation without symmetry assumptions.

## 3. Uniform physical finite-rank trimming

This part concerns actual integer rows, not the numerical Bernoulli calculation in §2. First discard actual proper prime powers on either side, at \(O(N^{1/2+o(1)})=o(M)\) by their genuine raw count and the pointwise divisor bounds. On the remaining composites \(J_B=A_B^2\), and \(V\) can be written by the true \(-\sum\mu(d)\log_n d\) von Mangoldt identity as the pinned smooth divisor profile \(\Psi(u)=(1-u)-\Phi(u)\). For any one, two or three actual distinct prime bases selected from a row, finite-difference cancellation gives the pointwise weights
\[
 |V(n)|\ll 2^{\omega(n)}\prod_{i} \log_n p_i,\qquad
 |J_B(n)|\ll_{B,\chi}4^{\omega(n)}\prod_{i}(\log_n p_i)^2 .
\]
For the second one first apply the same finite differences to \(A_B\) and then square. Complete valuations of each distinct numerical prime are kept in the physical split, but each corresponding finite difference has one step \(\log_n p_i\), not the log of a larger frozen power.

Here are the only changes to the true physical tail proof in the pinned criterion, §2. On each side freeze the three smallest actual distinct prime bases with their true powers when the actual third is \(\le N^{.002}\), and otherwise all at most two actual bases at or below that floor. Large products of frozen powers jointly force a true large square and cost a power-small number of actual rows as in that proof. The genuinely two affine residual forms retain their target-unit roots, correct actual resultant, and positive rough masks. Apply the corrected Henriot bound with actual multiplicative weights \(\lambda_i^{\omega}\) above each corresponding rough floor, allowing fixed \(\lambda_V\in[2,5/2]\), \(\lambda_J\in[4,9/2]\). The pointwise prime-power weights are uniformly bounded by \(9/2\), and hence have the required common multiplicative growth (with any fixed small positive growth exponent); the good-prime linear Euler exponent is exactly \(\lambda_i\) on arm i. Neither the treatment of actual target primes nor the true frozen-form determinant changes.

For a dyad \(t\) of the actual third angle, the V arm gives \(t^3 t^{-\lambda_V}\) as before; the J arm gives \(t^6 t^{-\lambda_J}\), since \(\sum_{p\le N^t}(\log p/L)^2/(p-1)\ll t^2\) uniformly on nonempty dyads. Both sums are geometric. Choose \(5/2,9/2\) for rank deletion to get \((4/5)^{K-3}\) or \((8/9)^{K-3}\). For the least-tail use \(2,4\). The first labeled mark in the J arm replaces \(t^2\) by \(O(\min(\epsilon,t)^2)\), giving \(O(\epsilon^2(1+\log(1/\epsilon)))\) in that arm; the V arm costs the pinned \(O(\epsilon(1+\log(1/\epsilon)))\). The branches with at most two frozen small labels have a fixed rough cutoff and the same or better estimates. Once each actual least factor is \(\ge N^\epsilon\), genuine nonsquarefree rows each contain a true square at that positive power and are power-small by their actual square divisor counts. All weights have fixed divisor-power growth before this removal. This proves (2).

In particular, under \(G=0\), (2) forces genuine positive \(V\)-rows paired with a nonzero \(J_B\)-row (both composite and of bounded true rank and positive-power least factor). It does not compare \(J_B\) pointwise with \(V_+\) or \(V_-\), and it gives no lower on \(G\) by itself.
