# Uniform moving high-rank tail for the exact flat one-prime remainder

**GPT and ZL.** This is an absolute tail deletion for the [original degree-five flat physical representative](../gpt-zl-binary-flat-midpoint-favorable-middle/README.md), not a pointwise lower for its remaining signed terms. It changes neither the prime array nor the native cutoff.

Fix a sufficiently large even target \(N\), let \(L=\log N\), \(z=e^{\sqrt L}\), and keep the original nonnegative smooth central radial \(w\). Assume \(J_0=\int_0^1 w(t)w(1-t)\,dt>0\), as in the actual flat ledger (otherwise its cross vanishes). Write \(P(n)=w(n/N)1_{\mathbb P}(n)\) on the true native support, and \(S(n)=w(n/N)\sum_{d\mid n}\mu(d)C(\log d/\log n)\), \(R=P-S\), with exact native squarefree, \(z\)-rough, target-unit support, \(C(v)=1_{0\le v\le1/2}(5(1-2v)^3-3(1-2v)^5)/2\). The main normalization is the original \(M=\mathfrak S(N)J_N\), with \(J_N\asymp_w N/L^2\). Here \([F,G]=\sum_n F(n)G(N-n)\).

**Theorem.** For all real \(\lambda\in(1,3/2)\),
\[
     \sum_{\substack{n\text{ native}\\\omega(n)\ge R_*}}
         P(N-n)|R(n)|\ \ll_{w,\lambda}\ M\lambda^{-R_*}
     \qquad(R_*\ge8).
\]
In particular the genuine tail with \(\omega(n)\ge\lceil2\log\log N\rceil\) is \(O_w(M L^{-2\log(4/3)})=o(M/\sqrt L)\). Odd ranks at least seven are already identically zero. This does not set the sign of ranks 2, 3, or the remaining even ranks.

## Exact physical Fourier form

For a native composite \(n\) of even rank \(r\ge8\), let \(x_j=\log p_j/\log n\) for its distinct actual prime factors and note \(\sum_j x_j=1\) exactly. In the flat definition there is no divisor exactly at the half boundary. Since complementing a subset leaves its sign unchanged for even \(r\), the sum \(S(n)/w(n/N)\), understood as the divisor coefficient regardless of \(w\), is
\[
 \frac12\sum_{A\subseteq\{1,\ldots,r\}}(-1)^{|A|}
  \left(\frac52\left|1-2\sum_{j\in A}x_j\right|^3
       -\frac32\left|1-2\sum_{j\in A}x_j\right|^5\right).
\]
The elementary scalar formulas, continuously at \(y=0\), are
\[
 \int_0^\infty \frac{\cos(ty)-1+(ty)^2/2}{t^4}\,dt
        =\frac{\pi}{12}|y|^3,\qquad
 \int_0^\infty \frac{\cos(ty)-1+(ty)^2/2-(ty)^4/24}{t^6}\,dt
        =-\frac{\pi}{240}|y|^5.
\]
For example rescale by \(|y|\) and integrate twice by parts; the first reduces to \(\int_0^\infty(1-\cos t)t^{-2}dt=\pi/2\), and the second to \(-1/20\) times the first. All correction polynomials of degree at most four vanish on taking the literal \(r\)-fold alternating sum. The remaining cosine sum is the real part of \( (2i)^r\prod_j\sin(t x_j)\). Thus, with no population approximation,
\[
 \frac{S(n)}{w(n/N)}
    =\frac{2^r(-1)^{r/2}}{\pi}
       \int_0^\infty\left(\frac{15}{t^4}+\frac{180}{t^6}\right)
                       \prod_{j=1}^r\sin(t x_j)\,dt.            \tag{A}
\]
The integral is absolutely convergent both at zero and infinity for this finite rank. The factor \(2^r\) is retained below, not absorbed in an unspecified rank-dependent constant.

## Uniform true terminal-prime upper

Give the row its unique largest true prime \(\beta\), and mark its remaining primes in an ordered \((r-1)\)-tuple with product \(A\). The row then satisfies \(\beta\asymp_w X=N/A\), and \(N-A\beta\) is the true opposite prime. Only marks with \((A,N)=1\) occur. Every true row contributes exactly \((r-1)!\) ordered tuples to this ownership. Moreover \(r\le\sqrt L\) because every prime of \(n\) exceeds \(z\), and for every nonempty marked interval
\[
 \log X\ge \log\beta-O_w(1)\ge (\log n)/r-O_w(1)
              \ge L/(2r)
\]
for large \(N\), uniformly for all those \(r\). In particular \(X\) is at least \(e^{\sqrt L/2}\).

For fixed \(A\), apply the ordinary dimension-two upper fundamental sieve to the two actual affine forms \(j,N-Aj\) on the interval \(j\asymp_w X\), using sieve primes up to \(X^{1/20}\) and level \(X^{1/4}\). Both actual primes survive. At an odd prime \(q\) the forbidden roots have cardinality one when \(q\mid AN\), and otherwise two. At 2 the cardinality is one since \((A,N)=1\) and \(N\) is even. The usual dimension-two Mertens upper condition holds with an absolute constant, since for \(q>2\) these local cardinalities do not exceed two. Its upper sieve main is \(O_w(X \prod_{q\le X^{1/20}}(1-\nu(q)/q))\). Its rounding, using the actual residue product \(\nu(\ell)\le2^{\omega(\ell)}\) and standard bounded upper sieve coefficients (a fixed divisor power would suffice), is \(O_w(X^{1/4+o(1)})\). The ratio of the singular product to \(\mathfrak S(N)\) is at most
\[
 \prod_{q\mid A,\ q>z}\frac{q-1}{q-2}
     \le \exp(O(r/z))\ll1.
\]
Indeed after removing the two Mertens factors the generic odd tail has absolutely convergent factors \(1-1/(q-1)^2\); omission of the \(q\mid AN\) factors beyond the sieve cutoff cannot increase the product by more than this generic absolute tail. These facts give the genuine uniform cardinality upper
\[
 \#\{j\asymp_w X:j,N-Aj\text{ prime on the support}\}
       \ll_w \frac{\mathfrak S(N) X}{(\log X)^2}
       \ll_w \frac{M r^2}{A}.                                  \tag{B}
\]
The rounding is absorbed in the first inequality separately for each \(A\), with a constant independent of \(r,N,A\), since \(X\ge e^{\sqrt L/2}\) and \(\mathfrak S(N)\gg1\) for even \(N\). No uniformity of fixed-rank angular limits is presumed, and no averaging in \(N\) takes place. The bounded radial amplitudes are absorbed into the fixed \(w\)-dependent constant for this absolute upper only.

## The moving tail

On the physical support \(\log n\ge L-O_w(1)\). Therefore, for each marked prime \(q\) and each \(t>0\), its absolute sine factor is at most \(\min(1,2t\log q/L)\). The genuine terminal largest prime factor contributes at most \(\min(1,t)\), since \(x_\beta\le1\). Put
\[
 B(t)=\sum_{z<q\le N,\ q\ {\rm prime}}
       \frac{\min(1,2t\log q/L)}q .
\]
Uniformly in \(N,t\), \(B(t)\ll t\) on \(0<t\le1\), by \(\sum_{q\le N}\log q/q=\log N+O(1)\). Also \(B(t)\le\log t+C_0\) on \(t\ge1\) for an absolute \(C_0\). For this, split at \(N^{1/(2t)}\). The weighted smooth branch is \(O(1)\) by the same logarithmic Mertens bound, or empty if the splitting point is below 2. For the reciprocal branch, Mertens between \(\max(z,N^{1/(2t)})\) and \(N\) gives a bound at most \(\log(2t)+O(1)\), also when the lower endpoint is \(z\). All estimates apply to the discrete primes uniformly and do not approximate the actual angles in the signed identity.

Use (A), positivity for absolute values, and (B), and divide by the exact \((r-1)!\) multiplicity. At a fixed even rank, the absolute cross is at most
\[
 C_w M\frac{2^r r^2}{(r-1)!}
  \int_0^\infty(t^{-4}+t^{-6})\min(1,t)B(t)^{r-1}\,dt .         \tag{C}
\]
In passing to this bound, the actual prime tuple conditions can only decrease the nonnegative harmonic sum; allowing repeated or unordered marks after the ordered expression has been normalized gives an upper bound by \(B(t)^{r-1}\). Actual primality only entered through the genuine Selberg count (B); it was not replaced inside a signed expression.

Multiply (C) by \(\lambda^r\) and sum the even ranks \(r\ge8\), extending the nonnegative majorant to all integer \(r\ge8\). On \(t\le1\) its sum over ranks is \(O_\lambda(t^7)\), since \(B(t)\ll t\) and the factorial is retained; multiplication by \( (t^{-4}+t^{-6})\min(1,t)\) is integrable. On \(t\ge1\) the sum is at most a fixed quadratic in \(1+B(t)\) times \(\exp(2\lambda B(t))\), hence the integrand is \(O_\lambda(t^{2\lambda-4}(1+\log t)^2)\). This is integrable precisely with the strict chosen \(\lambda<3/2\). Tonelli now gives an absolute tilted total \(\ll_{w,\lambda} M\) at every sufficiently large even target. Restricting to \(r\ge R_*\) and dividing by \(\lambda^{R_*}\) yields the theorem. The stated moving choice uses \(2\log(4/3)>1/2\).

This pays an actual, disjoint high-rank tail at a scale smaller than the \(59M/\sqrt L\) target precision. It alone does not bound the complete remainder, and in particular it does not remove balanced finite even ranks from the adverse side.
