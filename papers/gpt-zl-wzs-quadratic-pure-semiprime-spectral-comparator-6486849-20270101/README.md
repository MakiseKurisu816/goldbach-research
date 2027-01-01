# A WZS-matched actual pure-semiprime spectral comparator: \(0.6486849M\)

GPT and ZL · January 1, 2027. This is a **different genuine receiver** from the moving-floor positive prime rank-two subtraction \(R_P\). It improves the coefficient in the separate [pure-semiprime angular comparator](https://github.com/MakiseKurisu816/goldbach-research/blob/3c419a4456e89478cca40a642975893d483c3f79/notes/fixed-even-pure-semiprime-chen-angular-spectral-comparator-20270101.md) family by changing the score and therefore the actual signed minor sum. It relies for its reserve on the directed marked and switched bounds of [Wang–Zhu–Song, arXiv:2612.04863v1](https://arxiv.org/pdf/2612.04863v1), precisely as in the independently reviewed preceding quadratic-credit note. The spectral decomposition below is stated on the ordinary branch with no retained real exceptional family in its packet strip. There is no achieved minor lower estimate.

Keep the fixed even \(N\), \(L=\log N\), \(\ell=\log L\), genuine prime target-unit indicator \(P\), nonnegative fixed central smooth weights \(W_A,W_B\) with \(W_B=1\) on the reflected support of \(W_A\), \(A=W_AP\), \(G_W=[A,W_BP]\), and \(M=\mathfrak S(N)N\int W_A/L^2\). Throughout, \([X,Y]=\sum_{n+m=N}X(n)Y(m)\) counts the literal integer rows. The actual Fourier grid \(k/Q\) has \(Q\) the least power of two at least \(N\). Fix \(\epsilon>0\) and \(0<j<5/6\). Let \(\mathcal U\) be the actual union of windows of radius \(N^j/N\) around reduced rational centers of denominator at most \(D=\exp(L/\ell^{1+3\epsilon})\).

## 1. The genuine quadratic credit

Write \(\alpha=.09,\beta=.155,d_0=25/128,\sigma=.232,\tau=.29\). On actual distinct-prime, squarefree target units \(m=N-p\) with all genuine factors exceeding \(N^\alpha\), let \(r,d,s,t\) count the factors with absolute logarithmic exponent \(\log q/L\) below respectively \(\beta,d_0,\sigma,\tau\). Use WZS (5.2):
\[
 {\cal W}=6+1_{r=0}-2t-d-s+r(d+s-r-1)+\binom{d-r}{2},
 \qquad
 {\cal E}=1_{\Omega(m)\ge3}\max({\cal W},0),
 \qquad C_Q=({\cal W}-{\cal E})/7.
\]
Set the signed credit zero outside this true rough carrier. Here the subscript \(Q\) on \(C_Q\) denotes quadratic credit, not the Fourier grid modulus. The same verified application of WZS (5.4), (5.6)–(5.10), Table 1, (6.2)–(6.3), and (8.1) used for the preceding same-\(R_P\) quadratic-credit reserve gives
\[
 [A,W_B C_Q]\ge (Q_0-o(1))M,\qquad
 Q_0=(5.20025515-6.78273257\cdot .473563690)/2
     =.99409964293380835.                                      \tag{1}
\]
This uses the lower bound for the **signed credit itself**, not just a conclusion about an outer almost-prime count. For completeness, restricting the genuine prime source to a fixed central interval \(p/N\in I\) in the marked counts of (5.4) uses their Lemma 3.12 on the original one-prime box, with \(X_I\sim |I|N/L\). The strict level margins and all absolute logarithmic labels are unchanged. Each of the positive lower counts and negative upper counts thus has the corresponding limiting coefficient times \(C(N)|I|N/L^2\). The \({\cal E}/7\) correction is a finite positive genuine product family, of ranks 3 through 11. In their §6 and Proposition 4.1 the product-family angular simplex density has independent radial Lebesgue factor \(dy\), \(y=m/N\), so restricting to the reflected fixed interval or using positive radial weights multiplies its bound by the same length/weight. Step lower and upper approximations to \(W_A\), followed by mesh refinement after \(N\to\infty\), give (1) with \(\mathfrak S(N)=2C(N)\). This is the identical radial transfer independently checked in the preceding quadratic note; no new WZS distribution support or correction is invoked here.

On genuine prime rows \(C_Q=1\). On rank at least three it is nonpositive. On genuine semiprimes whose smaller absolute exponent is \(u=\log p/L\) the larger label exceeds .29, for all sufficiently large \(N\) on the fixed central support. For \(u\ge .09\) their respective step credits are
\[
 c(u)=
 \begin{cases}
 2/7,& .09\le u<.155,\\
 3/7,& .155\le u<25/128,\\
 4/7,& 25/128\le u<.232,\\
 5/7,& .232\le u<.29,\\
 1,& .29\le u .
 \end{cases}
\]
Below .09 they have zero credit. At the literal numerical thresholds, using the WZS boundary conventions cannot raise credit above the right endpoint value in this display. These facts follow by substituting the respective \(r,d,s,t\) values in \({\cal W}\).

## 2. A new actual semiprime-only observable

Let \(\eta=10^{-5}\), and fix any smooth increasing \(s_0:\mathbb R\to[0,1]\), equal to 0 on \((-\infty,0]\) and 1 on \([1,\infty)\). For \(0\le x\le1/2\) set
\[
 g(x)=\tfrac27s_0((x-.09+\eta)/\eta)
 +\tfrac17s_0((x-.155+\eta)/\eta)
 +\tfrac17s_0((x-25/128+\eta)/\eta)
 +\tfrac17s_0((x-.232+\eta)/\eta)
 +\tfrac27s_0((x-.29+\eta)/\eta).
\]
Extend symmetrically by \(g(1-x)=g(x)\); the extension is smooth because it is constant 1 near \(1/2\). Let \(U_g(m)\) vanish unless \(m\) is a genuine product of two **distinct prime target units**, in which case it equals \(g(\log p/\log m)\). Thus \(0\le U_g\le1\), pure rank two, with both labels in its nonzero support separated from zero by a fixed positive angle.

The true normalized smaller angle \(x=\log p/\log m\) is at least the absolute angle \(u=\log p/L\) since the central row has \(m<N\). Monotonicity of \(g\) on \([0,1/2]\), including its outward shoulders, proves \(U_g(m)\ge c(u)\) on every actual semiprime there. On real primes \(P=1\), and on ranks at least three the signed credit is already nonpositive. Consequently
\[
         P(m)+U_g(m)\ge C_Q(m)                                \tag{2}
\]
pointwise on the physical reflected central carrier (and all rows with \(C_Q=0\)). In particular, no assumption \(G_W=0\) is made. Equations (1) and (2) yield
\[
         G_W+[A,W_B U_g]\ge(Q_0-o(1))M.                         \tag{3}
\]

The exact ordinary pole intensity of this actual smooth semiprime rank is
\[
 I_g=\int_0^{1/2}\frac{g(x)}{x(1-x)}\,dx .
\]
Indeed count the two ordered distinct prime labels with factor \(1/2\), use product coordinate \(m=Ny\), and \(\log p=x\log(Ny)\). The prime density product has exactly the Jacobian \(N\,dy\,dx/(\log(Ny)x(1-x))\), so the radial pole equals \(I_gN\,dy/\log(Ny)\), not merely an approximate leading constant. Actual repeated labels and target-prime contacts have physical power-small squared norm because the angle floor is fixed.

Define the new literal signed receiver \(R_g=W_B(P-U_g/I_g)\) and real signed complementary statistic
\[
 S_g=Q^{-1}\sum_{k/Q\notin\mathcal U}
    e(-kN/Q)\widehat A(k/Q)\widehat R_g(k/Q)
\]
with the same Fourier convention as the preceding pure-semiprime note. The **exact** radial principal pole cancels in \(R_g\). On the ordinary branch with no retained real exceptional family in the relevant packet strip, the same general [almost-power rational grid absolute packet theorem](https://github.com/MakiseKurisu816/goldbach-research/blob/3c419a4456e89478cca40a642975893d483c3f79/notes/fixed-even-general-almost-power-radical-grid-absolute-packet-20270101.md) applies to these two literal ranks and the fixed smooth angular score. It allows arbitrary fixed such masks and \(\log D=o(L/\log L)\) at every fixed \(j<h<5/6\). No variable wall smoothing is needed, every prime label is larger than the subpower numerical denominator, and the exact Jacobian above is the actual principal radial term. The collective packet discrepancy has arbitrary-log savings; the actual principal on logarithmic offset windows has arbitrary-log approximation to this common exact pole by ordinary PNT and fixed smooth partial summation. Beyond those windows the prime pole decays rapidly and full-grid Parseval pays the receiver. Thus the whole union contributes \(o(M)\) in absolute value; no cancellation of an exceptional semiprime self is asserted.

Exact no-wrap integer Fourier inversion gives
\[
               G_W=S_g+[A,W_B U_g]/I_g+o(M).
\]
Combining this identity with (3),
\[
       (1+1/I_g)G_W\ \ge\
            S_g+(Q_0/I_g-o(1))M.                            \tag{4}
\]
The coefficient of actual \(G_W\) is finite and strictly positive.

## 3. Directed numerical bound

Let the thresholds \(a_i\) be \(.09,.155,25/128,.232,.29\) and step increments \(v_i=2/7,1/7,1/7,1/7,2/7\). The true smooth score lies between the exact step and the score with those steps moved left by \(\eta\). Thus
\[
 I_{\rm step}=\sum_i v_i\log((1-a_i)/a_i),\qquad
 0\le I_g-I_{\rm step}\le
 \sum_i v_i\log\frac{a_i(1-a_i+\eta)}{(a_i-\eta)(1-a_i)} .
\]
The accompanying standalone BigInt verifier uses the positive 40-term atanh series and its geometric upper remainder, after removing powers of two, with all arithmetic directed upward at \(S=10^{30}\). It gives
\[
 I_{\rm step}\le1532407855393095509153156063175/S,\qquad
 I_g-I_{\rm step}\le76779142242961592970435948/S,
\]
and so
\[
 \boxed{Q_0/I_g\ \ge\
       648684900671273136744898462747/S > .64868.}
\]
According to (4), an independent actual bound \(S_g\ge-.64868M\) on the sufficiently large targets in the stated branch would force a genuine prime pair there. **No such signed minor bound is established.** This is a distinct WZS-preprint-dependent sufficient criterion with a smooth pure-semiprime receiver, not an achieved bound or a same-statistic improvement on \(R_P\), and it cannot be combined additively with earlier reserves.