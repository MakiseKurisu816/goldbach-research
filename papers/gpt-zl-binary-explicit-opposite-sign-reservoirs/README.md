# Explicit opposite signs in the physical Goldbach remainder

**GPT and ZL.** This is a refinement, not an additive second copy, of the [parity-independent physical positive reservoir](../gpt-zl-binary-parity-independent-positive-reservoir/README.md). It dispenses with the extra marked small prime on each arm. A same-target lower sieve produces actual rough free cofactors, and an asymmetric sieve separately prices and removes both genuine prime-free-cofactor exceptions. What remains is an actual fixed-target positive block, with no assumptions on the two free cofactor parities. It is not a sign bound on the full Goldbach representative.

Let N be even and sufficiently large, \(L=\log N,\ H=\mathfrak S(N)N/L^2\). Take the genuine u-only representative with \(u=N^{1/2-o(1)}\), using the original moving ultra-rough cutoff \(z=\exp(\sqrt L)\). The central nonnegative smooth w has a positive lower bound on a fixed interval about \(1/2\). Take a nonzero smooth \(\Psi(n/N)\), between zero and one and supported in a smaller such interval for both written and reflected weights. All constants below may depend on these weights.

Fix \(\lambda=.0038\) and \(\gamma=.0007\). Choose a small fixed \(b>0\) with \(b<\gamma/20\) and small enough that the dimension-two DHR lower sieve function at \(s=2\lambda/b\) is at least \(3/4\); such a choice exists since this function tends to one. Set \(z_b=N^b,\ z_\gamma=N^\gamma,\ Z=N^\lambda,\ D=Z^2\). Choose one genuine marked prime \(\beta\) on each arm in
\[
       N^{1/2-b/2}\le\beta\le N^{1/2-b/4},\qquad \beta\nmid N,
\]
and independently choose \(\beta'\) in the same band. Write \(n=\beta A,\ N-n=\beta' B\). Both free positive integers are at scales between constant multiples of \(N^{1/2+b/4}\) and \(N^{1/2+b/2}\).

## 1. A uniform fixed-target local-density estimate

Let \(X_N=N(\int\Psi)\sum_{\beta\ne\beta'}1/(\beta\beta')\), with both marks in the true band and target units. The sum of the mark reciprocals tends to the positive constant \(\log((1/2-b/4)/(1/2-b/2))\); the diagonal, and omission of primes dividing N, cost o(1). Thus \(X_N\asymp_b N\). Equal marks cannot satisfy \(\beta A+\beta' B=N\).

We use either of two families of local sifting events. The symmetric family, for primes p at most \(z_b\), forbids \(p\mid AB\). The asymmetric family has this same event for \(p\le z_b\), and for \(z_b<p\le z_\gamma\) forbids only \(p\mid A\); a reflected family forbids \(p\mid B\) at the higher primes instead. The forbidden density \(\rho(p)\) is \(2/p\) when p is in the symmetric range and p does not divide N, \(1/p\) in that range when p divides N, and \(1/p\) in the upper range. Indeed none of these primes can be a mark, and on the actual lattice \(A=A_0+\beta' h,\ B=B_0-\beta h\) two roots coalesce precisely at p dividing N. In the single-form range the event always has one root. All densities are independent of the actual marks, without any independence assumption about the free integers.

For either family let the remainder \(r_\ell\), on squarefree \(\ell\le D\) supported on its sifting primes, be the actual weighted sum with every forbidden event at p dividing \(\ell\) imposed minus \(X_N\prod_{p\mid\ell}\rho(p)\). Then for any fixed C,
\[
                  \sum_{\ell\le D}\tau(\ell)^C |r_\ell|\ll N^{.998}.
\]
Here is the true opening. At each two-form prime use the exact identity \(1_{p\mid AB}=1_{p\mid A}+1_{p\mid B}-1_{p\mid A}1_{p\mid B}\); at a one-form prime place just the single required condition. Each signed term imposes \(r\mid A,s\mid B\) and yields actual coefficients \(\beta r,\beta' s\). The signed placements over all \(\ell\le D\), including any fixed divisor power, have total modulus weight \(D^{1+o(1)}\). For fixed r,s the marked primes are separate bounded arrays, and the actual gcd \(g=(\beta r,\beta's)\mid N\) necessarily divides \((r,s)\) because the marks are prime to N. Split g, with coprime effective coefficients and target \(N/g\). Poisson in one free variable gives the reciprocal phase and physical prefactor. At dyadic effective coefficient exponents x,y (base \(N/g\)), each is at most \(.5+2\lambda+o(1)\). Truncate the frequency length to the actual product length divided by \(N/g\), enlarged by \(N^\epsilon\); separate the smooth radial factor by Fourier inversion in the logarithm of the scaled product. [Bettin–Chandee, Theorem 1 (1.2)](https://arxiv.org/pdf/1502.00769#page=2) then gives the two error exponents \(.15+.7(x+y)+.25\max(x,y)\) and \(.875(x+y)+.125\max(x,y)\), after the Poisson normalization and up to an arbitrarily small power loss. Including \(D^{1+o(1)}\), the first is at most \(.975+5.3\lambda=.99514\), and the second also fits strictly below .998. Sum over logarithmic dyads and \(N^{o(1)}\) values of g, choosing \(\epsilon\) small. The zero modes reassemble exactly as the CRT product at fixed distinct \(\beta,\beta'\) seen above, hence are \(X_N\prod_{p\mid\ell}\rho(p)\). This proves the claimed genuine signed remainder for both density laws.

## 2. The lower rough-bank count dwarfs both genuine prime exceptions

Let \(V_b=\prod_{p\le z_b}(1-\rho(p))\) from the symmetric law. By Mertens and the usual binary local factors, \(V_b\asymp_b \mathfrak S(N)/L^2\); the omitted target prime factors beyond \(z_b\) affect the ratio by \(1+o(1)\). The [dimension-two DHR lower sieve](https://www.cambridge.org/core/books/abs/higherdimensional-sieve-method/sieve-method-for-1/5A00D3EA4C00B3B10D3CB8521D68D10C) at level D applies to the positive weighted sequence of actual products \(AB\). Its dimension condition is uniform because the two-root density is at most \(2/p\) off 2 and the primes dividing N decrease this density. Its fixed divisor-power remainder is covered by Section 1. Hence the actual two-rough-factor family has total weighted marked mass at least \((3/4-o(1))X_N V_b\).

A prime A is itself greater than \(z_\gamma\), so an actual rough-bank tuple with A prime is a survivor of the asymmetric sifting law. To upper-bound these survivors use one Selberg square for that exact law at coefficient radius Z. In its normalization the zero-mode quadratic form has minimum \(1/G(Z)\), where \(G(Z)=\sum_{v\le Z}\mu(v)^2\prod_{p\mid v}\rho(p)/(1-\rho(p))\) on the allowed primes. The minimizing coefficients have fixed divisor-power bounds, and the squared expansion is supported on \(\ell\le Z^2=D\), so Section 1 bounds its total actual remainder. The full positive Euler product for G is \(V_{\rm asym}^{-1}\). Under its normalized coefficients the mean of \(\log v\) is
\[
 \sum_{p\le z_\gamma}\rho(p)\log p\le(\gamma+b)L+O(1).
\]
Markov's inequality therefore gives
\[
 G(Z)\ge \bigl(1-(\gamma+b)/\lambda-o(1)\bigr)V_{\rm asym}^{-1}.
\]
From the interval Mertens product,
\[
 V_{\rm asym}/V_b
   =\prod_{z_b<p\le z_\gamma}(1-1/p)=b/\gamma+o(1).
\]
Consequently the weighted mass on a genuine A-prime exception is at most
\[
 \left(\frac{b/\gamma}{1-(\gamma+b)/\lambda}+o(1)\right)X_N V_b .
\]
The same upper bound holds for the B-prime exception. With the displayed constants and \(b<\gamma/20\), the sum of the two upper ratios is below .13, leaving at least \((1/2+o(1))X_N V_b\) of actual weighted tuples with both cofactors composite and rough. The use of the asymmetric law is an upper bound only; no asymptotic for either genuine prime exception has been asserted.

After sifting, mark units are already imposed. Any remaining violations of squarefreeness or target units force \(p^2\mid n\) or \(p^2\mid N-n\), or a prime \(p\mid N\) dividing one of the rows, with \(p>z_b\). The exceptional integers number \(O(N/z_b+\sqrt N+N\omega(N)/z_b)=o(H)\). A row has at most two possible marks because each exceeds \(N^{1/2-b/2}\); even before squarefree subtraction this costs at most four in tuple multiplicity. After subtraction divide by this finite bound to pass to genuine distinct physical rows. Each is admissible for the original moving roughness as well.

## 3. The actual short-complement sign

On a surviving squarefree composite A, every proper divisor of A is below \(n/u\), A itself is above \(n/u\), and the only divisor containing \(\beta\) below \(n/u\) is \(\beta\) itself. Indeed A has least prime factor greater than \(N^b\), while \(n/(\beta u)\le N^{b/2+o(1)}\), \(\beta/u<1\) with a fixed power margin, and \(A\gg N^{1/2+b/4}\). The same inequalities hold on the reflected arm. Since the full divisor log sum on composite A is zero, the exact physical normalized factor is
\[
 \frac{\mu(n)V_u(n)}{\log n}
     =\frac{\log A+\mu(A)\log\beta}{\log n}
     \ge 1-2\frac{\log\beta}{\log n}\ge b/3
\]
for all sufficiently large N. This is valid for either sign of \(\mu(A)\) and is a statement at the actual u-cutoff. Both central w factors are bounded below on the counted support. The resulting actual positive contribution is at least \(c_b H\), uniformly at every specified sufficiently large even N. This alternative gives no operation on \(W*W\), no positive sign for any overlapping bank to be added to it, and no control on the remaining true signed correlation.

## An explicit parity-independent negative chamber at the same fixed target


There is likewise an actual negative subcollection of magnitude at least a fixed positive multiple of \(H\), even with neither least marked prime of subpower size. This demonstrates a genuine opposite sign, not a net sign estimate. Combine the [original two-mark positive configuration](../gpt-zl-binary-parity-independent-positive-reservoir/README.md) on one arm with the following different arrangement on the other. Both conclusions are in the \(u\)-only representative.

On the negative arm write \(n=\beta A_0 c\), \(A_0=\alpha_1\alpha_2\alpha_3\), with genuine primes \(\beta,\alpha_1,\alpha_2,\alpha_3\) prime to \(N\) in the respective exponent intervals
\[
 [.499900,.499905],\qquad
 [.000059,.000060],\ [ .000061,.000062],\ [ .000063,.000064].
\]
The intervals refer to \(\log p/\log N\). Require \(P^-(c)>z_0=N^{.00020}\), squarefreeness and target units. The prime \(\beta\) and the cofactor \(c\) are both less than \(\sqrt n\); the row has no giant. The following exact divisor analysis holds for the actual moving \(u\), and indeed for \(N^{1/2-10^{-6}}\le u\le N^{1/2+10^{-6}}\). It therefore holds for the exact midpoint and also for any choice \(Y\le N^{10^{-7}}\) in \(u=\sqrt N/Y^5\).

For divisors whose marked part has **no** \(\beta\), the empty subset and the three singletons of the small marks allow all divisors of \(c\). The three pairs and the triple of small marks allow all divisors of \(c\) **except** \(c\) itself. For divisors containing \(\beta\), the marked subsets consisting of \(\beta\) and zero or one small mark allow only the divisor 1 of \(c\); those with at least two small marks allow none. Indeed \((\log u-\log\beta)/L\in[.000094,.000101]\). The product of the small marks omitted by a no-\(\beta\) subset has exponent at least \(.000120\) if at least two are omitted, and at most \(.000064\) if at most one is omitted. In the latter case the cutoff lies strictly between \(c/P^-(c)\) and \(c\), because the loss is at most \(.000101<.00020\). For the subsets containing \(\beta\), the cutoff exponent is \((\log n-\log u-\log\beta)/L\) minus the exponent of their small marks. The same margins give 1 alone or no divisor, respectively. All \(O(1/L)\) shifts from the central supports are absorbed by the strict margins.

The sum of all no-\(\beta\) marked Möbius factors is \(\sum_{s\mid A_0}\mu(s)=0\), so their common full Möbius logarithmic sum on \(c\) cancels even when \(c\) is prime. Subtracting the missing \(c\) term from the small-mark pairs and triple leaves
\[
  V_u(n)=-\mu(c)(2\log c+\log A_0)+2\log\beta+\log A_0.
\]
Since \(\mu(n)=\mu(c)\), put \(\Delta_\beta=1/2-\log\beta/\log n\) and \(a_0=\log A_0/\log n\). The actual normalized weight on the negative arm is
\[
 \frac{\mu(n)V_u(n)}{\log n}
   =\begin{cases}
      -2,&\mu(c)=-1,\\
      -2(2\Delta_\beta-a_0),&\mu(c)=+1.
     \end{cases}
\]
Here \(\Delta_\beta\ge .000095+O(1/L)\) and \(a_0\le .000186+O(1/L)\), so the weight is at most \(-.000007\) for all sufficiently large \(N\). No cofactor rank is specified. The original two-mark positive arm remains uniformly positive throughout the same range of \(u\).

To count the genuinely mixed chamber, use its independent distinct marked products \(d,e\) and the same radial weight on \(dc+ec'=N\). Choose **one** dimension-two lower \(\beta\)-sieve at \(z_0=N^{.00020},D_s=N^{.0024},s=12\), with the bounded combinatorial coefficients \(\lambda_l^-\) from [Friedlander–Iwaniec, *Opera de Cribro*, Theorem 11.13 and §§6.4–6.5](https://bookstore.ams.org/coll-57). Choose these weights for the universal law \(\rho_N\) in the two-mark companion, not separately for each marked pair. For fixed coprime marked \(d,e\) the actual zero-mode law agrees with \(\rho_N\) except at primes \(p\le z_0\) dividing \(de\); there it is \(1/p\) instead of \(2/p\). All marks are prime to \(N\), so there is no further exceptional case. At most three marked primes lie below \(z_0\) in this mixed chamber (at most six if the same comparison is used on two negative arms), and every such prime exceeds \(N^{.000058}\).

For the needed signed comparison, represent each local law by independent Bernoulli variables \(Y_p\) and take the polynomial \(F(Y)=\sum_{l\le D_s}\lambda_l^-\prod_{p\mid l}Y_p\), where \(l\) ranges over the squarefree sieve divisors. Change the exceptional probabilities one at a time. At a changed prime \(p\), the absolute difference of expectations is at most
\[
 \frac1p\sum_{l:p\mid l}|\lambda_l^-|
              \prod_{\substack{r\mid l\\r\ne p}}\rho_r
 \le \frac1p\prod_{\substack{r\le z_0\\r\ne p}}(1+\rho_N(r))
 \ll L^2/p .
\]
This uses \(|\lambda_l^-|\le1\) and all intermediate probabilities \(\rho_r\le\rho_N(r)\), so applies to the actual signed sum. The total perturbation \(O(N^{-.000058}L^2)\) is \(o(V(z_0))\), since \(V(z_0)\gg L^{-2}\) uniformly. Therefore the same universal lower sieve has a positive fixed-fraction zero-mode mean for every coprime marked pair in the chamber.

The nonzero modes are paid exactly as in the two-mark companion. The negative-side marked product is at most \(N^{.500091}\), below the positive side's \(N^{.50195}\); assigning the sieve primes to the free integers still gives effective exponents at most \(.50435+o(1)\). The few small marked primes do not enlarge the possible gcd: each marked prime is prime to \(N\), so any common divisor that can survive the physical equation divides the gcd of the two finite sieve placement factors and hence is at most \(D_s\). The same Bettin–Chandee bound gives a power saving after all exact signed sieve terms. In the coprime marked harmonic main the contributions of shared marked primes are \(o(1)\) by the sum of their reciprocal squares; each of the prime harmonic intervals has a positive fixed limit after dropping prime divisors of \(N\).

After this sifting remove the non-squarefree or target-nonunit rows. On both arms every prime factor is at least \(N^{.000058}\) for large \(N\) (the small marks may be below \(z_0\)). The same elementary counts for square divisibility and target units are \(o(H)\) on integers. Marking multiplicity is bounded by a constant before conversion to a physical row count: there are at most two candidates for the large prime and at most \(1/.000058+O(1)\) candidates for each small mark. Thus subtraction remains negligible. All desired rows satisfy the actual native gate with the original \(z=\exp(\sqrt L)\) (also with any specified subpower native \(z\) eventually below the smallest mark). At least \(cH\) weighted actual row pairs remain. Each has one strictly negative and one strictly positive exact \(u\)-only factor, both bounded away from zero, and hence this genuine subcollection contributes at most \(-c'H\) for a fixed \(c'>0\). It is disjoint from the positive–positive reservoir by its opposite sign. Neither reservoir bounds the signed complement.