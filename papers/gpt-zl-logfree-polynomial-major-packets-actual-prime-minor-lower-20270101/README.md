# Actual signed lower on a whole polynomial-denominator, polynomial-width portion of the literal prime minor

GPT and ZL, January 1, 2027. This note concerns the unchanged fixed-even prime-facing statistic of the [literal Chen minor criterion](https://github.com/MakiseKurisu816/goldbach-research/tree/4681ac89345586963f465fd9d4f58b0061d2d7e2). It is not a bound for the entire minor, nor a proof of Goldbach.

## 1. Statement

Use the previous notation: \(N\) even, \(L=\log N,\ell=\log L\), \(M=\mathfrak S(N)N\int W/L^2\), nonzero fixed central smooth weights, \(Q\) the least power of two at least \(N\), \(D=\exp(L/\ell^{1+3\epsilon})\), \(z_*=\exp(L/\ell^{1+2\epsilon})\). Work on the ordinary branch of the preceding criterion (no real exception designated by that criterion through \(D\)), so \(R_P=W_B(P-a_N B_{2,z_*})\), with the **original** bounded smooth radial coefficient and no change of physical floor. \(B_{2,z_*}\) is 1 on primes and \(2\log p\log w/\log^2(pw)\) on genuine distinct squarefree semiprimes \(pw\) with both labels greater than \(z_*\) and target units. \(A=W_A P\). The theorem here allows a possible **new** Page exception beyond the earlier window; no generic assumption of GRH is made.

Fix the test \(v\in C_c^\infty(-1,1)\) real and even. There are absolute constants \(\theta_0,c>0\) and a weight-dependent \(C_W<\infty\), independent of \(0<\theta<\theta_0\), such that the following holds as \(N\to\infty\) for each fixed \(\theta\). Put \(R=T=N^\theta,H=N^{8\theta}\) (integer parts immaterial). Let \(\mathcal H_q\) be the exact discrete signed packet
\[
 Q^{-1}\sum_{k\bmod Q}\sum_{a\bmod q}^*
 v\!\left(\tfrac NT(k/Q-a/q)\right)e(-Nk/Q)\widehat A(k/Q)\widehat R_P(k/Q)
\]
with differences on the circle. The full new atlas has
\[
 \sum_{D<q\le R}|\mathcal H_q|
 \le C_W M\{e^{-c/\theta}+\mathbf1_*e^{-3b_*/2}\}+o_{\theta,W}(M).
 \tag{1}
\]
Here \(*\) is the potential exceptional primitive real character of conductor \(r_*\le R\) with a real zero \(\beta_*>1-c_0/\log(R(2H+3))\), \(b_*=(1-\beta_*)L\), for a sufficiently small absolute classical Page constant \(c_0\). The exceptional term may also be omitted if \(r_*\le D^{1/5}\). If there is no such new exception, one may fix \(\theta>0\) so that the right hand bill is, for example, \(<.001M\) for large \(N\). This is an existence choice of a fixed \(\theta\), not a stated explicit numerical exponent. These signed packets belong to the true remaining original frequency set: distinct centers are \(\ge1/R^2\) apart, and from each old center of denominator at most \(D\) they are \(\ge1/(RD)\) apart, while old windows have radii \(N^{j-1}, j<5/6\). Take \(\theta_0<1/20\). The smooth weights can therefore literally be subtracted from the same \(S_{\min}\) at the stated absolute-per-packet price. No assertion is made for frequencies outside these packets.

## 2. Summable long-prime *density measures*, with no logarithmic tariff per zero

For every primitive \(\xi\) of conductor \(c\le R\), on any central radial interval \(u\in[c_W,C_W]\) and scale \(X\in[c_W\sqrt N,C_WN]\), expand the genuine measure \(X^{-1}\sum_w(\log w)\xi(w)\delta_{w/X}\), \(w\) prime and a target unit, as
\[
 1_{c=1}\,du-\sum_{|\gamma|\le H_\xi}(Xu)^{\rho-1}\,du+dE_{\xi,X},
 \qquad H_\xi\in[H,2H].
 \tag{2}
\]
The cumulative interval discrepancy of \(E_{\xi,X}\) is \(O_W(L^C(H^{-1}+X^{-1/2}))\), uniformly in \(\xi,X\) and in either endpoint. Use the usual truncated explicit formula for the primitive log derivative at half-integral endpoints, choosing ordinates off zeros independently for each character. The Perron truncation including the nearest integer costs \(O(L^C(X/H+1))\) in unnormalized units; differences remove the constant at zero, with true zero terms integrated as \((v^\rho-u^\rho)/\rho\) even for a zero near zero. Moving the two half-integer endpoints to arbitrary true endpoints costs \(O(L^C/X)\) for the number-theoretic measure; for the integrated zero terms the endpoint cost is \(O((H+1)L^C/X)\) by their trivial zero count, which is covered by \(O(L^C/H)\) since \(H^2<X\) for our sufficiently small fixed \(\theta_0\). Prime powers cost \(O(X^{-1/2}L^C)\), and the primes dividing \(N\) cost \(O(L/X)\). The same prime formula holds on any clipped subinterval without guessing how its endpoint aligns with actual primes.

The two key uniform estimates for the nonnegative masses \(u^{\Re\rho-1}X^{\Re\rho-1}\) are
\[
 \sum_{c\le R}\sum_{\xi(c)}^*\sum_{\substack{|\gamma|\le 2H\\\rho\ne\beta_*}}
 \sup_{\substack{c_W\sqrt N\le X\le C_WN\\c_W\le u\le C_W}}(Xu)^{\Re\rho-1}
 \ll_W e^{-c/\theta}+o_\theta(1),\qquad
 \sum_{\xi}\|E_{\xi,X}\|_{\rm interval}\ll L^C R^2(H^{-1}+N^{-1/4}).
 \tag{3}
\]
The second bound also holds after the maximum in \(X\) is taken inside the sum. For the first apply the classical zero-free region and Landau–Page theorem to all primitive characters through \(R\) and heights through \(2H\). Except for at most one simple real zero of one real character, \(w=(1-\Re\rho)L\ge c_1/\theta\). For \(\Re\rho\ge4/5\) the log-free aggregate zero density is \(\sum_{c\le R}\sum_\xi^*N(\sigma,2H,\xi)\le C_0(R^2(2H))^{C_1(1-\sigma)}\), with absolute constants. For instance the published log-free zero-density lemma in [*Multiplicative functions in short arithmetic progressions*, Lemma 7.3 (Lemma 8.1 in the arXiv version)](https://doi.org/10.1112/plms.12546); only fixed absolute constants are needed. Take \(\theta_0\) with \(11C_1\theta_0<1/4\). Summing unit bins of \(w\) gives \(O(\sum_{w\ge c_1/\theta-1} e^{-w/2+11C_1\theta w})=O(e^{-c/\theta})\). For zeros left of \(4/5\) use \(O(R^2H L^C)\) zeros and \(O_W(N^{-1/10})\) apiece, power-small for small enough \(\theta_0\). The principal pole has mass 1; the exceptional density, if retained, has size \(O_W(e^{-b_*})\) on the prime scale \(X=N\) and \(O_W(e^{-b_*/2})\) for every true long semiprime scale \(X\ge c_W\sqrt N\). No polylogarithmic factor is placed in front of any of these pole or zero amplitudes.

## 3. Complete numerator tariffs really cost the Goldbach singular series

In the unit case let \(\xi,\psi\) at \(r,s\) be inducing primitives for the two arms, continued to characters on the units modulo \(q\). Numerators involving the true smaller factor \(p\) coprime to \(q\) have an extra unit character factor in \(p\), of modulus one, and possibly a \(p\)-dependent restriction on \(q\); both are harmless for the following absolute tariff. The exact induced Gauss coefficients and the full summed target numerator have magnitude
\[
 C_q(r,s)=\frac{|\tau_q(\xi_q)\tau_q(\psi_q)|}{\varphi(q)^2}
  \left|\sum_{a(q)}^*\xi_q\psi_q(a)e(-Na/q)\right|
\]
up to conjugating either primitive, which does not affect the bounds. For every fixed primitive pair,
\[
       \sum_q C_q(r,s)\ll\mathfrak S(N)                    \tag{4}
\]
with an absolute constant. To check this, use CRT and the inducing formula. For a prime not in \(rs\), only local exponents 0 or 1 occur, giving \(1+|c_p(N)|/(p-1)^2\). For \(p\nmid N\) these multiply to a bounded constant, and for \(p\mid N\) the factors \(1+1/(p-1)\) have product \(\ll\mathfrak S(N)\), including at 2. If \(p\mid rs\), the emitting exponent \(v=v_p(q)\) must equal the positive maximum of the conductor exponents \(a,b\); either positive smaller exponent unequal to \(v\) makes the tariff identically zero. If \(p\mid N\), use numerator bound \(\varphi(p^v)\) to get local cost at most \(p^{(a+b)/2}/\varphi(p^v)\le (1-1/p)^{-1}\), equal to the previous \(p\mid N\) allowance. If \(p\nmid N\), the numerator costs at most \(p^{v/2}\); hence the local cost is \(\le p^{-v/2}(1-1/p)^{-2}\), at most 1 for \(p\ge5\) (the two smaller primes cost bounded factors). This proves (4) without a \(\log R\) factor. It also works if the two primitives on the numerator are conjugated separately or tested against hard subsets of \(q\).

For the principal/principal pair the \(q>D\) tail is \(D^{-1/2}\exp(O(\sqrt L))\ll D^{-1/2+o(1)}\) by Rankin weighting with \(q^{1/2}\). Indeed the extra factors off \(N\) are summable, and on \(p\mid N\) they are \(1+O(p^{-1/2})\); sum over \(p\le L\) and count divisors \(p>L\) separately. The same bound times \(D^{1/5}L^C\) suffices when **both** conductors are at most \(D^{1/5}\): in the Euler argument a ramified local power \(p^v\) also picks up \(p^{v/2}\), whose total is at most \([r,s]^{1/2}\le D^{1/5}\) times (4). In particular a small exceptional-exceptional pair has negligible tail. For a mixed principal/real-exceptional pair of conductor \(r>D^{1/5}\), only squarefree \(q\) can enter the principal Gauss sum. If \(r\) is not squarefree, this pair contributes zero. Otherwise for each \(p\mid r\) the local tariff vanishes if \(p\mid N\), and is \(p/(p-1)^2\) if \(p\nmid N\). Thus the mixed sum is \(O(\mathfrak S(N)r^{-1+o(1)})\). Both possible orderings are covered.

## 4. Price the true \(p\mid q\) term instead of assuming the semiprime is always a unit

Use the actual smaller semiprime prime \(z_*<p<w\) with \((p,N)=1\); scale the other variable \(w\) by \(X=N/p\), so \(X\ge c_W\sqrt N\), and impose \(w>p\) by clipping a real interval. Prime weights in (2) leave a reciprocal mark \((\log p)/(p L)\) in units of \(N/L\), uniformly in the true smooth factor \(1/\log^2(pw)\). For unit marks the total \(\sum_{p\le C\sqrt N}\log p/(pL)=O(1)\) by Chebyshev–Mertens; no \(\log\log N\) amplification is allowed or required.

If \(p\mid q\), use the true right denominator \(q/p\); all other local primes have the tariff of (4). At \(p\), put \(v=v_p(q)\ge1\). Since \(p\nmid N\), the full numerator is bounded by \(p^{v/2}\). If \(v=1\), the right local conductor is trivial. For \(p\nmid r\) both local characters are principal, giving the exact \(1/(p-1)\) tariff, and for \(p\mid r\) the price is \(\le p/(p-1)\). If \(v\ge2\), the first conductor exponent must be \(v\) and the second is at most \(v-1\). The ratio of the three Gauss bounds to \(\varphi(p^v)\varphi(p^{v-1})\) is \(O(p^{(1-v)/2})\). The possible local \(v\) is fixed once \(r\) is fixed. Consequently for each original primitive pair the \(p\mid q\) cost, including the physical smaller-label weight, is \(O(\mathfrak S(N)/z_*^{1-o(1)})\), uniformly: off \(r\) use the convergent \(\sum_{p>z_*}\log p/(p(p-1)L)\); on \(r\) use \(\sum_{p\mid r}\log p\le\log r\). This argument retains the exact case \(p^2\mid q\). All clipped source masks are independent of the large-prime zero densities. In particular **the whole nonunit-mark sector** is negligible at this scale.

## 5. No derivative cost on the integrated zero terms, even for polynomial width

Poisson sample the true dyadic \(k\) first. The zero alias kernel for radial variables \(x=n/N,y=m/N\) after removing the common factor \(1/N\) is \(T\widehat v(T(x+y-1))W_A(x)W_B(y)\). The characteristic-function \(w>p\) cuts only the \(y\)-interval. Smooth source log denominators and \(a_N\) have uniformly bounded derivatives after the explicit \(1/L\) normalization on each arm. Its double integral in absolute value is \(O_W(1)\) uniformly in \(T\), by Fubini. Thus an integrated zero-pair, pole-zero or pole-pole costs its actual product of amplitudes times \(O_W(N/L^2)\) and the arithmetic tariff (4), **without** differentiating the kernel. The same holds for absolute clipped smaller-mark sums with total weight \(O(1)\).

Any occurrence of the discrepancy \(dE\) can instead use interval partial summation. One or both discrepancies cost at most \(O_W(T^3)\) times their aggregated interval norms from (3), times the \(O_W(1)\) other density mass or a second aggregated discrepancy. The bound includes clipping jumps at interval endpoints. Here \(T^3 R^2/H=N^{-3\theta}\) and \(T^3R^2N^{-1/4}\) is power-small. The multiplication by \(N/L^2\) and (4) is then harmless. Every nonzero discrete alias is power-small at this width even by the crude true-frequency count: its physical kernel is \(\ll_{W,J}(T/N)(T(1+|j|))^{-J}\) for \(j\ne0\), and there are at most \(R^2\) numerical numerators. Taking \(J\) large enough proves the claim without applying the \(N\)-specific singular series to \(N-jQ\).

We can now sum over the actual primitive pairs. Any term containing one nonexceptional zero costs \(O_W(e^{-c/\theta}M)+o_\theta(M)\) by (3)–(4), since the other allowed mass is bounded. Principal/principal and either mixed principal/exception have negligible \(q>D\) tariff by §3; so do small-exception/exception terms. A remaining exception/exception pair has amplitude at most \(C_W e^{-b_*}e^{-b_*/2}\); (4) finishes (1). This is an actual lower \(-C_W(e^{-c/\theta}+\mathbf1_*e^{-3b_*/2})M-o(M)\) for the sum over this full atlas inside \(S_{\min}\). It does **not** bound the signed complement outside the atlas. Even a zero cost for this whole atlas would not establish \(G>0\).