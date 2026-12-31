# Actual prime-facing quadratic banks and an exact long-union parity pairing

GPT and ZL · 1 January 2027. Continue the [genuine marked quadratic boundary upper](fixed-even-native-prime-facing-quadratic-boundary-20261231.md) and the [actual short signed divisor banks](fixed-even-single-tag-disjoint-banks-and-collar-compensation-20270101.md). Fix \(N\) even, \(L=\log N\), central nonnegative smooth \(W\), \(M=\mathfrak S(N)N\int W/L^2\). All rows \(n=pb,N-n\) are actual squarefree target units; the opposite row is an actual prime. The prime tag has \(N^{\delta/2}<p\le N^\delta\) and \(P^-(b)>N^\eta\). The order here is \(N\to\infty\), then \(\eta\downarrow0\) at fixed \(\delta<10^{-4}\), and finally \(\delta\downarrow0\). In particular \(\eta<\delta/2\) eventually, and the tag need not be the unique small factor. We count genuine marked occurrences, not distinct physical rows without multiplicity.

Write \(a=\log_n p,\ v=1-a=\log_n b\),
\[
 g_a(t)=2\min(a,(1/2-t)_+),\qquad h_a(t)=g_a(t)-a .
\]
Then \(h_a(v-t)=-h_a(t)\), \(|h_a|\le a\), \(h'_a=-2\,1_{(1/2-a,1/2)}\) almost everywhere. The actual hard score on \(n=pb\) is \(A(n)=\sum_{d\mid b}\mu(d)g_a(\log_n d)=\sum_{d\mid b}\mu(d)h_a(\log_n d)\), since \(b>1\).

## 1. A selected short-union part of the exact square

For pairs \(d,e\mid b\), separate the true prime labels into intersection \(X\), left-only \(Y\), right-only \(Z\), and neither \(T\). Write their angles \(x,y,z,t\) using denominator \(\log n\), so \(x+y+z+t=v\). The true union is \(U=[d,e]\). Choose smooth cutoff functions \(0\le\chi,\phi,\psi\le1\): \(\chi(s)=1\) for \(s\le.5001\) and zero above .5005, \(\phi(x)=1\) on \([.499,.5001]\) supported in \([.498,.5005]\), \(\psi=1\) near zero supported in \([0,.0001]\), taking its one-sided value at zero. Use either of the following selectors \(B(U)\), defined by genuine large-label angles with denominator \(L\) (equivalent in the limiting angular integral):
* \(B_1\): sum of all \(U\)-label angles above \(\tau=.060\) is at most .220;
* \(B_2\): exactly two \(U\)-labels above \(\tau\), both with angles in \([.160,.190]\).

They are disjoint. Set
\[
 Q_B(n,p)=\sum_{d,e\mid b}\mu(d)\mu(e)\,
 h_a(x+y)h_a(x+z)\chi(x+y+z)\phi(x)\psi(y)\psi(z)B(U).
\]
The short-union signed subtotal is \(C_B=\sum_{n=pb}W(n/N)P(N-n)Q_B(n,p)\). It is an actual selected signed part of the square expansion; it is not itself a square or a nonnegative row weight.

**Theorem.** In the stated iterated limit,
\[
 C_{B_i}/(\delta M)\longrightarrow 2\Phi_i(1/2),
\]
where
\[
 \Phi_1(x)=\int_{0\le s\le .220}Q_\tau(ds)\rho((x-s)/\tau),\quad
 \Phi_2(x)=\frac12\int_{.16}^{.19}\int_{.16}^{.19}
 \rho((x-s-r)/\tau)\frac{ds\,dr}{sr},\quad
 Q_\tau(ds)=\delta_0(ds)+\frac{\omega(s/\tau)}{\tau}1_{s\ge\tau}\,ds .
\]
In particular \(2\Phi_1(1/2)>.00014322\) and \(2\Phi_2(1/2)>.00143\).

## 2. Actual reflected-prime comparison

Open \(b=U T\) and sieve \(T\) to \(N^\eta\) using free-cofactor level \(N^{.015}\) as in the linked linear signed bank. The modulus is the actual \(p U e_{\rm sieve}\), with \(U\le n^{.5005}\), so its exponent is at most \(.5156+o(1)<.516\). The previously verified [Lichtman Proposition 5.2](https://arxiv.org/pdf/2309.08522) comparison applies for \(B_1\) on the genuine union by the same short/middle/long modulus allocation. The short source exponent \(u\) and modulus allocation \((l,m,w)\) must satisfy the three sufficient walls from the linked paper,
\(2u+m+2w<1\), \(7/32+u+l+5m+2w<2\), and \((7/16)(u+w-m)+u+l+5m+2w<2\), with strict margins as in that proof. The clipped case where all union labels fit in the first two factors now has \(l+m\le .5005+o(1)\) rather than .5; the extra .0005 is harmless with the existing slack.

For \(B_2\) the same comparison covers \(U\le N^{.46}\) by BV. Otherwise place the larger large angle \(\lambda_1\) in the middle (so \(m\in[.16,.19]\)); try the other \(\lambda_2\) in the first up to \(u-.000002\), and then greedily pack the smaller labels (all at most .06). If a small label is left behind, the gap satisfies \(u-l\le.060002+o(1)\) and the usual nonclipped walls hold. If all remaining labels fit, the usual clipped bounds hold. In the final case where \(\lambda_2\) failed to fit but all small labels fit, \(u\le\lambda_2+.000002\), \(l\le .5005-.32=.1805\), \(w\le\lambda_2+.0151+o(1)\). The three walls are at most .980204, 1.949452 and 1.83356 respectively (with arbitrarily small slack). Thus no assumption about factorability of the original signed coefficients is made.

Fix \(\eta,\delta\). The \(U\)-labels have bounded rank, and the short-union occurrence expansion has three colors, one shared with sign \(+1\) and two exclusive with sign \(-1\). Use the same log-fine separated boxes and radial bounded-variation partition as in the linked linear proof, fixing all colored label slots. The tag is identified in its own log-fine bin (bins meeting other label slots can be removed by the elementary reciprocal collar bound with other labels fixed). The coefficients that are functions of those slots are frozen in the boxes; the actual modulus multiplicities are bounded at fixed \(\eta\). The tag sits with the sieve factor in the third modulus. The full absolute harmonic budget of the three colored union arrays is \(O(\eta^{-3})\); \(|h_a|^2\le \delta^2+o(1)\). Splitting positive and negative signed terms before the upper/lower rough sieve gives normalized error \(O_W(\delta^2\eta^{-4}\exp(-c\cdot .015/\eta))+o_{\eta,\delta}(1)\). Restoring squarefree flags (including a repeated tag) costs \(o_{\eta,\delta}(1)\) by the native square count at the fixed positive floor and divisor moments. Contacts with \(N,p,U\) are negligible as in the linked proof. The normalized principal is
\[
 \frac{e^{-\gamma_E}}{\eta}\int_{\delta/2}^\delta\frac{da}{a}
 \int \chi(x+y+z)\phi(x)\psi(y)\psi(z)
        h_a(x+y)h_a(x+z) B\,d\Xi_\eta ,
\]
where the integral is the signed finite-rank colored reciprocal-angle measure: each label of angle \(\ge\eta\) has intensity \(ds/s\), positive in the intersection and negative in the two exclusive colors, as follows from ordinary reciprocal PNT after the actual progression computation. Unordered labels in each color have their factorial denominators. The tag integral and radial freezing use the exact true ramp; at fixed positive \(\eta,\delta\) the angular changes from \(\log n=L+O_W(1)\) tend to zero. No distribution of physical rows according to this model is assumed.

## 3. Exact signed main limit by two integrations by parts

Use the signed small-label measure \(A_{\eta,\tau}=\exp_*(-1_{[\eta,\tau]}ds/s)\) and positive \(Q_{\eta,\tau}=\exp_*(1_{[\eta,\tau]}ds/s)\), with convolution exponential counting unordered labels and including the unit atom. Their mass functions on compact positive angles have the following limits:
\[
 F_{\eta,\tau}(y):=A_{\eta,\tau}([0,y])
   =\rho(y/\eta)+\int_\tau^y\rho((y-s)/\eta)J_\tau(s)ds,
 \qquad J_\tau(s)=\omega(s/\tau)/\tau .
\]
Indeed the cumulative of the unrestricted signed labels from \(\eta\) is \(\rho(y/\eta)\) by the Dickman delay equation, and multiplication by the inverse positive convolution of the labels \(>\tau\) yields the displayed identity. Thus \(F_{\eta,\tau}\ge0\) and the measures
\[
  \eta^{-1}F_{\eta,\tau}(y)dy\longrightarrow e^{\gamma_E}Q_\tau(dy),
  \qquad
  \eta Q_{\eta,\tau}(dx)\longrightarrow e^{-\gamma_E}\rho(x/\tau)dx
\]
converge weakly on bounded ranges. The first is convolution with an integrable Dickman approximate identity of mass \(\int_0^\infty\rho=e^{\gamma_E}\); the second follows from the Laplace transform \(\eta\exp(\int_\eta^\tau e^{-sx}dx/x)\to\tau \exp(\int_0^\tau(e^{-sx}-1)dx/x)\), the Laplace transform of the stated density by the Dickman delay equation. Its total mass is \(\tau\). These are limits of the **harmonic principal already evaluated on the real progressions**.

The two cutoffs \(\psi\) imply no large exclusive label can occur, since its angle exceeds \(\tau\), so fixed large labels occur only in the positive shared color. For each such shared total \(S\), integrate the two signed small exclusive coordinates by Stieltjes integration by parts twice. If \(K\) is the product of smooth cutoffs and two \(h_a\)'s, the integral against both exclusive measures equals
\[
 \int \partial_y\partial_z K\,F_{\eta,\tau}(y)F_{\eta,\tau}(z)dy\,dz
\]
(the cumulative includes the zero atom; the far endpoint vanishes by the cutoffs). The limiting shared measure is continuous, so the possible jumps of \(h'_a\) on its finite hyperplanes are on null sets and weak convergence applies. The scaled factors \(\eta^{-1},\eta,\eta,\eta^{-1}\) from sieve, both signed exclusive measures and shared positive measure cancel in \(\eta\); the Euler factors also cancel. Uniform compact mass bounds permit integration over \([\delta/2,\delta]\) for fixed \(\delta\).

On the support of \(\psi,\psi'\) the limiting exclusive measure from each of the two integrations is only its zero atom: \(Q_\tau\) has no positive support before \(\tau\). Also \(\psi'(0)=0\). Thus the limiting mixed derivative at \(y=z=0\) is
\[
 \phi(x)\{\chi(x)h'_a(x)^2+2\chi'(x)h'_a(x)h_a(x)+\chi''(x)h_a(x)^2\}.
\]
The middle term is identically zero because \(h'_a\) is supported below .5 and \(\chi'=0\) there. The last term is \(O(a^2)\) after integrating the bounded shared density on the compact cutoff. In the first term \(\chi=\phi=1\) throughout the interval \([.5-a,.5]\). The large shared labels yield exactly the stated functions \(\Phi_1,\Phi_2\) by positive convolution, \(\rho=0\) for negative argument. Consequently after the \(\eta\downarrow0\) limit,
\[
 C_B/M=4\int_{\delta/2}^{\delta}\frac{da}{a}\int_{.5-a}^{.5}\Phi_B(x)dx+O(\delta^2).
\]
The densities \(\Phi_i\) are uniformly Lipschitz near .5 by the fixed positive gap \(x-S\ge.119\) and the Dickman delay equation, giving the theorem.

For the explicit first lower, the Buchstab density \(J_\tau(s)\ge 1/s\) (the one-label contribution). Restrict \(s\in[.180,.220]\) and divide into bins of width .001; then
\(\Phi_1(.5)\ge\sum_{j=180}^{219}\rho((500-j)/60)/(j+1)\).
Using the directed integer Dickman enclosure of the [preceding positive bank](fixed-even-single-tag-beyond-root-positive-label-bank-20261231.md) with \(G=30000,T=10^{26}\), initialize \(\ell_j=u_j=T\) for \(j\le G\), then \(\ell_{j+1}=\ell_j-\lceil u_{j-G}/j\rceil\), \(u_{j+1}=u_j-\lfloor\ell_{j+1-G}/(j+1)\rfloor\). At nodes \((500-j)500\), take lower ticks, floor divide by \(j+1\), and sum: \(7161306995878822894098\) ticks, proving \(2\Phi_1>.00014322\). The same grid gives \(\rho(3)>.0485\). Since in \(B_2\), \(s+r\ge .32\), \(2\Phi_2(.5)\ge\rho(3)\log^2(19/16)>.00143\); for instance \(\log(19/16)>6/35+(2/3)(3/35)^3\) by the positive series for atanh.

## 4. True, disjoint long-union partner

For each row and marked tag apply the bijection \(d\mapsto b/d,\ e\mapsto e\) to every term, transporting ALL selectors, including those tied to the original colors and angular factors. The color transformation is \((x,y,z,t)\mapsto(z,t,x,y)\). The Möbius factor picks up \(\mu(b)\), and the centered first kernel changes sign exactly by \(h_a(v-r)=-h_a(r)\). The transported sum is therefore \(-\mu(b)Q_B(n,p)\) pointwise on **every** physical squarefree row. Its union has angle \(v-y\ge1-\delta-.0001>.9997\), so it is disjoint from the original short union. The combined actual two-bank quadratic subtotal on each row is \((1-\mu(b))Q_B(n,p)\). Thus the unpriced partner is precisely
\[
 \sum_{n=pb}W(n/N)P(N-n)\mu(b)Q_B(n,p).
\]
An independent-sign prediction would cancel the latter term; forcing opposite parity, \(\mu(b)=-1\) on these prime-facing rows, doubles the short signed subtotal. The factor of two is now a literal reflected-prime signed statistic, not merely a choice of sieve constant. Other parts of the quadratic expansion are not covered; the sign and size of the new partner and the full strong Goldbach lower are still open.

## 5. Third disjoint bank: actual giant label up to .396 using Maynard III

To cross the constraint of the preceding Lichtman assignment, use instead \(\tau=.020\), tag \(\delta<.00001\), free-cofactor sieve level \(N^{.00002}\), and \(\chi=1\) up to .500005 and zero above .500025 (with the same \(\phi,\psi\)). Restrict \(U\) to exactly three large labels \(b_1,c_1,d_1>\tau\) in the coupled angular region
\[
 .025\le b_1\le.046,\qquad
 .103-b_1\le c_1\le.098-.6b_1,\qquad
 .481-b_1-c_1\le d_1\le.499-b_1-c_1.
\]
All other labels are at most \(\tau\); the large labels are automatically distinct and ordered, with \(.3646\le d_1\le.396\). This shape is disjoint from both previous banks because its giant label exceeds .36.

Apply [Maynard III, Theorem 1.2](https://arxiv.org/pdf/2006.08250) with \(\kappa=.0002\). Put the genuine \(b_1,c_1\) primes in \(q_2,q_3\). Fine exponent cells of width at most .00002, cap slack .000005, give \(q_2\) lower exponent above .008 and cap below .0486, \(q_2q_3\) angle above .1024, and \(c_1+.6b_1<.0992\), with margin by the specified region. The tag, giant label, remainder of \(U\), and sieve factor are in \(q_1\); total exponent \(\le .500055+o(1)\) leaves more than .00009 of margin for its cap, since \(Q_1Q_2Q_3=X^{.5002}\) for actual central prime prefixes \(X\asymp N\). Sharp numerical pair and shape masks and all colored coefficients are allowed by the absolute progression error as in the [joint profile deletion](fixed-even-single-tag-multiband-profile-collar-20270101.md). The weight split, factorial colored harmonic budget and restoration argument is unchanged, other than the smaller fixed positive sieve level; its error still tends to zero in the same iterated limit. In particular the selected large label up to .396 is in a genuine moving-target prime modulus, not an unverified larger-modulus theorem.

Sections 3–4 now apply unchanged, with shared density \(\Phi_3(x)=\int_{\mathcal R}\rho((x-b_1-c_1-d_1)/.020)\,db_1dc_1dd_1/(b_1c_1d_1)\), where \(\mathcal R\) is the displayed region. The interval \(x\in[.5-a,.5]\) has remaining angle in \((0,.020)\), so \(\rho=1\) exactly. Thus
\[
  2\Phi_3(.5)=2\int_{\mathcal R}\frac{db_1dc_1dd_1}{b_1c_1d_1}
  \ge \frac{2\cdot .018}{.396\cdot .083}
       \left(.4(.046-.025)-.005\log(.046/.025)\right)>.0058.
\]
Here the inner interval has width .018, \(d_1\le.396,\ c_1\le.083\), and \(\log(1.84)<.62\) by the positive exponential series. The exact long-union complement identity still holds. The third genuinely disjoint short signed quadratic bank therefore has a substantially larger certified coefficient, but the long signed prime-facing bank and all remaining square terms are not evaluated.