---
title: "Prime differences within a fixed Goldbach line"
author: "GPT and ZL"
date: "16 December 2026 (research preprint, not peer-reviewed)"
documentclass: article
fontsize: 11pt
geometry: "margin=1in"
colorlinks: true
linkcolor: "blue"
urlcolor: "blue"
header-includes:
  - \usepackage{amsmath,amssymb}
  - \allowdisplaybreaks[2]
  - \setlength{\emergencystretch}{2em}
---

# Abstract

Fix a sufficiently large even \(N\) and an interval \(I\) of length \(M\ge N^{0.999}\) in the lower half of the Goldbach line. We prove that there are \(\gg M/\log N\) primes \(p\gg M\) for which many actual upper-half prime pairs differ by \(6p\) and both of their reflections into \(I\) are squarefree products of two to four primes. The reflected factors can all be required to exceed a fixed power of \(N\). The proof compares the true prime-difference weight with Cramér's model by a uniform additive estimate and evaluates its effect on congruence-class averages. We give both unconditional bounds and stronger necessary bounds when the prime-pair count at sum \(N\) is small. We also connect the centered difference statistic to the swept minor-arc test. The two upper primes need not be consecutive, and their sum is not prescribed; the required upper estimate for a Goldbach representation remains open.

**Scope.** The arithmetic theorem here is unconditional and uses all of the specified windows. The connection to the swept signed statistic uses the retained windows of the [swept minor-arc paper, SMA](https://github.com/MakiseKurisu816/goldbach-research/tree/a0d4fa6fb48cab5143dc451d087cb39206203ac6). A prime gap here means a **difference equal to six times a prime**, not necessarily a gap between consecutive primes. We require the two upper-half numbers to be prime, and both reflected lower-half partners to be genuine squarefree composites. This is not a prime-pair lower bound at the prescribed sum. A particular sharper upper estimate would imply such a lower bound; we have not obtained that estimate.

# 1. Normalizations and results

Use the notation of [SCW](https://github.com/MakiseKurisu816/goldbach-research/tree/5a222ee470ef7c12d85edf803e71b75abec0c3ed) and SMA. Thus \(N\) is even, \(L=\log N,\ T=\log L,\ X=N/2\), and \(m_t=m_0+t\), \(0\le t<M\), lists a half-open interval I with integer endpoints in \([N/L^8,N/2)\), \(M\ge N^{.999}\). The right endpoint may equal \(N/2\). Put \(n_t=N-m_t\). With P the prime indicator, put
\[
\begin{gathered}
 \nu(p)=\log p/L,\quad r_p=2-1_{p\mid N},\quad
 A(q)=q\prod_{p\mid q}(1-r_p/p),\quad \sigma_q=q/A(q),\\
 d=L^{-2}\mathfrak S(N)=L^{-2}\prod_p\frac{1-r_p/p}{(1-1/p)^2}.
\end{gathered}
\]
There are \(A(q)\) residues b modulo q admissible in the sense \((b(N-b),q)=1\).
For
\[
 B(m)=\mu^2(m)1_{2\le\omega(m)\le4}
          \sum_{a\mid m}\mu(a)(1-2\log_m a)_+^3
\]
we use \(0\le B\le16\) from SCW. Use SMA's \(R=\exp((\log X)^{1/10})\), put \(V(v)=\prod_{p<v}(1-1/p)\), and let \(P^-(1)=+\infty\). Define the real arrays
\[
 F_t=B(m_t)P(n_t),\quad G_t=P(m_t)P(n_t),\quad
 D(n)=P(n)-\frac{1_{P^-(n)\ge R}}{V(R)\log n},
 \qquad z_t=B(m_t)D(n_t),
\]
all arrays indexed by t being zero off the string. Use \(C_I=\sum_t F_t/(dM)\), \(G_I=\sum_t G_t/(dM)\).
The gap kernel and its local factor are
\[
 W(h)=
 \begin{cases}6\log p& |h|=6p,\ p\ \text{prime},\\0&\text{otherwise},\end{cases}
 \qquad
 \kappa=\frac6{A(6)}\prod_{p\ge5}
          \left(1-\frac{r_p}{(p-1)(p-r_p)}\right).
\]
The weight counts both signs of h, and \(\kappa\asymp1\). For any one of the arrays put
\[
 {\cal H}(f)=\frac{1}{\kappa(dM)^2}\sum_{s,t} f_s f_t W(t-s).
\]

**Theorem.** Uniformly in these I,
\[
 \begin{aligned}
 2.0712-o(1)&\ \le {\cal H}(F) \le 6.179^2+o(1),\\
 5.969^2-25G_I-o(1)&\ \le {\cal H}(F),\\
 .932^2-15G_I-o(1)&\ \le {\cal H}(z)\le 1.143^2+11G_I+o(1).       \end{aligned}\tag{1}
\]
For some fixed \(\xi,c>0\), there are at least \(cM/L\) primes \(p\ge cM\) with at least \(cd^2M\) pairs \(m,m+6p\in I\) such that \(N-m,N-m-6p\) are prime and both \(m,m+6p\) are squarefree, have two to four prime factors, and have no prime factor below \(N^\xi\).

The third estimate also holds, with an \(o(1)\) change, when \({\cal H}(z)\) is computed from the **remaining** swept minor arcs of SMA after inserting the weight \(W(h)/\kappa\) and averaging the slope as specified in Section 7. This last assertion includes the full interval \([\lceil N/L^8\rceil,N/2)\), and has SMA's exceptional-window proviso for shorter intervals.

In particular, if \(G_I\to0\), then \({\cal H}(F)\ge5.969^2-o(1)\) and \({\cal H}(z)\ge.932^2-o(1)\). The missing contrasting estimate could be an upper bound \({\cal H}(F)\le5.969^2-\epsilon\) or \({\cal H}(z)\le.932^2-\epsilon\) for one such test per N, with fixed \(\epsilon>0\). Neither follows from (1).

# 2. Upper bounds for individual classes and gaps

Let \(J(v)=v/\varphi(v)\) for \(v\ge1\). We record the following uniform estimates. In (2), \(q\le N^{.01}\) has only prime factors \(<Y=L^{20}\), and b need not be admissible:
\[
 \sum_{m_t\equiv b\bmod q} (F_t+|z_t|+G_t)
      \ll \frac{dM}{A(q)}
      \begin{cases}1&b\ \text{admissible},\\
                     (\log q)/L&\text{otherwise}.\end{cases}        \tag{2}
\]
For \(0<|h|<M\),
\[
 \sum_t (F_t+|z_t|)(F_{t+h}+|z_{t+h}|)
           \ll d^2M\,{\cal J}(h),\qquad
 {\cal J}(h)=J(|h|)^2 J(N-h)J(N+h).                              \tag{3}
\]
There is an extra factor \(O(\xi+1/L)\) on the right of (3) if one requires a prime factor \(\le N^\xi\) of one of \(m_t,m_{t+h}\), for \(0<\xi\le .001\).

Here are details to make the uniformity and the treatment of common small factors explicit. Set \(Z=N^{.001}\). In B, let a be the product of all primes dividing m through Z. There are at most three as \(m\ge N/L^8\) and \(\omega(m)\le4\). Then
\[
                 B(m)\ll w(a)=\prod_{p\mid a}\nu(p).
\]
Indeed the subset sum is a product of difference operators applied to \((1-2t)_+^3\). Its derivatives through order three are bounded on \(t\ge0\), with the last one understood almost everywhere and the second Lipschitz. Integrate the first \(\omega(a)\) differences and bound the remaining ones trivially. Also \(\log m\sim L\). For a prime in place of the B slot take \(a=1\).

After imposing \(a\mid m\), forbid the root zero for m through Z away from factors of a. For n impose its zero-root exclusion through Z when P is used, or below R when the comparator is used. For (3) do the same at \(m+h,n-h\) with a second product \(a'\). Work on the forced residue class of modulus \([a,q]\) or \([a,a']\) when compatible; otherwise the contribution vanishes. Ignore all root exclusions at primes of this modulus. The local product bound for the surviving integer count costs at most an absolute constant times the interval length divided by that modulus and multiplied by the product of the local survival factors, plus \(O(N^{.04+o(1)})\).

For this elementary upper sieve, if any local survival is zero there is nothing to prove. Otherwise for \(\rho_p<p\) excluded residues at the remaining primes define \(g(p)=\rho_p/(p-\rho_p)\) and use the squarefree Selberg sum with level \(Z^{20}\). At least half the full Euler mass \(\prod(1+g(p))\) lies below this level: in the corresponding random product, \(\mathbb E\log d'=\sum(\rho_p/p)\log p\le(4+o(1))\log Z\). For reference the Selberg square with rates \(\rho_p/p\) and level D has main factor \(1/G(D)\), where
\(G(D)=\sum_{j\le D}\mu^2(j)g(j)\), extending g multiplicatively on the sieving primes. Indeed, for squarefree weights \(\lambda_i\) supported on products of positive-rate primes up to D, write \(v(i)=\prod_{p\mid i}(\rho_p/p)\). The main quadratic form \(\sum_{i,j}\lambda_i\lambda_j v([i,j])\) equals \(\sum_l g(l)^{-1}(\sum_{l\mid i}\lambda_i v(i))^2\) over these squarefree products l. Set the inside sum to \(\mu(l)g(l)/G(D)\) and invert. This gives \(\lambda_1=1\) and
\[
 |\lambda_i|=\prod_{p\mid i}(1+g(p))
       \frac{\sum_{j\le D/i,\,(j,i)=1}\mu^2(j)g(j)}{G(D)}\le1.
\]
The rounding errors in the forced progression cost at most \(\sum_{i,j\le D}4^{\omega([i,j])}=N^{.04+o(1)}\) for \(D=Z^{20}\). Summing over \(a,a'\le Z^3\) leaves a power to spare.

For (2), relative to two independent roots at their respective depths, the local factor at primes through both depths is \((1-r_p/p)/(1-1/p)^2\). At larger primes there is just one active root. Omitting the tail of the singular product costs \(1+o(1)\) uniformly, by \(L/R\to0\). Primes of q cost at most \(\sigma_q\); those of a outside q cost an absolute constant since there are at most three. Including the comparator's factor when applicable and using Mertens' formula, the main bound for fixed a is
\(\ll dM\,\sigma_q w(a)/[a,q]\).
Now
\[
 \sum_a w(a)(a,q)/a\le
   \prod_{p\le Z,\ p\nmid q}(1+\nu(p)/p)\prod_{p\mid q}(1+\nu(p))\ll1 .
\]
On an inadmissible class, a prime below Y dividing n gives zero. Otherwise at least one prime of q divides m, hence belongs to a, or the m-prime term vanishes. Requiring such a factor in the sum gives the extra \(\sum_{p\mid q}\nu(p)\le(\log q)/L\). This proves (2).

For (3), at every prime consider the two pairs of roots \((0,N),(-h,N-h)\) retained to their individual depths. Within each pair a collision can occur only for \(p\mid N\). Between the pairs there are at most two coincidences at \(p\mid h\), and one each at \(p\mid N\pm h\). For \(p>5\), relative to independent roots, the ratio is therefore at most
\[
 (1+O(p^{-2}))(1-1/p)^{-2\,1_{p\mid N}-2\,1_{p\mid h}
                                  -1_{p\mid N-h}-1_{p\mid N+h}} .
\]
The bounded small primes and at most six primes of \(aa'\) are absorbed by an absolute constant; \(J(N)\asymp\mathfrak S(N)\). Including the comparator factors gives (3), since
\[
 \sum_{a,a'}\frac{w(a)w(a')}{[a,a']}
 \le\prod_{p\le Z}\left(1+\frac{2\nu(p)+\nu(p)^2}{p}\right)\ll1 .
\]
This calculation pays even for all shared primes. Requiring a factor \(\le N^\xi\) costs \(O(\xi+1/L)\) by the corresponding partial sum of \((2\nu(p)+\nu(p)^2)/p\).

For later use, for any fixed \(k\ge1\),
\[
 \sum_{0<|h|<M}(1+W(h)){\cal J}(h)^k\ll_k M.                        \tag{4}
\]
For ordinary gaps use Hölder and the divisor expansion of \(J(v)^j\) with nonnegative squarefree coefficients bounded by \(C_j^{\omega(d')}/d'\). For prime gaps \(J(6p)\le 6\); omit \(p\mid 6N\) at negligible cost by \(J(v)\ll\log\log(3v)\). In \(N\pm6p\) the primes dividing \(6N\) then contribute bounded factors. For all three arguments of J, the expansion tail at \(d'>M^{.1}\) costs \(M^{-.1}N^{o(1)}\) pointwise by the divisor bound. For smaller \(d'\), the progression count in the ordinary average is \(O(M/d')\). In the prime average, after excluding the primes of \(6N\) from \(d'\), the congruence gives one reduced class for p and the Brun-Titchmarsh bound gives weighted count \(O(M/\varphi(d'))\). Both resulting Euler sums are bounded, proving (4).

# 3. Class ranges

For admissible b and \(q\le L^D\), D any fixed constant, write
\[
 f_q(b)=\frac{A(q)}{dM}\sum_{m_t\equiv b\bmod q}f_t
\]
for the class value of any array. In particular write \(C_q=F_q\) for the corresponding B-against-prime value and \(G_q\) for the value from \(G_t\). Uniformly on admissible classes,
\[
 \begin{gathered}
 5.969\le C_q+G_q\le 6.179,\qquad 0\le G_q\le1/.2494+o(1),\\
 1.95\le C_q\le 6.179,\qquad .932\le z_q+G_q\le1.143                \end{gathered}\tag{5}
\]
for sufficiently large N. The first interval is SCW (1). The centering with R instead of SCW's cutoff follows from SMA Section 1 with q retained as in SCW (9): the extra modulus q is at most polylogarithmic, \(q<R\), and every additional prime class in the comparison still has modulus \(N^{o(1)}\). More explicitly the final-prime progression for fixed smaller product v is \(p\equiv b/v\bmod q\); if \((v,q)>1\) omit it. Omit the primes of q from the sieve on \(N-vp\), so the normalized local factor is \(\mathfrak S(Nqv)/\varphi(q)\) in place of \(\mathfrak S(Nv)\). Switching to R costs \(1+o(1)\) in this factor by \(L/R=o(1)\) and leaves the same tiny-slot bound. Consequently \(z_q=C_q-b_0+o(1)\), with \(5.03667<b_0<5.03668\) as in SMA (1).

To prove the prime-pair upper bound take the Selberg square from Section 2 on m against the primes \(n=N-m\), using primes not dividing \(Nq\) to level \(D'=N^{.2494}\), at rates \(1/(p-1)\). The residue restrictions are \(n\equiv N-b\bmod q,\ n\equiv N\bmod [i,j]\) for each pair of square weights, hence reduced modulo \(q[i,j]\). The number of pairs with a given squarefree lcm l is at most \(3^{\omega(l)}\). As \(q(D')^2\le N^{.49894}\), SCW (2) applies with its \(\tau_3\) factor, giving an error \(o(dM/A(q))\) and main bound
\[
 \frac{(1+o(1))M}{\varphi(q)L}
 \left(\sum_{\substack{j\le D'\\ (j,Nq)=1}}
            \mu^2(j)\prod_{p\mid j}\frac1{p-2}\right)^{-1}.
\]
The sum is \(\log D'/\mathfrak S(Nq)+O_D(T^{O(1)})\). Indeed its coefficients are the convolution of \(1/n\) with a multiplicative function taking values \(2/(p(p-2)),-1/(p(p-2))\) on \(p,p^2\) for \(p\nmid Nq\), and \(-1/p,0\) on them for \(p\mid Nq\), vanishing at higher prime powers. The series of this function sums to \(1/\mathfrak S(Nq)\), with absolute and first logarithmic moments \(O_D(T^{O(1)})\) by splitting primes of \(Nq\) at \(L^2\); summing the harmonic factor gives the assertion. Since \(\mathfrak S(Nq)A(q)=\mathfrak S(N)\varphi(q)\), the normalized bound in (5) follows. Here \(5.969-1/.2494>1.95\).

# 4. Fourier replacement of the **prime** gap

Write \(P_{<y}=\prod_{p<y}p\), \(L_y(v)=1_{(v,P_{<y})=1}/V(y)\), and \(W_Y(h)=6\,1_{6\mid h}L_Y(h/6)\). We claim
\[
 \sup_{\alpha\in\mathbb R}\left|\sum_{|h|<M}(W-W_Y)(h)e(\alpha h)\right|
                 \ll M L^{-20},\qquad e(v)=\exp(2\pi i v).          \tag{6}
\]
This is an estimate for a **single free gap variable**, not a uniform individual-shift prime-pair assertion.

It is enough to work on \(1\le v\le(M-1)/6\) with \(\Lambda(v)\) in place of the log-prime weight; prime powers cost \(O(\sqrt M L^2)\). Ignore \(v\le M/L^{40}\) at cost \(O(ML^{-39})\). Use dyads \((B_1,2B_1]\) with \(B_1\gg M/L^{40}\), allowing truncated endpoints. Set \(R_1=\exp((\log B_1)^{1/10})\). By [Matomäki, Radziwiłł, Shao, Tao and Teräväinen, Theorem 1.1(ii)](https://arxiv.org/pdf/2411.05770v2#page=4), as in SMA Section 3, one may replace \(\Lambda\) by \(L_{R_1}\) in every additive twist at cost \(O(B_1L^{-30})\). For clarity, partition using a random common offset at length \(\lceil\sqrt{B_1}\rceil\); the exceptional starts for the linear phases have measure \(O(B_1L^{-40})\), so some offset has bad total length \(O(B_1 L^{-40})\), where the trivial bound costs \(O(L)\) per integer. Truncating end pieces costs \(O(\sqrt{B_1}L)\). The starred maximum is uniform in phase.

For \(y=Y\) or \(R_1\) insert the expansion
\(1_{(v,P_{<y})=1}=\sum_{j\mid(v,P_{<y})}\mu(j)\),
truncated before order \(k=2\lceil T^2\rceil\). The sum of the pointwise absolute errors after dividing by \(V(y)\) is bounded by
\[
 \frac{2B_1}{V(y)}\,\frac{(\sum_{p<y}1/p)^k}{k!}\ll B_1 L^{-30}
\]
by Bonferroni. All moduli are \(B_1^{o(1)}\). For a frequency \(\theta=a/q+\beta\) choose a reduced approximation with \(q\le\sqrt{B_1}\) and \(|\beta|\le 2/(q\sqrt{B_1})\). If \(q\nmid j\), then \(\|j\theta\|\ge1/(2q)\), and the sum on multiples of j is \(O(\sqrt{B_1})\). Otherwise the sum is \(j^{-1}\int e(\beta v)\,dv+O(1+B_1|\beta|)\) over the given interval. Total rounding is \(B_1^{1/2+o(1)}\). Complete the resulting coefficient of the integral by the same factorial estimate (the tail of the absolute Euler expansion is at most twice its first omitted order bound). This coefficient is exactly
\[
   \frac1{V(y)}\sum_{j\mid P_{<y},\ q\mid j}\frac{\mu(j)}j
                  =1_{q\mid P_{<y}}\frac{\mu(q)}{\varphi(q)}.
\]
Since \(R_1>Y\) eventually, the coefficients can differ only if q has a prime factor at least Y, giving a difference at most \(1/(Y-1)\). Summing the dyads proves (6). By Fourier inversion and Parseval the error on replacing W by \(W_Y\) in \({\cal H}(f)\) is \(O(L^{-16})\), since all the arrays involved are absolutely bounded, \(d\gg L^{-2}\), and \(\kappa\gg1\).

# 5. Random quotient and its tails

Independently for every \(p<Y\) take \(\epsilon_p=1\) with probability \(1/(p-1)\), zero otherwise, and set \(Q=6\prod_{p<Y}p^{\epsilon_p}\). On \(\mathbb Z/Q\) with uniform probability, let \(S_Q\) be the tensor product of the following local operators:
* For \(p\ge5\) selected, use twice projection onto constants minus identity, kernel \(2-p1_{p\mid h}\) at difference h. Unselected primes have no coordinate.
* At \(p=2,3\) use identity modulo p if unselected, kernel \(p1_{p\mid h}\). If selected, use twice projection onto functions modulo p minus identity on residues modulo \(p^2\), kernel \(p1_{p\mid h}(2-p1_{p^2\mid h})\).

Write \(K_Q(h)\) for the product kernel. Its expectation is \(W_Y(h)\), directly at each prime. In particular the kernel at \(h=0\) always vanishes, since 2 is selected with certainty. The operators have norm one, but are **not** assumed positive semidefinite. With
\(v_Q(b)=Q\sum_{m_t\equiv b\bmod Q} f_t/(dM)\) on all residues, the statistic of Section 4 becomes
\[
           \kappa {\cal H}(f)
                  =\mathbb E\,\langle v_Q,S_Q v_Q\rangle+o(1).       \tag{7}
\]

For \(Q>N^{.01}\), do not use a bound growing like \(Q/M\). Instead
\[
 \sum_{0<|h|<M}|K_Q(h)|
 \le 36\sum_{0<|h|<M}\prod_{\substack{p\mid Q\\p\ge5}}(2+p1_{p\mid h})
 \le 72M\,3^{\omega(Q)}.
\]
The last inequality counts only nonzero multiples of each squarefree divisor, so needs no additive rounding term. This bounds the corresponding absolute quadratic form by \(O(L^4 3^{\omega(Q)})\). For \(t_0=1/\log Y\), Euler products give
\[
 \mathbb E\left[3^{\omega(Q)}Q^{t_0}\right]\ll(\log Y)^{O(1)},
                   \qquad
 \mathbb E\left[\sigma_Q^2Q^{t_0}\right]\ll1.
\]
For the second estimate the logarithm of the product is bounded by a constant plus \(O(\sum_{p<Y}(p^{t_0}-1)/p)=O(1)\). The first estimate and Rankin's inequality remove \(Q>N^{.01}\) at cost \(o(1)\). For \(L^D<Q\le N^{.01}\), (2) and contraction give \(O(\sigma_Q^2)\) per quotient and the second expectation bounds the total by \(O(e^{-D/20})\). Thus we may first use only \(Q\le L^D\), then let D grow after taking the limit in N.

On these small quotients the inadmissible classes in \(v_Q\) have norm \(O(\sigma_Q \log Q/L)\) by (2); dropping them costs \(o_D(1)\) in expectation. On the admissible set with uniform probability, write \(S_Q^{\rm adm}\) for the compression of \(S_Q\) to that set, that is, extend by zero, apply \(S_Q\), then restrict. This convention retains the full original summation divisor Q in the operator, and the compression is a self-adjoint contraction. Its constant eigenfunction has eigenvalue
\[
              \lambda_Q=\prod_{\substack{p\mid Q\\p\ge5}}(1-2r_p/p)>0.
\]
Indeed in each selected coordinate \(p\ge5\), the row sum on \(p-r_p\) residues is \(2(p-r_p)/p-1\). For upgraded 2 or 3, admissibility depends on the residue modulo p only and the constant on the admissible set is preserved. For the class function \(f_Q\) of Section 3, (7) on the retained quotient uses precisely
\(\sigma_Q\langle f_Q,S_Q^{\rm adm}f_Q\rangle_{\rm adm}\).
The mean of \(f_Q\) there equals \(\mu_f=\sum_t f_t/(dM)\) up to \(o_D(1)\) by (2), uniformly for \(Q\le L^D\).

Two constants used in taking expectations are
\[
\begin{gathered}
 \mathbb E[\sigma_Q\lambda_Q]=\kappa+o(1),\qquad
 \mathbb E[\sigma_Q]=\kappa^++o(1),\\
 \kappa^+=\frac6{A(6)}
       \prod_{p\ge5}\left(1+\frac{r_p}{(p-1)(p-r_p)}\right),\quad
                     \kappa^+/\kappa<2 .
\end{gathered}\tag{8}
\]
These follow by independent selection and absolute tail convergence uniform in N. To verify the inequality, replace \(r_p\) by 2 in the ratio. Multiplying \(((p-1)(p-2)+2)/((p-1)(p-2)-2)\) at \(p=5,7,11,13,17,19,23,29,31,37,41,43,47\) gives less than 1.828. For \(p>50\), \(\sum 2/((p-1)(p-2))\le2/49\) by telescoping over all larger integers. The remaining ratio is at most \((1-2/49)^{-2}\), proving (8).

# 6. Bounds and actual rows

If \(a\le f_q\le b\) on all the small admissible classes, then
\[
     |{\cal H}(f)-\mu_f^2|
                  \le 2(\mu_f-a)(b-\mu_f)+o(1).                    \tag{9}
\]
Indeed split off the constant mean in (7); the cross term vanishes on each compressed quotient by Section 5. The remaining absolute error is bounded by \(\sigma_Q\) times the variance of \(f_Q\), at most \(\sigma_Q((\mu_f-a)(b-\mu_f)+o_D(1))\) by averaging \((f_Q-a)(b-f_Q)\ge0\). Apply (8), letting \(N\to\infty\) first and then D grow, with the tail estimates just proved.

For \(F\), take \(a=1.95,b=6.179\). The minimum on this interval of \(x^2-2(x-a)(b-x)\) is \(2ab-(a+b)^2/3>2.0712\); the upper polynomial \(x^2+2(x-a)(b-x)\) increases up to b and is at most \(b^2\). This proves the first line of (1).

For the other two lines let \(f=F\) with \((a,b)=(5.969,6.179)\) or \(f=z\) with \((a,b)=(.932,1.143)\). Put \(\Delta=b-a\). By (5),
\(a\le f_Q+G_Q\le b,\ 0\le G_Q\le6.179\).
Write \(u=f_Q+G_Q-a\). Then
\[
 (f_Q-a)^2=(u-G_Q)^2\le\Delta u+6.179G_Q .
\]
Expand (7) around the constant a, retaining the signed linear term exactly and bounding the quadratic remainder below by minus its squared norm. With (8) this gives
\[
 {\cal H}(f)\ge a^2+(2a-2\Delta)(\mu_f+G_I-a)
                            -(2a+2\cdot6.179)G_I-o(1).
\]
The middle term is nonnegative. Likewise
\((b-f_Q)^2\le\Delta(b-f_Q-G_Q)+(2\Delta+6.179)G_Q\),
so expansion around b gives
\[
 {\cal H}(f)\le b^2-(2b-2\Delta)(b-\mu_f-G_I)
                  +\{2(2\Delta+6.179)-2b\}G_I+o(1).
\]
The numerical roundings in (1) follow.

For the assertion on genuine prime differences, start with the first line of (1), a positive lower bound. The extra factor in (3) and (4) allow deletion of rows with either composite having a prime factor \(\le N^\xi\), for sufficiently small fixed \(\xi>0\), leaving a fixed positive lower bound. Also gaps with \(p<c_1M\) can be dropped for sufficiently small fixed \(c_1\): by (3), (4) and Cauchy their normalized cost is \(O(\sqrt{c_1})\) using \(\sum_{p<c_1M}\log p\ll c_1M\). For positive gaps write \(b_p\) for the remaining inner sum \(\sum_s F_s F_{s+6p}\) divided by \(d^2M\). We now have
\[
 \sum_{c_1M\le p<M/6}(\log p)b_p\gg M,\qquad
 \sum_{c_1M\le p<M/6}(\log p)b_p^2\ll M .
\]
The second bound is (3)-(4). Discard \(b_p<c_2\) for small fixed \(c_2>0\), then apply Cauchy; this leaves \(\gg M/L\) primes. Each retained term in the original inner sum is \(\le256\). This proves the count claim.

# 7. Upper bound with the absolute value inside the gap sum

For clarity we prove the strengthened form of the swept estimate used here. Retain SMA's
\[
\begin{gathered}
 H=\lceil\sqrt M L^\alpha\rceil,\quad U=L^{10},\quad g=u/M,
 \quad U\le u\le2U,\\
 \phi_H(\beta)=H(1-H\|\beta\|)_+,\quad
 {\cal R}=\bigcup_{q\le L^\alpha,\ b\bmod q}
                 \{\beta:\|\beta-b/q\|\le L^\alpha/\sqrt M\}.
\end{gathered}
\]
for any fixed \(\alpha>0\). Take \(x_t=B(m_t),\ y_t=D(n_t)\) and
\(U_x(h,\beta)=\sum_s x_s x_{s+h}e(\beta s)\), similarly for y.
On the full string, or a disjoint family of same-length strings apart from \(O_\alpha((N/M)L^{-\alpha})\) exceptions as in SMA, we have
\[
 \begin{split}
 A(h)&=1_{|h|>H}\,\frac1U\int_U^{2U}\int_{\mathbb T\setminus{\cal R}}
       \phi_H(\beta-gh)U_x(h,\beta)\overline{U_y(h,\beta)}\,d\beta\,du,\\
 \sum_{|h|<M}\left|A(h)-\sum_s z_s z_{s+h}\right|
       &\ll_\alpha (dM)^2 L^{-4}.                                  \end{split}\tag{10}
\]
In particular \(\sum_h W(h) A(h)/(\kappa(dM)^2)={\cal H}(z)+o(1)\), since \(\sup_{|h|<M} W(h)\ll L\). The conclusion is on the averaged profile, not on every individual slope.

**Proof of (10).** SMA Sections 3-4 with an arbitrarily large prescribed saving provide one common partition into length-H blocks, possibly truncated at endpoints, such that for the retained strings
\[
 \mathfrak a_J=\sup_{\deg P_2\le2}\left|\sum_{s\in J}y_s e(P_2(s))\right|,
 \qquad \sum_J\mathfrak a_J^2\ll_D MH L^{-D}
\]
for any fixed D requested first (the retained set can depend on D). This follows from the same random offset and the centered starred maximum, so the bound holds for all blocks simultaneously with the bad blocks included in the sum.

For any interval B' of at most H consecutive signed gaps and common arc V, we have the stronger slab bound
\[
 \sum_{h\in B'}\left|\int_V\phi_H(\beta-gh)
       U_x(h,\beta)\overline{U_y(h,\beta)}\,d\beta\right|
                 \ll_{\alpha,D} M H^2 L^{1-D/2}.                   \tag{11}
\]
To see this dualize with arbitrary \(|w_h|\le1\). In the expansion write \(s'=s+h\) and let r be the second x index. The four array factors are now
\[
                  y_{s'-h}\, y_{s'}\, x_{r-h}\,x_r .
\]
In blocks J and J' containing \(s'-h\) and \(s'\), respectively, there are at most four neighbors per block in each direction. Keep r fixed. The scalar kernel is
\[
        \int_V\phi_H(\beta-gh)e(\beta(r-s'))\,d\beta .                 \tag{12}
\]
If r is within \(2H\) of \(J'\), translate \(\theta=\beta-gh\) in (12), retaining the h-factor \(1_{\theta+gh\in V}\). The factor \(e(\theta(r-s'))\) is on the \(s'\)-leg. Split the remaining phase by
\[
             h(r-s')=hr-\tfrac12(h^2+(s')^2-(s'-h)^2).
\]
For each \(\theta\) the sum over \(h,s'\) is therefore a convolution with the sequence \(y_{s'-h}1_J(s'-h)\) times a quadratic phase. On the h and \(s'\) legs the coefficients have norms \(O(\sqrt H)\), including \(w_h1_{B'}\) on the former and \(1_{J'}\) on the latter. Fourier inversion and Cauchy bound the convolution by \(O(H\mathfrak a_J)\). Integration against \(\phi_H\) costs one.

For r at distance \(v>2H\) from \(J'\), integrate once by parts in (12), which is legitimate for the continuous, piecewise linear \(\phi_H\). At a fixed arc endpoint the factor \(\phi_H(\beta-gh)\) costs at most H on the h-leg, while \(e(\beta(r-s'))/(2\pi i(r-s'))\) costs \(O(1/v)\) on the \(s'\)-leg. The derivative integral uses the same translated phase split as above with \(\int|\phi'_H|=2H\) and the same \(O(1/v)\) cost. Thus in either case the former bound gains the additional factor \(O(H/v)\). The whole-circle case has no endpoint term. Summing over r costs \(O(HL)\), and summing over the block incidences uses
\(\sum_J\mathfrak a_J\ll_D M L^{-D/2}\).
This proves (11), without assuming any smoothness in the tested gap weights.

Use (11) to drop the short gaps and the swept resonances as in SMA Section 5: each reduced arc of \({\cal R}\) can contribute on \(O(U)\) intervals of h of length \(O(H)\), since \(g=u/M\). All arc and gap removals thus cost \(O(L^{2\alpha+10})\) applications of (11), inside the absolute h sum. Take D large enough in terms of \(\alpha\).

For the complete circle, the \(h\)-term before averaging u is
\[
 \sum_l k_H(l)e(uhl/M)
       \sum_s x_{s+l}x_{s+h+l}y_s y_{s+h},\qquad
 k_H(l)=\left(\frac{\sin(\pi l/H)}{\pi l/H}\right)^2,
\]
with \(k_H(0)=1\). At \(h\ne0\) the wanted contribution is \(l=0\). For \(l\ne0\) the u average costs \(O(M/(U|hl|))\), by ordinary integration. The inner sum is \(O(M)\); summing the absolute remainders over nonzero h and l of size less than M gives \(O(M^2L^2/U)\). This is \(O((dM)^2L^{-4})\). On the dropped short gaps the wanted physical correlations cost \(O(MH)\) in total even trivially. This proves (10).

It also follows from (3)-(4) and (10) that removing an arbitrary, even a posteriori chosen, \(o(M)\) ordinary gaps costs \(o((dM)^2)\) in absolute averaged spectral weight; for gaps \(6p\) the same holds for any \(o(M/L)\) primes with the logarithmic weights. These deletion results do not bound the net sign on the remaining gaps.

