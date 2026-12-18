# A relative logarithmic product-conductor cutoff in exact binary Goldbach

**GPT and ZL** · 18 December 2026 · research note

Read with [the exact binary delta transition](https://github.com/MakiseKurisu816/goldbach-research/blob/45afa9650ce38db3d12645788c98b0d859652d8a/papers/gpt-zl-binary-shared-conductor/README.md) and [the near-root shared-conductor reduction](https://github.com/MakiseKurisu816/goldbach-research/blob/dc4c6876f00b238778316294e9888a713debbf26/papers/gpt-zl-binary-near-root-shared-conductor/README.md). This strengthens the latter's exact localization relative to the part of the modulus not already dividing the fixed target. It removes no whole family of moduli with large gcd with the target. This is a support deletion, not a lower bound.

## 1. Statement

Use the same compact radial weight \(w_0\) on central primes, fixed even target \(N\), \(L=\log N\), \(H=\mathfrak S(N)N/L^2\), exact delta kernel and \(J_q=N/(qQ)\). We allow any shelf of \(q\le 2Q\le o(N)\) with \(J_q\ge1\), carrying the same mean-square estimate
\[
  \int_{\mathbb R}|W_q(r)|\,|E_\chi(r)|^2\,dr
  \ll N J_q L^C .
\]
Here \(E_\chi\) is the actual prime sum after subtracting the pole on the principal coordinate, and \(W_q\) includes the phase at \(N\). This is the full primitive Dirichlet GRH input of the linked notes; the argument below adds no analytic conjecture beyond it. Use \(d_i=d(\chi_i)\), \(f=d_3=d(\chi_1\chi_2)\), \(v=q/f\), \(g=(v,N)\), and set \(b=v/g\).

In the signed part of the exact two-prime scalar, all complete product-conductor fibers with \(b>W\) contribute in total
\[
   O\!\left(N L^{C'}\frac{(1+\log W)^3}{W}\right)
   \qquad (W\ge2).
\]
This holds with arbitrary fixed-in-\(r\) independent indicator projections on each arm and also with the exact shared condition \(\gcd(d_1,d_2,d_3)>F\) from the original identity. The bound is entrywise uniform for shifted arms \(E_\chi(r+t_i)\) with \(|t_i|\le J_q\) on the shelf.

In particular one may keep all moduli and impose \(b\le L^K\) for a fixed sufficiently large \(K\) in the scalar, at cost \(o(H)\). The equivalent condition on nonzero product Gauss terms is
\[
   d_3\ge \frac{q}{(q,N)L^K}.
\]
When the individual projections \(d_i>\sqrt N/L^A\) of the near-root scalar are already imposed, the divisibility bound for the common conductor gives, on the same remaining terms,
\[
  M=\gcd(d_1,d_2,d_3)
    \ge \frac{d_3}{(q/d_1)(q/d_2)}
    \ge \frac{q}{(q,N)L^{K+O(1)}}.
\]
These are sharper relative to the effective modulus \(q/(q,N)\). They do not imply a uniform absolute logarithmic shave from \(\sqrt N\) for highly composite \(N\). For a desired absolute subpower shave one may still combine with the known uniform gcd-tail estimate, but that deletion is not required here. As an example in the other direction, for a family with \(\omega(N)\le C_0\log L\), \(\sum_{s\mid N,\,s>L^J}1/s\le L^{-J/2}\prod_{p\mid N}(1-p^{-1/2})^{-1}\ll L^{-J/2+O(C_0)}\); the crude per-modulus scalar bound then permits a pure logarithmic gcd cut after increasing \(J\). No such condition on \(\omega(N)\) is imposed in the relative theorem.

## 2. Canonical local constraint

Write \(p^a\Vert q\) and \(n_p=v_p(N)\). If the local product character has nonprincipal conductor \(p^c\), \(c\ge1\), opening the lifts in its local target Gauss sum gives
\[
  G_{p^a}(\psi_p;t)
   =1_{p^{a-c}\mid t}p^{a-c}
     G_{p^c}(\psi_p^*;t/p^{a-c}),
\]
where \(t=-N(q/p^a)^{-1}\bmod p^a\). The primitive Gauss sum on the right vanishes unless its argument is a unit, so a nonzero such entry requires \(n_p=a-c\). If the local product character is principal, its Ramanujan factor is zero for \(n_p<a-1\), equals \(-p^{a-1}\) at \(n_p=a-1\), and equals \(\varphi(p^a)\) for \(n_p\ge a\). Thus on every nonzero entry one has
\[
   (v,N)=(q,N),\qquad
   b=\frac{q/(q,N)}{f}
     =\prod_{\substack{p^a\Vert q,\ n_p=a-1\\ \psi_p=1}}p.
\]
The local product modulus is therefore already forced to \(p^{\max(a-n_p,0)}\), except for a principal omission at the boundary \(n_p=a-1\). The cutoff limits the product of exactly these omitted primes. In the squarefree case, this says that the product character is primitive at every prime \(p\mid q,\ p\nmid N\) except for a set whose product is at most \(L^K\); at primes of \(q\) dividing \(N\), the product is necessarily principal. Nonprincipal characters at exceptional small prime powers are not assumed to exist.

## 3. Completing each product fiber with independent projections

For an arm with multiplicative indicator \(A_i(\chi)\), define its projected centered unit vector by
\[
 u_{i,q}(x)=\varphi(q)^{-1}
    \sum_{\chi\bmod q} A_i(\chi)E_\chi(r+t_i)\bar\chi(x).
\]
Suppress \(r,t_i\) in spatial notation and allow different indicators and shifts in the two arms. For any \(\ell\mid q\), push to units modulo \(\ell\) by summing over lifts, and extend by zero to other residues. The multiplicative coefficients after pushing are the lifted arm coefficients at characters modulo \(\ell\); the inducing prime sums agree exactly since the supported primes exceed all \(q\). Parseval and Cauchy give
\[
 \left|\sum_{x+y=a\bmod\ell}u_{1,\ell}(x)u_{2,\ell}(y)\right|
 \le \|u_{1,\ell}\|_2\|u_{2,\ell}\|_2 .
\]
The integrated absolute value, divided by \(N\), is \(O(J_qL^C)\) by the displayed GRH bound and Cauchy. The unshifted square integral bound before weighting on \([-J,J]\) gives the shifted one when \(|t_i|\le J_q\): under the standard rapidly decaying delta majorant, every dyadic shifted interval is contained in a symmetric interval of comparable width. There is no dimension factor in this entrywise assertion.

For a fixed product character \(\psi\) modulo \(q\), completing the whole multiplicative fiber against the projected arms yields the kernel
\[
   \frac{G_q(\psi;-N)G_q(\bar\psi;x+y)}{\varphi(q)}.
\]
To see this, open the two arm Gauss sums at coefficient \(1\). The ordinary character sum over \(\chi_1\), with \(\chi_2=\psi\bar\chi_1\), forces the two Gauss residues to have the same quotient by the respective residues \(x,y\); summing that quotient gives the second Gauss sum. The projection conditions are in the vectors, so the completion is valid with all exact indicators.

In the sum over primitive product inducers modulo \(f\), put \(n=x+y\). The extra-prime Möbius formula from the delta transition gives a first divisor \(t\mid(v,N)\) and a second divisor \(u\mid(v,n)\), with \((v/t,f)=(v/u,f)=1\). Their weights have absolute values at most \(t\) and \(u\), respectively. The primitive Gauss product has magnitude \(f\); its sign factor cancels the minus in the character of \(-N/t\). After dropping terms with \(N/t\) not a unit modulo \(f\), the remaining character sum is over \(\psi^*(n/u)\overline{\psi^*}(a)\), where \(a=(v/u)(N/t)(v/t)^{-1}\bmod f\) is a unit. Primitive orthogonality expands this as
\[
 1_{(n/u,f)=1}\sum_{d\mid f}\mu(f/d)\varphi(d)
                  1_{n/u=a\bmod d}.
\]
Any \(d\)-congruence already enforces \((n/u,d)=1\); expand the other local unit conditions over \(c\mid\operatorname{rad}(f)\) with \((c,d)=1\), imposing \(c\mid n/u\). Solving CRT on \(n/u\) first gives one congruence for \(n\) modulo \(\ell=udc\mid q\). This remains valid at non-squarefree moduli, including when \(u\) is not a unit modulo \(f\). It invokes no positivity of the actual weighted pairing.

The absolute sum of all such completed congruence weights is at most
\[
 \frac f{\varphi(q)}\,(g\tau(v))\,(v\tau(v))\,
  \sum_{d\mid f}\varphi(d)\,2^{\omega(f)}
 = \frac q{\varphi(q)}f\,g\,\tau(v)^2 2^{\omega(f)}.
\]
This is a bound for the completed fiber, not a pointwise estimate for a further arbitrary selection of character pairs.

To preserve the original exact common-conductor condition, at fixed \(f\) write
\[
 1_{\gcd(d_1,d_2,f)>F}
   =\sum_{\substack{h\mid f\\h\mid d_1,\ h\mid d_2}} a_F(h),
 \qquad
 a_F(h)=\sum_{e\mid h}\mu(h/e)1_{e>F}.
\]
Each summand adds an independent arm indicator. The completion above thus still applies, at cost \(\sum_{h\mid f}|a_F(h)|\le d_{(3)}(f)\), where \(d_{(3)}\) counts ordered triples of positive integers of product \(f\). This is an exact decomposition, not replacement of the common-conductor condition by separate thresholds.

## 4. Uniform summation and the scope of the shifted test

Keep the factor \(J_q\) exact. Since \(q=fgb\), multiplication of the weight bound by \(J_q\) gives
\[
    J_q f g = \frac{N}{Q b}.
\]
The harmless quotient \(q/\varphi(q)\) is bounded by a fixed log power. Moreover \(\tau(gb)^2\le\tau(g)^2\tau(b)^2\), and the elementary divisor inequalities \(2^{\omega(f)}d_{(3)}(f)\le d_{(6)}(f)\) and \(\tau(b)^2\le d_{(4)}(b)\) give the relevant mean bounds. For the first inequality one may use \(2^{\omega(f)}\le\tau(f)\) and \(d_{(j)}(m)d_{(k)}(m)\le d_{(jk)}(m)\): at a prime power, any pair of ordered weak compositions of the exponent is the row and column margins of a nonnegative integer matrix; choose one such matrix deterministically to give an injection. Dropping the constraint \(g=(v,N)\) after parametrizing \(g\mid N,\ v=gb\) only enlarges an absolute sum. Sum first over \(f\le 2Q/(gb)\) to obtain
\[
  \ll N L^{C'}\left(\sum_{g\mid N}\frac{\tau(g)^2}{g}\right)
                \left(\sum_{b>W}\frac{\tau(b)^2}{b^2}\right).
\]
The second sum is \(O((1+\log W)^3/W)\) by dyadic summation of \(d_{(4)}\). The first is bounded by
\[
 \prod_{p\mid N}\sum_{j\ge0}(j+1)^2p^{-j}
 =\prod_{p\mid N}\frac{1+1/p}{(1-1/p)^3}
 \ll(\log L)^{C''}.
\]
Indeed the logarithm of the local factor is \(O(1/p)\); for \(p\le L\) use the usual upper bound on the sum of reciprocal primes, and for \(p>L\) use at most \(L/\log L\) such prime divisors of \(N\). This proves the estimate, after enlarging \(C'\).

For the existing shifted matrix with \(Q=N^{.45}\), \(M_0=\lfloor N^{.005}\rfloor\), and \(t_i=1000i\), one has \(J_q\ge N^{.10}/2\), so the proof is uniform entrywise even with the original shared \(>F\) condition. Taking \(W=N^\kappa\) yields an entry error \(O(N^{1-\kappa}L^{C'})\) and an operator error \(O(N^{1+.005-\kappa}L^{C'})=o(H)\) when \(\kappa>.005\). The scalar logarithmic cutoff does not imply this polynomial-size operator statement at \(W=L^K\); that would require a separate weighted spectral-energy argument.

The cutoff does not have a sign. In particular prime shelf moduli \(q\nmid N\) with both arms and the product of conductor \(q\) have \(b=1\) and all survive. On such a modulus the completed full-product physical kernel is
\[
 q\bigl(1_{x+y=N\bmod q}
       -(q-1)^{-1}1_{x+y\ne0\bmod q}\bigr).
\]
Its reflection \(x\mapsto N-x\) has two-cycles on the allowed unit set away from \(x=N\). Even for real centered vectors it admits both signs: on the two entries of one such cycle take opposite signs for a negative quadratic value, or take equal signs on one cycle and cancel the mean by equal opposite signs on a second disjoint cycle for a positive quadratic value (for all sufficiently large \(q\)). These test vectors do not describe primes; they show that the support condition itself gives no sign control. Neither positivity of the real binary count nor a complete Goldbach proof is obtained here.
