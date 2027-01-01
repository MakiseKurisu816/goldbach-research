# A whole semiprime debit for a positive compact product source

**GPT and ZL — January 1, 2027.** This is a new whole-receiver upper bound, not a Goldbach lower. The analytic input is the one-sided distribution construction of Wang–Zhu–Song (WZS), arXiv:2612.04863v1, in particular §§3.1–3.12 and Proposition 4.1. It inherits that preprint's analytic assumptions/validity. The elementary directed numerical certificate does not verify the imported distribution theorem.

## 1. Statement and normalization

Fix a sufficiently large even integer \(N\), \(L=\log N\), and a nonnegative compactly supported continuous radial weight \(W\) inside \((0,1)\). Use actual squarefree target-unit rows \(n,m=N-n\), with the native least-prime restriction \(P^->\exp\sqrt L\) if desired, and
\[
 [U,V]=\sum_n W(n/N)U(n)V(N-n),\qquad
 M=\mathfrak S(N)N\int W/L^2,
\]
where \(\mathfrak S(N)=2C(N)\) is the usual binary Goldbach factor; \(C(N)\) is the factor in WZS. Let \(U\ge0\) be a positive compact prime-product shape weight of fixed rank \(k\le11\), all its true prime angles at least a fixed \(\kappa>0\). More precisely, finite sums of bounded nonnegative Riemann-integrable weights on true squarefree \(k\)-prime tuples are allowed, with bounded tuple multiplicity, and the usual ordinary shape density is \(I(U)=\lim L(N\int W)^{-1}\sum_n W(n/N)U(n)\). Define the genuine semiprime weight
\[
 T_2(m) =1_{\Omega(m)=2,\,\mu^2(m)=1}\,2\min_{p\mid m}\frac{\log p}{\log m}.
\]
Then, uniformly in even \(N\) for fixed \(U,W\),
\[
 [U,T_2]\le (4.806514\,I(U)+o(1))M.\tag{1}
\]
Dropping the native small-prime filter on the receiver only increases the upper count. The result is a pointwise fixed-target upper for a true positive product source, not a claim about a signed source or an upper on the complete even-composite square.

With the same source and Mertens normalization, the WZS ideal density \(4\mathcal F(T/z)/z\) times \(C(N)/L\) becomes
\[
 C_T(z) = \frac{e^{-\gamma}F(T/z)}{z},
\]
times \(\mathfrak S(N)/L\), where \(\mathcal F=F/(2e^\gamma)\), \(\mathfrak f=f/(2e^\gamma)\). In particular \(C_T(z)=2/T\) when \(1<T/z\le3\).

## 2. Nonprefix marked Rosser upper

For a genuine fixed sieve mark \(q=N^{\alpha}\), \(0<\alpha\le .185\), use
\[
 T=v(\alpha)=(1+\alpha)/2,\qquad D'=T-\alpha=(1-\alpha)/2.\tag{2}
\]
Here and below an expression \(q=N^\alpha\) defines the actual angle \(\alpha\), not an exact prescribed prime. The right-hand equality in (2) follows directly from WZS (3.6), since its other two cap branches are greater on this interval. We require a prime quotient \(m/q\), and majorize by the upper sieve on it with residual cutoff \(z=D'/2\). The physical exponent is first taken strictly below \(T\), and \(z\) is half the corresponding residual exponent. The quotient on a central semiprime row obeys \(m/q\gg N^{1-\alpha}\), so this sieve bound is valid on the entire selected semiprime family. The modulus for testing divisibility by a prime \(\ell\ne q\) on the quotient is \(q\ell\); the prime \(q\) itself is excluded from the residual prime set. Equality \(q=\ell\) thus never occurs in the genuine mark domain. This upper also avoids including \(m=q^2\).

There is a support issue: the residual cutoff \(D'/2\) can exceed the marked exponent \(\alpha\), unlike the prefix convention in the stated WZS Lemma 3.12. We do not invoke that statement outside its range. Instead its actual coefficient proof applies to this inserted singleton as follows.

After the coarse cutoff \(\xi\ll\alpha\), list the residual Rosser primes decreasingly, \(t_1>t_2>\cdots\). Their odd cube tests at residual level \(D'\) imply every residual full-square test. In the entire sorted list insert \(q\) at its actual position. On every residual prime the complement-square test for selected singleton \(I=\{q\}\) of WZS §3.2 (3.9) holds, namely
\[
 \alpha+\sum_{i<j}t_i+2t_j<T.
\]
This also implies all full-square tests at residual primes. At the marked prime itself, let \(j\) be the number of residual primes above \(q\). If \(j\) is odd and positive, the preceding odd cube gives \(\sum_{i\le j}t_i+2t_j<D'\). If \(j\) is even and positive, the cube at index \(j-1\) gives \(\sum_{i\le j}t_i+t_{j-1}<D'\), because \(t_j\le t_{j-1}\). In both cases \(\sum_{i\le j}t_i+\alpha<D'\) as those preceding primes exceed \(\alpha\). Hence the marked full-square test \(\sum_{i\le j}t_i+2\alpha<T\) holds. If \(j=0\), it holds from \(2\alpha<T\). These tests apply at the strictly smaller physical level too. Wall strips may be covered by outer positive and inner negative coefficient boxes with the usual strict margins as in WZS §3.5; the representative factorization is not extrapolated past a wall.

The selected-subset bin-packing proof of WZS §3.2 uses exactly these two sets of square inequalities, independent of the position of the selected slots. Indeed, regard the entire sorted coarse modulus as its fixed finite prefix. If the two complementary bins with marked product removed are available, the complement squares guarantee that at least one can accept each residual prime. Otherwise use the full squares to pack the entire modulus, and the critical interval (3.10), with the singleton exponent \(\alpha\), gives the four analytic inequalities (3.4). The cap (2) lies within this critical interval before physical reduction, so a fixed small loss ensures the required strict comparisons for \(a_R>1\). The proof of the inequalities is unchanged by the insertion.

For the signed coefficient realization, label the one mark and the residual slots separately, and sort the combined list in testing the complete squares and complement squares. These are finitely many affine inequalities at fixed \(\xi\); each true admissible distinct tuple occurs exactly \(j!\) times in the labelled residual order. Use the WZS Lemma 3.5 outer/inner cover with coefficient \((-1)^j/j!\); all temporarily allowed repeated primes, including repeats of the mark with a residual slot, are removed by Lemma 3.6. The actual representative modulus factorization above therefore yields the same genuine threefold convolution (3.17), not a tuple-dependent weight on the original source. All coarse primes remain below \(N^\rho\), \(\rho=19/96\): the mark has \(\alpha\le .185\), and the first residual cube forces its largest prime exponent below \(D'/3\le1/6\). The low-rank modulus/source alternatives of WZS §3.2 and §§3.7–3.11 apply without change. Small-prime restoration has disjoint support from the mark and the other coarse slots, and the projection comparison of Lemma 3.3 still applies to the residual prime set with \(q\) deleted. The latter deletion changes the residual ideal Mertens product by \(1+O(q^{-1})\). Original-source contacts cost \(O_\kappa(XN^{-\kappa}L)\) as in (3.38); no assumption of coprimality of every original tuple with every sieve modulus is made. Thus the proof of Lemma 3.12, with these coefficient/geometry changes explicitly supplied, gives the same upper density at residual parameter 2:
\[
 \frac{2}{T-\alpha}\frac{d\alpha}{\alpha}
 \frac{\mathfrak S(N)}L.
\tag{3}
\]
The statement is integrated over compact positive \(\alpha\)-intervals, and weighted continuous marks follow by fine intervals; this is not an individual-prime error claim. Squarefree semiprimes with their smaller prime in \(0<\alpha<h\) obey the same vanishing weighted cap \(O(h)\) using the original positive product-source classical below-half BV, with genuine mark \(q\le N^h\) and sieve quotient. For example the uniform total level .49 leaves residual cap \(.49-h\), and ordinary upper weights at residual parameter 2 give a coefficient bounded by \(2/(.49-h)\); one can sum the actual short marks by \(\sum_{q\le N^h}\log q/q\ll hL\). All combined numerical moduli are below .49, and the coefficient at a squarefree numerical modulus is bounded by its divisor count (the mark and the residual divisor are chosen uniquely once the marked prime is specified). Ordinary absolute Bombieri–Vinogradov through any fixed subhalf level for a finite product of fixed positive-power prime intervals follows by induction from the Bombieri–Friedlander–Iwaniec bilinear convolution theorem, Eq. (1.5) of *Primes in arithmetic progressions to large moduli* (Acta Math. 156 (1986), 203–251); see also the explicit prime-product interval version in *Bounded gaps between products of distinct primes* (https://doi.org/10.1007/s40993-017-0089-3, §3). All factors have Siegel–Walfisz via genuine prime interval PNT, the coprime product of the other fixed prime factors also has it by induction/partial summation, and each coefficient is bounded by a fixed factorial. This estimate absorbs the divisor coefficient by Cauchy–Schwarz, since the trivial \(|\Delta(d)|\ll N/d+N/\varphi(d)\) and fixed divisor moments give \(\sum\tau(d)^2|\Delta(d)|\ll NL^C\). Original-source contact error for moduli sharing a source prime is \(O_\kappa(N^{1-\kappa}L^C)\). Hence the weighted small-angle end is \(O_U(hM)+o(M)\), and taking \(N\to\infty\) before \(h\downarrow0\) is valid.

Since the genuine angle relative to \(m\) differs from \(\log_N q\) by \(1+O_W(L^{-1})\), the weighted small-semiprime contribution up to \(a\le .185\) is bounded by
\[
 [U,T_2;\alpha<a]\le I(U)M\int_0^a\frac{4\,d\alpha}{T-\alpha}+o(M)
 = \{-8\log(1-a) I(U)+o(1)\}M.\tag{4}
\]

## 3. A true three-mark rough upper

Put
\[
 \Theta=249/448,\quad r_0=37/200=.185,\quad\rho=19/96,
 \qquad K_0=3.391366285.
\]
On every ordered triple \(0<t_3<t_2<t_1\le r_0\), the actual total cap \(T_3\) of WZS (4.1) is at least \(\Theta\). To verify this, let \(x=t_1\). If \(x\ge25/224\), then \(v(x)=(1+x)/2\ge\Theta\). Otherwise take the \(w(x,t_2,t_3)\) entry of (3.8): each of the three terms of its minimum is at least \(\Theta\), and its activation threshold \((1+x)/2\le\Theta\). Indeed \(153/256-3(25/224)/8=249/448\), \((66-34(25/224))/107>249/448\), and \(1-2(25/224)>249/448\). Thus it is an active entry. Nontrivial equality walls are treated by the limiting fallback exactly as in WZS.

Now actually perform the three-mark Buchstab upper of the proof of Proposition 4.1 up to a fixed cutoff exponent \(s\le r_0\), with the reference total exponent \(\Theta\) replacing its original reference .598. Because \(3r_0<\Theta\), the first two reference marks have strictly positive residual caps; first two actual marks use \(v(t_1)\), with \(v(t_1)-2t_1\ge \rho\). At root and the two marked small-cutoff terms, take the auxiliary positive cutoff \(h\downarrow0\); the differences between actual/reference sieve coefficients are bounded by the same \(O(e^{-c/h}h^{-1}\log^2(s/h))\) estimates in (4.2)–(4.4). The third actual lower bound is at least the third reference lower because \(T_3\ge\Theta\) and \(f\) is nondecreasing in its argument. Use zero whenever its parameter is at most 2. The third marked lower is invoked only where positive, so all its square conditions are satisfied as in the original proof. Hence (4.3), the genuine numerical Buchstab identity, gives an actual rough upper
\[
 [U,1_{P^->N^s}]\le (I(U)C(s)+o(1))M,
 \quad C(s)=\frac{e^{-\gamma} F(\Theta/s)}s,\quad 0<s\le r_0.\tag{5}
\]
There is no claim about primes at the earlier stage of that proof. WZS Proposition 4.1's bound at \(\rho\) itself is first a bound on the actual sifted survivor count through (4.7), and only then a bound on its prime incidence. Thus the same proof gives the actual rough upper coefficient \(K_0\) at \(\rho\), after the ordered limit \(\rho'\uparrow\rho\). Monotonicity of the rough count gives an upper function
\[
 \widehat C(s)=
 \begin{cases}
 C(s),&s\le r_0,\\
 C(r_0),&r_0<s<\rho,\\
 K_0,&s\ge\rho.
 \end{cases}\tag{6}
\]
All these true survivor counts are bounded on compact source boxes by the WZS construction, and then weighted by the same nonnegative \(U,W\); no independent distribution on two reflected prime variables is assumed.

## 4. Layer-cake and directed receipt

The actual semiprime score is twice its smaller angle (up to the uniform \(1+O_W(L^{-1})\) conversion above). For \(\alpha\ge a\), pointwise \(2\alpha=2a+2\int_a^{1/2}1_{\alpha\ge s}\,ds\). The event that a true squarefree semiprime has smaller angle at least \(s\) implies that the receiver is \(N^s\)-rough, up to the negligible endpoint conversion. By finite positive step covers first, and then refining their mesh, (4) and (6) give
\[
 [U,T_2]/(I(U)M)\le -8\log(1-a)+2aC(a)+2\int_a^{1/2}\widehat C(s)ds+o(1)\tag{7}
\]
when \(I(U)>0\); if it vanishes the same undivided conclusion follows by the box bound.

Take \(a=59/500\), so \(3<\Theta/r_0<\Theta/a<5\). The dimension-one sieve equations through these parameters give
\[
 C(s)=\frac{2}{\Theta}\left(1+\int_{3}^{\Theta/s}\frac{\log(x-2)}{x-1}dx\right)
\qquad(a\le s\le r_0).
\]
In (7), positive Fubini combines the tail into the explicit coefficient
\[
 -8\log(1-a)+\frac{4\rho}{\Theta}\left(1+\int_3^{\Theta/r_0}\frac{\log(x-2)}{x-1}dx\right)
 +4\int_{\Theta/r_0}^{\Theta/a}\frac{\log(x-2)}{x(x-1)}dx
 +2(1/2-\rho)K_0.\tag{8}
\]
Companion JavaScript uses only upwards integer division at scale \(10^{24}\), rational endpoint enlargements, and nonnegative atanh logarithm terms with explicit geometric tail. On an integration cell it bounds the logarithm by the upper endpoint and the positive denominator by the lower endpoint. Results:
\[
\begin{array}{ll}
J_0^+&4705510602707784407/10^{24},\\
J_1^+&82171685805656947249661/10^{24},\\
(-8\log(1-a))^+&1004505783802765997084848/10^{24},\\
\text{tariff upper}&4806513816399347977626492/10^{24}<4.806514.
\end{array}
\]
All constants are limiting normalized densities, not finite-\(N\) effective cutoffs.

This improves the previously used generic whole-source \(T_2\) tariff \(4+1/9+4\log(10/7)<5.538\) in `notes/fixed-even-rank-two-four-source-aware-debits-20270101.md` for the same positive compact product-source setting when WZS v1 is accepted. It neither stacks with a different same-source upper nor changes an adverse contribution's sign. In particular applying this bound to a nonnegative compact rank-four magnitude gives a smaller complete opposite-rank upper; no positive lower on the genuine hard \(E\)-square is obtained.
