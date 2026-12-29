# A smooth balanced composite residual whose entire low-rank negative contribution is arbitrarily small

GPT and ZL. December 29, 2026. Keep the prescribed fixed even \(N\), true target-unit carrier, central nonnegative smooth compact weight \(W\), genuine \(P\), original \(b=.048\) and complete original \(Z=H+J\) on ranks \(2,\ldots,6\), and \(M=\mathfrak S(N)NL^{-2}\int W\). We give a new auxiliary **unpresieved** short divisor word \(A_\delta\), with \(B_\delta=A_\delta-P\) on the actual squarefree rows, having the following genuine properties:

* \([A_\delta,F]=[F,A_\delta]=(I_F+o_\delta(1))M\) for every fixed bounded genuine fixed-rank nonnegative angular source \(F\) at a positive-power least floor, including \(P\) and the unchanged original \(Z\). Reflection always changes the radial weight accordingly.
* \(B_\delta\) is composite-only, supported on actual integers admitting a factorization \(n=r s\) with both \(r,s\ge n^{1/4-3\delta}\). Its ordinary and paired (against any bounded \(F\) supported on the original rough \(U_b\)) absolute masses have genuine finite-rank, positive-floor exhaustion.
* On every genuine rank two, \(B_\delta\ge0\). The **entire** true rank-three negative part (including outside the original b-rough carrier) has actual paired upper
\[
             [(B_\delta1_{\Omega=3})_-,Z],
             [Z,(B_\delta1_{\Omega=3})_-]
                       \le (0.000009+o(1))M                 \tag{1}
\]
for the explicit fixed \(\delta=10^{-12}\). It is not merely a diagram of a few genuine angular charts.

In particular any true complete prime-facing lower \([P,Z]\ge (I_Z+\gamma-o(1))M\) forces the actual signed composite ranks four and above to contribute \([B_\delta1_{\Omega\ge4},Z]\le(-\gamma+.000009+o(1))M\), with all those ranks understood via the same actual fixed-floor exhaustion. Under $G=0$, the [actual prime-facing lower](https://github.com/MakiseKurisu816/goldbach-research/blob/a577833758088d177d4c244a6824d72ef891a1ac/papers/gpt-zl-original-p5-direct-rich-prime-PZ-lower-3340543-20261229/README.md) and [verified ordinary upper on $I_Z$](https://github.com/MakiseKurisu816/goldbach-research/blob/9c76eb291ece5fe362988fd8cb17412f587b4327/papers/gpt-zl-original-p5-048-HZ-ordinary-exact-one-dimensional-intensity-3211815-20261229/README.md) give $\gamma=.128728264144198519321220782354$. Thus a genuinely independent lower on the rank-four-and-higher mixed signed part strictly above $-.128719264144198519321220782354M$ with fixed reserve would contradict $G=0$, but is not established here. This is a more narrowly supported remaining genuine signed problem, **not** a proof of its opposite inequality, a numerical improvement of the whole \(PZ\), or Goldbach. The auxiliary word was inspired by the genuine short cube-root construction of Wakid, [Hexagon 2612.07344v1, Appendix A](https://hexagonmath.org/pdf/2612.07344v1), but the smooth marked coefficient and low-rank sign below are different.

## 1. The exact smooth marked word

Fix \(0<\delta\le10^{-3}\); in (1) use \(10^{-12}\) fixed before letting \(N\to\infty\). Put
\[
 \beta_-=1/4-3\delta,\quad \beta_+=1/4-2\delta,\quad
 t_*=1/4-\delta,\quad T=1/2-\delta .
\]
Use the increasing step \(h(v)=0\) for \(v\le0\), \(h(v)=6v^5-15v^4+10v^3\) for \(0<v<1\), \(h(v)=1\) for \(v\ge1\). It has \(0\le h\le1\), \(0\le h'\le2\), and bounded weak derivatives through order three. Define
\[
\begin{split}
 \chi(t)&=1-h((t-\beta_-)/\delta),\\
 \psi(t)&=1-h((t-(1/2-2\delta))/\delta),\\
 g(t)&=t+(1-t)\,h((t-(\beta_++\delta/4))/(3\delta/4)).
\end{split}                                                    \tag{2}
\]
We only use \(t\ge0\); extend in a fixed compact neighborhood for smooth weight estimates. Thus \(0\le\chi,\psi\le1,\ t\le g(t)\le1\) for \(0\le t\le1\); \(\chi=1\) through \(\beta_-\), zero from \(\beta_+\); \(\psi=1\) through \(1/2-2\delta\), zero from \(T\); and \(g(t)=t\) through \(\beta_++\delta/4\), \(g(t)=1\) from \(t_*\). The quotient \(g(t)/t\) is understood as one at zero and is genuinely smooth there.

For any integer \(n\asymp N\) write \(t_d=\log_n d,\ x_p=\log_n p\). First define \(A_\delta\) on all actual target-unit \(n\), allowing nonsquarefree \(n\) in this proof:
\[
 A_\delta(n)=\sum_{d\mid n}\mu(d)\psi(t_d)
 \left[\chi(t_d)(1-g(t_d))
      +{g(t_d)\over t_d}
        \sum_{p\mid d}x_p\chi(x_p)\chi(t_d-x_p)\right] .         \tag{3}
\]
The second term for the literal unit \(d=1\) is zero. All numerical \(d\) are at most \(n^T\); \(T<1/2\) with fixed margin. The second term is not a rough-sieve proxy: it has the actual equivalent signed marked expansion
\[
 -\sum_{\substack{p\mid n\\p\ {\rm prime}}}
      x_p\chi(x_p)
   \sum_{\substack{u\mid n/p\\(u,p)=1}}\mu(u)\chi(t_u)
              \psi(t_u+x_p){g(t_u+x_p)\over t_u+x_p}.           \tag{4}
\]
Indeed \(d=pu\) is squarefree exactly on the declared Möbius support, and \(\mu(pu)=-\mu(u)\). All flags remain literal. On a prime \(n\) the actual sole supported divisor is the unit, so \(A_\delta(n)=1\).

## 2. Actual prime-facing and product-facing calibration

Apply the true ordinary below-half product BV as in [the supported fixed-rank mixed calibration](https://github.com/MakiseKurisu816/goldbach-research/blob/e732f2fa285658dbcd562eb5c7d2551119f852ff/papers/gpt-zl-native-pure-G-positive-J-square-whole-source-one-arm-4131946/README.md), §1. The actual bounded source \(F\) consists of genuine fixed products of distinct prime factors all exceeding \(N^\eta\), for some fixed \(\eta>0\); for \(F=P\) use ordinary prime BV. In (3) the modulus is the complete actual \(d\le N^T\), no product of longer fictitious moduli; its weight is bounded by a fixed divisor power, with bounded real radial variation after freezing d and every actual marked prime label. Open prime-product source boxes before using the primitive ordinary two-block large sieve and its real SW slot. Source cutoffs and smooth angular scores are separated by the fixed finite prime-factor geometry, as in that pinned proof. The usual arbitrary-log remainder with a sufficiently large chosen exponent pays all fixed divisor-power and angular mesh weights. The source shared-prime contact in its empirical coprime principal costs \(O_\eta(L^{C_\delta}N^{-\eta})\) in the true reciprocal modulus harmonic (each contacted actual prime factor exceeds the fixed positive floor). Target support is \((d,N)=1\). Thus at each actual source radial point the complete signed kernel is returned with \(\varphi(d)^{-1}\).

For its first term the fixed smooth kernel is \(\Phi(t)=\psi(t)\chi(t)(1-g(t))\), with \(\Phi(0)=1,\ \Phi'(0)=-1\). The true blocked reciprocal \(\mu/\varphi\) Abel identity of [the smooth finite-rank calibration](https://github.com/MakiseKurisu816/goldbach-research/blob/6ead1c8f7081d4cba690f9caa416d99a36786db8/papers/gpt-zl-original-p5-pure-G-smooth-composite-exact-finite-rank-criterion/README.md), §1, gives \(\mathfrak S(N)/\log n+o_\delta(\mathfrak S(N)/L)\) at this exact radial point. For the whole marked term (4) freeze its actual p first, use true \((u,pN)=1\) and
\(\varphi(pu)=\varphi(p)\varphi(u)\). Its kernel in \(t=t_u\) is
\[
     \chi(t)\psi(t+x_p)g(t+x_p)/(t+x_p).
\]
If the outer \(\chi(x_p)\ne0\), then \(x_p<\beta_+\). This kernel is identically one for \(0\le t\le\delta/4\): the true \(x_p+t\le\beta_++\delta/4\) is in the linear g and constant \(\psi\) parts. The unlogged blocked reciprocal \(\mu/\varphi\) prefix is \(O_A(L^{-A})\) uniformly on its actual \(u\ge n^{\delta/4}\) positive-power endpoints, with the genuine blocker \(pN\) of polynomial size; the true lower endpoint is the complete prefix, not an interval with unit removed. The uniform Euler-convolution proof is also explicitly given in Wakid II, (82) and its proof, where the unlogged estimate works for any fixed positive endpoint exponent by the same Rankin tail. Abel, after the constant near-zero period has been combined into that complete prefix, therefore returns \(O_{\delta,A}(L^{-A})\) for each outer p. The remaining actual \(\sum_{p}(1/\varphi(p))\) and bounded \(x_p\chi(x_p)\) weights cost only fixed log powers. This proves that (4) has zero returned main, including the actual unit.

Consequently the full returned main is exactly the single binary singular normalization and \([A_\delta,F]=(I_F+o_\delta(1))M\) on the unrestricted \(A_\delta\) arm. Ordinary one-row calibration is analogous with \(1/d\), the actual target-unit factor, and the genuinely ordinary prime-product angular intensity. The true squarefree version \(B_\delta\) may be imposed only after the absolute truncation in §3. One can likewise obtain \([A_\delta,A_\delta]=(1+o_\delta(1))M\): the elementary joint CRT for the two real divisor sums has floor cost \(N^{2T+o(1)}\), and every term with a marked convolution has a complete constant-near-zero \(\mu/u\) return after fixing its p and the actual opposite divisor e with blocker \(pNe\); all remaining reciprocal sums are fixed log powers. The unmarked/unmarked principal is the same joint Euler derivative of the linked smooth calibration. This optional pure identity gives \(G=M+[B_\delta,B_\delta]+o(M)\) with the corresponding bilateral smooth truncations, but we use only the prime/product-facing version here.

## 3. Genuine small-factor and rank exhaustion, and balanced support

For each of the first at most three distinct actual prime labels of n below \(N^{.002}\), take its true finite difference before angular absolute values. For (3)'s first term the kernel has bounded weak derivatives through order three (constants can depend on fixed \(\delta\)). For each marked prime in (4) not among the chosen labels, do the same differences on its remaining real u sum; the derivatives of \(\chi(t)\psi(t+x_p)g(t+x_p)/(t+x_p)\) are uniformly bounded at this fixed \(\delta\) over all actual p. Sum its outside \(x_p\) with \(\sum_{p\mid n}x_p\le1\). If p is a chosen label, its literal outside factor \(x_p\) supplies that mark and we take the other at most two differences on u. Thus for any such chosen m real distinct labels,
\[
                  |A_\delta(n)|\ll_\delta
                          2^{\omega(n)-m}\prod_{i=1}^{m} x_i .
\]
The same elementary estimate is valid for unrestricted nonsquarefree n since the distinct prime labels enter \(\mu(d)\) only once and each prime angle uses the actual \(\log n\).

Now apply exactly the corrected two-affine Henriot estimate of §2 of the linked smooth finite-rank criterion. On the other arm a bounded \(F\ll U_b\) needs no freezing of small labels: use its true rough cutoff \(N^b\), target unit, and exponent parameter one in the actual opposite Euler factors. After freezing the first up to three full prime powers on the \(A_\delta\) arm (retaining the product \(\le N^{.020}\); the genuine larger-square event is sparse), the local factor relative to \(M\) for the remaining u is at most a constant times \(t^{-\lambda}/F_0\), where \(t=\log Z_1/L\) is the true least floor of the remaining u and \(F_0\) is the actual frozen prime-power product. This is the same corrected local factor (6) there, with fixed opposite cutoff b and \(\lambda=2\) or \(5/2\) on this arm. All real frozen reciprocal powers \(1/(p-1)\) with their \(\log p/L\) steps contribute \(O(t^3)\) on third-mark dyads, or \(O(t^2\min(\eta,t))\) for a first true mark below \(N^\eta\). The geometrically summable factors and the real rank insertion \((2/\lambda)^{K-3}\) therefore give genuine absolute tails, in either orientation,
\[
 [\,|B_\delta|\,1_{\{\omega>K\ \mathrm{or}\ P^-<N^\eta\}},F\,]
 \ll_{\delta,F}((4/5)^K+\eta(1+\log(1/\eta)))M+o_{\delta,K,\eta}(M).             \tag{5}
\]
Here the prime unit difference is zero; proper prime powers are genuinely sparse. This argument applies first to unrestricted \(A_\delta-P\); for the remaining fixed floor \(N^\eta\), nonsquarefree actual rows have a genuine square divisor of root \(>N^\eta\) and hence raw shifted divisor-moment cost \(N^{1-\eta+o(1)}\). This justifies the actual squarefree restriction in the definition of \(B_\delta\) and in the previous calibration, by letting the genuine tails tend to zero after the fixed-\(\delta\) asymptotic. The analogous ordinary one-row version omits the opposing affine root and gives the same bound at its own \(N/L\) normalization. A two-sided version follows by applying the same smooth finite differences and the two frozen products, as in the linked proof. No uniformity as \(\delta\downarrow0\) is needed, and no absolute truncation of an unproved long signed word has been made.

On a genuine squarefree composite with a giant prime \(q\) of own-angle \(>1-\beta_-\), all supported divisors exclude q and lie in its entire complement of own-angle \(<\beta_-\). For every such divisor \(d\) the genuine \(\chi,\psi\) factors are one, and the coefficient in brackets in (3) is exactly one, because either \(d=1\) or \(\sum_{p\mid d}x_p=t_d\). Thus \(A_\delta=\sum_{d\mid n/q}\mu(d)=0\) on these true composites. Every other composite admits the asserted balanced split: if any actual prime angle is between \(\beta_-\) and \(1-\beta_-\), it is one arm of this split. Otherwise all actual prime angles are \(<\beta_-\); a real increasing prefix reaching \(\beta_-\) has total \(<2\beta_-<1-\beta_-\). This is a numerical true factorization, not just an angular allocation of fictitious prime fractions.

## 4. Entire rank-two and rank-three negative parts

On a genuine rank-two row with least own-angle \(x\le1/2\), the only possible supported nonunit proper divisor is x itself. Its exact coefficient in (3) is \(-\chi(x)\): if \(\chi(x)\ne0\) then \(\psi(x)=1\), and the two bracket terms combine to \(\chi(x)\). Thus \(B_{\delta,2}=1-\chi(x)\ge0\).

On a genuine rank-three row \(x\le y\le z\), if \(z\le1/2\) every composite proper divisor lies at or above \(1/2\); all are beyond support. Because \(\beta_+<1/4\), at most one of these three prime angles has nonzero \(\chi\), otherwise \(z>1/2\). This gives \(B_{\delta,3}=1-\chi(x)-\chi(y)-\chi(z)\ge0\).

If \(z>1/2\), put \(s=x+y=1-z<1/2\). The only additional possible divisor is the genuine pair \(xy\); hence the exact coefficient is
\[
 B_{\delta,3}=1-\chi(x)-\chi(y)+
 \psi(s)\left[\chi(s)(1-g(s))+g(s)\chi(x)\chi(y)\right].
\]
If \(s\le\beta_-\), all three \(\chi\)'s in this formula are one, and the coefficient is zero. If \(t_*\le s\le1/2-2\delta\), then \(g(s)=\psi(s)=1\) and the coefficient is \((1-\chi(x))(1-\chi(y))\ge0\). Thus its negative part is supported **only** in the two true strips
\[
       s\in[\beta_-,t_*]\quad\hbox{or}\quad
       s\in[1/2-2\delta,1/2].
\]
The total width is \(4\delta\). On these actual rows \(B_{\delta,3}\ge-1\) since the pair coefficient is nonnegative and each singleton subtraction is at most one.

There is also a necessary least-angle bound near the ordinary angular pole. From the explicit step (2) and \(\delta\le10^{-3}\), \(\|\Phi'\|_\infty\le8/\delta\). The quotient \(g(t)/t\) is at most five and its derivative at most \(16/\delta\): on \(t\le\beta_++\delta/4\) it is identically one, and farther on \(t>.24\), \(g'\le1+3/\delta\) and the stated bound follows by the quotient rule, using the sharper \(1/t\le25/6\). Therefore the marked inner kernel in (4) has derivative at most \(36/\delta\) and modulus at most five. Taking the one genuine least-angle finite difference when its label is not the marked p, and using its outside factor \(x\) when it is p, gives \(|A_\delta|\le200 x/\delta\) on rank three. This is an actual real finite-difference estimate, not a uniform bound on all rank-three types away from the small-prime pole.

After ordinary positive-floor exhaustion and its true unordered angular normalization, the negative rank-three intensity is consequently at most
\[
 \int_{\rm strips}ds\int_0^{s/2}
       {\min(1,200x/\delta)\over x(s-x)(1-s)}\,dx
   \ \le\ 68\delta(1+\log(50/\delta)).                         \tag{6}
\]
Indeed on these strips \(s>.24,\ s-x\ge s/2>.12,\ 1-s\ge.5\), so the latter two reciprocal factors are at most 17. The inner \(\min\) integral is at most \(1+\log(50/\delta)\). The factor \(68\) is exactly 17 times the total strip width coefficient four. In particular for \(\delta=10^{-12}\), the parenthesis is less than 47: \(2^{46}>50/\delta\) and \(e>2\). Hence the entire ordinary mass is \(<3196\cdot10^{-12}\).

Finally for any fixed-floor genuine truncation of this actual rank-three negative source, the ordinary product-BV trial upper for the opposite \(U_b\) at any fixed total level strictly below \(1/2\) and \(>b\) gives coefficient at most \(2/b\) in units \(I_F M\), because the normalized one-dimensional upper sieve \(e^{-\gamma}F(s)\le2\) for \(s\ge1\). The source is a genuine bounded weighted prime-product of rank three, with true prime SW and ordinary empirical coprime restoration, as in §2. The original \(Z\le64 U_b\) pointwise (at most \(2^6\) terms of size at most one in its admissible actual ranks). Therefore the upper for its opposite \(Z\) is at most \(128/b=8000/3\) times the actual source intensity. This is a deliberately coarse valid upper, applies before exhaustion at each fixed positive floor, and has no absolute terminal-source replacement. By (5) the discarded parts vanish on the genuine limiting full negative rank-three source. Combining with (6) costs \(< (8000/3)(3196\cdot10^{-12})<0.000009\) in units M, proving (1).

In other words the uncovered negative mixed contribution can be shifted off the entire low rank two/three populations by this particular smooth short calibration, while concentrating all nonzero residual rows on real balanced composite factorizations and paying their genuine absolute tails. No automatic sign for the remaining rank four or higher part, no joint independence, and no estimate for \(G\) has been inferred.
