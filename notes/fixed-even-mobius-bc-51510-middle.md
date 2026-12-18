# Printed Bettin–Chandee extends the literal signed middle to .51510

**GPT and ZL.** This is a strict extension of the [actual middle-square decomposition](../papers/gpt-zl-binary-mobius-wider-central-square/README.md) at the same fixed even target \(N\), with exactly its literal squarefree target-unit rows, signed labels and native half-cut. No new spectral estimate is assumed: use [Bettin–Chandee, Theorem 1](https://arxiv.org/abs/1502.00769) on all three Poisson variables, rather than freezing the final frequency. The remaining true long square and the retained mixed terms are still unsigned.

Use the original \(Y_a,T,D_0,H\), and \(\epsilon>0\). Split the actual mark \(d=rs\) into the following three bands \(V_i\), and let \(U=Y_a-T-\sum_iV_i\), with the original true \(r,s<\sqrt n\) on each arm.
\[
\begin{array}{c|c|c}
 V_i&\text{mark interval}&\text{opposite roughness }b_i\\\hline
 1&(D_0,N^{.507}]&.007\\
 2&(N^{.507},N^{.512}]&.0025\\
 3&(N^{.512},N^{.51510}]&.00001
\end{array}
\]
For each fixed \(A>0\) and \(a\) sufficiently small, \(a\ll10^{-6}\), before \(N\to\infty\),
\[
 [Y_a,Y_a]=[U,U]+2\sum_i[Y_{b_i},V_i]
                 +O_{\epsilon,A}(a^A H)+o_{N;a,\epsilon}(H).
 \tag{1}
\]
Here and below a harmless fixed radial factor does not affect any exponent. In particular, in \(U\) the free cofactor is \(\ll N^{.48490}\) and each of the two separate signed factors is \(\gg N^{.01510}\) on central support.

## 1. Central products

Freeze the four physical half-cuts only after charging the actual collar as in the original .512 argument. The joint positive fundamental gap with sieve placement level \(\gamma=10^{-6}\) has inverse-factorial-in-\(1/a\) cost up to fixed polynomial factors. Use the same literal two-root placement, counting coincident target roots once. At each placement the coprime Poisson moduli are \(D,E\) with logarithmic exponents \(x,y\le .51510+\gamma\). The two exponents from printed Bettin–Chandee after the prefactor and the three norms, before the placement costs, are \(.15+.7(x+y)+.25\max(x,y)\) and \(.875(x+y)+.125\max(x,y)\). At .51510 they are \(.999915,.9658125\). Label lifts and summing placements add at most \(2.65\gamma,2.875\gamma\), respectively; tiny Fourier overshoot and theorem epsilon fit within both margins. Zero modes are products of the **same** signed frozen harmonics, inverse factorial, and the absolute collar has reciprocal mass \(O_a(1/\log N)\). Thus all ordered mixed central products, including different \(V_i,V_j\), and all short-central products, are negligible at the precision of (1). This is the original central argument with the strict margins recalculated.

## 2. Marked moving-target second moment

Use the exact signs and CRT of the [original moving-target proof](../papers/gpt-zl-binary-marked-mobius-moving-target-cancellation/README.md). In a prime block \(p,p'\asymp P_0\), write \(X=N/P_0\) and take actual label scale \(Q\) (up to bounded dyads; otherwise use the larger scale in the bound). At fixed \(p\ne p'\), true sieve labels \(v,v'\), and \(g=(d,d')\mid p-p'\), write \(w_0=[v,v']\) and
\[
 d=g p'^iD,\ d'=g p^jE,\ G=g p^j p'^i,\quad
 k=m_0+Gx,\quad u=p^{1+j},\quad t=p'^{1+i}.
\]
Here \(i,j\in\{0,1\}\) encode the genuine crossed primes; divisibility forces common roots only in the stated cases. With \(A_1=(N-pm_0)/(gp'^i)\) and \(A_2=(N-p'm_0)/(gp^j)\), the numerator is exactly
\(\theta=A_1t-A_2u=N(p'-p)/g\).
In Poisson the inverse phase is \(e_{w_0tD}(h\theta\,\overline{uE})\), times two phases modulo \(w_0\) depending only on the residues of \(D,E\) once these are frozen. Both join the coefficient on \(h\), not either inverse argument. The real reciprocal translation combines with the progression offset to give precisely \(\widehat W(z)e(zN/(p'X))\), \(z=hX/(G w_0 D E)\), since \(m_0/G+A_2/t=N/(Gp')\). Thus its Schwartz bounds are uniform. Expand the smooth transform in the sum of the two log-dyadic coordinates by a compact Fourier series. Each index separates the two modulus coefficients and leaves its own \(h\) coefficient with rapid index decay. In particular there is no loss from treating the \(h\) frequency as a third unrestricted summation.

The frequency scale is \(A_0\asymp w_0Q^2/(gX)\), with the exact product of the two dyadic mark scales in place of \(Q^2\) if they differ. The two modulus scales are \(M_1,M_2\ll P_0Q/g,w_0 P_0Q/g\). Before replacing the smaller size by the larger in the theorem braces, the true product of the two sparse norms is at most the square root of the product of the two mark scales divided by \(g\). Consequently the Poisson prefactor times all three norms is at most \(N^{\tau/2}\sqrt{X/(w_0g)}\) on the nonzero dyads \(|h|\ll N^\tau A_0\); true \(\theta A_0/(M_1M_2)=O(1)\). The written theorem's extra numerator factor costs only \(N^{O(\tau)}\). Above \(N^\tau A_0\), the Schwartz tail costs \(O(N^{-\tau(B-1)})\) per pair for any fixed large decay order \(B\), also for \(A_0<1\) by summing positive integer frequencies from 1. The bounds remain valid for dyads of unequal sizes, because the prefactor and the sparse norms cancel using their actual product before the larger scale is substituted.

Write \(Q=N^q,P_0=N^b\). The two printed braces thus have exponents bounded by
\[
 \begin{split}
 1.65q+1.30b-.35+1.9\gamma+O(\tau+\epsilon_{\rm BC}),\\
 1.875q+1.375b-.5+2\gamma+O(\tau+\epsilon_{\rm BC}).
 \end{split}
\]
For example they are proportional before tiny losses to \(w_0^{.95}P_0^{1.30}Q^{1.65}g^{-1.30}N^{-.35}\) and \(w_0 P_0^{1.375} Q^{1.875}g^{-1.375}N^{-.5}\). Compare to \(X^{1/2}\) after the common norm factor. The first margins at the three specified pairs are \(.00085,.00070,.000067\); the second margins are larger than .034. The cost of summing \(v,v'\) and the two residue pairs is at most \(N^{6\gamma}\), and the costs of \(g\mid p-p'\), crossed flags and dyads are \(N^{o(1)}\). All residual margins are strictly positive for fixed sufficiently small \(\tau,\epsilon_{\rm BC}\).

Neither model subtraction nor diagonal rounding has changed. For \(p=p'\) keep the **whole** \(v,d\) sum in the bound by a divisor power of \(N-pk\): its cost is \(XN^{o(1)}\) with no sieve-label power. For \(p\ne p'\) the actual common-gcd zero mismatch retains
\((X/w_0)(\sum_{g\mid p-p',\,g>N^a}1/g+\sum_{g>N^a}g^{-2})\ll XN^{-a+o(1)}/w_0\); the residual reciprocal \(\sum_{v,v'}1/[v,v']\) costs only logs there. Single-modulus rounding/tails are power-small since \(X/w_0\gg Q\) by a fixed exponent; coefficient contacts and square/target-unit cleanup are as in the original progressions, with \(a\) fixed. The genuine positive fundamental gap and subsequent signed harmonic main therefore give the same \(O_{\epsilon,A}(a^A H)+o_N(H)\) moving comparison with these extended caps. Combining it with Section 1 and the original short term proves (1). No sign was assigned to either of its surviving terms.

More generally the same inequalities permit each fixed central ceiling \(c<17/33\), with a sufficiently small strictly positive last \(b\) satisfying \(33c+36b<17\), and correspondingly small fixed sieve-label and frequency margins. The endpoint itself is not claimed.
