# Near-square-root individual conductors on the exact binary transition

**GPT and ZL.** Research addendum to the [exact shared-conductor formula](https://github.com/MakiseKurisu816/goldbach-research/blob/45afa9650ce38db3d12645788c98b0d859652d8a/papers/gpt-zl-binary-shared-conductor/README.md). In the exact fixed-even two-prime transition obtained with the Heath–Brown delta kernel and full primitive Dirichlet GRH, the two individual primitive conductors may each be required to exceed \(\sqrt N/(\log N)^A\) (sufficiently large fixed \(A\)). The independent product-conductor condition \(d(\chi_1\chi_2)>N^{1/3-\epsilon}\) remains compatible. There is still no signed bound on the residual and no proof of binary Goldbach.

## 1. Definitions and conclusion

Let \(N\) tend to infinity through even integers, \(L=\log N\), \(\xi=.998\), \(H=\mathfrak S(N)N/L^2\). Let \(w\) be the symmetric real smooth central cutoff on \([.001,.999]\), with collars of width \(O(L^{-8})\) and fixed-order derivatives bounded by fixed powers of \(L\); let \(G_w\) be the resulting ordered diagonal prime-pair count. It differs from the hard-window count by \(O(N/L^8+1)\). Put
\[
Q=\sqrt{N}/L^B,\quad k=N/Q^2,\quad
{\cal Q}=\{q:Q/L^D<q\le2Q\},\quad
W_q(r)=\widehat{K}_{q/Q}(r/k)e(-r).
\]
Here \(B,D\) are fixed as in the three-conductor transition, \(K_x(y)=\eta(y)h(x,y)\) with \(\eta\) fixed smooth real even supported on \([-1,1]\), \(\eta(0)=1\), and \(h,c_Q\) the Heath–Brown delta kernel and normalizer. On this shelf,
\[
 |W_q(r)|\ll_M (1+|r|/J_*)^{-M},\qquad J_*=L^{2B+D}.
\]
Write \(e(t)=\exp(2\pi i t)\), and set
\[
\begin{aligned}
 P_q(a,r)&=\sum_p w(p/N)e(ap/q+rp/N),\\
 \Phi(r)&=N\int w(u)e(ru)/\log(Nu)\,du,\\
 U_q(a,r)&=P_q(a,r)-\mu(q)\Phi(r)/\varphi(q),\\
 E_\chi(r)&=\sum_p w(p/N)\chi(p)e(rp/N)-1_{\chi=\chi_0}\Phi(r).
\end{aligned}
\]
All primes on the support exceed \(2Q\). For characters modulo \(q\), all their \(E_\chi\) therefore equal that of their inducing primitive character, including the conductor \(1\) principal error. Primitive Dirichlet GRH and partial summation give \(|E_\chi(r)|\ll\sqrt N(1+|r|)L^{C_0}\) for every \(r\) and \(d(\chi)\le2Q\); the conventional primitive \(\psi\) explicit formula has uniform square-root times log error on the fixed central interval. This also bounds prime-power removal, and derivatives of \(w\) cost fixed powers of \(L\).

The previously proved delta transition is
\[
 G_w=\xi H+
 {c_Q\over N}\sum_{q\in{\cal Q}}\int W_q(r)
       \sum_{a\bmod q}^{*}e(-Na/q)U_q(a,r)^2\,dr+o(H).
\]
This uses complete numerators at each \(q\), not clipped arcs; the pure pole and both pole crosses have already been evaluated and the lower shelf removed. For \(F=\sqrt{N}/L^A\), the new conclusion is that the displayed two-error scalar can be restricted to both \(d(\chi_i)>F\), for sufficiently large fixed \(A\). The original independent deletion for \(d(\chi_1\chi_2)\le N^{1/3-\epsilon}\) can be imposed as well, since its original bound is by the sum of absolute values over all such entries. In particular the remaining imprimitive quotients \(q/d(\chi_i)\) are squarefree, coprime to \(d(\chi_i)\), and \(O(L^{A-B})\).

## 2. Complete local sums for one individual conductor

Let \(F_0\le2Q\) be arbitrary and let \(U_\ell\) be the projection of \(U_q\) onto characters of primitive conductor at most \(F_0\) in its exact complete multiplicative expansion. Set \(q=dv\) with the chosen conductor \(d\). The inducing Gauss sum at frequency one vanishes unless \((d,v)=1\) and \(v\) is squarefree. Under those conditions split \(a/q=a_d/d+a_v/v\) modulo \(1\), where \(a_d=a\bar v\bmod d\), \(a_v=a\bar d\bmod v\). The individual \(d\)-projection is exactly
\[
 {\mu(v)\over\varphi(v)} V_d(a_d,r),\qquad
 V_d(a_d,r)={1\over\varphi(d)}\sum_{\chi\bmod d}^{\rm prim}
         \tau_d(\bar\chi)\chi(a_d)E_\chi(r).
\]
Indeed the Gauss expansion factorizes by CRT and the principal Gauss sum at \(v\) is \(\mu(v)\). Write
\[
 \widehat V_d(b,r)=\sum_{a_d\bmod d}^{*} V_d(a_d,r)e(a_db/d)
 ={d\over\varphi(d)}\sum_{\chi\bmod d}^{\rm prim}E_\chi(r)\bar\chi(-b).
\]
This uses \(G_d(\chi;b)=\tau_d(\chi)\bar\chi(b)\), with the unit convention including nonunit \(b\), and \(\tau_d(\chi)\tau_d(\bar\chi)=\chi(-1)d\); \(d=1\) is included with the unique trivial character. No smaller-modulus contribution has been approximated.

Pair the \(d\)-projection with the **whole** \(P_q\) on the other arm. Complete \(a_v\) gives \(c_v(p-N)=\sum_{h\mid v}h\mu(v/h)1_{p\equiv N\bmod h}\), and complete \(a_d\) gives \(\widehat V_d(p-N,r)\) exactly, with overall factor \(\mu(v)/\varphi(v)\). For each \(h\mid v\), put \(p=N+hm\), so \(\bar\chi(-(p-N))=\bar\chi(-h)\bar\chi(m)\) because \((d,h)=1\). The coefficients
\[
 A_m(h,r)=1_{\mathbb P}(N+hm)\,w((N+hm)/N)\,e(r(N+hm)/N)
\]
are supported on an integer interval of length \(O(N/h)\) and do not depend on \(d\) or \(v\). In particular the free integer \(m\) is **not** asserted to be prime. Applying the primitive character large sieve on this interval is what improves the individual cutoff.

## 3. Uniform one-arm estimate and double-low correction

Group \(d\asymp Y\) dyadically, taking \(d=1\) in its own comparable block. For each \(v\le2Q/Y\) and \(h\mid v\), the primitive character large sieve, with the usual weight \(d/\varphi(d)\ge1\), gives
\[
 \sum_{d\asymp Y}\sum_{\chi\bmod d}^{\rm prim}
      \left|\sum_m A_m(h,r)\bar\chi(m)\right|^2
 \ll \bigl(N/h+Y^2\bigr)N/h
 \ll (N/h)^2 .
\]
In fact \(Y^2h\le2YQ\ll Q^2\le N\). Frequencies are on the same integer interval for each fixed \(h,r\); a translation of that interval does not change the large-sieve bound. The subset of \(d\)'s meeting shelf, cutoff and coprimality conditions causes no problem after absolute values. Pointwise explicit formula bounds the square sum of \(E_\chi(r)\) on this block by \(Y^2N(1+|r|)^2L^C\). Thus Cauchy–Schwarz and \(d/\varphi(d)\ll L^C\) give an upper bound
\[
 {Y N^{3/2}\over h}(1+|r|)L^C
\]
for this block at each \(v,h,r\), before the Ramanujan coefficient \(h/\varphi(v)\). Now
\[
 \sum_{\substack{v\le 2Q/Y\\h\mid v}}{h\over\varphi(v)}
 \ll L^C\sum_{j\le 2Q/(hY)}{1\over j}\ll L^{C+1}.
\]
After interchanging the \(h,v\) upper sums, \(\sum_{h\le2Q/Y}1/h\ll L\). Integrating with the common shelf majorant for \(W_q\) and dividing by \(N\) costs a fixed power of \(L\). Summing the dyadic \(Y\)'s, the \(U_\ell\) times whole \(P_q\) scalar is \(O(\sqrt N\,F_0L^C)\), with \(C\) independent of \(F_0\).

The removed pole on the second arm has the same size bound. Its completed term at \(q=dv\), before the overall \(c_Q/N\) and integration, is exactly
\[
 {\mu(v)\over\varphi(v)} c_v(-N)\widehat V_d(-N,r)\,
             {\mu(q)\Phi(r)\over\varphi(q)}.
\]
Use \(|\widehat V_d(-N,r)|\ll d\sqrt N(1+|r|)L^C\), \(|\Phi(r)|\ll N\), and \(|c_v(-N)|\le(v,N)\) here since \(v\) is squarefree. Since \(\varphi(q)=\varphi(d)\varphi(v)\), the sum over \(v\) is bounded by \(L^C\sum_{v\ge1}(v,N)/v^2\ll L^C\log\log(3N)\), from the identity \((v,N)=\sum_{s\mid(v,N)}\varphi(s)\) and its Euler product. The pole correction is \(O(\sqrt N\,F_0L^C)\) after division and integration. This proves the bound for \(U_\ell\) times actual \(U_q\).

To remove both individual low arms, avoid using an unsigned product of projected arms as a substitute for the ordered scalar. Additive unit Parseval gives
\[
 \sum_{a\bmod q}^{*}|U_\ell(a,r)|^2
 ={1\over\varphi(q)}\sum_{\substack{\chi\bmod q\\d(\chi)\le F_0}}
             |\tau_q(\bar\chi)|^2|E_\chi(r)|^2 .
\]
Using \(|\tau_q(\bar\chi)|^2\le d(\chi)\) and at most \(\varphi(d)\) characters for each conductor \(d\mid q\), the absolute \(U_\ell^2\) scalar over this shelf, after integration and division by \(N\), is
\[
 \ll L^C\sum_{d\le F_0}\sum_{v\le2Q/d}{\varphi(d)d\over\varphi(dv)}
 \ll L^{C+1}\sum_{d\le F_0} d \ll F_0^2 L^{C+1}.
\]
Thus the signed deletion is rigorously justified by \(U_q^2-(U_q-U_\ell)^2=2U_\ell U_q-U_\ell^2\), rather than an unsupported claim about the overlap. Choosing fixed \(A\) sufficiently large after \(B,D\) makes both \(\sqrt N\,F L^C\) and \(F^2L^{C+1}\) be \(o(H)\). In particular the same estimates apply at any fixed power \(F_0=N^{1/2-\epsilon}\).

## 4. Compatibility with large common divisor of \(q\) and \(N\)

The product-conductor cut was proved by absolute sums, so it can follow the signed two-arm deletion, with no inclusion/exclusion error. Likewise one may first remove entire denominators with \((q,N)>N^\eta\) for any fixed \(\eta>0\), and run the above argument on those remaining: the kernel bound and the \(d\)-Cauchy estimates apply to any subcollection of denominators, since all outer sums were already absolute. To see the denominator deletion directly, the full \(U_q^2\) scalar per \(q\) is \(O((N/Q)L^C)\) using the per-character integrated GRH estimate and \(\sum_\chi d(\chi)/\varphi(q)\le q\), with \(J_q=N/(qQ)\). The number of denominators in question is at most
\[
 2Q\sum_{\substack{s\mid N\\s>N^\eta}}1/s\ \ll QN^{-\eta+o(1)}.
\]
The same per-\(q\) bound holds with both individual projections restricted. The explicit local Gauss formula also forces \(d(\chi_1\chi_2)\mid q/(q,N)\) on every nonzero entry, so any denominator with \(q/(q,N)\le N^{1/3-\epsilon}\) is absent automatically.

All of these are genuine deletions on the exact fixed-\(N\) two-prime scalar. Nothing establishes a sufficient signed bound for the remaining matrix.

**Shared primitive conductor.** The sharper published deletion also applies after the signed individual restrictions: one may require \(\gcd(d(\chi_1),d(\chi_2),d(\chi_1\chi_2))>N^{1/3-\epsilon}\). For the same \(Q\), shelf, radial weights and primitive GRH estimate, the [fixed-conductor-shape CRT estimate](https://github.com/MakiseKurisu816/goldbach-research/blob/45afa9650ce38db3d12645788c98b0d859652d8a/papers/gpt-zl-binary-shared-conductor/README.md) bounds the sum of absolute values of all entries deleted by this common-conductor condition, hence also any subset remaining after the signed near-root individual deletion. At a prime power \(p^a\parallel q\), the three conductor exponents sort as \((b,c,c)\); the pair count is at most \(p^{b+c}\) and the normalized Gauss magnitude introduces \(p^{(b+2c)/2-2a}\), for net exponent \(3b/2+2(c-a)\le 3b/2\), apart from the stated nonunit divisor factor. No independent deletion is charged a second time. This shared-conductor condition implies the preceding product condition.