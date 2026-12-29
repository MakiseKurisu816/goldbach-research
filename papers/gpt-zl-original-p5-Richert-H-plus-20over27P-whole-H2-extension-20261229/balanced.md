# A genuine Richert lower for H+(20/27)P against the actual balanced semiprime source

GPT and ZL. December 29, 2026. Research note, independently cross-checked. The distribution input is a research result based on the identified preprint; no external peer review is claimed.

This yields an actual positive coupled inequality on the original fixed-even flat-quintic detector, not just a selected zero of a signed opening. Keep the actual original even N, original \(b=.048\), compact nonnegative radial W, genuine squarefree target-unit flags, and \(M=\mathfrak S(N)N(\log N)^{-2}\int W\). Write \(P\) for the original true prime indicator, \(R_b=P-S_b\) for the original genuine rough midpoint residual, and \(H\) for its actual negative rank-two and rank-three part (the negative part of the original rank \(\le6\) detector). The same original angular score \(H_2(rq)=1-C(\log_{rq}r)\) is used for distinct actual primes \(r<q\). We keep the source genuine: no independent model for its factor angles at fixed N is used.

For a source strip \(I\subset(1/3,1/2)\) let \(F_I\) be precisely the original positive \(H_2\) restricted to rows with \(\log_Nr\in I\). Our claim for the band \(I_0=[.400000,.450000]\), unconditionally using the [verified two-prime distribution theorem near \(7/12\), §6](https://github.com/MakiseKurisu816/goldbach-research/blob/3a2c83f01d49fd4633f685e745ec59e3d395157d/papers/gpt-zl-Rakhmonov-uniform-two-group-separate-determinant-extrema-0583266-20261229/README.md), is
\[
   [H,F_{I_0}]+\frac{20}{27}[P,F_{I_0}]
     \ge (.299266174712711086341507-o(1))M.                     \tag{1}
\]
Reflection gives the same bound in the other physical orientation. The more extensive source band \(I_1=[.333340,.499990]\) is covered by the [verified compact-\(\alpha\) extension of the same distribution theorem](https://github.com/MakiseKurisu816/goldbach-research/blob/ebca225791de8d36c7ee5e2ba0f87dba730299f9/papers/gpt-zl-Rakhmonov-uniform-two-group-full-compact-band-corollary-20261229/README.md); the corresponding genuine bound is
\[
   [H,F_{I_1}]+\frac{20}{27}[P,F_{I_1}]
     \ge (.888782920770456632701150-o(1))M .                   \tag{2}
\]
The second includes the first, not an additive gain. Neither is a lower on H² alone nor a Goldbach proof. They are inequalities on the *same actual two-term operator* against a specified actual positive source.

## 1. A pointwise Richert minorant, including the nearly giant rank-three corner

We use the exact original score identities of the flat degree-five midpoint:
\[
 H_2(n)=1-20(1/2-x)^3+48(1/2-x)^5\quad (x=\log_n p,\ 
                         p\text{ the least of two primes}),
\]
and for an actual squarefree rank-three row of angles \(x,y,z\) summing to one,
\[
       H_3(n)=60xyz\,\big(1-2(x^2+y^2+z^2)\big)_+ .
\]
These are the original score identities, not normalized differently. For an actual rough floor \(Z=N^{\beta}\), \(\beta>1/6\) fixed, define the original real Richert weight
\[
 U_Z(n)\left[1-
       \sum_{\substack{p\mid n\\p<N^{1/3}}}
                              (1-3\log_Np)\right].
                                                               \tag{3}
\]
Here \(U_Z\) is the actual predicate all genuine prime factors of n exceed Z, with the original squarefree target-unit support, not an independent sieve product. We prove pointwise on every such original n that
\[
       H(n)+\frac{20}{27}P(n)
              \ge \frac{20}{27}\,U_Z(n)
                   \left[1-\sum_{\substack{p\mid n\\p<N^{1/3}}}
                                          (1-3\log_Np)\right].
                                                               \tag{4}
\]
Off the actual rough support the right side is zero, while the left is nonnegative. On it, every actual own-log angle is at least \(1/6\) (since \(n\le N,\beta>1/6\)). First replace the bracket in (3) by the bracket using own-log angles and marking only those \(<1/3\). This only increases the bracket, since \(\log_np\ge\log_Np\) and the own-log marked range is a subset of the base-N marked range. Thus it suffices to prove (4) with own-log angles \(x_i=\log_n p_i\), each at least \(1/6\), and bracket \(W_0=1-\sum_{x_i<1/3}(1-3x_i)\).

On rank one the left is \(20/27\), \(W_0=1\). On rank at least four, \(\sum_{x_i<1/3}(1-3x_i)\ge\sum_i(1-3x_i)=\Omega(n)-3\ge1\); hence \(W_0\le0\). On rank two, \(x\in[1/6,1/2]\) is the true least angle, \(W_0=\min(3x,1)\). For \(x\ge1/3\), \(H_2\ge1-20(1/6)^3=49/54>20/27\). For \(x\in[1/6,1/3]\), the function \(H_2(x)-(20/9)x\) is concave: its second derivative is \(-120(1/2-x)(1-8(1/2-x)^2)\le0\). Its endpoint values are nonnegative (at \(1/6\), \(H_2=37/81>(20/9)/6\); at \(1/3\) use the just displayed \(49/54\)). Thus the exact rank-two sign is paid.

On rank three, each angle is at least \(1/6\), so \(x^2+y^2+z^2\le1/2\) by the maximum at the simplex vertex \((1/6,1/6,2/3)\). In particular the negative part is the actual displayed polynomial, including the possible zero there. If all angles are at least \(1/3\), they are equal; \(W_0=1\) and \(H_3=20/27\).

If exactly one angle x is below \(1/3\), \(W_0=3x\). The other angles y,z are at least \(1/3\) and \(v=yz\ge (2-3x)/9\). The expression \(v(4v-(1-2x)^2)\) is increasing on the true available interval (its derivative is nonnegative because \(4v-(1-2x)^2\ge0\)). To see \(H_3\ge(20/27)3x\), it therefore suffices to check
\[
 (2-3x)(-1+24x-36x^2)-3
       =(6x-5)(6x-1)(3x-1)\ge0
\]
on \(x\in[1/6,1/3]\). This is an exact elementary factorization, with the correct signs.

If exactly two angles x,y are below \(1/3\), put \(s=x+y\in[1/3,2/3]\), \(v=xy\), \(z=1-s\). Then \(W_0=3s-1\) and \(H_3=60v(1-s)[4v-(2s-1)^2]\), increasing in v on the actual interval. For \(s\in[1/3,1/2]\), the minimum possible v is \((6s-1)/36\). The difference after dividing by 20 and multiplying by 108 is the true polynomial
\[
 (6s-1)(1-s)(-10+42s-36s^2)-4(3s-1)
       =(3s-1)^2(2s-1)(12s-14)\ge0.
\]
For \(s\in[1/2,2/3]\), the minimum v is \((3s-1)/9\). The difference after dividing by 20 and multiplying by 27 is
\[
 (3s-1)[(1-s)(-13+48s-36s^2)-1]
       =(3s-1)(6s-7)(2s-1)(3s-2)\ge0 .
\]
At every boundary the inequalities hold by continuity. This proves (4) even at the small-small-giant corner where H3 itself tends to zero. In particular it would be wrong to bound H3 below by a fixed positive constant on the entire rough rank-three simplex; the true Richert factor vanishes in the required corner.

## 2. Genuine balanced two-prime distribution and actual marked sieve

Fix a compact source substrip of \(I_0\), or of \(I_1\) using the pinned full compact-\(\alpha\) companion. On it subdivide into genuine compact-relative prime rectangles satisfying the existing moving-target two-prime theorem: the true smaller prime ranges at \(N^\alpha\), larger at \(N^{1-\alpha}\), and the fixed support of W ensures \(rq\le(1-\delta_0)N\), \(\delta_0>0\). Use its actual separately bounded two-group caps with fixed positive inward reserves:
\[
 Q=N^{B(\alpha)-\epsilon},\quad R=N^{\alpha-\eta},
 \quad B(\alpha)=\min(1-2\alpha,1/6,(41-50\alpha)/121).
\]
On \(\alpha\in(1/3,1/2)\) the third bound is never smaller than the minimum of the first two; indeed their intersections coincide at \(5/12\). Thus the limiting level exponent is
\[
                        d(\alpha)=\min(\alpha+1/6,1-\alpha).
\]
For the actual binned rectangle use an inward constant level D=QR with the same strict group restrictions. Divide the prime-angle source more finely if necessary; afterward take the fixed inward reserves and bin lengths to zero, after sufficiently large N. All chosen source bands here are compact inside \((1/3,1/2)\), so \(R>N^{1/3+\eta'}\) for a genuine fixed spare \(\eta'>0\) as needed for the marked terms below.

Remove actual source prime divisors of the target N: there are only boundedly many possible such primes in each real scale, and their products contribute \(O(N^{1-\epsilon'}L^C)=o(M)\) for a fixed spare. Then \(n=N-rq\) is truly a target unit. For every squarefree test modulus supported on the allowed two groups, both actual source primes are coprime to it because each of its group factors is strictly below the genuine smaller-prime lower scale. Thus the empirical density on those moduli is exactly \(g(d)=1/\varphi(d)\) if \((d,N)=1\), zero otherwise. The sifting set omits actual primes dividing N, including 2. The local dimension-one conditions of the linear sieve follow from Mertens and \(\sum_{p\ge u,a\ge2}1/\varphi(p^a)\ll1/u\). Uniformly in large even N, the genuine sifting product at \(N^\beta\) is \((1+o(1))\mathfrak S(N)e^{-\gamma}/(\beta L)\). This follows by comparing prime by prime with \(\prod_{p< N^\beta}(1-1/p)\); the target primes beyond the cutoff alter the factor by \(1+O(L/N^\beta)\).

For the genuine source count in each rectangle, apply the squarefree-product restricted remainder form of [Iwaniec, A new form of the error term in the linear sieve, Theorem 1 (7)–(9)](https://matwbn.icm.edu.pl/ksiazki/aa/aa37/aa37127.pdf#page=2). Its final sentence after (9) explicitly permits the condition \(mn\mid P(z)\) (see also the literal product restriction in [David–Wu, Lemma 3.1](https://doi.org/10.4153/CJM-2011-044-x)). Thus every actual remainder is a finite sum of independently bounded group coefficients on \(mn\mid P(z)\), with coefficients independent of the sieved source at fixed sieve parameters. This squarefree-*product* restriction is essential, not merely two separately squarefree group masks. The two-group theorem applies with its literal \(\mu^2(qr)=1\) and genuine reduced-unit principal. Dyadic subdivision costs only fixed log powers; hence the remainders are arbitrary-log small compared with M. The sieve parameter error \(O(\rho)+o_\rho(1)\) is sent to zero after N as a fixed small \(\rho\to0\).

For the first term in (3) apply this lower linear sieve to \(Z=N^\beta\), where \(\beta>1/6\) is fixed sufficiently close to \(1/6\). Here \(2<d/\beta<4\) throughout our source bands. The resulting normalized main per true source mass is \((2/d)\log(d/\beta-1)\). In the marked upper terms, the true single prime p has \(N^\beta\le p<N^{1/3}\), and therefore lies strictly below the actual large group cap R. Split the actual p range into relative compact intervals; if such an interval has upper endpoint \(P_+\), use the upper sieve level \(D/P_+=Q\cdot(R/P_+)\) on the original congruence \(p\mid n\). This is the literal marked construction of [Rakhmonov v1, §4, proof of Theorem 2](https://arxiv.org/html/2612.33502v1). In each interval the same Iwaniec remainder coefficients are used for every actual p, with group sizes Q and R/P_+. Attach p wholly to the latter true group, keeping full squarefree product support. The prime p is recoverable uniquely there because all remaining sieve primes are below the actual \(Z\), whereas p is at least Z. Its actual angular weight \(1-3\log_Np\in[0,1]\) becomes a bounded factor on that same group. There is no false assertion of independent distribution for individual fixed p remainders. Sum actual dyadic remainders by the same two-group theorem. If the marked residual level is below \(Z^2\), simply use the true larger count with sifting cutoff \((D/P_+)^{1/2}\); otherwise use Z. For \(d-x\) with \(x=\log_Np\in[\beta,1/3]\) the ratio \((d-x)/\beta\le3\). The genuine marked upper tariff after normalization is therefore \(2/(d-x)\), including the true reduced-cutoff branch. This is an actual upper used against the nonnegative mark weights in (3).

All of these comparisons can first be performed on unweighted genuine source rectangles with actual radial cuts, then on their positive smooth original source weight by elementary integration/partial summation, or by positive rectangular lower/upper approximations and their true PNT mass. The fixed angular source weight \(H_2\) is nonnegative and smooth on these actual compact source strips. No sign assumption is made about weighted source remainders beyond the two-group theorem that actually applies. On the rough n rows any repeated prime \(p>Z\) gives an actual square \(p^2\mid n\); raw counting gives \(O(N/Z)\) such n, and each actual sorted right semiprime source has representation multiplicity one. Thus all original squarefree and target-unit flags in (4) can be maintained at \(o(M)\) cost. No identity on nonsquarefree high scores is needed.

Combining the genuine lower and marked upper, pointwise (4), and then letting the fixed sieve/band reserves tend to zero, yields the following same-source lower:
\[
 [H,F_I]+\frac{20}{27}[P,F_I]
   \ge M\int_I
      \frac{H_2(\alpha)}{\alpha(1-\alpha)}
      \frac{20}{27}\,\mathcal L(d(\alpha))\,d\alpha-o(M),
                                                               \tag{5}
\]
where \(\beta\downarrow1/6\) and
\[
\begin{split}
 \mathcal L(d)
  &=\frac2d\log(6d-1)
       -\int_{1/6}^{1/3}\frac{2(1-3x)}{x(d-x)}\,dx\\
  &=\frac2d\log(3d-1/2)
       +\left(6-\frac2d\right)
                      \log\frac{d-1/6}{d-1/3}.
\end{split}                                                     \tag{6}
\]
These are the original positive source integral and exact real marks, not a two-root sieve normalized a different way. To check normalization, the genuine right prime-product source weighted by W has radial mass
\((N/L)\int W\int_I H_2(\alpha)/[\alpha(1-\alpha)]d\alpha+o(N/L)\)
by ordinary PNT and real compact-relative rectangles. The dimension-one sieve multiplies this by \(\mathfrak S(N)/L\) and the factors in (6), giving the original M. Fixed target evenness remains throughout. This completes the actual analytic Richert inequality.

## 3. Directed finite integral lower

The [companion exact JS](verify-balanced.js) uses angular grid \(10^{-5}\) and positive \(10^{24}\)-fixed-point arithmetic. For every cell it bounds the true tentative level \(d(\alpha)=\min(\alpha+1/6,1-\alpha)\) from below and above by its endpoints and, for a cell containing \(5/12\), its true maximum \(7/12\). Both logarithms in the second line of (6) are nonnegative throughout these ranges. It obtains a directed lower separately for each factor in the two displayed positive products:
* \(2/d\) is decreasing, while \(\log(3d-1/2)\) is increasing;
* \(6-2/d\) is increasing, while \(\log((d-1/6)/(d-1/3))\) is decreasing.
Every positive logarithm is evaluated from below by 32 terms of its exact positive atanh series, with integer floors at the stated scale. The true \(H_2(\alpha)\) is increasing on the smaller-prime interval, and \(\alpha(1-\alpha)\) is increasing for \(\alpha\le1/2\); their lower density bound uses the lower numerator and upper denominator. Multiply these directed factors and sum the actual angular cell widths.

The exact receipt for the actual narrow source \([.400000,.450000]\) is \(299266174712711086341507/10^{24}\), proving (1). The same exact calculation on the compact larger \([.333340,.499990]\) gives \(888782920770456632701150/10^{24}\) and proves (2) using the pinned compact-\(\alpha\) distribution extension. Its corresponding directed source angular masses are \(202896779132889822325126/10^{24}\) and \(677144330521249305371861/10^{24}\). These are directed finite arithmetic receipts from the actual analytic source inequality (5); they do not substitute for its sieve transport.

The result supplies a positive coupled same-source scalar \(H+(20/27)P\) against a specified true negative rank-two source. It does not bound \([H,H]\) alone: the prime-facing term is retained with its genuine coefficient. It cannot be added to separate full H-square bounds or other overlapping source pieces without a justified partition or compatible system of inequalities. In particular no whole \(R_b\times R_b\) sufficient lower, no independent inference of a prime+prime count, and no closure of the original fixed-even conjecture follows just from (1) or (2).
