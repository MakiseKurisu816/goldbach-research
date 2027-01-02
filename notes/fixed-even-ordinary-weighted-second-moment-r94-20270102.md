# R94 — Weighted second-moment colour closure at finite rank

January 2, 2027. Same genuinely completed actual finite real-colour Gram and original measure as R59–R91. A stronger deterministic coefficient in the debit, sharp for two through six colours; no positive uniform actual profile is shown and no unconditional reserve increase.

## 1. Setup

Use R91 notation c=80/29, r=c/2=40/29, a=1/r²=841/1600, h=11/40, H=h²=121/1600, rho=H/(1−H)=121/1479, and lambda=H/(1+H)=121/1721. For the actual paired m-colour coordinates 0<=q_e,q'_e<=c, whose separate uniform means are 1, let

  x=(q+q')/c−1, y=(q−q')/c, z=y², 
  D=(sqrt(1−(x+y)²)−sqrt(1−(x−y)²))/2.

Then |x|+|y|<=1, E_e(x+h)=E_e y=0. Put t=E_e(x+h)², w=E_e z, s=t+w=a v. The actual local debit satisfies Zloc/r²=t+E_e D², with V=E v and E_-<=51/29−E Zloc. From the exact semicircle identity, D²>=x² z/(1−x²−z) where denominator positive. On its zero set xz=0 and the right side is defined as zero; the domain |x|+|y|<=1 implies this. The exact R91 fourth-moment inequality gives Var_e(z)<=K w², K=(m−2)²/(m−1).

## 2. Weighted second-moment certificate

Write E_e as E throughout this section. Suppose s>0, t,w>0. Let b=E[(x+h)z]/w and u=t/s. Covariance Cauchy and the R91 variance inequality imply b²<=K t. Also by covariance Cauchy without the fourth-moment upper bound, E z² >= w² + b² w²/t. Weighted Cauchy gives E[x²z]>=w(h−b)². Define T=E[z(1−x²−z)], which is nonnegative. A second weighted Cauchy applied to the semicircle bound gives, if T>0,

  E D² >= (E[xz])²/T = w²(h−b)²/T.

The two moment inequalities imply T<=w D0, D0=1−(h−b)²−w−b²w/t, so D0>=0. If D0>0 and T>0 this gives

  E D² >= w(h−b)²/D0.                                     (1)

The cases T=0 or D0=0 are addressed directly below.

Take any 0<L<=rho, and aim to prove t+E D²>=L s. If u>=L this follows immediately. If t=0 then x=−h at every coordinate and E D²>=rho w directly; if w=0 then t=s. For m=2, K=0 implies b=0 whenever t,w>0, and T<=w(1−H) gives E D²>=rho w. The case T=0 with w>0 is then impossible, since it would force E[xz]=0 but E[xz]=−hw. Thus we need only m>=3 and 0<u<L, where K>0.

When T>0, (1) yields the desired bound if the following inequality holds:

  (1+L−2u)(h−b)²+(L−u)(1−u)b²/u >= (L−u)(1−w).          (2)

Indeed (2) is the rearranged inequality (1−u)(h−b)² >= (L−u)D0. From b²<=Kt=Kus we obtain w=(1−u)s >= (1−u)b²/(Ku). Consequently (2) follows from the stronger sufficient scalar inequality

  A(h−b)² + C(L−u)(1−u)b²/u >= L−u,
  A=1+L−2u, C=1+1/K.

Both quadratic coefficients are positive on 0<u<L. Minimizing over unrestricted real b shows that the minimum is strictly greater than L−u whenever

  Q(u)= C H(1+L−2u)(1−u) − u(1+L−2u) − C(L−u)(1−u)>0.   (3)

In this case (2) is strict. This automatically handles the zero-denominator branch: T=0 implies xz=0 pointwise (by |x|+|y|<=1), hence b=h; then D0>=0 and strict (2), in its equivalent rearranged form, would imply 0>(L−u)D0, contradiction. So T>0 and D0>0 in this branch, without any assumption of positivity of the measured profile. 

Expanding Q gives d+b1 u+c2 u² with rational coefficients

  d=C[H(1+L)−L],
  b1=C[1+L−H(3+L)]−(1+L),
  c2=2+C(2H−1).

Hence a positive polynomial on the open interval (0,L) proves the uniform local and integrated bounds

  Zloc >= L v,            E_- <= 51/29−L V.                (R94)

The proof uses only the actual completed finite-colour Gram, not independence or a higher-colour extension of the completed chart.

## 3. Sharp low-rank and explicit all-rank coefficient

For m=3,4,5,6 take L=rho. Here d=0. For m=3, c2 is negative but b1 and b1+c2 L are both strictly positive. For m=4,5,6, b1 and c2 are strictly positive. Thus Q(u)>0 on 0<u<L. Together with m=2 this proves the sharp uniform linear slope rho=.08181203515889114 for m=2 through 6. Sharpness in the scalar cap-profile class follows by x=−h constant and y=(epsilon,−epsilon,0,...,0) with epsilon tending to zero, keeping both separate means and caps; t=0 and D²/z tends to rho on the two nonzero coordinates. This does not assert realization of such profiles by the prime carrier.

For m=7 through 15, choose the following finite exact rational coefficients L (each denominator 10^7). For each, c2>0 and 4 c2 d−b1²>0, so the polynomial is positive on the entire real line. Exact integer rational computations verified all these inequalities, not a floating-point test.

m:     7       8       9       10      11      12      13      14      15
10^7L: 816131  807460  797554  788326  780179  773095  766948  761596  756912

For m>=16 take L=HC/(1+HC). We have C<=211/196<1/(1−H), thus c2>0, Q(L)=0, and by direct simplification Q'(L)=[C(1−H)−1]/(1+HC)<0. Since Q is convex, it is strictly decreasing on [0,L], proving Q(u)>0 for u<L. This L<=rho because C<=1/(1−H) and H>0. The exact formula gives L16=.0752835924760638, L32=.0725539738163953, L64=.0713780020283409, L128=.0708305516398570. In particular

  L_m=lambda+lambda(1−lambda)/m+O(m^-2).

Indeed C=1+1/K=1+1/m+O(m^-2). As R91's scalar examples show, improvement over lambda cannot have larger asymptotic order in this cap-profile class. The old R91 denominator-intersection coefficients at m=4,8,16,32 were respectively .07352968516,.07138385252,.07075978498,.07051634243; the new coefficients at those ranks are .08181203516,.080746,.07528359248,.07255397382. The independent R85 quadratic inequality and any exact R88 nonlinear coefficient remain valid alternatives; take whichever debit is strongest, do not add them.

## 4. Exact checks and scope

An independent BigInt rational check of d,b1,c2 verified the endpoint/monotonicity certificates for m=3..6 and the exact positive discriminant margins for m=7..15. For example m=8, 4 c2 d−b1²=11418981178957/30720000000000000000. For m=7 the margin is 67213325305052039/160000000000000000000000; for m=15 it is 7227643920655799/28561000000000000000000. Another exact BigInt rational check generated 1,260 mean-balanced paired integer cap profiles at m=2,3,...,16,32,64,128 (70 for each rank), q,q' scaled by 1/29 with coordinates 0..80 and exact sums 29m. The deterministic generator initialized all coordinates to 29, then performed 12m random bounded transfers using a seeded 32-bit LCG (seed 987654321, multiplier 1664525, increment 1013904223). The rational semicircle proxy E[x²z/(1−x²−z)] plus t satisfied the new R94 bound in every one of the 1,260 fixtures, zero violations. This independently checks the weaker proxy itself, not just the full D². The proof remains analytic.

No uniform positive V is shown: the profile q=q'=1 remains compatible with all the scalar hypotheses and yields V=0. Ordinary unconditional reserve .082685214963466057M and conditional spectral deficit 11/1536 unchanged. No strong Goldbach proof claimed.
