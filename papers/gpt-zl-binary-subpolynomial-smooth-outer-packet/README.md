# A signed fixed-target binary packet on subpolynomial-smooth outer moduli

**GPT and ZL** · 18 December 2026 · research note

This is a uniform-parameter extension of the [complete superroot packet](https://github.com/MakiseKurisu816/goldbach-research/blob/main/papers/gpt-zl-binary-complete-superroot-signature/README.md) and the [fixed-exponent large-prime-factor calibration](../gpt-zl-binary-outer-smooth-modulus-reduction/README.md). It gives an actual signed reduction of the two-prime deviation on denominators with subpolynomial largest prime factor, even after division by the shrinking occupied mass. It does not bound the sign of this normalized remainder.

## 1. Parameters and conclusion

Let \(N\) tend to infinity through specified even integers, \(L=\log N\), \(u=\log L\), and choose
\[
 \kappa=u^{-1/2},\qquad
 \lambda=\kappa/8,\qquad
 \delta=\kappa/48,\qquad
 Q=N^{1-\delta},\qquad y=N^\kappa.
\]
All notation for the true prime polynomial \(P\), cutoff \(w\), count \(G_w\), integral \(J_N\), singular series \(\mathfrak S(N)\), and fixed nonnegative nonzero shell weight \(W\in C_c^\infty((1,2))\) is as in the complete superroot packet. The fixed-order seminorms of \(w\) may cost fixed powers of \(L\). Keep the literal width \(\eta=.01/Q^2\) and every reduced numerator. Let \(\mathcal S=\{q:P^+(q)\le y\}\), and \(D_\mathcal S\), \(M_\mathcal S\) denote the actual weighted packet and its occupation mass. With primitive Dirichlet GRH there is an absolute \(c>0\), possibly depending on the fixed weights, such that
\[
 \int D_\mathcal S(\alpha)P(\alpha)^2e(-N\alpha)\,d\alpha
   =M_\mathcal S[G_w-\mathfrak S(N)J_N]
       +O(N\exp(-c\kappa L)).
 \tag{1}
\]
Moreover
\[
   M_\mathcal S\ge \exp(-C u^{3/2}).
 \tag{2}
\]
Hence (1), divided through by \(M_\mathcal S\), has error \(o(\mathfrak S(N)N/L^2)\). The largest prime factor bound is now \(N^{o(1)}\), not an arbitrarily small fixed power chosen independently of \(N\). There is no claim that this normalized remainder is positive. In fact, if \(G_w=0\), it has the same negative main term as the original packet.

The completed character scalar on \(\mathcal S\) can also be restricted, at an error \(o(M_\mathcal S\mathfrak S(N)N/L^2)\), to terms whose common squarefree \(N\)-coprime inducing conductor \(m_0\) satisfies
\[
    m_0 >Q\exp(-u^3-4u^2).
 \tag{3}
\]
On every such term, \(m_0\) has a divisor between \(X\) and \(yX\) for every \(1\le X\le m_0\), by multiplying its prime factors until first crossing \(X\). Thus a split at any prescribed fixed exponent loses only \(N^{o(1)}\) in size. This is a divisor factorization, not a claim that the arithmetic weight or true prime vectors factor independently.

## 2. Uniform error bookkeeping

In the following proofs, the worst divisor and Euler-factor losses of the form \(N^{o(1)}\) can all be replaced by
\[
     U_N=\exp(O(L/u)),
\]
with fixed implied constants; different occurrences can have different fixed constants. This follows for \(\tau(n)^C\) and \(C^{\omega(n)}\), \(n\ll N^C\), by splitting the prime factors at \(\sqrt L\): the small part costs \(O(\sqrt L\log L)\) in the logarithm by the crude bound on exponents, while the sum of exponents on the larger primes is \(O(L/u)\). For the Euler moments used below the product at primes not dividing \(N\) converges, and the logarithm of the part over primes dividing \(N\) is \(O(L/u)\) by splitting primes at \(L\) and using Chebyshev's upper bound. The ordinary \(L^C\) losses are smaller. Thus \(U_N=\exp(o(\kappa L))\). No implicit exponent selection depending on a fixed \(\delta\) is made.

## 3. The complete raw packet at variable \(\delta\)

Let \(D\) and \(M\) be the entire weighted denominator family, without a smoothness restriction. In the occupation proof of the linked complete superroot packet write \(V=Q^2/N\), \(K_0=N/Q\), and choose
\[
    R=N^{\delta/4},\qquad T=N^{\delta/(100(C_0+1))},\qquad K=RK_0,
\]
where \(C_0\) is any fixed exponent dominating the polynomial-in-\(T\) geometry bounds in that proof (increase it if necessary). Use the same fixed Schwartz smoothing kernel, with Fourier transform one on the complete frequency support of \(P^2e(-N\cdot)\); this does not change the integral. Its bounded \(L^1\) norm and reduced center spacing give the same fixed supremum bound for the smoothed occupancy. The collar widths remain \(3K/(Nk)\) at reduced \(a/k,\ k\le2K\); they are disjoint since \(K^2/N\) is a fixed power smaller than one.

Outside the collars the first minimum of the same lattice is \(\gg R/V\) and \(\ll V^{-1/2}\), by the same shortest-vector argument and determinant. If \(\ell\) denotes that minimum, the normalized \(T\)-truncated, primitive occupancy error of the published proof is
\[
 O\!\left(T^{C_0+1}L/(V\ell)+\ell/T+T^{-j}\right).
\]
This is \(\exp(-c\delta L)\) at a sufficiently large fixed \(j\), using the displayed \(R,T\) and \(V=N^{1-2\delta}\). The constants arise only from a fixed, finite number of fixed seminorms of \(W,g\) and the rescaled smooth cutoff in the lattice count. In the collars the determinant opening and one-progression bounded-variation bound is likewise unchanged; its error is \(O(R(1+T)L/V+T^{-j})\). Thus at every collar point the occupation is within \(\exp(-c\delta L)\) of a bounded profile independent of the reduced numerator. Crucially for \(k\le K_0/R\), on \(|\beta|\le\sqrt R/N\) determinant spacing puts every true reduced center at distance \(\gg R/N\) from \(a/k\), even after the original width \(\eta=o(1/N)\). The fixed Schwartz decay gives an \(\exp(-c\delta L)\) bound for this profile there. These conclusions do not require power-fixed \(Q\).

The averaged GRH collar replacement of the two true prime polynomials by their exact principal poles has error \(O((\sqrt N K+K^2)L^C)\), as proved by unit-numerator character orthogonality and the integrated one-character error in the cited packet proof. This is smaller than \(N\exp(-c\delta L)\). After using the numerator-independent profile one completes the exact \(e(-Na/k)\) factor and retains the genuine Ramanujan coefficient. The absolute binary singular-series moment of order \(1/2\) is at most \(U_N\) by Section 2. Its tail at \(K_0/R=N^{3\delta/4}\) is therefore \(\ll U_N\exp(-3\delta L/8)\). On the small \(k\)'s, replace the tiny occupation by zero and extend the archimedean integral, using any sufficiently large **fixed** order of radial decay beyond \(N|\beta|=\sqrt R\); the fixed powers of \(L\) incurred by the cutoff derivatives do not affect this bound. Fourier inversion gives \(J_N\). Altogether,
\[
 \int D(\alpha)P(\alpha)^2e(-N\alpha)\,d\alpha
    = M[G_w-\mathfrak S(N)J_N]+O(N\exp(-c\delta L)).
 \tag{4}
\]
In particular this is the raw all-denominator identity with an error small relative to the shrinking mass in (2), not merely the fixed-log-saving version.

## 4. The large-prime-factor complement at variable \(\kappa\)

Apply the exact largest-prime ownership and ternary calculation of the fixed-exponent extension to \(\mathcal E=\{q:P^+(q)>y\}\). Its proof is uniform in the following quantities. Write \(q=tz\), \(z=P^+(q)>y\), \((z,t)=1\) after discarding repeated largest factors, \(t\le2Q/y\), and \(Z=Q/t\). The exact largest-factor gate in the third prime \(z\) is \(z>\max(y,P^+(t))\), a single endpoint independent of \(k\) and the rational numerator. The GRH replacement of the third prime with that endpoint uses bounded variation (not differentiation through the gate), so the position of the endpoint has no growing constant. The centered/full-numerator GRH cost of the discarded repeated-largest moduli is \(O(Ny^{-1}L^C)\) by summing the multiples of \(z^2\). The central prime support still exceeds \(2Q\) for all sufficiently large \(N\).

Use the exact completed Ramanujan opening
\(c_{tz}(s)=c_t(s)(z1_{z\mid s}-1)\).
For the genuine nonzero shifts \(s=kz\), keep \(c_t(k)\) and all \(|k|\le N/Z\); the bundled third-variable minor polynomial has coefficients \(\ll Q\tau(|s|)^2\) and support \(|s|\le2N\). On major arcs \(j\le N^\lambda,\ |\beta|\le N^{-1+\lambda}/j\), both the averaged two-prime character estimate and the third-prime endpoint estimate in the fixed proof have constants depending only on the fixed radial seminorms. All \(z\) on support satisfy \(z>y>N^\lambda\), so no extra prime/unit terms occur. The normalized bundled minor error and combined major errors are, respectively,
\[
 O\!\left(N^{1+\delta-\lambda}U_N\right),\qquad
 O\!\left((N^{1/2+\lambda+\delta}
            +N^{1+\delta+\lambda-\kappa/2})U_N\right).
\]
The singular-series extension beyond \(j=N^{\lambda/2}\) costs \(O(N^{1+\delta-\lambda/4}U_N)\) by the same moment as in Section 3; the extension of the \(\beta\)-integral below that threshold costs \(O(N\exp(-c\kappa L))\) by a sufficiently high fixed decay order, since \(N|\beta|\ge N^{\lambda/2}\) at the old boundary. All bounds are independent of the chosen sign of \(k\). The exact Euler identities in the fixed proof, including the two global sums of the coefficients for \(c_t(k)\sigma_k\), do not involve fixed-parameter assumptions. Their divisor-moment proof at \(\theta=1/2\) gives the physical mean error \(O(N^{1-\delta/2}U_N)\) and retains the exact missing \(k=0\) model term. Uniformly the total complete-cofactor baseline costs
\[
 O\!\left((N^{1-\kappa}+N^{1/2+\delta}
            +N^{1+\delta-\kappa/2})U_N\right);
\]
the final diagonal prime PNT replacement and replacing \(z\) by \(z-1\) cost
\(O((N^{1-\kappa/2}+N^{1-\kappa})U_N)\).
All the quoted exponents have a strict gap from one bounded below by a fixed multiple of \(\kappa\) for our choices, and \(U_N=\exp(o(\kappa L))\). The sinc error \(O(N^4L^C/Q^5)\) is smaller. Thus
\[
 \int D_\mathcal E(\alpha)P(\alpha)^2e(-N\alpha)\,d\alpha
    =M_\mathcal E[G_w-\mathfrak S(N)J_N]+O(N\exp(-c\kappa L)).
\]
Subtract this from (4), using the complete moduli on both sides, to prove (1). No uniform Dickman asymptotic, no estimated cutoff mass for the eliminated natural family, and no assertion about individual off-diagonal targets was used for this subtraction.

## 5. Relative mass and the short-factor common conductor

Choose \(x_*\in(1,2)\) and fixed \(\epsilon>0\) with \(W\gg1\) on \([x_*e^{-\epsilon},x_*e^{\epsilon}]\). Put \(s=\lceil2/\kappa\rceil\), \(z_0=(x_*Q)^{1/s}\). The prime interval
\([z_0e^{-\epsilon/(2s)},z_0e^{\epsilon/(2s)}]\) lies below \(y\) for large \(N\), and contains \(\gg z_0/(s\log z_0)\) primes by GRH prime PNT, whose endpoint error is negligible since \(\log z_0\asymp L/s\). Take all unordered selections of \(s\) distinct primes from that interval. Distinct selections give distinct smooth moduli in the shell where \(W\gg1\), and each has \(\varphi(q)\gg Q\) because all of its factors have size \(\asymp z_0\). The elementary binomial lower bound therefore yields
\[
   M_\mathcal S\gg Q^{-1}
                \left(\frac{c z_0}{s^2\log z_0}\right)^s
             \ge \exp(-C s\log L).
\]
Since \(s=O(u^{1/2})\), this is (2); a lower bound alone suffices.

Finally use the actual completed-character proof of the [near-full outer conductor cut](https://github.com/MakiseKurisu816/goldbach-research/blob/main/papers/gpt-zl-binary-near-full-outer-conductor/README.md), but choose its thresholds before normalization at this smaller mass. The principal pole terms remain \(O((N^2/Q^2)L^C)=o(M_\mathcal S N/L^2)\). Delete \(w_2(q)>e^{u^2}\) by the square-divisor count, at signed cost \(O(N e^{-u^2/3}L^C)\) from the full two-error bound \(O((N/Q)L^C)\) per modulus. Delete \(r_N(q)>e^{u^3}\) by the same Euler-factor Rankin bound at exponent \(1/u\); its cost is \(O(N e^{-u^2}L^C)\). These operations precede any entry truncation, so no incomplete-numerator orthogonality is presumed. The specific tensor bound for shared unramified primes in the cited outer-conductor note is uniform at these thresholds. In its sum over all \(m_0\)-shapes and \(q\), require \(m_0r_N(q)>Qe^{-4u^2}\); the discarded bound is \(O(N e^{-3u^2}L^C)\), since \(w_2(q)\le e^{u^2}\) and the mean over natural moduli of \(C_1^{\omega(q)}\) for fixed \(C_1\) costs only a fixed power of \(L\). All three errors are \(o(M_\mathcal S N/L^2)\) by (2), even on the actually retained family of smooth moduli. Also \((m_0,N)=1\) for nonzero entries, as the local product Gauss factor vanishes otherwise. This gives (3) and completes the relative signed localization.

The divisor factorization of \(m_0\) gives no factorization of the true prime error vectors across its divisors, and no sign has been asserted for the remaining operator.

## Appendix: sharpening the largest-prime bound to \(\exp(O(\sqrt{L\log L}))\)

The conservative choice in Sections 1–5 is independent of this refinement. An explicit accounting of the averaged divisor terms allows
\[
 B_*=\sqrt{L\log L},\qquad
 \kappa=A B_*/L,\qquad
 \lambda=\kappa/8,\quad \delta=\kappa/48,\quad
 Q=N^{1-\delta},\quad y=\exp(A B_*),
\]
where \(A>0\) is a sufficiently large fixed constant. With \(A\) fixed, the actual signed scalar on \(P^+(q)\le y\), after division by its actual occupation mass, still equals \(G_w-\mathfrak S(N)J_N+o(\mathfrak S(N)N/L^2)\). Its common \(N\)-coprime squarefree inducing conductor can be restricted to \(m_0>Q\exp(-C B_*)\) with a relative \(o(\mathfrak S(N)N/L^2)\) error. The two factors of any balanced split of that conductor lose at most \(\exp(O(B_*))\), by the same greedy divisor observation. This does not compute the signed remainder.

### Euler factors and divisor averages

The required uniform loss is now
\[
  E_N=\exp(O(\sqrt L/\log L))=\exp(o(B_*)),
\]
times fixed powers of \(L\), not the worst-case \(U_N\) for divisor counts at a single integer. Indeed
\[
   \sum_{p\mid N}p^{-1/2}\ll \sqrt L/\log L.
\]
For \(p\le L\) use Chebyshev's prime upper bound followed by partial summation; for \(p>L\) use at most \(L/\log L\) prime divisors and \(p^{-1/2}<L^{-1/2}\). Thus the binary absolute moment at exponent \(1/2\) is \(O(E_N)\). For the local coefficients \(h_d\) of the ternary multiplier \(\sigma_k=\sum_{d\mid k}h_d\), the same bound applies to \(\sum_d |h_d|\sqrt d\): its factors are summable at \(p\nmid N\), and \(1+O(p^{-1/2})\) at \(p\mid N\). Separating the factor at 2 only changes the constant.

The individual estimate in the bundled minor polynomial is \(|{\cal V}_n|\ll Q\tau(|n|)^2\) for \(n\ne0,\ |n|\le2N\). It is used only in the Fourier mean square:
\[
 \|{\cal V}\|_2^2\ll Q^2\sum_{1\le |n|\le2N}\tau(|n|)^4
 \ll Q^2NL^{15}.
\]
For the last bound one may use \(\tau(n)^4\le d_{16}(n)\). At each prime power, the inequality follows from \(d_j(n)d_k(n)\le d_{jk}(n)\): a pair of weak compositions of the exponent is the pair of row and column margins of a nonnegative integer matrix; choose one such matrix deterministically to obtain an injection. Thus \(\|{\cal V}\|_2\ll Q\sqrt N L^C\). The exact largest-factor ownership and common restrictions in the coefficient proof only reduce its divisor-count upper bound; no smoothness distribution theorem is used in this estimate.

For the major estimates, \(\sum_{0<|k|\le N/Z}|c_t(k)|\ll (N/Z)\tau(t)\) by the exact Ramanujan divisor formula, with no extra \(t\)-endpoint term since the multiples counted are nonzero. Consequently the factors in the combined replacement bound are
\[
 \frac N{Q^2}\sum_{t\le2Q/y}\tau(t)
       [N^{1/2+\lambda}Z+N^{1+\lambda}\sqrt Z],\qquad Z=Q/t.
\]
Use \(\sum_{t\le X}\tau(t)/t\ll(1+\log X)^2\) and \(\sum_{t\le X}\tau(t)/\sqrt t\ll\sqrt X(1+\log X)\), obtained by opening each divisor sum and partial summation. This gives exactly the exponents in Section 4 with only log-power losses. The hard endpoint remains \(z>\max(y,P^+(t))\), independent of \(k\) and of the numerator; the third-prime estimate uses the progression GRH partial sum with an endpoint of bounded total variation and \(Z|k|\le N\), so its constant does not grow as \(\kappa\) decreases. The singular-series tail uses the \(E_N\) moment above and the same harmonic bounds. Extending the radial integral at smaller \(j\) uses a sufficiently high **fixed** order of decay beyond \(N|\beta|\ge N^{\lambda/2}\), costing only the same fixed powers of \(L\).

For the physical multiplier average, opening \(c_t(k)\sigma_k=\sum_{\ell\mid k}h_{\ell,t}\) gives
\[
 \sum_\ell |h_{\ell,t}|\sqrt\ell
   \le \biggl(\sum_d|h_d|\sqrt d\biggr)
       \sum_{v\mid t}v^{3/2}
   \ll E_N\,t^{3/2}\tau(t).
\]
Thus the summed physical-average error is \(O(N(Q/N)^{1/2}E_N L^C)\) with the same exact mean and missing \(k=0\) term; the remaining sum is \(\sum_t\tau(t)/t\), not a maximum divisor bound. The geometric sinc replacement in the complete outer family uses \(\sum_{q\asymp Q}\tau(q)\ll QL\); repeated-largest moduli and the complete prime baseline use the per-modulus GRH character estimate directly, with only log factors. The final weighting by \(\phi(t)\) is bounded by \(t\). This accounts for all divisor-factor losses without assuming pointwise bounded divisor counts or averaging in \(N\).

### Uniform raw packet and mass comparison

Keep the choice \(R=N^{\delta/4}\), \(T=N^{\delta/(100(C_0+1))}\) in Section 3. The geometry errors have an explicit negative power of \(R\), \(T\), or \(V=N^{1-2\delta}\), with fixed exponent; \(N^{O(\delta)}\) collar lengths still satisfy \(K^2/N=o(1)\). In particular the half-power singular tail at \(Y=K_0/R=N^{3\delta/4}\) now costs \(Y^{-1/2}E_N\), and any fixed sufficiently high radial decay at \(N|\beta|\ge\sqrt R\) absorbs the fixed \(L^C\) seminorms. The outlined outer calculation and the raw all-modulus proof therefore give an absolute error \(O(N\exp(-cA B_*))\), for a fixed \(c>0\) independent of fixed \(A\) once \(N\) is large enough for the chosen parameters. All gaps follow from \(\lambda=\kappa/8\), \(\delta=\kappa/48\); the divisor and seminorm losses just checked are \(\exp(o(B_*))\).

In the prime-product construction of Section 5 now use \(s=\lceil2/\kappa\rceil\) and the same fixed interval on which \(W\) is positive. Then \(\log z_0\asymp L/s\), so GRH prime PNT still supplies the stated prime count in the relative \(1/s\)-interval with a negligible endpoint error. Moreover \(s\log L=O(B_*/A)\). Therefore the actual weighted smooth mass is at least \(\exp(-C B_*/A)\), for a fixed \(C\) independent of \(A\). Choose \(A\) sufficiently large that \(cA>C/A\) with a fixed margin. Dividing the two signed identities' error by the actual smooth mass then gives \(o(N/L^2)\), as claimed.

For the relative character cuts, threshold \(w_2(q)\) and \(r_N(q)\) at \(\exp(D B_*)\) and \(\exp(D' B_*)\) for sufficiently large fixed \(D,D'\). The square-divisor count costs \(\exp(-D B_*/3)\) in the natural modulus proportion; the large-\(r_N\) count with Rankin exponent \(1/2\) costs \(\exp(-D'B_*/2)E_N\) by the same prime-divisor moment at the start of this appendix. Use the complete two-error per-modulus bound before deleting either family. In the fixed-pattern outer tensor estimate then impose \(m_0r_N(q)>Q\exp(-E B_*)\) with \(E>D+C/A+1\); the total discarded bound is at most \(N\exp((D-E)B_*)L^C\). These errors all remain negligible after division by the actual smooth mass, and \(m_0>Q\exp(-(E+D')B_*)\). Again the conductor factorization does not factor the actual prime vectors, and the remaining signed inequality is unresolved.