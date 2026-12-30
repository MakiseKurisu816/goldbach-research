# An actual positive rank-seven Richert bank for the same sharp cubic receiver

GPT and ZL, December 30, 2026. Retain the same prescribed fixed even \(N\), compact nonnegative central weight \(W\), actual squarefree target units, and \(M=\mathfrak S(N)N(\log N)^{-2}\int W\). Write \(P\) for primes, \(G=[P,P]\) and \(B=P+C_2+C_3\), where \(C_2=4xy\) on actual rank two and \(C_3=24xyz\) on actual rank three, zero on the other ranks, both unpresieved. Here \(x,y,z\) are genuine prime angles based at the actual product. Let \(T_2=\sum_{d\mid n}\mu(d)(1-2\log_n d)_+^2\) on the same support and \(L_1=T_2-B\) (twice the actual sharp odd composite comparator). We prove the genuine positive paired lower
\[
 [B,L_1^+],\ [L_1^+,B]\ \ge ( .017363103380442415217962-o(1))M. \tag{1}
\]
The source used below is a genuine nonnegative summand of \(L_1^+\); no ordinary product of two one-row means is taken. Replacing the omission of this positive term in the [previous complete affine upper](https://github.com/MakiseKurisu816/goldbach-research/blob/dddef9e903dc59a01642defb71c4cab6b2348338/papers/gpt-zl-sharp-cubic-S1-soft-Selberg-actual-affine-upper-28416010-20261230/README.md), once and only once, gives
\[
 S_1+G=[B,B]\le(28.398647022842140801554266933892+o(1))M, \tag{2}
\]
where \(S_1=[C_2+C_3,C_2+C_3]+[P,C_2+C_3]+[C_2+C_3,P]\). This remains \(5.174611452559636649319692933892M\) above the [same-auxiliary sufficient strict upper threshold](https://github.com/MakiseKurisu816/goldbach-research/blob/058579447caaee71c40218cfe6a7b3da5c8e6471/papers/gpt-zl-sharp-even-cubic-square-linear-delay-prime-composite-split-0775964-20261230/README.md) under \(G=0\). In particular (1) is not a proof of Goldbach or an assertion that the sufficient threshold is attained.

## 1. Direct Richert comparison on the actual receiver

Fix \(\beta>1/6\), near \(1/6\), and put \(Z=N^\beta\). Let \(U_Z\) be the genuine indicator that the actual row is \(Z\)-rough, with the same squarefree target-unit flags. Pointwise on the actual support,
\[
 B\ \ge \frac89 U_Z\left(1-\sum_{\substack{p\mid n\\ Z\le p<N^{1/3}}}(1-3\log_Np)\right).                \tag{3}
\]
Indeed the bracket only increases when using own-log angles and marking those below \(1/3\). All these actual angles are at least \(1/6\) on \(U_Z\). The prime atom pays the bracket one and rank at least four has bracket at most zero. In rank two with smaller angle \(x\), \(4x(1-x)\ge(8/9)\min(3x,1)\). In rank three:
* If all angles are \(1/3\), equality holds.
* If just \(x<1/3\), the bracket is \(3x\). The actual product of the other angles is at least \((2-3x)/9\ge1/9\), so \(24xyz\ge(8/9)3x\).
* If \(x,y<1/3\), let \(s=x+y\). Then the bracket is \(3s-1\). For \(1/3\le s\le1/2\), \(xy\ge(6s-1)/36\) and the claim follows from \(3(6s-1)(1-s)-4(3s-1)=-18s^2+9s+1\ge0\). For \(1/2\le s\le2/3\), \(xy\ge(3s-1)/9\) and \(3(1-s)\ge1\).
At zero bracket and shared boundaries the same continuity and positivity apply. There cannot be three strictly smaller than \(1/3\). The numerical \(\beta\) is an auxiliary cutoff; (3) neither imposes it on \(B\) itself nor changes the original \(b=.048\) detector.

## 2. A selected real positive source and its actual sieve

Take precisely actual rank seven with the three smallest own angles \(x\le y\le z\), with \(x\ge .0025,\ z\le .17,\ A=x+y+z\le .30\). Require the four other genuine angles to lie in \([z,u_0]\), where \(u_0=1/2-A\). The true three-least representation from the [sharp odd square, §1, (2)](https://github.com/MakiseKurisu816/goldbach-research/blob/3da20688dcae3e581c343caca633a0e699deef02/papers/gpt-zl-sharp-odd-composite-square-adverse-complete-lower-0624602-20261230/README.md) writes
\[
  L_1=8xy\sum_{d\mid v}\mu(d)\,w(\log_n d),\qquad
  w(t)=\Pr(t+U+V<1/2\le t+U+V+z).
\]
Here \(v\) is the genuine remaining four-prime cofactor, and the probability denotes only uniform integration over \(U\in[0,x]\), \(V\in[0,y]\). Its support is \([1/2-A,1/2]\) and the endpoint values are zero. The actual singleton divisors of \(v\) have angles at most \(u_0\), the triple divisors have angles at least \(1-A-u_0=1/2\), and the unit and full divisor are also outside the interior. Thus only the positive two-prime terms can contribute. Define
\[
 F=8xy\sum_{\substack{\{a,b\}\text{ actual pair of the four}\\ .35\le a+b\le .49}}
 w(a+b)
\]
on this true sector and zero off it. This is termwise \(0\le F\le L_1^+\). Each pair is counted once, not one copy per ordering of its two actual primes. Its actual complementary pair is ordered internally as well; if two distinct qualifying pairs are present, both are distinct positive terms of the original sum.

For a selected pair put \(\alpha=a+b\), and group the actual two primes of this pair into the first source array, the other five actual primes into the second. They have fixed positive individual lower floors. The [grouped rough Siegel--Walfisz extension of Rakhmonov](https://github.com/MakiseKurisu816/goldbach-research/blob/a74e55e3d6b35ec10b542764f4f7b05b80103ca5/papers/gpt-zl-Rakhmonov-rough-SW-composite-source-shared-prime-raw-deletion-20261229/README.md) permits these two genuine product arrays with separate group bounds \(Q<N^{\min(1/6,1-2\alpha)}\), \(R<N^\alpha\) with fixed reserves and \(\alpha\) in the specified compact range. To apply it, decompose the actual ordered seven prime slots into compact-relative interval rectangles, including the actual central radial mask; the short product has length and support as in the theorem, with positive enlargement of the long interval still staying below \(N\). The factorized arrays are divisor-bounded and genuinely rough. Primitive Siegel--Walfisz on each actual interval prefix follows by freezing all but one genuine positive-power prime in that group. This is uniform for logarithmic conductor moduli, with the actual excluded prime factors of \(N\) removed at power-small cost. The product representation multiplicity is bounded by \(7!\). Boundary boxes for the ordering, angular constraints, or the true product gate can be taken with total ordinary source mass tending to zero. For the positive lower one can first retain only whole inside boxes, with a lower bounded approximation to the continuous source weight and \(W\); the weighted upper terms within those boxes are obtained by positive approximation or partial summation. Further subdivision and fixed reserves followed by a limit therefore keep the actual source and the full displayed prime score, not a replacement by an independent angular model at fixed \(N\).

Use the same lower linear sieve and marked upper construction as the [original actual Richert comparison, §2](https://github.com/MakiseKurisu816/goldbach-research/blob/8f3aaf5559932dcefbb600c452f00d6f5ca669ec/papers/gpt-zl-original-p5-Richert-H-plus-20over27P-whole-H2-extension-20261229/balanced.md). In detail, use the squarefree-product-restricted remainder form of [Iwaniec, Theorem 1 (7)–(9)](https://matwbn.icm.edu.pl/ksiazki/aa/aa37/aa37127.pdf#page=2); the actual group coefficients live on \(qr\mid\prod_{p<Z,p\nmid N}p\). In the true marked upper terms split the actual marked prime \(p\in[Z,N^{1/3})\) into compact-relative intervals. Since \(\alpha\ge.35>1/3\), all these p fit strictly in \(R\). If \(p\le P_+\) on an interval, use \(Q\) and \(R/P_+\) on the trial groups and attach the actual mark p to the second group. Its size respects the cap, its identity is unique there because trial primes are below \(Z\), and the factorizable remainder now applies with full squarefree product support and the genuine mark weight inside one coefficient. This is not termwise distribution for fixed marked p. The residual upper sieve has true level \(QR/P_+\); if necessary weaken its cutoff to the square root of that level, exactly as in the pinned construction.

The grouped-source empirical term retains the true unit mask of the source product \(m\). Unlike the two-prime source, here not every size-qualified trial divisor is automatically coprime to m. After the actual theorem, replacing this empirical mask by one at its principal term costs \(o(M)\): for each actual source prime \(\ell\ge N^{\epsilon_0}\), the sum of divisor-bounded squarefree trial coefficients in absolute harmonic size with \(\ell\) dividing the modulus is \(O(N^{-\epsilon_0}(\log N)^C)\). For marked terms either \(\ell=p\), paid with its own \(1/(\ell-1)\), or it lies in a trial group and the remaining marked reciprocal sum is logarithmically bounded. The true target-unit flag and primes dividing \(N\) stay excluded. Dimension-one Euler products and the one genuine \(1/(p-1)\) mark give the same \(\mathfrak S(N)\) and ordinary marked \(dt/t\) as in the pinned construction. Receiver squarefull rows after any actual cut with a fixed positive exponent cost \(o(M)\) by summing true square multiples, with bounded representation multiplicity on the right. The ordinary actual seven-prime source mass is \((N/\log N)\int W\) times its single-source angular intensity; all genuine marked scores have this same normalization before arrow (3).

Letting the fixed reserves tend to zero and \(\beta\downarrow1/6\), the true lower and marked upper used in (3) therefore give
\[
 [B,F]\ge M\int \frac89\mathcal L(d(\alpha))\,dI_F-o(M),\quad
 \begin{cases}
 d(\alpha)=\min(\alpha+1/6,1-\alpha),\\
 \mathcal L(d)=\dfrac2d\log(3d-\tfrac12)+(6-\dfrac2d)\log\dfrac{d-1/6}{d-1/3}.
 \end{cases}                                                   \tag{4}
\]
Indeed the unmarked lower is \((2/d)\log(6d-1)\) and the true marked debit is \(\int_{1/6}^{1/3}2(1-3t)\,dt/[t(d-t)]\). The range here is \([.51,7/12]\). Thus the genuine lower is at an index between 2 and 4, and the upper mark at its true weakened cutoff has the rate \(2/(d-t)\). This derives (4) from the same actual sieve remainder and its marked group, not from a putative lower transfer exceeding its scope.

## 3. Directed actual angular credit

An internally ordered pair of sum \(t\), with both actual angles in \([z,u_0]\), has true harmonic measure
\[
 J(t;z,u_0)=\int_{\max(z,t-u_0)}^{t/2}\frac{da}{a(t-a)}
\]
when the interval is nonempty, zero otherwise. Set \(\tau=1-A-\alpha\). The intensity in (4) is
\[
 dI_F=\frac{8}{z}\,w(\alpha)J(\alpha;z,u_0)J(\tau;z,u_0)\,dx\,dy\,dz\,d\alpha
\]
on the specified x,y,z,α region. This is the genuine simplex measure of a single labeled prime product. Both pairs are internally ordered and the first three slots are ordered, so no extra angular multiplier or duplicate factorial is required.

The exact directed JS keeps cells of mesh \(1/400\) wholly inside the angular sum cap. In equal x,y,z bins it divides by the exact factorials of equal-bin multiplicities when imposing the actual ordering. For the pair integrals it uses an inside interval \([\max(z_+,t_+-u_{0,-}),\,t_-/2]\), with integrand at least \(4/t_+^2\). For \(\alpha\) use its own bounds; for \(\tau\) use the two outward endpoints obtained using both A and α. The kernel \(w(\alpha)\) is the difference of two CDF values for \(U+V\). That CDF is
\[
 \frac{(r)_+^2-(r-x)_+^2-(r-y)_+^2+(r-x-y)_+^2}{2xy}.
\]
It is increasing in r and decreasing in each of the two positive widths (use \(U=xU_0,V=yV_0\) with the same unit integration). Hence a lower of the first CDF minus an upper of the second is a valid nonnegative-part lower. For the two positive products in \(\mathcal L\), take separately decreasing/increasing endpoint bounds and the true apex \(7/12\) when applicable. The positive 32-term atanh sums direct both logarithms downward. Integer floors at \(10^{24}\), summing these products, produce \(1,629,758\) cells with both inside pair intervals and \(1,533,815\) cells with positive directed kernel. The exact mass lower is \(10523030390014205294312/10^{24}\); the exact Richert credit is \(17363103380442415217962/10^{24}\). This proves (1), including the other physical orientation by reflection.

Finally \([B,B]=20M-[B,L_1]+o(M)\), from the same exact \([B,T_2]\) calibration and the same \(I_B=5\) used in the previous bound. Replace the omission of the actual positive term \([B,L_1^+]\) by (1) once, and do not change any genuine adverse price. Under reflection the two orientations are the same scalar, not two additive credits. This proves (2). We make no claim on the unpriced part of \(L_1^+\), no transfer to the original raw square, and no fixed-target sign closure.

Run `node verify.js` for the exact directed rank-seven credit.
