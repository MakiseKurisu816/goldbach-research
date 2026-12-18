# Two-arm calibration of the flat midpoint on actual least-prime bands

**GPT and ZL.** This note uses the literal central, squarefree, target-unit support and the flat degree-five detector of the [native prime calibration](../papers/gpt-zl-binary-flat-positive-native-calibration/README.md). All brackets are at the same fixed even target \(N\), not averages over targets. Write \(L=\log N\), \(M=\mathfrak S(N)J_N\), \(Z_\alpha=\exp(\alpha\sqrt L)\), and \(S_\alpha=S\,1_{P^->Z_\alpha}\) for fixed \(\alpha\ge1\). Here \(S(n)=w(n/N)\sum_{d\mid n}\mu(d)C(\log d/\log n)\), where \(C(v)=1-30v^2+100v^3-120v^4+48v^5\) on \([0,1/2]\) and zero for \(v>1/2\). Define \([F,G]=\sum_{n+m=N}F(n)G(m)\) with the original fixed smooth central \(w\). Then
\[
 [P,S_\alpha]=(60\alpha+o(1))M/\sqrt L,\qquad
 [S_\alpha,S_\beta]=(3600\alpha\beta+o(1))M/L.
 \tag{1}
\]
For \(1\le\alpha<\beta\) put \(R_{\alpha,\beta}=R\,1_{Z_\alpha<P^-\le Z_\beta}\), where \(R=P-S\). The actual central primes lie above both cutoffs, so \(R_{\alpha,\beta}=S_\beta-S_\alpha\), and
\[
 [R_{\alpha,\beta},R_{\gamma,\delta}]
   =(3600(\beta-\alpha)(\delta-\gamma)+o(1))M/L.
 \tag{2}
\]
Both arms of (2) retain **all** their original signs, factor counts and actual offsets. In particular (2) is not statistical independence of prime pairs or a sign assertion on the unselected high–high component.

## 1. Prime cross and physical divisor boundaries

The native prime calibration repeats verbatim with \(Z_\alpha\) in place of \(z\): at fixed \(\alpha\) the true collar is still \(O_\alpha(ML^{-1}(\log L)^4)\), the mask labels are \(N^{o(1)}\), and the signed prime-progression main has first nonvanishing coefficient \(60\log Z_\alpha/L\). This gives the first (1).

For the second (1) do **not** remove a collar with the one-arm absolute bound. Open both actual divisor sums out to their physical cutoffs \(d\le\sqrt n,\ e\le\sqrt m\) by simply extending \(C\) by zero. On central support take a smooth radial partition of unity into \(L^{O(B)}\) overlapping cells of width at most \(L^{-B}\) in \(n/N\), for a fixed sufficiently large \(B\). Freeze the logarithms of \(n,m\) in the cutoffs to values at representative points of the cell. The globally Lipschitz \(C\) bounds this change pointwise by \(O(L^{-B})\) per divisor pair. Cauchy–Schwarz and \(\sum_{j\le N}\tau(j)^2\ll N(1+\log N)^3\) make its actual cost \(o(M/L)\). Thus on each cell the coefficient is a product of independent bounded divisor coefficients with the exact frozen clipped edges. The smooth cell weights have each fixed derivative bounded by a fixed power of \(L\). All \(o(M/L)\) errors below can pay those powers and the number of cells. For the zero mode the radial representatives can then be returned to their physical values.

Drop the large-prime square and target-unit restrictions on the physical rows only while estimating admissible progressions, retaining \(d,e\) squarefree and target units throughout. A violation requires \(p^2\mid n\) or \(p^2\mid m\) with \(p>\min(Z_\alpha,Z_\beta)\), or a prime \(p\mid N\) above that minimum dividing the physical row. The union of bad integer rows has cardinality \(O(NL/\min(Z_\alpha,Z_\beta)+\sqrt N+L)\). Cauchy–Schwarz and the fourth divisor moment bound their actual \(\tau(n)\tau(m)\) cost by \(O(N L^A e^{-c\sqrt L})\) for constants \(A,c>0\). This comparison is between the original and relaxed *rough* physical sums; it does not delete such rows inside separate signed mask terms.

## 2. Joint finite mask and nonzero modes

Use the upper and lower Bonferroni masks of orders near \(K\log L\) on the union events indexed by primes. The event at \(p\) is \(n=0\bmod p\) for \(p\le Z_\alpha\) or \(n=N\bmod p\) for \(p\le Z_\beta\), including both roots only if both ceilings permit and they differ. A coincident root is used only once. Labels have total modulus at most \(\max(Z_\alpha,Z_\beta)^{K\log L+O(1)}=N^{o(1)}\), including the number of all placements. For fixed squarefree unit \(d,e\), a common prime of \(d,e\) makes the actual row impossible; a small label sharing a prime with the opposite fixed mark forces that prime to divide \(N\), also impossible. Each compatible placement therefore has coprime moduli \(D'=d\ell_1\) and \(E'=e\ell_2\). A coincident target root can be assigned to either allowed arm, fixed once, so the same assertion applies there.

For each placement use Poisson on \(n=0\bmod D',\ n=N\bmod E'\). The nonzero modes have phase \(e_{E'}(hN\overline{D'})\). On each dyad \(D'\asymp D,E'\asymp E\), Poisson contributes \(N/(DE)\); restrict \(|h|\le N^\tau DE/N\) by smoothness, with arbitrary savings on the rest, for a small fixed \(\tau>0\). Separate the transform's dependence on the two scales using a smooth Fourier series in \(\log(D'/D)+\log(E'/E)\); each separated factor has modulus one, and the coefficients depend on \(h\) and are rapidly summable uniformly up to log powers from the cell. For \(|h|\) in that interval, the Bettin–Chandee numerator factor is \(N^{O(\tau)}\). The three norms are bounded by \(\sqrt D,\sqrt E,\sqrt{N^\tau DE/N}\) times logarithmic losses. If \(D=N^x,E=N^y\), the two [Bettin–Chandee bounds](https://arxiv.org/abs/1502.00769) with the Poisson prefactor have exponents
\[
 .15+.7(x+y)+.25\max(x,y),\qquad
 .875(x+y)+.125\max(x,y),
\]
up to \(O(\tau+\epsilon)+o(1)\). Both \(x,y\le 1/2+o(1)\); the maximum is .975 before the small losses. This gives a genuine power saving even after summing all mask placements and cells. No prime input and no hard-edge smoothing hypothesis on the divisor coefficients are needed for this step.

Compare the upper and lower masks against the absolute divisor coefficients before inserting Möbius signs. For their zero modes, restrictions on incompatible marks can be removed at total cost \(O(NL^A/\min(Z_\alpha,Z_\beta))\). Indeed either two fixed marks share a prime above that floor or one fixed mark shares a prime with the opposite label, which spends two reciprocal factors \(1/p\); all remaining absolute harmonic factors are \(L^{O(1)}\). The analogous removal of \(p\mid N\) from the fixed mark coefficients costs \(\sum_{p\mid N,\ p>\min(Z_\alpha,Z_\beta)}1/p\ll L/\min(Z_\alpha,Z_\beta)\). This restoration is only in the reciprocal main, never in the actual progressions. The main mask gap is bounded by the elementary symmetric sum at the next order, at most \((\sum_{p\le\max Z}2/p)^r/r!\) with \(r\asymp K\log L\). Take \(K\) large to absorb every fixed log loss. The full product of local densities is consequently the actual zero mode up to \(o(M/L)\). Its value is
\[
 V_{\alpha,\beta}=(1+o(1))e^{-2\gamma_{\rm E}}\mathfrak S(N)/(\log Z_\alpha\log Z_\beta).
\]
Below the smaller ceiling this is the standard two-root product normalized by the two Mertens products; above it there is only one root. Omitted target-prime corrections are \(O(L/\min(Z_\alpha,Z_\beta))\).

## 3. Signed harmonic product

At a frozen radial point \(v\asymp N\) the signed harmonic of the first arm is
\[
 \sum_{d\le\sqrt v,\ P^-(d)>Z_\alpha}\frac{\mu(d)}{d}C(\log d/\log v)
   =(60+o(1))e^{\gamma_{\rm E}}(\log Z_\alpha)^2/(\log v)^2.
\]
Use the same Perron precision as in the linked prime calibration: the series here is \(H_\alpha(s)/\zeta(1+s)\) with \(H_\alpha(s)=\prod_{p\le Z_\alpha}(1-p^{-1-s})^{-1}\). At zero, \(H_\alpha(0)\sim e^{\gamma_{\rm E}}\log Z_\alpha\), \(H_\alpha'(0)/H_\alpha(0)=-\log Z_\alpha+O(1)\), and the second derivative of the full series is \(-(2+o(1))H_\alpha(0)\log Z_\alpha\). The constant residue vanishes, \(C\) has no linear term, and its quadratic coefficient is \(-30\); higher monomials are smaller. The fixed degrees, \(\alpha\), and central radial interval preserve the contour power-log precision. Multiply the two harmonics, integrate the physical radial weights, and multiply by \(V_{\alpha,\beta}\). The integral with two logarithmic squares is \((1+O(1/L))J_N/L^2\). This proves (1) and (2).

In particular \([S,S]=(3600+o(1))M/L\). At the larger \(M/\sqrt L\) scale, \([R,R]=G_w-(120+o(1))M/\sqrt L\). A same-target uniform lower \([R,R]\ge-119M/\sqrt L\) would suffice for eventual positivity, but (2) controls only compact least-prime rectangles, not the full \([R,R]\). Neither the missing signed lower nor a binary Goldbach theorem follows.

## 4. A larger actual either-low region

The same joint argument works for the common cutoff \(Z_*=\exp(L^{3/4})\), using \([S_*,S_*]\) with the masks and harmonics for this common cutoff. The labels are still \(N^{o(1)}\), so the Poisson argument is unchanged. In the Perron step take height \(\exp(c_0 L^{3/4})\) and shift \(-cL^{-3/4}\); the smaller contour error is still exponentially small in \(L^{1/4}\). The reflected prime cross likewise repeats the actual BV calculation with its safe collar. The collar cost is \(O(M L^{-1/2}(\log L)^4)=o(M L^{-1/4})\). Thus \([P,S_*]=(60+o(1))M L^{-1/4}\) and \([S_*,S_*]=(3600+o(1))M L^{-1/2}\).

Put \(R_*=P-S_*\). Since the central true primes are above \(Z_*\), \(R_*=R\,1_{P^->Z_*}\) exactly on physical rows. The **entire actual either-low region** of the original two-arm \([R,R]\) is the difference
\[
 [R,R]-[R_*,R_*]=2[P,S_*-S]+[S,S]-[S_*,S_*]
               =(120+o(1))M L^{-1/4}.
\]
It includes both orientations and their intersection exactly once, with all signs. In the complementary two-arm high region \([R_*,R_*]=G_w-(120+o(1))M L^{-1/4}\); the sign comparison needed there is not implied by this positive either-low region.
