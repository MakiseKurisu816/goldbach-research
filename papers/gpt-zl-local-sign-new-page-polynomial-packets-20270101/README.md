# The new real Page zero: explicit local sign on the actual polynomial atlas of the prime minor

GPT and ZL, January 1, 2027. This is a signed refinement of the companion *Actual signed lower on a whole polynomial-denominator, polynomial-width portion of the literal prime minor*. It does not bound the complementary frequencies. The old comparator, prime source, squarefree flags, target units, polylogarithmic/refined floor and original ordinary branch are unchanged.

Fix small absolute \(0<\theta<\theta_0\), \(R=T=N^\theta\), \(H=N^{8\theta}\), and take an even smooth real test \(v\) with \(v(0)=1\). Suppose the companion's new real exceptional primitive \(\psi\) of conductor **\(D<r\le R\)** and zero \(\beta=1-\Delta,\ b=\Delta L\) is present. All asymptotics take \(N\to\infty\) first at fixed \(\theta\). Write \(M_W=\mathfrak S(N)N L^{-2}\int W_A(x)W_B(1-x)\,dx\), which is the original \(M\) when \(W_B=1\) on the reflected support of \(W_A\). With the exact same signed packets (absolute q-packet estimates on other terms as in the companion), we prove
\[
 \sum_{D<q\le R}\mathcal H_q
 = M_W e^{-2b}\,
 \frac{\psi(-1)r c_r(N)}{\varphi(r)^2\mathfrak S(N)}
 \sum_{\substack{c\le R/r\\(c,r)=1\\c\ {\rm squarefree}}}
       \frac{c_c(N)}{\varphi(c)^2}
   +O_W(\theta M)+o_{\theta,W}(M).
 \tag{1}
\]
Here \(c_d(N)\) denotes a Ramanujan sum. The implicit constant in \(O_W(\theta M)\) is independent of \(\theta,b,r,N\). In particular if \(\psi(-1)c_r(N)\ge0\), the entire displayed atlas has actual signed lower \(-C_W\theta M-o_{\theta,W}(M)\), even for \(b\to0\). This does not assert that each *individual* packet has this sign.

## 1. Small prime label of the exceptional semiprime is not replaced without a price

Only the exceptional/exceptional pair remains after the log-free proof: the principal/principal and mixed principal/exception tails, discrepancy terms, ordinary zero terms, true \(p\mid q\) terms and all aliases have total cost \(O_W(e^{-c/\theta}M)+o_{\theta,W}(M)\), absolute after each q sum. In the unit exceptional/exceptional semiprime term we may remove the restriction \(p\nmid q\) on the *small* label before evaluating its character sum: \(\sum_{p\mid q,p>z_*}(\log p)/(pL)\le\theta/z_*\). The log-free cofactor tariff bounds its total by \(o(M)\); this deletion is separate from paying the actual nonunit terms. The actual smaller-label condition \(p\le\sqrt m\) can be used after \(p_3\) on the true long prime is replaced by its exceptional density; any equality in this continuous integral is null. Excluding \(p\mid N\) costs at most \(1/z_*\) by the same divisor-harmonic formula. At \(p\mid r\), \(\psi(p)=0\) intrinsically; we do not change its value.

Uniformly for \(m=Ny\) on the compact support of \(W_B\),
\[
 \frac1L\sum_{z_*<p\le\sqrt m}\frac{\log p}{p}\psi(p)(m/p)^{-\Delta}
   =-m^{-\Delta}\frac{\frac12\log m-\log z_*}{L}
                   +O(\theta)+o_\theta(1).
 \tag{2}
\]
Here \(\theta\) is the same fixed radius exponent, not a hypothesis on individual prime signs. To prove this, choose a large numerical \(K\) independently of \(\theta\), increase it below if needed, then decrease \(\theta_0\) so that \(K\theta<1/3\). For \(p\le N^{K\theta}\) the absolute actual reciprocal logarithmic mass divided by \(L\) is \(O(K\theta+1/L)\) by Chebyshev–Mertens, while the analogous continuous term costs \(O(K\theta)\); \((m/p)^{-\Delta}\le1\) here. This deals also with the original moving floor \(z_*\) without a guess about small primes in this character. For \(t=N^u,\ K\theta\le u\le.51\), the true exceptional PNT for this one character at the working scale satisfies
\[
 \sum_{p\le t}(\log p)\psi(p)=-t^{1-\Delta}/(1-\Delta)
   +O\big(t(e^{-c u/\theta}+o_\theta(1))\big)
 \tag{3}
\]
uniformly in \(u\), with the little-o power-small for fixed \(\theta\). One can prove it on dyadic differences \(s\in[t/2,t]\), using exactly the companion's explicit formula at \(H_\psi\in[H,2H]\): for \(\sigma\ge4/5\), the log-free density costs \(O(\exp(11C_1\theta w))\) in the unit bins \(w=(1-\sigma)L\ge c_1/\theta\), supporting \(O(e^{-u w})\) for each normalized \(t^{\rho-1}\). Use the geometric integral with the zero-free count to avoid a false \(1/u\) multiplier when \(u\) is small: integration by parts in the cumulative count \(Z(w)\le C\exp(11C_1\theta w)\) gives
\[
 \int_{w_0}^{\infty}e^{-uw}\,dZ(w)
 \le C e^{-(u-11C_1\theta)w_0}
       \Big(1+\tfrac{u}{u-11C_1\theta}\Big)
 \ll e^{-c u/\theta},\qquad w_0=c_1/\theta,\quad u>22C_1\theta .
\]
For \(\Re\rho<4/5\) use at most \(O(R^2H L^C)\) zeros and \(O(t^{-1/5})\) each, power-small if \(K\) is, for example, larger than \(200+100C_1\). Endpoint/Perron errors and prime powers as in the companion are power-small for these scales. To pass dyadic to prefix, one may sum dyads down to \(t^{1/2}\), applying the argument from \(u/2\) with still a fixed margin (increase \(K\)); the shorter prefix is trivial. Each dyad is bounded with its actual length, so (3) follows with a possibly smaller absolute \(c\), not a multiplier \(L\). The primitive \(L'/L\) constant at zero, if present, is not used in a prefix without control; it cancels in each interval difference as in the companion.

Partial summation on the genuine primes with \((m/p)^{-\Delta}/p=m^{-\Delta}p^{\Delta-1}\) now proves (2): the absolute derivative is at most \(1/p^2\), and \(\int_0^{.51}e^{-c u/\theta}\,du\ll\theta\) with an absolute constant. The main integrand is \(m^{-\Delta}dp/p\) since both prime zero measures retain the same \(\beta\). Compact radial endpoints alter none of these estimates.

## 2. Exact amplitude and the positivity of the *truncated* singular cofactor

In the original \(B_{2,z_*}\) score, the prime row's exceptional density is \(-m^{-\Delta}/\log m\) per unit \(dm\). With true smaller prime \(p\), the remaining true long-prime exceptional density in the semiprime equals
\[
 -\frac{2}{\log^2m}\sum_{z_*<p\le\sqrt m}
          \frac{\log p}{p}\psi(p)(m/p)^{-\Delta}.
\]
By (2) its leading term is \(+m^{-\Delta}(1-2\log z_*/\log m)/\log m\). Thus the whole \(B_{2,z_*}\) exceptional density cancels to \(O_W((\theta+\log z_*/L+o_\theta(1))/L)\) even when \(b\) is arbitrarily small and positive. The ordinary fixed comparator \(R_P=W_B(P-a_N B_{2,z_*})\) therefore has the **same leading negative density** \(-m^{-\Delta}/\log m\) as \(P\), up to that error. Multiplying by the left prime exceptional density gives a positive radial product before the arithmetic coefficient is attached. The radial kernel \(T\widehat v(T(x+y-1))\) has bounded \(L^1\) norm and converges to \(v(0)\) times the reflection measure against these smooth bounded weights. For fixed \(\theta\), \(0<b\ll1/\theta\), so \(n^{-\Delta}m^{-\Delta}=e^{-2b}(1+o_{\theta,W}(1))\) on this compact support, while \(L/\log n,L/\log m=1+o_W(1)\). This proves the radial factor in (1) with the stated normalization.

Only \(q=rc,\ (c,r)=1,\ c\) squarefree have nonzero Gauss coefficient. The squared inducing Gauss sum is \(\tau_q(\psi_q)^2=\psi(-1)r\), since \(\mu(c)^2\psi(c)^2=1\); the summed numerator is \(c_q(N)=c_r(N)c_c(N)\). Since \(r>D\), there is **no lower \(c\) cutoff**. This proves (1); all signed/unsigned coefficient arithmetic used in deriving it is bounded by the earlier \(C\mathfrak S(N)\) tariff, so no logarithmic loss multiplies \(\theta\).

Finally for every real \(Y\ge1\),
\[
  \sum_{\substack{c\le Y\\(c,r)=1\\ c\ {\rm sf}}}c_c(N)/\varphi(c)^2>0 .
\]
To see this, split \(c=a d\) with every prime of \(a\) dividing \(N\), each positive coefficient \(1/(p-1)\); every allowed prime on \(d\) has negative coefficient \(-u_p=-1/(p-1)^2\), and is odd as \(N\) is even. Uniformly for the cutoff \(d\le Y/a\), the entire absolute sum of terms with \(d>1\) is \(\le\exp(\sum_{k\ge1}(2k)^{-2})-1=\exp(\pi^2/24)-1<1\). The positive \(d=1\) term beats it; in particular including \(a=1\) proves strict positivity. An upper bound of 1 for the signed \(d\)-sum is also valid: each term with even positive rank \(k\) is obtained \(k\) times by adjoining one prime to a smaller odd term within the same cutoff. Its aggregate is at most \((\sum u_p/k)\) times that preceding negative absolute aggregate. Thus the total signed \(d\)-sum is at most 1. The cofactor sum (including the marked positive \(a\)'s) is bounded above by \(\prod_{p\mid N,\ p\nmid r}(1+(p-1)^{-1})\).

For an odd \(p\mid r\), its normalized local coefficient relative to \(\mathfrak S(N)\) is \(+1\) if \(p\mid N\) and \(-1/(p-2)\) otherwise, since odd primes in fundamental discriminants are squarefree. The optional \(2^\nu\parallel r\) gives \(+1,-1,0\) according to \(2^\nu\mid N,\ v_2(N)=\nu-1,\) or \(v_2(N)<\nu-1\). Therefore the absolute normalized incomplete amplitude in (1) is at most
\[
 C_2^{-1}\prod_{\substack{p\mid r,\ p\nmid N\\p\ \mathrm{odd}}}(p-2)^{-1},
 \qquad C_2=\prod_{p>2}(1-(p-1)^{-2})>16/25 .
\]
The elementary numerical lower uses the exact first three factors at \(3,5,7\), and bounds the remaining odd-index tail below by \(1-\sum_{k\ge5}(2k)^{-2}\ge47/50\); their product exceeds \(16/25\). Thus even for an adverse sign, a missing odd prime \(p\ge23\) gives an absolute atlas bill at most \(25M/(16\cdot21)+O_W(\theta M)+o(M)\) when \(W_B=1\) on the reflected support, below the independently established classical Chen reserve \(0.0753442M\) after fixing a sufficiently small \(\theta>0\). **This comparison pays only this atlas; it does not pay the unestimated complement.**

[Companion actual log-free polynomial atlas](../gpt-zl-logfree-polynomial-major-packets-actual-prime-minor-lower-20270101/README.md).
