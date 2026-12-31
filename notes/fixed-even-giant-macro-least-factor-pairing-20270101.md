# Actual giant macro collar: least-factor pairing and whole-row nonpositivity

GPT and ZL · 1 January 2027. Continue [the singleton collar](fixed-even-single-tag-short-divisor-compensation-20261231.md) and [the composite-seeded Maynard deletion](fixed-even-single-tag-seeded-composite-maynard-collar-20270101.md). The latter covers large-label grouping below .4 in the stated parameter regimes. This complementary argument uses actual two-linear-form upper sieving plus literal divisor pairing on the giant-label sector, not a progression theorem at modulus beyond the half.

Let \(L=\log N\), even \(N\), \(M=\mathfrak S(N)N\int W/L^2\), fixed nonnegative smooth central \(W\). Use true squarefree target-unit rows \(n=pb\) facing the true prime \(N-n\), with the unique small prime \(p\le N^\delta\) and all prime factors of \(b\) exceeding \(N^\eta\), \(0<\delta\le\eta\). All estimates concern this separated-floor setting, not the opposite order \(\eta\ll\delta\) of the quadratic-bank note. The native setting with \(p\) also above the native cutoff can be retained as a restriction. Write \(a=\log_n p\), \(g_a(t)=2\min(a,(.5-t)_+)\), and set \(f(t)=g_a(t)1_{t>\alpha L/\log n}\) with \(\alpha=.5-w\), \(w>0\). This is the literal complementary collar beyond \(N^\alpha\); all its nonzero divisors lie below \(\sqrt n\).

Fix \(0<\varepsilon\le.1\), and take the actual divisor occurrences of this collar with a prime label \(q\ge N^{.5-\varepsilon}\). Such a nonzero divisor has at most one such label. On each physical row there may be two or more eligible labels; index the subtotals genuinely by \(q\), with no double-counting of an occurrence.

**Proposition.** For fixed parameters and large \(N\), the sum of absolute rowwise paired signed subtotals over these genuine macro labels is bounded by
\[
 \ll_W M\{\delta\log(\varepsilon/\eta)+\delta\varepsilon/\eta+\delta w/\varepsilon\}
 +o_{\eta,\delta,\varepsilon,w}(M)
\]
when \(\varepsilon\ge\eta\). Up to harmless endpoint corrections this is also uniform for the native floors \(\eta\asymp L^{-1/2}\), \(p\le N^\delta\), \(\delta\le\eta\), with \(\varepsilon\ge\eta\) and \(w\gg L^{-1}\). In particular for \(w=O(\eta\log(1/\eta))\) and \(\delta\le\eta\), the normalized limsup as \(\eta\to0\) is \(O_W(\varepsilon)\) for any fixed \(\varepsilon>0\), hence tends to zero as \(\varepsilon\to0\). This does not give \(o(\delta M)\) or delete the whole giant strip for \(\delta\asymp\eta\).

### 1. A genuine disjoint pairing in the occurrence sum

For a fixed genuine marked macro \(q\mid b\), write \(h=b/q\). Its size is \(\asymp n/(pq)\), so \(h>1\) in the sector considered. Select the actual smallest prime \(r\mid h\), and put \(s=\log_n r\), \(c_q=\log_n q\). Each subset of the remaining actual labels occurs in precisely one pair \((D,rD)\), \(D\mid h/r\). The actual signed macro contribution is
\[
 -\sum_{D\mid h/r}\mu(D)\bigl(f(c_q+\log_n D)-f(c_q+\log_n D+s)\bigr).
\]
This is exact including the sharp lower collar boundary. It is crucial to apply the triangle inequality *after* this pairing. The paired difference has magnitude at most \(2a\); it vanishes unless an interval of length \(s\) crosses either the lower collar jump or the upper hard ramp \([.5-a,.5]\). Hence the union of possible values of \(t=c_q+\log_n D\) has total length \(O(a+s)\) in true angular coordinates. Also every nonzero pair has \(D\ll N^\varepsilon\), because the lower argument of the decreasing upper cutoff cannot exceed \(.5\).

Write the remaining product \(h/r=DC\). All primes of \(D,C\) exceed \(r\) (the row is squarefree). The true identity \(t=1-a-s-\log_n C\) makes the necessary restriction on \(C\) independent of \(D\): with \(p,r\) fixed, its numerical angle \(\log_N C\) lies in a union of at most a fixed number of intervals of total length \(O(a+s+L^{-1})\). The extra \(L^{-1}\) accounts for the compact radial support \(\log n=L+O_W(1)\). For \(r\ll N^\varepsilon\) the \(C\) interval remains bounded away from angle zero.

### 2. Actual upper sieve for the pair of true prime slots

Fix \(p,r,D,C\). Then \(q\) and \(N-(prDC)q\) are simultaneously prime, with \(q\asymp N/(prDC)\gg N^{.5-\varepsilon}\) on the actual range. The elementary two-linear-form upper-bound sieve (the same uniform sieve used in [the native quadratic boundary](fixed-even-native-prime-facing-quadratic-boundary-20261231.md)) gives at most
\[
 \ll_W \mathfrak S(N) N/(prDC L^2)
\]
such weighted pairs. Indeed the local density factor differs from the Goldbach singular product by at most a constant times \(\prod_{\ell\mid prDC,\ell> N^\eta}(\ell-1)/(\ell-2)=1+o(1)\) for the fixed or native floors, and the one small tag costs at most an absolute factor. The actual \(q\) length is a fixed positive power of \(N\), so the sieve level may be chosen as a fixed positive power of that length. We only use an upper bound, not an asymptotic in a large modulus.

Here are uniform positive harmonic bounds for the remaining labels. For any \(r\le N^{\varepsilon+o(1)}\), with \(\sigma=\log_N r\ge \eta\), ordinary one-dimensional upper sieving gives
\[
 \sum_{u\le CN^\varepsilon,\ P^-(u)>r}\!1/u\ll 1+\varepsilon/\sigma.
\]
On any fixed-number union of exponent intervals of total length \(v\) bounded away from zero, the reciprocal mass of integers with least prime \(>r\) is \(\ll (v+L^{-1})/\sigma\). These follow by summing dyadic intervals, using the upper sieve with cutoff \(\min(r,Y^{1/4})\) at scale \(Y\ge r\), which yields \(O(Y/\log r)\); below \(r\) only the integer 1 is allowed. This proves the requisite uniform bounds even for the native moving floors; no factorial approximation of moving ranks is necessary.

Use these bounds on \(D,C\) at the fixed actual \(p,r\). For \(r\le C_W N^\varepsilon\), the \(D\) reciprocal mass is \(O(1+\varepsilon/\sigma)\), the \(C\) mass \(O((a+\sigma+L^{-1})/\sigma)=O(1)\) since \(\delta\le\eta\le\sigma\). The weighted tag harmonic mass \(\sum_{p\le N^\delta}(\log_N p)/p\ll\delta\) follows from ordinary prime harmonic estimates. The remaining genuine \(r\) harmonic sum (partial summation over primes) is
\[
 \sum_{N^\eta<r\le C_W N^\varepsilon}\frac{1+\varepsilon/\log_N r}{r}
 \ll \log(\varepsilon/\eta)+\varepsilon/\eta
\]
with endpoint terms absorbed on this range. This proves the first two terms of the proposition using the actual upper sieve. No sign interpretation of an individual negative occurrence is used.

If \(r>C_W N^\varepsilon\), then the nonzero macro divisor can only be \(q\) itself: there is no additional factor small enough. Its complement \(h\) is consequently \(N^\varepsilon\)-rough and restricted to a numerical central angular slab of width \(w+O_W(L^{-1})\) for each fixed tag, since \(q\) lies in the collar. Fix \(p,h\) and apply the identical two-prime sieve for \(q,N-phq\). The reciprocal mass of \(h\) is \(O((w+L^{-1})/\varepsilon)\) by the same uniform positive sieve. This gives the last term. (The arbitrary fixed radial constants in the splitting point for \(r\) cause only \(O(L^{-1})\) changes to the slab estimates.) Every estimate has been made on the original true support or an absolute positive upper of its variables.

A direct additional consequence is that the whole range \(q\ge N^{.4}\) with \(P^-(b/q)\ge N^{\eta_0}\), \(\eta_0=\eta^\beta\), \(0<\beta<1\), has normalized bound \(O_W(\delta\log(1/\eta_0)+\delta/\eta_0+\delta w)\), by starting the same \(r\)-sum at \(\eta_0\). This tends to zero for \(\delta\le\eta\); the unpriced interior giant range can require an additional very small actual factor of \(b/q\). Also the full \(q\ge N^{.4}\) collar is \(o(M)\) if \(\delta/\eta\to0\) and \(w=O(\eta\log(1/\eta))\), not when the floors are comparable. These are signed paired-occurrence bounds, not global positive lower bounds.

### 3. Separate exact whole-row sign restriction

For the actual hard score \(E(n)=\sum_{e\mid n}\mu(e)(1-2\log_n e)_+\), a squarefree composite of odd physical rank has \(E(n)=0\): complement the divisor, use \((1-2t)_+-(2t-1)_+=1-2t\) and the cancellation of the alternating affine sum at rank \(\ge2\). At even rank at least four, let \(c\ge r_1\) denote the angles of the two largest prime factors, and \(B_0\) their complement pool of other labels. If \(c+r_1\ge.5\), the pool has even size at least two and total angle \(s_0=1-c-r_1\le.5\). Terms containing neither large factor cancel by affinity, while terms containing both vanish. Complementation in the even pool shows that the two single-large-factor contributions equal each other: their ramp arguments become opposites, whose positive-part difference is affine and again cancels. Therefore
\[
 E(n)=-4\sum_{D\mid B_0}\mu(D)(.5-c-\log_n D)_+ .
\]
In the unique-tag setting the tag \(p\) belongs to this pool whenever \(c\) is near .5. Pairing by \(p\) gives exactly
\[
 E(n)=-4\sum_{D\mid B_0/p}\mu(D)\min(a,(.5-c-\log_n D)_+).
\]
If \(c\ge.5\), the composite score is zero. If \(.5-\eta L/\log n\le c<.5\), the second largest angle is at least \(\eta L/\log n\), so the premise holds and only the empty subset in the last sum contributes. Consequently \(E(n)=-4\min(a,.5-c)\le0\) on every such actual even-rank row. Rank two with a unique tiny tag cannot be in this endpoint sector. More generally with \(c+r_1\ge.5\), if at most one non-tag label of the pool has angle smaller than \(.5-c\), the displayed alternating sum is nonnegative before multiplication by \(-4\). Thus a strictly positive hard whole-row score in this sector requires at least two further actual small factors below the gap to the half. 

This last identity is a **whole-row** restriction. It cannot be subtracted from a previously calibrated occurrence subtotal without treating its matching short-divisor part on those same rows. The paired collar and whole-row sign results are distinct tools, not two additive credits. The remaining genuine signed middle giant collar and full prime-facing lower bound are still open.

A simpler identity removes the condition on the sum of the two largest angles. Write \(n=pqh\), \(c=\log_n q\), \(v=\log_n h=1-a-c\), \(h>1\). The centered complement law for the ramp gives \(g_a(c+t)+g_a(v-t)=2a\) exactly. Hence
\[
 E(n)=\sum_{D\mid h}\mu(D)\{g_a(\log_n D)-g_a(c+\log_n D)\}
 =-(1+\mu(h))\sum_{D\mid h}\mu(D)g_a(c+\log_n D).
\]
If \(h\) contains at most one prime smaller than \(\sqrt n/q\), the alternating sum at the end is either \(g_a(c)\) or \(g_a(c)-g_a(c+\log_n r)\), both nonnegative. Thus on a genuine row with \(q\in[N^{.4},\sqrt n]\), positivity of the entire score requires \(\mu(h)=1\) *and at least two other prime factors of \(h\) smaller than \(\sqrt n/q\)*. These are actual row restrictions; as above they may not be subtracted as independent credits from already-calibrated occurrence banks.
