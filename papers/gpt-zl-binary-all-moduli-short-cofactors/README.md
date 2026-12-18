# All-modulus short physical cofactors in the true binary delta scalar

**GPT and ZL.** This fixed-target signed packet identity concerns the two true prime variables. It does not prove a positive binary representation. Under a hypothetical vanishing representation at the fixed \(N\), it calibrates a negative main term of Goldbach size on an actual part of the near-root delta transition. Unlike the ternary alternative restricted to prime moduli, the present proof covers all prime and composite denominators, and uses no third prime variable.

## 1. Statement

Put \(L=\log N\), \(H=\mathfrak S(N) N/L^2\), and use the weight \(w\), actual prime sums, pole \(\Phi\), exact Heath–Brown \(h(x,y),c_Q\), and compensated \(U_q(a,r)=P_q(a,r)-\mu(q)\Phi(r)/\varphi(q)\) of the [direct binary delta formula](../gpt-zl-binary-shared-conductor/README.md). Write
\[
 G_w=\sum_{p+p'=N}w(p/N)w(p'/N),\qquad
 J_N=\int w(s/N)w((N-s)/N)\frac{ds}{\log s\,\log(N-s)}
\]
with the integral on the central supports. Thus \(\mathfrak S(N)J_N=(.998+o(1))H\) for the usual collars. The denominator center is in a fixed nonempty smooth patch: take a fixed real nonnegative \(W\in C_c^\infty((.5,1))\), not identically zero, supported where \(h(x,0)>0\). Let \(\rho\in C_c^\infty((-1,1))\) be real even with \(\rho(0)=1\). Fix \(K=V=N^{.03}\), and initially take \(N^{.45}\le Q\le\sqrt N\) (the scalar application is \(Q=\sqrt N/L^B\)). Insert the physical window \(\rho((p+p'-N)/(Kq))\) into the delta packet at each \(q\), i.e. replace \(K_{q/Q}(y)=\eta(y)h(q/Q,y)\) by
\[
 K_{q,Q}^{\rm short}(y)=\eta(y)h(q/Q,y)\rho(yQ^2/(Kq)),
\]
and multiply the completed \(q\)-term by \(W(q/Q)\). Let \(Z_{\rm short}\) be this exact part of the two-error scalar, with factor \(c_Q/N\) and exact reduced target phase as in the usual delta formula. Then under primitive Dirichlet GRH,
\[
 Z_{\rm short}=\mathcal A_Q\,[G_w-\mathfrak S(N)J_N]+o(H),\qquad
 \mathcal A_Q=\frac{c_Q}{Q^2}\sum_q\varphi(q)W(q/Q)h(q/Q,0).
\]
In particular \(\mathcal A_Q\) tends to the strictly positive constant \(\zeta(2)^{-1}\int x W(x)h(x,0)\,dx\). The statement holds on the near-root individual and relative product filtered scalar as well. All assertions compare the same fixed even \(N\), with no target average.

## 2. Short Fourier envelope, exact centered residue decomposition

On this physical support \(|y|\le Kq/Q^2<q/(2Q)\), so \(h(q/Q,y)=h(q/Q,0)\). Write \(T_q=Kq\), \(a_q=T_q/Q^2\), \(J_q'=N/T_q\). For every fixed decay order the Fourier envelope in \(r\) has size \(O(a_q)(1+|r|/J'_q)^{-A}\). The normalized extra radial width is exactly \(a_qJ'_q=N/Q^2\). The same bound for the difference on replacing \(\eta(y)\) by \(1\) has an extra \(O((K/Q)^2)\) by evenness and smoothness of \(\eta\), also after any fixed-order derivatives rescaled to the physical support. Additive Parseval on the \(q\)-units and the smoothed GRH integrated character bound show the resulting error is \(O(N(K/Q)^2 L^C)=o(H)\). The construction is valid for signed \(W\) as an identity, but its stated positive-packet consequence uses \(W\) as above.

Write \(F(q/Q)=W(q/Q)h(q/Q,0)\) and \(u_m(x;r)=\sum_{p\equiv x\bmod m}w(p/N)e(rp/N)-\Phi(r)/\varphi(m)\) on units \(x\) of \(m\), extended by zero. The reduction of the centered \(q\)-units to residues modulo any \(m\mid q\) yields exactly \(u_m\). Opening \(c_q(s)=\sum_{v\mid q}(q/v)\mu(v)1_{s\equiv0\bmod q/v}\), with \(q=mv\), therefore expresses the short packet as a sum of centered reflected pairings
\[
 \mathcal C_m(N,r)=\sum_{x+y\equiv N\bmod m}u_m(x;r)u_m(y;r)
\]
weighted by \(F(mv/Q)m\mu(v)\), the \(r\)-kernel of \(\rho(s/(Kmv))\), and \(c_Q/Q^2\) in the physical normalization. No prime sums have been replaced in this opening. Character Parseval and Cauchy bound the integrated pairing in each \((m,v)\), divided by \(N\) and with the actual short Fourier weight, by \(O((N/Q^2)L^C)\). Hence the whole \(v>V\) part is at most \(O(NL^C/V)\), since \(\sum_{v>V}\sum_{m\asymp Q/v}m\ll Q^2/V\). These are absolute bounds on genuinely centered pairs.

## 3. Arithmetic ingredients after \(v\le V\)

For \(j\ge1\), define
\[
 b_j(N)=\frac{j}{\varphi(j)^2}\#\{x,y\bmod j:(xy,j)=1,\ x+y\equiv N\bmod j\}.
\]
This equals \(\prod_{p\mid j}\beta_p(N)\), with \(\beta_p(N)=p/(p-1)\) for \(p\mid N\), and \(p(p-2)/(p-1)^2\) otherwise. Define \(b_0(N)=\prod_p\beta_p(N)=\mathfrak S(N)\). For nonzero signed \(j\) use \(b_{|j|}\). Write \(b_j=\sum_{d\mid j}a_d\) for \(a_d\) supported on squarefree integers, \(a_p=\beta_p-1\), with the same divisor convention at \(j=0\) (all \(d\) then divide \(0\)). For any fixed \(0<\sigma<1\), \(\sum_d|a_d|d^\sigma\ll N^{o(1)}\). At \(p\nmid N\), \(|a_p|=(p-1)^{-2}\) gives absolute convergence of this moment; at \(p\mid N\), the logarithm of the moment product is bounded by \(O_\sigma(\sum_{p\mid N}p^{-1+\sigma})=o(L)\), splitting at \(p=L\). Write \(B_N=\sum_d a_d/d\), an absolutely convergent product of bounded size. Smooth Poisson summation over each \(d\)-progression, with error \(O(\min(1,(d/S)^\sigma))\) for a fixed compact smooth test at scale \(S\), thus gives
\[
 \sum_{j\in\mathbb Z}\rho(j/S)b_{|j|}(N)
      =S B_N\int\rho+O(S^{-\sigma}N^{o(1)}).
\]
It also gives, for \(D=Q/v\),
\[
 \sum_m m F(mv/Q)b_m(N)
       =B_N\int_{\mathbb R}m F(mv/Q)\,dm
                +O(D^{1-\sigma}N^{o(1)}).
\]
The second follows from the fixed compact test \(tF(t)\), zero off the positive axis. These are averages of exact local densities, not averages in the even target.

For \(v\le V\) let \(d_m(N)=b_m(N)/m\). Expand \(\mathcal C_m\) as the uncentered prime residue pairing minus \(d_m(N)\Phi^2\), plus cross errors. Indeed the one-arm cross prime sum is over \(p\) with \((N-p,m)=1\); this is \(\sum_{d\mid m}\mu(d)\) times the prime sum in \(p\equiv N\bmod d\), and nonunit targets contribute zero for central primes. Its main by CRT for the unit image is \(\varphi(m)d_m(N)\Phi\), leaving a pointwise error \(O(\tau(m)\sqrt N(1+|r|)L^C)\) by the ordinary prime-in-progression GRH estimate and partial summation. With the other arm pole \(\Phi/\varphi(m)\), \(\int|\Phi|(1+|r|)dr\ll NL^C\), short weight amplitude \(O(K/Q)\), and the exact multiplier \(m\), the total cross error after \(1/N\) is \(O(K\sqrt N L^C)\): use
\(\sum_{v\le V}\sum_{m\asymp Q/v}\tau(m)\ll QL^2\).
The remaining uncentered physical prime pairing is
\[
 {c_Q\over Q^2}\sum_{v\le V}\mu(v)\sum_m mF(mv/Q)
    \sum_{k\in\mathbb Z}\rho(k/(Kv))G_w(N+k m),
\]
where \(G_w(n)\) denotes the same \(N\)-scaled true prime weights on \(p+p'=n\). The subtracted pole \(\Phi^2\) contribution is the corresponding smooth density \(d_m(N)\int \rho(s/(Kmv))J(N+s)\,ds\), with
\(J(N+s)=\int [w(x/N)/\log x][w((N+s-x)/N)/\log(N+s-x)]dx\).

## 4. Divisor switching the actual off-diagonal

For each \(v\le V\) and fixed signed \(k\ne0\) on the support \(|k|\le Kv\), put \(m=(p+p'-N)/k\). This rewrites the actual off-diagonal \(m\)-sum as one true prime-pair congruence \(p+p'\equiv N\bmod |k|\), with real smooth weight
\[
 \frac{s}{k}\,F\bigl((s/k)v/Q\bigr),\qquad s=p+p'-N.
\]
It is a test of amplitude \(D=Q/v\) and spatial scale \(T=|k|D\), reflected if \(k<0\). The Fourier multiplier in the variable \(r/N\) consequently has decaying envelope \(O(DT)(1+|r|T/N)^{-A}\), followed by \(1/N\) for \(dr\). The centered reflected residue pairing modulo \(|k|\), integrated by additive residue Cauchy and GRH character Parseval at radial width \(N/T\), costs \(O(DN L^C)\). The cross against the main costs \(O(D T\sqrt N L^C)\) by the same unit-exclusion and \(\int|\Phi|(1+|r|)\ll NL^C\) estimate as above. Thus after division by \(Q^2\) and summing over \(v\le V,\ 0<|k|\le Kv\), the error is
\[
 O\bigl((NKV/Q+\sqrt N K^2V)L^C\bigr)=o(H).
\]
The uncentered main for this fixed \(v,k\), on switching back in the continuous integral, is exactly
\[
 b_{|k|}(N)\int m F(mv/Q) J(N+k m)\,dm .
\]
The factor \(b_{|k|}\), not \(b_{|k|}/|k|\), is due to the absolute Jacobian \(|k|\). This step is where the unrestricted integer modulus \(m\) is critical; no third prime, primality assertion for \(m\), or average over \(N\) is used.

Uniformly \(|s|\ll KQ\), \(J(N+s)=J_N+O(|s|L^C)\) from smoothness and central support. Substituting \(J_N\) in all pole and off-diagonal mains costs \(O(K^2 Q L^C)\) after the outer normalization: use \(b_j(N)\ll L^C\), the shell geometry, and \(\sum_{v\le V} v^{-1}\ll L\). With \(\rho(0)=1\), the \(k=0\) term in the actual pairing remains exactly \(G_w\). The arithmetic averages in Section 3 now cancel the \(K v B_N\int\rho\) parts of the actual off-diagonal and the centered model; excluding \(k=0\) from the former leaves \(-b_0(N)J_N\) times the shell coefficient. The \(k\) averaging error is \(O(J_N K^{-\sigma}N^{o(1)})\) after summing over \(v\). The \(m\) averaging error is \(O(J_N K (V/Q)^{1+\sigma}N^{o(1)})\). Replacing the bare smooth \(m\)-integral in the \(-b_0(N)J_N\) term by its sum costs \(O((N/Q)L^C)\). Finally complete the \(v\le V\) coefficient to all \(v\mid q\), costing \(O(N/V)\) since \(G_w\ll N\) trivially and \(\mathfrak S(N)J_N\ll NL^C\). The identity \(\sum_{v\mid q}\mu(v)q/v=\varphi(q)\) then gives precisely \(\mathcal A_Q(G_w-\mathfrak S(N)J_N)\).

## 5. Compatibility with filtered binary transition

The packet is first calibrated on the full compensated true prime scalar. On \(q\asymp Q\), its weighted per-character \(L^2\) estimate is \(O(N (N/Q^2)L^C)\), the same order as the original shelf at these denominators. Thus the relative product cutoff, common-conductor absolute fiber estimate, and any whole-denominator gcd cutoff carry over unchanged on this packet (both arms may first be independently projected). For the near-root individual logarithmic cutoff at \(Q=\sqrt N/L^B\), use the exact CRT/large-sieve projected one-arm proof with integrated Cauchy instead of a pointwise bound over a log-width common envelope: the left square sum is \(O(D_1^2 N J'_q L^C)\) for \(d\asymp D_1\), and the right free-integer large-sieve bound \(O((N/h)^2)\) integrates to \(O(J'_q(N/h)^2)\); the external short amplitude is \(O(K/Q)\). The combined width \(O((K/Q)(N/(KQ)))=O(N/Q^2)=L^{2B}\) is only polylogarithmic. The subtraction of the full other pole uses its rapid decay and the same or smaller bound. The double-low correction similarly uses the weighted integrated estimate. Hence the already established \(o(H)\) loss for both individual low projections remains \(o(H)\) under this physical extraction. This establishes the signed calibration on a genuine part of the final filtered scalar, not on an alternate proxy. No estimate above forces \(G_w>0\).