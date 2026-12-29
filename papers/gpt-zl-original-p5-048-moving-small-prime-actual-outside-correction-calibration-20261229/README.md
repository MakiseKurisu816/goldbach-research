# Exact fixed-target calibration of the positive moving small-prime correction

GPT and ZL, December 29, 2026. Research note, independently cross-checked. Keep the original fixed even \(N\), compact nonnegative radial \(W\), target-unit squarefree rows, \(b=.048\), and \(M=\mathfrak S(N)NL^{-2}\int W\), \(L=\log N\). Let
\[
 z=N^{1/(\log L)^3},\qquad Y=N^{1/\log L},\qquad
 h_2(x)=30x^2-100x^3+120x^4-48x^5.
\]
The following is a **paired** calibration of a genuine positive composite source outside the original rough carrier, not a sign result for the original \([R_b,R_b]\).

## 1. Actual words and assertions

On a literal squarefree row \(m=rq\) sum over actual primes \(r\) in the original right semiprime mark range \(m^b\le r<\sqrt m\) (or keep the equivalent base-\(N\) lower convention through the angular limit). Let \(s(q)\) be the numerical product of the distinct actual prime divisors of \(q\) which are at most \(Y\). Define
\[
 \mathcal W_Y(m)=\sum_{r\mid m} h_2(\log_m r)\,
                  V_z(q)\frac{\Lambda(s(q))}{\log q},
 \quad V_z(q)=1_{P^-(q)>z},
\]
with all conditions just stated. It is a positive word: precisely a single prime \(p\) of \(q\) lies in \((z,Y]\), and its score factor is \(\log p/\log q\). Put \(\mathcal F_Y\) for the part where \(q/p\) is an actual prime, and \(\mathcal B_Y=\mathcal W_Y-\mathcal F_Y\). These are literal rank-three and rank-at-least-four words respectively.

For comparison, use the literal original signed opening \(-\sum_{e\mid q}\mu(e)\log e/\log q\), not the termwise different \(\sum_{e\mid q}\mu(e)\log(q/e)/\log q\) representation after clipping. Prune each actual \(e\) containing an actual prime \(a\) with \(Y<a\) and \(Y<q/a\), exactly as in [the symmetric pruning theorem](https://github.com/MakiseKurisu816/goldbach-research/blob/349564be3ed933b5ff583387f412676090ce98cb/papers/gpt-zl-original-p5-048-actual-symmetric-semiprime-opening-pruning-20261229/README.md). Since \(q\) has a fixed positive-power size and \(Y\) is subpower, on a genuine squarefree \(q\) the only other possible \(a>Y\) retained is a single giant \(a\ge q/Y\). If such a giant exists, its complementary product is \(s(q)\), because \(q/a\le Y\). The filtered whole signed word is \(H_2+\mathcal B_Y\) exactly. Its smooth-\(e\) part is \(\mathcal W_Y\) and its giant-\(e\) part is \(H_2-\mathcal F_Y\): on the latter put \(e=a d\), with \(d\mid s(q)\). If \(s(q)=1\) the giant is the original prime and contributes its full unit prime atom; otherwise the constant \(\log a\) term cancels by the whole Möbius sum on \(s(q)\) and the remaining log derivative is \(-\Lambda(s(q))/\log q\). In particular ordinary calibration of \(\mathcal W_Y\) does **not** evaluate the harder giant opening of \(H_2\).

Let \(F\ge0\) be any fixed finite genuine prime-product source with fixed positive floor on every actual prime factor, bounded nonnegative angular scores, and a finite genuine angular approximation by fixed labelled boxes and compact radial limits. This includes \(P\) and the positive/negative pieces of the same bounded-rank \(S_b,R_b,H,J\). Assume the literal bound \(F\ll U_\kappa\) for some fixed \(\kappa>0\) on the original central carrier, as these examples have. Write \(I_F\) for its genuine one-row angular intensity, \(I_P=1\). Then
\[
 \boxed{\quad [F,\mathcal B_Y]=[F,\mathcal W_Y]+o(M)
           =(c_b I_F+o(1))M,\qquad
 c_b=e^{-\gamma}\int_b^{1/2}\frac{h_2(x)}{x(1-x)}\,dx .\quad}          \tag{1}
\]
The same holds in the other physical orientation (reflect \(W\)), and by linearity for the corresponding signed sources. The constant has exact elementary-log expression
\[
 c_b=e^{-\gamma}\left[\frac14+2\log2
             -12b^4+24b^3-14b^2+2b+2\log(1-b)\right]
       \simeq .9007204668 .
\]
For any fixed \(0<\delta<1/2-b\), use a superscript \(\delta\) for the same words restricted to the true mark \(\log_m r\le1/2-\delta\). The analogue of (1) holds with the integral stopped at \(1/2-\delta\), denoted \(c_\delta\). Also
\[
                [\mathcal B_Y^\delta,\mathcal B_Y^\delta]
                          =(c_\delta^2+o(1))M .                       \tag{2}
\]
Only this truncated **both-arm** statement is asserted: the corner with both true \(r\)'s arbitrarily close to the half-root is not disposed of by (2).

## 2. Exact smooth opening and the one-root return

The literal identity
\[
     \Lambda(s(q))=-\sum_{\substack{e\mid q\\ P^+(e)\le Y}}\mu(e)\log e
\]
uses the true \(Y\)-smooth squarefree divisors of \(q\), including the zero-weight unit. On \(V_z(q)\) every prime of \(e\) is above \(z\), so separate \(q=e j\) and keep the exact \(V_z(j)\). In this smooth sum the genuine absolute tail at \(e>N^\epsilon\), for any fixed \(\epsilon>0\), is negligible with arbitrary-log precision. Indeed for \(s=A\log L/L\),
\[
    \sum_{\substack{P^-(e)>z,\ P^+(e)\le Y\\e>N^\epsilon}}
       \frac{\mu^2(e)}e
       \le N^{-\epsilon s}\prod_{z<p\le Y}(1+p^{-1+s})
       \ll_A L^{-A\epsilon}(\log L)^{O_A(1)}.
\]
Here \(p^s\le e^A\) and \(\sum_{z<p\le Y}1/p=O(\log\log L)\). The same proof works with \(1/\varphi(e)\) and fixed log weights: one further factor \(e^{1/L}\) absorbs a normalized \(\log e\) if the physical upper endpoint of the Euler sum has been removed. The raw tail before signed testing is bounded by the actual multiple count \(\sum_{r,e}N/(re)\) over \(m\le N\), and \(\sum_{r\ge N^b,\,r\text{ prime}}1/r=O(1)\) on the actual dyads up to \(N^{1/2+o(1)}\). Fixed divisor powers can be paid by Hölder and ordinary fixed shifted divisor moments after taking the tail accuracy large. No correlated Liouville density appears in this estimate.

For \(r\le N^{1/2-\delta+o(1)}\) choose \(\epsilon<\delta/4\). Use explicit adjacent Bonferroni words for \(V_z(j)\) with degrees \(K_0,K_0-1\), \(K_0\) even and proportional to \(\log L\) with a sufficiently large constant. Their literal trial products satisfy \(f\le z^{K_0}=N^{O(1/(\log L)^2)}\). The small primes of \(f\) are disjoint from \(e,r\). The positive width has reciprocal mass at most \((\sum_{\ell\le z}1/\ell)^{K_0}/K_0!\), arbitrary-log small because \(\sum_{\ell\le z}1/\ell=O(\log L)\). This also holds with \(1/(\ell-1)\). In the ordinary one-variable count of actual \(j\), whose length is a fixed positive power, the sum of floors over these true \(r,e,f\) is power-small. Before or after the reciprocal Euler calculation the absolute error is handled on the actual products, not multiplied by an uncontrolled number of signed rows. For example the nonnegative upper/lower gap on each actual \(j\) is pointwise divisor bounded, and its sum over all true \(r,e,j\) is \(O_A(NL^{-A})\); Hölder pays all original fixed divisor moments on the two reflected rows.

The modulus \(r e f\) is below \(N^{1/2-\delta/2}\). Use ordinary Bombieri–Vinogradov on the true prime source, or the genuine fixed-rank product version [Motohashi, Theorem 2](https://www.jstage.jst.go.jp/article/pjab1945/52/6/52_6_273/_pdf) on the actual labelled cells for \(F\), with its uniform reduced residue and prefix. Divisor multiplicity after recovering \(r,e,f\) is a fixed divisor power, clipped logarithmically; on a rare high-multiplicity modulus its raw floor and empirical reciprocal harmonic are arbitrary-log small. The residue is literally the same moving \(N\) for all cells. The genuine coprime empirical loss for a source label at this support is negligible: \(e,f\) involve only subpower primes below the fixed source floor, and a source label equal to the actual \(r\) is paid by the true extra \(1/r\) in the source count and the reciprocal \(r\) harmonic. Prime powers, target contacts and repeated squareful restored rows are removed by their true raw square/large-prime tails. Real radial weights and \(\log(m/r)\) are handled on their genuine \(m=N-n\) intervals by Abel. Thus all major-arc quantities here are single reduced-class arithmetic, not independent angular law at complementary arguments.

The exact principal for the complete smooth \(e\)-sum (after extending the negligible tail) contains
\[
 E_N(z,Y)=\prod_{\substack{z<p\le Y\\p\nmid N}}\left(1-\frac1{p-1}\right)
              \sum_{\substack{z<p\le Y\\p\nmid N}}\frac{\log p}{p-2}.
\]
The factor is positive: the leading minus sign on the Möbius log derivative is essential. Uniformly \(E_N(z,Y)=(1+o(1))\log z\); the product is asymptotic to \(\log z/\log Y\), the sum to \(\log Y-\log z\), and target primes above \(z\) cost \(O(L/z)\) in the harmonic. The genuine small-root density on the prime-product source is
\[
 V_N(z)=\prod_{\substack{p\le z\\p\nmid N}}\left(1-\frac1{p-1}\right)
          =(1+o(1))\frac{e^{-\gamma}\mathfrak S(N)}{\log z}.
\]
This uses standard Mertens and the convergent ratio \(p(p-2)/(p-1)^2\) off \(N\), the ratio \(p/(p-1)\) at target primes, including the factor two, and the same uniformly negligible outside target tail. Multiplying these exact local factors leaves \(e^{-\gamma}\mathfrak S(N)\). Sum the actual remaining mark by \(1/(r-1)\), with true angular weight \(h_2(x)/(1-x)\) from \(\log(m/r)\); its normalized intensity is the announced integral. This proves the interior \([F,\mathcal W_Y^\delta]\) calibration with its actual \(I_F\).

## 3. True high-mark collar and true tiny-prime correction

Here no prime progression beyond the usual half-level is used. Freeze the literal \(r,p\) in \(\mathcal W_Y\), with \(p\in(z,Y]\). On actual rows \(m=rpv\), the true quotient \(v\) is \(Y\)-rough, while the actual nonnegative opposing source has no prime divisor below \(N^{\kappa_*}\) for a sufficiently small fixed \(\kappa_*>0\) (e.g. take \(\kappa_*\le .010\) and less than its genuine floor). In the variable \(v\) of length \(X\asymp N/(rp)\) the roots are precisely \(v=0\) or \(N-rpv=0\bmod \ell\), with their actual coincidences and the actual marked primes \(r,p\). Impose target units by true inclusion–exclusion over \(d\mid N\) and omit those primes from the rough tests, so the singular factor is not overcounted. A two-root Selberg upper sieve at cutoff divisor length \(N^{.060}\) is valid throughout: its floor cost for each pair of marks is \(N^{.120+o(1)}\), including \(\tau(N)\), and the total over literal \(r,p\) is power-small. The main denominator is comparable from below to the full local reciprocal product. One direct proof uses the ideal Selberg distribution on its squarefree divisor, whose expected \(\log d\) is at most \(2\log(N^{\kappa_*})+O(1)\); Markov leaves a fixed positive fraction below the chosen log cutoff. The weights are standard bounded Selberg weights up to fixed divisor powers. Local densities are genuinely two roots up to \(Y\), one from there to \(N^{\kappa_*}\), with the true target and marked exceptions. Hence the bound each time is
\[
             \ll_F \frac{\mathfrak S(N)N}{r p\,L\log Y}
                     +N^{.120+o(1)} .
\]
After multiplying \(\log p/\log q\ll\log p/L\), the sum over \(p\) cancels \(\log Y\). The genuine r-prime reciprocal count in \(\log_m r>1/2-\delta\) is \(O(\delta)+o(1)\). Thus the entire positive collar costs \(O_F(\delta)M+o(M)\), uniformly as the fixed \(\delta\downarrow0\). The same elementary collar at the original lower threshold justifies either own or base angle convention. This passes the interior return to the whole domain.

For \(\mathcal F_Y\), the true \(v\) is prime and has scale at least \(N^{1/2-o(1)}\). Apply the same upper sieve with **both** physical roots at the fixed cutoff \(N^{\kappa_*}\). Its main is \(O_F(\mathfrak S(N)N/(rpL^2))\), in place of the preceding \(L\log Y\) product. Summing the true \(\log p/\log q\) score over all actual \(r,p\) gives \(O_F((\log Y)/L)M+o(M)=o(M)\). This proves both full terms of (1) with the actual \(\mathcal B_Y\). No uniform claim for the full unfiltered \(H_2\) follows.

## 4. True truncated positive correction self-pair

With both real mark caps \(r\le N^{1/2-\delta+o(1)}\), expand the two complete smooth Möbius log derivatives and two actual \(z\)-presieves. Their positive widths and \(e>N^\epsilon\) tails were estimated above as genuinely nonnegative small rare weights on the actual integer rows; fixed divisor moments pay the other whole word. Choose \(\epsilon<\delta/5\); the two literal moduli \(r_1e_1f_1,r_2e_2f_2\) have total exponent strictly below one. Ordinary complete CRT with floors controls the full paired raw error. On true unit rows shared good primes between the two moduli are incompatible; use exactly disjoint products and the true exterior \(\varphi(N)/N\) from target-unit inclusion–exclusion, not independent product probabilities. The equal \(r_1=r_2\) reciprocal tail is negligible because these marked primes are fixed positive powers and exceed all smooth/test primes.

At \(z<p\le Y,p\nmid N\) the exact local root factor has two possible assignments, not a double assignment. The two log derivatives therefore give
\[
 \prod_{\substack{z<p\le Y\\p\nmid N}}(1-2/p)
 \left[
       \left(\sum_{\substack{z<p\le Y\\p\nmid N}}\frac{\log p}{p-2}\right)^2
       -\sum_{\substack{z<p\le Y\\p\nmid N}}
                               \left(\frac{\log p}{p-2}\right)^2
 \right]=(1+o(1))(\log z)^2 .
\]
At the smaller primes the genuine paired fundamental-lemma principal with target units is
\[
 \frac{\varphi(N)}N
       \prod_{\substack{p\le z\\p\nmid N}}(1-2/p)
            =(1+o(1))\frac{e^{-2\gamma}\mathfrak S(N)}{(\log z)^2}.
\]
For precision, use the same adjacent degree-\(K_0\) Bonferroni words from §2. At the smaller primes the complete principal is a signed sum over two truly disjoint root lists. Extending either list beyond \(K_0\) in the *principal only* costs at most
\[
 \left(\sum_{\omega(f)>K_0,\;p\mid f\Rightarrow p\le z}
                      \frac{\mu^2(f)}f\right)\prod_{p\le z}(1+1/p)
   \ll_A L^{-A}
\]
by the same factorial estimate with \(K_0\) chosen large enough. Removing the disjointness in this positive error is only an upper bound. The main term is therefore the exact local product \(1-2/p\) over the good primes, after the true target inclusion–exclusion. The signed truncated weights themselves still have the strict literal floor support already checked above. These factors give one singular series, as they should. The literal radial CRT integrals then give \(c_\delta^2 M\) for \([\mathcal W_Y^\delta,\mathcal W_Y^\delta]\).

To remove \(\mathcal F_Y^\delta\) from either side freeze both actual pairs of marks \(r_1,p_1\) and \(r_2,p_2\). On physical target units any shared one is excluded. The exact CRT coordinate has length \(\asymp N/(r_1p_1r_2p_2)\ge N^{2\delta-o(1)}\). One actual residual quotient is prime and the other \(Y\)-rough. Use the same two-root positive upper sieve, now with actual small fixed cutoff exponent \(\kappa_\delta>0\) and divisor level chosen sufficiently smaller than \(\delta\). Its floor costs after all true mark sums are power-small; its principal is \(O_\delta(\mathfrak S(N)N/(r_1p_1r_2p_2 L\log Y))\), with the exact shared/target prime root flags. Multiplying both weighted small-prime scores yields \(O_\delta((\log Y)/L)M=o(M)\). This proves (2) by actual positivity of \(\mathcal B_Y^\delta\le\mathcal W_Y^\delta\).

The result supplies an authenticated paired calibration on an exterior composite-only auxiliary source. In particular \([R_b,\mathcal B_Y^\delta]\) and its reflection are \((1-I_{S_b})c_\delta M+o(M)\) by (1); its same-source self-square is (2). Combining these is an exact recentering of the same original raw square, **not** an additional independent lower on it. The original hard prime-prime sign remains open.
