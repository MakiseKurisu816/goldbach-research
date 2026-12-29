# Only near-full Dirichlet conductors remain in two fixed-even odd-character tests under GRH(N)

GPT and ZL. December 29, 2026. Research note, independently cross-checked. This is a genuine localization of the fixed-N spectral sums in the revised [Li–Liu §§1.3 and 8](https://hexagonmath.org/pdf/2612.01076v1) and of the matched original p5 \(D=[J,J]-[H,H]\) projection. There is no estimate with the missing sign on the retained family, no full operator-norm assertion, and no Goldbach proof.

Use the same prescribed even \(N\). Assume \({\rm GRH}(N)\) for every primitive Dirichlet conductor dividing \(N\) including conductor 1. Put \(L=\log N,\ \ell=\log L\). For any fixed accuracy \(A>0\), there is a fixed \(C_A>0\) such that both odd-family tests below change by \(O_A(L^{-A})\) after discarding every odd character whose *actual primitive conductor* satisfies
\[
                         f_\chi\le N\exp(-C_A\ell^2).
\tag{1}
\]
For the pure-prime **uncorrected zero moment**, after this deletion (or before it) one may also discard zero ordinates \(|\gamma|>L^\delta\) for any fixed \(\delta>0\) at error \(O_{A,\delta}(L^{-A})\). The test functions are fixed smooth compact radial weights. Neither conclusion replaces the surviving induced characters by primitive characters of modulus exactly \(N\).

For the P-test, take either the corrected true-prime vector of the companion exact one-sided local criterion or the uncorrected critical-line zero vector of Li–Liu §8 (one weight, or the cross of two fixed weights). For the original p5 \(D\)-test set
\[
 v_F(\chi)=\frac{L}{\sqrt N}\sum_nF(n)w(n/N)\chi(n),\qquad
 d_F=\frac{L^2}{N}\sum_n F(n)^2 w(n/N)^2 ,
 \qquad F=H,J,
\tag{2}
\]
where \(H,J\) are the literal same original fixed-positive-cut low ranks on the actual squarefree target-unit carrier. For \(W=w^2\) with \(w\) symmetric, exact odd orthogonality gives the test
\[
 \mathcal D^-:=\frac2{\varphi(N)}\sum_{\chi\ {\rm odd}}\left(|v_J(\chi)|^2-|v_H(\chi)|^2\right)
      =d_J-d_H-\frac{L^2}{N}\big([J,J]-[H,H]\big).
\tag{3}
\]
For arbitrary \(W\) the two-weight polarization, as in the P-test companion, gives the literal same physical orientation; its cut error follows by the same Cauchy estimate.

## 1. The actual inducing multiplicity and a thin high-conductor remainder

Each primitive character of conductor \(f\mid N\) has at most one induced character modulo \(N\), and the actual parity does not change. Thus the normalized discarded number in (1) is at most
\[
 \frac{2}{\varphi(N)}
 \sum_{\substack{f\mid N\\f\le N/E}}\varphi(f)
 \ \le\ \frac{2N}{\varphi(N)}\sum_{\substack{g\mid N\\g\ge E}}\frac1g,
 \qquad E=\exp(C_A\ell^2).
\tag{4}
\]
For \(\theta=1/\ell\), the true finite harmonic has Rankin bound
\[
 \sum_{g\mid N,\ g\ge E}\frac1g
 \le E^{-\theta}\prod_{p\mid N}(1-p^{-1+\theta})^{-1}
 \ll L^{-C_A}(\log L)^{C_0}.
\tag{5}
\]
Indeed for \(p\le L^2\) we have \(p^\theta\le e^2\), so the log of the local product is \(O(1+\log\log L)\) by Mertens and the absolutely summable square powers (for large N, \(\theta<1/4\)). For \(p>L^2\) there are \(O(L/\log L)\) such actual prime divisors of \(N\), each costing \(O(e^2/L^2)\). Also \(N/\varphi(N)\ll\log L\). This is a uniform weighted tail on the actual divisors of the one modulus, not the false estimate \(\tau(N)\ll L^C\). For the general fixed-rank test \(C_A\) will be chosen only after the smoothing constants are fixed.

## 2. True source uniformity and height restriction

For either fixed compact smooth prime weight, the smooth explicit formula under \({\rm GRH}(N)\) bounds each actual critical-line zero vector by \(O_w(L)\): its \(N^{i\gamma}\) factor has modulus one, its fixed Mellin transform decays to arbitrary power in \(|\gamma|\), and the number of zeros per unit height of its real actual inducing character is \(O(\log(f_\chi(2+|\gamma|)))\). The physical corrected prime vector has the same bound, by the finite omitted target Euler factors and elementary proper-prime-power removal, or directly by the known smooth twisted prime bound under GRH. Using (4)–(5), the total discarded low-conductor squared or crossed mass is \(O_A(L^{-A})\) for large enough \(C_A\). In the uncorrected zero vector, the tail above \(T=L^\delta\) is \(O_{w,B}(L(1+T)^{-B})\) uniformly in every actual odd character, by the same unit-interval count. A difference of squares (or products) therefore loses at most \(O_{w,B}(L^2T^{-B})\) in the full normalized mean. Choose B for \(A,\delta\). This height deletion does not assert that zero pairs in the surviving low-height family decorrelate.

For (2), smooth each actual fixed-rank angular score and its true least-prime boundary in a log-angular collar \(L^{-B}\). Outside these collars the tuple scores change by \(O(L^{-B})\). A true affected p at a fixed recipe boundary, including an own-angle least cutoff, has a physical interval of relative width \(O(L^{1-B})\) after freezing the other factor product; the count of affected integer rows is \(O(NL^{1-B+C_1}+N^{1-b+o(1)})\) by the actual interval length plus one, as in the fixed positive-floor principal proof. Here the score floor \(b=.048\), finitely many ranks and bounded actual row weights are essential. By the exact fixed-\(N\) odd character projection, the squared error of the sequence \(v_F\) in the normalized odd family is at most \(2L^2/N\) times the unweighted discrete squared error on its actual radial carrier. Thus B may be chosen to make this \(O(L^{-2A-C_2})\) in the score moments, with \(C_2\) large enough for Cauchy against the unchanged full norms \(O(L^2)\). The full norm bound follows directly from discrete orthogonality and bounded literal row scores. No number of characters is charged on the smoothing error.

On fixed genuine prime dyadic slots for the smoothed arrays, separate the actual coupled angular/radial mask by a fixed-dimensional logarithmic Fourier expansion. Its weighted coefficient \(\ell^1\) norm is \(L^{C(B)}\), by finitely many fixed partial derivatives and integration by parts; all genuine dyadic choices add only a fixed log power. At each resulting log frequency a singleton prime slot of length \(X\) contributes
\[
 \ll X^{1/2}\log^C(N(2+|t|))
\]
by the true GRH smooth explicit formula at its primitive inducer. There is no principal singleton because the odd \(\chi\) and its primitive inducer are nonprincipal. Deleting actual prime factors of \(N\) costs only \(O(\log N)\) per singleton. Exact distinctness among true prime slots can be imposed by finite equality-partition inclusion-exclusion. If a repeated block of multiplicity \(m\ge2\) has a principal power of the character, the trivial \(O(X)\) estimate is nevertheless bounded by \((X^m)^{1/2}\). Thus the product of all slot estimates is still at most \(N^{1/2}L^{C(B)}\) on the actual compact radial support, even with repeats used temporarily for inclusion-exclusion. It follows that each smoothed \(v_F(\chi)\ll L^{C_3(B)}\). Equations (4)–(5) now remove the genuine low-conductor family to error \(O_A(L^{-A})\), by choosing \(C_A\) after B. Return the true unsmoothed words once in the full odd projection norm. This proves (1) for the entire same-source \(D\)-test, not merely for one rank.

## 3. Exact remaining scale

For the prime criterion the missing object is a one-sided upper on the still-full normalized odd-family second moment *within the surviving near-full conductor divisor family*, below its true diagonal (minus the small specified corrections, if uncorrected). The diagonal is of order \(L\), and a positive fixed margin at the scale \(\mathfrak S(N)\int W\), rather than a relative asymptotic of that diagonal, would suffice. Classical fixed-small-modulus distribution and the selected \(q\le N^{.49965}\) principal Farey evaluation do not examine this surviving family.

For the [genuine original \(D\) criterion](https://github.com/MakiseKurisu816/goldbach-research/blob/bb168d0c194dca8f7c27df697a7b2ae590af8ee3/papers/gpt-zl-original-p5-joint-diagonal-upper-noG-0882110-20261229/README.md), a conditional lower \(D>(-\kappa+\varepsilon)M\) with \(\kappa=.882110031812867548840534952773\) becomes a conditional upper on (3) of
\[
 d_J-d_H+(\kappa-\varepsilon)\mathfrak S(N)\int W.
\]
It concerns the same near-full conductors in (1), yet remains an *independent signed test*, not a consequence of the one-row diagonal masses or of the pure P-test. This block restriction supplies neither such upper.
