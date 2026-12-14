# Both signs of the actual four-term high-lcm remainder

This note concerns the exact weights and the **same joint mask** of [the two-ended high-lcm remainder](selberg-joint-lcm.md) (JL). On the families below we measure the sum of all four terms in JL (3), in both orientations, without dropping the possible second, complementary crossing or restricting the last cofactor to one parity. The conclusion is local. It gives neither a sign nor a lower bound for the full remainder.

## 1. Statement and labels

Use even \(N,\ L=\log N,\ \nu a=\log a/L,\ \mathfrak S,B,w,I,h,A_i,T_i,H_i,\Psi\) of JL (1)–(2). For clarity the two-leg summand, not including w, is
\[
 \begin{split}
 \mathcal K(m,n)={}&H_2(m)T_3(n)+T_2(m)H_3(n)-T_2(m)T_3(n)\\
   &-1_{(m,N)=1}\sum_{k\mid m,\ l\mid n}
                    A_2(k)A_3(l)\Psi(\nu k,\nu l).
 \end{split}                                                          \tag{1}
\]
Thus the four terms of JL (3) are \(\sum_{m+n=N}w(m/N)\mathcal K(m,n)\). We use
\(K(m,n)=\mathcal K(m,n)+\mathcal K(n,m)\) only on pairs with the **specified semiprime first**. Since the other endpoint is never a semiprime, reversal does not count an ordered pair twice.

Fix a nonnegative integer J. Take a sufficiently small parameter \(\epsilon>0\), depending on J, and any fixed \(0<h<\epsilon/10\). First take even N to infinity, then \(\epsilon\downarrow0\); thresholds in N may depend on these choices. Use \(\rho=.018\), \(\omega_0=10^{-9}\), and
\[
        c_1=.309/93,\qquad c_2=.191/57 .
\]
For \(0\le j\le J\), let \(\mathcal D_j\) be the following actual reflected family, with both endpoints squarefree and coprime to N:
* \(m+n=N,\quad m=ab\) for primes \(a,b\), with \(.310<\nu a\le.3101\); we only use rows in the support of w.
* \(n=p q e\), p prime with \(\epsilon<\nu p\le1.1\epsilon\). Write \(q=q_1q_2\), where \(q_1\) is a product of 93 primes with exponents in \((c_1-\omega_0,c_1+\omega_0]\), together with j primes with exponents in \((\sqrt\epsilon,\epsilon^{1/4}]\). The integer \(q_2\) is a product of 57 primes with exponents in \((c_2-\omega_0,c_2+\omega_0]\).
* Require \(.5-.55\epsilon<\nu q\le.5-.45\epsilon\) and \(P^-e>N^\rho\).

All the listed windows are disjoint for sufficiently small \(\epsilon\), except for the intentionally repeated use of a window among primes of one group. The prime lists within each group are unordered. All primes through \(N^\rho\) on n are accounted for, so p and the entire q, including its two groups, are unique. No other property of e is specified.

Put \(\ell=\log(1/\epsilon)\). We prove that for fixed J there are positive constants \(c,C\), independent of \(\epsilon,h,N\), such that for sufficiently small \(\epsilon\), every allowed h and all sufficiently large even N,
\[
 c\epsilon\ell^j B
   \le (-1)^j\sum_{(m,n)\in\mathcal D_j}w(m/N)K(m,n)
   \le C\epsilon\ell^j B
               \qquad (0\le j\le J).                                 \tag{2}
\]
The constants are not claimed to be large. In particular even j gives a strictly **positive actual net**, not an individual term evaluated before cancellation. Odd j reverses the sign. The families are disjoint, so their union from \(0\) to J has sign \((-1)^J\) and magnitude comparable to \(\epsilon\ell^J B\) for small enough \(\epsilon\). This last statement is only for finite fixed J. One cannot discard the rest of the true rows or extrapolate the sign with growing J.

## 2. A collision bound for the lcm coefficients

For squarefree Q put \(x_i=\nu p_i\) for its prime factors. When \(\sum x_i=.5\) evaluate the **uncut polynomial** for each term of \(A_i(Q)\), allowing real angular coordinates in this calculation. Give category i probability \(w_i=2x_i\). Let \(D_r\) be the number of distinct categories in r independent draws, \(n_i\) the occupancies, and \(C_r=\sum_i\binom{n_i}{2}\). At this total exponent the two coefficients are
\[
        A_2(Q)=\mu(Q)V_2,\qquad A_3(Q)=-\mu(Q)V_3,
 \quad V_2=\mathbf E\,2^{D_4-4},\quad
       V_3=\mathbf E\,2^{D_6-6}(1+C_6).                              \tag{3}
\]
Indeed, given \(R=(d,e')\) in \([d,e']=Q\), each prime outside R is assigned to either d or \(e'\), and the common sign is \(\mu(Q)\mu(R)\). The missing exponent \(1-\nu d-\nu e'\) equals \(\sum_{p_i\nmid R} x_i\). The average of \((\nu d-\nu e')^2\) over the assignments is \(\sum_{p_i\nmid R}x_i^2\). For a monomial using a set of D distinct categories, summing over R leaves exactly \(2^D\) after the signed factors \(2-1\) on the unused primes. In the degree-six polynomial the extra term with coefficient 15 prescribes equality at one of the \(\binom62\) pairs of draws. This proves (3).

For \(s_2=\sum_i w_i^2\) the bounds needed are
\[
 \tfrac78s_2\le1-V_2\le 3s_2,\qquad
       \tfrac12s_2^2\le1-V_3\le\tfrac{45}4s_2^2.                    \tag{4}
\]
For four draws bound \(1-2^{D_4-4}\) between \(7C_4/48\) and \(C_4/2\), by the partitions of four. For six let W count unordered pairs of disjoint pairs of positions with equality on each pair. Thus \(\mathbf E W=45s_2^2\), even when all four positions agree. The deficit \(1-2^{D_6-6}(1+C_6)\) is between \(W/90\) and \(W/4\). Here is the full nonzero check, giving (W, deficit) for the occupancy pattern:
\[
\begin{array}{c|rrrrrrr}
 &6&5+1&4+2&4+1+1&3+3&3+2+1&2+2+2\\\hline
 W&45&15&9&3&9&3&3\\
 \text{deficit}&1/2&5/16&1/2&1/8&9/16&3/8&1/2
\end{array}
\]
The additional pattern \(2+2+1+1\) gives \((1,1/4)\); all others have both values zero.

In our family
\[
     .5-.66\epsilon<\nu e<.5-.44\epsilon
\]
eventually, since \(\nu n=1+O(1/L)\). The factors of q and e thus admit (3) with probabilities \(w_i=x_i/\sum x_i\), up to \(O_J(\epsilon)\) in each coefficient: \(2\nu Q<1-2h\) makes the cutoff identically one on all divisors, and scaling the exponents to total .5 changes a polynomial of boundedly many variables by \(O_J(\epsilon)\). For q we have \(s_2\le\max w_i<.0068\). For e there are at most 27 prime factors, so \(s_2\ge1/27\). In particular
\[
 \begin{split}
  V_2(q)-V_2(e)&\ge 7/(8\cdot27)-3(.0068)>.012,\\
  V_3(q)-V_3(e)&\ge 1/(2\cdot27^2)-(45/4)(.0068)^2>.00016 .
 \end{split}                                                         \tag{5}
\]
This is the strict margin against either parity of the **actual** cofactor.

## 3. The two obligatory crossings and the four terms

Call a row exceptional if there is a divisor \(d\mid qe\), other than q and e, with \(|\nu d-.5|\le2\epsilon\). We shall estimate all such rows in §5. On the others, for \(i=2,3\),
\[
                         H_i(n)=-A_i(q)-A_i(e)+O_J(\epsilon^2).
                                                                         \tag{6}
\]
To prove this, group the two divisors \(d,pd\) in the sum defining H. Without the high filter,
\(A_i(d)+A_i(pd)\) is a sum of mixed differences of \(F_{i,h}\): for each \([d_1,d_2]=d\) the bracket is
\[
 F(y,z)-F(y+t,z)-F(y,z+t)+F(y+t,z+t),
 \qquad (y,z,t)=(\nu d_1,\nu d_2,\nu p).
\]
The mixed second derivative is bounded uniformly in h by the fourth-order vanishing at the smoothing edge. The sum of the resulting errors over all d is \(O_J(\epsilon^2)\), since \(\omega(qe)\le177+J\) throughout. Away from the crossing band the filter u of JL is simultaneously zero or one for both divisors. For each of q and e it is zero on the divisor itself and one on its multiple by p: in the latter case the exponent is \(\nu n-\nu e\) or \(\nu n-\nu q\). This proves (6). It would in general be invalid to keep only the q crossing.

Let \(s=(-1)^j=\mu(q)\). Using (3)–(6), uniformly on the nonexceptional rows for sufficiently small \(\epsilon\),
\[
                  -s H_2(n)>.01,\qquad s H_3(n)>.0001.              \tag{7}
\]
For the other endpoint only \(b\mid m\) is in the high lcm sum: write \(x=\nu b\in(.689,.691)\) eventually. The term with both divisors b has zero weight, so
\[
 H_2(m)=-2(1-x)^4,\qquad
 H_3(m)=2(1-x)^4(15x^2+(1-x)^2)>.12,\qquad T_2(m)>.5 .
\]
Whenever this b is used in either orientation, the other high lcm exponent exceeds \(.5-h/4\); the v and z parts of \(\Psi\) are then exactly one. The M summand in either orientation is therefore the corresponding product of the H values. Also \(T_3(m)=T_2(n)=T_3(n)=0\). It follows **in both orientations together** that
\[
 K(m,n)=(T_2(m)-H_2(m))H_3(n)-H_2(n)H_3(m),\qquad
                         sK(m,n)>.001 .                             \tag{8}
\]
The identity in (8) holds also on the exceptional rows, but not the claimed sign there. The crude bound \(|K|\ll_J1\) holds throughout by the bounded rank and the uniform suprema of the original kernels.

## 4. True supply by a separated three-slot progression estimate

The only distribution input beyond prime number theorems is [Lichtman, Proposition 5.2 on p. 20](https://arxiv.org/pdf/2309.08522#page=20), with the residue allowed to vary and \(\vartheta=7/32\). We prove
\[
                   \sum_{\mathcal D_j}w(m/N)
                          \asymp_{J,w}\epsilon\ell^j B               \tag{9}
\]
in the order of limits of §1. The lower bound does not assume any distribution of pairs of semiprimes.

First count \(m=ab\) in its indicated prime box, imposing \(pq\mid N-m\) with \((pq,N)=1\) and the displayed restrictions on p and q. Let \(e=(N-m)/(pq)\). To test \(P^-e>N^\rho\), on primes \(l\le N^\rho,\ l\nmid N\) use the bands
\[
                  N^{\rho 2^{-i-1}}<l\le N^{\rho 2^{-i}},
                             \qquad i=0,1,\ldots .
\]
The even Bonferroni upper on band i has order \(2i\), starting at **zero** on the highest band. Write it as \(U_i\) and use the adjacent odd lower \(L_i\) of order \(2i+1\). The full upper and lower are respectively
\[
   \prod_i U_i,\qquad
   \prod_i U_i-\sum_i(U_i-L_i)\prod_{t\ne i}U_t .
\]
These bracket the true indicator by telescoping since the \(U_i\) are nonnegative and exceed the individual no-hit indicators. Each polynomial is \(\sum_{d\mid e}\lambda_d\) with \(|\lambda_d|\le1\): in the subtractions exactly one band exceeds its even cap by one. Every d satisfies
\[
                \nu d\le \rho\left(\sum_{i\ge0}2i\,2^{-i}+1\right)
                          =5\rho=.09 .                              \tag{10}
\]
Primes of N omitted from this test cost nothing on rows with m a unit at N. Nonunit m in the original count can cost at most \(N^{1-.31+o(1)}\) for fixed \(\epsilon\) (a and b are both above \(N^{.31}\)), by counting multiples of primes of N even with divisor multiplicities. Once e is rough away from N, repeated primes or overlaps among factors of n on unit rows cost at most \(N^{1-\epsilon+o(1)}\) by counting multiples of squares, since every prime of n is then above \(N^\epsilon\). Thus the bracketing comparison suffices for (9).

For either polynomial we may replace \(1_{pqd\mid N-m}\) by \(1/\varphi(pqd)\) with total error \(o_{\epsilon,J}(B)\). Here a prime of the modulus is always below \(N^{.1}\), so on this support the numerator in its principal term is identically one. The following details check the hypotheses despite the large number of true slots defining q.

Use the three modulus factors
\[
                        q_1,\quad q_2,\quad p d.
\]
The individual q groups have their exact internal prime-list tests, each of multiplicity one. The remaining product window on \(q_1q_2\) separates at log-power cost: use the two integer cutoffs rounded to half integers, Perron on real part \(1/L\) through imaginary height \(N^{20}\), with error \(O(N^{-15})\) per term since the possible positive integer products and thresholds are \(<N\). The kernel costs \(O(L)\) and the phases affect only the modulus factors. The coefficient of the third group, summed over the possible p divisors, is \(O(L)\) even if p divides d. We do not require that the modulus be squarefree. Only moduli coprime to N are used.

Separate \(w(ab/N)\) by Mellin inversion on the two prime dyads with product comparable to N. Frequencies above \(L^2\) cost arbitrary log savings: the raw progression-plus-principal bound is \(O(NL/(pqd))\) and the total reciprocal costs only log powers. At remaining frequencies the short sequence is a prime in the interval for a times its Mellin phase. The auxiliary Siegel–Walfisz condition of the cited proposition follows from the prime theorem in progressions of log-power moduli and partial summation; extra coprimality omits at most the divisor count of the auxiliary modulus. For larger moduli use the trivial progression bound. All those primes exceed the required \(N^{1/(\log\log N)^3}\) for large N. The long sequence on b is one-bounded.

On dyads with original support the short prime length exponent u and the three modulus scale exponents \(w_1,w_2,w_3\) satisfy
\[
 .3099<u<.3102,\quad .3089<w_1<.3091,\quad
 .1909<w_2<.1911,\qquad w_3<.0901
\]
eventually. Here \(J\epsilon^{1/4}\) is sufficiently small, and (10) includes all sieve levels. Consequently
\[
 \begin{split}
 u-w_1&>.0008,\qquad 2u+w_2+2w_3<.992,\\
 7/32+u+w_1+5w_2+2w_3&<1.975,\qquad
           2\vartheta(u+w_3-w_2)<\vartheta .
 \end{split}
\]
These give all four conditions with the proposition's small parameter \(10^{-6}\), ambient size N, and actual residue N. The arbitrary log saving pays for the dyads, coefficient normalization, Perron and Mellin costs. In particular the argument does not replace the cited estimate by an absolute discrepancy sum over unrestricted moduli.

Let
\[
 X_N=\sum_{a,b}w(ab/N),\qquad
 R_{j,N}=\sum_{p,q}\frac{1_{(pq,N)=1}}{pq},
\]
with a,b and p,q in precisely their listed windows, without the progression. Then \(X_N\sim(NI/L)\int_{.310}^{.3101}dx/(x(1-x))\) by the prime number theorem. The reciprocal mass \(R_{j,N}\) has a limit at fixed \(\epsilon\) and
\[
                       \lim_{N\to\infty}R_{j,N}
                              \asymp_J \epsilon\ell^j .              \tag{11}
\]
Indeed its limiting log-coordinate measure is the product of \(dx/x\) for each prime, divided by \(93!\,57!\,j!\) on the symmetric groups. Repetitions and primes dividing N cost \(o_{\epsilon,J}(1)\); the moving total-product test has boundary of measure zero. The p window has mass \(\log(1.1)\), and each extra prime window has mass \(\ell/4\). For the upper bound use one of the 57 fixed-window coordinates last, in an interval of length \(.10\epsilon\). For the lower bound first put the other 149 fixed coordinates within \(\omega_0/1000\) of their centers. Their centers together with the last center total .5, and \(J\epsilon^{1/4}+.55\epsilon<\omega_0/2\) eventually, so the entire last interval of length \(.10\epsilon\) is available. This proves (11). In particular no harmonic saving is lost a second time in the 93- or 57-fold grouping.

For fixed p,q, the principal sieve sum divided by \(1/\varphi(pq)\) is its independent-hit expectation at probabilities
\[
             g_l=1/l\quad(l\mid pq),\qquad
             g_l=1/(l-1)\quad(l\nmid pq)
                \qquad (l\nmid N,\ l\le N^\rho).
\]
This accounts exactly for shared prime factors of d and pq. The true model survival is
\[
 V=\prod_l(1-g_l)
       =(1+o_{\epsilon,J}(1)) e^{-\gamma_{\rm E}}\mathfrak S/(\rho L).
\]
Indeed every changed prime exceeds \(N^\epsilon\); compare the remaining product with Mertens' product, using that N is even. Also \(\varphi(pq)/(pq)=1+o_{\epsilon,J}(1)\) uniformly.

For explicit positivity write \(V_i=\prod_{l\ {\rm in\ band}\ i}(1-g_l)\), \(s_i=\sum g_l\) there, and let \(\bar U_i,\bar L_i\) denote expectations. We have \(\bar U_i\ge V_i\) and \(0\le\bar U_i-\bar L_i\le s_i^{2i+1}/(2i+1)!\). For each fixed i, \(s_i\to\log2,\ V_i\to1/2\) uniformly here; all \(s_i\) and \(1/V_i\) are absolutely bounded also on the final short bands by Mertens and \(2\mid N\). The upper expectation is \(O(V)\), and since \(\bar U_0=1\),
\[
 \limsup_{N\to\infty}\sum_i\frac{\bar U_i-\bar L_i}{\bar U_i}
       \le \log2+2\!\sum_{i\ge1}\frac{(\log2)^{2i+1}}{(2i+1)!}
         =\tfrac32-\log2<.81 .
\]
The factorial bound justifies summing the fixed-band limits. Thus the lower expectation is at least \(.18V\) eventually. The comparison, (11) and the expression for \(X_N\) prove (9).

## 5. Charging every additional crossing

On \(\mathcal D_j\), a divisor of q other than q has exponent below \(.5-2\epsilon\) since each of its primes has exponent at least \(\min(c_1-\omega_0,\sqrt\epsilon)\). Likewise a proper divisor of e is below that line. A multiple of q involving a prime of e, or a multiple of e involving a prime of q, exceeds \(.5+2\epsilon\). Therefore an additional crossing must have the form
\[
           q' f,\qquad 1<q'<q,\ q'\mid q,\quad 1<f<e,\ f\mid e,
                 \quad |\nu(q'f)-.5|\le2\epsilon .
\]
In particular \(f\) and \(v=e/f\) are both above \(N^\rho\) and rough through this bound. For fixed \(p,q,q',f\) the remaining variable v satisfies
\[
       v\le X=N/(pq f),\qquad
       P^-v>N^\rho,\qquad P^-(N-pqfv)>N^{.30},\qquad (pqf,N)=1.
\]
We may restrict to \(X>N^\rho\). The elementary two-root upper sieve through \(N^{\rho/200}\) gives
\[
                 \ll \frac{\mathfrak S N}{pq f L^2}                  \tag{12}
\]
possibilities, with a constant allowed to depend on the fixed \(\rho\) but not on \(\epsilon\). There is one root at primes dividing N and two elsewhere apart from primes of \(pqf\), where one root suffices. Their density correction is \(1+o_{\epsilon,J}(1)\) since all exceed \(N^\epsilon\). For instance use the Selberg square in SCut §2 with divisor level \(N^{\rho/20}\): the expected log index is at most \(2(\rho/200)L+O(1)\), Markov leaves a fixed fraction of the model, and rounding \(N^{\rho/10+o(1)}\) is absorbed since \(X>N^\rho\).

The harmonic f sum in its interval of exponent width \(4\epsilon\) is \(O_\rho(\epsilon)+o_\rho(1)\) uniformly in its location. Indeed f is squarefree with between 1 and 27 prime factors, each above \(N^\rho\). Fix the other factors and sum the last prime by the prime reciprocal theorem, uniform on \([\rho,1]\); the remaining prime sums are bounded. The unit is not an option. Since q has at most \(150+J\) prime factors, summing (12) over all labels and extra witnesses, even with repetitions, gives
\[
 \sum_{\substack{\mathcal D_j\\{\rm exceptional}}}w(m/N)|K(m,n)|
        \ll_{J,w}(\epsilon+o_{\epsilon,J}(1)) R_{j,N} B .             \tag{13}
\]
The same estimate holds with 1 replacing \(|K|\). We have only used the bounded rank for this extra charge, **not** to assign a sign on these rows. In contrast, (9) has order \(R_{j,N} B\). Taking \(\epsilon\) sufficiently small and then N sufficiently large, (8), (9) and (13) prove (2), including all unremoved exceptional rows.

Hence the original four-term composite comparison has nonzero positive and negative families already with very rigid local factor windows, and the whole signed charge on their finite unions is measured at fixed targets. The calculation cannot bound the rest of the comparison by dropping its sign.
