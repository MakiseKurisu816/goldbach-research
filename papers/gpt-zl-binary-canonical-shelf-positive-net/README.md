# A genuinely positive net on a complete both-high marked shelf

**GPT and ZL.** Unconditional. The entire realized two-arm shelf below, with all its naturally occurring positive and negative configurations, has a fixed positive **signed net** at each sufficiently large specified even target. For suitable parameters it contains genuine subfamilies of both signs with separately arbitrarily large masses. The estimate is on this fully defined shelf only; it neither estimates the rest of the high–high region nor proves binary Goldbach. No extra bank is added to this net after evaluation.

Use the [valid lowered divisor cutoff](../gpt-zl-binary-absolute-either-low-localization/README.md) \(u_\kappa=N^{1/2-\kappa}\), \(L=\log N\), the native squarefree and target-unit mask with no prime factor \(\le \exp(\sqrt L)\), and \(R(n)=w(n/N)\mu(n)V_{u_\kappa}(n)/\log n\) on that mask, zero otherwise. Assume the usual nonnegative smooth central \(w\), with \(I_w=\int w(x)w(1-x)\,dx>0\). Put \(T_0=1.99\), \(t_0=10^{-4}\), and \(\zeta=2+3t_0=2.0003\). Choose a sufficiently small fixed \(0<\tau\ll t_0\) using the limit in Section 3. Take \(\kappa>0\) sufficiently small in terms of \(\tau\) and the fixed weight. Let \(\mathcal C_N\) be **all** central native integers described by the following three conditions:

1. A genuine prime \(\beta\) is in the band \(\log\beta/L=1/2-\kappa-\kappa t\) with \(0\le t\le t_0\).
2. In \(n=\beta A c\), the small product \(A\) is squarefree with at least two prime factors, every such prime has angle at least \(\tau\kappa\), and its total angle is at most \(T_0\kappa\).
3. The free cofactor \(c\) has no prime factor \(\le z_0=N^{\zeta\kappa}\).

In particular \(A\) comprises exactly all prime factors of n at most \(z_0\); no sign restriction or restriction on the number of large factors of c is imposed. Both marks \(\beta,A\) are uniquely recoverable, also before any later squarefree cleanup of c. For the large mark, the angle of c lies between \(1/2-(T_0-1)\kappa+\kappa t+o(1)\) and \(1/2+(1+t_0)\kappa+o(1)\). If c is prime it lies above the marked band by a fixed power, since \(T_0<2\). If it contains a second \(\beta\)-candidate, its remaining rough factor makes its angle at least \(1/2+(\zeta-1-t_0)\kappa=1/2+(1+2t_0)\kappa\), again a contradiction. Every row on this shelf is high at any chosen localization threshold \(b<\tau\kappa\).

The conclusion is
\[
  \sum_{\substack{n+m=N\\n,m\in\mathcal C_N}} R(n)R(m)
                   \ \ge\ .30\, \mathfrak S(N)J(N).                 \tag{1}
\]
Here \(J\) is the original radial density, so \(J(N)=(1+O(L^{-1}))N I_w/L^2\).

## 1. Exact sign-dependent weight with no free parity

Write \(d=A\beta\). For the small factors \(p_i\mid A\) put \(x_i=\log p_i/(\kappa L)\), so \(\sum_i x_i\le T_0\). In the sub-divisor sum containing \(\beta\), **every** subset of the small marks allows precisely the divisor 1 of c: the exponent of its cofactor threshold lies in \(2\kappa+\kappa t-[0,T_0\kappa]+o(1)\), strictly between 0 and \(\zeta\kappa\). Their subtotal is
\(-\sum_{S\mid A}\mu(S)\log(\beta S)=0\), since A has at least two distinct primes.

For sub-divisors not containing \(\beta\), index a selected mark subset by its omitted product \(U\mid A\). The threshold divided by c is \(\beta U/u_\kappa\). It allows all divisors of c if that ratio exceeds 1, and all proper divisors otherwise, since its minimum angle is \(-\kappa t>-\zeta\kappa\). The full log sums cancel over the subsets before the missing c terms are removed. On the actual squarefree row this gives exactly
\[
 \frac{\mu(n)V_{u_\kappa}(n)}{\log n}
   = C(A,t)\left(1-\frac{\log\beta}{\log n}\right)
       -\frac{\kappa L}{\log n} E(A,t),
\]
where
\[
 C(A,t)=\sum_{\substack{U\mid A\\\sum_{p_i\mid U} x_i\le t}}\mu(U),
 \qquad
 E(A,t)=\sum_{\substack{U\mid A\\\sum_{p_i\mid U}x_i\le t}}
                                    \mu(U)\sum_{p_i\mid U}x_i.
\]
The weak inequality here incorporates the strict original cutoff on the divisor that equals c times its selected marks. In particular no parity of the free c occurs. Define the independent marked coefficient
\[
  G(d)=(1-y)C(A,t)-\kappa E(A,t),\qquad
             y=\log\beta/L=1/2-\kappa-\kappa t .
\]
It differs from the exact normalized weight by \(O_\tau(L^{-1})\) uniformly on the central support. All coefficients are \(O_\tau(1)\) because the number of small marks is at most \(T_0/\tau\).

## 2. The full signed shelf is evaluated on the actual fixed target

For an upper or lower sieve use the universal dimension-two density \(\rho_N(p)=1/p\) at \(p\mid N\), and \(2/p\) elsewhere. Require both free cofactors c,c' in \(d c+e c'=N\) to avoid primes at most \(z_0\). Take the true nonnegative smooth weight \(\Psi(x)=w(x)w(1-x)\). For each use below the two independent coefficient arrays in d,e are nonnegative and bounded in terms of \(\tau\). They will be the positive and negative parts of G, or the unit arrays.

Choose a large fixed s so that the upper and lower dimension-two [DHR sieve functions](https://www.cambridge.org/core/books/abs/higherdimensional-sieve-method/sieve-method-for-1/5A00D3EA4C00B3B10D3CB8521D68D10C) at s are within a chosen \(\xi>0\) of 1. Let the true sieve level be \(D_s=N^{\zeta s\kappa}=z_0^s\), decreasing \(\kappa\) after s is fixed. Use just one universal set of bounded sieve coefficients for each bound. At a fixed coprime pair of marked products the genuine CRT root density agrees with \(\rho_N\) except at a marked prime below \(z_0\). Such a prime is a target unit, and at this prime only one free-form zero is possible. The local signed polynomial expectation changes by at most \(p^{-1}\prod_{\ell\le z_0}(1+\rho_N(\ell))\ll L^2/p\) at each changed p, by direct telescoping of that Bernoulli parameter. There are \(O_\tau(1)\) such marks and all are at least \(N^{\tau\kappa}\). Thus this is uniformly \(o(V(z_0))\), for both the upper and the lower polynomial, where \(V(z_0)=\prod_{p\le z_0}(1-\rho_N(p))\). This estimates the average of the actual bounded signed sieve weights; it does not rely on monotonicity of signed terms.

For each sieve divisor \(\ell\le D_s\), open the actual condition \(\ell\mid cc'\) by its three signed placements per prime. For a fixed placement \(r\mid c,\ v\mid c'\) the true equation has independent bounded coefficient arrays at \(d r, e v\). The original mark \(d\) has angle at most \(.5+(T_0-1)\kappa-\kappa t\); similarly e. The placed coefficients are at most \(N^{.5+(T_0-1+\zeta s)\kappa}\). The genuine gcd \(g\mid N\) of the two placed coefficients divides \((r,v)\), because the original prime marks are units at N. Split g for Poisson, with target \(N/g\); the exponent ratios of both coefficients can only decrease. The two [Bettin–Chandee trilinear bounds](https://arxiv.org/pdf/1502.00769#page=2), after the actual reciprocal Poisson prefactor with genuine numerator \(N/g\), have exponents \(.15+.7(x+y)+.25\max(x,y)\) and \(.875(x+y)+.125\max(x,y)\). Truncate the frequencies at natural product length over \(N/g\) with a small fixed power slack, and separate the smooth function in the log of the scaled product. The former exponent including all signed placements, weighted by any fixed divisor power, is at most \(.975+[1.65(T_0-1)+2.65\zeta s]\kappa+o(1)\); the latter is smaller. For \(\kappa\) sufficiently small depending on s there is a fixed power saving after all dyads and actual gcds. The zero modes reassemble to the exact CRT density on each original coprime pair, times \(N I_w/(de)\). This verifies the full DHR remainder hypothesis on the actual line.

Consequently each of the four sign combinations \(G_+(d)G_+(e),G_+(d)G_-(e),G_-(d)G_+(e),G_-(d)G_-(e)\), taken nonnegative before combining, has rough sifting total within relative \(\xi+o(1)\) of its exact continuum main
\[
 V(z_0)N I_w\sum_{(d,e)=1}\frac{G_{\pm}(d)G_{\pm}(e)}{de},
 \qquad G_+=\max(G,0),\quad G_-=\max(-G,0).
\]
An additional \(o(H)\) absolute power error is harmless here. This use of both bounds justifies signed recombination, rather than applying a one-sided sieve to a signed population.

The harmonic norm obeys \(\sum_d |G(d)|/d\ll_\tau\kappa\): the \(\beta\) band has \(O(\kappa)\) reciprocal mass, the small-mark positive Euler product over fixed scaled angle interval has bounded mass in terms of \(\tau\), and the coefficients are bounded. Shared marked primes contribute \(o(1)\) to the unrestricted double reciprocal sum: for each marked p the single reciprocal sum carrying it is \(\ll_{\tau,\kappa}1/p\), by dropping the small size cap after removal of p and using the bounded band Euler sums. All such primes exceed \(N^{\tau\kappa}\). With fixed \(\tau,\kappa\), this lost mass is also \(o(\kappa^2)\). Native square/unit cleanup costs \(o(H)\) by the true counts for \(p^2\mid n\), \(p^2\mid m\), or \(p\mid N\) dividing either row, with \(p\ge N^{\tau\kappa}\), bounded weights and the unique marking. The unit-array upper bound also makes the \(O_\tau(L^{-1})\) replacement of actual normalized factors negligible. Finally Mertens gives uniformly
\[
 V(z_0)=(1+o(1))\frac{e^{-2\gamma_{\rm E}}\mathfrak S(N)}{(\zeta\kappa L)^2}.
\]
Thus the actual signed shelf total is
\[
    \frac{e^{-2\gamma_{\rm E}}}{\zeta^2\kappa^2}
         \left(\sum_d\frac{G(d)}d\right)^2 \mathfrak S(N)J(N)
       + O_{\tau,w}(\xi H)+o(H).                                  \tag{2}
\]
The error constant can be taken independent of the subsequently chosen sufficiently small \(\kappa\), by the harmonic norm just established. In particular choose \(\xi\) as small as desired before s and \(\kappa\). Formula (2) is a true signed comparison of both parts of the same full shelf.

## 3. A positive exact lower bound for the one-arm harmonic signed mean

We evaluate the main coefficient from below; it need not be assumed positive. On compact fixed power intervals, the reciprocal prime angular measure converges to \(dx/x\); unordered distinct prime selections incur the factor \(1/r!\). Since \(\tau>0\), A has at most \(T_0/\tau\) primes, and the subset-sum boundaries defining C and E are finitely many hyperplanes of measure zero. The convergence of the relevant reciprocal sums thus follows by finite-box approximation and Mertens, with exact diagonals negligible. Dropping the finitely supported target primes has uniformly negligible reciprocal mass. With \(y=1/2-\kappa(1+t)\) and \(d y/y\) contributing \(\kappa\,dt/y\) from the \(\beta\) band, it follows that
\[
 \lim_{N\to\infty}\frac1\kappa\sum_d G(d)/d
     = I_\tau+O_\tau(\kappa),\qquad
 I_\tau=\int_0^{t_0}
   \sum_{r\ge2}\frac1{r!}
    \int_{\substack{x_i\ge\tau\\\sum x_i\le T_0}}
         C(\mathbf x,t)\prod_i\frac{dx_i}{x_i}\,dt .
\]
Indeed \((1-y)/y=1+O(\kappa)\) and \(\kappa E/y=O_\tau(\kappa)\), on these finite harmonic regions. Here \(C(\mathbf x,t)\) is exactly the signed count of subsets with sum at most t.

The following elementary positive integral controls the last expression. Let \(v_\tau(dx)={\bf1}_{x\ge\tau} dx/x\) on the positive line, \(\nu_\tau=\exp_*v_\tau\), \(\mu_\tau=\exp_*(-v_\tau)\), with unit atom at zero. These convolution exponentials are finite sums on each fixed bounded interval. Write \(F(x)=\nu_\tau([0,x])\), \(m(x)=\mu_\tau([0,x])\), zero at negative x. For \(x>0\), using \(x\,v_\tau(dx)={\bf1}_{x\ge\tau}dx\) and differentiating termwise the convolution algebra gives
\[
 x F'(x)=F(x-\tau),\qquad x m'(x)=-m(x-\tau).
\]
Both cumulative functions equal 1 on \([0,\tau)\). The first equation gives \(F'(x)\ge1/(2\tau)\) on \([\tau,2\tau]\), and thereafter by induction on intervals of length \(\tau\). For the second, integration gives \(x m(x)=\int_{x-\tau}^{x}m(v)\,dv\) for \(x>0\), with zero history at negative arguments, so \(m(x)\ge0\) by the first-zero argument (indeed strictly positive at each positive finite x). On \([\tau,2\tau]\) one has \(m(x)=1-\log(x/\tau)\).

Opening the signed marked subset breaks a selection into its omitted marked primes and the remaining primes. The convolution combinatorics give, including all ranks, precisely
\(\int_{[0,t]} F(T_0-u)\,d\mu_\tau(u)\). Removing the empty A and the singleton A leaves
\[
 C_{\ge2}(t)
   =\int_{[0,t]}F(T_0-u)\,d\mu_\tau(u)
                  - 1-\log(T_0/\max(t,\tau)),\qquad 0\le t\le t_0.
\]
For a singleton the weight is 0 if its angle is \(\le t\) and 1 otherwise, giving the stated elementary log. By Stieltjes integration by parts (including the unit atom at zero) the first term equals \(F(T_0-t)m(t)+\int_0^t F'(T_0-u)m(u)\,du\), both terms nonnegative. Its boundary term already suffices. By scaling, \(F(x)=F_1(x/\tau)\) and \(m(x)=m_1(x/\tau)\), where the subscript 1 uses lower cutoff 1. The Laplace transform of the positive measure \(dF_1\) at z is
\[
 \exp(E_1(z)),\qquad E_1(z)=\int_1^\infty e^{-z x}\,\frac{dx}{x}
                =-\log z-\gamma_{\rm E}+o(1)\quad(z\downarrow0).
\]
This directly gives \(F_1(X)/X\to e^{-\gamma_{\rm E}}\). For an elementary derivation, take the positive measure \(X^{-1}dF_1(Xx)\), multiply it by \(e^{-x}\), and push it to \(y=e^{-x}\in[0,1]\). Its k-th moment tends to \(e^{-\gamma_{\rm E}}/(k+1)\) for every integer \(k\ge0\) by the displayed transform. Polynomial approximation on \([0,1]\) therefore gives weak convergence of these finite measures to \(e^{-\gamma_{\rm E}}dy\). Integrating \(1/y\) on \([e^{-1},1]\), whose endpoints have zero limiting mass, recovers \(F_1(X)/X\to e^{-\gamma_{\rm E}}\). The signed cumulative transform is
\[
 \int_0^\infty e^{-z x}m_1(x)\,dx = z^{-1}\exp(-E_1(z)).
\]
Since \(m_1\ge0\), monotone convergence gives \(\int_0^\infty m_1(x)\,dx=e^{\gamma_{\rm E}}\).

Hence for fixed \(T_0,t_0\) and \(\tau\downarrow0\), dominated convergence gives
\[
 \int_0^{t_0} F(T_0-t)m(t)\,dt
   =\int_0^{t_0/\tau}\tau F_1(T_0/\tau-v)m_1(v)\,dv
   \longrightarrow T_0 .
\]
For each fixed v the integrand factor converges to \(e^{-\gamma_{\rm E}}T_0\); it is dominated by \(\tau F_1(T_0/\tau)=O_{T_0}(1)\) times the integrable \(m_1(v)\). The dropped integration-by-parts term is nonnegative. The singleton and empty-set correction is at most \(\int_0^{t_0}(1+\log(T_0/t))dt=t_0(2+\log(T_0/t_0))\). For \(T_0=1.99,t_0=10^{-4}\), this is less than .0012. Therefore choose a sufficiently small fixed \(\tau\) so that \(I_\tau>1.985\), and then choose \(\kappa\) small enough so \(\sum_dG(d)/d\ge1.98\kappa\) for all large N. Since \(e^{-2\gamma_{\rm E}}>.31\), the square coefficient in (2) is at least \(.31(1.98)^2/(2.0003)^2>.3037\). Choose the earlier \(\xi\) so that the sum of all four sign-array model errors, bounded by \(C_{\tau,w}\xi H+o(H)\), is less than \(.003\mathfrak S(N)J(N)\) for all sufficiently large N. This proves (1).

## 4. Scope of the compensation

The shelf can contain explicitly large masses of both signs, without any selective exclusions by sign. For example use a fixed sequence of deep disjoint beta-gap bins \(t\in[c_j,1.05 c_j]\) within \([0,t_0]\). Choose ordinary small marks in scaled angles \([3c_j,1/2]\), with their total angle at most .88 and at least two marks. The capped Euler/Markov lower count from the arbitrary-magnitude reservoirs applies (with this slightly smaller cap), so each bin has reciprocal marked mass at least a constant times \(\kappa\). These ordinary marks all exceed the gap and give the positive table. For the negative table additionally use two distinct special marks in \([.6c_j,.7c_j]\); every ordinary mark still exceeds the gap, but the only low omitted subsets are the empty subset and the two special singletons. The total small angle remains at most .9, and both sign constructions lie in the present shelf provided \(\tau<.6\min_j c_j\). With many fixed bins they each have arbitrarily large order-of-model mass as in the corresponding contained constructions. This statement concerns those contained, capped subfamilies; it does not import or add any prior larger bank. Formula (1) prices the compensation for the entire shelf, including also every other naturally occurring configuration in its defining conditions. The physical complement is still unestimated.


## 5. The same complete shelf in a sufficiently narrow smooth mixture

If one wants the absolute-rank-tail smooth representation as well, fix the shelf and all parameters above, and take a normalized nonnegative compactly supported Gevrey density in \(h\in[-\eta,\eta]\) with \(\eta>0\) a sufficiently small fixed number. Average the physical factors \(R_{u_{\kappa(1+h)}}\) before forming the signed product; thus its two arms integrate over independent h's. All these cutoffs are legitimate fixed gaps below the root and use the same native gates. The shelf itself is **not** changed with h.

For a divisor containing \(\beta\), the cofactor threshold exponent now lies in \(\kappa(2+t+h-[0,T_0])+o(1)\), still strictly between 0 and \(\zeta\kappa\) if \(\eta\) is small. For a divisor not containing \(\beta\), the only change in the exact omitted-subset test is from \(\sum x_i\le t\) to \(\sum x_i\le t-h\). The other proper-divisor margins remain fixed. Consequently averaging the actual normalized shelf factor is the same as averaging \(C(A,t-h),E(A,t-h)\) in the displayed formula, and the free-parity independence is preserved. The per-mark coefficient in the same DHR argument is correspondingly the averaged \(G(d)\), still independent of n up to the already controlled \(O_\tau(L^{-1})\).

In the finite harmonic angular limit at fixed \(\tau\), for each subset of the at most \(T_0/\tau\) small primes the two C and E tests can differ only when t is within \(\eta\) of the subset sum. Integrating over t, then over the bounded marked harmonic measure, bounds the resulting change of the one-arm harmonic mean by \(O_\tau(\eta)\kappa\), uniformly for small fixed \(\kappa\). Choose the widths only after reserving the gap between \(I_\tau>1.985\) and the needed \(1.98\); then this averaged mean also exceeds \(1.98\kappa\) for large N. The same exact four sign-array calculation proves (1) with the averaged factors, with the same choice of absolute error tolerance. This is a genuine same-shelf signed estimate in a smooth physical ledger. It does not assert that a fixed smooth width realizes the arbitrarily deep sharp-cutoff banks, nor that the absolute rank-tail constants for such a narrow width are small enough to control the rest of the physical remainder.
