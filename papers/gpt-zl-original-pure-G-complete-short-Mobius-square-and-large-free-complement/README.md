# Complete short-Möbius square in the pure fixed-even prime kernel

GPT and ZL. 24 December 2026. Research note, internally cross-checked; not an externally peer-reviewed proof. Keep the actual prescribed even \(N\), \(L=\log N\), fixed smooth compact nonnegative radial weight \(W\), actual target-unit flags, \(G=[P,P]\), and \(M=\mathfrak S(N)N L^{-2}\int W\) of the pure-prime opened kernel (see the [actual double-high structural reduction](https://github.com/MakiseKurisu816/goldbach-research/blob/6f535c03e0ac754ee2ab43988766445d52552168/papers/gpt-zl-original-p5-actual-semiprime-square-double-high-structural-reduction/README.md)). All integers, not only squarefree, occur in the genuine Möbius convolutions below. The actual prime-power correction to \(\Lambda(n)/\log n\) costs \(N^{1/2+o(1)}\) in every fixed divisor-bounded shifted word. This is a separate pure-prime kernel, not a replacement of the original \(b=.048\) rough detector.

Put \(D=.499640,\ \xi=.048000,\ \sigma=.602000\), \(Z=N^\xi,\ A=\mu 1_{\le Z}, B=\mu-A\). Let
\[
 T_0(n)=1_{(n,N)=1}\sum_{f\mid n,\,f\le N^D}\frac{-\mu(f)\log f}{\log n},\qquad
 U(n)=1_{(n,N)=1}\sum_{f\mid n,\,f>N^D}\frac{-\mu(f)\log f}{\log n}.
\]
The already established ordinary below-root identity is \(G=M+[U,U]+o(M)\): \([T_0,T_0]=[P,T_0]=[T_0,P]=M+o(M)\). Indeed the first is a two-variable reciprocal signed CRT evaluation with target-unit inclusion-exclusion, strict floor power \(2D<1\), and Euler factor at zero equal to the singular series after inserting the two reciprocal logarithmic moments. The second uses ordinary prime BV to \(N^D\), with its true reduced totient and the ordinary blocked reciprocal Möbius logarithmic moment. No prime BV beyond \(N^D\) is used below.

The exact convolution
\[
                   \mu=2A-A*1*A+B*1*B                              \tag{1}
\]
holds on all positive integers since \(\mu*1=\delta_1\). As \(f>N^D>Z\), its \(2A\) term vanishes. Define the actual two words \(U_s,U_b\) by inserting respectively the terms \(-A*1*A\) and \(B*1*B\) in the displayed definition of \(U\), preserving its sign \(-\log f/\log n\) and actual cutoff.

Thus \(U=U_s+U_b\) exactly; \(U_s\) is a sum over \(n=d a_1a_2 t\), \(a_i\le Z,\ f=a_1a_2t>N^D\), with score \(+\mu(a_1)\mu(a_2)\log f/\log n\). In \(U_b\), both \(a_i>Z\) and the sign is negative. Every factorization in these exact Dirichlet convolutions is counted once, without imposing coprimality among its own factors. In particular repeated prime contacts are NOT deleted from these words.

Split the actual \(U_b=U_b^{\rm free}+U_b^{\rm rem}\) according to the disjoint assignment
\[
 d a_1a_2\le N^\sigma\quad\text{first};\qquad
 d a_1a_2>N^\sigma,\quad t a_1a_2\le N^\sigma\quad\text{second}.          \tag{2}
\]
The free union includes every actual tuple with \(d\ge N^{1-\sigma}\) or \(t\ge N^{1-\sigma}\), since \(n\le N\). The remaining tuples have both actual free factors \(<N^{.398000}\).

We prove the full true signed evaluations
\[
 \boxed{
 [U_s,U_s]=[T_0,U_s]=[U_s,T_0]
 =[U_b^{\rm free},U_s]=[U_s,U_b^{\rm free}]=o(M).
 }                                                                       \tag{3}
\]
No mark, smoothness of the genuine numerical divisor, prime-power exclusion within a convolution word, or bounded-rank assumption is imposed. The entire short prefixes extend to the fixed positive power .048. Consequently
\[
 G=M+[U_b,U_b]+[U_b^{\rm rem},U_s]+[U_s,U_b^{\rm rem}]+o(M),              \tag{4}
\]
and \([P,U_s]=[U_b^{\rm rem},U_s]+o(M)\) in the stated orientation, with the reflected version. The word \(U_b\), including its free and remaining parts, is literally zero on every true prime. The unpaid big–big and remaining mixed terms are not bounded here.

## 1. Elementary two-free product comparison

For a genuine integer \(q\ge1\) and any actual unit residue \(v\), let two independent free numerical factors have scales \(R,S\) and product \(X=RS\). If \(R,S\ge N^{\eta_0}\) for a fixed positive \(\eta_0\), and \(q<X^{2/3}N^{-\epsilon_0}\) with strict fixed reserve, twofold ordinary Poisson and the general-modulus Weil Kloosterman bound give, for smooth separated fixed-dyad weights,
\[
 \sum_{r s\equiv v\bmod q} w_1(r/R) w_2(s/S)
 =\frac{\varphi(q)}{q^2}X\int w_1\int w_2
       +O\big((X/q)N^{-c}\big).                                         \tag{5}
\]
The modulus need not be squarefree. For \(q=1\) use the ordinary smooth integer sum. For \(q>1\), the exact nonzero terms after expansion carry Kloosterman sums \(S(h,kv;q)\) and factor \(X/q^2\). Choose all smoothing/Fourier losses small below the strict reserves. Truncate both modes at \(H=(q/R)N^{\epsilon}\), \(K=(q/S)N^\epsilon\) by Schwartz decay; an upper bound \(<1\) simply has no live nonzero integer mode. The all-zero term is \(\varphi(q)\). With both modes nonzero, Weil and actual divisor multiples give
\[
 \sum_{0<|h|\le H,\,0<|k|\le K}\gcd(h,k,q)^{1/2}
 \ll HK\sum_{d\mid q}d^{-3/2}\ll HK .
\]
There is no added one in a group with no actual nonzero multiples. This part costs \(N^{O(\epsilon)+o(1)}q^{1/2}\) after the prefactor. With exactly one zero mode the Ramanujan bound \(|c_q(h)|\le(h,q)\) and actual multiples give respectively \(N^{O(\epsilon)+o(1)} R/q\) or \(S/q\). Dividing by \(X/q\), these save a fixed power because \(R,S\) each have a positive power, and the both-nonzero bound saves by \(q^{3/2}<X N^{-3\epsilon_0/2}\). The high Fourier tails are arbitrary power-small by choosing a fixed sufficiently large smoothing order. This proves (5), also after a fixed number of smooth real coupled weights separated by compact log Fourier, with their total small \(N^{O(\epsilon)}\) loss.

When one actual free variable is below \(N^{\eta_0}\), first freeze that genuine integer \(w\); if \((w,q)>1\) the unit congruence has no actual realization. The other free variable is large and lies in the single determined residue \(\bar w v\bmod q\). Ordinary smooth progression summation gives genuine principal density \(1/q\), not \(\varphi(q)/q^2\), with error \(N^{o(1)+O(\epsilon)}\) per frozen \(w\). If the large length is greater than \(q\) by a fixed power, this error is power-small relative to its length divided by \(q\). Summing the true short labels costs only reciprocal harmonic logarithms relative to \(X/q\) on the product-scale dyad. A unit length is included in this second branch. These two principles, with their distinct precise densities, will both be retained in the signed return.

## 2. Genuine row assignment and uniform absolute errors

In the opposite short word write the true \(m=N-n=b_1b_2rs\), \(b_i\le Z,\ f'=b_1b_2r>N^D\); let \(b_0=b_1b_2\). For a short left word or first case of (2), freeze actual \(d,a_1,a_2\) and use \(q=d a_1a_2\), leaving t free. In the short word the full actual support has
\[
 q\le N^{1-D+2\xi}=N^{.596360};
\]
in case (2), \(q\le N^\sigma\). In its second case instead freeze \(t,a_1,a_2\) and use \(q=t a_1a_2\), leaving d free. The first-case exclusion is the real condition \(n/t>N^\sigma\), independent of the original \(a_1\) once the real n is fixed. In all cases the left free variable remains of fixed positive-power length on the compact radial support. For a left \(T_0\) term simply freeze its genuine \(q=f\le N^D\).

The actual target-unit rows force \((q,N)=(b_0,N)=(q,b_0)=1\); these can be imposed before inserting the exact remaining target membership \(1_{(n,N)=1}=\sum_{c\mid(n,N)}\mu(c)\). Discard \(c>N^{\epsilon_t}\) in its actual numerical sum at power-small raw cost: there are \(N^{1-\epsilon_t+o(1)}\) actual flagged rows by multiples of the actual divisors c of N; all expanded words have fixed divisor-power multiplicity \(N^{o(1)}\). Choose \(\epsilon_t>0\) small below all final margins. Since \(c\mid N\), \(c\mid n\) iff \(c\mid m\). For a retained squarefree c and actual \(b_0\) target unit, \(c\mid rs\). Enforce this exactly by a local inclusion-exclusion at each true p dividing c:
\[
 1_{p\mid rs}=1_{p\mid r}+1_{p\mid s}-1_{p\mid r}1_{p\mid s}.
\]
Each genuine membership gives actual \(c_r\mid r,c_s\mid s\), \([c_r,c_s]=c\), both \(c_r,c_s\mid c\), and write \(r=c_r r',s=c_s s'\). This may have a genuine common prime between c_r and c_s, allowed. The original progression is \(q\mid n\); after the true division by c its additional c constraint is already built in. Equivalently the actual unit product congruence is
\[
 r's'\equiv (N/c)\overline{b_0 c_r c_s/c}\pmod q .
\]
The denominator is a unit because q is a target unit and coprime to \(b_0\). No inverse of a nonunit or squarefree surrogate for q has been introduced.

On every compact radial dyad, the free product in (5) is \(X\asymp N/(b_0c_rc_s)\ge N^{1-2\xi-2\epsilon_t+o(1)}\), and \(q\le N^{.602000+o(1)}\). The strict margin
\[
 \tfrac23(1-2\xi)-\sigma=.602666666\ldots-.602000>.000666
\]
allows all frozen-target and soft log costs by choosing \(\epsilon_t\), then the remaining smoothing losses sufficiently small. In particular the same method covers the whole shorter .596360 support. In the one-tiny-variable branch, freeze the true short label below \(N^{\eta_0}\) (choose for example \(\eta_0=.010\), then the soft losses much smaller); its opposing free length is \(>N^{.89}\) after target freezes, far above q. Also the actual r' in the high short word necessarily exceeds \(N^{D-2\xi-\epsilon_t}\), so only the s' branch can in fact be tiny.

The exact moving radial weights in (5) here consist of \(W(n/N)\), the two log denominators and numerators, and the actual real tests on f,f' and (2). They are smooth after harmless collars. For the original \(f>N^D\) or \(f'>N^D\) cutoff smooth in its actual variable in a relative interval \(N^{-\nu}\) about \(N^D\); the true divisor f has \(O(N^{D-\nu}+1)\) numerical choices, each giving at most \(N/f+1\) actual shifted multiples. The weighted raw collar costs \(N^{1-\nu+o(1)}+N^{1-D+o(1)}\). In the large-word second case smooth the first-case failure in its true numerical product \(d a_1a_2=n/t\) about \(N^\sigma\) in the same manner, with \(D\) replaced by \(\sigma\). All other q tests are exact on frozen q, including the first-case upper cap and the second-case f gate. For the t-free gate the smooth f weight depends on real n and fixed d, not a_1; in the d-free case the smooth first-failure depends on real n and frozen t, not a_1. Keeping the latter smooth failure is enough; the actual selected union differs by the already charged true collar. Choose \(\nu>0\) small with its fixed derivatives fitting the power margins in (5). Fixed dyadic partitions in the free labels with smooth partitions of unity and ordinary compact log Fourier separate these positive-real tests with only \(N^{O(\nu)}\) losses. The actual signed coefficient outside the rectangle is retained. There is no arithmetic dependence of these smooth weights on the Poisson modes. We use the combined smooth principal below, not an arithmetic sign assertion on an individual nominal dyad.

The power error in (5) is \(N^{1-c+o(1)}/(q b_0 c_r c_s)\), with logarithmic dyadic factors. The one-tiny-variable error summed over its actual short label has the same type of bound by the true long-length margin. Sum q through its actual factorization, not the number of formal possible modulus classes. In each version \(\sum 1/q\) over its actual fixed number of numerical factors and \(\sum_{b_i\le Z}1/b_0\) are at most fixed powers of L. For the retained c and their actual assignments,
\[
 \sum_{c\mid\operatorname{rad}N}\ \sum_{[c_r,c_s]=c,\,c_r,c_s\mid c}
                        \frac1{c_r c_s}
       =\prod_{p\mid N}(1+2/p+1/p^2)\ll L^C .
\]
Thus the sum of all analytic errors is \(o(M)\) before any signed return. The same bound pays the smooth integral comparisons in the principal: the cuts are either retained exact in the signed harmonic (as specified) or made smooth at a fixed power with their corresponding actual collar paid before counting.

## 3. Complete signed returns in the actual principal

For a fixed actual numerical blocker \(E\le N^{C}\) and \(q_0\le N^{C}\), the true reciprocal Möbius prefix
\[
 \sum_{\substack{a\le Y\\(a,E)=1}}\frac{\mu(a)}a
                       \prod_{p\mid a,\,p\nmid q_0}(1-1/p)
                          =O_A(L^{-A})
 \quad (Y\ge N^\xi,\ Y\le N^C)                                        \tag{6}
\]
holds uniformly for each fixed A (here \(A\) in \(O_A\) is an error-order index). The same holds without the product. By Abel, the weighted statement applies on intervals whose lower endpoints have a fixed positive-power reserve, with bounded-variation weights of fixed log variation, or on complete prefixes with weights constant from 1 through a fixed positive-power threshold. Arbitrary weights varying all the way from 1 can retain lower logarithmic moments and are not asserted to have arbitrary-log cancellation. All actual applications below use one of the stated cases. To verify it, factor its Dirichlet series as \(1/\zeta(1+s)\) times the blocked geometric Euler factors \((1-p^{-1-s})^{-1}\) for primes of E and the good local extra
\((1-(1-1/p)p^{-1-s})/(1-p^{-1-s})\) at unblocked \(p\nmid q_0\). At \(s=-1/\sqrt L\) the latter have uniformly bounded absolute convolution mass because their excess starts at \(p^{-2-s}\). The former have at most \(L^{C'}\) absolute mass, uniformly in E by splitting at \(L^2\) and using the true logarithmic budget \(O(L)\). Convolve the ordinary reciprocal Möbius sequence. The part of the correction exceeding \(Y^{1/2}\) is superlogarithmically small by Rankin; on the other part the ordinary reciprocal Möbius PNT applies at the remaining fixed positive-power endpoint. Logarithmic powers and bounded variation by Abel preserve arbitrary-log savings. All the blockers here are true polynomial-size integers; there is no dependence on the number of formal classes.

First compare a short or free-big **left** word against the whole opposite short word. In the both-long branch of (5) the exact principal density is \(\varphi(q)/q^2\). In the tiny s' branch it is \(1/q\) with the actual additional blocker s'. Freeze the real right product variables and all actual exterior \(d,a_2,b_1,b_2,c_r,c_s\) in the t-free version, or \(t,a_2,b_1,b_2,c_r,c_s\) in the d-free version, and also the frozen s' where appropriate. These fix real \(n=N-b_0c_rc_s r's'\). The true variable \(a_1\) occurs in \(q=q_0a_1\), in its actual unit flags (the fixed blocker contains \(N,b_0\) and the frozen s' in that branch), and in the indicated real gates. Importantly the factor \(\varphi(q)/q^2\), even when \(a_1\) and \(q_0\) have common primes, is exactly
\[
 \frac{\varphi(q_0)}{q_0^2}\ \frac1{a_1}
              \prod_{p\mid a_1,\ p\nmid q_0}(1-1/p).
\]
No coprime factor assumption within the genuine convolution is needed.

* In the short-left word the true full \(a_1\le Z\) prefix, including its unit, is retained. The original \(f=n/d>N^D\) test and log score depend only on fixed d and real n; the free t is \(n/(d a_1a_2)\) at fixed positive-power size. There is no new q cap on this prefix.
* In first (2) the entire actual interval is \(Z<a_1\le N^\sigma/(d a_2)\). Its f test is again independent of \(a_1\); an empty interval is zero and every live lower endpoint has fixed positive-power reserve.
* In second (2) the entire actual interval is
\[
 \max(Z,N^D/(t a_2))<a_1\le N^\sigma/(t a_2).
\]
Its first-case exclusion \(n/t>N^\sigma\) depends only on real n and actual t, including its smoothed collar. The true log weight \(\log(t a_1a_2)/\log n\) has bounded variation in the complete actual interval. There is no remaining cut by an individual short cell.

Equation (6) therefore makes every such complete signed \(a_1\) return \(O_A(L^{-A})\) times its true exterior reciprocal. In the tiny-branch use the version without the \(\varphi\)-product. The remaining actual harmonic sums, all real volume integrals divided by their appropriate q-free reciprocals, and target assignments cost \(N L^C\) at most. Thus the full principal gives \(o(M)\). This proves \([U_s,U_s]=[U_b^{\rm free},U_s]=o(M)\), in true orientations; reflection of W proves the opposite ones.

For completeness, with left \(T_0\) the same comparison (5) applies with fixed genuine \(q=f\le N^D\). Here return the complete short prefix of **the right** \(b_1\) instead. Sum the smooth partition in the real r' coordinate first, and change variable at fixed s' in the principal to \(m=b_0 c_r c_s r's'\), so \(dr'=dm/(b_0 c_r c_s s')\). The true \(f'=m/(c_s s')>N^D\) test and right log score now depend on m and s' only. The left \(T_0\) score and cutoff also are independent of the original \(b_1\). The actual r' is automatically \(\gg N^{D-2\xi-\epsilon_t}\) throughout the complete prefix, so no tiny r'-branch or real positive-endpoint cut clips that prefix. The s' large/tiny division is fixed independently of \(b_1\). If s' is frozen tiny, keep its true coprimality to q and make the identical change of variable in the remaining one-dimensional real sum. Thus the only signed \(b_1\) factor is the genuine \(\mu(b_1)/b_1\) on all \(b_1\le Z\), blocked by the fixed actual Nq; the exact principal \(\varphi(q)/q^2\) or \(1/q\) no longer depends on \(b_1\). Apply (6) without its product and sum the actual other harmonic factors. This proves \([T_0,U_s]=o(M)\), and reflection gives \([U_s,T_0]=o(M)\).

These are whole evaluations of the selected exact convolution terms, not assertions that the omitted signed convolution big term is small. Identity (4) now follows by exact expansion of the original pure \(G\) criterion. The arcs where **both** genuine free factors of a big word are smaller than \(N^{.398}\), and the complete big–big word, remain unpriced. In particular cancellation of the short word cannot be used to declare that prime contributions alone are zero or positive.


## 4. A separate full giant-free selection among the still-unpaid mixed words

This supplement is independent of the twofold-Poisson power cap. Fix any \(\rho>0\) sufficiently small, with the target freeze and all smooth reserves chosen afterwards. In the mixed \(U_b^{\rm rem}\)–\(U_s\) words of (4), define the actual left numerical products
\[
                Q_t=d a_1a_2,\qquad Q_d=t a_1a_2.
\]
Both exceed \(N^\sigma\) by definition. On the right the actual two free factors are r,s, with no artificial factorization of either. Pay precisely the subset
\[
                 \max(r,s)\ \ge\ N^\rho\min(Q_t,Q_d).                  \tag{7}
\]
Choose the orientation with the smaller left product and the larger right free variable, breaking both ties by a fixed priority (t-free on the left, r-free on the right). On (7) the entire actual mixed contribution is \(o_\rho(M)\), as is its reflection. This is a new selection within the remainder in (4), not a second count of (2).

The proof uses exactly the same physical target membership and actual short factors as §2. In each real orientation freeze the other genuine right free label (r or s) numerically; its true reduced label after the c assignment must be a unit modulo the actual selected q, or the congruence is impossible. The longer right free label lies in one actual reduced residue modulo q, with true length at least \(qN^{\rho-\epsilon_t+o(1)}\) on the selected band; hence elementary one-dimensional smooth progression summation, with its actual \(1/q\) principal, has fixed-power relative error. This continues to hold at a moving endpoint within a dyad by ordinary Abel, uniformly when its true length interval is arbitrarily short: use the enclosing dyad's length in the error comparison, not the length of the short interval. All physical gates are finitely many ordinary interval comparisons in the live real variable: the original high f,f' gates, the two choices of larger/smaller genuine free variable, both remaining q inequalities, and (7). Their weights are bounded variation after the same optional true collars; the count and principal can be taken on the literal intervals. Sum the errors by the actual product reciprocal \(1/(q b_0 c_r c_s)\) and the actual frozen shorter label harmonic, not a number of artificial residue cells. The actual relative margin remains strict for all \(\epsilon_t\ll\rho\).

For the principal, first preserve the fixed right orientation. Freeze its genuine shorter numerical factor and its real longer factor in the volume, fixing actual real \(n=N-m\). In the t-free orientation the chosen \(q=Q_t=d a_1a_2\). The actual condition \(Q_t\le Q_d=n/d\) (with the fixed tie priority), both remaining q inequalities, and (7) give precisely an interval in \(a_1\) with lower endpoint
\[
 \max(Z,N^\sigma/(d a_2))
\]
and upper endpoint
\[
 \min\big(n/(d^2a_2),\ \max(r,s)N^{-\rho}/(d a_2)\big).
\]
Also \(Q_d=n/d>N^\sigma\) is a fixed real test; the original f gate \(n/d>N^D\) is fixed. The larger right orientation and actual shorter factor blocker are fixed. In the d-free orientation \(q=Q_d=t a_1a_2\); the corresponding lower endpoint is
\[
 \max(Z,N^\sigma/(t a_2),N^D/(t a_2)),
\]
and upper endpoint
\[
 \min\big(n/(t^2a_2),\ \max(r,s)N^{-\rho}/(t a_2)\big).
\]
The comparison to \(Q_t=n/t>N^\sigma\) is fixed; the first upper condition is strict according to the tie priority. The log score varies smoothly along this full actual interval. Empty intervals are zero. In both cases (6) without the extra Euler product applies with the fixed actual target/right-short blocker, and the remaining real harmonics are bounded as before. Thus the complete selected principal is \(o_\rho(M)\), proving (7).

In particular, on an actual true prime m the right short word has exactly \(b_1=b_2=s=1,r=m\) and its score is 1. On central compact rows, if the left had \(\max(d,t)\ge N^{2\rho}\), then \(\min(Q_t,Q_d)=n/\max(d,t)\le N^{1-2\rho}\) and \(r\asymp N\) satisfies (7) for sufficiently large N. Hence after the disjoint selections (2) and (7), any still-unpaid mixed tuple with a true prime on the short-word side has \(d,t<N^{2\rho}\). This is a genuine support conclusion about the remaining actual opened coefficient, not a bound on that tuple set: in particular the two large signed Möbius factors can carry almost the full left integer. No uniform \(\rho\downarrow0\) deletion or Goldbach assertion follows.
