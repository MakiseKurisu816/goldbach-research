# Removing an actual composite charge from the prime-column square

This deduction is conditional on the dispersion proofs in [P58](single-giant-level-058.md) and [FD](fricke-single-giant-level-0599.md), with the explicit parameter checks here. It does **not** follow just by assuming their final scalar numerical bounds. This note is separate from those inputs. It concerns only the single-large-prime branch of [SG](primitive-single-giant.md), not the remaining sectors or a Goldbach lower bound.

## 1. A strict comparison on the same bin

We use P58 §1 verbatim for the even target N, \(L=\log N,\ \nu=\log_N,\ E=e^\gamma,\ H=\mathfrak S(N)N/(2L^2)\), the true strict half \(\mathcal I\) of \([N/L^8,N-N/L^8]\), \(Z=N^\rho,\ \rho=\eta^{.9988},\ D=\sqrt N/(L^A N^\delta),\ \delta=\eta^{.999},\ A\ge10^6\), \(R=\log^2(1/\eta),\ K_0=2\lceil R\rceil,\ t_b=\log_Z(D/b)\). Fix a positive-length bin \(I\subset[0,R)\). Use the actual primes \(b\nmid N\) with \(t_b\in I\), so \(b>N^{.49}\), and define
\[
    M_I=\frac1{E\rho}\sum_b\frac1{\varphi(b)},\qquad
    {\cal P}_I=\sum_b \sum_{\substack{v\ge1:\ r=N-bv\in\mathcal I\\
                   P^-v>Z}}\mu^2(bv)1_{r\ {\rm prime}} .
\]
Here b is fixed before counting a row and the true equality \(N-r=bv\) is retained. Normalize all counts below by \(H M_I\), which is of order H at fixed \(\eta,I\). In this note an upper or lower limiting estimate on a bin means the N limit at fixed sufficiently small \(\eta\) (and fixed bin), with any residual errors in \(\eta\) specified. The limit \(\eta\downarrow0\) always comes last; the eventual N can depend on the bin. We prove
\[
       \boxed{\displaystyle
       \limsup_{N\to\infty}\frac{{\cal P}_I}{H M_I}
                        \le \frac{10}3-7\cdot10^{-6}}                \tag{1}
\]
for all sufficiently small \(\eta\). The number \(10/3\) is the limiting cap of the uncorrected Selberg square at level \(N^{.6-o(1)}\) in this method, not a general obstruction.

Here is the subtraction. Write
\[
   \beta=10^{-8},\qquad \lambda=(.6-\beta)/2,\qquad z_0=N^\lambda .
\]
Use precisely the Selberg coefficients \(\lambda_d\) of P58 §§5–6 at this \(z_0\), including omission of **all** primes of N. Distinguish the exponent \(\lambda\) from the coefficients \(\lambda_d\), and set
\[
        S(r)=\sum_{d\mid r}\lambda_d,\qquad
        {\cal Q}_I=\sum_b\sum_{v:\ r=N-bv\in\mathcal I}
                                    B^+(v) S(r)^2,
\]
where \(B^+\) is the product of even Bonferroni polynomials through Z used there. In particular \(B^+\ge 0\), and \(B^+=1\) on the true Z-rough v. We will exhibit genuinely composite rows \({\cal E}_I\) with \(P^-v>Z,\ r\in\mathcal I\), for which
\[
         \liminf_{N\to\infty}\frac{\#{\cal E}_I}{H M_I}\ge .021,
                    \qquad |S(r)|\ge .019 .                          \tag{2}
\]
The square is exactly 1 for the prime rows of \({\cal P}_I\). Thus, counting pairs \((b,v)\) throughout, with no extra multiplicity on a witness,
\[
                      {\cal P}_I+.019^2\#{\cal E}_I\le{\cal Q}_I.    \tag{3}
\]
In particular the saving does not use separately estimated pieces on different integer lines. We do not need \(\mu^2(bv)=1\) on the composites in order to subtract them from this upper square.

## 2. The two uses of forward dispersion

For the estimate of \({\cal Q}_I\) use FD with the following **change in its proof**, not a literal invocation of a statement at .599. Set \(\epsilon=10^{-13}\); take \(\eta\) so small that \((2K_0+6)\rho<\epsilon,\ \delta+\rho R<\epsilon\). Replace the modulus exponent .599 by \(.6-\beta\). We spell out every narrowing margin. In FD §§1–3, now \(\theta\le .1-\beta,\ k\ge .10-2\epsilon,\ |\zeta|\le5\epsilon\). Hence \(H_1/K,\ J/z,\ D'/z\) have exponent at most \(-\beta+8\epsilon+o(1)\), saving at least \(.99\beta\) eventually. The Ramanujan ratio has exponent at most \(-.4-\beta+12\epsilon+o(1)\). In FD (2) the two product and ratio estimates are unchanged, and the off-diagonal exponent at the end of FD §3 is
\[
      \le -.125+.05+.1(7/64)+64\epsilon+o(1)<-.06 .
\]
In particular the shortened dyad argument still has its full margin. After the square root and dyadic factors the long d terms save at least \(.4\beta\); for the two smooth axes \( .10+1.5(.6-\beta)=1-1.5\beta\). The prime-power omission was bounded by \(N^{.76}\). Thus in this use the right side of P58 (2) may be taken \(O(N^{1-3\cdot10^{-9}})\). This still pays the sum over \(c\le N^\epsilon\) with any fixed log powers. No assertion at .6 itself is required.

All subsequent calculations of P58 §§5–6 apply with the stated \(z_0\). Its smooth outer majorants apply to \({\cal Q}_I\) directly by nonnegativity. We obtain
\[
          \limsup_{N\to\infty}\frac{{\cal Q}_I}{H M_I}
                    \le\frac2{.6-\beta}+O(\exp(-K_0\log K_0/2)).     \tag{4}
\]

For a lower count in §3 the original P58 (2) at the **.58** level would not suffice. We use the .599 bound of FD, with smooth **inner** covers for the b interval and the interval on \(bv/N\); these take values in \([0,1]\), vanish outside the intervals, and change only strips of relative width \(O(L^{-20})\) on b and absolute width \(O(L^{-20})\) on \(bv/N\). Their reciprocal b sum and real integral are asymptotic to the required ones. Each expanded q will have exponent at most .5946, with all prime factors below b and \((q,N)=1\). As in P58 (10), after the summed discrepancy bound the principal law is that of uniform v residues, independent prime by prime, with \(p\mid r\) equivalent to \(v\equiv N\bar b\bmod p\). Indeed for \(c\mid v,\ q\mid N-bv\) the principal coefficient is \(1_{(c,q)=1}/(cq)\) times \(N\int W/b\), the unit summation in w costing only \(O(\tau(q)L^{O(1)}/\varphi(q))\) at each b,c,q. Such errors sum to \(o(H)\) as in P58. This use includes signed sieve polynomials, not just upper squares.

## 3. Forcing a composite family at one end

Let \({\cal R}_I\) be the set of pairs \((b,v)\) on the same bin and half with \(P^-v>Z\), r squarefree, \((r,N)=1\), and
\[
       r=p h,\qquad p\ \text{prime},\quad
            .11<\nu p\le .115,\qquad P^-h>N^{.22}.
\]
These are composite since \(r\ge N/L^8\); the p is unique because the remaining factors are larger. We claim
\[
            \liminf_{N\to\infty}\frac{\#{\cal R}_I}{H M_I}>.030
                              \quad(\eta\text{ sufficiently small}). \tag{5}
\]
We detail the interaction of the two roughness conditions.

Take \(p\nmid N\). On \(p\mid r\) apply the ordinary dimension-one linear sieve to r through \(N^{.22}\), omitting p and every prime of N, with lower and upper polynomials \(S^-,S^+\), level \(N^{.22\cdot2.18}\). Write \(I_h\) for the true no-hit test on precisely these primes. The weights are bounded and \(S^-\le I_h\le S^+\). For v use \(U_v=B^+(v)\) as before, and the lower polynomial
\[
     L_v=U_v-\sum_i {t_i\choose K_0+2i+1}\prod_{j\ne i} B_j^+(v),
\]
where \(t_i\) is the number of distinct hits in the ith band
\((Z^{2^{-i-1}},Z^{2^{-i}}]\), and \(B_j^+\) are the individual upper brackets. The product difference bound implies \(L_v\le I_v=1_{P^-v>Z}\le U_v\). In particular
\[
          I_v I_h\ge U_v S^--(U_v-L_v)S^+ .                         \tag{6}
\]
The pointwise inequality follows by subtracting at least \((U_v-I_v)I_h\) from a term at most \(U_v I_h\). The coefficients on \(c\mid v\) are bounded, since a violating band at the exact extra order is specified by the divisor, and \(c\le N^{(2K_0+5)\rho}\). The q from \(p\mid r\) and the h sieve is at most \(N^{.115+.22\cdot2.18}=N^{.5946}\); after summing p the coefficients are bounded by a fixed divisor power. Thus §2 pays all progressions for the right side of (6). For the true left side, the extra restrictions \(p^2\nmid r,\ \mu^2(r)=1,\ (r,N)=1\) cost \(o(H)\): repetitions must be above \(N^{.11}\), and a prime of N common to r must exceed Z since \(P^-v>Z,\ b\nmid N\). The counts \(O(N^{.89})\) and \(O(NL/Z)\) are sufficient, since there are at most two b per row and boundedly many p. These omissions are made on the true indicators, not multiplied by the sieve coefficients.

In the principal law \(p\mid r\) has probability \(1/p\), independent of the remaining tests since p is omitted. Condition on the exact set of v hits through Z. When there are none the h sieve rates are
\[
      g(\ell)=1/(\ell-1)\quad(\ell\le Z),\qquad
      g(\ell)=1/\ell\quad(\ell>Z),
\]
on the nonomitted primes. A v hit at a nonomitted prime through Z changes just that prime's rate to zero. These are uniform dimension-one upper rates, since 2 is omitted. Use the bounded Rosser linear sieve weights as in SG §4, with \(s=2.18\) and lower factor \(f(2.18)=2E\log(1.18)/2.18\); the weights may be taken as the usual universal order-and-size divisor sets on the permitted primes. On the no-hit v pattern the lower expectation is at least \((f(2.18)-o_\eta(1))V_h\), where \(V_h\) is the product of the indicated h survival factors in this pattern. On every other pattern the upper expectation is \(O(V_h)\) times at most an absolute constant per occupied v band: indeed the rates only decreased, so the survival product is enlarged by at most \(\prod_{\ell\ {\rm hit},\,\ell\nmid N}(1-g(\ell))^{-1}\). The absolute lower expectation has the same bound since \(S^-\) can be taken as the standard lower linear sieve polynomial, whose main-product lower estimate remains uniform for these reduced rates, and \(S^-\le S^+\). Equivalently use that uniform lower estimate directly, which is positive for all sufficiently large N.

As in P58 §6 the independent local v inputs give a total loss from the occupied patterns in (6) bounded by \(O(\exp(-K_0\log K_0/2))V_h\prod_{\ell\le Z}(1-1/\ell)\). Indeed an occupied band contributes at most its binomial expectation \(C^{K_0+2i+1}/(K_0+2i+1)!\) in place of a no-hit probability bounded below uniformly. The sum with one specified extra binomial in \(U_v-L_v\) costs the same order by first summing the specified index. By Mertens the product of the two no-hit survival factors is
\[
       \left(\prod_{\ell\le Z}(1-1/\ell)\right)V_h
          =(1+o_\eta(1))\,\frac{\mathfrak S(N)}{E^2\rho\cdot .22 L^2},
\]
uniformly in p; its omission changes the product by \(1+o_\eta(1)\). Summing \(1/p\) with the given restrictions gives \(\log(23/22)+o(1)\). After normalization, the lower limiting coefficient before the rapidly small bracket error is
\[
     \frac{2\log(1.18)}{2.18\cdot.22}\log(23/22)>.03068.
\]
This proves (5).

## 4. The only small-square sector

Fix a pair in \({\cal R}_I\). No two prime factors of r have product \(\le z_0\), since \(.11+.22>.30\), and r is squarefree. Let \(u_1,\ldots,u_j\) be the primes of h with \(.22<\nu u_i\le\lambda\), in increasing order. All prime factors of r are coprime to N. Uniformly on this set the exact Selberg coefficient formula gives
\[
      \lambda_a=-(1-\nu a/\lambda)+o_\eta(1)
           \quad\text{for primes }N^{.11}<a\le z_0,\ a\nmid N .
\]
To see uniformity through the upper cutoff, the convolution calculation in P58 §6 gives
\(\sum_{j'\le y} h_0(j')=(\log y)\sum c_0(d)+O((\log L)^{O(1)})\)
for all \(1\le y\le z_0\), where \(h_0\) is the square's arithmetic weight and \(c_0\) its convolution factor. This follows directly from its absolute mass and first log moment, also when truncating the coefficient of \(\log y\) at d equal to y. Excluding multiples of a costs at most \(h_0(a)J_0=O(J_0/a)\), and \((1-g(a))^{-1}=1+O(1/a)\). Dividing by \(J_0\asymp L/\mathfrak S(N)\) proves the assertion. Consequently
\[
                  S(r)=\frac{\nu p+\sum_{i=1}^j\nu u_i-j\lambda}
                                    {\lambda}+o_\eta(1).             \tag{7}
\]
The possible values of j are 0 through 4. For \(j=0,1\) the numerator is at least .11 or .03 respectively. For \(j=4\) it is at most \(1-4\lambda<-.19\). For \(j=3\), either no prime of h is left over and the numerator is at least \(1-o(1)-3\lambda\), or a prime above \(z_0\) remains and the numerator is at most \(1-4\lambda\). Only \(j=2\) can be close to zero. In that case exactly one prime w remains: none is impossible since \(.115+2\lambda<1-o(1)\), and two would contribute a total exponent greater than \(.11+.44+2\lambda>1\).

Let \({\cal W}_I\) denote the actual \(j=2\) pairs with
\[
          .594\le\nu(pu_1u_2)\le .606.                              \tag{8}
\]
Outside this wall the numerator in (7) has absolute value at least \(.006-\beta\) in the only remaining case, so \(|S(r)|\ge .019\) for all sufficiently large N. No conclusion is inferred by counting a large number of separately positive terms: (7) tests the **whole square root on the same r**.

## 5. Reversing the progression on the wall

We prove
\[
                \limsup_{N\to\infty}
                     \frac{\#{\cal W}_I}{H M_I}<.008                \tag{9}
\]
at sufficiently small \(\eta\). In this estimate the modulus is \(bc\) on the **other** side of the equation, and no distribution claim for arbitrary moduli beyond .6 is required.

Here \(r=p u_1 u_2 w\), with actual p as above,
\[
   .22<\nu u_1\le .248,\quad
      \nu u_1\le\nu u_2\le\lambda,\qquad
      .394-o(1)\le \nu w\le .406 .
\]
The first upper bound uses \((.606-.11)/2=.248\). Keep \(p,u_1,u_2\) prime, imposing separately that none divide N. Discard the primality test on w by a nonnegative Selberg square supported on squarefree \(d\le z_1=N^{.045}\), with first coefficient 1, specified below. It majorizes the true w condition since \(w>z_1\). At the same time impose \(b\mid N-r\) exactly, and upper-bound the v gate using \(B^+\) on primes through Z **not dividing N**, now applied to \(N-r\); recall \(b>Z\). The resulting majorant dominates every required row, without requiring that the artificially extended w or r be prime.

Take a smooth outer cover of \(\mathcal I\) in \(r/N\) as in P58. To avoid any assumption of independence of the prime selections, take a finite mesh of exponent boxes on the three coordinates \(\nu p,\nu u_1,\nu u_2\), retaining any box meeting the stated inequalities, including (8). Use disjoint boxes up to a chosen boundary convention. At fixed \(\eta\) take N large first, and **then** send the box mesh to zero. All spectral checks below tolerate a sufficiently fine mesh (less than \(10^{-5}\) in each coordinate). Any repeated variable introduced by enlarging the set is harmless for this upper bound. The roles of the four primes in each original row are unique.

After expansion, write \(q=bc\) and \(w=\ell t\), where
\[
       c\le N^{(2K_0+4)\rho},\quad (c,N)=1,\qquad
       \ell=[d_1,d_2]\le N^{.09}.
\]
The split of q is unique. The coefficients of c are bounded by one. The square contributes \(\ll L^4\tau(\ell)^2\) to the coefficient of \(\ell\). Use \(d=u_1,\ m=p u_2\ell\) as the two nonsmooth variables of P58 §§2–3, **merging the entire \(\ell\)** before applying the estimate, and use t as the smooth variable. Now \(d\) is odd, \((d,N)=1\), and the separate m weight is bounded by a fixed divisor power times log powers. The smooth weight on \(dmt/N\) can be separated on dyads as in P58 §4, keeping scaled derivatives and summable Fourier costs on t. Neither the expanded head nor the exponent boxes require the true w to be smooth; it is the new variable t that has only smooth restrictions. For q, fixed \(\eta\), b in the true bin and any such c, \(|\theta|=|\nu Q-.5|\le 4\epsilon\) eventually. The outer coefficient of q may be arbitrary and bounded.

For clarity here are the **changed ranges in the proof** of P58 §§2–3. Put \(k=\nu K,\ T\asymp t,\ y=\nu T\), with the usual mesh and dyadic rounding and \(KMT\) between \(N/L^{11}\) and \(8N\), up to harmless constants. We have
\[
   .219<k<.249,\qquad .303<y<.407,\qquad
       \zeta=\nu(KM)-.5=.5-y+o(1).
\]
Thus \(H_1/K\) and \(D'/z\) have exponents below \(-.021\), \(H_1^2/Q\) below \(-.105\), \(J/z\) below \(-.30\); in fact the last exponent is at most \(.407-.5-.219+O(\epsilon)+o(1)\). The product \(JD'/z\) is at most \(N^{2\theta+2\epsilon+o(1)}\) just as before. The new \(\zeta\) is **not** negligible, but P58's direct merged exponent is
\[
      1.5k-.5+(.25-k)_++\theta/2+\theta_++\zeta/2+31\epsilon+o(1)
                 =(k-y)/2+O(40\epsilon)+o(1)<-.026.
\]
The height estimates depend on \(KMT/N\), not on a separate restriction \(T\sim\sqrt N\). These calculations give a power saving after Cauchy; the log costs and finite boxes are harmless. No Fricke dualization is needed in this reversed estimate.

For a fixed \(a=p u_1u_2\), \(b\) is coprime to a by size, and every prime of c is smaller than \(p,u_1,u_2\). Summing \(1_{(a\ell t,q)=1}/\varphi(q)\) over t gives zero for \((\ell,q)>1\) and otherwise the main term
\[
             \frac{N\int W}{a\ell q}
                    +O(\tau(q)L^{O(1)}/\varphi(q)),                  \tag{10}
\]
with W the outer cover. The total error here is \(O(N^{.608+.09+o(1)})\): the three-prime product is at most \(N^{.608}\) including the boxes, with only divisor multiplicity, and q is summed with reciprocal totient. This is the reason to require both the precise angle and an actual progression estimate before using a main-product model.

## 6. The reversed square and the strict numerical gap

The main term (10) after expansion is exactly the factor \(N\int W/(ab)\) times a CRT expectation. Under a uniform w residue at each prime, the v test excludes the single class \(w=N\bar a\) at \(\ell'\le Z,\ \ell'\nmid N\); the w test looks for class 0. These are distinct. For primes of N the former test was omitted. There is no conflict with imposing \(b\mid N-aw\), since b is larger than all primes in the two sieve weights. The probability of the v-divisor c and w-divisor \(\ell\) is exactly \(1_{(c,\ell)=1}/(c\ell)\), as in (10).

Use for the w square the optimizer from P58 §6 with rates
\[
        g_1(p')=
        \begin{cases}
           1/(p'-1),& p'\le Z,\ p'\nmid N,\\
           1/p',&\text{otherwise}.
        \end{cases}
\]
In particular \(g_1(2)=1/2\): the w square need **not** omit divisors of N. This is the law of w hits conditional on no v hits. Put \(h_1(p')=g_1(p')/(1-g_1(p'))\) extended to squarefree numbers only, and \(J_1=\sum_{j\le z_1}h_1(j)\). The same convolution as in P58 gives
\[
          J_1=(1+o_\eta(1))(\log z_1)
                \prod_{\substack{p'\le Z\\p'\nmid N}}
                     (1-1/(p'-1)^2)^{-1}.
\]
In this case all the absolute local corrections have \(O(1/p'^2)\) tails, including at the primes of N. The optimizer has square expectation \(1/J_1\) under the no-hit condition. At any specified pattern of v hits the conditional expectation is at most \(1/J_1\) times an absolute constant per occupied band, exactly as in P58. Therefore the principal expectation is at most
\[
  \frac{1+O(e^{-K_0\log K_0/2})}{J_1}
       \prod_{\substack{p'\le Z\\p'\nmid N}}(1-1/p')
   = (1+O(e^{-K_0\log K_0/2})+o_\eta(1))
          \frac{\mathfrak S(N)}{E\rho L\log z_1}.
\]
Here the two factors restore the **full** singular series, including the primes of N. The square is charged only on this main term after summing the progression errors from §5.

After division by \(H M_I\), the b and interval factors cancel, leaving at most the three-prime reciprocal sum divided by .045, up to the displayed errors. By the prime reciprocal theorem on the finite box mesh, then taking the mesh to zero, that sum has upper limit bounded by
\[
     \log(.115/.11)\ \log(.248/.22)\ \frac{.012}{.22}.
\]
Indeed after fixing the first two exponents the third has width at most .012 and is at least .22. The boundary hyperplanes have zero measure under the bounded reciprocal densities on this region. The quotient by .045 is \(<.00646\). This proves (9).

Take \({\cal E}_I={\cal R}_I\setminus{\cal W}_I\). Equations (5), (7) and (9) prove (2) with slack. Finally
\[
     .021\cdot.019^2=.000007581,\qquad
           \frac2{.6-10^{-8}}-\frac{10}3<.000000056 .
\]
The rapidly small error in (4) is below the remaining margin for sufficiently small \(\eta\), proving (1) by (3).

On each fixed nonnegative Dickman-weighted bin take upper step approximations and then refine, as in P58. Since SG (6) applies to the same actual count, the better of the resulting two upper bounds may be used. Consequently
\[
   \limsup_{\eta\downarrow0}\limsup_{N\to\infty} A_P
       \le \frac2E\int_0^\infty\varrho(t)
                     \min\left(\frac{10}3-7\cdot10^{-6},
                                    \frac{2E}{\min(t,3)}\right)dt
       <5.829 .
\]
For instance P58's upper endpoint recursion with the new cap has upper sum \(<5.1631\) through 3; its lower integral enclosure is unchanged. This numerical endpoint still allows a large positive prime-column excess. The point of the deduction is the strict compensated comparison (3), not a net sign at the Goldbach scale.
