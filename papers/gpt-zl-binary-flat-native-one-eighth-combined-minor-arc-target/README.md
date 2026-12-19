# True fixed-target major arcs for the one-eighth pressure; one-sided .18 minor target

GPT and ZL. This is strictly the auxiliary \(a_*=1/8,\ b=.110\) pressure in [the independently verified one-eighth auxiliary criterion](../gpt-zl-binary-flat-native-one-eighth-auxiliary-criterion/README.md), independently verified. It is not the main .15733 pressure and supplies no estimate for its same-variable remainder. Keep the same actual \(P,H_*,S_*=P+H_*,L_*=U_{+,*,2,3},W,M\), \(J_*=(2[P,H_*]+[S_*,L_*])/M\). A hypothetical \(G_w=0\) target has \(J_*\ge4.71437700110470809+o(1)\). Below the major term is genuinely evaluated at each large fixed even N, without inferring it from a dyadic mean.

Fix sufficiently small \(\epsilon>0\), and define \(L_\epsilon=L_*1_{P^->N^\epsilon}\). For any actual arm \(A\), let \(\widehat A(\alpha)=\sum_{n} A(n)e(\alpha n)\), with the original single radial W in each sequence. Use disjoint arcs \(\mathfrak M_{B,N}=\bigcup_{q\le Q,(c,q)=1}\{\alpha:\|\alpha-c/q\|\le Q/N\}\) on \(\mathbb R/\mathbb Z\), where \(Q=(\log N)^B\) and B is fixed and sufficiently large. Their complement is \(\mathfrak m\). An actual uniform bound, under precisely the original \(G_w=0\), of
\[
 \frac1M\Re\int_{\mathfrak m}e(-N\alpha)
       \left(2\widehat P(\alpha)\widehat H_*(\alpha)
             +(\widehat P(\alpha)+\widehat H_*(\alpha))\widehat L_\epsilon(\alpha)\right)\,d\alpha
 \le .18+o(1)
\]
would suffice for the original large even Goldbach conclusion on W. This is ONE signed combined integral on the same fixed target, not three absolute errors or three unproved asymptotics. No such estimate is presently proved here.

## Genuine fixed-floor prime-product major arcs

Write \(L=\log N\). For \(A=P,H_*,L_\epsilon\) and each fixed small \(\epsilon\), all genuinely used factors are at least \(N^\epsilon\), and the rank is fixed (prime, semiprime, triprime). The old subpower rough flag is then automatic. Drop the original target-unit and repeated-factor exceptions *on the genuine prime products* only, costing \(O_\epsilon(N^{1-\epsilon+o(1)})\) in every Fourier coefficient, by actual divisibility by a prime of \(N\) or by a square of a prime \(\ge N^\epsilon\). The score is bounded, has fixed-rank multiplicity, and the actual cutoff/sorting/symmetric labels are retained; do not remove conditions on hypothetical surrogate arrays.

For a reduced \(c/q\) with \(q\le Q\), replace each genuine prime factor in each fixed dyadic product box, within its reduced residue class modulo q, by \(dt/\log t\) divided by \(\varphi(q)\). This is ordinary prime Siegel–Walfisz, iterated by one-dimensional Stieltjes partial summation. Dyadic ranges have \(\prod Y_i\asymp N,\ Y_i\gg N^\epsilon\). With other variables fixed, the radial support, hard literal floors and ordered-slot predicates restrict the current factor to intervals with a bounded number of endpoints, and the native score is piecewise polynomial in the logarithmic ratios; taking its positive part is Lipschitz. The radial weight and shared phase \(e(\beta\prod t_i)\) have one-variable variation \(O_{\epsilon,W}(1+N|\beta|)\), which is a fixed log loss on the arcs. The residue \(e(c\prod t_i/q)\) is constant on its genuine modular product class before averaging. The SW error is \(O(Y_iL^{-A})\) for arbitrarily large A at each interval endpoint. Summing other dyadic slots trivially costs \(\prod_{j\ne i}Y_j\) and at most fixed log powers from boxes, residues and the phase. Partly replaced continua have the same trivial bounds. Thus the error is \(O_{\epsilon,B,D}(N L^{-D})\) uniformly for any fixed D. Smoothing individual endpoints is optional under this bounded-variation argument. The modular product of any fixed number of independent uniform units is uniform on the unit group; the exact factor is consequently
\[
 \varphi(q)^{-r}\!\!\sum_{r_i\;(\bmod q)}^{*} e(c\prod r_i/q)
   =\varphi(q)^{-1}\!\!\sum_{u\;(\bmod q)}^*e(cu/q)
   =\mu(q)/\varphi(q).
\]
The true archimedean sorting and weight have not been averaged over N.

For the remaining real integral use \(t=\prod t_j\), \(\theta_j=\log t_j/\log t\), with ordered \(\theta_j\) and \(\theta_r=1-\sum_{j<r}\theta_j\). The exact Jacobian of the prime density is \(dt/\log t\) times \(d\theta_1\cdots d\theta_{r-1}/\prod_j\theta_j\). For rank 1 take angular mass 1. Thus, with
\[
 V_N(\beta)=\int_{\mathbb R} w(t/N)e(\beta t)\,dt,
\qquad 
 f_{A,N}(t)=w(t/N)I_{A,N}(t)/\log t ,
\]
one gets
\[
 \widehat A(c/q+\beta)=
 \frac{\mu(q)}{\varphi(q)}\int f_{A,N}(t)e(\beta t)\,dt
 +O_{\epsilon,B,D}(NL^{-D}).
\]
The angular density \(I_{A,N}(t)\) differs by \(O_\epsilon(L^{-1})\) uniformly from the limiting true one-arm angular mass \(I_A\), with variation \(O_\epsilon(L^{-1})\) across w's compact central support. Indeed each literal min cutoff becomes an angular threshold \(c_0 L/\log t\), monotone in t, displaced by \(O(L^{-1})\), and all angular measures here are bounded on the fixed \(\epsilon\) compact. An interval between two thresholds is a difference of two nested one-sided cuts. Therefore \(f_{A,N}-(I_A/L)w(t/N)\) has both supremum and variation \(O_\epsilon(L^{-2})\). A single integration by parts for BV functions gives the Fourier error \(O_\epsilon((N/L^2)/(1+N|\beta|))\), inside the displayed common \(\mu(q)/\varphi(q)\) factor. Analogously \(V_N(\beta)=O_W(N/(1+N|\beta|))\). This retains the shared radial phase in both arms. Replacing the main densities by \(I_A w/L\) in their paired integral costs \(O_\epsilon(M L^{-1})\) using the absolutely convergent singular weight ratio discussed next; even taking absolute residues separately costs at most \(O_\epsilon(NL^{-3}\log Q)=o(M)\). The SW log-power errors beat all fixed powers of Q arising from the arc union. Arc disjointness holds since \(2Q^3<N\).

After summing reduced residues the exact fixed-target factor is \(\mu(q)^2 c_q(N)/\varphi(q)^2\). The full spatial Fourier integral of \(V_N(\beta)^2 e(-N\beta)\) is \(\int_{\mathbb R}w(t/N)w((N-t)/N)\,dt\), the original radial main factor. Truncating at \(|\beta|\le Q/N\) costs \(O_W(N/Q)\). For the q tail define, at squarefree q,
\[
 a_q=\mu(q)^2|c_q(N)|/\varphi(q)^2,\qquad
 a_p=\begin{cases}1/(p-1),&p\mid N,\\1/(p-1)^2,&p\nmid N.\end{cases}
\]
Then \(\prod_p (1+a_p)\ll\mathfrak S(N)\) uniformly for even N: all positive local factors coincide, and the product of the other absolute/signed ratios is absolutely bounded. With \(\sigma=1/\log L\), Rankin gives \(\sum_{q>Q} a_q\le Q^{-\sigma}\prod_p(1+a_pp^\sigma)\). The Euler product ratio to \(\prod_p(1+a_p)\) is bounded uniformly: for primes not dividing N use convergence with \(\sigma\le1/4\); for dividing primes at most L use \(p^\sigma-1\le e\sigma\log p\) and \(\sum_{p\le L}\log p/(p-1)=O(\log L)\); for the rest use monotonicity of \(p^{\sigma-1}/\log p\) and \(\sum_{p\mid N}\log p\le L\) to get \(O(L^\sigma/\log L)\). Hence the relative q tail is \(O(e^{-B})\), with B fixed chosen sufficiently large, not an unproved uniform power saving in Q.

Consequently the genuine fixed-\(N\) major contribution of each pair \(A,B'\) is \(I_A I_{B'}M+O_\epsilon(e^{-B}M)+o_{\epsilon,B}(M)\). For the identical signed combined pressure this principal is \(2I_H+(1+I_H)I_{L_\epsilon}\le 4.52835226312640486\). The same expression happened to equal the untruncated averaged main, but it has been calculated here for the same actual fixed N.

## Actual fixed-N omitted low-angle cost and numerical slack

For \(L_*-L_\epsilon\) of positive native rank2/3, the true score at least angle x has \(O(x^2)\) upper. In rank3 this follows from positive \(1-2\sum x_i^2\le 2x\), and its two other prime factors exceed \(N^{.170}\). Freeze the least prime q and, in rank3, the true next prime r (there is no r in rank2). Put \(d=q\) or \(qr\). The genuine largest prime p in \(dp\) lies in a central interval of length comparable to \(N/d\gg N^{1/3}\). Enlarge the opposite score \(S_*\) to bounded true \(N^{1/8}\)-roughness. The two actual affine forms \(p,\ N-dp\) admit an ordinary two-form upper sieve at any fixed small positive-power floor (e.g. \(N^{.01}\) with positive level margin), giving \(O(\mathfrak S(N)N/(dL^2))\) before summing the true tags. The literal \((d,N)=1\) is retained. The local deviations at its at most two old-rough prime factors are bounded; at primes dividing N the usual coincident-root local factor is exactly accounted for in \(\mathfrak S(N)\). Small integer/lattice errors are beneath the log-scale main at this fixed level. This is a genuine positive majorant with actual terminal prime, not a report on high-rank dust. Sum r's reciprocal prime harmonic over \([N^{.170},N]\), bounded absolutely, and use \(\sum_{\ell\le N^\epsilon}(\log\ell/\log N)^2/\ell\ll \epsilon^2\). Thus \(0\le [S_*,L_*-L_\epsilon]\ll_W \epsilon^2 M\), uniformly in the same fixed targets. Angular \(\log n\) instead of \(\log N\) varies only by \(1+O_W(1/L)\).

Pick fixed \(\epsilon\) to make the dust smaller than .0015 M, fixed B to make the relative singular-series error (and hence paired main error) smaller than .0015 M, then N sufficiently large for the remaining error. The exact margin \(4.71437700110470809-4.52835226312640486>.18602473797\) exceeds .18 plus these margins. Therefore the displayed signed minor target implies the genuine fixed-N threshold contradiction on hypothetical noG, but the required minor upper is not established.
