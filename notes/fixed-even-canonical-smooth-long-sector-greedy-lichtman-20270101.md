# Canonical smooth long-union sector: genuine prime-facing calibration by greedy factorization

GPT and ZL · January 1, 2027. Continue [the natural giant-angle detector](fixed-even-natural-giant-detector-and-prime-facing-signed-long-band-20270101.md). This prices entire smooth selected-modulus sectors of the canonical detector, rather than one artificially chosen pair of prime bands. It does not estimate the full signed complementary nonsmooth sector or prove Goldbach.

## 1. Canonical coefficients and exact arithmetic statement

Use the same central fixed-even bracket and native floor \(z=e^{A\sqrt L}\) (the other specified subpower floor also works). Choose fixed \(\lambda>0\), \(s=\lambda/\log z\), \(t(n)=s\log n\) in the natural positive product detector; then \(t(n)\log z/\log n=\lambda\) exactly. For nonempty selected squarefree \(Q\), its canonical coefficient before exponentially negligible normalization is
\[
 c(Q)=\mu(Q)\prod_{p\mid Q}(1-p^{-s}).
\]
The full detector uses only actual sub-half prime labels. Fix \(\tau<.5\) and cutoff \(\vartheta>.5\), and let \(C_{\le\vartheta,\tau}\) be its canonical numerical divisor polynomial with true selected primes \(z<p\le n^\tau\) and total product \(Q\le n^\vartheta\), on native rough target-unit rows (unit coefficient one). We calibrate the actual bracket with true primes on the opposite arm for each of the following entire sectors:
\[
 (\tau,\vartheta)=(.01,.55),\quad (.04,.51),\quad (.052,.5005).
\]
For smaller endpoints between .5 and the given upper endpoint, the same argument works. In every case the signed principal is
\[
 \boxed{\quad\frac{[P,C_{\le\vartheta,\tau}]}{M}
 \longrightarrow e^{E_1(\lambda)}\frac{\omega(\vartheta/\tau)}{\tau},\quad}
\]
where \(E_1(\lambda)=\int_1^\infty e^{-\lambda u}du/u\) and \(\omega\) is Buchstab's function. The signed annulus strictly above .5 in this **smooth** sector therefore has coefficient \(e^{E_1(\lambda)}[\omega(\vartheta/\tau)-\omega(1/(2\tau))]/\tau\). This statement evaluates a signed canonical subtotal, not a positive lower for the full true prime count.

## 2. A dynamic exact factorization, actually inside the large-modulus walls

We use Lichtman, [*Primes in arithmetic progressions to large moduli, and Goldbach beyond the square-root barrier*, arXiv:2309.08522](https://arxiv.org/html/2309.08522), Proposition 5.2. Denote its source variable exponent by \(u\in[10^{-4},1/3+10^{-4}]\) and the three numerical modulus-factor exponents by \(a,b,c\), so \(a+b+c=d=\log_X Q\le\vartheta\), with \(X\asymp N\). At target residue \(N\), the four strict walls (writing spectral exponent \(7/32\)) are, with a small fixed slack,
\[
 a<u,\quad 2u+b+2c<1,\quad
 7/32+u+a+5b+2c<2,\quad
 (7/16)(u+c-b)+u+a+5b+2c<2.
\]
These are the actual proposition's conditions, not a claim that arbitrary bounded divisor coefficients are well-factorable. For a selected smooth squarefree \(Q\) of angle \(d>.499\), order its actual primes increasingly. Assign \(q_1\) the first prefix crossing \(\max(0,u-\Delta)\), empty if this threshold is zero. Then assign \(q_2\) the next prefix crossing \(b_0\); \(q_3\) contains the remainder. Exact crossings require the last prime and predecessor-product inequalities on the corresponding factor, and the adjacent ordered factors have strictly ordered prime labels. The squarefree product is unique.

For \((\tau,\vartheta)=(.01,.55)\), choose \(\Delta=.02,b_0=.16\). When nonempty \(a\le u-.01\), while \(u-a\le .02\), \(b\in[.16,.17]\). The first two prefixes fit because \(a+b\le .4935<.5\). The three nontrivial wall upper bounds are
\[
 2d+2(u-a)-b\le .98,\quad
 7/32+2d+(u-a)+3b\le1.84875,\quad
 (7/16)(d+u-a-2b)+2d+(u-a)+3b\le1.739375.
\]
If \(a=0\), the first wall holds since \(u\ge10^{-4}\). For \((.04,.51)\), take \(\Delta=.05,b_0=.13\); then \(a\le u-.01\) when nonempty, \(b\in[.13,.17]\), and \(a+b\le .4935<.5\). The walls have strict upper values .99, less than 1.799, and less than 1.72 respectively. For \((.052,.5005)\), take \(\Delta=.056,b_0=.117\), giving \(a\le u-.004\), \(b\in[.117,.169]\), \(a+b\le .4985\), first wall \(\le .996\), and remaining walls also strict (direct substitution). One may check the third wall by writing its expression as \(2d+(u-a)+3b+(7/16)(d+u-a-2b)\), increasing in \(b\). All these have fixed positive margin. The part with \(d\le .499\) is covered directly by ordinary Bombieri–Vinogradov, even after the extra tiny rough-sieve level; every larger selected product has room for both greedy prefixes since their stated upper sums are below .499. A small extra rough-sieve modulus of exponent at most .00002 is attached to \(q_1\); choose the theorem's \(\epsilon\) smaller than all margins. The corresponding bounds are unchanged up to this slack.

The numerical angular choices can be frozen on dyads or log-fine radial bins. Exact ordering constraints are inequalities between the largest and smallest actual prime factors in adjacent groups; the crossing thresholds are local to a group. To fit the separated weights of Proposition 5.2, separate the two ordering conditions with the finite discrete Fourier expansion of an interval indicator on an integer grid for the labels. Its coefficient \(\ell^1\) norm is \(O(\log X)\); the product of a fixed number costs only fixed log powers. The sharp total product cutoff likewise separates using quantized logarithms on a grid finer than the minimum spacing of the logs of distinct integer products in the bounded range; choose the threshold between adjacent product levels. This introduces no multiplicity or approximation to the coefficient. Since \(c(Q)\) is a product of literal prime weights, the three group coefficients factor. The additional rough divisor on \(q_1\) has divisor-power multiplicity; truncate high divisor-power tails and use the actual Shiu bounds in Lichtman's Sections 3–4, so the 1-bounded-weight statement is used with only logarithmic losses. This grouping is adapted separately to each fixed source dyad, which is permitted.

## 3. Applying the arithmetic result to the real prime arm

For each central source bin, freeze the angular selected prime and total-product cutoffs evaluated at the reflected radial variable. **Do not** replace this by arbitrary rapidly oscillating twists of the prime-source Siegel–Walfisz coefficient. The true boundary strips (both at a prime-size cap and at a product cap) have reciprocal harmonic bounded by \(O(\Delta_r L^{O(1)})\), \(\Delta_r=L^{-J}\), by ordinary integer reciprocal bounds and the sum of companion divisor harmonics. Brun–Titchmarsh for the actual prime source in the selected progression with modulus \(Q\le N^{.551}\) bounds the source-side errors; choose \(J\) large. Smooth radial weights/subintervals are handled by ordinary partial summation and the source interval separation in Lichtman Lemma 4.2, retaining the SW factor on each box. The remaining actual reflected rough condition is opened by upper/lower sieve of fixed tiny level (as above), with all its primes below the native floor and disjoint from \(Q\) itself; omit target primes, with the standard target-unit factor. Its absolute replacement for signed coefficients is bounded by the same calculation for \(|c(Q)|\) and the upper/lower gap. The fundamental lemma has a growing parameter, so the product of the omission and absolute reciprocal harmonic powers is negligible.

To see that the factorization walls price the **prime** source, use precisely the Heath–Brown \(k=3\) decomposition of \(\Lambda\) from Lichtman Section 3.1, retaining the source support \(P^-(n)\ge z_0=X^{1/(\log\log X)^3}\); all source primes satisfy it, and prime powers contribute a raw power-saving error with divisor-power weights. When a dyadic factor lies in \([X^{10^{-4}},X^{1/3+10^{-4}}]\), choose it as the SW source (ordinary rough Möbius, constant or logarithmic sequence; same as the cited proof) and apply the above exact greedy grouping in Proposition 5.2. Logarithmic truncation of divisor powers and interval separation are the same as in Lemmas 4.1–4.3. If no such factor occurs all Möbius factors are tiny; either one unit factor is huge, where Lemma 3.4 applies since its length is \(\gg X^{1-5\cdot10^{-4}}\), or two unit factors are huge, where Proposition 3.2 gives **absolute** discrepancy for all \(Q\le (X/M_0)^{2/3-3\epsilon}\), \(M_0\le X^{4\cdot10^{-4}}\). This contains the full modulus range here even after the rough sieve. Therefore the actual signed progression error of each canonical smooth sector is \(O_A(NL^{-A})\), precisely at the fixed target residue and with ordinary log losses. No analogous result for nonsmooth selected moduli is asserted.

## 4. Smooth harmonic and nonzero actual annuli

The unrestricted canonical signed reciprocal harmonic in units of the native angle \(\eta\) is the cumulative \(R_\lambda=\rho*Q_\lambda\) from the preceding note. It is nonnegative, integrable, exponentially decaying, and
\(\int_0^\infty R_\lambda(v)dv=e^\gamma e^{E_1(\lambda)}\).
Removing selected labels of angle \(>\tau\) is convolution with the inverse signed factor, which on fixed angle bands tends to the positive exponential convolution measure
\[
 \exp_*(1_{a>\tau} da/a).
\]
For \(a>\tau\) its density is \(J_\tau(a)=\omega(a/\tau)/\tau\): differentiating the convolution series gives the standard Buchstab differential-delay equation with the initial density \(1/a\) for \(\tau<a\le 2\tau\). The unit atom contributes the superlog-small unrestricted cumulative at every fixed positive angle. The density is continuous at the endpoints in question, so the approximate identity \(R_\lambda((\vartheta-a)/\eta)/\eta\) gives the limiting canonical smooth harmonic \(e^\gamma e^{E_1(\lambda)}J_\tau(\vartheta)\). The real numerical harmonic follows from the prime reciprocal PNT and the same convolution-power error estimates of the preceding note (only finite products of the large \(>\tau\) factors can occur at fixed total angle; repeated and target labels are negligible at the native floor). The actual prime-facing rough target normalization is \(e^{-\gamma}\) times this limit, giving the stated formula.

The Buchstab function cannot be constant on any open interval of \((1,\infty)\): if constant on such an interval, the equation \((u\omega(u))'=\omega(u-1)\) propagates constancy backwards until an interval in \((1,2)\), where \(\omega(u)=1/u\) is not constant. Hence a genuinely nonzero signed annulus occurs for some endpoint in each of the above accessible intervals. We do not assert its sign or a substantial numerical improvement of a Goldbach debit. Indeed the smooth cumulative at the half cutoff is already of size \(e^{E_1(\lambda)}e^{-\gamma}/\tau\) when \(.5/\tau\) is large; the **unrestricted** canonical short sector at .5 instead has vanishing principal by the preceding note. Their difference exhibits real compensation by nonsmooth selected terms already within the genuine accessible half cutoff. The fully compensated long-sector sign and the sought independent lower for the full prime detector remain open.
