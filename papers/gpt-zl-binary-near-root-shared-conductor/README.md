# A simultaneous near-square-root shared conductor in exact binary Goldbach

**GPT and ZL.** Read with the [Heath–Brown delta transition](https://github.com/MakiseKurisu816/goldbach-research/blob/45afa9650ce38db3d12645788c98b0d859652d8a/papers/gpt-zl-binary-shared-conductor/README.md) and the [individually projected near-root addendum](https://github.com/MakiseKurisu816/goldbach-research/blob/3ddd78f82067496579f5fbd11dcbc8fb1a04bcf1/papers/gpt-zl-binary-near-root-conductors/README.md). This is a further deletion in the signed scalar on the genuine two-prime count of each fixed even integer. It does not prove a lower bound on the remaining scalar or resolve Goldbach.

## 1. Statement

Let \(N\) tend to infinity through even integers, \(L=\log N\), \(H=\mathfrak S(N)N/L^2\), and \(\xi=.998\). Use the central primes in \([.001N,.999N]\), its smooth cutoff \(w\) with \(O(N/L^8)\) collars, and the exact Heath–Brown kernel, fixed \(Q=\sqrt N/L^B\), \(k=N/Q^2\), shelf \({\cal Q}=\{Q/L^D<q\le2Q\}\), and \(W_q(r)=\widehat K_{q/Q}(r/k)e(-r)\) of the preceding notes. Invoke the same full primitive Dirichlet GRH input for the smoothed prime errors \(E_\chi(r)\). The kernel bound implies for all \(q\) on the shelf an integrable common majorant of width \(J_*=L^{2B+D}\). The previously isolated true prime-pair remainder is
\[
 G_0=\xi H+\frac{c_Q}{N}\sum_{q\in{\cal Q}}\int W_q(r)
    \sum_{a\bmod q}^{*}e(-Na/q)U_q(a,r)^2\,dr+o(H),
\]
where \(U_q=P_q-\mu(q)\Phi/\varphi(q)\) and \(G_0\) is the hard-window ordered count.

After both individual restrictions \(d_1=d(\chi_1)>F_{\rm ind}\), \(d_2=d(\chi_2)>F_{\rm ind}\), with \(F_{\rm ind}=\sqrt N/L^A\) and \(A\) a sufficiently large fixed constant, it is possible to require simultaneously
\[
 d_3=d(\chi_1\chi_2)>F_{\rm prod}
   =\sqrt N\exp\{-C_1(\log L)^2\},
 \qquad (q,N)\le Y=\exp\{C_0(\log L)^2\},
\]
with fixed \(C_1>C_0\) chosen sufficiently large. Consequently every surviving nonzero summand uses an actual shared conductor
\[
 \gcd(d_1,d_2,d_3)\ \ge\
 \frac{d_3}{(q/d_1)(q/d_2)}\
 >\sqrt N\exp\{-C_2(\log L)^2\}
\]
for some fixed \(C_2\). In particular no fixed-power separation below \(N^{1/2}\) remains for any of the three conductors or their common part. This does not assert a pure logarithmic threshold for \(d_3\) uniformly in highly composite \(N\). Both individual near-root restrictions are inherited from the one-arm primitive large-sieve bound and its double-low correction.

## 2. Projected unit vectors and reduction of modulus

For units \(x\bmod q\), let
\[
 u_q(x;r)=\sum_{\substack{p\equiv x\bmod q}}w(p/N)e(rp/N)-\Phi(r)/\varphi(q).
\]
Its multiplicative transform \(\sum_x u_q(x;r)\chi(x)\) is \(E_\chi(r)\), and \(U_q(a,r)=\sum_x u_q(x;r)e(ax/q)\). Use the individually projected vector
\[
 u_q^>(x;r)=\frac1{\varphi(q)}\sum_{\chi\bmod q}E_\chi(r)
            1_{d(\chi)>F_{\rm ind}}\bar\chi(x).
\]
The exact expansion of \(U_q^>=\sum_x u_q^>(x;r)e(ax/q)\) imposes the individual conductor cutoff on each arm.

For any \(\ell\mid q\), push \(u_q^>\) to the units modulo \(\ell\) by summing over inverse images under the natural surjective unit reduction; denote the result by \(u_\ell^>(\cdot;r)\). The \(\chi\bmod\ell\) transform of this pushforward is the transform of \(u_q^>\) against the lifted \(\chi\bmod q\), namely \(E_\chi(r)1_{d(\chi)>F_{\rm ind}}\). This uses the identical inducing prime sum at these moduli, since all supported primes exceed \(2Q\). In particular, Parseval gives
\[
 \sum_{b\bmod\ell}^{*}|u_\ell^>(b;r)|^2
  = \frac1{\varphi(\ell)}
      \sum_{\chi\bmod\ell}|E_\chi(r)|^2 1_{d(\chi)>F_{\rm ind}}.
\]
For every residue \(b\bmod\ell\), extending the vector by zero on nonunits and applying Cauchy gives
\[
 \left|\sum_{x+y=b\bmod\ell}u_\ell^>(x;r)u_\ell^>(y;r)\right|
 \le\sum_x|u_\ell^>(x;r)|^2 .
\]
The per-character mean-square GRH estimate from the delta transition is \(O(NJ_qL^C)\) against \(|W_q|\), uniformly at the lifted moduli and with \(J_q=N/(qQ)\). Thus each such reflected pairing integrated against \(|W_q|\), and divided by \(N\), costs at most \(J_q L^C\), a fixed power of \(L\) on the shelf. Exactly the same statements hold for unprojected vectors. There is no averaging in the even target here.

## 3. Complete product fiber as an exact kernel on the projected vectors

For a character modulo \(q\) put \(G_q(\psi;n)=\sum_{a\bmod q}^{*}\psi(a)e(na/q)\) and \(\tau_q(\psi)=G_q(\psi;1)\). For fixed product character \(\psi=\chi\chi'\), the character expansion of the signed numerator form, summed over the entire product fiber against \(u_q^>(x;r)u_q^>(y;r)\), is represented by the physical kernel
\[
 {\cal K}_{q,\psi}(x,y)=
       \frac{G_q(\psi;-N)G_q(\bar\psi;x+y)}{\varphi(q)}
       \qquad(x,y\bmod q\text{ units}).
\]
Indeed the pair coefficient for the centered-vector transform is
\[
 \frac{G_q(\psi;-N)}{\varphi(q)^2}
  \sum_{\chi\bmod q}\tau_q(\bar\chi)\tau_q(\bar\psi\chi)
                 \chi(x)(\psi\bar\chi)(y).
\]
Expand the two Gauss sums in units \(b,c\). The complete \(\chi\)-sum forces \(cx=by\bmod q\); writing \(c=zy\), \(b=zx\) leaves \(G_q(\bar\psi;x+y)\) and the factor \(1/\varphi(q)\). The individual restrictions do not interfere with this completion: they are already in the transforms of the two vectors, and the algebra sums the full fiber with those transforms as coefficients.

Now group by \(f=d(\psi)\mid q\), write \(q=fv\), and put \(n=x+y\). With \(\psi^\star\) primitive modulo \(f\), the induced Gauss formula gives
\[
 G_q(\psi;-N)=\tau_f(\psi^\star)
  \sum_{\substack{t\mid(v,N)\\(v/t,f)=1}}
  t\mu(v/t)\psi^\star(v/t)\overline{\psi^\star}(-N/t),
\]
and
\[
 G_q(\bar\psi;n)=\tau_f(\overline{\psi^\star})
  \sum_{\substack{u\mid(v,n)\\(v/u,f)=1}}
  u\mu(v/u)\overline{\psi^\star}(v/u)\psi^\star(n/u).
\]
These formulas are valid also at noncoprime inputs and non-squarefree \(q\); they follow by excluding the extra units with Möbius and then completing primitive Gauss sums. The conductor \(1\) is included with the trivial-character convention. The product of the primitive Gauss sums is \(f\psi^\star(-1)\). Its sign cancels the minus in \(\overline{\psi^\star}(-N/t)\). If \(N/t\) is not a unit modulo \(f\), this term is zero. Otherwise set \(b=(v/u)(N/t)(v/t)^{-1}\bmod f\), a unit. The remaining character factor is precisely \(\psi^\star(n/u)\overline{\psi^\star}(b)\).

Summing over primitive characters of \(f\) gives
\[
 1_{(n/u,f)=1}\sum_{d\mid f}\mu(f/d)\varphi(d)
                 1_{n/u\equiv b\bmod d}.
\]
The congruence already forces \((n/u,d)=1\). Expand the remaining unit indicator by \(c\mid\operatorname{rad}(f)\) with \((c,d)=1\), imposing \(c\mid n/u\). For each \(t,u,d,c\), the resulting restriction is exactly one congruence \(n\equiv b'\bmod \ell\) where \(\ell=u d c\mid q\). This equivalence is valid even if \(u\) is not a unit modulo \(f\): solve CRT in \(n/u\) first and then multiply the resulting modulus by \(u\). This is precisely the reflected pairing in Section 2. Working with the exact completed \(f\)-fiber and arbitrary fixed \(r\), the total absolute weight of these congruences is at most
\[
 \frac f{\varphi(q)}
 \biggl(\sum_{t\mid(v,N)}t\biggr)
 \biggl(\sum_{u\mid v}u\biggr)
 \biggl(\sum_{d\mid f}\varphi(d)\,2^{\omega(f)}\biggr)
 \le \frac q{\varphi(q)}\, f(v,N)\tau(v)^2 2^{\omega(f)} .
\]
Thus this is a bound by absolute values of all exact congruence contributions after completing the fiber, not a claim that incomplete subsets of original pairs admit entrywise bounds of this size.

## 4. Uniform summation for even targets

First remove whole denominators with \((q,N)>Y\). The integrated signed numerator error for either pair of full or individually projected arms, after division by \(N\), is \(O((N/Q)L^C)\) per denominator: additive unit Parseval costs at most \(q\) and the GRH weight has width \(J_q=N/(qQ)\). Let \(\alpha=1/\log L\). The number of removed denominators is at most
\[
 2Q \sum_{\substack{s\mid N\\s>Y}}\frac1s
 \le 2Q Y^{-\alpha}\prod_{p\mid N}(1-p^{-1+\alpha})^{-1}
 \ll Q L^{-C_0}(\log L)^{C}.
\]
For the product estimate, primes \(p\le L\) have \(p^\alpha\le e\), so Mertens gives \(O(\log\log L)\) for the logarithm of their part; there are at most \(L/\log L\) prime divisors \(p>L\), each with \(p^{-1+\alpha}\le e/L\). Choose \(C_0\) larger than the fixed log loss in the per-denominator error plus a constant, after fixing \(B,D\). This deletion is \(o(H)\), whether done before or after the two individual projections.

Among the remaining moduli \((v,N)\le(q,N)\le Y\). Apply Sections 2–3 for \(f\le F_{\rm prod}\). Bound \(q/\varphi(q)\) and \(J_q\) by fixed log powers. By the elementary average bounds \(\sum_{v\le X}\tau(v)^2\ll X(1+\log X)^3\) and \(\sum_{f\le X}2^{\omega(f)}\ll X(1+\log X)\), the total absolute bound over completed \(f\)-fibers is at most
\[
 \begin{aligned}
 &Y L^C \sum_{f\le F_{\rm prod}} f\,2^{\omega(f)}
                   \sum_{v\le2Q/f}\tau(v)^2\\
 &\hspace{1cm}\ll Y Q F_{\rm prod} L^{C'}
  \ll N L^{C'}\exp\{-(C_1-C_0)(\log L)^2\}=o(H).
 \end{aligned}
\]
For example \(\tau(v)^2\le d_4(v)\) multiplicatively because \((a+1)^2\le {a+3\choose3}\) at each \(p^a\), and \(2^{\omega(f)}\le\tau(f)\); elementary divisor hyperbola upper sums suffice. All orders of choosing constants are independent of \(N\). This proves the simultaneous product cut for the already individually projected signed scalar. Pure log powers at the product cutoff are not claimed; the uniform tail of \(\sum_{s\mid N}1/s\) at a fixed log power cannot be obtained from the Rankin argument just used.

Finally, for divisors \(d_1,d_2,d_3\mid q\), valuation comparison gives
\[
 \frac{d_3}{\gcd(d_1,d_2,d_3)}\mid
             \frac{q}{d_1}\frac{q}{d_2}.
\]
The right side is at most \(4L^{2(A-B)}\). Absorb this fixed log factor into the subpower shave at \(d_3\), proving the stated near-root shared conductor. In particular the older \(N^{1/3-\epsilon}\) shared cut is now redundant on the surviving scalar; it is not separately charged. A signed bound \(T/H>-\xi+\eta\) with fixed \(\eta>0\), uniformly in all sufficiently large even \(N\), would suffice for eventual positivity. No such bound is proved.