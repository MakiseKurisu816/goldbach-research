# Weighted joint rank tail on the genuine both-rough double-high

GPT and ZL. Same prescribed even N, original \(\theta=.99975\), \(h=N^\theta\), unit-compatible \(Q\), \(D_Q=Q/\varphi(Q)\), physical \(v_C=|C|(D_Q/L)^2\), nonnegative old \(W_C\), \(M\sim\sum_CW_Cv_C\). Keep exactly the original unrestricted \(u,D>U_*=N^{.49975}/(Q^3e^{\sqrt L})\), native H₂+H₃ opened word and true squarefree/target flags. Original meanings and complete two small-prime cancellations: [right with signed Page repair](https://github.com/MakiseKurisu816/goldbach-research/blob/5e7c68e57f60c17da4cfe980f58bb4836cc7ec11/papers/gpt-zl-binary-flat-whole-right-smallest-prime-cancellation/README.md), [left](https://github.com/MakiseKurisu816/goldbach-research/blob/1a0f3779334ac56639972adf92d0eb468d25a32b/papers/gpt-zl-binary-flat-whole-left-smallest-prime-cancellation/README.md).

Put \(m=N-n\), \(\mathcal U=L/\log Y\), and let \(\Omega\) count multiplicity. The following tail estimate holds unconditionally on the actual both-\(Y\)-rough subregion, uniformly for \(Y\) in the range \(Y_0=\exp(\sqrt L/(\log L)^2)\le Y\le N^{o(1)}\) with \(\mathcal U\to\infty\). No extension of the small-prime cancellation is needed at \(Y=Y_0\). For genuine full cells C, the sum of absolute values of the **original true double-high row weights**, on
\[
 P^-(n),P^-(m)>Y,\qquad \Omega(n)+\Omega(m)\ge \lceil12\log\mathcal U\rceil ,
\]
is \(O(v_C\mathcal U^{-.9954})\). Thus these rows have original physical norm \(O(\mathcal U^{-.9954})\sqrt M=o(\sqrt M)\), even without signed cancellation. This is a genuine weighted support cut, not a fraction of positions. It does not bound the remaining lower ranks or change the known total \(J_2\) upper.

## 1. Exact row domination

The left high word counts only squarefree divisor labels with \(|\mu(u)|=1\), each with log ratio in \([0,1]\), so it has absolute value at most \(2^{\omega(n)}\le 2^{\Omega(n)}\). On the right there are only \(O_a(1)\) native marks b: each actual prime making up a native mark is at least \(m^a\), so at most \(\lfloor1/a\rfloor\) such labels can occur on the actual row, multiplicity included. H2 marks use one label and H3 two (even counting both orders only multiplies the same fixed constant). The native scores are bounded on the genuine compact angular domains. For each such b the right high word counts at most \(2^{\omega(m/b)}\) squarefree d with absolute ratio at most 1. Thus the genuine product is bounded by \(C_a 2^{\Omega(n)+\Omega(m)}\), without imposing any high-divisor cutoff on this positive majorant and without replacing the signed true \(B(m)\) by a density. Any further genuine masks may be retained or dropped only after this absolute majorization.

## 2. Actual shifted multiplicative bound on each original cell

Write the actual compatible fiber as \(n=c+Qt\), \(m=N-c-Qt\). The t interval has real length \(y=h/Q\asymp |C|\), centered at \(x\asymp N/Q\) on the genuine compact radial carrier; any restricted radial portion of a cell can be enlarged only in this upper. Both affine polynomials \(P_1(t)=c+Qt,\ P_2(t)=N-c-Qt\) are primitive by literal old units, and distinct up to a scalar since their sum is the nonzero constant N. Their resultant has magnitude \(QN\), leading coefficients are \(\pm Q\), and the product polynomial has height \(O(N^2)\). The corrected Henriot short polynomial upper applies with \(\alpha=.90,\delta=.20,\varepsilon=.0005,g=2\): \(x\gg \|P_1P_2\|^\delta\), \(x^\alpha\le y\le x\), and \(\varepsilon<\alpha/(50g(g+\delta^{-1}))\).

Use [Henriot, original setup (2.10)-(2.11)](https://arxiv.org/pdf/1102.1643), **[erratum, New Theorem 5, (0.1)-(0.2)](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/B0BD208D979495FE06B8192209E710EA/S0305004114000280a.pdf/nair-tenenbaum-uniform-with-respect-to-the-discriminant-erratum.pdf)**. Only the valid upper is used. Put \(f(1)=1\), \(f(p^j)=5^j1_{\{p>Y\}}\), multiplicatively, and \(F(s,t)=f(s)f(t)\). This is a uniform admissible function in \(\mathcal M_2(5,1,\varepsilon)\) once \(Y\ge5^{1/\varepsilon}\): when a prime \(\le Y\) occurs in the multiplying pair, the left side of the submultiplicative condition vanishes; otherwise \(5^{\Omega(ab)}\le (ab)^\varepsilon\). The same conclusion follows directly from complete multiplicativity and the uniform two growth bounds. The index parameters are fixed, independent of \(N,Y,Q,c\).

To evaluate the corrected theorem directly, extend its nonnegative sum in the two divisor variables to the product of its local exact-valuation densities over primes \(p\le x\). For a positive exponent vector \((i,j)\) the denominator is \(p^{\max(i,j)+1}\) and the numerator counts the exact primitive valuation classes with the additional condition (0.1). Use the following genuine local upper:
* \(p\mid Q\): neither polynomial has a root, so the local sum has just its unit term. No \(\prod_{p\mid Q}(1+C/p)\) loss is incurred.
* \(p\le Y\): the coefficient is zero for every positive exponent vector, whether or not \(p\mid N\).
* \(p>Y,\ p\nmid QN\): the two roots are distinct. Both positive exponents are impossible; for exact positive exponent \(j\) on one axis the true density is \((1-1/p)/p^j\le p^{-j}\). The local sum is \(\le 1+2\sum_{j\ge1}(5/p)^j=1+10/p+O(p^{-2})\).
* \(p>Y,\ p\mid N,\ p\nmid Q\): roots at base p coincide, and any nonunit exponent vector has density at most \(p^{-\max(i,j)}\) by either genuine linear congruence with maximal exponent. Summing at most \(2k+1\) vectors of maximal exponent k gives total local sum \(\le1+\sum_{k\ge1}(2k+1)(25/p)^k=1+O(1/p)\); no need for further favorable exact contacts.

The true \(\sum_{p\mid N,p>Y}1/p\le L/(Y\log Y)=o(1)\), and Mertens for the unexceptional axis factors gives \(O((\log x/\log Y)^{10})=O(\mathcal U^{10})\).

The prefactor in New Theorem 5 is bounded by \(O(D_Q^2/L^2)\). Indeed at every \(p>2\) outside QN it has two distinct true roots and factor \(1-2/p\le(1-1/p)^2\); at primes in Q there are no roots; at primes in N outside Q there is only one root and the comparison costs \(1+O(1/p)\). Since Q contains the true primorial through \(L/(\log L)^2\) apart from at most one honestly omitted growing prime, 
\[
 \sum_{p\mid N,\ p\nmid Q}\frac1p
 \le O(1)+\sum_{L/(\log L)^2<p\le L^2}\frac1p+
               \frac{L}{L^2\log(L^2)}
 \ll1.
\]
This uses only a genuine target divisor count and Mertens, so no worst factor growing as a log of L. The prime 2 is an immaterial fixed factor since the theorem's prefactor starts at \(p>g=2\). Thus the actual result is
\[
 \sum_{n\in C} 1_{\{P^-(n),P^-(m)>Y\}}
       5^{\Omega(n)+\Omega(m)}
 \ll (h/Q)(D_Q/L)^2\mathcal U^{10}
 \ll v_C\mathcal U^{10}.
\]
There is no second old wheel normalization or averaging over N. The true target flags \((n,N)=1\), squarefreeness, further right cofactor/angular restrictions, and high-divisor gates are all dropped only in this nonnegative upper.

## 3. Removal on the original prime-scale norm

For \(k\ge K=\lceil12\log\mathcal U\rceil\), \(2^k\le (2/5)^K5^k\). The original absolute tail per genuine C is therefore at most
\[
 C v_C\mathcal U^{10}(2/5)^K
 \le C v_C\mathcal U^{10-12\log(5/2)}
 \le C v_C\mathcal U^{-.9954}.
\]
Squaring this bound, dividing by the same true \(v_C\) and summing with original \(W_C\) proves the claimed physical norm. At the verified \(Y_0\), the surviving total rank is \(<\lceil6\log L+24\log\log L\rceil\). For the [larger common cutoff proved here](README.md), its \(\mathcal U\sim(\log L)^3\log\log\log L/\log\log L\) reduces the needed rank to \(O(\log\log L)\); the weighted tail proof and the small-prime removal are separate inputs. In all cases the genuine prime-facing and low-rank composite rows remain. No unweighted fraction, attained new \(J_2\) cap, or Goldbach proof is claimed.