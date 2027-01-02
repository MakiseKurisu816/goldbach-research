# R91 — Quantitative fixed-rank colour debit from exact zero-mean kurtosis

January 2, 2027. Same genuinely completed actual finite real-colour Gram and original measure as R59, R85 and R88. This strengthens the finite-group debit on the measured actual profile, not its occurrence: no proof of uniform positive V, no reserve increase, no strong Goldbach proof.

## 1. Definitions and the sharp finite-coordinate variance control

Let c=80/29, r=c/2=40/29, a=1/r²=841/1600, h=(c−2)/c=11/40, C=c−1=51/29. At each admissible paired point the two genuine m-colour vectors have 0<=q_e,q'_e<=c and separate means 1. With uniform local colour mean E_e, put

  x=(q+q')/c−1, y=(q−q')/c, z=y²,
  D=(sqrt(1−(x+y)²)−sqrt(1−(x−y)²))/2.

Thus |x|+|y|<=1, E_e(x+h)=E_e y=0. As in R88 define t=E_e(x+h)², w=E_e y², s=t+w=a v, local debit Zloc/r²=t+E_e D². Integrating over original probability measure gives V=E v, Z=E Zloc, E_-<=C−Z.

For any zero-mean real m-vector, set κ_m=(m−2)²/(m−1). Then

  Var_e(y²) <= κ_m w².                                      (1)

Proof of the sharper exact fourth-moment bound: normalize Σy_i²=1 (zero norm is trivial) and maximize Σy_i⁴ on the compact zero-sum sphere. For m=2 equality is immediate. For m=3 the identities (Σ y_i)²=0 and (Σ_{i<j} y_i y_j)²=Σ_{i<j} y_i² y_j² (the omitted terms are 2 y_1 y_2 y_3 Σ y_i=0) give Σ y_i⁴=1/2. In general the two constraint gradients 1 and 2y are independent. Lagrange multipliers imply every distinct coordinate is a root of the cubic p(u)=4u³−2L u−M; hence at most three distinct coordinates occur. If three distinct roots A<B<C0 occur, their sum is zero. At a maximum a repeated extreme root would give tangent variation +1,−1 on two equal coordinates, both first-order constraints satisfied, and Hessian quadratic form 2p'(A)>0 or 2p'(C0)>0, contradicting the constrained second-order necessary condition. The strict positivity follows from p(u)=4(u−A)(u−B)(u−C0). Therefore extremes occur once and B has multiplicity m−2. The zero-sum condition and root-sum identity give (m−3)B=0, so for m>3 B=0, A=−C0, and Σ y_i⁴=1/2. If exactly two distinct coordinate values have multiplicities l and m−l, the constraints give Σ y_i⁴=m/[l(m−l)]−3/m <= m/(m−1)−3/m, attained at l=1. For m>=4 this exceeds 1/2. A single coordinate value is impossible. Thus, for every m>=2, E_e y⁴/(E_e y²)² <= (m²−3m+3)/(m−1), proving (1). The argument needs no independence among genuine colour coordinates. As an independent simpler backup, y_i²<=(m−1)w by zero mean and Cauchy, hence Var_e(y²)<=(m−2)w²; replacing κ_m by m−2 also validates all bounds below but weakens the constants.

## 2. Covariance-tangent lower bounds

Use the exact semicircle identity from R85/R88: D² >= x² z/(1−x²−z) >= g(x)z, where g(x)=x²/(1−x²). The simultaneous boundary cases have zero numerator and are interpreted directly; at x=±1, z=0. On (-1,1), g is convex with g''(x)=2(1+3x²)/(1−x²)^3>=2. At x=−h its value is ρ=h²/(1−h²)=121/1479 and its slope is −k, where k=2h/(1−h²)^2. Therefore, including the boundary for the product with z,

  D² >= [ρ−k(x+h)+(x+h)²] z.

Let B=E_e[(x+h)z]. Since E_e(x+h)=0, (1) and covariance Cauchy give B²<=κ_m t w². With w>0, weighted Cauchy also gives E_e[(x+h)² z]>=B²/w. Consequently

  Zloc/r² >= ρs+(1−ρ)t−kB+B²/w.
  
For κ_m>0 combine t>=B²/(κ_m w²) and complete the square in the real B, without assuming its sign:

  Zloc/r² >= ρs−k² κ_m w²/[4(1−ρ+κ_m w)]
             >= ρs−k² κ_m s²/[4(1−ρ+κ_m s)].

The last function w²/(1−ρ+κ_m w) is increasing for w>=0 and w<=s. For w=0 we have Zloc/r²>=t=s, so the same conclusion holds. For m=2, κ_m=0 forces B=0 directly and Zloc>=ρv. Thus for every m>=2,

  Zloc >= ρ v − D_m v²/(A+B_m v),                         (2)
  D_m=a k² κ_m/4, A=1−ρ, B_m=a κ_m.

This is a true local estimate regardless of the distribution of actual profiles. It weakens if v is large, where the separate R85 mean-balanced bound remains available. In particular, putting d_m=D_m/A, the simpler quadratic bound is Zloc>=ρ v−d_m v². Note this is a local quadratic lower bound; do not replace the negative E v² term by −V² after integration.

## 3. Uniform linear coefficients (local combination before integration)

R85 proved Zloc>=λ v+β v² with λ=121/1721, β=4986289/176230400, using the same local mean constraints. For v>0 combine the two local inequalities:

  Zloc/v >= max( λ+βv, ρ−d_m v ).

The first function is increasing and the second decreasing; their intersection gives the valid, explicit rational uniform coefficient

  L_m = λ+ β(ρ−λ)/(β+d_m).
  E_- <= 51/29−L_m V.                                    (R91)

This is strictly above λ for all fixed finite m, and much stronger than R88's conservative finite-rank improvement. It gives exactly ρ for m=2 (where the sharper R88 nonlinear optimum is still retained). For illustration, m=4 L_4=89857388872493/1225217184780307≈.07333996779; m=8 L_8≈.07128473049; m=16 L_16≈.07071327237; m=32 L_32≈.07049398509; m=64 L_64≈.07039723043. All are lower debit coefficients on genuinely completed actual Gram, not actual values of V.

Keeping the denominator in (2) yields a stronger algebraic linear coefficient. Let v_* be the unique positive intersection of λ+βv with ρ−D_m v/(A+B_m v). For κ_m>0 its exact equation is

  β B_m v_*²+[β A+D_m−(ρ−λ)B_m] v_*−(ρ−λ)A=0.

The positive root exists and is unique since the constant term is negative and leading term positive. The monotone comparison on v>=0 gives Zloc/v>=L'_m=λ+β v_*. For m=2 simply L'_2=ρ. Numerically m=4 L'_4≈.07352968516, m=8 .07138385252, m=16 .07075978498, m=32 .07051634243. The rational L_m or the stronger algebraic L'_m may be used together with the exact R85 nonlinear envelope by taking whichever valid debit is largest; no extra cross-ledger credit.

## 4. Rate of improvement is of correct order over finite scalar cap profiles

As m→∞, κ_m=(m−2)²/(m−1)~m, so L_m−λ is positive with order 1/m. There cannot be an improvement of larger asymptotic order using mean balance and caps alone. Indeed for m>=3 let p=1/m, place one coordinate at x=0,y=1 and all m−1 others at x=−h/(1−p),y=−p/(1−p). They satisfy both exact mean balances and |x|+|y|<=1 because p<=(1−h)/2 for m>=3. They correspond to q=r(1+x+y), q'=r(1+x−y) with the required cap and mean. The semicircle identity f(u,z)=(1−u−z−sqrt((1−u−z)²−4uz))/2 gives exact ratio

  Zloc/v = λ + (1−p)² f(h²/(1−p)², p²/(1−p)²) / [p(1+h²)].

For small p, f(u,z)=u z/(1−u)+O(z²) uniformly near u=h²<1, so this ratio equals λ+[ρ/(1+h²)]/m+O(m^-2). This is only an upper obstruction on any universally valid finite-coordinate scalar coefficient, not a realized prime profile. Hence the R91 lower coefficient improvement has the right order in m, although its sharp constant and exact finite-m optimum remain open. In particular cap and mean balance still allow q=q'=1 everywhere and V=0; no forced positive actual V follows.

## 5. Independent exact arithmetic checks

Generated 1,500 deterministic integer paired cap profiles at m=2,4,8,16,32,64 (250 each), each q,q' vector sum 29m and coordinate 0..80, scaled by 1/29. Using BigInt rational arithmetic independently computed exact t,w,v, Var(z), and the weaker lower proxy for D² given by g(x)z. All 1,500 checks of (1), the simple quadratic bound and stronger rational (2) passed. The latter was strictly stronger than the simple quadratic bound in 1,250 cases. The uniform rational L_m was checked independently against the alternative rational lower proxy x²z/(1−x²−z) on these same vectors, with exact boundary convention; all passed. Proof rests on the analytic identities, not the finite fixtures.

No claim of an actual positive lower bound for V or prime-pair positivity. Ordinary reserve .082685214963466057M and conditional deficit 11/1536 unchanged.