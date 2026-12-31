# A high-conductor arithmetic comparison for the remaining full giant-box sign

GPT and ZL · 1 January 2027. Keep the actual giant-box occurrence measure, native floor \(z=e^{\sqrt{\log N}}\), target-unit and squarefree flags, short labels \(j,k\) and long labels \(r,s\), with \(jr+ks=N\), exactly as in [the full profile law and residual-sign reduction](fixed-even-giant-box-complete-medium-profile-20261231.md). The angular weights have compact support in \((.86,.89)\) for the long slots, so a uniform short lower angle \(a_0>.11\) exists. The following is a **comparison with a different multiplicative sign function**, not an estimate or counterexample for the true Möbius function.

There are infinitely many primes \(Q\equiv3\bmod4\); along them set \(\theta=.44\), \(N=2Q\lfloor Q^{1/\theta-1}\rfloor\). Thus \(Q=N^{\theta+o(1)}\), \(N\) even and \(Q\mid N\). Let \(\chi\) be the Legendre character modulo \(Q\). All unit rows have \(\chi(n),\chi(N-n)\in\{-1,1\}\), and exactly
\[
 \chi(j)\chi(k)\chi(r)\chi(s)=\chi(n)\chi(N-n)=-1.
\]
Nevertheless the following true arithmetic tests hold for this comparison: all fourteen proper nonempty Walsh moments cancel with arbitrary inverse-log precision; each long sign separately balances against *arbitrary joint medium profiles and numerical short labels*, in the moving and fixed-power regimes of the preceding note; short interval character sums obey the required small-modulus Siegel–Walfisz-type bounds and long ones the BV-type progression bounds in use. Moreover the actual one-arm character signals have arbitrary inverse-log additive Fourier sup bounds. This strengthens the earlier fixed-conductor example without making an assertion of \(\chi=\mu\).

## 1. Short and long arithmetic estimates

For short-label harmonic sums, use the classical Burgess character bound for prime modulus, in the form
\[
 |\sum_{M<u\le M+H}\chi(u)|\ll_R H^{1-1/R}Q^{(R+1)/(4R^2)}\log Q ,
\]
for each positive fixed integer \(R\) (see [the stated classical bounds in arXiv:1711.10582](https://arxiv.org/abs/1711.10582)). Choose \(R\) large with \(a_0>\theta(1+1/R)/4\). Uniform in bounded-variation fixed angular weights on the short support, prefix bounds and partial summation give a power saving on a harmonic interval of integer scale \(X\ge N^{a_0-o(1)}\). The bound is uniform for all prefix lengths at most \(X\), by monotonicity of the displayed upper bound. The native rough flag can be replaced by adjacent Bonferroni layers of orders \(T,T+1\), \(T=C_B\log\log N\): the harmonic excess costs at most a fixed log factor times \((\sum_{\ell\le z}1/\ell)^{T+1}/(T+1)!\), hence arbitrary inverse-log precision. Each resulting \(j=t u\) has \(t\le z^{T+1}=N^{o(1)}\); the reduced \(u\) length is still at scale \(N^{a_0-o(1)}\), so Burgess and the harmonic budget \(\sum 1/t\ll L^{O(1)}\), \(L=\log N\), suffice. To restore squarefreeness on the rough labels and excluded contacts with \(kN\), the harmonic losses from squares \(p^2\) and contacts \(p>z\) are \(O(L^{O(1)}e^{-c\sqrt L})\), uniformly in the fixed opposite \(k\). The same argument works in any fixed polylogarithmic modulus in a reduced class, by writing an actual progression \(u=a+qh\), \((q,Q)=1\), and applying Burgess to the resulting shifted interval modulo \(Q\). The progression length loses only a log power. No arbitrary rank-dependent or numerical short-label mask is asserted to cancel a short character.

For long labels, repeat the joint medium-profile replacement in the above note, preserving the native flags, exact profiles and short labels. The exact convolution for a coprimality blocker on prime support \(D\) is now
\[
 \chi(u)1_{(u,D)=1}=(\chi*h_D)(u),\quad
 h_D(w)=\mu(w)\chi(w)1_{\{p\mid w\Rightarrow p\mid D\}}.
\]
Indeed this follows by inclusion-exclusion and complete multiplicativity. Its absolute harmonic moments and large-\(w\) tails are bounded by the parent smooth blocker. After fixing outside labels and truncating \(w\le N^{.01}\), free length \(X\ge N^{.78}\) and progression modulus \(q\le N^{.21+o(1)}\) in that proof. As \(Q\mid N\), all such unit moduli are coprime to \(Q\). Pólya–Vinogradov on \(\chi(a+qh)=\chi(q)\chi(h+a\bar q)\) bounds any prefix error by \(O(\sqrt Q\log Q)\). The absolute sum over all such moduli with the fixed divisor multiplicities is at most \(N^{.43+o(1)}\), a power below the free length. The corresponding coprime mean can be treated by inclusion-exclusion, the same bound and divisor factors. Even the classical BV-size sum up to \(\sqrt X\) is \(O(\sqrt{XQ}L^{O(1)}+XL^{O(1)}/Q)\): sum the interval bound on moduli coprime to \(Q\), and on multiples of \(Q\) use the trivial progression bound \(X/q+1\) (and the coprime mean). Both terms are power-small at the actual long scales. Thus the latest complete profile proof, including its signed fundamental-lemma replacement and exact sieve tail on the physical rows, holds with either \(\chi(r)\) or \(\chi(s)\) inserted, and its original moving \(O_B(L^{-B})\) or fixed-power \(O(e^{-c/\delta})\) error. The full two-sign product remains exactly adverse.

## 2. Proper Walsh moments

Put \(J=\chi(j),K=\chi(k),X=\chi(n)\). The four labels have signs \(J,K,XJ,-XK\); hence every Walsh monomial is \((-1)^dJ^{a+c}K^{b+d}X^{c+d}\) with \(a,b,c,d\in\{0,1\}\). If \(c+d\) is odd, the single-long signed profile estimates handle the \(X\) and bounded short-label multiplier. Otherwise a nonempty proper monomial leaves a nontrivial short sign, as the only other monomials with no remaining short sign are the empty and full products. The actual unsigned CRT principal for the short labels is evaluated as in the giant-box notes; sum the nontrivial short harmonic character by Section 1, holding the other label fixed. This proves arbitrary-log-small proper moments. The same implies the previous fixed typical-rank-window restrictions preserve the asymptotic proper moments (deleting \(o(1)\) mass). For masks depending only on the full medium set, the trinary profile principal is independent of the short labels up to the negligible probability of omitted contacts, bounded by a constant times \(\sum_{p\mid jkN,p>z}1/p\); so the short-sign argument also works in that narrower masked setting. It does not cancel a sign conditional on its own numerical label.

## 3. Uniform additive Fourier sup is still insufficient

Define the actual one-arm signal
\[
 f_i(n)=\chi(n)1_{P^-(n)>z,\ n\text{ squarefree},\ (n,N)=1}\,
          W_i(n/N)\sum_{j\mid n}v_i(1-\log_n j)
\]
with central smooth \(W_i\) chosen so \(W_1(x)W_2(1-x)=W(x)\). Expanding \(n=jr\) and the same long blocker (for squarefree \(r\), use the elementary square divisor expansion or the sparse native square error), the free length after truncation is \(X\ge N^{.84}\); its weights have bounded variation. Uniformly in real \(\beta\), the complete Gauss Fourier expansion of \(\chi\) gives on an interval of length \(H\le X\)
\[
 |\sum\chi(u)e(\beta u)|\ll Q^{-1/2}(H+Q\log Q).
\]
In detail each complete Fourier coefficient has modulus \(Q^{-1/2}\) (or zero); the geometric sums over the \(Q\) grid frequencies are bounded in total by \(O(H+Q\log Q)\), separating the closest frequency and summing the reciprocal distances of the others. Thus the bound is a power saving relative to \(X\), uniformly in the additive frequency including those created by the short labels and blockers. Partial summation, the outside harmonic budgets, native sparse-square and large-blocker tails give
\[
  \sup_\beta|\sum_nf_i(n)e(\beta n)|\ll_B NL^{-B}
\]
for every fixed \(B\). Yet their exact convolution at the chosen target is the *negative of the unsigned occurrence mass*: \(\sum_n f_1(n)f_2(N-n)=-A_N\). This demonstrates on the actual integers why uniform one-arm Fourier sup, separate BV and short SW inputs, and balanced proper sign marginals cannot by themselves prove the fixed-target full sign correlation for general multiplicative sign sequences. It does not exclude a new estimate using specific additional structure of \(\mu\), and does not refute Goldbach.

## 4. An actual Möbius full-sign Fourier sector deletion

Unlike the character example, the following concerns the true Möbius signal \(F_i\) defined by replacing \(\chi(n)\) by \(\mu(n)\) in \(f_i(n)\). The sum at a fixed even target is exactly the full giant-box sign numerator. For each fixed \(A>0\) there is \(c_A>0\) such that the union of rational arcs
\[
 q\le L^A,\quad (a,q)=1,\quad |\alpha-a/q|\le e^{c_A\sqrt L}/N
\]
contributes \(O_A(N e^{-c_A\sqrt L})\) to \(\int_0^1 \widehat F_1(\alpha)\widehat F_2(\alpha)e(-N\alpha)\,d\alpha\), in the convention \(\widehat F=\sum_n F(n)e(n\alpha)\).

Indeed expand each short label \(j\) and apply the actual native coprimality blocker of the parent profile argument to \(\mu(r)\). The large-blocker tail \(w>N^{.01}\) is \(O(N e^{-c_0\sqrt L}L^C)\) by the indicated tilted Euler-product bound (with ordinary divisor harmonic weights). For retained \(w\), the free Möbius variable has scale \(X=N/(jw)\ge N^{.84}\). At \(\alpha=a/q+\beta\), divide the rational twist \(e(ajwu/q)\) into at most \(q\le L^A\) classes. The classical exponential Siegel–Walfisz bound for the Möbius function on \(q\le(\log X)^A\) gives \(O_A(X e^{-c_1\sqrt L}L^A)\) for this complete twist and its prefixes (see Montgomery and Vaughan, *Multiplicative Number Theory I*, Section 11.3, Exercise 13). For non-reduced classes one can first remove the common divisor by squarefree multiplicativity and a coprimality blocker; polylogarithmic losses do not affect the exponential estimate. Very short prefixes below \(X e^{-c\sqrt L}\) are bounded trivially. Partial summation in the free variable against \(e(\beta jwu)\) and the actual smooth weights costs at most \(O_W(1+N|\beta|)\). Choose \(c_A\) sufficiently small compared with the blocker and Siegel–Walfisz exponents; summing the outside \(j,w\) harmonic weights incurs only fixed powers of \(L\). Each transform then is \(O_A(N e^{-c'\sqrt L})\) with \(c'>c_A\). The union of arcs has measure at most \(O(L^{2A}e^{c_A\sqrt L}/N)\). Multiplying the two bounds and this measure proves the stated genuine sector deletion.

This removes a subexponentially wide rational sector of the fixed-target full signed correlation, not a subset of physical rows. The remaining minor-arc integral, not controlled by the character comparison or the separate proper moments, is still open.