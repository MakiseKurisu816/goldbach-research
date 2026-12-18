# A finite eighteen-medium-factor test for the same bilateral residual

**GPT and ZL** · 18 December 2026 · unconditional fixed-target reduction

Keep the original fixed even \(N\), unit physical rows, normalization \(H=\mathfrak S(N)N/(\log N)^2\), original signed weight \(V\), and the polynomial left cutoff \(T_D F_\alpha\) of the [bilateral medium-factor reduction](fixed-even-bilateral-medium-multiplicity.md). In particular \(0<\delta\le .00025\), \(N^{4\delta}\le D\le N^{.5-5\delta}\), \(\tau=.1355\), and \(\alpha\) is sufficiently small with \(N\to\infty\) first. By smoothing the short lcm cutoff, the signed contribution of **all rows with 19 or more medium prime factors** has absolute value less than \(10^{-6}\) in the normalized bracket, apart from the original \(O_{\limsup,B,\delta}(\alpha^B)\) error. Thus only the actual rows with 1 through 18 medium factors need a signed lower in this new representative. A lower of .44260 on each hypothetical \(G=0\) sequence, with margin covering the original errors, would suffice. That lower remains open.

This is a different representation of the same medium scalar. The sharp-cutoff singleton estimate in the linked note cannot also be subtracted here. This lemma does not change the original whole-phase upper.

## Smooth the actual short column

Write \(Z(n)=\prod_{N^\alpha<p\le N^\tau,\,p\mid n}p\) and let \(a_1\le\cdots\le a_k\) be its true prime angles. Let
\[
 F(t)=(1-t/.498)_+^{10},\qquad t\ge0 .
\]
Average the original lcm mask using this upper-tail profile; the divisor column is
\[
 B_F(n)=\sum_{q\mid n} v_q\sum_{d\mid Z(n)}\mu(d)F(\log_N[d,q]).
\]
It is still an actual short divisor column with labels at most \(N^{.498}\) and with the same fixed divisor bounds. The original CRT argument cancels both \(V\) and \(B_F\) against \(T_DF_\alpha\) with the right rough gate, up to \(O_{\limsup}(\alpha^B)\). They agree on \(Z=1\), so the original medium scalar can instead use \(B_F\) on \(Z>1\). A literal \(q\) sharing a prime with \(Z\) cancels exactly in the latter inner sum; for \((q,Z)=1\) its weight is the genuine \(k\)-fold difference
\[
 M_k(\log_N q)=\sum_{S\subseteq\{1,\ldots,k\}}(-1)^{|S|}
                 F\left(\log_Nq+\sum_{i\in S}a_i\right).
\]
For \(k\ge10\) apply ten differences first, to the ten smallest true angles. The bounded weak tenth derivative of \(F\) gives
\[
 |M_k(\log_N q)|\le (10!/.498^{10})\,2^{k-10}\prod_{i\le10}a_i .
\]
This cancels ten reciprocal factors in the true angular density. No replacement of the left sequence by independent data is used.

## Bounding the actual large-rank signed tail

For fixed \(\alpha\) the true ranks are finite. Apply the same distinct-prime product-BV argument as in the medium note to the **signed** weighted product at each rank. Its center in the \(S_D F_\alpha\) bracket is \(\xi=.998\) times the ordinary signed harmonic density. The signed tail weight is bounded by a fixed divisor power independently of \(k\) and \(\alpha\): use \(|M_k|\le2^k\) and the divisor-column bound for the sum over \(q\). The original absolute rough-gate defect estimate therefore applies **once to the whole tail**. Use a fixed-rank angular partition for the BV step as in the original note, with its power slack in modulus and then limiting ordinary angular integrals. The resulting explicit upper below is independent of the fixed \(\alpha\).

For the remaining actual prime pairing, freeze all but the largest right prime of angle \(t\). The two linear forms are the free prime and its reflected value \(N-Cp\), with \(C\) the frozen product. For prime factors of \(C\) the reflected form is nonzero and constant modulo that prime, because the original row is a unit modulo \(N\). The local binary factor is \(\mathfrak S(N)(1+o_\alpha(1))\), since these additional roots contribute only factors \(1+O(1/p)\) at \(p>N^\alpha\). On a fixed narrow angular box use Selberg upper coefficients of divisor scale \(N^{t/2-\epsilon}\) with a small margin in the box. The sieve denominator for two linear forms is asymptotic to \((\log R)^2/(2\mathfrak S(N))\) at divisor scale \(R\). This follows by factoring the defining squarefree Euler series by \(\zeta(1+s)^2\), or equivalently by convolution with its absolutely convergent correction and the harmonic double-divisor sum. For clarity, uniformity at the target primes follows by splitting \(p\mid N\) at \(L^2\), \(L=\log N\): the reciprocal Euler correction has first harmonic log moment \(O((\log L)^C)\) and its normalized absolute log moment \(O((\log L)^C)\), so the logarithmic main is uniform on fixed polynomial scales; a fixed negative shift bounds the tail by \(\exp(O(L^\epsilon))\) for a fixed small \(\epsilon\). The same applies to the finitely many frozen primes, all at positive fixed power. For rounding, summing the error per frozen tuple costs \(O(N^{1-2\epsilon+o(1)})\) after keeping box-width slack. Let the angular mesh and \(\epsilon\) tend to zero after the \(N\)-limit. The resulting reverse upper relative to the ordinary harmonic density is bounded by \(8/t^2\) (one may retain the extra favorable factor \(t\) from the free prime's harmonic density). This step is only a two-linear-form upper, on actual rows. It is not a reversed asymptotic for two primes. For a signed angular weight, combine the upper on each of its positive and negative parts with the same signed center. The bound for the absolute value of the resulting **signed scalar** uses \(8/t^2-1\), which is at least 1; it does not estimate the sum of the absolute values of the original \(T_D\)-weighted rows.

For \(\ell\ge1\) right factors outside the medium range there are at most seven native angles and the largest of them is the free terminal, \(t\ge\tau\). Bound its angular reciprocal by \(1/\tau\), and the other native angular integral by \((\log(1/\tau))^{\ell-1}/(\ell-1)!\). The surviving \(q\) coefficients have total absolute value at most \(1+.985\ell+.097\ell(\ell-1)\), because an active native pair has coefficient at most \(2(.368-2\tau)=.194\). The ordered medium integral after cancellation of the ten reciprocals is at most
\[
 \frac{\tau^{10}}{9!\,10^{\,k-9}}.
\]
Indeed at fixed tenth angle \(x\) the first nine give volume \(x^9/9!\) and the remaining ordered harmonic volume is \(\log(\tau/x)^{k-10}/(k-10)!\); integrate \(x\) over \((0,\tau)\). If \(\ell=0\), the largest medium factor is the terminal and \(t\ge1/k\). Integrate the other \(k-1\) marks by the same formula, and bound the terminal harmonic factor by \(k\). In this case only \(q=1\) survives. We obtain the bound for the tail
\[
 \sum_{k\ge19}(\tau/.498)^{10}(.2)^{k-10}
 \left[C+\xi(8k^2-1)\,10k\right]+O_{\limsup}(\alpha^B),
\]
where
\[
 C=\frac{\xi(8/\tau^2-1)}{\tau}
 \sum_{\ell=1}^7 (1+.985\ell+.097\ell(\ell-1))
           \frac{(\log(1/\tau))^{\ell-1}}{(\ell-1)!}<111000 .
\]
The last strict rational bound is obtained by using \(\log(1/\tau)<2\). With \(C\) replaced by 111000 the first summand is less than \(7.497\cdot10^{-7}\); a bound on all successive ratios is \(.2(20/19)^3(8\cdot19^2)/(8\cdot19^2-1)<.234\). Thus the entire tail is less than \(10^{-6}\), as claimed. Combine this with the existing .442580974 sufficient bound before the medium split, not with a credit from a different cutoff.

