# Reintroducing the exact near-half scale in the ordinary fixed-target isolation

GPT and ZL · January 1, 2027 (Round 20). A new unconditional arithmetic reduction. In the [positive ordinary isolation](fixed-even-positive-cutoff-and-literal-modulus-anomaly-20270101.md) the disappearing stripe was previously deleted by an absolute estimate; this note allows it to remain. It is needed to apply the new near-half all-tag comparisons. It does not solve the remaining Type II term there.

## 1. Keep the stripe and use the positive model

Use the ordinary divisor identity of Round 17 with the positive \(u_s(t)\) and true retained hard \(N^\delta\)-rough source t, target-unit t, lower angle and upper bound \(t\le N^\beta\). Retain *every* such t including the near-half stripe. Split at \(t=\sqrt N\); on the lower branch take \(r=t,\ x=q\) prime, on the upper branch \(r=q\) prime, \(x=t\). Since the product \(tq\) lies in a fixed central interval, the short r on both branches is at most \(\sqrt N\), and \(X=N/R\). A fixed constant factor when x is slightly shorter than r is harmless; the numerical comparison uses the exponents and genuine dyad windows. On all retained dyads \(R\) also has a fixed positive lower power. The first mean for the positive target-calibrated model
\[
 B_N(n)=C_N\,\frac{W}{\phi(W)}1_{(n,W)=1},
 \quad W=\prod_{p\le Z_*}p,\quad Z_*=\log L,\quad
 C_N=\prod_{p\mid N,\ p>Z_*}(1-1/p)^{-1}
\]
was proved in Round 17 directly by prime Siegel–Walfisz on \(q\) for each t. It does not need \(R\le N^{1/2-\epsilon}\). Contacts with q dividing N are negligible by the fixed-power range and t or may be omitted on both supported sums. Thus on a hypothetical null prime-pair target the same positive weighted linear excess of size \(\gg\sigma N\) is forced against \(\theta(n)-B_N(n)\), without paying the original stripe loss. The tiny lower-angle, small-factor, and positive-cutoff approximation losses are still paid as in that note.

The original mixed \(\theta\)-Ramanujan variance comparison required some slack below the half-level, so we do not use it here. Instead center the actual short Type I polynomial directly against \(B_N\), using only numerical divisors on both sides.

## 2. Numerical CRT remains valid exactly at the boundary

Use the [Round 17 actual two-output numerical CRT comparison](fixed-even-two-output-numerical-crt-and-vaughan-center-20270101.md) on \(n_1=N-rx,n_2=N-sx\), target-unit x, and the nonnegative deep upper sieve \(U_y(x)\), \(y=N^\gamma\), level \(N^u\). Here \(s\) in a slope pair is an integer slope, not the fixed exponent of the source cutoff. In the asymmetric smooth Vaughan identity of Round 18 take \(V=N^b,b=1/2-\eta,\ a=\eta/2\), h flat below \(N^{a/2}\), and native output floor \(Z_0=\exp(L^{1-\kappa})\). The Type I selected divisor cap including the smooth rough blocker of level \(N^\omega\) is \(D=N^{d_*}\), \(d_*=a+b+\omega<1/2\).

The actual nonzero-mode bound from Round 17 is \(N^{u+o(1)}H_s(D+E)\sqrt{(D+R)(E+R)}\), where \(H_s=O(R/L)\). There is a strict margin relative to the deep critical scale \(\sigma^2XH^2/L\), \(H=R/L\), provided \(\max(2d_*,d_*+\rho)+u<1\), \(\rho=\log R/L\). This remains true for \(\rho=1/2\) when \(\omega,u\ll\eta\); the selected cap for \(B_N\) is only W, polylogarithmic. Therefore all actual Type I–Type I, Type I–\(B_N\), and \(B_N\)–\(B_N\) terms are in the numerical CRT range even at the half level. Diagonal contributions remain negligible by fixed divisor moments since R is a fixed power. The smooth native blocker truncation and selected rough-divisor contact errors are exactly the actual arbitrary-log bounds of Round 17. The true Type I signed harmonic is \(c_{Z_0}=\prod_{p\le Z_0}(1-1/p)^{-1}\), to arbitrary-log error, by the flat smooth cutoff and rough Mertens derivative; thus in the formal local mean it is the normalized mask \(F=c_{Z_0}R_{Z_0}\). No mixed prime BV is being assumed for the near-half slope.

## 3. Compare the local \(F\) and \(B_N\) models at the actual deep scale

Consider paired or mixed normalized output masks \(A,B\in\{F,B_N\}\). Work on x with \((x,NW)=1\). At primes \(p\le Z_*\) the normalized output masks coincide. At p dividing N the target-unit condition on x and slopes makes both outputs p-units; \(C_N\) restores the factor \(p/(p-1)\) in \(B_N\) beyond W, exactly when p lies in the native floor. Terms at p dividing N beyond \(Z_0\) have total relative \(O(L/Z_0)\) and are negligible.

At generic \(p>Z_*\), \(p\nmid Nrs(r-s)\), the two output roots are distinct nonzero classes. If \(i=0,1,2\) output masks are locally active, and the literal long x rough restriction is active, the ratio of their local normalized density to the no-output density is
\[
 \frac{(1-(1+i)/p)(1-1/p)^{-i}}{1-1/p}=1+O(p^{-2}).
\]
If x roughness is not active, the ratio is \((1-i/p)(1-1/p)^{-i}=1+O(p^{-2})\). At a prime dividing rs the differing factors cost only negligible reciprocal mass because the retained slopes are hard \(N^\delta\)-rough. At primes dividing \(r-s\) the repeated output root permits a ratio \(1+O(1/p)\); these errors must be averaged, not bounded by a uniform o(1) for an individual pair.

Let \(J_{BB}\) be the corresponding literal deep \(B_N\)-pair local product. It is at most
\[
 C\,\frac{\sigma^2}{\gamma L}\prod_{\substack{p\mid r-s\\p\nmid N}}(1+C/p).
\]
All normalized pair products \(J_{FF},J_{FB},J_{BF}\) have difference from \(J_{BB}\) bounded by the latter times a constant multiple of
\[
 Z_*^{-1}+
 \sum_{\substack{d>1,\ d\mid r-s\\P^-(d)>Z_*}} C^{\omega(d)}/d
\]
(with the already stated negligible hard-slope and high-N contact errors). This follows by expanding the divergent repeated-root factors at only the exceptional primes and the convergent generic tail. Multiplying by the full repeated-root product gives a divisor sum with at least one prime above \(Z_*\).

Here is its actual averaged bound. For \(d\le R^{1/10}\), fix a true hard rough slope r. If r is not a unit at d, a common p at most the rough floor is impossible, and the remaining large-prime contacts have negligible reciprocal contribution (or apply the upper sieve with the exact local factors). On a reduced progression for the other hard rough s, the true one-root upper sieve, at a fixed sufficiently small positive-power trial floor below \(\delta\), gives
\[
 \#\{s\sim R:\ P^-(s)>N^\delta,\ s\equiv r\pmod d\}
 \ll_\delta R/(\phi(d)L)+R^{1/5}.
\]
The same upper applies if slopes are actual primes (a subset). The Euler harmonic of the repeated-root weights divided by \(\phi(d)\), with at least one marked prime \(>Z_*\), is \(\ll\sum_{p>Z_*}p^{-2}\ll1/Z_*\). The raw remainder has negligible aggregate after the reciprocal/log weights. For \(d>R^{1/10}\), each fixed difference r−s has reciprocal tail bounded by
\(R^{-1/20}\prod_{p\mid r-s}(1+C'/\sqrt p)=R^{-1/20+o(1)}\).
Thus averaged over the *actual* hard rough slopes, all mixed local mismatches are \(O_\delta(\sigma^2 H^2/(\gamma L Z_*))\).

For the upper long sieve instead of literal x roughness, condition on the exact output root exclusions. The remaining x-zero probability at p is 0 at target primes, and otherwise \(1/(p-\nu_p)\) with \(\nu_p\le2\) and the corresponding exact low prime exception. This is uniformly dimension one above \(Z_*\); the small primes already in W are exact. The fundamental lemma for \(U_y\) gives relative \(O(e^{-c u/\gamma})\) against the literal local product, with the same averaged repeated-root factor. This provides the additional averaged error \(O_\delta(\sigma^2 H^2 e^{-cu/\gamma}/(\gamma L))\), without claiming pointwise equality of the numerical and literal measure.

Consequently expansion of the actual variance with the numerical CRT and the signed harmonic gives
\[
 \frac{V_y(T_I-B_N)}{\sigma^2 XH^2/L}
 \ \ll_\delta\ \frac1{\gamma Z_*}
            +\frac{e^{-cu/\gamma}}{\gamma}+o(1).
\]
Here N tends to infinity first, and then \(\gamma\downarrow0\) at fixed other levels. Prime powers are removed at actual negligible cost. By Cauchy on the real long support (prime or hard rough, squared long weight \(O_\delta(X L)\)), this removes the Type I–model difference at the required linear scale. The same argument can use the fixed-power nested output floor of Round 18 with its explicitly nested additional errors; no fixed-floor exact cancellation is claimed. This center uses no \(\theta\)-mixed BV at the half boundary.

## 4. The exact all-tag residual through balance

On squarefree central composites the remaining residual is
\[
 G_{\rm all}(n)=-R_{Z_0}(n)
      \sum_{\substack{q>N^b,\ q\mid n\\q\ {\rm prime}}}
       \log q\,w_h(n/q),
 \qquad w_h(m)=\sum_{d\mid m}\mu(d)h(d).
\]
On a true prime it is zero. Do not use the displayed composite expression for m=1; require it to be a nonunit residual \(m>1\). There are at most two actual tags q and, since each exceeds the h support, their weights are the same complete small-profile sum. Unlike the earlier absolute two-tag deletion (which used a progression margin \(\epsilon\gg\eta\)), the exact all-tag expression is retained here. Its ordinary univariate mean on central intervals is arbitrary-log small relative to N by Type I periodic centering; it can also be seen from the signed m reciprocal harmonic and PNT for each actual q. This establishes a valid source reduction through exact near-half, including both branches. The remaining arithmetic, not a stripe omission, must now be controlled. The next note describes a genuine bounded-rank middle-core reduction on that stripe. No strong Goldbach proof is claimed.