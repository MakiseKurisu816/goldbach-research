# Absolute deletion of a genuine near-half high-even band for the flat midpoint

**GPT and ZL.** Fix the exact [flat midpoint detector](../papers/gpt-zl-binary-flat-midpoint-favorable-middle/README.md) and its true fixed-even opposite prime. As usual \(M=\mathfrak S(N)J_N\). For \(0<\theta\le\eta\) with \(\eta\) sufficiently small, take \(N\to\infty\) at fixed \(\theta,\eta\). On true squarefree rows with \(P^->N^\theta\), physical rank even and at least eight, and largest physical angle \(y\in[1/2-\eta,1/2)\), the following is an **absolute** bound:
\[
 \limsup_{N\to\infty,\ 2\mid N}
  \frac{[P,|R|\,1_{\rm band}]}{M}
 \ll_w \eta^3+
 \theta^{-1}(\eta/\theta)^{64+2e}\exp(-.1/\eta).
\]
The right side is \(o(1)\) as \(\theta\downarrow0\) when, for example, \(\eta=.001/\log(1/\theta)\) (and also when \(\eta=\theta^\alpha\) for any fixed \(0<\alpha\le1\)). Above \(1/2\) the same high-even rows have exact zero coefficient. This leaves the region below \(1/2-\eta\) with its real signs; it does not provide the full fixed-target lower bound.

## 1. Exact reduction and an arithmetic upper before signs

Use the exact hinge identity of the [high-even note](fixed-even-flat-high-even-mean.md). For the true largest prime \(\beta\), \(\epsilon=1/2-\log\beta/\log n\), retain in \(A\) **all** other actual factors with ordinary exponent \(\log p/\log N\le\eta\). Any omitted factor has physical angle \(>\eta\) because \(n<N\), and never enters the hinge. Let \(n=\beta A c\), so the actual residual cofactor \(c\) is \(N^\eta\)-rough. The normalized coefficient is
\[
 R/w=\Delta_A\Phi(\epsilon),\qquad
  \Phi(t)=40(t_+)^3-96(t_+)^5,\qquad
  \Delta_A=\prod_{p\mid A}(1-\mathcal T_{\log p/\log n}),
\]
where \(\mathcal T_x f(t)=f(t-x)\).

First restrict \(\log A/\log N\le .1\). Freeze the actual primes \(\beta\) and \(A\). On the physical central progression of length \(\asymp N/(\beta A)\ge N^{.39}\), the opposite prime is \(N-\beta A c\). The upper two-form Selberg sieve, sieving \(c\) to \(N^\eta\) and the opposite prime to \(N^{.005}\) with radius \(N^{.02}\), gives \(O_w(M/(\beta A\eta))\). This is a mixed rough and prime estimate: over primes up to the smaller cutoff use both genuine roots, and above it only the applicable root; the two logarithmic factors are \(1/(\eta L)\) and \(O(1/L)\). The local correction from coefficient primes is \(1+o_N(1)\) at fixed \(\theta,\eta\); each is above \(N^\theta\) and their number is bounded by \(1/\theta\). If the true interval is empty the count is zero. Target-unit cleaning only deletes rows. Use fine fixed angular meshes before taking the limit; at fixed \(\theta,\eta\) the support has bounded rank, the hinge is continuous, and the physical angles differ from the ordinary angles by \(O_w(1/L)\). After refining, the \(\beta\) harmonic is \(\ll d\epsilon\) and true distinct label harmonics are bounded by the positive symmetrized integrals \(\prod dx_i/x_i\) divided by the label factorial. No even target is averaged. In the positive upper it is safe to allow all such finite subsets including the empty set, forgetting the original rank and total-angle restrictions on \(A\) only after the arithmetic count.

## 2. Fourier estimate and cap tail

On \(\epsilon\in[0,\eta]\) replace the hinge by \(\Phi_\eta(t)=\Phi(t)\psi(t/\eta)\) with a fixed smooth compact cutoff equal to one on \([0,1]\). Negative arguments already give zero. Its fourth distributional derivative is a finite measure after rescaling, so
\[
 |\widehat\Phi_\eta(\xi)|\ll \eta^4(1+\eta|\xi|)^{-4}.
\]
The absolute difference for a configuration is bounded by the Fourier integral with factor \(\prod |1-e^{-i\xi x_i}|\). Summing the positive symmetrized harmonic majorant exponentiates that factor, with exponent
\[
 \int_\theta^\eta |1-e^{-i\xi x}|\,dx/x
 \le C+2\log(2+\eta|\xi|).
\]
(The frequency normalization only changes \(C\).) Integrating in \(\epsilon\) gives factor \(\eta\); integrating the Fourier majorant then costs \(O(\eta^4)\) uniformly in \(\theta\). Multiply by the actual sieve price \(1/\eta\) to get the first term.

When \(\log A/L>.1\), choose a true \(f_0\mid A\) with exponent in \((.1,.1+\eta]\), possible by successive multiplication. Here \(|R/w|\ll \eta^3\,2^{\omega(A)}\). To majorize the remaining factor \(2^{\omega(A/f_0)}\), use an absolute constant times \(\sum_{d\mid A/f_0,\ d\le N^{.2}}64^{\omega(d)}\). Indeed at rank \(k\) select \(\lfloor k/10\rfloor\) factors: the mean product exponent in such subsets is at most .1, so at least half have exponent at most .2. Stirling and the strict inequality \(H(1/10)+(1/10)\log64>\log 2\), with \(H(t)=-t\log t-(1-t)\log(1-t)\), buy \(2^k\); finitely small \(k\) are absorbed by the absolute constant. Freeze the true \(\beta f_0d\), whose exponent is at most \(.8+\eta+o(1)\), and now use the true \(N^\theta\)-rough residual instead. The same genuine two-form bound pays \(O_w(M/(\theta\beta f_0d))\). The prime \(\beta\) has bounded harmonic mass. The weighted harmonic for \(d\) is \(O((\eta/\theta)^{64})\). For \(f_0\), Rankin at \(1/(\eta L)\) gives \(O(e^{-.1/\eta}(\eta/\theta)^{2e})\), because every factor is at most \(N^\eta\). These are positive upper bounds on actual reciprocal label sums before any relative clipping. Dropping \(\eta^3\le1\) gives the stated second term. The two derivations use one native detector and disjoint cases; they do not subtract an averaged adverse sign from a fixed-target term.
