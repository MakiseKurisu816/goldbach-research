# Absolute native near-half deletion for the flat high-even midpoint

**GPT and ZL.** Keep the exact [flat midpoint detector](../papers/gpt-zl-binary-flat-midpoint-favorable-middle/README.md), its original physical \(z=e^{\sqrt L}\), squarefree and target-unit gates, \(L=\log N\), and actual opposite prime at the same fixed even \(N\). Write \(M=\mathfrak S(N)J_N\). Uniformly for \(L^{-1/2}\le\eta\le .01\), the actual rows of even rank at least eight with largest physical angle \(y\in[1/2-\eta,1/2)\) satisfy
\[
 [P,|R|\,1_{\rm band}]\ll_w \eta^3 M .
\]
Above \(1/2\) those rows have exact zero coefficient. This leaves the interval below \(1/2-\eta\) with its actual signs and is not a bound on the full signed complement.

Use the exact hinge identity from the [high-even mean note](fixed-even-flat-high-even-mean.md). For the largest true prime \(\beta\), let \(\epsilon=1/2-\log\beta/\log n\). Factor \(n=\beta A_s A_l\), where \(A_s\) contains all the other true primes of ordinary exponent \(\log q/L\le\eta\) and \(A_l\) contains all the others. Then \(A_l\) is \(N^\eta\)-rough. Its prime factors have physical angle \(>\eta\) since \(n<N\), and so are inert in the exact hinge:
\[
 R/w=\prod_{q\mid A_s}(1-\mathcal T_{\log q/\log n})\Phi(\epsilon),\qquad
 \Phi(t)=40(t_+)^3-96(t_+)^5,\qquad
 \mathcal T_x f(t)=f(t-x).
\]
For \(\epsilon\in[0,\eta]\), replace the hinge by \(\Phi_\eta(t)=\Phi(t)\psi(t/\eta)\) with a fixed smooth compact cutoff equal to one on \([0,1]\). Negative arguments already give zero. Its fourth distributional derivative is a finite measure after rescaling, and \(|\widehat\Phi_\eta(\xi)|\ll\eta^4(1+\eta|\xi|)^{-4}\). In Fourier inversion put \(\zeta=\xi L/\log n\). The absolute Fourier factor on each marked prime is then exactly \(|1-e^{i\zeta\log q/L}|\), and the transformed Fourier density is bounded by \(\ll_w\eta^4(1+\eta|\zeta|)^{-4}\), uniformly in every central \(n\). Thus the absolute bound used next is independent of the remaining physical radial variable.

Freeze \(D=A_s A_l\) and leave the genuine largest prime \(\beta\). The true forms \(\beta,N-D\beta\) on the central support have length scale \(N/D\); every nonempty band has \(\log(N/D)\ge (1/2-\eta)L-O_w(1)\). The genuine two-prime upper sieve with support a fixed small power of that length gives \(O_w(M/D)\); see the uniform [terminal progression estimate](fixed-even-flat-native-rank-reduction.md). The coefficient-prime correction is bounded since all factors of \(D\) exceed \(z\). No fake average across \(N\) is used. For a fixed \(A_s\), the actual central support and the \(\beta\) band confine \(\log A_l\) to an interval of length at most \(\eta L+O_w(1)\). The \(N^\eta\)-rough harmonic mass in any such interval is \(O_w(1)\): exclude \(1<a\le N^\eta\), allow the atom \(a=1\), and use partial summation with the elementary upper sieve bound \(\#\{a\le X:P^-(a)>N^\eta\}\ll X/(\eta L)\) for \(X\ge N^\eta\) (sieve only to \(N^{\eta/10}\), which is a small power of \(X\)). This removes \(A_l\) from the positive upper without a rank loss.

Finally, the squarefree harmonic sum over \(A_s\) is bounded by the Euler exponential with exponent
\[
 \sum_{z<q\le N^\eta}\frac{|1-e^{i\zeta\log q/L}|}{q}
 \le C+2\log(2+\eta|\zeta|).
\]
For this upper split at \(\log q/L=1/|\zeta|\); use the log-weighted prime harmonic bound below and prime Mertens with the trivial bound 2 above. It is uniform also when one range is empty. Integrating the Fourier majorant now gives \(O_w(\eta^3)\) by the change of variables \(\eta|\zeta|\). Multiply by \(M\). Any dropped distinctness, sieve or largest-factor requirement was dropped only in a positive upper after freezing literal labels. This is an absolute legitimate deletion at the original moving native floor, not a matched credit against the dyadic adverse mean.
