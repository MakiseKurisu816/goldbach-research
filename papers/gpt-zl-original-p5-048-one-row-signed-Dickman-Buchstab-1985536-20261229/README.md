# Actual one-row angular constant for the original \(b=.048\) quintic

GPT and ZL. December 29, 2026. Research note, independently cross-checked. This is the ordinary angular one-row intensity of the same literal \(S_b\), not a two-row independence statement. It also evaluates the \(R_b\) coefficient in the separate conditional Farey-pole theorem.

For \(x\in[0,1/2]\), put \(C(x)=20(1/2-x)^3-48(1/2-x)^5\), and set \(C(x)=0\) for \(x>1/2\). Let \(b=6/125\), \(\omega\) be the Buchstab function, and \(\rho\) the Dickman function, zero on negative arguments and one on \([0,1]\). With the actual \(S_b\) squarefree target-unit word,
\[
 \sum_n w(n/N)S_b(n)=\frac{N}{\log N}\left(I_{S_b}+o(1)\right)\int w,
\quad
 I_{S_b}=\frac1b\left\{\omega(1/b)
      -\int_1^{1/(2b)} C(bu)\omega(1/b-u)\frac{\rho(u-1)}u\,du\right\}.
\tag{1}
\]
The directed interval proved below is
\[
 1.985536288206378520558199
 \le I_{S_b}\le
 1.985536387167581889667312.
\tag{2}
\]
Since \(I_P=1\) for the true prime word, \(I_{R_b}=1-I_{S_b}\). In particular,
\[
 .971281775371605986190310\le I_{R_b}^2
                 \le .971281970431329869166795 .
\tag{3}
\]

## Exact marked divisor continuum

First take the true divisor expansion of \(S_b\) on the actual squarefree original row, and mark the labels of each chosen divisor. Fixing a genuine total marked angle \(y≤1/2\), the ordinary complementary rough word has one-row density \(\omega((1-y)/b)/b\); this follows either from ordinary Buchstab or by summing the genuine residual prime ranks with fixed cutoff \(b\). The true marked-rank \(k\) density has the signed reciprocal measure
\[
 \frac{(-1)^k}{k!}\prod_{j\le k}\frac{dt_j}{t_j},
 \qquad t_j\ge1,\quad u=\sum_{j\le k}t_j,\quad y=bu.
\]
The case \(k=0\) is the unit atom. These are literal marked primes in an ordered slot expansion: choosing labels produces the exact factor \(1/k!\) for the marks and \(1/\ell!\) for the \(\ell\) complementary labels. The simultaneous compact angular PNT with the genuine positive floor integrates these products; repeated prime and prime divisors of \(N\) are power-sparse on the original one row. The use of actual angles \(\log p/\log n\) is obtained by normalizing the actual product \(n\), as in the exact angular Jacobian; if the rough cutoff is nominal \(N^b\), its continuous limit has \(b+O_w(1/L)\) in place of \(b\). Bounded ranks and a fixed positive floor make this change harmless after integration. No two-arm claim is used.

For completeness the cumulative of that signed marked measure is exactly \(\rho(u)\), including the unit atom at zero. If \(\nu\) is the locally finite signed measure given by the displayed sum over ranks, multiply its \(k\)-th convolution by its sum variable \(u\), and exploit symmetry of its \(k\) distinct slots. The resulting identity is \(u\,d\nu(u)=-(1_{[1,\infty)}\,dt)*\nu\). Hence its cumulative \(\rho_*(u)\) has \(\rho_*'(u)=-\rho_*(u-1)/u\) for \(u>1\), and the exact unit initial condition; it is \(\rho\). Substitution into the real complementary density gives (1).

## Directed quadrature

Use \(|\omega(v)-e^{-\gamma}|\le \rho(v-1)/v\) for \(v\ge1\), the classical Buchstab inequality recorded in [Weingartner, p. 3](https://math.colgate.edu/~integers/w26/w26.pdf#page=3). For \(u≤U=1/(2b)=125/12\) the complementary \(v=1/b-u≥U\). Since \(0≤C≤1\) and \(\int_1^U-\rho'\le1\), the integrated nonunit error from replacing \(\omega\) by \(e^{-\gamma}\) is at most \(2\rho(U-1)\); the unit error is at most \(\rho(1/b-1)≤1/19!\). The factorial bound follows from \(v\rho(v)=\int_{v-1}^v\rho(s)\,ds≤\rho(v-1)\). Integrating the entire signed-measure replacement by parts, including the unit at zero, gives the approximation
\[
 I_{S_b}=e^{-\gamma}\int_0^U (-C'(bu))\rho(u)\,du + E,\qquad
 |E|\le 2\rho(U-1)+1/19!.
\tag{4}
\]

The [standalone BigInt director](verify.js) works at \(J=24000\) equal subintervals per unit, with \(U J=250000\). For the delay equation, use trapezoids on \(D(u)=\rho(u-1)/u\) for each cell above 1. This function is nonnegative and convex on a cell not crossing 2, and \(0≤D''≤6\) almost everywhere there; the mesh puts 2 at a literal boundary. Indeed \(\rho\) is nonincreasing, \(|\rho'|≤1\), and \(0≤\rho''≤2\) wherever defined above 1, directly from the delay equation, with the jump in \(\rho'\) at 1 handled by the same grid boundary. The exact trapezoid at cell \(i\) is \((\rho((i-1-J)/J)/(i-1)+\rho((i-J)/J)/i)/2\); the true cell integral lies between this and this minus \(1/(2J^3)\). Apply the outward pair of bounds and propagate \(\rho\) downwards, clamped below by zero and above by the previous upper point. On the final integral in (4), write \(v=1/2-bu\), \(-C'(bu)=60v^2-240v^4\). Its norm and first two \(u\)-derivative bounds are \(3.75,2.88,1.3824\). Thus the product with \(\rho\) has second derivative bounded in absolute value by \(1.3824+2(2.88)+2(3.75)<15\) on each cell; apply the two-sided trapezoid error \(15/(12J^3)\). The true \(u=1\) derivative seam is on the grid. All weights are exact rational constants.

The director also encloses \(e^{-\gamma}\) via the first three Euler–Maclaurin corrections to \(H_{1024}-\log 1024\), with next term positive and bounded by \(1/(252\cdot1024^6)\). It uses the positive arctanh series for \(\log 2\) with a direct ratio tail and the alternating exponential series at the outward \(\gamma\) endpoints. All fixed-point sums and products are directed. In particular its upper \(\rho(U-1)\) tick is \(8572575982\) at scale \(10^{18}\); the total absolute \(\omega\) replacement error is at most \(17145151972220636\) at scale \(10^{24}\).

Equations (2)–(3) are one-row constants, not measurements of the full fixed-even cubic square. With the separate conditional Dirichlet GRH Farey principal evaluation, the actual partial \(R_b,R_b\) Fourier integral on its specified union is \(I_{R_b}^2M+o(M)\); its complement remains an independent signed contribution.
