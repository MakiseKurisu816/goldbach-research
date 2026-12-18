# A total rank cut on the same .017 paired core

**GPT and ZL.** In the [actual .017 paired core](fixed-even-flat-paired-level-017-shell.md) at each sufficiently large fixed even \(N\), the absolute contribution from \(\Omega(n)+\Omega(m)\ge39\) is \(<0.00027487M\). All least prime factors on both arms still exceed \(N^{.017}\), and both original flat weights are kept. Thus the previous sufficient paired-core lower can be replaced by a sufficient test on \(\Omega(n)+\Omega(m)\le38\) at \(-.92900M\). No such pointwise lower is established.

Let \(r\) be the physical rank on a central native row. The following are pointwise upper bounds \(B_r\) on \(|R|/w\): for \(r=2,3,4,5,6\) take \(1,20/9,45/16,2880/3125,2\); \(r=1\) and odd \(r\ge7\) vanish. For even \(r\ge8\) take \(2^r(2.5/r^3+24.75/r^5)\). These follow from the original flat-polynomial formulas. For instance in the even case differentiate \(r-s\) uniform factors of largest width in the two terms (\(s=4,6\)), use half the signed total variation against the nonnegative undifferentiated density and its equal-width peak \(4/3\) or \(33/20\) divided by the remaining sum. After canceling powers of widths, the product of the \(s\) smallest divided by their sum is at most \(1/(s r^{s-1})\). For rank four \(\mathbb E|X|\le1/2\) gives the shown bound; for rank six the peak of all six is at most \(33/20\), and the same half-variation derivative bound against the four smallest gives a bound below 2. This is an absolute, not directional, price.

For an integer of rank \(r\), a uniformly chosen \(j\)-subset of its **actual** prime factors has mean log-product at most \(jL/r\). At least \(1-100j/(49r)\) of its \(\binom rj\) subsets have product \(d\le N^{.49}\), for \(j<.49r\). Apply this independently on both arms, keeping the actual positions \(d\mid n,e\mid m\). They are target units, so \(n+m=N\) implies that any such compatible \(d,e\) are coprime, and leave a **single** actual CRT progression of scale \(N/(de)\ge N^{.02}\). The frozen primes all exceed \(N^{.017}\). Upper-sieve both actual endpoints to \(N^{.0033}\) with Selberg support \(N^{.0099}\): the true two-root product is \((1+o(1))e^{-2\gamma}\mathfrak S(N)/(.0033L)^2\), the mean log-divisor in its positive Euler measure is at most \((.0066+o(1))L\), and Markov retains at least \(1/3-o(1)\) inside the support. Rounding \(O(N^{.0198}L^C)\) is negligible on each such line uniformly; radial bounded variation retains the original weight. The resulting conditional upper is \(90000M/(de)\) with strict slack. This conditions on actual divisibility of two distinct reflected arms, not a random allocation of factors.

For \(b=.017\), the angular reciprocal weight of possible \(d\) with \(j\) distinct primes above \(N^b\) and \(d\le N^{.49}\) tends, by ordinary prime Mertens on finite ordered meshes, to
\[
 Z_j=\frac1{j!}\int_{\substack{x_i\ge b\\\sum x_i\le.49}}\prod_i\frac{dx_i}{x_i}
    =\frac{s_{j+1}(1+.49/b)}{(j+1)!}.
\]
The equality follows by differentiating the simplex integral in its total and using \(\sum x_i\) in the numerator. Here \(s_1=1\) above 1, \(s_k=0\) through \(k\) for \(k>1\), and \(s_k'(t)=k\,s_{k-1}(t-1)/(t-1)\) above \(k\). This is only a positive harmonic weight after freezing the literal tags; there is no averaging over \(N\). Each true rank is at most 58. Define
\[
 A_r=\min_{0\le j<.49r}
       \frac{B_r Z_j}{\binom rj(1-100j/(49r))}.
\]
The absolute cost of total rank at least \(K_0\) is bounded by
\(90000M\sum_{r+s\ge K_0}A_r A_s+o(M)\), with both orientations in the sum. Optimizations use fixed choices for each rank pair before the true count; no overlapping rank banks are added.

For exact reproduction use the grid \(D=10^4\), \(Q=10^{45}\). Initialize \(U_1[n]=Q\) for \(n\ge D\), and \(U_k[n]=0\) for \(n\le kD\) when \(k>1\). At \(n>kD\) update
\[
 U_k[n]=U_k[n-1]+\left\lceil\frac{k\,U_{k-1}[n-D]}{n-D-1}\right\rceil
\]
to upper-bound the integral step by the right numerator and left denominator. Read at \(n=298236=\lceil D(1+.49/b)\rceil\). Round each \(A_r\) upward in \(Q\) ticks and the final normalized upper upward at \(10^{24}\). For \(K_0=39\) the output is 274863648547250478904 ticks, and for \(K_0=42\) it is 25088241706718579902. These are alternative rank cuts, not addenda to each other. Subtracting the first price from the previously proved direct paired budget \(0.92928M\) justifies the stated lower test on rank \(\le38\). This is independent of the .070 one-prime bank.
