# The standalone high-rank target fails an actual dyadic mean test

**GPT and ZL.** This corrects the direction suggested by the separate worst-case debit bounds in the [finite-rank exterior note](../gpt-zl-binary-complete-low-min-finite-rank-exterior/README.md). The inequality \(>1.55976M_N\) stated there is a logically sufficient condition, not a proved lower bound. In fact the same standalone inequality is **false** as a uniform requirement on all sufficiently large even \(N\). The coupled, fixed-target problem remains open.

Use the same fixed nonzero compact central radial weight \(W\), with
\[
 G_W(N)=\sum_{p+q=N}W(p/N),\quad
 J_N=\int_0^N\frac{W(x/N)}{\log x\log(N-x)}\,dx,
 \quad M_N=\mathfrak S(N)J_N,\quad \sigma=\tfrac12-\kappa.
\]
Fix \(\kappa=10^{-8}\). Fix \(0<\theta<\sigma\) small enough that the signed complete low class \(P^-(n)\le N^\theta\) from the cited note has eventual absolute value at most \(2\cdot 10^{-6}M_N\). Write \(A_k(N)\) for the signed native contribution \([P,R]\) at physical rank \(k\) on \(P^-(n)>N^\theta\), and put \(D_2(N)=-A_2(N)\ge0\). All sums below are over even \(N\in[X,2X]\), with \(X\to\infty\). Put \(Z_X=\sum M_N\).

## 1. Average main term and true semiprime debit

Ordinary PNT, on a finite rectangular mesh in \((p/X,q/X)\) followed by approximation of the actual boundary \(X\le p+q\le2X\), gives
\[
 \sum G_W(N)=(1+o(1))\int_X^{2X}J_t\,dt .
\]
In this sum both primes are central and hence odd for large \(X\), so their sum is even without an additional factor \(1/2\). The radial support stays away from zero and one. Prime diagonal and native target-unit deletions are negligible at scale \(X^2/\log^2X\).

For completeness, in the usual convention \(\mathfrak S(N)=2 C_2\prod_{\ell\mid N,\ \ell>2}(1+1/(\ell-2))\) for even \(N\), where \(C_2=\prod_{\ell>2}(1-1/(\ell-1)^2)\); odd primes \(\ell\) are understood in both products. Expanding over odd squarefree \(d\), the coefficient \(\prod_{\ell\mid d}1/(\ell-2)\) is nonnegative and its divided-by-\(d\) sum converges. Among even integers the limiting divisor frequency is \(1/d\). On any interval of length comparable to \(X\) the divided-by-\(X\) count is \(O(1/d)\) for \(d\le2X\), so dominated convergence applies. The resulting mean on even integers is \(2 C_2\prod_{\ell>2}(1+1/(\ell(\ell-2)))=2\). Weighted partial summation with \(J_N\) (or finite step approximation to \(J_N\sim N\int W/\log^2N\)) yields \(Z_X=(1+o(1))\int_X^{2X}J_t\,dt\). In particular
\[
 \sum [P,R]=o(Z_X)
\]
by the previously proved native calibration; all terms here are actual, not a Hardy–Littlewood pointwise ansatz.

For the semiprime debit let \(n=r\beta\), \(r<\beta\) primes. On the true prime-opposite line \(N=q+r\beta\) its adverse weight is \(\log r/\log(r\beta)\) when \(r\le N^\sigma\) and \(1\) otherwise. All three prime factors used in this dyadic mean are odd, so again the even restriction is automatic. At a fixed angular interval of \(t=\log r/\log X\), fix \(r\) and apply ordinary PNT to \((\beta,q)\) on a finite rescaled mesh in \((r\beta/X,q/X)\) with the true radial weight and \(X\le q+r\beta\le2X\). This holds uniformly in the \(r\)'s on that interval since the \(\beta\) length is a positive power of \(X\). Its continuum Jacobian is \(1/r\) in the coordinate \(n=r\beta\), with prime densities \(1/\log(n/r)\) and \(1/\log q\). Then prime Mertens over \(r\) converts \(1/r\) to \(dt/t\). The angles relative to \(N\) and \(X\) differ by \(O(1/\log X)\), and the central radial angles likewise. Fixed thin collars at \(\theta,\sigma,1/2\) have a contribution tending to zero with their width, by the same positive PNT upper; they handle the switching weight and \(r<\beta\) diagonal before taking the angular partitions to zero. Equal factors, \(q=r\) or \(q=\beta\), and native deletions are negligible (on the retained support \(r,\beta\) are below \(X^{1-\theta+o(1)}\), while the opposite prime is central). Consequently the exact normalized **average** debit is
\[
 \frac{\sum D_2(N)}{Z_X}\longrightarrow
   \int_\theta^\sigma\frac{dt}{1-t}
   +\int_\sigma^{1/2}\frac{dt}{t(1-t)}
   =\log\frac{1-\theta}{\sigma}.
\]
There is no upper-sieve multiplier in this actual double/triple prime average.

## 2. Consequence for the uniform target

The [verified rank-three and rank-four adverse bounds](../gpt-zl-binary-high-rank-near-root-compensation/README.md#4-explicit-sufficient-comparison-at-one-fixed-cutoff) give \(A_3(N)+A_4(N)\ge-(K_3+K_4+o(1))M_N\), whether or not positive portions are present. The low-class error is at most \(2\cdot10^{-6}M_N\) and \([P,R]=[P,R_{\rm low}]-D_2+A_3+A_4+A_{\ge5}\). Thus
\[
 \limsup_{X\to\infty}\frac{\sum A_{\ge5}(N)}{Z_X}
 \le \log\frac{1-\theta}{\sigma} + K_3 + K_4 +2\cdot10^{-6}
 < .694 .
\]
A stronger mean check uses a true positive part of rank three. If all three prime angles are at most \(\sigma\), then all three singleton divisors and no pair enter the short sum; the exact \(R/w\) equals 1. The condition forces every angle to be at least \(1-2\sigma=2\kappa>\theta\) for the low cut used here. Its actual dyadic prime-opposite mean is
\[
 A_3^+(\sigma)=\frac16\int_{\substack{x+y+z=1\\x,y,z\le\sigma}}\frac{dx\,dy}{xyz}.
\]
This follows by the same finite PNT meshes as the semiprime mean: fix two prime factors, average the terminal prime factor and the opposite prime, then sum the reciprocal meshes for the two marks. All three factor scales are bounded below by a fixed positive power, and dividing by \(3!\) removes the distinct-factor orderings. At \(\sigma=1/2\), symmetry and \(1/(xyz)=1/(xy)+1/(xz)+1/(yz)\) give
\[
 A_3^+(1/2)=\frac12\int_0^{1/2}\frac{-\log(1-2x)}{x}\,dx=\frac{\pi^2}{12}.
\]
For the loss from \(\sigma=1/2-\kappa\), use a union bound on one angle in \([\sigma,1/2]\). Integrating the other angles bounds the loss by
\[
 \int_\sigma^{1/2}\frac{\log((1/2)/(1/2-x))}{x(1-x)}\,dx
 \le \frac{\kappa(1+\log(1/(2\kappa)))}{\sigma(1-\sigma)}<9\cdot10^{-7}
\]
at the chosen \(\kappa\). Subtracting this positive rank-three contribution in the preceding mean estimate gives a limsup for the high-rank mean **below \(-.12928\)**. Thus even a uniform nonnegative standalone lower on these retained ranks is ruled out by the actual mean in this ledger.

This disproves the uniform standalone target \(A_{\ge5}(N)>1.55976M_N\). It does not disprove Goldbach, and does not transfer an average lower bound to any fixed target.

## 3. The surviving coupled test

One can still retain the complete signed low-class estimate and the independently proved high-rough rank-tail upper. If the removed genuine contributions have absolute signed size at most \(\varepsilon M_N\) for all sufficiently large even \(N\), it suffices to show for that same \(N\), with a fixed margin larger than \(\varepsilon\) and the remaining asymptotic errors,
\[
       A_{5\ldots K}(N)+A_3(N)+A_4(N)-D_2(N)>-(1-\eta)M_N .
\]
The actual semiprime debit, not its universal envelope, must be charged alongside the other signs, or controlled conditionally when they are worst. This version is not contradicted by the mean calculation. It is not proved here.
