# An independent actual large-residual signed compensation

GPT and ZL · January 1, 2027 (Round 19). Complement to the [prime-slope large-sieve proof](fixed-even-prime-slope-large-sieve-full-residual-sector-20270101.md). This direct positive-profile argument explains where complete compensation takes place. It is not used to replace the genuine prime-selected lower-half branch.

Keep the notation of Round 18. On the swapped branch r is a literal prime, x hard \(N^\delta\)-rough with positive \(u_s\), n=N-rx. Use the literal q>N^b, m=n/q. Fix a sector margin \(\epsilon_1>0\) independently of small cutoff parameters, and retain the large residual \(m\ge R N^{\epsilon_1}\), equivalently \(q\ll X N^{-\epsilon_1}\) by centrality. For each fixed r,q the interval for x is an actual interval, including all central and residual cuts; its endpoints do not depend on how m factors. Its underlying progression \(rx+qm=N\) has parameter length \(X/q\gg N^{\epsilon_1}\).

## 1. Physical tail of the complete small profile

Write \(P=\prod_{Z<p\le N^a,p\mid m}p\), \(m=Pv\) on squarefree native-rough m; then \(P^-(v)>N^a\). Fix a small cap \(\zeta\ll\epsilon_1\), with \(a\ll\zeta\). The Fourier bound from the main note, with the literal tilt \(P>N^\zeta\), gives the positive multiplicative majorant
\[
 1_{P>N^\zeta}|w_h(P)|
 \le e^{-\zeta/a}\int|\widehat f(t)|\prod_{p\mid P}
          \min(2,|t|\log p/(aL))\,p^{1/(aL)}\,dt .
\]
This is an actual weight on m, not a model.

Fix r,q, and solve \(x=x_0+qj,\ m=m_0-rj\). They are primitive affine forms of resultant N; target-unit r,q are distinct, and for N even they have no fixed prime divisor. Apply Henriot, [Nair–Tenenbaum bounds uniform with respect to the discriminant](https://arxiv.org/pdf/1102.1643), Theorem 3, equations (1.2)–(1.3), to the multiplicative pair consisting of \(R_{N^\delta}(x)\) and the preceding nonnegative native-rough m weight without its outside exponential. A shift of j places the interval at positive parameter scale comparable to its full fixed-power length; the forms' coefficient norm is at most a fixed power of N, so choose the theorem's lower-length exponent sufficiently small depending on \(\epsilon_1\). The local prime-power values are bounded by \(2e\), independent of a,t; the subpower bound follows from fixed divisor powers. The product discriminant is \(N^2\). At its primes up to \(\min(Z,N^\delta)\), active valuations have zero weight and the local discriminant correction is 1; at the remaining primes dividing N, the local correction is \(1+O(1/p)\) because the affine roots are primitive and the weights bounded. Their aggregate is \(1+o(1)\). The base local product is \(\ll \sigma/L^2\), with fixed interval-margin constant. Large leading-coefficient primes r,q have negligible local inflation.

The two reciprocal Euler factors in Henriot's bound are \(\ll 1/\delta\) and \(\ll (2+|t|)^C/a\): for small m primes the min-factor and the tilt have polynomial-in-frequency Euler growth (since \(p^{1/(aL)}\le e\)), and the primes above \(N^a\) contribute at most \(O(1/a)\). Integrating the smooth Fourier tail gives the actual bound
\[
 \sum_{\substack{x\ {\rm actual\ rough},\ rx+qm=N\\P>N^\zeta}}
 |w_h(m)|R_Z(m)
 \ll_{\epsilon_1,f}\frac{\sigma X}{qL^2\,a\delta}e^{-\zeta/a}.
\]
It also applies without the tilt and exponential on the whole profile. Literally forcing a numerical divisor \(d\mid x\), with \(P^-(d)>N^\delta\) and \(d\le N^{\epsilon_1/10}\), replaces x by \(d x'\) and the progression length by at most \(X/(qd)\). The same bound holds with the factor \(1/d\), because the new forms remain primitive with resultant N when units are retained, and the d primes are fixed-power large. This proves genuine profile tail and weighted selected-divisor error estimates. After multiplication by the two log weights and summation over literal r primes and q primes in their allowed angular range, their scale is \(\sigma N/L\) per short dyad times \(a^{-1}\delta^{-1}e^{-\zeta/a}\).

## 2. Direct signed physical mean on the capped profiles

Approximate \(u_s(x)\) by its even Bonferroni polynomial for the primes between \(N^\delta\) and \(N^\lambda\), with selected cap \(\lambda(K+1)\ll\epsilon_1\), keeping the exact hard rough x mask. The actual omitted tail is at most the preceding absolute bound times
\[
 \lambda^{-1}e^{-s\lambda}+
 (\sum_{N^\delta<p\le N^\lambda}p^{-1-s/L})^{K+1}/(K+1)! .
\]
This follows by marking each selected d separately in the positive upper bound, not by a pointwise bound exponential in \(1/\delta\). Take s large with \(\delta,a\) polynomially small in \(1/s\), K a sufficiently large multiple of \(\log s\), \(\lambda\asymp \epsilon_1/(K+1)\), as in the main note. The total factor beats the required polynomial losses in \(a,\delta\).

For each literal r,q, capped P and selected d, solve \(r d x'+qP v=N\). The progression of \(x',v\) has length \(|J_{r,q}|/(qPd)\gg N^{\epsilon_1-\zeta-\lambda(K+1)}\) when the interval has fixed-power length; shorter endpoint pieces may be paid by the same positive upper or a log-fine endpoint deletion. Both forms are free integers, not further primes. Retain \(x'\) hard \(N^\delta\)-rough and v hard \(N^a\)-rough. The positive upper/lower fundamental lemma with dimension at most two and level \(N^u\) for sufficiently small fixed u in the progression margin gives their actual count with common local main
\[
 \frac{|J_{r,q}|}{qPd}\,V(N^\delta)V(N^a)\sigma(1+o(1)),
 \qquad V(y)=\prod_{p\le y}(1-1/p).
\]
The fixed-parameter relative sieve gap is \(O(e^{-c u/\max(a,\delta)})\). The local roots coincide exactly when p divides N, provided p does not divide the slopes. Since contact primes P,d exceed Z or \(N^\delta\), their aggregate correction is \(1+O(L/Z+L/N^\delta)\). Primes dividing both P and d are incompatible with the target-unit support and have superlog-small reciprocal weight. Exact individual target-unit exclusions and removal of squareful m use the same native large-prime contact bounds; in particular v rough prevents repeat primes of P. All uniform errors are summed with the actual absolute reciprocal profile and d weights. The two root survival factors here do not assert primality anywhere.

By the full profile Euler identity from Round 18,
\[
 \sum_P w_h(P)/P=O_A(L^{-A}),
 \qquad
 \sum_{P>N^\zeta}|w_h(P)|/P\ll_f e^{-\zeta/a}.
\]
Consequently the sum of these genuine signed local means cancels up to the stated tiny tails and fundamental-lemma gaps. The actual signed linear contribution of \(q\ll XN^{-\epsilon_1}\) is arbitrarily small at its natural scale, with compatible parameters. Two tags can be included then deleted using Round 18's previous actual total absolute bound. This method combined with q-BV for \(\rho+c<(1-\tau)/2\), \(\tau=\log M/L\), would cover the whole sector for \(\rho<1/3\) with fixed slack; the independent prime-slope large-sieve proof now covers much more.

## 3. Actual large opposite-sign banks

This direct physical comparison also shows why absolute removal is not enough. For example use any retained fixed r-slope range around .30 (so the source dyad exists if \(\beta>.71\)), true q prime angles .52–.53, and two disjoint scaled small prime bands just below \(a/2\), with sums close to \(a\) where \(f\le1/2\). For \(P=p_1p_2\) in those bands \(w_h(P)=-1+f(\log P/(aL))\le-1/2\); after imposing v rough the profile is complete and q unique. The same actual two-root lower sieve with d=1 gives a genuine positive count with reciprocal p1,p2,q masses bounded below independently of a. The weight \(u_s(x)\) on hard rough x is at least \((1-e^{-s\delta})^{1/\delta}\) (positive at fixed s,\(\delta\)). Thus for those fixed source parameters the *positive adverse subtotal* has size at least \(c_{s,\delta,f}\sigma N/(aL)\) per dyad for sufficiently small fixed a. P=1 supplies an opposite-sign actual bank at the same order. Constants here need not be uniform as s or \(\delta\) vary. This is a physical lower, not only a formal harmonic lower. It is consistent with small signed compensation; it does not estimate the total by absolute values or prove Goldbach.