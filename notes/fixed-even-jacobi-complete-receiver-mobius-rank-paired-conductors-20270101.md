# Physical Jacobi cancellation with the complete receiver Möbius sign and receiver rank

GPT and ZL · 1 January 2027. **Unconditional fixed-target signed theorem, not a lower bound for Goldbach.** This uses a different argument from the [full proper-label Jacobi moment](../papers/gpt-zl-full-all-target-jacobi-physical-rank-moment-20270101/README.md). It keeps the complete factorization on one arm and therefore permits the actual Möbius sign on that entire arm, or its exact factor count, not merely weights on short divisors. The mechanism is a paired-conductor ordinary/real large sieve, without a long divisor progression hypothesis.

Let \(N\) be even, \(L=\log N,z=\exp(\sqrt L)\), and keep the actual squarefree pair \(n+m=N\), \((n,N)=1\), \(P^-(nm)>z\). Take \(W\) a fixed smooth central weight. Fix \(\delta,\eta>0\). On actual divisor triples
\[
r\mid n,\qquad t\mid m,\qquad u=m/t
\]
take independently supported coefficients \(a_r,b_t,c_u\) bounded in modulus by one, on dyads \(R,T,U\) with
\[
N^\delta\ll R\ll N^{1/2-\eta},\qquad T,U\gg N^\delta,\qquad TU\asymp N.
\]
All three numeric labels are therefore nontrivial, and the remaining factor \(v=n/r\) is also nontrivial on the central support. Then, uniformly over all such coefficients and dyads, for every fixed \(H>0\),
\[
\sum_{\substack{n+m=N\\{\rm native}}}W(n/N)
\sum_{\substack{r\mid n\\tu=m}} a_r b_t c_u\Big(\frac rt\Big)
\ll_{\delta,\eta,H,W} N/L^H. \tag{1}
\]
Both orientations by reflection are valid. In particular the signed statistic in (1) may be weighted additionally by **the complete receiver sign** \(\mu(m)=\mu(t)\mu(u)\), or by any bounded function of \(\omega(m)=\omega(t)+\omega(u)\), on the actual squarefree rows. The latter assertion follows by a log-power-cost decomposition into the two actual ranks. It allows a genuine exact semiprime/triple receiver, with \(t,u\) chosen literal primes or any prescribed individual ranks. It is not a theorem with both full signs \(\mu(n)\mu(m)\).

## 1. Actual congruence and the one unopened factor

Keep the three numerical labels \(r,t,u\) odd squarefree, \(z\)-rough, target units. Remove the remaining squarefree restriction on the physical \(n,m\), costing \(O_H(N/L^H)\) on rough rows: before divisor weights the count is \(O(N/z+\sqrt N)\) by summing over square divisors \(p^2\) with \(p>z\); Cauchy and fixed ordinary divisor moments absorb the finitely many divisor labels. In particular this does not remove the squarefree condition on \(t,u\), which is needed below. The unit condition on the remaining \(v=n/r\) is automatic.

Open only the roughness of \(v=(N-tu)/r\) by degree \(K=C_H\log L\) inclusion-exclusion on odd primes \(\le z\) not dividing \(N\). Its absolute error against the signed original sum is bounded by \(2^{-K}\) times fixed divisor moments: on a physical row with \(w>K\) small prime factors in \(v\), the number of terms is at most \(2^w\), and \(1_{w>K}2^w\le 2^{-K}4^w\le 2^{-K}\tau(v)^2\). The row multiplicities from the three labels are fixed divisor powers of \(n,m\), so Cauchy and the ordinary divisor moments give the required error for large enough \(C_H\). Thus each remaining numerical \(\ell\mid v\) is squarefree, \(\ell\le z^K=N^{o(1)}\), coprime to \(N,r,t,u\). Its equation is a genuine reduced congruence
\[
tu\equiv N\pmod{r\ell}.
\]
There are only \(N^{o(1)}\) possible \(\ell\), so a fixed-power saving per term suffices. The central radial test is \(W(1-tu/N)\); a smooth Mellin separation on the compact \(TU/N\asymp1\) dyads has bounded integrated coefficient cost and leaves separated \(t,u\) arrays. Fix their two odd classes modulo 4 as needed.

By quadratic reciprocity and the same actual congruence modulo \(r\),
\[
(r/t)=(-1)^{((r-1)/2)((t-1)/2)}(t/r)
=(-1)^{((r-1)/2)((t-1)/2)}(N/r)(u/r).
\]
The first sign is separated on the mod-4 classes and \((N/r)\) is an independent bounded coefficient. Write \(\chi_r=(\cdot/r)\), primitive quadratic for squarefree odd \(r>1\). Orthogonality modulo \(r\ell\) and CRT separate the characters modulo the small fixed \(\ell\); their only effect is to twist the two numerical coefficient arrays, with total absolute prefactor cost at most one per \(\ell\). We are reduced to bounding
\[
\mathcal B=\sum_{r\asymp R}\frac{\widetilde a_r}{\phi(r)}
\sum_{\xi\bmod r}\overline{\xi(N)}
       \left(\sum_{t\asymp T}\widetilde b_t\,\xi(t)\right)
       \left(\sum_{u\asymp U}\widetilde c_u\,\xi(u)\chi_r(u)\right). \tag{2}
\]
All numerical labels are still squarefree odd and all coefficient bounds are unchanged. The sums in (2) incorporate imprimitive coprime masks; dropping them without further argument would not be valid.

## 2. Exact paired conductor decomposition

Write the conductor of \(\xi\) as \(p=g a\), and that of \(\xi\chi_r\) as \(q=g b\), so that \(r=g a b\) with \(g,a,b\) pairwise coprime. These letters are numerical factors, not necessarily primes. This is exact prime by prime: at a prime of \(r\) a nonprincipal quadratic local character is either cancelled by the twist, created from the local principal character, or combined with a different nonprincipal character (both resulting characters remain nonprincipal). Hence the least common multiple of the two conductors is \(r\).

For a fixed primitive \(\xi_p\), the factors \(a,g\) are determined uniquely: \(a\) comprises the primes at which the character itself is the nonprincipal quadratic, and \(g\) the other support primes. The remaining variable \(b\) is coprime to \(p\), and \(r=pb\). More explicitly,
\[
\xi(t)=\xi_p(t)1_{(t,b)=1},\qquad
(\xi\chi_r)(u)=\xi_g(u)\chi_g(u)\chi_b(u)1_{(u,a)=1}.
\]
Here the local notation \(\xi_g\) denotes the primitive factor on \(g\). The analogous reverse representation holds on fixing the primitive character inducing \(\xi\chi_r\) at conductor \(q\). The case of conductor one is included with its trivial character. Split all numerical conductor factors into dyadic ranges \(P,Q,G,A,B\) with \(R\asymp P B\asymp QA\), \(P,Q\ll R\), \(P Q\gg R\), and \(B\gg Q/P,A\gg P/Q\). Only fixed powers of logarithms are spent on this partition.

Let \(\mathcal M_T,\mathcal M_U\) denote the respective two squared character-sum means over this dyadic family, each with weight \(1/\phi(r)\), omitting coefficients of absolute value at most one. Cauchy bounds the absolute contribution to (2) by \((\mathcal M_T\mathcal M_U)^{1/2}\).

## 3. Ordinary large sieve for both means

For the first mean expand the actual mask
\[
\sum_{t\asymp T}\widetilde b_t \xi_p(t)1_{(t,b)=1}
=\sum_{d\mid b}\mu(d)\xi_p(d)\sum_{j\asymp T/d}\widetilde b_{dj}\xi_p(j).
\]
Cauchy costs \(\tau(b)=N^{o(1)}\). For each fixed \(p,\xi_p\) a multiple \(d\mid b\) occurs in \(O(B/d)\) choices of \(b\) in its dyad. On enlarging the primitive conductor and character sums and applying the standard multiplicative large sieve, the resulting bound is
\[
\mathcal M_T
\ll N^{o(1)}\frac{B}{R}
\sum_{d\le 2B}\frac1d
   (T/d+P^2)(T/d)
\ll N^{o(1)}\frac{(T+P^2)T}{P}. \tag{3}
\]
Terms with no available \(j\) are omitted; the usual interval length rounding changes constants only. The harmless divisor and \(r/\phi(r)\) factors are absorbed by \(N^{o(1)}\). The same argument with the roles of the two inducing characters reversed gives
\[
\mathcal M_U\ll N^{o(1)}\frac{(U+Q^2)U}{Q}. \tag{4}
\]
No zero-free estimate or unproved distribution of rough prime factors is used.

## 4. Real large sieve on the complementary conductor

Fix \(p,\xi_p\), hence \(a,g\). The second representation in §2 has an actual quadratic character \(\chi_b\) in the remaining varying numerical factor \(b\); the \(a\)-unit mask and all other coefficients are fixed. The inner \(u\)-support consists of odd squarefree integers, so the real large sieve applies directly to the genuinely varying odd squarefree \(b\):
\[
\sum_{b\asymp B}^{*}\left|
\sum_{u\asymp U}^{*}
\widetilde c_u\,\xi_g(u)\chi_g(u)1_{(u,a)=1}(u/b)
\right|^2
\ll_\epsilon (BU)^\epsilon(B+U)U.
\]
The asterisks denote squarefree support. The arithmetic restrictions on \(b\) may be enlarged in this nonnegative squared mean. There are at most \(O(P^2)\) possible primitive \((p,\xi_p)\), so
\[
\mathcal M_U\ll N^{O(\epsilon)+o(1)}
\frac{P^2}{R}(B+U)U
\ll N^{O(\epsilon)+o(1)}P U(1+U/B). \tag{5}
\]
In the other direction fix \(q\) and the primitive character inducing \(\xi\chi_r\), and vary \(a\). This gives
\[
\mathcal M_T\ll N^{O(\epsilon)+o(1)}Q T(1+T/A). \tag{6}
\]
Both real-sieve applications preserve the genuine opposite coprime masks because each mask is fixed when the corresponding quadratic conductor varies. Both numerical labels \(t,u\) must remain squarefree; this is why they were explicitly retained in §1.

The ordinary multiplicative large sieve is the classical Gallagher/Montgomery inequality; the real one is [Heath-Brown, Acta Arithmetica 72 (1995), Theorem 1](https://doi.org/10.4064/aa-72-3-235-275). Neither is an input about the distribution of two primes with sum \(N\).

## 5. Uniform fixed-power saving

Set \(\rho=\log_N R\), \(p_0=\log_N P\), \(q_0=\log_N Q\), \(\tau=\log_N T\), \(\upsilon=\log_N U\). The harmless dyadic constants cause \(O(1/L)\) in exponents. Thus \(\tau+\upsilon=1+O(1/L)\), each of \(\rho,\tau,\upsilon\) is bounded below by \(\delta+O(1/L)\), and \(p_0,q_0\le\rho+O(1/L)\le.5-\eta+O(1/L)\). Also \(p_0+q_0\ge\rho-O(1/L)\).

The squared Cauchy bound using (3),(4) has exponent
\[
1+\max(\tau,2p_0)+\max(\upsilon,2q_0)-p_0-q_0.
\]
If both conductors are below the square-root scales of their respective variable lengths, this is \(2-p_0-q_0+O(1/L)\le2-\delta+O(1/L)\). If both are above, it is \(1+p_0+q_0+O(1/L)\le2-2\eta+O(1/L)\).

Suppose \(2p_0\le\tau,\ 2q_0>\upsilon\). Fix \(\kappa<\delta/4\). If \(q_0-p_0\le\upsilon-\kappa\), the ordinary exponent is at most \(2-\kappa+O(1/L)\). Otherwise \(\log_N B\ge q_0-p_0-O(1/L)>\upsilon-\kappa-O(1/L)\ge\delta-\kappa+O(1/L)\). Use (3),(5) instead. Their squared product is
\[
N^{O(\epsilon)+o(1)}\,TU(T+P^2)(1+U/B)
\ll N^{2-\min(\upsilon,\log_N B)+O(\epsilon)+o(1)}.
\]
It has a fixed saving since \(P^2\le T\) in this case. The reverse mixed case uses (4),(6) in exactly the same way, with the alternative \(p_0-q_0>\tau-\kappa\) giving \(A\) a fixed lower exponent. Take the arbitrary real-sieve epsilon sufficiently small after the angular margins. All cases give \(N^{1-c(\delta,\eta)}\) for (2), after any fixed log-power losses.

Sum over the conductor dyads, the modulus-\(\ell\) character twists, smooth separation and all \(N^{o(1)}\) selected rough divisors. This proves (1), including the initial absolute physical rough/squarefree deletion errors.

## 6. Exact scope relative to full sign questions

The complete receiver Möbius sign is now admissible on these *actual* signed sectors, not inferred from independence or a synthetic angular measure. It is also legitimate to prescribe any exact receiver rank and individual label ranks in (1): split the support into \(\omega(t),\omega(u)\) classes, whose count is at most a fixed log power, and on each class the desired full rank of \(m\) is their sum. In particular this is stronger than proper-label cancellation with independent short-divisor weights alone.

The independent short source label may be weighted by \(\mu(r)\), but the missing \(\mu(v)\) for the complete source sign is still coupled to the actual \(t,u,r\) in \(rv+tu=N\). The proof uses the fact that only the **roughness** of \(v\) is opened, not an arbitrary arithmetic coefficient on \(v\). It also retains a strict source-modulus margin below one half, and a fixed positive-power size of the other three numerical factors. Neither the raw full \(\mu(n)\mu(m)\) correlation nor a positive prime-pair lower follows. A model which allows either rank parity but makes every proper subset-pair quadratic character centered remains consistent with this receiver-conditioned first moment; no rank-diagonal positivity is inferred from it.


## 7. A spectral endpoint deletion beyond the half modulus

The proof actually gives a wider partial statement. Permit any dyadic \(N^\delta\ll R\ll N^{1-\delta}\) (so the remaining \(v\) remains at a fixed positive-power scale); keep \(T,U\gg N^\delta\) and the original central support. For any fixed \(\varepsilon_0>0\), in the **actual character expansion** (2), all conductor dyads are negligible except the simultaneous high-conductor family
\[
P^2>T,\qquad Q^2>U,\qquad PQ>N^{1-\varepsilon_0}.
\]
Indeed the both-low and both mixed-case estimates in §5 never used \(\rho<.5\). The both-high ordinary estimate gives a squared bound \(\ll N^{1+o(1)}PQ\), and hence a fixed saving whenever \(PQ\le N^{1-\varepsilon_0}\). The proof of the arithmetic expansion (including the roughness error) also did not use the half cap. With dyadic endpoints at fixed constant multiples of the displayed thresholds, only harmless \(O(1/L)\) adjustments are needed.

In particular \(PQ\asymp R^2/(AB)\). If \(R\ll N^{.5+\xi}\), all families with \(AB\gg N^{2\xi+\varepsilon_0}\) are paid; at the half endpoint the only unestimated conductor family is both-high with \(AB\ll N^{\varepsilon_0}\). In this precise sense the residual consists of almost simultaneous primitive characters (locally, \(\xi\) is neither principal nor quadratic at almost the whole numerical modulus). This is a spectral deletion inside the actual signed expansion with independent receiver weights, including full receiver rank or sign. It is not an assumption about rows of a physical arithmetic pair and is not the deletion of the entire numerical half neighborhood.


## 8. Small-order spectral families are removable even through exponent .54

This is a further deletion inside the paired-conductor expansion, not a new physical row restriction. Keep the hypotheses of §7 on the actual labels and assume \(R\le N^{.54}\). The entire character family with \(\xi^4=1\) or \(\xi^6=1\) contributes an arbitrarily inverse-log-small signed error, including with the complete receiver Möbius sign/rank. The generic high-order family is not treated by this argument.

Use §7 with \(\varepsilon_0=.001\). It suffices to consider both-high dyads with \(PQ>N^{.999}\), hence \(R\gg N^{.4995}\), \(AB\ll N^{.081}\), \(G\gg N^{.4185}\), up to harmless dyadic constant factors. If one receiver length \(L_*\) is at least \(N^{.55}\), all fixed bounded-order families are paid: the number of order-dividing-\(k\) characters modulo squarefree \(r\) is at most \(k^{\omega(r)}=N^{o(1)}\). Use the ordinary sieve on the longer side, giving \(\mathcal M_{L_*}\ll N^{o(1)}L_*R\) in these both-high dyads, and the trivial sparse character count on the shorter side \(S_*\), giving \(\mathcal M_{S_*}\ll N^{o(1)}S_*^2\). The product is at most \(N^{2+o(1)}R/L_*\ll N^{1.99+o(1)}\). Thus we may take \(T,U\le N^{.55}\).

**Order dividing four.** At each prime of \(g\) the character has exact order four locally, and the same is true after twisting by the local quadratic character. Fix \(a,b\), with the quadratic twists and coprime masks on them kept exactly in the \(t,u\) arrays. The primitive quartic character family on \(g\) is the pure locally quartic subfamily to which the Gaussian-integer parametrization in §6 of [Gao–Zhao, Quart. J. Math. 63 (2012), Theorem 1.2, arXiv:1101.3646v2](https://arxiv.org/pdf/1101.3646) applies directly (its character square is primitive; no use of a parametrization for a mixed locally quadratic/quartic character is necessary). Their bound \(G^{7/4}+T\), up to arbitrary epsilon powers, applies with the actual squarefree \(t\)-support. Sum over the at most \(N^{.081+o(1)}\) pairs \(a,b\) with \(ab\ll N^{.081}\). The squared mean is
\[
\mathcal M_T\ll N^{.081+O(\epsilon)+o(1)}
\frac{(R^{7/4}+T)T}{R}
\ll T N^{.486+O(\epsilon)+o(1)},
\]
since \(R^{3/4}\le N^{.405}\) and \(T/R\ll N^{.0505}\). The same proof gives \(\mathcal M_U\ll U N^{.486+O(\epsilon)+o(1)}\). The squared Cauchy bound is \(N^{1.972+O(\epsilon)+o(1)}\). Order two is also already priced by §7 since then \(g=1\).

**Order dividing six.** At the common primes \(g\), the only possible local orders are three and six, interchanged by the local quadratic twist. Write \(g=h j\) with the primitive order-three character on \(h\) and the order-six character on \(j\), and split their sizes \(H,J\) dyadically. One of \(H,J\) is at least a constant times \(N^{.20925}\). If it is \(H\), fix \(a,b,j\) and the characters on \(j\); there are \(O(JN^{o(1)})\) choices of the latter pair. Vary \(h\) and its primitive cubic character in \(\mathcal M_T\), using the bound \(H^{5/3}+T\) from [Baier–Young, J. Number Theory 130 (2010), Theorem 1.4, arXiv:0804.2233v4](https://arxiv.org/pdf/0804.2233). The actual masks and fixed characters are independent weights on the squarefree \(t\) array. As \(J/R\ll1/H\), this gives
\[
\mathcal M_T\ll N^{.081+O(\epsilon)+o(1)}T(H^{2/3}+T/H)
\ll T N^{.441+O(\epsilon)+o(1)}
\]
because \(H^{2/3}\le N^{.36}\), \(T/H\ll N^{.34075}\). The ordinary high-conductor bound for the other mean gives \(\mathcal M_U\ll U N^{.54+o(1)}\). The squared product is \(N^{1.981+O(\epsilon)+o(1)}\). If \(J\) is larger than \(H\), use the same cubic large sieve in the \(u\) mean after the quadratic twist, which turns each local order-six character on \(j\) into order three. The same exponents result. No general large sieve for arbitrary mixed order-six characters is assumed.

All margins are strict, absorbing the original subpower rough divisors, conductor partitions and arbitrarily small fixed sieve epsilon. This removes low-order families from the genuine spectral residual to .54 but leaves the unrestricted simultaneous high-conductor character pairing unpriced.


## 9. A stronger general sparse-character deletion by the dual Burgess Gram bound

The preceding specialized cubic/quartic argument can in fact be replaced by a more general sparse-character argument. It proves the deletion of **every fixed bounded-order character family** on all fixed-power proper-source dyads of §7, not just exponent .54.

Here is a convenient form of the needed estimate. Let \(\mathcal F(P)\) be a family of primitive characters to squarefree numerical moduli in \([P,2P]\), with at most \(N^\kappa\) (up to \(N^{o(1)}\)) per individual modulus. For any interval of length \(M\) and arbitrary coefficients \(a_x\) in that interval, and any fixed integer \(s\ge2\),
\[
\sum_{\psi\in\mathcal F(P)}\left|\sum_x a_x\psi(x)\right|^2
\ll N^{O(\epsilon)+o(1)}
\left(M+N^\kappa P^{1+c_s}M^{1-1/s}\right)\sum_x|a_x|^2,\qquad
c_s=\frac{s+1}{2s^2}. \tag{7}
\]
Indeed by duality examine the Gram matrix of the characters on the interval. The diagonal is at most \(M\). For distinct primitive inducing characters \(\psi,\psi'\), the product \(\psi\overline{\psi'}\) is nonprincipal modulo the least common multiple of their two squarefree moduli. Its primitive conductor is squarefree and at most \(4P^2\). Remove any imprimitive coprime mask by ordinary divisor inclusion-exclusion; the number and reciprocal fractional-power costs are \(N^{o(1)}\). The cube-free-conductor Burgess estimate of order \(s\) for that primitive nonprincipal character gives
\[
\left|\sum_{x\ {\rm in\ interval}}\psi(x)\overline{\psi'(x)}\right|
\ll_{s,\epsilon} N^{O(\epsilon)+o(1)}M^{1-1/s}P^{(s+1)/(2s^2)}.
\]
This follows from the usual \(q^{(s+1)/(4s^2)+\epsilon}\) term with \(q\le4P^2\), and remains valid for each divisibility-restricted interval after scaling its endpoints. There are at most \(P N^{\kappa+o(1)}\) entries in a row of the matrix; the absolute row-sum norm and duality give (7). If the original variable support is squarefree, it can be enlarged to all interval integers in this dual nonnegative norm, with no loss of validity. See the primary cube-free Burgess bound recorded in [D. R. Heath-Brown, Burgess's Bounds for Character Sums, equation (1)](https://arxiv.org/pdf/1203.5219); only the standard fixed-order Burgess estimate for a nonprincipal character is used.

Apply this to the projections of the chosen family in (2) onto its primitive inducing characters \((p,\xi_p)\) and \((q,(\xi\chi_r)_q)\). The sparsity hypothesis must hold on **both projected primitive families**. In particular it holds with \(\kappa=0\) for \(\xi\) of order dividing any fixed integer \(k\): its inducing character has order dividing \(k\), and that of its quadratic twist has order dividing \({\rm lcm}(k,2)\), with at most a fixed constant to the power \(\omega(p)\) choices on each squarefree modulus.

Use the actual mask expansions in §3. The \(B/d\) multiplicity for each divisor of the \(b\)-mask is unchanged, and similarly in the other mean. Replacing the standard primitive large sieve there by (7) gives
\[
\mathcal M_T\ll N^{O(\epsilon)+o(1)}T\left(\frac{T}{P}
       +N^\kappa P^{c_s}T^{1-1/s}\right),\quad
\mathcal M_U\ll N^{O(\epsilon)+o(1)}U\left(\frac{U}{Q}
       +N^\kappa Q^{c_s}U^{1-1/s}\right). \tag{8}
\]
All extra reciprocal divisor sums converge by the positive exponents (each already includes \(1/d\) multiplicity and the reciprocal in the coefficient-squared sum); the fixed moment and coprimality costs are as before.

Only the both-high case of §7 remains to be treated. Thus \(p_0\ge\tau/2+O(1/L)\), \(q_0\ge\upsilon/2+O(1/L)\). Multiply the two bounds (8). Taking the two off-diagonal Burgess terms gives the largest relevant squared exponent
\[
2-\frac1s+c_s(p_0+q_0)+2\kappa
\le 2-\frac1s+2c_s\rho+2\kappa.
\]
If only one such term is taken, say on the \(u\)-side, the exponent is
\[
2-\frac1s+\tau/s-p_0+c_s q_0+\kappa
\le 2-\frac1s+c_s\rho+\kappa
\]
because \(s\ge2\) and \(p_0\ge\tau/2\); the reverse case is identical. Both diagonal terms are below the endpoint as in §5. Therefore, if \(R\le N^{1-\delta}\), choose any fixed \(s\ge2\) such that \(1-\delta<s/(s+1)\). Then
\[
\Delta_s=\frac1s-\frac{s+1}{s^2}(1-\delta)>0.
\]
Every family with both projected primitive counts at most \(N^{\kappa+o(1)}\) per modulus and \(2\kappa<\Delta_s\) is paid throughout the actual expansion, including in the both-high case. Choose the arbitrary \(\epsilon\) small after these strict margins. The earlier low and mixed-conductor estimates are unaffected by a restriction to a smaller spectral family, as they bound nonnegative squared means.

In particular all \(\xi\) of any fixed bounded order are removable on the entire fixed-power proper-label source range \([N^\delta,N^{1-\delta}]\), for all \(T,U\ge N^\delta\), with actual full receiver weights still retained. This conclusion strictly subsumes §8 and does not require invoking separate higher-order large sieves. It does **not** remove the abundant primitive high-order character family: arbitrary primitive characters per modulus have cardinality comparable to the modulus, whereas (7) uses actual projected sparsity, not merely a bound on the number of selected full characters at a larger imprimitive modulus. No full source Möbius sign or prime-pair positivity has been proved by this sparse-family deletion.
