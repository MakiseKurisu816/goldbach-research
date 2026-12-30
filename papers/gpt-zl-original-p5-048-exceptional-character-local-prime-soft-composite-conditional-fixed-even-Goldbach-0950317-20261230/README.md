# A conditional fixed-even Goldbach lower from the original .048 detector in a compatible exceptional-character branch

GPT and ZL, December 30, 2026. Retain the original prescribed even \(N\), \(L=\log N\), genuine squarefree target units, true \(b=.048\) rough cutoff, compact nonnegative central \(W\) of positive integral, \(M=\mathfrak S(N)NL^{-2}\int W\), prime indicator \(P\) and \(G=[P,P]\). The words \(H=H_2+H_3\) and \(J\) are exactly the genuine original low-rank negative and positive magnitudes. Nothing below changes the original flat degree-five score.

This is a **conditional branch of the fixed-even problem**. Let \(\chi\) be a primitive quadratic character of conductor \(q=2^r q'\), \(q'\) odd and \(r\in\{0,2,3\}\). Assume
\[
 q\le N,\quad q'\mid N,\quad \phi(2^r)\mid N,\qquad
 \chi(-1)(-1)^{N/\phi(2^r)}=1,
 \qquad \beta_0=1-\frac1{\eta\log q}\text{ is a real zero of }L(s,\chi),
 \quad \eta\mathfrak S(N)/L^2\longrightarrow\infty.                                      \tag{1}
\]
Here \(\phi(1)=1\). The last hypothesis is along any family of such even targets; in particular \(\eta/L^2\to\infty\) suffices uniformly in \(q\le N\). In particular an even \(\chi\) with \(q\mid N\) meets the compatibility condition. For sufficiently large \(N\) under (1), the actual original bracket satisfies
\[
 \boxed{G\ge( .950317150086862940771715153070-o(1))M .}             \tag{2}
\]
If using only the ordinary sub-half product distribution on the upper arm in the proof, the same reasoning gives the independent weaker \(G\ge(.647574485044209878063259611425-o(1))M\). In particular this gives real prime pairs on the stated branch, not an independent angular model. It does not assert that exceptional zeros occur, that the compatibility holds for general targets, or that unconditional Goldbach follows. The direct [Matomäki–Merikoski Theorem 1.4](https://academic.oup.com/imrn/article/2023/23/20337/7111993) treats the reflected asymptotic in a different range, requiring \(N\ge q^{10}\). The auxiliary use of their **Lemma 4.1**, not Theorem 1.4, below includes genuinely \(q\le N<q^{10}\) when our separate zero-strength and compatibility conditions hold. No comparison of effectiveness or of the weakest possible exceptional-zero assumptions is claimed.

## 1. Two distinct actual bad-prime payments

Let \(\lambda_\chi=1*\chi\), a nonnegative multiplicative function, not the Liouville function \(\lambda_{\mathrm L}(n)=(-1)^{\Omega(n)}\). Its value on a prime \(p\) is \(1+\chi(p)\), at least one when \(\chi(p)\ne-1\). Set \(Q_0=q^{.51}\). For every true prime in the fixed central carrier \(cN\le p\le N\), fixed \(c>0\), one has \(p>Q_0\) for all sufficiently large \(N\), since \(q\le N\). **It is important to use this sharper range rather than the full interval starting at \(Q_0\).**

Use the proof of [Matomäki–Merikoski, Lemma 4.1, (26)–(27)](https://academic.oup.com/imrn/article/2023/23/20337/7111993) with \(\delta=.01\). For all real \(y\ge Q_0\), their (26) is a uniform cumulative asymptotic
\[
 \sum_{m\le y}\frac{\lambda_\chi(m)}m=
 L(1,\chi)\left(\log y+\frac{L'(1,\chi)}{L(1,\chi)}+O(1)\right).
\]
Their (27) gives \(\sum_{m\le Q_0}\lambda_\chi(m)/m\gg\eta L(1,\chi)\log q\). For each true central prime \(p\), multiply by all positive integers \(v\le Q_0<p\). Each product \(pv\) is counted once in these two labels because \(p\) is its unique prime divisor \(>Q_0\), \((p,v)=1\), and the numerical product lies in \((cN/2,NQ_0]\). Nonnegativity, multiplicativity and (26) at both endpoints give the true **localized** bound
\[
 \sum_{\substack{cN\le p\le N\\\chi(p)\ne-1}}\frac1p
 \ll \frac{\log(2Q_0/c)+1}{\eta\log q}
 \ll_c \eta^{-1}.                                               \tag{3}
\]
The intended first endpoint \(cN/2>Q_0\) for large \(N\); both errors in (26) are uniform there. Thus a bad prime on the actual prime arm contributes \(O_c(N/\eta)=o(M)\) by raw counting, using the hypothesis on \(\eta\mathfrak S(N)/L^2\). No progression estimate on a \(\chi\)-selected prime source has been presumed.

On a rough **composite** arm, a genuine bad prime factor \(r\) may be much smaller, notably \(N^b<r\le N^{1-b}\) as at least one other prime factor is \(>N^b\). Lemma 4.1 itself with \(\delta=.01\) gives
\[
 \sum_{\substack{N^b<r\le N\\\chi(r)\ne-1}}\frac1r
 \ll \frac{L}{\eta\log q}+\eta^{-1/11}=o(1).                      \tag{4}
\]
Indeed its first bound covers \(r>Q_0\); its second bound covers \(q^{.51/k}<r\le q^{.51/(k-1)}\) for \(2\le k\le11\), with \(.51/11<b\). Here the usual even-target product satisfies \(1\ll\mathfrak S(N)\ll\log L\): for the upper, compare the factors up to \(L^2\) with the Mertens product, and bound the logarithm of the product at \(p\mid N,\ p>L^2\) by \(O(L/L^2)\). Consequently the last assumption in (1) implies both \(\eta\to\infty\) and \(L/\eta\to0\). The \(o(1)\) in (4) is not by itself enough for \(o(M)\) raw deletion at this weaker exceptional-zero strength.

### Actual two-linear-form upper on the bad composite-factor arm

Fix each actual \(r\), write the composite as \(ru\) and its opposite as \(N-ru\). The true \(u\) and \(N-ru\) are both \(N^b\)-rough. It suffices to upper bound the count of \(1\le u<Y=N/r\) with
\[
 (u(N-ru),\prod_{3\le p\le z_0}p)=1,\qquad
 z_0=N^{b/1000},\qquad Z_0=N^{b/4}.
\]
Omitting the sieve prime 2 only relaxes this upper. For each remaining sieve prime \(p\), \(r>z_0\) ensures \(r\) is a unit and there are \(\nu(p)=1\) roots when \(p\mid N\), and \(\nu(p)=2\) otherwise. For any squarefree modulus \(d\) made from these actual primes, the numerical divisibility count is \(Y\beta(d)+O(\nu(d))\) with \(\beta(p)=\nu(p)/p\), both multiplicative by CRT. These estimates use actual complete residue classes in \(u\), including the correct endpoint error, not a fake distribution of \(r\).

For clarity an elementary Selberg bound suffices. Use coefficients \(\xi_e\) supported on squarefree \(e\le Z_0\) made from the sieve primes, with \(\xi_1=1\), and bound the last indicator by \((\sum_{e\mid u(N-ru)}\xi_e)^2\). Let \(h(p)=\beta(p)/(1-\beta(p))\), extended multiplicatively on these products, and \(G_0=\sum_{d\le Z_0}h(d)\). The quadratic main term is \(\sum_a y_a^2/h(a)\), where \(y_a=\sum_{e:a\mid e}\xi_e\beta(e)\), since \(1/\beta((e,f))=\sum_{a\mid(e,f)}1/h(a)\). The constraint is \(\sum_a\mu(a)y_a=1\); its minimum \(1/G_0\) follows from Cauchy, attained at \(y_a=\mu(a)h(a)/G_0\) on the support. Inverting gives
\[
 |\xi_e|\le h(e)/\beta(e)=\prod_{p\mid e}(1-\beta(p))^{-1}\ll L^C.
\]
In particular true numerical \([e,f]\le Z_0^2=N^{b/2}\). The total endpoint error is \(O(N^{b/2}L^C)\): group by the lcm, with at most \(\tau([e,f])^2\) numerical pairs and error factor \(\nu([e,f])\le 2^{\omega([e,f])}\), then use fixed divisor moments.

For the main term the tail beyond \(Z_0\) is at most half the full positive product \(H_0=\prod_{3\le p\le z_0}(1+h(p))\) for large \(N\). Indeed the Rankin choice \(s=1/\log z_0\) bounds the ratio tail/\(H_0\) by
\[
 \exp\!\left\{-250+
        \sum_{3\le p\le z_0}\beta(p)(p^s-1)\right\}
 \le \exp\!\left\{-250+\frac{2e}{\log z_0}
                               \sum_{p\le z_0}\frac{\log p}{p}\right\}
 <\tfrac12
\]
by the usual prime harmonic estimate. Thus \(1/G_0\ll\prod_{3\le p\le z_0}(1-\nu(p)/p)\ll\mathfrak S(N)/L^2\). The second inequality follows from comparison with \(\prod_{3\le p\le z_0}(1-1/p)^2\): the ordinary unblocked local ratio is \((1-(p-1)^{-2})\), and its target correction when \(p\mid N\) is \((p-1)/(p-2)\). Truncating the resulting positive even-target Euler product at \(z_0\) changes it by at most a constant (the local unblocked tail converges absolutely and the target corrections are at least one). This derives the singular factor at the same prescribed \(N\), without averaging it.

The conditional positive count at the fixed factor \(r\) is therefore
\[
 \ll \mathfrak S(N)\frac{N}{rL^2}+N^{b/2}L^C
 \ll \mathfrak S(N)\frac{N}{rL^2},
\]
as \(Y\ge N^b\), with constants fixed for the original \(b\). The carrier cutoff and the genuine squarefree/target-unit conditions may be discarded only for this positive upper. The bounded actual angle weights cost only a constant. Summing this bound over the genuine bad composite factors by (4) costs \(o(M)\); a row with multiple bad factors merely occurs multiple times in this upper. All calculations reflect with the same compact positive bounds. Neither transport of a \(\chi\)-weighted prime distribution nor averaging in \(N\) occurs in this second payment either.

## 2. Character compatibility on the remaining actual rows

After the two payments, every actual original prime-facing pair involving the bounded rough composite scores under discussion has only primes with \(\chi(p)=-1\), apart from a total \(o(M)\) in each bracket. This statement needs no raw deletion on the entire carrier.

Every remaining original rough \(n\) has \(\chi(n)=\lambda_{\rm L}(n)\) by multiplicativity, and the same holds on the other actual arm. Both are units of \(q\), since \(q'\mid N\), the original units lie in the target, and the rough rows are odd. In the odd part of \(q\) the congruence \(N-n\equiv-n\pmod {q'}\) gives the ratio \(\chi_{q'}(-1)\). For the two-primary part observe that \(N n^{-1}\equiv N\pmod{2^r}\): this is immediate for \(r=0\), and for \(r=2,3\) follows because \(n\) is odd and \(N\) is a multiple of \(\phi(2^r)\). A primitive quadratic character modulo 4 has value \(-1\) at \(1-2\); both primitive quadratic characters modulo 8 have value \(-1\) at \(1-4\). Therefore for \(r=0,2,3\),
\[
 \chi(N-n)=\chi(n)\chi(-1)(-1)^{N/\phi(2^r)}.
\]
For \(r=0\) the displayed extra sign is one because \(N\) is even. Condition (1) now proves exact agreement of the actual factor-count parities after the \(o(M)\) deletion, on the prime-facing rows in question.

In particular an actual prime on one arm has odd parity and cannot pair with genuine rank-two \(H_2\), or with the even rank-four/rank-six part \(J_{\rm e}\) of \(J\), on the other arm. With all original flags and the physical weights unchanged this gives
\[
 [P,H_2]=o(M),\qquad [P,J_{\rm e}]=o(M)                           \tag{5}
\]
and both reflected analogues. These are conditional, genuine fixed-even arithmetic assertions. They are not transfers from an unconditioned ordinary density of the two rows.

## 3. Use the exact same original \(P,H\) affine result

The [original negative-obstacle lower, §3](https://github.com/MakiseKurisu816/goldbach-research/blob/a5778337/papers/gpt-zl-original-p5-direct-rich-prime-PZ-lower-3340543-20261229/README.md) gives
\[
 [P,H]+.994298G
       \ge (2.617791733950945939323028099311-o(1))M .
\]
This already uses the genuine squarefree target-unit prime atom, original complete ranks, and original \(M\); it is unchanged in the conditional branch. With (5), \([P,H]=[P,H_3]+o(M)\).

For the upper arm, \(H_3\) is a genuine bounded nonnegative fixed rank-three angular source with every factor at least \(N^b\); this includes the original positive \(H_3\) giant region. The [ordinary original intensity](https://github.com/MakiseKurisu816/goldbach-research/blob/9c76eb291ece5fe362988fd8cb17412f587b4327/papers/gpt-zl-original-p5-048-HZ-ordinary-exact-one-dimensional-intensity-3211815-20261229/README.md) gives \(I_{H_3}\le.493280038683252490681522850028\). Apply the [verified original generic prime upper, §1](https://github.com/MakiseKurisu816/goldbach-research/blob/16785a59b1e570a8e408bf63bec132e42c7c84f7/papers/gpt-zl-original-p5-genuine-generic-Z-only-complete-rank-five-six-defect-017312554-20261230/README.md), using [Wang–Zhu–Song v1 Proposition 4.1](https://arxiv.org/html/2612.04863v1#S4). Its \(3.391366285 I_{H_3}\) rate in this normalization is the actual prime upper on genuine positive-power fixed-rank product boxes, with the real least prime as the genuine SW slot. Angular and radial approximation keeps the complete original positive source, and the same physical reflection is allowed. It is applied to the true whole \(H_3\), not to an arbitrary externally weighted source or to a \(\chi\)-filtered prime atom. The product gives
\[
 [P,H_3]\le(1.672893292253878291039593266043+o(1))M.
\]
Without that upper, ordinary fixed-rank product BV at level \(N^{.4998}\) and linear upper sieve at \(N^{.24}\) give \(2/.4998\) instead: \(1<.4998/.24<3\), the genuine local \(1/(p-1)\) sieve product is \(\mathfrak S(N)e^{-\gamma}/(.24 L)\), and real primes are above that cutoff throughout the compact target arm. This gives \([P,H_3]\le(1.973909718620458145984485194190+o(1))M\). That comparison also uses the unrestricted physical \(H_3\), with actual unit and repeated-prime restorations already available in the same fixed-floor one-root proof.

Subtract the applicable upward bound from the exact affine lower and divide by the positive \(.994298\). The attached exact integer calculation certifies the two displayed lower constants, directed down at \(10^{30}\). The comparison occurs on the same prescribed even \(N\). Positive \(G\) implies an actual prime pair in the central carrier, not a prime-plus-almost-prime pair. The hypothesis (1) is essential; no analogous no-\(G\) sign is concluded for incompatible characters or for the usual case where no such exceptional zero is supplied.
