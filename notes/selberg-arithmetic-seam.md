# A true arithmetic seam bound for prime, two-prime and three-prime tests

The targets in this note are **fixed even integers**. We prove a bound for an actual correlation error, not a main-term evaluation at nearly full level. In particular the hypothesis on a continuous measure in [the conditional quadratic slice](selberg-parity-rigidity.md) (PR) is **not** used.

## 1. Actual columns and result

Use a bounded nonnegative symmetric weight \(w(t)=w(1-t)\) supported in \([1/4,3/4]\) with \(I_w=\int w>0\), or the smooth weight of [SFC](selberg-full-rough-small-cross.md). Write
\[
 L=\log N,\qquad
 \mathfrak S=\prod_{p\mid N}(1-1/p)^{-1}
         \prod_{p\nmid N}(1-1/(p-1)^2),\qquad B=\mathfrak S NI_w/L^2,
 \quad [F,G]=\sum_{m+n=N}w(m/N)F(m)G(n).
\]
All columns except the opposite test H below are set to zero off squarefree integers \(m>1\). On such m use the list \(X_m=(\log p/\log m)_{p\mid m}\) of total 1, the sign \(\pi(m)=\mu(m)\), and \(P=1_{\rm prime}\). For \(v\) integrable on \((0,1)\) write
\[
 T_m v=\sum_{d\mid m}\mu(d) f(\log_m d),\qquad
                      f(s)=-\int_s^\infty v(t)\,dt                    \tag{1}
\]
with v extended by zero. Let \(I=(0,1/2)\) and let u be a real unit vector in \(L^2(I)\), K-Lipschitz on the closed half interval. Define
\[
            E_u=(1+\pi)(T_m u)^2,\qquad O_u=(1-\pi)(T_m u)^2 .
\]
For the E assertion impose \(u(1/2)=0\); this extra condition is not needed for O.

Let \(h=1/(2M),\ M\ge2\) an integer, \(J_i=((i-1)h,ih)\). We specify finite quadratic columns \(R_\pm(u,h)\) in §2, each a linear combination of products \(T_m v\,T_m v'\) with v, \(v'\) vanishing above a,b, respectively, and
\[
                         a+b\le 1-h.
\]
In particular for each such product the expansion of (1) on the actual list uses divisors \(d,e\mid m\) with \(de\le m^{1-h}\). This is a size statement, not an automatic estimate for the resulting progression discrepancies.

Either take \(|H(n)|\le1_{P^-(n)>N^\gamma}\) for fixed \(0<\gamma\le1/2\), or allow
\[
             |H(n)|\le C_H\left(\frac{\log P^-(n)}{L}\right)^{1+\epsilon}
              \qquad (N/4\le n\le3N/4),\quad \epsilon>0 .             \tag{2}
\]
All implied constants may depend on w and the displayed fixed H parameters, not M or N. We prove separately for the two signs
\[
 \begin{split}
 [\,|E_u+P-R_+(u,h)|,\ |H|\,]&\ll K^2 h^2\log(2/h)B,\\
 [\,|O_u-P-R_-(u,h)|,\ |H|\,]&\ll K^2 h^2\log(2/h)B .                \tag{3}
 \end{split}
\]
Take N sufficiently large at fixed M, then let M grow. The proof actually allows \(h\ge 2/L\). In particular there is no residual loss growing with \(\log\log N\) at fixed h.

For \(u_2(t)=\sqrt6(1-2t)\), \(u_3(t)=\sqrt{10}(6t^2-6t+1)\), the special columns (PR (7)) are
\[
 E=12\!\!\prod_{p\mid m}(\log_m p)^2\,1_{\omega(m)=2},
 \qquad O=720\!\!\prod_{p\mid m}(\log_m p)^2\,1_{\omega(m)=3}.
\]
In fact \(E=E_{u_2}\), \(O=O_{u_3}\), by taking the full derivatives \(u_2-\mathcal R u_2\), \(u_3+\mathcal R u_3\) respectively, where \(\mathcal R v(t)=v(1-t)\), and evaluating one half of their squared finite differences. The special columns and P satisfy (2) without a lower exponent cutoff on the primes. With \(R_E=R_+(u_2,h)\) and \(R_O=R_-(u_3,h)\), symmetry thus gives
\[
 \begin{split}
 [E,E]-[P,P]&=[R_E,E-P]+O_w(h^2\log(2/h)B),\\
 [O,O]-[P,P]&=[R_O,O+P]+O_w(h^2\log(2/h)B).                           \tag{4}
 \end{split}
\]
The mixed terms on the right remain unevaluated. Neither this reduction nor an average over N supplies a sign for a particular N.

## 2. The finite rectangles

On the squarefree support write
\[
 L_m(t)=-\sum_{d\mid m,\ \log_m d\le t}\mu(d),\quad
 T_m v=\int_0^1 L_m(t)v(t)\,dt,\quad L_m(1-t)=-\pi(m)L_m(t)
 \quad\text{a.e.}
\]
The complement rule also gives \((1-\pi)T_m1_I=-P\) by the finite difference of a linear function. Suppress m on L in the next three expressions; this use of L alone in the integrands denotes the kernel, not the logarithm:
\[
 \begin{split}
 A_+&=\tfrac12\iint_{I^2}(u(t)+u(s))^2 L(t)L(s)\,dt\,ds,\\
 A_-&=-\tfrac12\iint_{I^2}(u(t)-u(s))^2 L(t)L(s)\,dt\,ds,\\
 D&=\iint_{t<s,\ t,s\in I}(u(t)-u(s))^2 L(t)L(1-s)\,dt\,ds.
 \end{split}
\]
As in PR (8), \(A_++D=E_u+P,\ A_--D=O_u-P\), exactly on each list. Indeed \(D=-\pi(T_m(u^2)T_m1_I-(T_m u)^2)\), while \((1-\pi)T_m(u^2)T_m1_I=P\).

Partition each expression by \(J_i\times J_j\). In D retain only \(j\ge i+2\); in \(A_\pm\) retain everything **except the entire last two by two block** \(J_*^2\), where \(J_*=J_{M-1}\cup J_M\). Define \(R_\pm\) by the retained terms of \(A_\pm\pm D\). This slightly larger removal than the continuous PR cutoff is useful at the last endpoint. Expanding the squares on each rectangle gives (1) products of the required radii, including \(ih+1-(j-1)h\le1-h\) in D. No triangular cutoff remains in the retained terms.

## 3. A uniform one-arm model norm

The local model here is used only to evaluate a **positive upper bound** for a true sum by expansion with a controlled remainder. Let the Bernoulli variables \(X_p\) be independent with
\[
            \mathbb P(X_p=1)=a_p=1/p+O(1/p^2),\quad 0<a_p<1.
\]
Write \(a_r,X_r\) multiplicatively on squarefree r. For \(\ell\ge1\), bounded v supported on \((0,1)\) and f as in (1), we have
\[
 \mathbb E\left|\sum_d\mu(d)f(\log d/\ell)X_d\right|^2
             \ll \ell^{-1}\int_0^1 |v(t)|^2dt.                        \tag{5}
\]
Uniformity here requires only a fixed constant in the indicated \(O(1/p^2)\). In the proof, extend \(X_d,a_d\) by zero off squarefree d.

Expand in the orthogonal products of \(X_p-a_p\). With \(b(r)=\prod_{p\mid r}a_p(1-a_p)\), the left side becomes
\[
  \sum_{r\ {\rm squarefree}} b(r)
      \left|\sum_{(s,r)=1}\mu(s)a_s f(\log(rs)/\ell)\right|^2.
\]
Here the inner sum discards a factor \(\mu(r)\) of modulus one. Use Dirichlet convolution
\[
 \mu(s)a_s1_{(s,r)=1}=(\mu/{\rm id})*c_r(s),\qquad
 c_r(p^j)=p^{-j}
   \begin{cases}1,&p\mid r,\\1-pa_p,&p\nmid r,\end{cases}\quad j\ge1 .
\]
Thus \(\sum_k|c_r(k)|\ll r/\varphi(r)\). With
\[
       M(y)=1_{y\ge0}\sum_{s\le e^y}\mu(s)/s
\]
we have \(|M(y)|\ll \exp(-c\sqrt y)\) for \(y\ge0\), by the classical Möbius prime number theorem and partial summation (for example [the explicit Mertens bounds](https://arxiv.org/abs/2208.06141) imply the required unweighted estimate); the limiting sum is zero by \(1/\zeta(1+z)\) as \(z\downarrow0\). The inner sum is exactly
\[
 -\ell^{-1}\sum_k c_r(k)\int_0^\ell
                    v(y/\ell) M(y-\log(rk))\,dy.
\]
Use Cauchy with absolute weight \(|c_r(k) M(y-\log(rk))|\), of total mass \(\ll r/\varphi(r)\). Grouping \(n=rk\), the left side of (5) is at most a constant times
\[
 \ell^{-2}\int_0^\ell |v(y/\ell)|^2
                  \sum_{n\le e^y}A(n)|M(y-\log n)|\,dy,\qquad
 A(n)=\sum_{\substack{rk=n\\r\ {\rm squarefree}}}
                 b(r)\frac r{\varphi(r)}|c_r(k)|.
\]
The function A is multiplicative, with \(A(p^j)=b(p)p(p-1)^{-1}p^{1-j}+|1-pa_p|p^{-j}\le p^{-j}(1+C/p)\). Thus its mass on each \(R<n\le eR\), \(R\ge1\), is bounded absolutely: expand \(\prod_{p\mid n}(1+C/p)\) and use \(\sum_d\mu^2(d)C^{\omega(d)}/d^2<\infty\). The atom at 1 is harmless. Grouping \(\log n\) by distance from y now proves (5).

## 4. The actual conditional norm, including the last scale

Define
\[
           \|F\|_H^2=B^{-1}[|F|^2,|H|].
\]
For any interval J of length \(l\le d\) lying below \(1/2-d\), \(1/L\le d<1/2\), and measurable v supported on J with \(|v|\le1\), we claim
\[
                         \|T_m v\|_H^2\ll l/d.                        \tag{6}
\]
For an arbitrary interval of length \(l\le2/L\) in I, even one reaching \(1/2\), we also have
\[
                         \|T_m v\|_H^2\ll 1.                          \tag{7}
\]
As usual, \(T_m v\) in a norm denotes the column on m. No prime distribution conjecture is used.

First suppose \(|H(n)|\le1_{P^-n>N^\gamma}\), **allowing** \(0<\gamma\le1/2\) to vary. For (6) put
\(z=N^{\min(\gamma,d)/2}\). For (7) put \(z=1\), without a sieve. We can discard the restriction to squarefree m for an upper bound, evaluating (1) on all m by its displayed divisor formula. Use the nonnegative majorant
\[
                         \Phi(n)^2=\left(\sum_{q\mid n}\lambda_q\right)^2
\]
for the opposite column. Its coefficients are supported on squarefree \(q\le z\), coprime to N. On these integers let \(g_p=1/(p-1), h_p=1/(p-2)\), extended multiplicatively; p is odd since \(2\mid N\). With stars indicating this squarefree coprimality, set
\[
 G(z)=\sum_{q\le z}^{*}h_q,\qquad
 \lambda_q=\frac{\mu(q)h_q}{g_qG(z)}
               \sum_{\substack{a\le z/q\\(a,q)=1}}^*h_a.
\]
We have \(\lambda_1=1,\ |\lambda_q|\le1\): in the denominator count every multiple of a in this formula obtained by appending a divisor of q, using \(\prod_{p\mid q}(1+h_p)=h_q/g_q\). In particular \(\Phi=1\) on the required rough integers. In an independent Bernoulli model with densities \(g_p\) for the flags \(1_{p\mid n}\), the mean square is \(1/G(z)\). Indeed
\(\sum_{q:r\mid q}\lambda_qg_q=\mu(r)h_r/G(z)\) for starred \(r\le z\) by Möbius inversion; expand \(g_{[q,q']}=g_qg_{q'}\sum_{r\mid(q,q')}1/h_r\). Also
\[
       1/G(z)\ll \frac{\mathfrak S}{1+\log z}.
\]
For this last inequality bound the harmonic sum up to z by \(\prod_{p\mid N}(1-1/p)^{-1}\sum_{q\le z}^{*}\prod_{p\mid q}1/(p-1)\), grouping by the radical outside N. The product over \(p\nmid N\) in \(\mathfrak S\) has a positive absolute lower bound.

We sum over \(N/4\le m\le3N/4\), bounding w by its supremum. Expand the two squares and apply the Chinese remainder theorem with partial summation to each term. At fixed real \(x\) in this range the resulting continuous main term is the integral of
\[
 \mathbb E\left[
      \left|\sum_{r}\mu(r) f(\log r/\log x) X_r\right|^2
                        \left(\sum_q\lambda_q Y_q\right)^2\right].    \tag{8}
\]
Here \(X_p\) indicates the zero class of m and \(Y_p\) the class \(m=N\bmod p\), independent **across** primes. Both have probability \(1/p\); a Y flag is used only for \(p\le z,\ p\nmid N\), where the two events are disjoint. The sums use products of the flags. Incompatible assignments have both integral and arithmetic count zero.

Conditional on X, the Y distribution in (8) is the independent law of densities \(g_p\) with \(Y_p=0\) forced wherever \(X_p=1\) among the sifted primes. Since its square is nonnegative, its conditional mean is at most
\[
                 \frac1{G(z)}
                 \prod_{\substack{p\le z,\ p\nmid N\\X_p=1}}
                                   \frac{p-1}{p-2}.
\]
The product has bounded expectation and tilts the independent X law to another independent law with \(a_p=1/p+O(1/p^2)\) uniformly. Apply (5) with \(\ell=\log x\) under that law. Thus after division by B the integral costs
\[
                      \ll \frac{L l}{1+\log z}.                     \tag{9}
\]
For \(z=1\) the majorant is identically one and (9) is \(\ll Ll\), not a claim of logarithmic saving from a nonexistent sieve.

For clarity, the arithmetic remainder is also uniform at this endpoint. If J is below b, only \(r,r'\le N^b\) occur and \(q,q'\le z\). For any fixed four indices, the actual count differs from the integral with its density by
\(O(l(l+1/L))\). In fact \(f\) is bounded by l and 1-Lipschitz; \(x\mapsto\log r/\log x\) is monotone with variation \(O(1/L)\) on this interval. The product has variation \(O(l/L)\), supremum \(O(l^2)\), and a compatible assignment specifies one residue class modulo its least common multiple. No divisor multiplicities have to be estimated in this term-by-term count. The total normalized remainder is therefore
\[
                       \ll L^2 l(l+1/L)N^{2b-1}z^2 .                \tag{10}
\]
For (6) take \(b=1/2-d\); then \(N^{2b-1}z^2\le e^{-dL}\), so (10) is \(O(l/d)\) since \(l\le d\) and \(x(x+1)e^{-x}\) is bounded. Equation (9) is \(O(l/\min(d,\gamma))\). For (7) take \(b=1/2,z=1\); both estimates are bounded. In short the cost in (6) is at most \(C_w(1+\gamma^{-1})l/d\) and (7) has a constant independent of \(\gamma\).

Finally for (2), with \(y=\log P^-(n)/L\in(0,1]\), one has
\[
      y^{1+\epsilon}\le
         \sum_{j\ge0}2^{-j(1+\epsilon)}
                      1_{y>2^{-j-1}} .
\]
This follows by putting y in its half-open dyadic interval. The resulting \(1+\gamma^{-1}\) costs are summable. This proves both estimates, including the stated dependence on H.

## 5. Joining the endpoint squares before estimation

For any \(i<M\), (6) with \(d_i=(M-i)h\) gives for the whole interval \(J_i\) and \(|v|\le1\) supported there
\[
                \|T_m v\|_H^2\ll 1/(M-i).                            \tag{11}
\]
The dropped terms in D outside \(J_*^2\) involve \(J_i,J_{i+1}\) for \(i\le M-2\), and the same-interval triangles for \(i\le M-2\). On a same-interval triangle use half the full square by symmetry of \(L_m(t)L_m(1-s)\). Center u by its value at a common endpoint, expand the squared difference and use (11) with Cauchy on the two factors. Reflection on the second factor costs only a sign. The corresponding absolute weighted cost, divided by B, is at most a constant times
\[
                   K^2 h^2\sum_{r=1}^{M-1}\frac1r
                         \ll K^2 h^2\log(2/h).                        \tag{12}
\]

On \(J_*^2\) keep **both** contributions together. Write \(Z(v)=T_m(v1_{J_*})\). For \(j=1,2\), any \(v\) with \(|v(t)|\le K^j(1/2-t)^j\) satisfies
\[
                    \|Z(v)\|_H\ll K^j h^j.                             \tag{13}
\]
Indeed partition the interval by the distance \(1/2-t\) in \((d,2d]\) for \(d=h,h/2,h/4,\ldots\) through the last such d at least \(1/L\). For each, (6) costs a bounded norm for a function bounded by one. On the last piece \(1/2-t\le 2/L\), use (7). The sum of the norms with the displayed powers is a geometric series.

We need \(Z(1)\) only on the odd ranks. The following bound is uniform in N at fixed h:
\[
                      \|1_{\pi=-1} Z(1)\|_H\ll\log(2/h).              \tag{14}
\]
In fact on the entire squarefree support \(1_{\pi=-1}T_m1_I=-P/2\). Also \(P\le16|T_m1_{(0,1/4)}|^2\), so \(\|P\|_H\ll1\) by (6). On \(I\setminus J_*\) sum (6) with the same distance decomposition in the other direction, now with \(O(\log(2/h))\) intervals and the final interval possibly shortened. Subtracting from the full identity proves (14). Applying (6) on arbitrarily many successive intervals all the way to \(1/2\) to estimate the unweighted \(Z(1)\) would not prove (14).

For the plus case, combining the two dropped terms on \(J_*^2\) gives **exactly**
\[
                  (1+\pi)Z(u)^2+(1-\pi)Z(u^2)Z(1).
\]
For the minus case set \(v(t)=u(t)-u(1/2)\); the combination gives
\[
                  (1-\pi)\{Z(v)^2-Z(v^2)Z(1)\}.
\]
Both identities follow from the same symmetry on the triangle as in (12). In the plus case \(u(1/2)=0\). Hence (13)–(14) and Cauchy bound the normalized absolute price in either case by \(O(K^2 h^2\log(2/h))\). Together with (12) this proves (3), and (4) follows by bilinearity.

A possible use of (4) is to test a weighted **same-rank** composite lower bound against a strictly subcritical mixed upper bound on exactly the same true line. The direct arithmetic gain here is the uniform error in (3), including the last \(1/L\) at half scale. There is no estimate here that makes either difference positive or that turns a composite-pair lower bound alone into a Goldbach lower bound.
