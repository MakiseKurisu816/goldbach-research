# Factorable opposite long Möbius moduli for the actual raw product source

**GPT and ZL — 1 January 2027.** Unconditional using Lichtman's primary [arXiv:2309.08522v1, Proposition 5.2](https://arxiv.org/html/2309.08522v1), its unbalanced/free-source inputs Proposition 3.2 and Lemma 3.4, and the unconditional exponent \(\theta=7/32\). This is a signed deletion for the actual **opposite** divisor \(b\) in the late raw reflected equation \(dt+bc=N\), with the original long \(\mu(d)\) unrestricted. It is a separate direction from the previously proved factorable original \(d\)-modulus prime AP deletion. No estimate for the sign of the entire remainder or for Goldbach density is asserted.

## 1. Claim

Write \(N\) for the even target, \(L=\log N\), \(d\asymp D\), \(t\asymp T=N/D\) on the fixed central radial support. Keep any prescribed numerical clip of the original late dyad \(\sqrt N/L^C\le D\le N^{1-\eta}\), for fixed \(C,\eta>0\). On all rows require the actual \((dt,N)=1\). Source weights \(w(d,t)\) are the original fixed smooth central weights
\[
 W(1-dt/N)g_\eta(\log d/\log(dt)),
 \qquad
 \frac{W(1-dt/N)g_\eta(\log d/\log(dt))}{\log(N-dt)},
\]
with \(g_\eta\) the fixed long-divisor profile of the [localized true triple-minus-Goldbach AP reduction](https://github.com/MakiseKurisu816/goldbach-research/blob/5f7dd36cd4403af59133f1e93b525f2c7abbcca1/papers/gpt-zl-localized-true-prime-triple-minus-goldbach-ap-disparity-20270101/README.md). The same proof applies to other fixed smooth central two-variable weights with uniformly bounded derivatives in scaled variables. The central product \(n=dt\) lies in a fixed compact subinterval of \((0,N)\).

Let \((h_*,\sigma)\) be either
\[
 (.590,.005),\qquad (.533,.050).
\]
The actual modulus label \(b\) is squarefree, \(P^+(b)\le N^\sigma\), \(\sqrt N/L^{C'}\le b\le N^{h_*}\), with any fixed numerical clip in this range. Its coefficient is \(\mu(b)\); an arbitrary nonfactorable numerical coefficient on the full \(b\) is not allowed. Permit one optional independent mark \(\ell\le N^{1/10000}\), with coefficient \(\Lambda(\ell)\) or any fixed log-power bounded numerical coefficient; the unmarked case is \(\ell=1\). Keep \((b\ell,N)=1\). The original raw progression is \(dt\equiv N\bmod b\ell\).

For every \(A>0\), the complete actual expression
\[
 \sum_{\substack{b,\ell\text{ on these supports}\\(b\ell,N)=1}}
      \mu(b)\lambda_\ell
      \sum_{\substack{d,t\text{ on the original support}\\
                 (dt,N)=1,\ dt\equiv N\bmod b\ell}}
       \mu(d)\,w(d,t)
       \ =\ O_{A,\eta,W,g,C,C'}(NL^{-A}).                       \tag{1}
\]
An extra factor \(\log b=\log b_1+\log b_2+\log b_3\) is harmless in the separated arrays of §5. The conclusion does not assert absolute cancellation over arbitrary superhalf moduli. The optional mark need not be coprime to \(b\); the actual modulus can be nonsquarefree.

In the exact raw \(\Lambda(m)=\sum_{bc=m}\mu(b)\log c\) reflected remainder, this removes every \(b\) in either stated smooth range, irrespective of the factorization of the original \(d\). Write \(\log c/\log m=1-\log b/\log m\) on \(m=bc=N-dt\) and use (1). In the [two-long-Möbius Vaughan remainder](../gpt-zl-whole-scale-raw-mobius-product-bv-two-long-vaughan-residual-20270101/README.md) with \(U=N^{1/2-2\kappa}, V=N^\kappa\), take \(0<\kappa\le 1/10000\). The same entire \(b\)-sector is negligible, because the exact \(B_V(c)=\log c-\sum_{\ell\mid c,\ell\le V}\Lambda(\ell)\) reduces to (1) with \(\ell=1\) and with the indicated actual short prime-power mark. These are alternative decompositions of the same sector, not additive savings. When combining with the earlier original-\(d\) smooth deletion one must partition the two physical supports, not double count.

## 2. Actual source reduction to rough slots

Prove first the corresponding discrepancy theorem for the source \(\mu(d)1(t)\), with the divisor principal
\[
 \frac1{\varphi(q)}
       \sum_{d,t:(dt,qN)=1}\mu(d)\,w(d,t),\qquad q=b\ell.
\]
Its separate cancellation is in §6. The use of progression comparisons in this part is therefore about an exact raw signed product source, not about a prime sequence.

The following elementary Heath–Brown-type identity for the actual \(\mu(d)\) avoids any unsupported SW assertion for a general convolution. Let \(Z=(2D)^{1/3}\), or its ceiling, and \(A_0=\mu_{\le Z}\). The convolution \(\delta_1-1*A_0\) is supported on integers \(>Z\). Cubing it and convolving with \(\mu\) gives, on \(d\le2D\), the exact formula
\[
 \mu(d)=3A_0(d)-3(A_0*A_0*1)(d)+(A_0*A_0*A_0*1*1)(d).    \tag{2}
\]
Thus each summand has \(j\le3\) short Möbius slots \(\le Z\), \(j-1\) unrestricted \(1\)-slots, and the separate original unrestricted \(t\)-slot. There are at most six slots in total. The actual numerical product of the slots other than \(t\) is the original \(d\), with its original clip. The target-unit flags factor exactly over the slots. Nothing in (2) treats the factors of \(d\) as independently distributed.

First split the compact central product range into boundedly many dyadic intervals \(x<dt\le2x\), with \(x\asymp N\), and put \(z_0=x^{1/(\log\log x)^3}\). In each source slot make the exact decomposition \(v=s r\) into \(P^+(s)\le z_0\) and \(P^-(r)>z_0\), with empty parts permitted. The Möbius coefficient factorizes as \(\mu(s)\mu(r)\) in its short slot. We use this exact \(x\)-dependent rough cutoff throughout the selected central dyad. All exponents expressed in \(N\) differ by \(o(1)\) from those at \(x\).

Discard every term with some \(s>N^{.001}\). This is an actual negligible weighted error, including after the opposite modulus sum. Indeed, with \(\gamma=1/\log z_0\),
\[
 \sum_{\substack{s>N^{.001}\\P^+(s)\le z_0}}\frac1s
 \le N^{-.001\gamma}\prod_{p\le z_0}(1-p^{-1+\gamma})^{-1}
 \ll L^C\exp(-.001(\log\log N)^3).                         \tag{3}
\]
The Euler product bound follows from Mertens and
\(\sum_{p\le z_0}(p^\gamma-1)/p\ll
 \gamma\sum_{p\le z_0}\log p/p\ll1\); higher powers contribute a bounded factor. There are \(O(N L^C)\) product tuples before this saving, by fixed divisor harmonics. More precisely for each specified large \(s\), the other slots contribute at most \(O((N/s)L^C)\), so (3) bounds the number of bad tuples by \(N L^{-B}\) for arbitrary \(B\). Each actual \(n=dt\) has at most \(\tau_K(n)\) tuples, for fixed \(K\), and \(q=b\ell\) divides the actual \(m=N-n>0\), with only divisor-power times log-power numerical coefficients. Cauchy and ordinary divisor moments on the reflected variables bound the weighted error by \(N L^{-A}\) with \(B\) large enough. For the principal, the same tuple count is multiplied by at most \(\sum_{q\le N}\tau_K(q)L^C/\varphi(q)\ll L^{C_K}\), so is negligible as well. These estimates are global physical tuple bounds, not a separate \(+1\) for each small part and large modulus.

All source intervals may now be separated by dyadic ranges of the \(s,r\) slots, and by relative mesh \(L^{-J}\) inside each dyadic range when needed, with \(J\) high and fixed. Keep boxes wholly in the exact original \(d\)-clip and selected central product dyad, and freeze the fixed smooth weight there. Boxes crossing a product-dyad endpoint have \(dt\) within \(O(NL^{-J})\) of that endpoint, so the same physical divisor moment bound and principal harmonic sum give arbitrary-log error. Boundary boxes with a crossing of a \(d\)-endpoint force an actual divisor \(d\) within \(O(DL^{-J})\) of that endpoint. The weighted count of possible source tuples on that interval is \(O(D L^{-J/2+C})\) in the \(d\)-slots, by Cauchy with ordinary divisor moments, times \(O(T L^C)\) in the other slot. Restoring the opposite actual divisors by one more Cauchy costs a fixed divisor moment, and leaves arbitrary-log savings when \(J\) is large. Smooth weight changes cost \(O(L^{-J})\) against the whole absolute tuple mass \(N L^C\). The analogous principal errors use the reciprocal modulus sum just considered. Thus the remaining finite-polylogarithmic collection of boxes has independent numerical coefficients on each slot and an independent source weight. Only boxes in the compact central product range, separated from \(dt=N\), need be retained if their frozen weight is nonzero.

On any active rough slot of scale at least \(N^{.001}\), we may omit the target-unit condition on that slot alone, while retaining it on the other grouped variables. The change forces \(n\) divisible by a prime \(p\mid N,\ p>z_0\), and the union has \(O(NL/z_0)\) integers. The same global physical tuple moment and principal harmonic estimates make this loss negligible for any fixed \(A\). This observation applies also to the large unweighted rough slots below; it is not a removal of the original target-unit restriction on the whole raw source.

There are three source cases. In the medium case some retained rough part lies at scale \(R\) with exponent
\[
 .001\le a=\log_N R\le1/3+.001+o(1).                         \tag{4}
\]
The choice of dyadic boundaries can be adjusted by \(O(1/L)\), with the strict margins used below. Its coefficient is either the single rough \(\mu\) or the rough \(1\), with a numerical interval clip (the discarded smooth part and all other slots go into the opposite grouped source coefficient). Both satisfy Lichtman's full SW condition (2.2) uniformly. We give the details in §3. Group the other retained independent slots into a single coefficient of scale \(\asymp N/R\), bounded by a fixed divisor power.

If no rough part lies in (4), every retained rough part is either \(<N^{.001+o(1)}\) or \(>N^{1/3+.001+o(1)}\). The short Möbius parts cannot be large since their original slot is at most \((2D)^{1/3}\le (2N)^{1/3}\). There are at most two large rough parts, on unrestricted \(1\)-slots, and at least one because the product is central. The product of all other slots including the smooth parts is of size at most \(N^{.012+o(1)}\). Sections 4–5 pay these two free-source cases and the medium case.

## 3. SW of the genuine medium rough slot

For \(\alpha_r=\mu(r)1_{P^-(r)>z_0}\), including any independent interval clip, and an extra blocker \(j\) in the SW test, use the exact positive convolution
\[
 \mu(r)1_{(r,j P(z_0))=1}=(\mu*h_{jP(z_0)})(r),
 \quad P(z_0)=\prod_{p\le z_0}p,\quad
 h_K(e)=1_{\{p\mid e\Rightarrow p\mid K\}}.
\]
The \(1/\log z_0\) Rankin moment in (3) additionally costs at most \(\tau(j)^{O(1)}\), since every extra Euler factor is uniformly bounded (for large \(N\) the exponent is below \(1/4\)). The large \(e>N^{.0002}\) harmonic tail is superlogarithmically small with this factor. For small \(e\) and a reduced residue modulo any \(q\le L^{B_1}\), nonunit \(e\) terms vanish in both terms of the SW discrepancy; unit \(e\) induces the genuine residue \(a\bar e\). Ordinary Möbius SW in the remaining range \(R/e\ge N^{.0008-o(1)}\) yields arbitrary-log saving relative to this scale. Summing \(e\) costs just the harmonic product. The interval endpoints are covered by ordinary prefix SW at these polynomial scales. The tail count is bounded by \(O(R\sum_{e>N^{.0002}}h_K(e)/e)\) since only \(e\le O(R)\) occur. For \(q>L^{B_1}\), with \(B_1\) chosen high for the desired \(A\), the trivial progression bound \(O(R/q+1)\) and principal \(O(R/\varphi(q))\) suffice (e.g. use \(\varphi(q)\gg \sqrt q\)). This proves exactly the allowed SW error \(R\,\tau(j)^{O(1)}(\log R)^{-A}\) for every \(j,q\). No uniform cancellation of an arbitrary long Möbius convolution coefficient is being used as SW.

For \(\alpha_r=1_{P^-(r)>z_0}\) the same statement follows from the genuine fundamental-lemma rough AP comparison (Lichtman Lemma 3.4). To include the extra blocker \(j\), expand \(1_{(r,j)=1}\) over its divisors \(v\); nonrough \(v\) vanish. For \(v\le N^{.0002}\), apply the rough AP lemma at \(R/v\) for polylogarithmic \(q\), retaining only unit \(v\). In this \(q\)-range every rough integer is automatically coprime to \(q\). For larger \(v\) the count and principal are \(O(R/v+1)\) and \(O(R/(v\varphi(q)))\) per divisor, absorbed by \(\tau(j)\) and a fixed power saving. The \(v\)-sum of small terms costs \(\tau(j)\). Large \(q\) are trivial as above. The omitted moving target-unit flags on these actual rough sources were paid in §2, before invoking SW.

## 4. The one- and two-large-free cases

Here all grouped coefficient variables other than the one or two unrestricted rough slots have total scale \(M_0\le N^{.012+o(1)}\), with divisor-power coefficients and their actual retained unit flags. In the single-free case its scale is \(\gg N^{.988-o(1)}\). Fix the grouped variable, and apply Lichtman Lemma 3.4 to the reduced progression of the rough free slot, since the actual \(q=b\ell\le N^{.5901}\) is smaller than its scale by a fixed power. The actual residue follows from the original \(dt\equiv N\bmod q\); a nonunit grouped variable contributes nothing to either term. The lemma is stated with the unblocked rough total in the main. The desired reduced principal differs from it only by the count of rough multiples of primes \(p\mid q,\ p>z_0\), at most \(O(RL/z_0+L)\) at free scale \(R\). Division by \(\varphi(q)\) is harmless. Prefix difference gives independent interval clips; sum the \(R/(qL^A)\) estimates, plus this negligible correction, by the reciprocal modulus harmonic and the grouped divisor moments. This gives the claimed saving.

In the two-free case their scales are both at least \(N^{1/3+.001-o(1)}\). Use the full [Lichtman Proposition 3.2](https://arxiv.org/html/2309.08522v1#S3.Thm3) for the actual product of two rough \(1\)-slots and the other grouped numerical coefficient. The hypotheses hold with room: write \(x\asymp N\), \(M_0\le N^{.012+o(1)}\); then every \(Q\le N^{.5901}\) is strictly below \((x/M_0)^{2/3-3\epsilon}\) for sufficiently small fixed theorem parameter \(\epsilon>0\). The result is an **absolute sum over numerical moduli for the same fixed residue \(a=N\)**. We do not fix the grouped coefficient and demand a new moving-residue version of that proposition. Exact independent interval clips on the two rough slots can be obtained by difference of two dyadic prefix decompositions: on the fixed central product range and with the upper dyadic bounds on the other slots, dyads below a constant fraction of an original large scale have no terms in either progression or principal. Thus only a bounded number of dyads per prefix are needed, together with the ordinary fixed central product intervals in the proposition. To accommodate the \(x\)-dependence of its rough cutoff, split the product into boundedly many fixed \(x\)-dyads \(x<dt\le2x\), all with \(x\asymp N\).

The grouped numerical weight for \(q=b\ell\) is at most \(\tau_K(q)L^C\) for a fixed \(K\). Absolute divisor weights are restored by Cauchy. Indeed for the fixed \(a=N\), the trivial total of the squared such weights times the absolute discrepancy is at most \(N L^{C'}\): for the progression use the actual divisibility \(q\mid N-dt\), central \(dt<N\), and the ordinary divisor moments on the two reflected integers; for the principal use \(\sum_q\tau_K(q)/\varphi(q)\ll L^{C_K}\). Consequently Proposition 3.2 gives arbitrary-log saving also with our full numerical weights. This proves both free-slot cases without a factorable source assumption.

## 5. The medium case: genuine factorization of \(b\), including the optional mark

Use Proposition 5.2 with the medium rough slot as \(\alpha\) of scale \(R\), and the independent grouped coefficient as \(\beta\) of scale \(N/R\). Its latter divisor-power coefficients may be truncated at \(L^B\) and normalized, with arbitrary-log error: if a grouped integer has an excessive divisor moment, so does its actual product row. The true progression union has divisor-power multiplicity on \(n,N-n\), and the principal has the modulus harmonic bound. High fixed divisor moments and Cauchy therefore pay the truncation. The same argument applies to the grouped opposite mark coefficients. After normalizing they are \(1\)-bounded, as required by the literal proposition. The arbitrary log saving permits all ensuing fixed log-power normalizations. The short rough slot already is \(1\)-bounded and satisfies the full SW test by §3.

Here is an explicit **canonical** modulus factorization for each source scale \(a\) in (4) and numerical \(b\)-dyad. Let \(h\) denote the log-angle of the upper endpoint of this original dyad/clip of \(b\), so \(h\le h_*+o(1)\) and \(h\ge .4997\) for large \(N\) (the stated \(\sqrt N/L^{C'}\) lower bound is stronger). Sort the distinct prime factors of the squarefree \(b\) increasingly. Take \(b_1\) the maximal initial product at most \(R N^{-.0001}\), allowing the empty product. It cannot exhaust \(b\). If \(Q_1\) is its dyadic scale and \(u=a-\log_N Q_1\), then
\[
 Q_1<RN^{-.0001+o(1)},\qquad
 0<u\le \sigma+.0001+o(1),
\]
because the next true prime is at most \(N^\sigma\). The harmless empty factor \(1\) is treated as a singleton dyad. Fix this \(Q_1\)-dyad before the next construction; in particular \(u\) is now a numerical scale, not a variable within an array.

Take \(b_2\) the **minimal** initial product of the remaining ordered primes at least
\[
 N^{\max(0,2h-1)+2u+.0003}.
\]
Such a prefix exists, and leaves room for \(b_3=b/(b_1b_2)\). Indeed the overshoot is at most one prime of angle \(\sigma\). For \(h\ge1/2\), the total angle of \(b_1b_2\) is at most
\(a+u+2h-1+.0003+\sigma+o(1)\). It is strictly less than \(h\): in the looser \((.533,.050)\) case the available gap is at least \(1-.533-.33434-.05011-.050-.0003>.032\); in the other case it is larger. For \(h<1/2\) the total is at most \(a+u+.0003+\sigma+o(1)<.435\), while \(h\ge.4997\). This also pays the dyadic endpoint discrepancies. In particular \(b_2\) is nonempty and \(b_3\) remains nonempty for large \(N\). Set
\[
 q_1=b_1,\quad q_2=b_2,\quad q_3=b_3\ell.
\]
The optional prime-power \(\ell\) is put wholly into the last numerical slot, not split into spurious coprime primes. On the resulting dyads let \(t_i=\log_N Q_i\). All original squarefreeness of \(b\), target units, true mark multiplicity, and ordering are kept.

To justify the independent numerical arrays, the factorization is unique and can be reconstructed from the three groups: \(b_1\le R N^{-.0001}<b_1 P^-(b_2)\); \(b_2\) is at least its threshold but \(b_2/P^+(b_2)\) is below; and
\[
 P^+(b_1)<P^-(b_2),\qquad P^+(b_2)<P^-(b_3),
\]
with the first vacuous if \(b_1=1\). The last two comparisons enforce disjointness of all prime factors, as well as original consecutive order. Internally each \(b_i\) is squarefree and smooth. The crossing comparison for \(b_1\) is \(b_1>\lfloor RN^{-.0001}/P^-(b_2)\rfloor\), between independent integer functions of the groups. Each cross-group integer ordering/comparison has an exact finite Fourier separation with total coefficient norm \(O(\log N)\): put the difference in a cyclic interval of length \(>4N\), where it has no wraparound ambiguity, and use the Fourier series of the one-sided discrete step. Its norm bound follows by the geometric series for the nonzero coefficients. A finite product of these comparisons thus has only a fixed log-power total cost. The functions of \(b_3\) stay inside the grouped \(\ell\)-sum defining the coefficient on \(q_3=b_3\ell\), along with the actual independent \(\lambda_\ell\). This coefficient is divisor-power and log-power bounded; no assumption \((b,\ell)=1\) is introduced.

The remaining original total \(b\)-dyad/clip can be retained by a relative \(L^{-J}\) mesh in the separate \(b_i\) sizes, with cells wholly inside the cut. Boundary groups force the true \(b\) to lie within \(O(BL^{-J})\) of the prescribed numerical endpoints \(B\). Over the optional \(\ell\le N^{.0001}\), the absolute unweighted count of physical multiples of \(b\ell\) on the opposite row is
\[
 \ll \sum_{b\ {\rm in\ border}}\sum_{\ell\le N^{.0001}}
          (N/(b\ell)+1)
 \ll NL^{-J+O(1)}+N^{.5901+o(1)}.
\]
Cauchy with the ordinary divisor moments restores all actual source and mark tuple weights and makes this error arbitrarily log-small. The corresponding principal uses the \(1/\varphi(b\ell)\) harmonic mass of this border and is bounded similarly (the count of border \(b\)'s is \(O(B L^{-J}+1)\)). For each fixed source and modulus cell the original numerical phases, internal tests and target-unit flags are now independent arrays, exactly of the type allowed by Proposition 5.2. There are only finitely many fixed powers of \(L\) cells, and the Fourier separations cost their \(\ell^1\)-norm, not their number of modes.

For clarity the four analytic inequalities of Proposition 5.2, in logarithmic exponents, are
\[
\begin{split}
 t_1&<a-\epsilon,\\
 2a+t_2+2t_3&<1-8\epsilon,\\
 \theta+a+t_1+5t_2+2t_3&<2-15\epsilon,\\
 2\theta(a+t_3-t_2)+a+t_1+5t_2+2t_3&<2-15\epsilon
 \qquad(\theta=7/32).
\end{split}                                                     \tag{5}
\]
Here the moving original target has \(|N|\le x^{1+\epsilon}\) at \(x\asymp N\), as required in that proposition; its target factor is the \(\theta\) in the third inequality. We verify the inequalities with a small fixed margin rather than invoking a general factorability extrapolation. We have
\[
 t_1=a-u,\quad
 t_1+t_2+t_3\le h+.0001+o(1),\quad
 t_2\ge\max(0,2h-1)+2u+.0003+o(1),
\]
and \(t_2\le\max(0,2h-1)+2u+.0003+\sigma+o(1)\).
Hence the second exponent in (5) is at most \(1-.0003+2(.0001)+o(1)=.9999+o(1)\). The first has margin .0001. The remaining exponents are at most
\[
 \theta+2(h+.0001)+u+3t_2+o(1),
 \quad (2+2\theta)(h+.0001)+(1+2\theta)u+(3-4\theta)t_2+o(1).
\]
In the two cases, allowing a further fixed small upper cushion \(0.00001\) on \(u\), the exact arithmetic is
\[
\begin{array}{c|c|c|c|c}
 h_*&\sigma &u\le&t_2\le&\text{third, fourth upper exponents}\\ \hline
 .590&.005&.00511&.19552&1.99062,\quad1.861194375\\
 .533&.050&.05011&.21652&1.98462,\quad1.831569375
\end{array}
\]
with \(o(1)\) allowances on the limiting dyadic scales. The displayed third numbers are conservative equal rational upper calculations (the first is exactly \(.21875+1.1802+.00511+.58656=1.99062\); the second \(.21875+1.0662+.05011+.64956=1.98462\)). Fourth numbers follow by \((2+2\theta)=2.4375,(1+2\theta)=1.4375,(3-4\theta)=2.125\). Thus every inequality is strict, for example with theorem parameter \(\epsilon=10^{-7}\) after \(N\) is sufficiently large. Constant changes between the scale \(x\) and \(N\), and dyadic endpoints, cost \(o(1)\) in these exponents.

All hypotheses of Proposition 5.2 are now met for each independent true numerical array, including the rough SW medium slot. It proves arbitrary-log discrepancy saving for this exact medium-source contribution. Together with §§2–4 and the stated polylogarithmic summations, this proves the claimed discrepancy theorem.

## 6. Reassemble and remove the true principal

Returning to the original source \(\mu(d)1(t)\), the actual principal at each modulus \(q=b\ell\) is negligible once summed against the numerical weights. The original target mask has been retained; the preceding temporary deletions were paid in both progression and principal terms. In particular all the product-slot changes in (2) recombine exactly to the original signed source. The principal after the original smooth radial mesh separates on each rectangle as
\[
 \frac{1}{\varphi(q)}
 \left(\sum_{d\in I,(d,qN)=1}\mu(d)\right)
 \left(\sum_{t\in J,(t,qN)=1}1\right).
\]
Since \(D\ge N^{1/2}/L^C\) and \(qN\le N^2\), the ordinary positive blocked Möbius-convolution argument in §2, equation (5), of the [whole-scale raw product theorem](../gpt-zl-whole-scale-raw-mobius-product-bv-two-long-vaughan-residual-20270101/README.md) gives \(O_A(DL^{-A})\) for the first factor, uniformly in \(q\) and the actual clipped interval. Explicitly its convolution with \(h_{qN}\) has harmonic mass \(L^{O(1)}\); the large fixed-power supported-cofactor tail is negligible by Rankin, and the remaining ordinary Möbius PNT at polynomial arguments gives the bound. Multiply by \(O(T/\varphi(q))\), then sum all true \(\mu(b)\lambda_\ell\) numerical choices using the elementary divisor-weight harmonic bound. The radial mesh and any extra \(\log b\) lose only fixed log powers. This proves (1).

The applications to the raw \(\mu*\log\) and the two-long-Möbius Vaughan residual use only their exact convolution identities, as described at the beginning. The result does not remove the remaining genuinely nonsmooth \(b\) with long selected factors, or arbitrary \(b>N^{h_*}\). It gives no sign on those sectors; in particular the net fixed-target \(G\) lower remains open.
