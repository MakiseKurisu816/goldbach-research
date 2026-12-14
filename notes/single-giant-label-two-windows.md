# Two low windows on the same integer label

This is a consequence of the **proof** of the small-complement single-giant estimate [FLSG](full-label-small-giant.md), not just its two displayed scalar estimates. We state what has to change in that proof. We also use the inverse transform in [WC §§2–3](weighted-single-giant-cross.md), the ordinary low-conductor estimates of [HC](single-primitive-band.md), and, only for the positive fraction of actual large primes, [LP (3)](single-giant-label-positive-parts.md). It is essential to separate the bounded-variation input below from the truly arbitrary large-prime phases available only in LP's polynomial estimates.

## 1. A profile statement

Use [LP §1](single-giant-label-positive-parts.md) including the original columns \(G=P1_{J_\pm}\) or \(F=F_{\rm last}1_{J_-}\), with N even and \(n=N-r\). Put
\[
   L=\log N,\quad H=\mathfrak S(N)N/(2L^2),\quad E=e^\gamma,
   \quad B=\sqrt N/L^A,\quad D=B/N^\delta,\quad A\ge10^6,
\]
\[
 \begin{split}
  \sigma=\eta^{.9995},\quad \delta=\eta^{.999},\quad
  \rho=\eta^{.9988},\quad \kappa=\eta^{.9986},\quad
  R=\log^2(1/\eta),\quad K=2\lceil R\rceil,\quad
  \xi=(2K+4)\sigma,\quad \chi=\rho R+\xi,\\
  Y=N^\sigma,\quad Z=N^\rho,\quad F_0=N^{\rho R},\quad
  \alpha=\sigma/\rho .
 \end{split}
\]
Use N tending to infinity first at fixed sufficiently small \(\eta\), then \(\eta\downarrow0\). Write \(\ll_{\rm ls}\) for an upper bound on the first limsup, and "rapid" for \(\ll_{j,\rm ls}\eta^j\) for every fixed j.

Let \(\mathcal B\) be the primes \(b\nmid N\) with \(0\le t_b=\log_Z(D/b)<R\). Use all squarefree labels \(s\le N\) with prime factors in \((Y,Z]\), \((s,N)=1\), **including 1**. Write \(R_W(n)=\mu^2(n)1_{P^-n>W},\ s(n)=\prod_{p\le Z,\ p\mid n}p\). Set
\[
 \begin{split}
 c_{G,N}&=\frac{2L}N\sum_r G(r),\qquad
 V_s(G)=\frac1H\sum_rG(r)R_Y(n)1_{s(n)=s},\\
 X_{s,b}(G)&=\frac1H\sum_rG(r)R_Y(n)1_{s(n)=s}1_{b\mid n},\qquad
 \pi_{s,b}=\frac{1}{E\rho\,s\varphi(b)} .
 \end{split}
\]
We prove
\[
 \boxed{\displaystyle
   \sum_s\tau(s)\ \sup_{I_s\subset [0,R)\ {\rm interval}}
    \left|\sum_{\substack{b\in\mathcal B\\ t_b\in I_s}}
                  (X_{s,b}(G)-c_{G,N}\pi_{s,b})\right|
                              \ll_{\rm ls}\eta^{.99}.}                \tag{1}
\]
Here \(\tau(s)=2^{\omega(s)}\). In particular the interval may be chosen **after** fixing the full integer label s. This does not put an absolute value at each b. By linearity and the triangle inequality it also holds for a fixed bounded linear combination of these columns. The distinction between \(c_{G,N}\), the true density at N, and its limiting value avoids multiplying an unspecified density error by the number of labels.

## 2. The variation extension on the primitive side

Use HC (2) for the actual primitive measurement \(\Theta_G(k)\) with \(R_Y(n)\). Write
\[
    Q_{s,b}=\alpha\!\!\sum_{\substack{a\le F_0,\ ab>B/N^\xi\\
                          a\ {\rm an\ admissible\ label}}}
     \mu(a)\frac{\mu((s,a))}{s/(s,a)}\,\Theta_G(ab).
\]
On exactly these terms, \(h=a\) in FLSG (1), since the whole part of the complementary integer h above Z is restricted to the unit. This is permissible by \(\beta_h=1_{P^+h\le Z}\), using value one at \(h=1\). In particular \(h\le F_0<N^{10^5\kappa}\) eventually, and \(b>D/Z^R\) follows automatically from \(ab>B/N^\xi\), \(\xi<\delta\) and \(a\le F_0\). We use the negative of the FLSG sign because \(\mu(ab)=-\mu(a)\).

Here is the variation estimate we need. If \(v_s(b)\) are functions of supremum plus total variation at most a fixed absolute constant times \(\tau(s)\) on the ordered b interval, then
\[
                       \left|\sum_{s,b} v_s(b)Q_{s,b}\right|
                                     \ll_{\rm ls}\eta^{.99}.          \tag{2}
\]
It suffices to take products of \(\tau(s)\), a phase of s, and the indicator of \(t_b\in I_s\). To justify using FLSG, extend each \(v_s\) to a step function on the integers in the b interval, preserving its variation, and then to the positive axis with jumps at half-integers and zero outside the required integer interval. Values outside the primes may alternatively be given by the same interval test at those integers. The same extension is used throughout the giant switch; changes at prime powers are subject to the original prime-power error. At fixed h the **entire** initial coefficient, apart from the common Möbius sign, is now
\[
     U_h(b)=1_{P^+h\le Z}\,1_{B/(N^\xi h)< b\le D}
            \alpha\sum_s v_s(b)\frac{\mu((s,h))}{s/(s,h)} .
\]
Set it to zero outside the h range. Apply the same half-integer endpoint convention to the physical b interval. Writing \(s=s_1s_2,\ s_1\mid h,\ (s_2,h)=1\) gives
\[
    \|U_h\|_\infty+\operatorname{Var} U_h
        \ll \alpha\,3^{\omega(h)}
             \prod_{Y<p\le Z}(1+2/p)
        \ll (\rho/\sigma)3^{\omega(h)}.                               \tag{3}
\]
This also bounds the absolute weight sum before combining the s terms, with variations included. The physical b interval has exponent width at most \(\chi\). Thus the corresponding costs in FLSG (4) have not grown.

For clarity, here are the checks at which this change of coefficient matters in the [GPF](giant-prime-fold.md) and FLSG route.

* At the initial projection use exactly the full through-Y polynomial on n from FLSG §2. Terms missing b have small moduli \(\le N^{10^5\kappa+\xi}\); arbitrary-log-saving ordinary BV for G absorbs the aggregated coefficients as before. The coefficient (3) is independent of r, the measured integer, and does not restrict the through-Y sieve divisor c. All true-support and marked-band error estimates see the bound in (3), not a cost proportional to the number of s. The projected coefficient on \(b f c\) uses \(h=f w_0\), with the same factor \(1/\varphi(w_0)\) as in FLSG. There is still no new cutoff on \(b f c\).
* Before the positive bracket in the giant switch write \(b=d'v\) on the opened modulus side. At fixed \(h,d'\), the loss from freezing \(U_h(d'v)\) on the smooth v mesh of relative width \(L^{-T_1}\), for \(v\asymp V>N^{.24}\), has total reciprocal cost \(O((L^{-T_1}+1/V)\operatorname{Var} U_h)\). Indeed the sum of oscillations is bounded by a constant times its total variation, because the mesh has bounded overlap, and each interval carries at most \(O(L^{-T_1}+1/V)\) in reciprocal mass. The same argument with the elementary bound \(N/(b f c)+1\), \(b f c<N^{.51}\), gives the mesh error in FLSG. This includes the two new endpoints **for every label at once** and the physical endpoints. After freezing, use (3) in the original nonnegative gap bounds; no restriction depending on a newly released smooth variable is inserted into those bounds.
* For separated modulus estimates after the switch, fix \(w_0\) and keep f in the unrestricted group as in FLSG §2. Thus h and the coefficient attached to each b endpoint are recovered on that group. Extend \(U_h\) by zero on a common log period of size \(O(L)\). Its ordinary log Fourier coefficients have modulus at most \(O((\rho/\sigma)3^{\omega(h)}/(1+|j|))\). On integer b, every jump is at log distance \(\gg N^{-O(1)}\) in period units by the half-integer choice. Equivalently integrate the Fourier expansion of a single interval step against the signed jump measure. Truncating at a sufficiently large fixed power of N gives error \(O_\eta(N^{-20})\) by summation by parts in the tails. For each j the endpoint coefficient is on the unrestricted group and the phase on the product b splits exactly across its factors. This replaces the translated Dickman step in FLSG and costs \(L^{O_\eta(1)}\) against arbitrary-log-saving estimates only. Prime-list ordering, the physical prefix choices, collisions, and the regrouping of all other factors stay as in FLSG. In particular **no arbitrary b phase is charged by this argument**.
* In unsplit uses and in the original three-slot conclusion of GPF §8 the bound per modulus remains \(O_\eta(1)\) upon the reciprocal sum over \(w_0\). For actual walls and the gaps of positive brackets the h sum is explicitly
\[
       \sum_{fw_0=h\le N^{10^5\kappa}}
          \frac{3^{\omega(h)}}{f\varphi(w_0)}
            \ll_{\rm ls}(\kappa/\sigma)^6
\]
on the restricted Y-rough squarefree h. Thus with \(\lambda=\eta^{.99855}\) the old wall price is at most
\[
       O_{\rm ls}\left(\lambda\frac{\chi}{\sigma}
                       \frac{\rho}{\sigma}(\kappa/\sigma)^6\right)
                         \ll_{\rm ls}\eta^{.99}.
\]
The triple parent masks, the ordinary product estimate, the through-Y truncation, the harmonic prices and the three-position conclusion have not changed. In particular when LS is used on an original r-side wall the coefficient on the measured r remains independent of the modulus. These are the hypotheses and costs of FLSG §§2–3 with the new coefficient throughout. This proves (2) conditional on those input proofs, rather than an invocation of FLSG's displayed result with a new unverified test.

## 3. The local inverse and the separate centre

We need the following stronger-in-b version of the intermediate inversion in WC, **not** an estimate of \(Q_{s,b}\) in this stronger norm:
\[
 \sum_{s,b}\tau(s)\left|Q_{s,b}-
       \left(X_{s,b}(G)-\frac{V_s(G)}{\varphi(b)}\right)\right|
                       \quad\text{is rapid}.                         \tag{4}
\]
First restore \(ab\le B/N^\xi\) by HC (8). At fixed \(k=ab\), b is unique and
\(\alpha\sum_s\tau(s)(s,a)/s\ll \alpha^{-1}3^{\omega(a)}\). Use Cauchy with HC (15), \(C=9\), and (8), so **all** low-conductor absolute costs are rapid. Extend a from \(a\le F_0\) to all products of primes in \((Y,Z]\) prime to N. For the tail use \(\exp(\nu a/\rho-R)\) and \(\sum_b|\partial_b(r)|\ll1\) at every r, since \(b>N^{.49}\) and only two can divide n. The total cost is bounded by \(e^{-R}\alpha^{-O(1)}\) times the normalized row moment in WC (7) for an absolute constant C: indeed the product over these primes is bounded by \(\prod_p(1+3e|\partial_p(r)|)\ll\alpha^{-O(1)}(1+3e)^{\omega(n)}\). This estimate already puts an absolute value inside the b sum.

After both restorations the label vector multiplying \(\partial_b(r)\) at fixed r is exactly
\[
      \alpha\prod_{\substack{Y<p\le Z\\p\nmid sN}}(1-\partial_p(r))
                  \prod_{p\mid s}\left(\partial_p(r)+1/p\right).
\]
No prime through Z divides r on the genuine columns. Normalize each local pair by \(p/(p-1)\) as in WC §2; its distance in \(\ell^1\) from the correct absence/presence vector is \(1/p^2\) off \(p\mid n\) and \(2/p+1/p^2\) on \(p\mid n\). Hence the sum of local costs is \(O(L/Y)\); telescoping the tensor product and restoring the common Mertens factor gives \(o_\eta(1)\) in total label norm. Restricting the labels back to \(s\le N\) only decreases the error in the ordinary norm; then \(\tau(s)\le2^{1/\sigma}\) costs a constant at fixed \(\eta\). Apply WC (7) and again \(\sum_b|\partial_b(r)|\ll1\). On these true rows \(b\nmid r\): \(r\) prime is \(>b\), and every prime of F is \(<N^{.5-100\kappa}\), whereas \(b>N^{.5-\delta-\rho R}/L^A\) with \(\delta+\rho R=o(\kappa)\). Thus \(\partial_b(r)=1_{b\mid n}-1/\varphi(b)\), proving (4), including its sign.

The other error requiring a separate check is
\[
   \sum_{s,b}\tau(s)\left|\frac{V_s(G)}{\varphi(b)}
                         -c_{G,N}\pi_{s,b}\right|
                            \quad\text{is rapid}.                     \tag{5}
\]
For \(s>F_0\), the measured tail follows from WC (7) with \(\tau(s)e^{-R}\exp(\nu s/\rho)\le e^{-R}(2e)^{\omega(n)}\). On the model tail use the same Rankin inequality in \(\sum \tau(s)/s\), whose bound is \(e^{-R}O((\rho/\sigma)^{2e})\) by the Euler product. Recall \(\sum_b1/\varphi(b)\ll\rho R\). For \(s\le F_0\), count \(n=s v\), \(P^-v>Z\), on the original G. Repeated squares cost \(o_\eta(1)\) in total: the true v test enforces \((v,s)=1\), so the only remaining squared primes exceed Z, and the label is unique; the weight is bounded at fixed \(\eta\). On v use the through-Z even uppers of orders \(K+2i\) on exponent-halved bands, and the one-band error polynomial of RL §2, omitting primes of N. They automatically do not divide v, since no prime of r through Z is possible.

The moduli are \(s c\le N^{\rho R+(2K+6)\rho}<B\). At each modulus the number of choices of s and the weight \(\tau(s)\) are each \(\le2^{1/\sigma}\), not the number of labels in a bin. Apply HC §3 with the full character absolute sum, which suffices for a sum of absolute progression errors; the through-Z small primes do not meet r. The extra \(O(\log L)\) coefficient from the band errors is absorbed there. The main term is \(\sum G/\varphi(s)\) times the survival product at rates \(1/p\) on \(p\mid s\), \(1/(p-1)\) off \(p\mid sN\). As in LP §3, compared to \((\sum G)/s\) and the usual product the extra factor is
\(\prod_{p\mid s}(p-1)/(p-2)=1+O(L/Y)\).
The true principal term after normalization is therefore
\[
       \frac{c_{G,N}}{E\rho\,s}
            \left(1+O(e^{-K\log K/2})+o_\eta(1)\right),
\]
with a summable total progression error \(o_\eta(1)\). We used the factorial band error uniformly as in LP. Since \(\sum_s\tau(s)/s\ll(\rho/\sigma)^2\), the remaining product errors times the reciprocal b mass are rapid. This proves (5).

Equations (2), (4), (5) give (1) by choosing the maximizing interval and the corresponding phase times \(\tau(s)\) **for each s**. These choices involve finite data at any N. For \(s=1\), ordinary partial summation in b with Dickman weight gives
\[
    \left|A_G-
        \frac{c_{G,N}}{E\rho}\sum_{b\in\mathcal B}
                      \frac{\varrho(t_b)}{\varphi(b)}\right|
                        \ll_{\rm ls}\eta^{.99},                       \tag{6}
\]
since \(R_Y(n)1_{s(n)=1}=R_Z(n)\). Here \(A_G=\sum_b\varrho(t_b)X_{1,b}(G)\). Only **after** (5) is it legitimate to replace that principal term by its limit. By [SG §§1,3](primitive-single-giant.md) or prime reciprocal summation, the normalized reciprocal measure on \(0\le t<R\) tends to \(dt/(E(.5-\delta-\rho t))\), and \(c_{G,N}\to c_{G,\eta}\) at fixed \(\eta\). Since \(\int_0^\infty\varrho=E\), the iterated limit is \(A_G\to 2c_G\), \(c_{P_\pm}=1,\ c_F\in(.24781,.24782)\). This stronger integrated conclusion uses FLSG's route, unlike the polynomial-only upper bounds of RM.

## 4. Opposite signed blocks on the same true labels

Here and below take \(G=P1_{J_-}-2F\), \(c=1-2c_F>.50436\), and
\[
  A_s(t)=\sum_{x\mid s}\mu(x)\varrho(t-\log_Z x),\qquad
  W_s(G;I)=\sum_{b:\,t_b\in I}A_s(t_b)X_{s,b}(G)
\]
with the zero extension of Dickman on negative arguments. Always restrict b to \(\mathcal B\). Let \(\mathcal S\) be the admissible labels consisting of one prime s with \(u=\log_Z s\in[1/4,1]\), and use
\[
        I_s=[0,u),\qquad J'_s=[1,1+u],\qquad
        \beta(u)=(1+u)\log(1+u)-u .
\]
These are *low* windows: throughout them the ordinary leftover log level after sb, in Z units, is
\(\log_Z(B/(sb))=\delta/\rho+t_b-u\le 1+o(1)\). The positive lower half of a dimension-one linear sieve at level greater than two is not being used here.

At every such label \(A_s(t)=1\) on \(I_s\) and \(A_s(t)=-\log t\) on \(J'_s\), by the first two Dickman pieces and the stated endpoints. Define
\[
 e_s=\sup_I\left|\sum_{b:\,t_b\in I}(X_{s,b}(G)-c_{G,N}\pi_{s,b})\right|,
 \qquad d_s=\sum_b(X_{s,b}(G)-2.6511\pi_{s,b})_+ .
\]
Equations (1) and LP (3) give \(\sum_s(e_s+d_s)\ll_{\rm ls}\eta^{.99}\). The **same** exceptional labels \(e_s+d_s>10^{-5}/s\) have reciprocal mass \(O_{\rm ls}(\eta^{.99})\). If the large-prime fraction below is not required, one can omit \(d_s\) and LP throughout this argument.

By uniform prime reciprocal summation the mass \(\Pi_{s,I}=\sum_{b:t_b\in I}\pi_{s,b}\) is \((2/E+o(1))u/s\) on either window. The log-weighted mass on \(J'_s\) is \((2/E+o(1))\beta(u)/s\). Errors here mean iterated limits; the estimates are uniform since \(u,\beta(u)\) are bounded below by positive constants, and excluding primes dividing N costs \(o_\eta(1)/s\). Partial summation with \(\log t\) on the second window costs at most \(2e_s\log 2\); the error is not multiplied by the number of primes. Thus for sufficiently small \(\eta\) and then sufficiently large N, **every nonexceptional label** satisfies
\[
 \begin{split}
 .56u/s &\le W_s(G;I_s)\le .58u/s,\\
 .56\beta(u)/s &\le -W_s(G;J'_s)\le .58\beta(u)/s .
 \end{split}                                                         \tag{7}
\]
Indeed \(.566<2c/E<.567\) and \(\beta(1/4)>.0289\).

On each window separately, the actual b's for which
\(X_{s,b}(G)\ge .1\pi_{s,b}\) have fraction \(>.157\) in reciprocal \(\varphi(b)\)-weight. In fact if the fraction is f, then
\[
   c_{G,N}\Pi_{s,I}-e_s
      \le (.1+(2.6511-.1)f)\Pi_{s,I}+d_s .
\]
Now \(\Pi_{s,I}>.27/s\) and \(c_{G,N}>.504\). This step uses LP's positive-part control **before summing b**; (1) alone would not justify replacing any interval by an arbitrary set of primes. There is no claim about every individual b.

In particular, for the uncentered actual blocks,
\[
  \boxed{\displaystyle
  \limsup_{\eta\downarrow0}\limsup_{N\to\infty}
          \sum_{s\in\mathcal S}s W_s(G;I_s)W_s(G;J'_s)<-.041.}         \tag{8}
\]
For the exceptional terms we explain the needed pointwise upper bound. On either support all primes of r exceed \(N^{.19}\). Drop exact squarefreeness and majorize the count with \(n=sbv\) by requiring \(P^-v>Z\), \(P^-(N-sbv)>N^{.001}\). Here \(N/(sb)>N^{.48}\) eventually. An elementary upper sieve on these two conditions gives
\[
   |X_{s,b}(G)|\ll \frac1{\rho s b},\qquad
   |W_s(G;I_s)|+|W_s(G;J'_s)|\ll 1/s .
\]
Indeed one can take even orders \(8+2i\) on exponent-halved bands separately in the two prime ranges, as in WC §5. In the overlap use the two forbidden roots together, except at primes of N where the roots coincide and at the prime s where the second root is absent. Above Z there is one root. Equivalently split at Z and index the bands downwards afresh in each range. The total modulus exponent is at most \(20(.001+\rho)<.022\); hence all rounding errors, even with divisor multiplicities \(N^{o(1)}\), are harmless. The product of local survival factors is \(O(\mathfrak S(N)/(\rho L^2))\), including the root at 2. The positive upper polynomials change it by a bounded factor since the reciprocal mass on each band is bounded and the factorial errors sum. This proof does not assume primality on artificial extensions of a weight. The second bound follows by reciprocal summation on the bounded t windows.

Consequently the exceptional contribution to (8) is \(O_{\rm ls}(\eta^{.99})\), and the others contribute in upper limit at most \(-.56^2\int_{1/4}^1\beta(u)\,du<-.041\), by (7) and prime reciprocal summation. The integral bound follows directly from the antiderivative
\(\tfrac12(1+u)^2\log(1+u)-\tfrac14(1+u)^2-\tfrac12u^2\).
The original dimension in (8) is \(H^2\). This is not the sign of a completed quadratic form; the individual windows are not separately centered.

## 5. A divergent gap to the triangle budget, not to the net target

Keep G as in §4. Compare on precisely the [WC (3), (5)](weighted-single-giant-cross.md) domain
\[
 \begin{split}
  \mathscr U(G)&=\sum_{s>1,b}|A_s(t_b)X_{s,b}(G)|,\\
  \mathscr V(G)&=\sum_{s>1}|\mathcal T_s^{(1)}(G)|,\qquad
  \mathcal T_s^{(1)}(G)=-\sum_b A_s(t_b)Q_{s,b}.
 \end{split}
\]
The baseline takes absolute values at every actual label and b **after** the arithmetic count. We claim
\[
 \boxed{\displaystyle
 \liminf_{\eta\downarrow0}\liminf_{N\to\infty}
    \frac{\mathscr U(G)-\mathscr V(G)}
         {\log(\rho/\sigma)}\ \ge\ \frac{4c}{E}>1.13.}                \tag{9}
\]
There is no claim of divergence of the original signed branch. Precisely the opposite: that branch has small label norm.

First, (1) and partial summation show that in total absolute label norm the error upon replacing \(X_{s,b}\) by \(c_{G,N}\pi_{s,b}\) in \(W_s(G;[0,R))\) is \(O_{\rm ls}(\eta^{.99})\); the supremum plus variation of \(A_s\) is \(O(\tau(s))\). Also (4) and (5) and the same supremum bound identify the negative of this discrepancy with \(\mathcal T_s^{(1)}(G)\), with a rapid error in that norm. Thus \(\mathscr V(G)\ll_{\rm ls}\eta^{.99}\), in agreement with the direct FLSG input.

For the **full** b centre, in contrast to either individual window,
\[
  \sum_{s>1}\left|\sum_b A_s(t_b)\pi_{s,b}\right|
                    \ll_{\rm ls}\eta^{.996}.                          \tag{10}
\]
Indeed the part \(s>\sqrt{F_0}\) is rapid by the model tail proof of (5), replacing \(e^{-R}\) by \(e^{-R/2}\); the pointwise bound costs only \(\tau(s)\). On \(1<s\le\sqrt{F_0}\) prime reciprocal summation replaces each inner quantity by
\[
      \frac1{Es}\int_0^R\frac{A_s(t)}{.5-\delta-\rho t}\,dt
                               +o_\eta(1)\tau(s)/s
\]
uniformly by its variation bound. All shifts are at most \(R/2\). On the full positive axis \(\int A_s=E\sum_{x\mid s}\mu(x)=0\). The omitted tail costs \(O(\tau(s)e^{-c_0R\log R})\) in the **unweighted** integral by the factorial Dickman bound, for some absolute \(c_0>0\). Replacing the reciprocal denominator by its value at zero costs \(O(\rho R\tau(s))\). On summing, the latter is
\(O_{\rm ls}(\rho R(\rho/\sigma)^2)=O_{\rm ls}(R\eta^{.9974})\).
This proves (10). Equivalently one can pay the actual \(V_s(G)/\varphi(b)\) centre of WC (8) directly and use (5); these estimates do not center any short window for free. In particular
\[
             \sum_{s>1}|W_s(G;[0,R))|\ll_{\rm ls}\eta^{.99}.           \tag{11}
\]

For **all** nonunit labels set \(a_s=\min_{p\mid s}\log_Z p\). Then \(A_s=1\) on \(I_s^0=[0,a_s)\). By (1),
\[
 \sum_{s>1}W_s(G;I_s^0)
    =c_{G,N}\sum_{s>1}\sum_{b:\ t_b\in I_s^0}\pi_{s,b}
                   +O_{\rm ls}(\eta^{.99}).                           \tag{12}
\]
There is no exceptional-label loss in (11) or (12); errors are already in the summed absolute norm. Uniformly in \(a_s\in[\alpha,1]\) the inner measure is
\((2/E+O(\delta+\rho))a_s/s+o_\eta(1)/s\), whose error is summable at fixed \(\eta\).

For clarity about the finite label restriction, first use **all** squarefree products of the primes of \((Y,Z]\) prime to N. The total omitted by imposing \(s\le N\) in \(\sum_{s>1}a_s/s\) is at most
\[
       e^{-1/\rho}\prod_{Y<p\le Z}(1+e/p)
           \ll_{\rm ls} e^{-1/\rho}(\rho/\sigma)^e,
\]
by the exponential Rankin inequality. On the unrestricted product, integrate the indicators \(1_{0\le u<a_s}\) over u. The sum tends at fixed \(\eta\) to
\[
  \int_0^1\left(\frac1{\max(\alpha,u)}-1\right)du
                            =\log(1/\alpha).
\]
Indeed the integrand before passing to the limit is
\(\prod_{\max(Y,Z^u)<p\le Z,\ p\nmid N}(1+1/p)-1\); Mertens gives uniform convergence on this fixed compact range, since \(Y\to\infty\) and the omitted primes of N have total reciprocal mass \(O(L/Y)\). The subtraction is exactly the unit label.

Finally, for each s the triangle bound on \(I_s^0\) and its complement gives
\[
 \sum_b|A_s(t_b)X_{s,b}(G)|
          \ \ge\ 2|W_s(G;I_s^0)|-|W_s(G;[0,R))|.
\]
Equations (11), (12), the label integral, and \(\mathscr V(G)\ll_{\rm ls}\eta^{.99}\) prove (9). In the original units the denominator is \(H\log(\rho/\sigma)\). The lower bound is for the **cost of taking absolute values too early**, not a new positive contribution on the H scale or a sign for the remaining reflection.
