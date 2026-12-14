# A signed two-mark upper test below the continuous lower-sieve threshold

This uses [RL](single-giant-rough-lift.md), the transfer on two-bin divisor tests, not just an upper bound on primes. It also uses the original angular column of [HC](single-primitive-band.md). We give a strictly positive lower estimate for a **marked rough count**, not for primes or triples separately. On double-marked rows the actual triple column pays for the second mark. We do not assert that a positive share of the marked count is double-marked.

## 1. Definitions and pointwise charge

Use an even N, \(L=\log N,\ \nu=\log_N,\ E=e^\gamma,\ H=\mathfrak S(N)N/(2L^2)\), the full binary singular series, and the strict lower half \(\mathcal I\) of \([N/L^8,N-N/L^8]\). Use the other half only for the separate prime-only upper bound. Set
\[
 \begin{split}
 \delta=\eta^{.999},\quad \rho=\eta^{.9988},\quad \tau_*=\eta^{.9986},
 \quad Z=N^\rho,\quad D=\sqrt N/(L^A N^\delta),\quad A\ge10^6,\quad
 R=\log^2(1/\eta),\\
 w=.012,\qquad U=N^w,\qquad z=N^{.249},\qquad
 a=.2525,\quad b_*=.255,\qquad R_W(n)=\mu^2(n)1_{P^-n>W}.
 \end{split}
\]
Take N to infinity first at sufficiently small fixed \(\eta\), then \(\eta\downarrow0\) as in RL. For a fixed positive-length bin \(I\subset[0,R)\), b runs over the actual primes \(b\nmid N\) with \(t_b=\log_Z(D/b)\in I\). Write
\[
  M_I=\frac1{E\rho}\sum_b\frac1{\varphi(b)},\qquad
  [G]_I=\frac1{H M_I}\sum_b\sum_{\substack{r\in\mathcal I\\ b\mid N-r}}
                                      G(r) R_Z(N-r).
\]
Let P denote primality and F the original indicator \(F_{\rm last}\): \(r=p_1p_2p_3\) with distinct ordered primes \(p_1<p_2<p_3\),
\[
  \nu p_1>.012,\quad \nu p_3<.5-100\tau_*,\quad
         \nu p_3<7/64+(49/32)\nu p_1+100\tau_*.
\]
For the lower half define
\[
     h(r)=\#\{p\mid r:\ p\ {\rm prime},\ a<\nu p<b_*\},\qquad
     W(r)=R_U(r)1_{P^-r\ge z}h(r).
\]
For sufficiently small fixed \(\eta\), we prove
\[
 \boxed{\begin{split}
    \limsup_{N\to\infty}[P]_I&<2.6514,\qquad
    \liminf_{N\to\infty}[W]_I>.00032,\\
    \limsup_{N\to\infty}[P-2F]_I&<2.6511 .
 \end{split}}                                                        \tag{1}
\]
The proof subtracts W from a particular **upper polynomial**, not from the actual prime count. These are upper estimates, not a sign result for a Goldbach remainder.

Here is the exact pointwise comparison:
\[
             P(r)-2F(r)\ \le\ R_U(r)1_{P^-r\ge z}-W(r).              \tag{2}
\]
All primes in the original interval exceed z. If the rough gate on the right is zero then P vanishes and the right side is zero. On the gate, zero marks cost nothing. With one mark r is composite since the marked prime is smaller than \(N/L^8\); the right side is zero. With two marks \(p_1,p_2\), the quotient \(r/(p_1p_2)\) has exponent strictly below .495 and at least \(.49-O(\log L/L)\). It is larger than either marked prime and it is prime: two factors would have total exponent at least .498. Thus only two marks are possible, the last prime \(p_3\) is distinct, and
\[
   \nu p_3<.495<.5-100\tau_*,\qquad
   .495<7/64+(49/32)\cdot .2525=.496015625 .
\]
The first inequality holds for sufficiently small \(\eta\). These are genuine F rows; \(-2\le 1-2\) proves (2) on them. On the measured support \(N-r\) is odd and r is odd as well. We have not assumed that \((r,N)=1\) follows: when using the restricted divisor tests below we discard nonunits only on \(R_U(r)\), at cost \(O(NL/U)\) before normalization and bounded multiplicity, since a common prime must exceed U. The count here includes any large primes dividing N; no claim of coprimality is inferred from the parity of r.

## 2. Two supported tests and the marked lower polynomial

Only primes \(U<q<z,\ q\nmid N\) are now allowed in sieve divisors. Write d as a product of such distinct primes in strict decreasing order \(q_1>\cdots>q_j\), including the empty product. Put
\[
 \begin{split}
  \lambda^+(d)&=\mu(d) 1_{\ q_1\cdots q_{i-1}q_i^3<N^{.748}
                                              \ {\rm for\ all\ odd}\ i},\\
  \lambda^-(d)&=\mu(d) 1_{\ q_1\cdots q_{i-1}q_i^3<N^{.493}
                                              \ {\rm for\ all\ even}\ i},
    \qquad S^\pm(r)=\sum_{d\mid r}\lambda^\pm(d).
 \end{split}                                                        \tag{3}
\]
Use zero on all other d. The **first** prime in the lower polynomial has no test besides the size restriction; there is no assumed classical positive lower function at this level. Indeed \(.493/.249<2\). On \(R_U(r)=1,\ (r,N)=1\), the pointwise bounds are
\[
                    S^-(r)\le 1_{P^-r\ge z}\le S^+(r).
\]
For the lower sign each omitted divisor has a first failing even position. All choices after it sum to a no-smaller-hit indicator, so the omitted contribution is nonnegative. For the upper sign that contribution is nonpositive.

Apply RL to \(S^+\) and to
\[
           h_N(r)S^-(r),\qquad h_N(r)=
                      \#\{p\mid r:\ p\nmid N,\ a<\nu p<b_*\}.
\]
For \(S^+\) the two-bin assignment of R748 applies: every prefix obeys the previous product times \(q_i^2<N^{.748}\), by the immediately preceding odd test for even i. Greedily fill a first bin \(x\le N^{.249}\) whenever possible and otherwise use \(m\le N^{.499}\). Simultaneous failure would contradict the prefix bound. For the second test, the single designated p is placed in m **first**. The first factor \(q_1\) fits x since \(q_1<z\). At each \(i\ge2\),
\[
          p q_1\cdots q_{i-1} q_i^2
                       <N^{.255+.493}=N^{.748},
\]
directly for even i by (3), and for odd \(i\ge3\) by \(q_i\le q_{i-1}\) and the preceding even test. This again gives a successful greedy assignment. In particular \(d<N^{.493}\): for \(j=1\) use \(q_1<z\), and for \(j\ge2\) use the last prefix.

In the marked product pd the distinguished prime is uniquely recoverable as the only prime above z; different marks of r give genuinely different products. The greedy choice is unique on either test. The sorted-list and comparison argument of RL §1 gives the separated coefficients of RL (1), bounded in modulus by one before separation. The degree is bounded since every prime exceeds U. There is no restriction on the remaining cofactor. Thus up to the rapid error of RL (3), the prime majorant costs
\[
                         \frac{2L}N\sum_{r\in\mathcal I} R_U(r)S^+(r)
\]
and the lower charge on W is at least
\[
                         \frac{2L}N\sum_{r\in\mathcal I} R_U(r) h_N(r) S^-(r).
\]
The nonunit omissions from §1 are negligible also for these tests, whose absolute multiplicities are bounded. We do **not** multiply a lower polynomial by a signed weight or use a free prime indicator on the remaining cofactor.

## 3. The finite-threshold main terms

Let \(\omega_B(u)\) be Buchstab's function: \(u\omega_B(u)=1\) for \(1\le u\le2\), and \(u\omega_B(u)=1+\int_1^{u-1}\omega_B(v)\,dv\) thereafter. For any fixed divisor product e occurring in (3) or in the marked version, \(e\le N^{.748}\) and \(P^-e>U\). With no squarefree test yet, the count on the true half is uniformly
\[
 \#\{r\in\mathcal I:e\mid r,\ P^-r>U\}
   =\frac{N}{2 e w L}
          \left(\omega_B\big((1-\nu e)/w\big)+o(1)\right).            \tag{4}
\]
Here and below this is a one-integer count, with no condition on b. To see the needed uniformity, the rough count up to X has leading term \(X\omega_B(\log X/\log U)/\log U\) uniformly when the argument lies in a fixed compact subinterval of \((1,\infty)\). Through 2 this is the prime number theorem. For the induction step split composites by their least prime \(U<p\le\sqrt X\), discarding repeated least primes at cost \(O(X/U)\). Up to \(p\le X^{1/(2+\varepsilon)}\) the smaller argument \(\log X/\log p-1\) is bounded away from one and the induction applies. The remaining range costs \(O(\varepsilon X/\log X)+o(X/\log X)\): the cofactor is prime in that range for \(0<\varepsilon<1\), and partial summation bounds \(\sum 1/(p\log p)\). Letting \(\varepsilon\downarrow0\) gives the displayed integral recursion by partial summation. Apply this at the two endpoints divided by e, where the logarithmic shifts are \(O(\log L/L)\) and the argument remains bounded away from one. This proves (4).

The range of \(\omega_B\) on \([j,j+1]\) is nested inside the previous range, with width at most \(1/(j+1)\) times its width. Indeed
\[
 \omega_B(u)-\omega_B(j)=\frac1u
       \int_{j-1}^{u-1}(\omega_B(v)-\omega_B(j))\,dv,\quad j\ge2.
\]
Starting at width \(1/2\) gives width \(1/(j+1)!\). The limiting constant is \(e^{-\gamma}\): for \(B_0(s)=\int_1^\infty \omega_B(u)e^{-su}du\), the recursion gives
\(-B_0'(s)=e^{-s}(1+B_0(s))/s\), so
\(\log(1+B_0(s))=\int_s^\infty e^{-v}dv/v=-\gamma-\log s+o(1)\) as \(s\downarrow0\), by the classical Euler integral for \(\Gamma'(1)\). Thus \(sB_0(s)\to e^{-\gamma}\), necessarily the same limit. The argument of (4) is at least 21. Replacing \(\omega_B\) there by \(e^{-\gamma}\) costs at most \(1/22!\) in the parentheses. The total reciprocal absolute mass in (3) is at most
\(\prod_{U<q<z}(1+1/q)\le .249/.012+o(1)\)
by Mertens, with an extra factor \(\sum_{a<\nu p<b_*}1/p<1\) for the marked test. Thus in each normalized test the replacement error is below \(10^{-16}\) for large N. Reintroducing squarefreeness costs \(o(1)\) by the bounded multiplicities and \(\sum_{p>U}p^{-2}\ll1/U\).

Use exponents measured in units of w and put
\[
        T=.249/.012=20.75,\qquad s_+=.748/.012,\qquad s_-=.493/.012 .
\]
For real s, \(1\le t\le T\), define
\[
 \begin{split}
   A(s,t)&=1-\int_1^t 1_{3v<s}\,B(s-v,v)\,\frac{dv}v,\\
   B(s,t)&=1-\int_1^t A(s-v,v)\,\frac{dv}v.                            \tag{5}
 \end{split}
\]
These are the limiting sums of \(\lambda^\pm(d)/d\) with log level \(w s\) and prime range \((U,N^{wt})\). Indeed separate the largest prime of d. For the upper sign the first cubic test passes if \(3v<s\); on removing that prime the residual sign and parity of the tests interchange. For the lower sign the first prime is unrestricted and the upper sign follows. In particular \(A(s,t)=1\) on \(s\le3\), and \(B(s,t)=1-\log t\) for \(s\le4\). For fixed s bounded above the recursion terminates after finitely many levels since v is at least one. Convergence of the finite prime sums follows from Mertens on fixed exponent intervals with rectangular approximation: all order and cubic boundaries have Lebesgue measure zero, and deleting primes of N costs \(O(L/U)\) in reciprocal mass. A formal suffix with negative remaining level has the semantics in (5); the first lower prime is not automatically deleted.

Therefore the upper test and marked lower test, respectively, have normalized main terms up to \(10^{-16}+o(1)\)
\[
        \frac{e^{-\gamma}}w A(s_+,T),\qquad
        \frac{e^{-\gamma}}w \log(b_*/a)\, B(s_-,T).                  \tag{6}
\]
The marking factor is independent in the divisor reciprocal sum only, by the disjoint prime supports and fixed .493 level. We did not factor an actual two-integer count. It is the **positive lower endpoint 1** in (5), furnished by the rough lift to U, that distinguishes this calculation from the classical continuous function \(f(.493/.249)=0\).

## 4. A variation bound for a certified numerical integral

We give explicit errors for (5), including the last partial cell at a cubic threshold. For \(C=A,B\), the characteristic integrands obey
\[
             \operatorname{Var}_{1\le t\le T}
               \left(\frac{d}{dt}\frac{C(s-t,t)}t\right) < 26          \tag{7}
\]
uniformly in s. Derivatives at isolated jumps of the derivative use one-sided representatives. The estimates can first be made for simultaneous iterates of (5) starting from \(A=B=1\); they are uniform in the iteration index. On \(s\le s_+\) a finite iterate is exact. In inductive formulas below the functions on the right may be taken from the previous iterate.

One has \(|C|\le t,\ |C_t|\le1,\ |C_s|\le t/3\). The first two follow immediately by induction. For the last use
\[
 A_s(s,t)=-1_{3<s<3t}\frac{B(2s/3,s/3)}s
                  -\int_1^t1_{3v<s}B_s(s-v,v)\frac{dv}v,\qquad
 B_s(s,t)=-\int_1^t A_s(s-v,v)\frac{dv}v .
\]
The first term costs at most \(1/3\); the integral costs at most \((t-1)/3\). These bounds also give local Lipschitz bounds. The formulas follow by differentiation of the moving limits, or by dominated convergence in the integral away from those endpoints.

For fixed t the total variation in real s of \(C_s(s,t)\) is at most
\[
                    \Phi(t)=t(4/3+(5/9)\log t)-2/3 .
\]
Indeed the boundary term in \(A_s\) costs two jumps of at most \(1/3\) and the variation of \(B(2v,v)/(3v)\) over \([1,t]\), the latter at most
\(2(t-1)/9+(2/3)\log t\) by the first-derivative bounds. Inside the integral the indicator costs an additional jump of at most \(v/3\). Thus induction uses exactly
\[
   \frac23+\frac{2(t-1)}9+\frac23\log t+
       \int_1^t\left(\Phi(v)+v/3\right)\frac{dv}v=\Phi(t).
\]

Put \(H(t)=C(s-t,t)\). On each prefix \([1,t]\), the variation of the s-derivative evaluated on this path is bounded by \(\Phi(t)+(t-1)/3\): the boundary still takes a subinterval of the same curve, and at fixed v the integral indicator is now an interval, with at most two jumps instead of one. The t-derivative on the path has variation at most \(1+2(t-1)/3+2\log t\), since it is, up to sign, \(C_1(s-2t,t)/t\) for the other function, with at most one additional cutoff at \(4t=s\). Thus there is a representative of \(H'\) with
\[
          V(t):=\operatorname{Var}_{[1,t]}H'
                    \le \Phi(t)+t+2\log t<4.8t .
\]
The identity \(H'=-C_s+C_t\) here may also be obtained by differentiating the defining integral along the path; for each fixed v the s-argument is affine of slope minus one, so the derivative exceptions have measure zero by Fubini. In particular no differentiability through a cubic corner has been assumed. Since \(|H'|\le t/3+1\),
\[
 \begin{split}
   \operatorname{Var}(H/t)'&
        \le\int_{[1,T]} t^{-1}\,dV(t)
            +\int_1^T(2|H'|/t^2+2|H|/t^3)\,dt\\
    &\le 4.8(1+\log T)+(2/3)\log T+4 <26.
 \end{split}
\]
This proves (7).

## 5. Fixed-point calculation and comparison

The companion [C++17 verifier](verify-single-giant-rosser-mark.cpp) uses \(n=1200\), grid \(s=m/n,\ t=i/n\) and unit \(Q_0=10^{14}\). At \(i=n\) both arrays start at one. From i to \(j=i+1\), integrate each integrand in (5) by linear interpolation on the **whole** cell. In the A update integrate this interpolant only over its initial fraction \(r/3\), where \(r=\min(3,\max(0,m-3i))\). Thus the two contributions to subtract are
\[
 \begin{array}{ll}
    A:&\displaystyle
     \frac{r(6-r)}{18i}B_{m-i,i}+\frac{r^2}{18j}B_{m-j,j},\\[4pt]
    B:&\displaystyle
     \frac{1}{2i} A_{m-i,i}+\frac1{2j} A_{m-j,j}.
 \end{array}
\]
For the missing negative s indices the A value is 1. In the A update no B index is negative when \(r>0\). At column j the new-column arguments have smaller m, so one forward pass suffices. Each individual division is rounded toward zero to a multiple of \(Q_0^{-1}\); all array values stay below 30 in modulus as checked by the program, and the largest predivision numerator is at most \(9\cdot30 Q_0\), within signed 64-bit range.

For an absolutely continuous function whose derivative is of bounded variation, the integral of the absolute interpolation error on a cell of length h is at most \(h^2/8\) times the variation of the derivative there. Indeed affine functions are exact, and on a translated hinge \((t-v)_+\) the error area is the product of the distances to the two endpoints divided by two; integrate against the distributional second derivative. This also bounds error over any part of the cell. Hence the accumulated quadrature and rounding errors at exact node inputs are bounded by
\[
                      R_0=\frac{26}{8n^2}+\frac{2Tn}{Q_0}.
\]
Let \(E_j\) be the maximum node error at column j, over both arrays. Since \(r(6-r),r^2\le9\), summing the updates gives
\[
       E_j\le R_0+\sum_{i=n+1}^{j-1}\frac{E_i}{i}+\frac{E_j}{2j}
                        \qquad (E_n=0).
\]
Induction gives \(E_j\le j R_0/(n+1/2)\), in particular \(E_j<T R_0<.000047\) at the last column. The printed integers are
\[
        A_{74800,24900}\,Q_0=5661583085501,\qquad
        B_{49300,24900}\,Q_0=75721379414.
\]
They are the computed values, not claims of exact quadrature. In particular \(B(s_-,T)>.0007102>0\). Using \(.5614<e^{-\gamma}<.5615\), the upper main term of (6) is below 2.65136 and the marked lower main term is above .000326. The numerical margins absorb the Buchstab replacement and, for sufficiently small fixed \(\eta\), the rapid errors. This proves (1) by (2), using the same actual rows.

## 6. The signed scalar with the original Dickman weights

Let \(A_G\) denote the full sum over the b interval \(0\le t_b<R\), as in [SG](primitive-single-giant.md):
\[
           A_G=\frac1H\sum_{0\le t_b<R}\varrho(t_b)
             \sum_{\substack{r\in\mathcal I\\b\mid N-r}}G(r)R_Z(N-r).
\]
The same refinement argument as [R748 §6](single-giant-rosser-0748.md) gives
\[
    \limsup_{\eta\downarrow0}\limsup_{N\to\infty} A_P<4.928,\qquad
    \limsup_{\eta\downarrow0}\limsup_{N\to\infty}
                         (A_P-2A_F)<4.886.                            \tag{8}
\]
For clarity, in the signed case take a positive step upper for the nonnegative prime majorant and a step **lower** for the nonnegative actual charge W in (2). This gives the signed cap 2.6511 after refinement, not by multiplying an upper step by a signed count. Up to the crossing \(t=2E/2.6511<2\) use that comparison. Above the crossing use the ordinary nonnegative prime BV cap of SG (6); on \([2,4]\) also subtract twice the true F lower from SG (7), which in the iterated limits is greater than \(.084 c_F\) before multiplication by two, \(c_F>.24781\). No charge on that interval was already used by the signed comparison. For the pure prime column instead use the cap 2.6514 up to its crossing.

Using the endpoint recursion of R748 §6 at \(n=10^5\) with the same outward rounding, the sums \(n^{-1}\sum_{i<3n} b_i\min(C,3.564n/i)\) are below 4.3615 and 4.3611 respectively for \(C=2.6514,2.6511\). With the value \(1.7595\) for the lower integral through 3, upper bounds for the two assertions are
\[
  \frac2{1.781}\big(4.3615+1.188(1.782-1.7595)\big),\qquad
  \frac2{1.781}\big(4.3611+1.188(1.782-1.7595)\big)-2(.084)(.24781).
\]
Only the lower half uses F. Neither (1) nor (8) shows that the centered signed scalar has a favorable sign, and neither establishes a lower bound for the whole Goldbach comparison.
