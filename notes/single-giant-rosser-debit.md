# Charging actual first failures to the switched Rosser polynomial

This note combines the upper polynomial of [R748](single-giant-rosser-0748.md) with the small-prime transfer [LS (1)](least-slot-wide-transfer.md). The spectral range and **all** sieve exponents of R748 remain unchanged. The number \(8/3\) is a comparison value only. In particular we do not assert a level of distribution of \(3/4\).

## 1. Bound and normalization

Use the fixed even N, either strict half \(\mathcal I\) of \([N/L^8,N-N/L^8]\), \(L=\log N,\ E=e^\gamma,\ H=\mathfrak S(N)N/(2L^2)\) and all conventions of R748. Thus
\[
 \delta=\eta^{.999},\quad \rho=\eta^{.9988},\quad
 Z=N^\rho,\quad D=\sqrt N/(L^A N^\delta),\quad A\ge10^6,\quad
 R=\log^2(1/\eta),\quad K_0=2\lceil R\rceil .
\]
Take N to infinity at fixed sufficiently small \(\eta\), then \(\eta\downarrow0\). In particular \(\delta+\rho R,\ (2K_0+6)\rho<10^{-9}\). Take **actual** primes \(b\nmid N\) on a positive-length fixed bin \(t_b=\log_Z(D/b)\in I\subset[0,R)\). With Dickman function \(\varrho\) put
\[
  M_I=\frac1{E\rho}\sum_{t_b\in I}\frac1{\varphi(b)},\quad
  X_P(b)=H^{-1}\sum_{\substack{r\in\mathcal I\ {\rm prime}\\ b\mid N-r}}
                       \mu^2(N-r)1_{P^-(N-r)>Z},\quad
  A_P=\sum_{0\le t_b<R}\varrho(t_b)X_P(b).
\]
We prove
\[
 \boxed{\displaystyle
     \limsup_{N\to\infty}\frac{\sum_{t_b\in I}X_P(b)}{M_I}
                       <2.663<8/3,\qquad
     \limsup_{\eta\downarrow0}\limsup_{N\to\infty} A_P<4.945.}        \tag{1}
\]
The first estimate holds at sufficiently small fixed \(\eta\), with the eventual N allowed to depend on the bin. As in R748 this concerns a scalar prime column in the single-large-prime branch, not a triple column, an absolute label sum or a Goldbach sign.

## 2. Charging an actual prefix, not a fictitious density

Write \(\ell=.748,\ w=.012,\ \nu=\log_N\). For the usual Rosser upper polynomial \(S^+(r)\) on \(Z<p<N^{.30}\), \(p\nmid N\), use precisely R748 (2). Its exact excess over the no-hit indicator is the number of strictly decreasing strings of **distinct permitted primes dividing r**
\[
           p_1>\cdots>p_{2k}>p
\]
for which all earlier odd cubic tests passed, the next one fails, and no smaller permitted prime divides r. This includes the possibility \(k=0\). Indeed for each omitted squarefree divisor sort its primes and stop at the first failing odd test; the sign so far is \(-1\), and summing all remaining choices gives the no-smaller-hit indicator. Every omitted divisor has a unique such prefix. Different prefixes may contribute to one r, but each already contributes one unit in the exact excess. This is a statement on each integer, not on an independent-prime model.

Retain only \(4\le k\le9\), so the first failure is at position \(9,11,13,15,17\) or 19. Define the ratios by
\[
   \lambda_0=\ell,\quad
   a_i=\nu p_{2i-1}/\lambda_{i-1},\quad b_i=\nu p_{2i}/\lambda_{i-1},
   \quad d_i=1-a_i-b_i,\quad
   \lambda_i=d_i\lambda_{i-1},\quad u_i=b_i/d_i .
\]
Here \(b_i\) is a real ratio, not the prime progression modulus b. Put \(u_0=1/3\). Impose
\[
      0<b_i<a_i<\min(u_{i-1},1/3),\qquad
      x=\nu p\in(\lambda_k/3,\min(\lambda_k u_k,w)).                 \tag{2}
\]
The first inequalities are exactly decreasing order and the earlier odd cubic successes, while the last interval gives strict failure and preserves the order at the final step. In particular \(1/3<d_i<1,\ 0<u_i<1\). All these prime exponents exceed \(\ell/3^{10}>10^{-5}\) by the minimum condition on x; the largest is below \(\ell/3<.30\). Thus all are in the permitted size window.

For \(r\in\mathcal I,\ (r,N)=1\) let \(G(r)\) count such prefixes with
\[
         r=p_1\cdots p_{2k}p\,h_0,\qquad P^-h_0>p.                   \tag{3}
\]
Use zero elsewhere, with \(P^-1=+\infty\). No sieve indicator is imposed on \(h_0\) other than its actual least-prime condition in (3) and the unit restriction. In particular it may contain a further copy of some earlier prime. Every retained p is the **unique least prime** of r and occurs once. At fixed r and prefix the cofactor \(h_0\) is determined. Different lists, including different lengths, are charged only as justified above; there is no additional multiplication by the number of divisor decompositions of \(h_0\).

Write \(\mathcal U_I\) for the right side of R748 (6), its smoothed upper polynomial count. On these composite r the small r polynomial equals 1, and on actual \(v=(N-r)/b\) with \(P^-v>Z\) the small v polynomial equals 1. The smoothing is at least one on the original half. On primes the original upper bound still applies, and off both supports the polynomial is nonnegative. Consequently
\[
    H\sum_{t_b\in I}X_P(b)
     \le\mathcal U_I-\mathcal D_I,\qquad
     \mathcal D_I=\sum_{t_b\in I}
            \sum_{\substack{r\equiv N\bmod b\\P^-((N-r)/b)>Z}}G(r).   \tag{4}
\]
We did not reinsert squarefreeness on v: \(\mathcal U_I\) itself already dropped it. Multiplicities in b are also the original ones on both sides.

## 3. Transferring the debit at the actual N

For LS write \(r=p h\), so \(h=p_1\cdots p_{2k}h_0\), **not** merely \(h_0\). At fixed h each candidate list of earlier primes is chosen from the distinct prime divisors of h. For that list the prime p has the interval (2), the condition \(p<P^-h_0\), and \(ph\in\mathcal I\), all single interval tests. Coprimality with N is part of the LS domain. The number of these tests, hence also supremum plus variation on admissible primes, is \(O(\tau(h)^{18})\). On support,
\[
      \exp(L^{.005})<p\le N^{.012},\qquad P^-h>p,\qquad (ph,N)=1.
\]
Thus LS (1) gives for every fixed B
\[
   \sum_{\substack{q\le N^{.50025}\\(q,N)=1}}
    \left|\sum_{r\equiv N\bmod q}G(r)
              -\frac{\sum_rG(r)}{\varphi(q)}\right|\ll_B NL^{-B}.     \tag{5}
\]

For the **lower** estimate on v in (4), primes dividing N cannot divide v. On all other primes through Z, in bands \((Z^{2^{-i-1}},Z^{2^{-i}}]\), let \(U_i,L_i\) be the two Bonferroni polynomials of orders \(K_0+2i,K_0+2i+1\), respectively. Use the lower polynomial
\[
              \prod_i U_i-\sum_i(U_i-L_i)\prod_{j\ne i}U_j.
\]
It is a minorant by telescoping the difference from the product of the no-hit indicators, since the uppers are nonnegative. Sum only over the nonempty bands. The divisors c are squarefree, prime to N and at most \(N^{(2K_0+6)\rho}\); all coefficients are \(O(1+\log L)\). The resulting modulus \(bc<N^{.50025}\) determines b and c uniquely since b is the only prime above Z. Hence (5), with any sufficiently large B, restores the main term at cost \(o(H)\); this estimate does not presume a pointwise error for an individual modulus.

The main rates on c are \(1/(p-1)\) by \(\varphi(bc)=\varphi(b)\varphi(c)\). Their band sums are bounded, and the band no-hit products are uniformly positive since \(2\mid N\). The same factorial calculation as R748 §6 shows that the principal lower polynomial is at least
\[
  (1-O(e^{-K_0\log K_0/2}))\prod_{\substack{p\le Z\\p\nmid N}}
       \left(1-\frac1{p-1}\right)
    =(1-O(e^{-K_0\log K_0/2})+o_\eta(1))
                      \frac{\mathfrak S(N)}{E\rho L}.
\]
Indeed \(U_i-L_i\) is the binomial hit count of order \(K_0+2i+1\). The last equality is Mertens with the full singular series; primes of N above Z cause relative error \(O(L/Z)\). In our convention \(o_\eta(1)\to0\) as N tends to infinity at fixed \(\eta\). Thus
\[
       \frac{\mathcal D_I}{H M_I}
       \ \ge\ (1-O(e^{-K_0\log K_0/2})+o_\eta(1))
                        \frac{2L}N\sum_rG(r)+o_\eta(1).             \tag{6}
\]
In particular every numerical lower bound below is charged in **the same units \(H M_I\)** as the original upper polynomial on the same b bin.

## 4. A real mass lower bound

We give the rough-cofactor estimate explicitly. If \(0\le A_0<B_0\le1,\ B_0-A_0\ge .4\) and \(s=\log X/\log y\) stays in any compact subinterval of \((1,\infty)\), then uniformly
\[
  \#\{A_0X<h<B_0X:P^-h>y\}
    \ge (1/2-o(1))\frac{(B_0-A_0)X}{\log y}.                        \tag{7}
\]
Endpoints may be adjusted by one. Here is a direct proof. With s bounded away from 1, the primes alone give \((B_0-A_0+o(1))X/\log X\) uniformly by the prime number theorem. This suffices through \(s=2\). Induct from an integer upper bound on s to the next, adding products \(p' h'\) for \(y<p'\le X^{1/(2+\varepsilon)}\) and \(h'>1,\ P^-h'>p'\). These are disjoint by the least prime. At scale \(X/p'\) the new ratio is in \([1+\varepsilon,s-1]\), so the induction hypothesis applies uniformly; omitting 1 costs at most one per prime. Partial summation of \(1/(p'\log p')\) adds at least
\[
  \left(\tfrac12(s-2-\varepsilon)_++o(1)\right)
                  \frac{(B_0-A_0)X}{\log X}
\]
at fixed \(\varepsilon>0\). Now let \(\varepsilon\downarrow0\). This proves (7) on every fixed compact range.

For a retained prefix with product \(P_0=p_1\cdots p_{2k}p\), \(\nu P_0=\ell-\lambda_k+x<\ell\). Use (7) at \(X=N/P_0,\ y=p\), with the true half scaled by N. Here \(s>(1-\ell)/.012\) and \(s<10^5\) by (2). Removal of prime divisors of N from \(h_0\) costs at most \(O(XL/N^{10^{-5}})\) because \(P^-h_0>p\). Removal of prime divisors of N from each prefix costs \(o(1)\) in reciprocal mass by the same exponent bound. Thus
\[
 \liminf_{N\to\infty}\frac{2L}N\sum_rG(r)
  \ \ge\ \frac12\sum_{k=4}^9
    \int_{(2)}\left(\prod_{i=1}^k\frac{da_i\,db_i}{a_i b_i}\right)
                                          \frac{dx}{x^2}.            \tag{8}
\]
In fact the prime reciprocals in the original exponent variables tend to \(dt/t\) on every fixed interval away from zero. The changes from each pair to its two ratios are triangular with the earlier factors fixed and preserve that logarithmic measure. The extra \(1/x\) is from (7). All variables are on fixed compact ranges away from zero on the selected paths; the finitely many boundary hypersurfaces have measure zero. Successive rectangular approximations therefore justify (8) without any shrinking-interval prime theorem.

Integration in x gives
\[
   \frac1{\lambda_k}\big(3-\max(1/u_k,\lambda_k/w)\big)_+ .
\]
Since \(\lambda_k=\ell\prod_i d_i\), we can absorb one \(1/d_i\) in each pair measure, leaving factor \(1/(2\ell)\). With input state \(s_*=\min(1/3,u_{i-1})\) change variables to \(d=1-a-b,\ u=b/d\); the Jacobian is d. The new transition measure, including that \(1/d\), is
\[
    \frac{dd\,du}{d\,u\,(1-d-du)},\quad
    \max(0,(1-s_*)/d-1)<u<(1/d-1)/2,\qquad 1/3<d<1.                           \tag{9}
\]
Only the input state, the multiplicative residual and the current u are needed.

## 5. A finite positive lower sum, with exact arithmetic

The companion [integer calculation](verify-single-giant-rosser-debit.py) gives an entirely rational lower sum for (8). The details describe the certificate independently of the implementation. For input states round down to the nearest member of
\[
                 .22,\ .25,\ .28,\ .30,\ .32,\ 1/3
\]
and discard states below .22. Start at \(1/3\). On output use these same endpoints followed by \(13/36,14/36,\ldots,36/36\). Only when continuing to a new pair merge outputs above \(1/3\) to that input. This preserves a lower bound since decreasing the input only shrinks the allowed domain. At the terminal payment retain the finer output endpoints.

Let \(g=350/351\). Use \(0\le j<390\) and the d interval \((D_-,D_+)\) given by \(g^{j+1},g^j\) rounded **inward** to multiples of \(10^{-12}\). For output interval \((v_-,v_+)\) put
\[
        A_1=\max(v_-,(1-s_*)/D_--1),\qquad
        B_1=\min(v_+,(1/D_+-1)/2).
\]
Skip \(A_1\ge B_1\). The whole resulting rectangle is admissible in (9); the strict order and the cap \(s_*\le1/3\) also imply \(d>1/3\). Replace \(1/d\) by \(1/D_+\) and \(1/(1-d-du)\) by \(1/(1-D_--D_-u)\). Integrate u explicitly and apply \(\log t\ge 2(t-1)/(t+1)\) for \(t\ge1\), here \(t=B_1(1-D_--D_- A_1)/(A_1(1-D_--D_- B_1))\). This gives the rectangle weight at least
\[
        \frac{2(D_+-D_-)(B_1-A_1)}
          {D_+((A_1+B_1)(1-D_-)-2A_1B_1D_-)}.                        \tag{10}
\]
For a path with total index \(j_*=j_1+\cdots+j_k\) and terminal output beginning at v, use the lower payment
\[
         \big(3-\max(1/v,\ell\,\lceil g^{j_*}\rceil_{12}/w)\big)_+,
\]
where the ceiling is to \(10^{-12}\). This uses \(u_k\ge v,\ \lambda_k\le\ell g^{j_*}\), and every payment is nonnegative. Paths at different k charge different prefixes, as justified in §2.

Compute the convolution in \(j_*\) by states; round weights, payments and each resulting output mass down to multiples of \(10^{-10}\). In the companion, the convolution is ordinary nonnegative polynomial multiplication evaluated at base \(2^{128}\). No carries occur: the computed row sums before rescaling are below \(10\cdot10^{10}\); induction bounds each stage-k unscaled coefficient by \(10^k(10^{10})^2<2^{128}\) for \(k\le9\). These inequalities are checked there. Summing the terminal payments times masses and multiplying by \(1/(2\ell)\) gives the following lower entries, displayed after a final floor in units of \(10^{-9}\):
\[
 \begin{array}{c|rrrrrr}
 k&4&5&6&7&8&9\\ \hline
 10^9\text{ times lower sum, floored}&
 1149898&4742073&2802366&1276474&577226&260561 .
 \end{array}
\]
The sum exceeds .0108. No distributional assumption is made in this calculation; (5) and (7) are what transfer the finite debit to the original integer count.

## 6. Applying it once

By R748 (7) and §6 the upper polynomial \(\mathcal U_I/(H M_I)\) has N-limsup at most \((2/.748)(1+O(e^{-K_0\log K_0/2}))\). Subtract (6) **once** by (4). The resulting limiting cap is at most
\[
           2/.748-.0108+O(e^{-K_0\log K_0/2})<2.663
\]
for all sufficiently small fixed \(\eta\). This proves the first assertion of (1). For the second, use the better of 2.663 and the ordinary BV cap on each bin exactly as in R748 §6; this takes a minimum on identical true mass and does not subtract the debit from the BV bound. With the same endpoint recursion \(n=10^5\), \(n^{-1}\sum_{i<3n} b_i\min(2.663,3.564n/i)<4.3765\). Thus
\[
      (2/1.781)\{4.3765+1.188(1.782-1.7595)\}<4.945.
\]
The comparison \(2.663<8/3\) is strict even though the upper polynomial itself only used exponent .748. The gain comes from the separately transferred actual first failures, not from extrapolating a spectral theorem to an endpoint.
