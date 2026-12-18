# A complete two-tag \(>0.050M\) genuine favorable bank for the flat midpoint

**GPT and ZL.** Use only the [exact degree-five detector](../gpt-zl-binary-flat-midpoint-favorable-middle/README.md) \(C(t)=1_{0\le t\le1/2}(5(1-2t)^3-3(1-2t)^5)/2\) with its true \(z=e^{\sqrt L}\)-rough, squarefree, target-unit native rows, \(L=\log N\), the original two smooth central weights and actual ordered prime cross \([P,R]\). Keep the original normalization \(M=\mathfrak S(N)J_N\); no term from the older sharp or degree-seven detector is used. This is a positive contribution of an explicitly disjoint population at each sufficiently large **fixed even** \(N\). It does not bound the unselected signed complement.

## Real populations and a genuine one-prime lower

For \(i=0,\ldots,13\) put \(A_i=i/100\), \(B_i=(i+1)/100\), \(e_i=(1-A_i)/5+1/2000\), \(d_i=1/2-B_i-1/2000\), and \(S_i=1-B_i\). (Here \(d_i\) denotes a level exponent, not a divisor.) Select actual squarefree rows \(n=r s E\), \(p+n=N\) with \(p,r,s\) actual primes, \(N^{.001}\le r<s\), and
\[
 A_i\le \log(rs)/L<B_i,\qquad P^-(E)>N^{e_i},\qquad(r s,N)=1.
\]
Only the original central support matters. Write \(f=rs\) and \(x_0=\log r/L,\ y_0=\log s/L\). For these rows both tags are \(<N^{.14}\) while every prime of \(E\) exceeds \(N^{\min_i e_i}>N^{.17}\); the tags, their order, and the bin are unique, and every row has exactly two primes \(<N^{.15}\). Also \(E>1\) centrally, and \(\Omega(E)\le4\), since \(E\le N^{1-A_i}\) and \(5e_i>1-A_i\).

Apply the lower linear sieve on \(E\) at threshold \(N^{e_i}\), level \(N^{d_i}\), for the genuine source \(p+fE=N\), \(p\) prime. Every used modulus is \(f\ell<N^{B_i+d_i}=N^{.4995}\). If \(\ell\) contains a prime dividing \(N\), there is no central prime row in that residue except the discarded opposite nonunit. At sieve primes \(q\nmid fN\) the relative root density is \(1/(q-1)\), and at \(q\mid f\) it is \(1/q\); there are only two such primes, both \(\ge N^{.001}\), so the correction to the local product is \(1+o(1)\) uniformly. Similarly \(\varphi(f)/f=1+o(1)\). For all bins \(2<d_i/e_i<3\). Weighted BV for true primes gives the legitimate combined lower (no per-\(f\) inequality claimed):
\[
 \sum_{\substack{p+fE=N \text{ in bin }i\\p\ {\rm prime},\ P^-(E)>N^{e_i}}}
 W(p/N)\,x_0 y_0
 \ \ge\ (h_i+o(1))M\sum_{f\,{\rm in\ bin}\,i}\frac{x_0 y_0}{f},
 \qquad h_i=\frac{2}{d_i}\log\left(\frac{d_i}{e_i}-1\right).
 \tag{1}
\]
Here \(W(t)=w(t)w(1-t)\); replacing \(J_N\) by \(L^{-1}\int W(t/N)/\log t\,dt\) in the sieve normalization incurs only \(1+O(1/L)\), centrally. The \(h_i\) factor is the linear lower \(f_{\rm lin}(s)=2 e^\gamma\log(s-1)/s\) multiplied by \(e^{-\gamma}/e_i\) from the genuine small-prime local product. Radial BV is uniform, and the number of factorizations of the actual modulus \(f\ell\) is divisor-bounded. This verifies the needed true weighted remainder bound past the positive \(x_0y_0\) coefficients (both are bounded).

For squarefreeness, shared primes of \(E\) and \(f\) are already impossible by the exact sieve threshold. Remove genuine large \(q^2\mid E\) at absolute row cost, per \(f\), \(O(N^{1-e_i}/f+\sqrt{N/f})\), by counting the actual multiples in the central interval and then summing \(q>N^{e_i}\). Over these \(f\le N^{.14}\), the first reciprocal sum is \(O(L)\) and the second is \(O(N^{.57})\), so this is \(o(M)\). Discard the finitely supported opposite primes dividing \(N\); each fixed row has at most this one pair of small tags, and these cost \(O(L)\). The remaining rows are literal native and have physical ranks exactly \(3,4,5,6\), with no omitted rank in this selected population.

## Pointwise use of the same flat coefficients

Use true angles \(x=\log r/\log n,\ y=\log s/\log n\) for the two tags; they are at least \(x_0,y_0\). The sum \(T=\log E/\log n\) of all free angles is at least \(S_i-o(1)\), uniformly, and each such angle is at least \(e_i\) (since \(n<N\)). With \(k_i\) defined below, the true coefficient for every selected row satisfies
\[
 R(n)/w(n/N)\ \ge\ (k_i-o(1))x_0 y_0,\qquad
 k_i=\min\left\{\begin{array}{l}
 60S_i(2S_i^2-1),\\
 16e_i(S_i-e_i)(30S_i-15/S_i),\\
 2880e_i^2(S_i-2e_i),\\
 5760e_i^3(S_i-3e_i).
 \end{array}\right.
 \tag{2}
\]
Interpret the quotient as the underlying coefficient if the radial weight is zero. Rank three has only one free angle \(T\), and its exact expression is \(60x y T(2(x^2+y^2+T^2)-1)\); discarding the two squares gives the first entry. For rank four let the two free widths have sum \(T\). The convolution density at zero of all four uniforms is at most \(1/T\), since the larger of the free widths is at least \(T/2\) and convolution cannot increase \(L^\infty\). Their expected absolute sum is at least \(T/3\): for two widths \(v\ge u\) it is \(v/2+u^2/(6v)\), minimized for \(u=v\) at fixed sum, and adding independent centered variables preserves this lower by Jensen. The rank-four finite-difference formula gives \(R/w=16\,x y\,u v\, (90\,\mathbb E|X|-15 f_X(0))\), hence at least \(16xy\,e_i(T-e_i)(30T-15/T)\). The rank-five and rank-six exact/one-sided flat coefficients are respectively at least \(2880\) and \(5760\) times the product of all actual angles. With \(j=3,4\) free widths, their product is at least \(e_i^{j-1}(T-(j-1)e_i)\), by moving all but one to the floor (or pairwise minimizing at fixed sum). Each listed expression is increasing on the actual \(T\ge S_i-o(1)\) ranges, and the four limiting entries are strictly positive. This proves (2).

## Directed finite certificate and disjointness

An ordinary fixed finite positive angular mesh, prime Mertens in each rectangle, and then mesh refinement at the straight triangle boundaries give
\[
 \sum_{\substack{r<s,\ r,s\ {\rm primes},\ (rs,N)=1\\x_0,y_0\ge .001,\ A_i\le x_0+y_0<B_i}}
         \frac{x_0y_0}{rs}
 \ \longrightarrow\ 
 {\cal A}_i=\frac{(B_i-.002)_+^2-(A_i-.002)_+^2}{4}.
\]
This is the actual reciprocal prime harmonic sum, not a mean of \(p+rsE=N\) over targets. The \(x_0 y_0\) exactly cancels the two reciprocal-angle factors in the harmonic integral. Uniformly discard the at most \(O(L)\) target-prime divisors at these power scales. Combining (1)–(2) yields \(\liminf [P,R1_{\mathrm{bank}}]/M\ge\sum_i {\cal A}_i k_i h_i\).

All numbers can be directed by rational arithmetic. For \(u=d_i/e_i-1>1\), \(\log u\ge 2(u-1)/(u+1)\), by integration or positive powers of \((u-1)/(u+1)\); hence \(h_i\ge 4(d_i-2e_i)/d_i^2\). The floors of \(10^9 {\cal A}_i k_i 4(d_i-2e_i)/d_i^2\), in order \(i=0,\ldots,13\), are
\[
 (426358,1616033,2654684,3516481,4201842,4710737,5042635,
 5196442,5170427,4962136,4568293,3984682,3206002,2225701).
\]
The receipt uses only the above fractions, taking each minimum by cross multiplication and the final integer floor. Their sum is \(51{,}482{,}453\), proving a strict \(>.050M\) for every sufficiently large fixed even target. The \(o(1)\)'s are uniform in the finitely many bins and the native unit deletions.

This bank is disjoint from the existing three-tiny-tag favorable population, which has at least three prime factors below \(N^{.15}\) (take its declared sufficiently small \(\delta\)). If one also retains the separately priced low and ultra-giant endpoints, choose their least-factor cutoff \(a<.001\) and \(g=a^\nu<.002\) as a separate hierarchy. All selected factors exceed \(N^a\), and the largest selected factor belongs to \(E\) so is at most \(n/(rs)\le nN^{-.002}<nN^{-g}\). There is no overlap with either endpoint. None of this gives a lower bound on the complement, which still contains the adverse actual semiprime and balanced triprime sectors; one may add this bank only to previously priced, genuinely disjoint subpopulations in the same flat detector.
