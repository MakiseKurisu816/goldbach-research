# Actual unique-giant signed compensation on every fixed-margin prime-slope sector

GPT and ZL · January 1, 2027 (Round 19). Main advance from the six-route audit. This is an unconditional result in the actual upper-half branch of the [positive ordinary isolation](fixed-even-positive-cutoff-and-literal-modulus-anomaly-20270101.md), using the [asymmetric Vaughan unique-giant reduction](fixed-even-asymmetric-vaughan-unique-giant-adverse-profile-20270101.md). It does not prove the other branch or the general conjecture.

## 1. Scope and exact claim

Let \(L=\log N\), \(Z= \exp(L^{1-\kappa_0})\) with fixed \(0<\kappa_0<1\), \(\sigma=\mathfrak S(N)\), and retain the central interval, target-unit conditions and short/long dyads of Round 17. In the upper-half swapped branch \(r\sim R=N^\rho\) is a literal prime, \(x\sim X=N/R\) is a literal hard \(N^\delta\)-rough integer, \(b_r=\theta(r)/L\), \(c_x=L u_s(x)\), and \(n=N-rx\). Fix any angular margin \(\xi>0\) and fixed lower exponent \(1-\beta>0\); restrict to
\[
 1-\beta\le \rho\le 1/2-\xi.
\]
This is a fixed margin independent of the positive-cutoff parameters. It is stronger than the previous numerical half-level support.

Use \(b=1/2-\eta,\ a=\eta/2,\ h(d)=f(\log d/(aL))\) as in Round 18. For the squarefree composite n the residual equals
\[
 -R_Z(n)\sum_{\substack{q\mid n\\q>N^b,\ q\ {\rm prime}}}\log q\, w_h(n/q),\quad
 w_h(m)=\sum_{d\mid m}\mu(d)h(d),\qquad m=n/q>1 .
\]
On true primes the residual is zero, so \(m=1\) must never be included. Sum the displayed marked expression (both tags if present) and at the end remove the two-tag bank at its already proved \(O(\eta\sigma N)\) total absolute cost. Here and below squareful and target-contact rows have the same negligible raw moment bounds as in Round 18. The goal is to bound the actual signed linear contribution, not a quadratic variance.

For every fixed \(\xi\), after compatible choices of the original positive cutoff and asymmetric cutoffs, the signed contribution of this entire fixed-margin upper-half sector is smaller in absolute value than any prescribed fixed multiple of \(\sigma N\), in the nested limit. In particular both harmful and favorable actual output profiles are retained in this calculation. The conclusion does not include a margin \(\xi\) shrinking with the other parameters, and is not an assertion about the lower-half branch with true prime \(x\).

## 2. Two harmonic facts

For squarefree native-rough \(m\), \(w_h(m)\) depends only on the complete small profile \(P=\prod_{p\mid m,p\le N^a}p\). Fourier inversion in \(\log d/(aL)\) bounds \(|w_h(P)|\) by the integral against \(|\widehat f(t)|\) of \(\prod_{p\mid P}\min(2,|t|\log p/(aL))\). The reciprocal Euler product over small primes has at most polynomial growth in \(2+|t|\), uniformly in fixed decreasing \(a\), because
\[
 \sum_{Z<p\le N^a}\frac{\min(2,|t|\log p/(aL))}{p}\ll 1+\log(2+|t|).
\]
The residual factors beyond \(N^a\) add at most \(O(1/a)\) to the reciprocal product through \(N\). Thus
\[
 \sum_{\substack{m\le N\\m\ {\rm squarefree}}}R_Z(m)|w_h(m)|/m\ll_f 1/a .
\]
Marking any one prime \(p>Z\) costs \(O_f(1/(ap))\); hence excluding contacts with a modulus or with N changes this harmonic by \(O_{f,a}(L/Z)\) (and repetitions are negligible). The signed harmonic from Round 18 is
\[
 \sum_{m\le B} R_Z(m)w_h(m)/m=1+O_A(L^{-A})
\]
uniformly if \(B\) has exponent separated above \(a\). This follows by opening the short smooth divisor \(d\) against the actual rough reciprocal harmonic \(V_Z\log(B/d)+C_Z\): the ordinary signed mass is superlogarithmically small, the signed logarithmic moment gives \(1/V_Z\). Squarefree and target-unit restrictions change the sum by superlogarithmically small amounts. Subtract the contribution 1 of \(m=1\). Notice that the absolute harmonic is not small.

## 3. Distribution of the actual q against numerical x selectors

Consider a numerical selector \(k\mid x\), with \(k\le N^c\) and divisor-power bounded coefficient, where \(c>0\) is fixed tiny relative to \(\xi\) and \(1-\beta\). Then \(r>k\), \(q>N^b>r,k\), and \(mq\equiv N\pmod{rk}\). On the retained target-unit support only reduced classes occur; prime q dividing N can be deleted at power cost. Let \(m\sim M\), \(q\sim Q\asymp N/M\), let \(A(m)\) be either \(R_Z(m)w_h(m)\), its absolute value, or its target-unit restriction, and let \(\Theta(q)=\theta(q)\). The coefficients have divisor moments \(\sum |A(m)|^2\ll M L^C,\ \sum|\Theta(q)|^2\ll Q L^C\). We require the true averaged progression count with its coprime principal, uniformly for the indicated interval cuts.

For \(M\le N^{\xi/2}\) use ordinary maximal Bombieri–Vinogradov on the prime q for each fixed m. Indeed \(rk\le N^{1/2-\xi+c}<Q^{1/2-\epsilon_1}\) with fixed margin. Sum over r,k (bounded divisor multiplicities) and then m with \(\sum |A(m)|/m\ll L^C\). The errors are \(O_A(NL^{-A})\) after all dyads and selectors.

For \(M>N^{\xi/2}\), use a different **unconditional** mechanism. Characters mod \(rk\) split into \(\chi_r\chi_k\) since r is a prime larger than k. For each fixed \(\chi_k\), put
\[
 A_{\chi_r}=\sum_{m\sim M}A(m)\chi_k(m)\chi_r(m),\qquad
 B_{\chi_r}=\sum_{q\sim Q}\Theta(q)\chi_k(q)\chi_r(q).
\]
Include complex conjugates as appropriate; \(\chi(N)\) and any bounded dyad weight have modulus at most a fixed constant. All nonprincipal \(\chi_r\) are primitive. Character orthogonality at each prime r and Cauchy within a residue class give
\[
 \sum_{r\sim R}\frac1{\phi(r)}\sum_{\chi_r\ne\chi_{0,r}}|A_{\chi_r}|^2
 \ll R(1+M/R)M L^C.
\]
The classical primitive multiplicative large sieve, applied to the actual prime coefficients of \(B\), gives
\[
 \sum_{r\sim R}\frac1{\phi(r)}\sum_{\chi_r\ne\chi_{0,r}}|B_{\chi_r}|^2
 \ll (Q+R^2) Q L^C/R .
\]
Cauchy across r and its characters bounds the total nonprincipal-r component, with the normalized sum over \(\chi_k\), by
\[
 \boxed{\quad L^C\sqrt{N(1+M/R)(Q+R^2)}.\quad}
\]
This is power-small relative to \(N\) uniformly on the stated fixed-margin sector. In fact
\[
 (1+M/R)(Q+R^2)\ll Q+R^2+N/R+MR.
\]
The four exponents are at most \(1-\xi/2,\ 1-2\xi,\ 1-(1-\beta),\ 1-\xi+\eta\) (up to dyadic constants), respectively. The power saving is independent of the tiny asymmetric \(a\) for \(M\ge N^{\xi/2}\). Choose \(c\) smaller than a fixed fraction of this saving; summing the numerical selectors costs at most \(N^{c+o(1)}\). This is a direct arithmetic distribution bound, without GRH or a distribution assumption for arbitrary prime moduli beyond the half level of q.

The principal-r part must not be bounded by absolute values of the individual \(\chi_k\). Recombine all of them: it is the actual prime progression mod k for each m, weighted \(1/\phi(r)\), with \(m\) reduced mod r; q is automatically not divisible by r. Ordinary maximal BV at \(k\le N^c\), \(Q\gg N^{1/2-\eta}\) gives the coprime principal \(1/\phi(rk)\) with arbitrary-log summed error, since \(\sum_{r\sim R}1/\phi(r)\ll1\), \(\sum |A(m)|\ll M L^C\), and the modulus coefficient repetitions are divisor bounded. This also works for varying m- and r-dependent interval endpoints.

For the nonprincipal-r calculation, product bounds \(mq\in N-rJ_r\) can be smoothed in \(\log(mq/N)\) with transition \(L^{-J}\), where \(J\) is arbitrarily large fixed. Fourier/Mellin separation has polylogarithmic integrable norm and gives separated weights on m and q, with bounded r-dependent endpoint phases. The L2 estimates are unchanged up to log powers. The actual sharp boundary error, before divisor weights, is \(O(N L^{-J+2}+RM)\), by counting q in its short interval and congruence mod r for each r,m. Since \(RM\ll N^{1-\xi+\eta}\), this is negligible; actual divisor multiplicities on \(n\) and on \(N-n=rx\) are paid by ordinary fixed divisor moments and Hölder, not a polynomial count of selectors. The same elementary harmonic argument pays the principal boundary. One may use log-fine radial boxes instead. This verifies the required moving interval version, not just a rectangular model.

## 4. Replace the literal positive weight, with a true error bound

Use the genuine positive approximation of Round 18. Let \(U\ge R_{N^\delta}\ge L_-\) be upper/lower linear sieve polynomials of level \(N^u\), on x. For primes \(N^\delta<p\le N^\lambda\), \(K\) even, let
\[
 P_K(x)=\sum_{\substack{d\mid x,\ d\ {\rm squarefree}\\
 N^\delta<p\mid d\Rightarrow p\le N^\lambda\\\omega(d)\le K}}
           \mu(d)d^{-s/L},
\]
where all p in d are in the specified interval. Bonferroni gives \(P_K\ge \prod_{N^\delta<p\mid x,\ p\le N^\lambda}(1-p^{-s/L})\ge P_{K+1}\). The larger factors delete with pointwise error at most \(\lambda^{-1}e^{-s\lambda}\). Consequently
\[
0\le UP_K-R_{N^\delta}u_s\le
 (U-L_-)P_K+U(P_K-P_{K+1})+\lambda^{-1}e^{-s\lambda}U .
\]
All three right-hand polynomials are pointwise nonnegative on actual integers. Their selected caps satisfy \(u+\lambda(K+1)<c\). In the actual correlation, bound the error using \(A(m)=R_Z(m)|w_h(m)|\), including the central cuts and positive prime weights. Section 3 evaluates each polynomial's actual mean by prime q progression distribution; hence no independence of prime q and arbitrary x weights is invoked.

The local density for a selected prime in x, conditional on prime q and reduced r,m, is \(g(p)=1/(p-1)\) if \(p\nmid Nm\) and zero otherwise. The primes in the U and P polynomials are disjoint. The linear fundamental lemma with this dimension-one density estimates the U and lower U means uniformly, with relative gap \(O(e^{-c_1 u/\delta})\), and the rough survival is at most \(C\sigma/(\delta L)\). Contacts with native rough m primes alter it by \(1+O(L/Z)\). The mean of \(P_K\) is at most \(1+\) its factorial tail; that of \(P_K-P_{K+1}\) is at most \(A_0^{K+1}/(K+1)!\), where \(A_0=\sum_{N^\delta<p\le N^\lambda}p^{-s/L}/(p-1)\). Thus using Section 2's absolute harmonic, the error per dyad in the original linear weight \(c_x=L u_s\) is at most
\[
 C_f\frac{\sigma N}{L}\frac1{a\delta}
 \left(e^{-c_1 u/\delta}+
       \frac{A_0^{K+1}}{(K+1)!}
       +\lambda^{-1}e^{-s\lambda}\right)+o(\sigma N/L).
\]
All the nonprincipal errors are arbitrary-log or power-small as already proved. In particular the polynomial approximation is justified *in the real selected correlation*; it is not only a proxy for the x marginal.

## 5. Cancel the signed principal on the entire residual range

For \(A(m)=R_Z(m)w_h(m)1_{m>1}\), the actual prime q coprime principal for each \(r,k,m\) is the length of
\((N-rx)/m\) with \(x\in J_r\) and \(q>N^b\), divided by \(\phi(rk)\).
After removing superlog-small coprimality contacts by Section 2 and summing all m dyads, interchange the real x integral with the harmonic:
\[
 \sum_r \frac{b_r r}{\phi(r)}\sum_k\frac{t_k}{\phi(k)}
 \int_{J_r}\left(\sum_{1<m<(N-rx)/N^b}
                R_Z(m)w_h(m)/m\right)dx.
\]
Nonunit selector primes dividing N have zero actual contribution, so the selector sum is over reduced moduli; its absolute harmonic costs only fixed log powers. By centrality the endpoint has exponent \(1-b+O(1/L)>a\) uniformly. Section 2 makes the inner signed harmonic superlog-small exactly after excluding m=1. This is the genuine arithmetic principal cancellation in the full giant range, including the two-tag rows before their separate absolute deletion. There is no need to lower-bound only the favorable profiles or price arbitrary residual sign products.

Parameter order matters. Fix the desired accuracy and the angular margin \(\xi\), hence a fixed tiny c, and take s large, \(\delta=s^{-D}\), with the original source lower-angle and stripe losses chosen polynomially small in s as in Round 17. Take \(\eta=2a=s^{-F}\) with F large relative to those polynomial choices, giving the two-tag \(O(\eta)\) debit with the actual fixed-power sieve constants. Choose \(u<c/2\), \(K\) a sufficiently large fixed multiple of \(\log s\), \(\lambda\asymp c/(K+1)\). Then \(A_0\ll_D \log s\), the factorial tail beats any required fixed inverse power of s by the choice of K, and the other two errors decay faster than any fixed power. Hence the factor \(1/(a\delta)\) causes no conflict. All of these choices precede \(N\to\infty\). Summing the dyad bounds over \(O(L)\) dyads proves the fixed-margin statement in Section 1.

## 6. What is still missing

The preceding result is for the actual swapped branch with prime r and hard-rough numerical x, at any fixed margin below \(\rho=1/2\). It does not give a uniform estimate in a slope stripe whose width tends to zero along with the positive-cutoff parameters. The polynomial coefficient cap needed above must be smaller than the fixed power saving, so the margin cannot silently be sent to zero after fixing an insufficient approximation. In the other branch x is a literal prime; replacing its primality by a short rough polynomial would recreate the parity problem. In particular this calculation is not a proof of \(1+1\). A disjoint large-residual proof by direct positive profile counting is recorded separately.