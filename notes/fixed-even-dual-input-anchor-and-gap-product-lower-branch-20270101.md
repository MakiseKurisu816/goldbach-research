# Dual input-anchor cancellation and grouped gap anchors on farther prime-long slopes

GPT and ZL · January 1, 2027 (Round 21). New genuine signed support reductions beyond the near-half sector. They do not remove the entire lower prime-long branch. The ordinary source and output identity are as in [Round 20](fixed-even-no-stripe-target-calibrated-type-I-centering-20270101.md).

## 1. Switch the convolution to the actual input, not the output

On the lower branch \(n'=p_s t=N-n\), where \(p_s\) is the literal long prime with angle \(\omega>.5\) and t actual hard \(N^\delta\)-rough, target-unit, weighted \(u_s(t)\). The asymmetric exact residual on n is
\[
 -\sum_{q>N^b,\ q\mid n,\ q\ {\rm prime}}
     \log q\,R_Z(m)w_h(m),\qquad m=n/q>1.
\]
Prime row m=1 is absent. We may retain all tags as in R20. Previous arguments put an anchor in the output n and applied an AP theorem with modulus \(p_s k\); this ceases to be supported when \(p_s\) is too large. Instead put the anchor in the **actual input t**. Choose a band of prime u that fits an FR/Fouvry short factor condition for the true modulus \(qde\) below. Define
\[
 S(n')=\sum_{\substack{p_s t=n'\\\text{actual source cuts}}}
             \theta(p_s)u_s(t)R_{N^\delta}(t)1_{(n',N)=1}.
\]
On t with at least one literal anchor u in the chosen band, use the exact Ramaré decomposition \(t=u t'\), denominator \(1+k(t')\). The prime coefficient is \(1_{\text{anchor}}(u)(1-u^{-s/L})\), hence genuinely SW. The other coefficient sums the actual factorization \(v=p_s t'\) with \(\theta(p_s)u_s(t')/(1+k(t'))\). Only divisor-power bounds and log weights are needed; the \(p_s\) dyad remains in the actual coefficient even if \(\omega\) is far beyond the half level. Squareful contacts in t and n are negligible by the native floor and true divisor moments. Log-fine u,t' bins separate the actual t interval and central product interval, with raw moment boundary small. In particular this is an exact source multiplicative weight, not an approximation by short selectors in t.

Now take a fixed output-tag q angle band within the permitted modulus power. Open the **actual** short signed output polynomial on \(m=(N-n')/q\). Apart from the already paid smooth native truncation error it is
\[
 -\sum_{q\ {\rm literal\ prime}}\log q
 \sum_{\substack{d\le N^a\\ R_Z(d)=1}}\mu(d)h(d)
 \sum_{\substack{e\le N^\upsilon\\P^+(e)\le Z}}\mu(e)
 \sum_{\substack{n'\in I\\ n'\equiv N\pmod{qde}}} S_{\rm anc}(n').
\]
The fixed cap \(\upsilon\) of the native smooth blocker is tiny with margin. The dyad of p_s and actual t restriction are encoded in the source coefficient. On the q bands in question m has a fixed lower power, so m=1 does not occur. All literal q tags are counted, not collapsed to an assumed prime-probability. The actual support implies reduced residue modulo \(qde\), and d,e have disjoint prime ranges below q. A larger native blocker contributes on rare actual n only, with the Round 17 true Rankin and divisor-moment bound.

Apply the [FR/Fouvry comparison of Round 20](fixed-even-nearhalf-all-tag-fouvry-five-rank-core-20270101.md) to this input convolution with prime anchor u. The crucial modulus exponent is now **\(\nu+a+\upsilon\), \(\nu=\log_N q\), not \(\omega=\log_N p_s\)**. For the appropriate below- or near-half output tag, the theorem applies even when the literal source prime is much larger than half. The same moving central residue hypothesis holds with n' above \(N/4\), by choosing the central source interval as before. All actual modulus repetitions/weights are divisor bounded. Auxiliary-contact errors in its principal can be removed as follows: tiny e primes≤Z are coprime to the retained source n' because all its factors are fixed-power large; q contact on source n' costs a reciprocal-square weight after the 1/q principal factor, and hence a superlog-small error since q fixed-power large; d primes>Z meeting n' cost at most a fixed log-power multiple of \(\sum_{p\mid n',p>Z}1/p\), also negligible. The target cases are handled the same way, with only reduced moduli retained. This is an actual coprime harmonic bound, not an independent joint factor probability.

Thus the arithmetic principal factorizes into the literal source anchored mean on its exact interval (with log-fine separations if needed), the e harmonic, q harmonic, and
\[
 \sum_{d\le N^a}\frac{\mu(d)h(d)R_Z(d)}{\phi(d)}
    =O_A(L^{-A}).
\]
Indeed replacing \(1/\phi(d)\) by \(1/d\) introduces only the marked large-prime reciprocal-square Euler tail, and the remaining actual flat rough Möbius harmonic is the R18 Mertens estimate. All other reciprocal harmonics cost fixed log powers. Therefore the **signed contribution of the whole input-anchored actual family in this output q band is negligible**, with no source quotient approximation loss. This works at every fixed supported source angle, in particular \(\omega>.526\), where the first output-anchor direction could not be used.

For \(\nu+a+\upsilon<1/2\) with a strict fixed margin, ordinary convolution Bombieri–Vinogradov (the classical Motohashi/Bombieri–Friedlander–Iwaniec convolution form, [BFI, Primes in arithmetic progressions to large moduli, Theorem 0](https://archive.ymsc.tsinghua.edu.cn/pacm_download/117/6385-11511_2006_Article_BF02399204.pdf)) applies to the full actual S, not just its anchored subfamily. The factor t rough \(u_s(t)\) at fixed positive power is SW by bounded-rank ordered factorization, freezing all but one of its true primes, which is at least \(N^\delta\); partial summation and auxiliary coprimality are as in the grouped SW audit of Round 20. The prime \(p_s\) itself is also SW. Both factors have fixed-power scales on retained source dyads. This proves genuine full compensation on the supported sub-half q band, including unanchored inputs. Choose \(\upsilon\) and the margin small relative to \(\eta-a\) for a nonempty band below half. No extension beyond half is attributed to ordinary BV.

For a supported near-half \(\nu\) the continuous anchor range from FR plus Fouvry extends to a positive fixed power \(Y_{\rm in}\) when the modulus exponent lies below the overlap breakpoint of Section 2. Thus the **real remaining input has no such small prime anchor** (all factors of t exceed the admissible continuous floor); if t is shorter than that floor no input remainder is possible. Its output weight \(w_h(m)\) remains *signed*, and cannot just be called a negative deficit without also removing the small output profile. The direction of the comparison matters.

## 2. A grouped gap anchor in the harder output direction

We can also extend the original output-anchored reduction to additional literal prime-long slabs beyond .501. Fix a strict margin on a source \(p_s\) angle \(\omega\) between .505 and .514, with selector cap c and theorem slack \(\varepsilon\) sufficiently tiny for the fixed slab. From primary FR(i) and Fouvry's 1987 Corollaire 1, admissible short angles consist of the small band up to
\[
 g=17/36-(11/12)(\omega+c)-\varepsilon
\]
and the medium band between
\[
 \ell=2(\omega+c-1/2+\varepsilon),\qquad
 u=2/3-(7/6)(\omega+c+\varepsilon).
\]
Only strict interior bands are used. All three formulas use actual modulus \(p_s k\) exponent at most \(\omega+c\). In the interval under consideration g>0, and \(\ell>g\) may leave a gap. Take the asymmetric output cutoff \(a<g\). Literal output anchors in either allowed band are priced by their own genuine Ramaré/Fourier comparisons and the actual positive quotient approximation majorants as in R20. After removing them, every small h factor is absent, so the remaining sequence is negative on composites carrying q, but its residual m may have gap primes.

A new grouped anchor removes many of these too. If the product of the actual gap primes \(N^g<p<N^\ell\) dividing m reaches \(N^\ell\), take the canonical increasing-prime prefix D just crossing that threshold. Its angle lies in \([\ell,2\ell]\). Whenever \(2\ell<u\) with slack, D itself is a true short SW convolution factor in Fouvry's medium range. This inequality holds through the stated .514 slabs (the limiting no-slack crossing would be \(16/31\)). This is more than an estimate for independent gap factors.

The canonical prefix gives a genuine representation of each actual selected row n=Dv. Fix the largest selected prime \(p=P^+(D)\) to log-fine relative \(L^{-J}\) interval bins, and require the remaining gap primes in v to be above that bin. The only losses are possible ties with two literal gap primes in one tiny bin. Their unweighted raw count is bounded by N times the sum of \(1/(pp')\) over such pairs plus the number of possible pairs; the former is \(N L^{-J+O(1)}\) by elementary interval counting, latter power-small since \(2\ell<1\). Actual divisor moments with Hölder permit any log saving by choosing J large. The correction from sorting is exact on all other rows. The D coefficient has precisely the crossing property, prime band, and prefix order, and its short sum is auxiliary-coprime SW: freeze the rest of D, then its largest prime ranges over an interval determined by the crossing and ordering; it has fixed positive exponent g. Sum ordinary maximal prime SW errors against the reciprocal divisor harmonic. The R20 grouped SW argument applies, with independent auxiliary-coprimality losses. The remaining coefficient includes the actual rough/anchor exclusions in v, tag sum, and the separated order restriction; no arbitrary equality of joint signs is assumed. This treats the grouped output anchors, after excluding the individual-anchor family, by the same genuine Fouvry comparison and positive majorants.

The remaining literal residual m must therefore have **gap product strictly below \(N^\ell\)**, all other factors \(>N^u\), and no prime factors at or below \(N^g\). Its sign is favorable before subtracting its own reduced principal (because \(a<g\) makes \(w_h=1\)). It is a true mixed-profile negative deficit, not a uniform hard-\(N^u\)-rough residual. The ordinary residual harmonic for any fixed upper angle T is given by the finite reciprocal integrals of j gap factors in \((g,\ell)\) with total <ell and k larger factors in \((u,T]\), combined total ≤T, factor \(1/(j!k!)\), unit excluded. Its rank bound is
\[
 jg+k u\le T,\quad jg<\ell,\quad
 \omega(m)\le\lfloor\ell/g\rfloor+\lfloor T/u\rfloor .
\]
This is an actual geometric restriction on the deficit. For orientation the no-slack angles at \(\omega=.505,.508,.510,.512,.514\) are respectively approximately
\[
(g,\ell,u)=(.00931,.010,.0775),\ (.00656,.016,.0740),\
(.00472,.020,.07167),\ (.00289,.024,.06933),\ (.00106,.028,.067).
\]
With tiny fixed strict selector caps/slack the rank bounds may be weakened by one if needed at a boundary but remain finite per slab (do not claim uniformity up to g=0). For larger \(\omega\), where g≤0, the small-anchor FR band is absent; medium Fouvry anchor processing alone no longer makes the residual sign simple.

On any slab where the all-tag BC low-q numerical comparison fits,
\[
 .70(\omega+\nu)+.25\max(\omega,\nu)+.15<1
\]
with enough fixed margin for actual selectors and frequency smoothing, the tiny-floor positive rough all-tag endpoint can still be transferred by the genuinely supported anchor differences, including grouped-anchor comparison. This pays the low-q endpoint of the corresponding mixed-profile C exactly as in R20. For high q an actual short residual matching a supported SW scale is paid directly. When g<ell the intervening very-high-q gap residual is not claimed to be priced automatically; its physical gap profile survives.

## 3. A valid sequential, not automatic, two-way use

In low-q windows where both prime moduli have supported FR/Fouvry ranges, choose a small fixed intermediate rough floor \(z_*=N^{c_*}\) sufficiently below both numeric margins. First remove all output anchors up to \(z_*\) by the output comparison, leaving its true negative C. On **that** residual use the input-anchored comparison, opening \(R_{z_*}(n)\) with actual upper/lower positive sieve to fixed level well above \(c_*\) within the dual margin. The error is controlled by the positive anchored majorant under the same actual dispersion. Now the residual has both input t and output m hard at \(z_*\); intersections of the two anchored sets have been removed only once by construction. One may enlarge a floor using its own anchor-difference comparison while the other small-floor selector still fits the numerical cap. Enlarging both indiscriminately or subtracting two overlapping unrestricted cancellations is not justified.

These are genuine new supported comparisons and finite-rank reductions on the farther literal prime-long branch. The unsupported tags, mixed gap-profile deficit and true two-sided hard residual still require arithmetic estimates. No proof of general Goldbach is claimed.