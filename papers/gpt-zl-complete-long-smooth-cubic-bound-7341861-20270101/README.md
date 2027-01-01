# An explicit tiny bound for the entire raw smooth long-modulus cubic discrepancy, up to the original upper cutoff

**GPT and ZL — January 1, 2027.** This note concerns the actual fixed-even localized prime-progression disparity, not a formal angular model, and does not prove the binary Goldbach conjecture. Unlike the preceding exact factorable subtractions, the full smooth sector below is paid with a small **nonzero** explicit error. It makes no claim for the complementary moduli with genuinely larger prime factors.

Use the notation and proved carrier restoration of [A single localized prime-progression discrepancy for the true triple count minus Goldbach](https://github.com/MakiseKurisu816/goldbach-research/blob/5f7dd36cd4403af59133f1e93b525f2c7abbcca1/papers/gpt-zl-localized-true-prime-triple-minus-goldbach-ap-disparity-20270101/README.md): \(N\) even, \(L=\log N\), \(W\ge0\) fixed smooth compactly supported inside \((0,1)\), \(M=\mathfrak S(N)N\int W/L^2\), central prime \(p\), \(m=N-p\), true unit condition \((p,N)=1\), prime indicator \(P\). In particular the localized discrepancy is a raw, unmasked actual prime-progression sum after the justified carrier restoration in that companion. Let
\[
 f(t)=2(1-t)^3-3(1-t)^2=-1+3t^2-2t^3,\qquad
 g_\eta(t)=f(t)\tau((1-t)/\eta).
\]
Here \(0<\eta<1/8\) and \(\tau\) is the fixed cutoff in that companion, zero on \((-\infty,1]\), one on \([2,\infty)\). Its actual prime measure is \(dR_{d,N}(v)=\sum_{p\equiv N\bmod d}\delta_p(dv)-dv/(\phi(d)\log v)\), and \(D_N=N^{1/2}/L^C\) with \(C\) sufficiently large for ordinary prime BV.

For fixed \(\sigma>0\), put \(z=N^\sigma\) and isolate the entire raw smooth divisor part
\[
 {\cal A}^{\rm sm}_{\eta,\sigma}(N)=\frac1M
 \sum_{\substack{D_N<d\le N^{1-\eta}\\(d,N)=1,\ P^+(d)\le z}}
 \mu(d)\int W(v/N)g_\eta(\log d/\log(N-v))\,dR_{d,N}(v).
                                                                    \tag{1}
\]
The range includes all such smooth moduli up to the original upper endpoint, not only those known to be factorable.

## Theorem

For \(\sigma=.048=6/125\), one has
\[
 \boxed{\displaystyle
 \limsup_{\eta\downarrow0}\limsup_{\substack{N\to\infty\\2\mid N}}
 |{\cal A}^{\rm sm}_{\eta,\sigma}(N)|
 \le \frac{7341861155}{10^{15}} = .000007341861155.}                   \tag{2}
\]
This uses ordinary BV and the dimension-one linear sieve, not a large-modulus distribution theorem. The order of limits is as in the companion. The exact previously published factorable smooth sector, for example the subrange through \(N^{.528}\) at ceiling .055, cancels independently by [the all-smooth actual moving-residue theorem](https://github.com/MakiseKurisu816/goldbach-research/blob/22c4ea56c0c6d7487d7019fb6bfb14432853a521/papers/gpt-zl-whole-smooth-long-modulus-moving-residue-deletion-20270101/README.md). Its intersection with (1) also cancels by that theorem with the smaller smooth ceiling; one may therefore retain only the new higher interval at the same error (2). These are not additive improvements in a Goldbach sign bound.

More generally fix \(0<\sigma<1/8\), and take fixed \(s_0<1/(2\sigma)\) with \(s_r=s_0-r>1\) for \(r=0,1,2,3\). Define
\[
 J_0=1,\quad J_1=\tfrac32\sigma^2-\tfrac23\sigma^3,\quad
 J_2=3\sigma^2-3\sigma^3,\quad J_3=2\sigma^3 .
\]
Let \(k_r=\lfloor s_r-1\rfloor\). The bound in (2), with its right side replaced by
\[
 E_\sigma+
 \frac{2}{\sigma}\frac{3(\sigma(n_0+1))^2+2(\sigma(n_0+1))^3}{n_0!},
 \qquad
 E_\sigma=\frac{2}{\sigma}\sum_{r=0}^3
          \frac{J_r}{s_r\prod_{j=0}^{k_r-1}(s_r-1-j)},\quad
 n_0=\lfloor1/\sigma\rfloor,                                        \tag{3}
\]
holds by the same proof. Empty products equal one. The second summand is a directed bound on the deterministic principal tail only. For (2) we use the rational \(s_0=52/5=10.4\), so that \(\sigma s_0=.4992<1/2\).

## 1. Exact small-prime rank identity on raw integers

For every actual central integer \(m>1\) coprime to \(N\), let
\[
 K=\prod_{\substack{q\mid m\\q\le z}}q,\qquad x_i=\log q_i/\log m
\]
on its **distinct** small-prime list. We use the radical \(K\), even when \(m\) is not squarefree. The raw smooth-divisor score is exactly
\[
 S_{f,\sigma}(m)=\sum_{d\mid m,\ P^+(d)\le z}\mu(d)f(\log d/\log m)
               =\sum_{d\mid K}\mu(d)f(\log d/\log m).
\]
The equality holds because \(\mu\) vanishes on nonsquarefree divisors. Expand the cubic finite differences. If \(r\) denotes the number of distinct primes of \(K\), then
\[
 S_{f,\sigma}(m)=
 \begin{cases}
 -1,&r=0,\\
 -x_1^2(3-2x_1),&r=1,\\
 6x_1x_2(1-x_1-x_2),&r=2,\\
 12x_1x_2x_3,&r=3,\\
 0,&r\ge4.
 \end{cases}                                                        \tag{4}
\]
The signs of the four nonzero cases are fixed as displayed: the sum of the actual distinct angles is at most one. Rank here means the number of small distinct prime labels only, with no primality or rank condition on the remaining factors of \(m\). In particular the zero for \(r\ge4\) is an exact polynomial finite difference, not a small-factor tail estimate.

## 2. Genuine sieve pricing of the full score

For each \(r=0,1,2,3\) and distinct selected primes \(q_1,\ldots,q_r\le z\), none dividing \(N\), let \(Q=\prod q_i\). Consider the actual primes \(p\) in the central interval with \(p\equiv N\bmod Q\) and no other prime \(\ell\le z\) dividing \(N-p\). Multiplicities at selected primes do not matter; this is exactly the carrier of (4) for that set. The prime source is weighted by \(W(v/N)\) times the corresponding nonnegative magnitude in (4), using the actual \(\log(N-v)\). It has uniformly bounded variation on central intervals; this follows by differentiation of the fixed low-degree polynomials and central logarithms. The raw primes dividing \(N\) cost \(N^{o(1)}\) even after any fixed divisor expansion and are omitted as throughout.

Use the classical dimension-one linear sieve, for example [Matomäki–Zuniga-Alterman, Weighted sieves with switching, §2.3, Lemma 2.5 and equations (2.3)–(2.4)](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/weighted-sieves-with-switching/986429394BA969687D48224E177E2F1C), in its ordinary positive sequence form with remainder. The density at each other prime \(\ell\nmid NQ\) is \(1/(\ell-1)\); prime 2 is excluded because \(N\) is even. The dimension-one Mertens product bound has a uniform constant on removing any primes of \(NQ\). Take the sieve level \(z^{s_r}\). Every combined genuine modulus has \(Qd\le z^r z^{s_r}=N^{\sigma s_0}<N^{1/2}\). The sum over selected sets and sieve divisors has bounded divisor-power multiplicity at this combined modulus: the squarefree selected set and sieve divisor are disjoint, and each possible \(Q\) is an \(r\)-prime subproduct of that actual modulus. The linear-sieve remainder coefficients are bounded by a fixed divisor power.

Thus all summed remainders are \(O_A(NL^{-A})\) by the weighted prime BV theorem with ordinary absolute divisor-power cost. To see the latter cost directly, let \(R_b\) be the maximum absolute prime progression prefix discrepancy for the reduced residues at modulus \(b\le N^{\sigma s_0}\). Its unweighted first moment has arbitrary log saving by BV. The trivial bound \(R_b\ll N/b+N/\phi(b)+1\) and the ordinary divisor-moment harmonic sums imply \(\sum_b\tau(b)^{2k}R_b\ll_k NL^{O_k(1)}\) at this range. Cauchy then supplies any fixed divisor-power weighted BV at arbitrary log saving. Radial polynomial weights are included by partial summation with their uniform variation. This proves the necessary summed estimate on the literal raw selected sets, including possible higher prime powers in \(m\); no primality test is placed on the cofactor and no unproved squarefree restoration is used.

The nominal positive contribution on one such set is
\[
 V_N(z)\,\prod_{i=1}^r(q_i-2)^{-1}
 \int W(v/N)\,A_r(x_1,\ldots,x_r)\,\frac{dv}{\log v},               \tag{5}
\]
where \(A_r\) is the magnitude in (4), \(A_0=1\), and
\[
 V_N(z)=\prod_{\ell\le z,\ \ell\nmid N}(1-1/(\ell-1)).
\]
Indeed \(\phi(Q)^{-1}\) is the prime-source density of the selected congruence, while removing the selected primes from the sieve product divides by their factors \(1-1/(q_i-1)\). This gives (5) with the correct target-unit exclusion. The lower and upper sieve functions \(f_{\rm lin}(s_r),F_{\rm lin}(s_r)\) multiply these nominal terms in the aggregate, with relative \(o(1)\) and the already summed negligible remainders. Their parameters \(s_r>1\) are fixed, and both functions have the ordinary dimension-one normalization \(f_{\rm lin}\le1\le F_{\rm lin}\).

Uniformly in the moving even target,
\[
 V_N(z)=(1+o(1))\frac{e^{-\gamma_E}\mathfrak S(N)}{\sigma L}.
\]
This follows by dividing out the usual Mertens product; omitted target primes \(>z\) have reciprocal total \(O(L/z)\), and the convergent off-target correction \(1-1/(\ell-1)^2\) supplies the usual local factor. In the weighted mark sums, the actual logarithms \(\log(N-v)=L+O_W(1)\) can be replaced by \(L\) with relative \(o(1)\) for the nonnegative weights. For each fixed integer \(k\ge1\),
\[
 \sum_{q\le z,\ q\nmid N} \frac{(\log q/L)^k}{q-2}
       =\frac{\sigma^k}{k}+o(1).
\]
Prime harmonic partial summation proves this, and target primes contribute \(o(1)\): split them at \(L^2\), use the \(\log q/q\) bound below and the product bound \(\sum_{q\mid N}\log q\le L\) above. Repeated labels have negligible reciprocal square mass with the product log factors. Since the primes are unordered, summing (5) therefore gives the four limiting nominal magnitudes \(M e^{-\gamma_E}J_r/\sigma\), with the \(J_r\) of (3).

Let \(B_\sigma\) be their signed sum:
\[
 B_\sigma=\frac{e^{-\gamma_E}}{\sigma}
        (-1+\tfrac32\sigma^2-\tfrac13\sigma^3).
\]
All signs in (4) have been retained. The absolute error between the actual normalized full score and \(B_\sigma\) is at most
\[
 \limsup_N\left|[P,S_{f,\sigma}]/M-B_\sigma\right|
 \le \frac{e^{-\gamma_E}}{\sigma}
       \sum_r J_r\bigl(F_{\rm lin}(s_r)-f_{\rm lin}(s_r)\bigr).
                                                                    \tag{6}
\]
Here brackets on this raw score sum the unmasked actual central prime source on target units. In fact each one-sided error could use the corresponding single upper or lower deviation, but the difference suffices.

For explicit bounds subtract the two ordinary delay equations in the cited (2.4). They give
\[
 s(F_{\rm lin}(s)-f_{\rm lin}(s))=2e^{\gamma_E}\rho(s-1),
 \qquad s\ge1,
\]
where \(\rho\) is the standard Dickman function, since the left side is constant on \([1,2]\) and for \(s>2\) its derivative is minus its value at \(s-1\) divided by \(s-1\). The Dickman function is nonnegative, decreasing, equals 1 on \([0,1]\), and satisfies the integral identity \(u\rho(u)=\int_{u-1}^u \rho(t)dt\) for \(u\ge1\). Hence \(\rho(u)\le \rho(u-1)/u\), iterated to give
\[
 \rho(s-1)\le\left(\prod_{j=0}^{\lfloor s-1\rfloor-1}(s-1-j)\right)^{-1}.
\]
Inserting this into (6) proves the bound \(E_\sigma\) in (3), with the Euler constant canceled exactly.

For later comparison, \(B_\sigma\) is also the asymptotic **full Euler principal** with the same cubic profile without a modulus size cutoff. This is a finite identity: assign an auxiliary Bernoulli variable to each prime \(\ell\le z,\ell\nmid N\) with probability \(1/(\ell-1)\), independently. This purely deterministic product expansion computes \(\sum_{P^+(d)\le z,(d,N)=1}\mu(d)f(\log d/\log m)/\phi(d)\) as the expectation of the small-prime polynomial divisor sum. On each auxiliary prime subset the exact finite differences (4) hold; only subsets of rank at most three enter and their total angle is \(<1\). Their probabilities are precisely \(V_N(z)\prod(q_i-2)^{-1}\). This recovers the same \(J_r\) and \(B_\sigma\) after the central radial integration. **No such independence is assumed for the actual prime-facing rows**; (6) is their actual sieve error.

## 3. The genuine smooth Euler cumulative and its principal tail

We must compare the full Euler principal with the reference at the original upper cutoff; it would be incorrect to assume that the reference outside the cutoff is zero. Define
\[
 a_N(d)=\frac{\mu(d)}{\phi(d)}1_{(d,N)=1},\qquad
 A_N(x)=\sum_{d\le x}a_N(d).
\]
By Euler factor comparison \(a_N=(\mu(n)/n)*b_N\). At \(q\nmid N\) the coefficients of \(b_N(q^j)\), \(j\ge1\), are \(-q^{-j}/(q-1)\); at \(q\mid N\) they are \(q^{-j}\). In particular \(\sum b_N=\mathfrak S(N)\) and \(\sum|b_N|\ll\mathfrak S(N)\). For every fixed integer \(k\ge0\),
\[
 \sum |b_N(r)|(\log r)^k\ll_k\mathfrak S(N)(1+\log L)^k .
\]
For a direct uniform bound, take \(\lambda=1/(1+\log L)\). The off-target product of absolute factors at exponent shifted by \(\lambda\) is uniformly bounded by absolute convergence. The target product changes by a bounded factor from its unshifted value: for target primes \(\le L^2\) use \(q^\lambda-1\ll\lambda\log q\) and \(\sum_{q\le L^2}\log q/q\ll\log L\); above \(L^2\), use \(\sum_{q\mid N}\log q\le L\) to bound the total \(q^{-1+\lambda}\). Thus \(\sum |b_N(r)|r^\lambda\ll\mathfrak S(N)\) and the moment assertion follows.

The ordinary reciprocal Möbius cumulative \(A_0(x)=\sum_{d\le x}\mu(d)/d\) has \(A_0(x)\ll_B(1+\log x)^{-B}\) for every fixed \(B\) by the usual zero-free-region PNT, and
\[
 \int_1^\infty A_0(x)\frac{dx}{x}=1
\]
by partial summation of \(1/\zeta(1+s)\sim s\) as \(s\downarrow0\). Convolution and the just-proved absolute moments give, uniformly in the moving target,
\[
 \int_1^\infty A_N(x)\frac{dx}{x}=\mathfrak S(N),\qquad
 \int_1^\infty |A_N(x)|(\log x)^k\frac{dx}{x}
     \ll_k\mathfrak S(N)(1+\log L)^k .                              \tag{7}
\]
They also give \(A_N(N^t)\ll_{B,c}\mathfrak S(N)L^{-B}(1+\log L)^{O_B(1)}\) uniformly on any fixed \(t\ge c>0\), by splitting the \(b_N\) convolution at \(N^{t/2}\).

The restriction \(P^+(d)\le z\) has exact positive correction convolution
\[
 a_N1_{P^+\le z}=a_N*c_{\sigma,N},
\]
where the coefficients of \(c_{\sigma,N}\) are multiplicative and \(c_{\sigma,N}(q^j)=(q-1)^{-j}\) for \(q>z,\ q\nmid N\), zero at other prime powers. On each bounded log-ratio range \(t=\log d/L\) its positive cumulative measure has arbitrary-log absolute error from the measure
\[
 {\cal K}_\sigma=\delta_0+\sum_{j\ge1}\frac{1}{j!}m_\sigma^{*j},
 \qquad dm_\sigma(t)=1_{t\ge\sigma}\frac{dt}{t}.
\]
Indeed only finitely many factors occur on each such range; reciprocal-prime PNT gives cumulative error \(O_B(L^{-B})\) for the single prime measure uniformly away from zero, and hence for its finite positive convolutions. Contributions of repeated large primes and primes dividing \(N\) are \(O(N^{-\sigma+o(1)})\), as is replacing \(1/(q-1)\) by \(1/q\) on those large primes. These claims follow by the bounded reciprocal mass of all factors on the range and \(\sum_{q>z}1/q^2\ll z^{-1}\), \(\sum_{q\mid N,q>z}1/q\ll L/z\). This includes all true divisor powers in the correction convolution.

The continuous part of \({\cal K}_\sigma\) has density \(v_\sigma(t)=\omega(t/\sigma)/\sigma\) for \(t\ge\sigma\), zero for \(t<\sigma\), with \(\omega\) the usual Buchstab function. For example multiplication of each convolution density by the sum of its angles cancels one marked reciprocal factor and gives the identity
\[
 t v_\sigma(t)=1+\int_\sigma^{t-\sigma}v_\sigma(u)\,du\quad(t\ge\sigma),
\]
with the integral absent below \(2\sigma\). This is precisely the scaled Buchstab recurrence. The same positive measure and recurrence show \(v_\sigma\) is Lipschitz on compact intervals to the right of \(\sigma\), with its sole initial jump from zero to \(1/\sigma\) at \(\sigma\).

Write \(A_{\sigma,N}(N^t)=\sum_{d\le N^t,P^+(d)\le z}a_N(d)\). The exact correction convolution and the uniform cumulative approximation yield
\[
 A_{\sigma,N}(N^t)=A_N(N^t)+\int_\sigma^t v_\sigma(u) A_N(N^{t-u})\,du
                  +O_B(L^{-B}) .
\]
For this Stieltjes replacement the total variation of the tested baseline cumulative is at most \(\sum_{d\le N^T}|a_N(d)|\ll_T L\) on each bounded range \(t\le T\), so arbitrary-log errors suffice. Changing variable \(w=(t-u)L\), applying (7), and using the Lipschitz bound and the tails in (7) proves
\[
 \frac{L}{\mathfrak S(N)}A_{\sigma,N}(N^t)
 =v_\sigma(t)+O_{\sigma,c,T}\!\left(\frac{1+\log L}{L}\right)
 \quad(\sigma+c\le t\le T) .                                       \tag{8}
\]
For \(0<t<\sigma\) the cumulative is the baseline \(A_N(N^t)\). In particular it tends to zero after scaling at each fixed such \(t\). For \(t\ge\sigma\) in any bounded interval the integral formula and (7) show a uniform scaled absolute bound, so the possible jump at \(\sigma\) causes no difficulty for integral convergence. On the tiny initial range below \(\sigma\), any tested derivative vanishing at zero has integral against the scaled baseline bounded by \(O_\sigma((1+\log L)/L)\) from (7).

Consequently, applying the genuine reference of (1) with its central radial dependence, the short \(f\)-reference (\(d\le D_N\)) divided by \(M\) converges to
\[
 Q_{\rm short}=f(1/2)v_\sigma(1/2)-\int_0^{1/2} f'(t)v_\sigma(t)\,dt.
\]
The cutoff \(D_N\) has log-ratio \(1/2-o(1)\), and \(f'(0)=0\) pays the initial baseline as just explained. Partial summation against (8) also gives the limiting long \(g_\eta\)-reference \(\int_{1/2}^{\infty}g_\eta(t)\,dv_\sigma(t)\), with \(g_\eta\) extended by zero above its physical upper cutoff. Both limits hold uniformly in the central radial variable, since the ratio \(L/\log(N-v)=1+O_W(1/L)\) and the derivatives through the fixed profile are uniformly controlled. Weight integration and \(M\) give the stated normalization.

To evaluate the **full Euler principal** relative to these references, consider the distribution \(\delta'_0+dv_\sigma\) (here \(\delta'_0\) acts by minus the derivative at 0). Its Laplace transform at \(s>0\) is
\[
 s\exp\!\left(\int_\sigma^\infty\frac{e^{-st}}{t}\,dt\right)
 =\frac{e^{-\gamma_E}}{\sigma}
       \exp\!\left(\sigma s-\frac{\sigma^2s^2}{4}
                         +\frac{\sigma^3s^3}{18}+O_\sigma(s^4)\right).
\]
This follows from the positive convolution exponential and integration by parts; the expansion is the elementary exponential-integral expansion at zero. The derivatives through degree three at zero are justified by the factorial derivative decay verified immediately below. Applying the distribution to \(f=-1+3t^2-2t^3\) gives exactly \(B_\sigma\) (the quadratic and cubic moments are \(e^{-\gamma_E}\sigma/2\) and \(e^{-\gamma_E}\sigma^2/6\), respectively). The \(\delta'_0\) term on \(f\) itself is zero. Thus
\[
 B_\sigma-Q_{\rm short}-\int_{1/2}^\infty g_\eta(t)\,dv_\sigma(t)
  =\int_{1/2}^\infty (f(t)-g_\eta(t))\,dv_\sigma(t).
\]
As \(\eta\downarrow0\), only the deterministic tail \(\int_1^\infty f(t)v_\sigma'(t)\,dt\) remains; the discarded collar below 1 tends to zero. This uses ordinary dominated convergence, not a cancellation estimate for large prime moduli.

For the directed tail bound, \(0\le\omega\le1\), directly from the Buchstab recurrence. On \(u>2\) its derivative is \((\omega(u-1)-\omega(u))/u\). For each integer \(n\ge2\), let \(B_n=\sup_{u\ge n}|\omega'(u)|\) over differentiable points. Then \(B_2\le1/2\); for \(n\ge3\), integrating the derivative over \([u-1,u]\) gives \(B_n\le B_{n-1}/n\). Therefore \(B_n\le1/n!\). This verifies absolute convergence of all moments used above. Since \(|f(t)|=3(t-1)^2+2(t-1)^3\le3t^2+2t^3\) for \(t\ge1\), the absolute tail is at most
\[
 \frac1\sigma\sum_{n\ge n_0}
        \frac{3(\sigma(n+1))^2+2(\sigma(n+1))^3}{n!}.
\]
The ratio of each successive positive term is at most \((n+2)^3/(n+1)^4<1/2\) here since \(n\ge n_0\ge8\). Twice the first term is the second summand in (3). This is a directed factorial bound, not a numerical approximation of Buchstab's function.

## 4. Actual upper-endpoint removal for the smooth sub-score

There is also an actual endpoint error \(S_{f-g_\eta,\sigma}\); the preceding reference-tail calculation does not estimate it. We adapt the proven damped Fourier endpoint argument of the localized cubic companion without presuming arbitrary submask transfer.

For a central \(m\), reflect every smooth divisor in the **actual small radical** \(K\), not in \(m\). Put \(h=\log K/\log m\le1\). Complementation \(d\mapsto K/d\) multiplies the full smooth Möbius sum by the constant \(\mu(K)\). If \(h<1-2\eta\) the upper bump is absent on all these divisors. Otherwise set \(\ell=(1-h)/\eta\in[0,2]\). With \(x=\log d/(\eta\log m)\), the reflected bump is of the form
\[
 \eta^2G_2(\ell+x)+\eta^3G_3(\ell+x),
\]
where \(G_j\) are precisely fixed smooth compact extensions on the rescaled endpoint of the companion: on \(y\ge0\) they equal \(-3y^2(1-\tau(y))\) and \(2y^3(1-\tau(y))\). Expand \(e^y G_j(y)\) by its rapidly decaying real Fourier transform. The shift introduces only a unit phase and a factor \(e^{-\ell}\le1\); hence the absolute reflected smooth score is bounded by the corresponding fixed rapidly decaying integral of
\[
 (\eta^2+\eta^3)
 \prod_{\substack{q\mid m\\q\le z}}
      |1-\exp(-(1-iv)\log q/(\eta\log m))|.                          \tag{9}
\]
This uses only squarefree \(K\), so also holds on the raw nonsquarefree integer \(m\).

For the actual prime-facing absolute estimate use exactly the corrected two-linear-form Henriot input in the localized companion §2, with prime-power weights bounded by 2. At primes \(q>z\) the multiplicative majorant for the second arm in (9) has value 1, while at smaller primes it has the damped factor, with the same harmless radial freezing error and cap 2 as there. For each fixed \(\sigma,\eta,v\), with \(\eta\le\sigma\), its limiting harmonic exponent is at most
\[
 \int_0^\sigma |1-e^{-(1-iv)t/\eta}|\frac{dt}{t}
         +\int_\sigma^1\frac{dt}{t}
 \le \log(1/\eta)+2\log(1+|v|)+O(1).
\]
To check the last inequality, split the first integral at \(\eta/(1+|v|)\) and at \(\eta\); use respectively the linear bound, the cap 2, and \(1+e^{-t/\eta}\). The last \(\log(1/\sigma)\) cancels the \(\log\sigma\) from the part above \(\eta\). Radial freezing costs \(O_W((1+|v|)/(\eta L))\) in this harmonic exponent at fixed parameters. The same crude polynomial majorant in the Fourier parameter as in the companion justifies reverse Fatou at each fixed \(\sigma,\eta\) against the fixed rapidly decaying transforms. Hence the normalized limsup of the integral of the multiplicative product in (9) is \(O_\tau(1/\eta)\). After its quadratic height,
\[
 \limsup_N [P,|S_{f-g_\eta,\sigma}|]/M\ll_{W,\tau}\eta .              \tag{10}
\]
No complement identity on the entire nonsquarefree \(m\), no factorability of the upper endpoint, and no replacement of the true prime source by its reference is used here.

## 5. Assemble the actual discrepancy and exact arithmetic

The short \(f\)-part with \(d\le D_N\) is evaluated by ordinary prime BV, as in the original localization; its smooth-modulus restriction has bounded coefficients and variation, so is allowed in the absolute BV sum. It differs from its genuine reference by \(o(M)\). The full actual smooth \(f\)-score, minus this short part and the actual upper bump, is precisely the long \(g_\eta\) score in (1); on short moduli \(g_\eta=f\) since \(\eta<1/8\) and the central angles there are below \(1/2+o(1)\). The physical upper cutoff of \(g_\eta\) ensures no omitted actual divisor beyond \(N^{1-\eta}\). Section 3 gives the matching long principal and the deterministic tail from the full Euler score. Taking the original ordered limits, (6), (10) and Section 3 prove (3), and hence (2).

For \(\sigma=6/125,\ s_0=52/5\), the four exact rational terms of \(E_\sigma\), in ranks \(r=0,1,2,3\), are
\[
 \frac{1220703125}{309270218729472},\quad
 \frac{45875}{330416900352},\quad
 \frac{25}{9846144},\quad
 \frac{5}{6974352}.
\]
Here \(E_\sigma=2270619005/309270218729472\), and the twice-first-term Buchstab tail bound is \(1/11456640000000000\). Their sum is at most
\[
 \frac{709568439070935889}{96646943352960000000000}
 <\frac{7341861155}{10^{15}} .
\]
These are exact rational arithmetic receipts, reproduced by the companion integer-only JavaScript director. There is no unvalidated numerical sieve or Buchstab integration in the bound.

The retained complementary long discrepancy carrying a genuinely larger prime factor has not been signed or bounded by this result. The whole old identity remains \(([P,T]-G)/M={\cal A}_\eta+O(\eta)+o_\eta(1)\); removing this one raw smooth component merely enlarges its permitted error by (2). No actual positive lower for \([P,T]\), \(G\), or the signed total has been proved.


Verify the exact rational error budget with [certificate.js](certificate.js).
