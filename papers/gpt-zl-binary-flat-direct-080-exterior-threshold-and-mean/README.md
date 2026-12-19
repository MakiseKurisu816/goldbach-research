# Direct .080 D_out: exact dyadic obstruction and independent threshold check

**GPT and ZL.** Keep one fixed even target at a time, exact native flat degree-five one-prime detector, the original central smooth radial W, and original normalizer M_N. This uses the same D_out as the [true .080 two-tag bank at 8f30e18f](https://github.com/MakiseKurisu816/goldbach-research/blob/8f30e18f/papers/gpt-zl-binary-flat-080-signed-two-tag-bank/README.md): minus the signed weighted rank-two and rank-three exterior outside that bank B. No rank-two row lies in B. The newly [published three-tag bank C](https://github.com/MakiseKurisu816/goldbach-research/blob/0f7fe6a0/papers/gpt-zl-binary-flat-disjoint-three-small-tag-bank/README.md) has ranks 4–8, hence leaves this low-rank statistic unchanged. The note proves an obstruction to a prospective joint upper with a positive G_w charge, not an obstruction to the conditional G_w=0 ceiling.

## Checked sufficiency

The exact identity splits G_w into the direct .080 calibration [P,S_.080], the true signed B and C terms, negative D_out, the nonnegative unselected rank-4–6 terms, and the genuine residual high-even term. True odd ranks at least 7 vanish. B and C are disjoint. The independently checked extension of [the published directional J4/J6 estimate](https://github.com/MakiseKurisu816/goldbach-research/blob/2a005dec/notes/fixed-even-flat-070-high-even-adverse-debit.md) uses the genuine .080 whole-product factor 3.441243, takes the nonnegative actual adverse part at ranks 8, 10, 12, and applies to every subset of genuine .080 rows. The exact sum of its 120-cell rational enclosures is 251850116264713172405/10^24 (rank receipts 251814611425100754587, 35504839608217323, 4200495), after multiplying by the product-source factor. Use strict price .00025186. Both banks already paid their own adverse rank 8; the price is used only on their exact complement.

Consequently a uniform D_out≤theta M_N, where theta=2.17561077+.06119119+.00012571983−.00025186=2.23667581983, suffices, with strict slack from the direction of the input decimals. Neither this inequality nor the G_w=0 version has been proved.

## Actual dyadic mean and exact selected rank-three integral

Let the dyadic probability weighting of fixed even N in (X,2X] be proportional to M_N. Normalize by sum M_N, not by raw target counts. On this averaged statistic, the genuine rank-j prime-product tuples paired with a true opposite prime give angular density dx_1⋯dx_{j−1}/(j! prod x_i) before sorting. This follows from ordinary terminal PNT and reciprocal prime harmonics in genuine finite literal product boxes AFTER summing the even targets. Small angular boundary collars shrink after taking X→∞; log N and log X differ by O(1) and central physical log n and log N likewise. All actual primes are large and odd, so each genuine sum is on an even N. Squarefree failures and target contacts cost a power: repeated primes have size ≥X^.08 and square divisibility bounds; a true opposite prime of size ≍X cannot divide the composite source with all remaining factors above X^.08. Prime-pair diagonal is negligible. The same literal average gives mean G_w/M_N→1. The normalized even singular factor has mean 2, cancelling the half-density of even targets. For example write S(N)=2C_2 prod_{p|N,p>2}(1+1/(p−2)); averaging over fixed even divisibility gives cancellation since prod_{p>2}(1+1/(p(p−2)))=1/C_2. The divisor expansion is dominated in the average because each d≤2X has O(X/d) multiples and the reciprocal Euler product converges; smooth J_N has the same mean by partial summation.

For the full native ranks 2 and 3 above a=.080, the averaged signed debit is
 A(1/2)−A(a)+(5/3)u²(1−u²),   u=1−3a,
 A(x)=12x^4−24x³+14x²−2x−2log(1−x).
The first term integrates the actual rank-two debit F(x)/[x(1−x)]. For rank 3 normalize x_i=a+u t_i on the unit simplex; its area is u²/2, E sum x_i²=1/3+u²/6, and the signed angular integrand is −60(2 sum x_i²−1)/3! before sorting.

The only adjustment from the complete rank-2/3 mean to D_out is to ADD the true selected favorable rank-three contribution of B (B contains no rank two). On the true winning .06119119 cells define A,B as the sum-bin endpoints and y∈[lo,hi] as the actual second tag. There is exactly one ordering of x≤y, z=1−x−y. The genuine cofactor roughness imposes no further condition in rank 3: z≥1−.293=.707, while each retained e has 2e<d<.6. The terminals' reciprocal exactly cancels in the original rank-three weight: 60xyz(2(x²+y²+z²)−1) times the actual ordered 1/(xyz) measure, leaving 60(4x²+4y²+4xy−4x−4y+1). Integrate with max(.080,A−y)≤x≤min(y,B−y). At scale E=280000, set X=E x,Y=E y. After the factor 20/E^4, a primitive in X is
 4X³+(6Y−6E)X²+(12Y²−12EY+3E²)X.
Split the Y interval at A−.080 and B/2 (with the variables at the same scale); the two limits are affine, so the difference is a cubic and the exact shared integration denominator is 12. For the exact receipt, rerun the published winner-selection code (strict q>best tie rule), retain the winning lo,hi unchanged, and accumulate this exact integral using the published polynomial segment algorithm. Outputs: selected 10587, bank floor 61191193491202707929989, numerator 2772839326015987200000, denominator 73758720000000000000000 (=12 E^4). No additional factor z or 3! occurs after the actual x≤y sorting; no candidate selected on bank score other than the original winners is used. The newly added C has no low ranks and therefore has no effect on this mean.

Directed receipts at scale 10^24, from the rational polynomial parts above and the positive-atanh interval for log(46/25) using v=21/71 through its 101st power and the geometric tail:
 full .080 rank-2/3 mean in [1958358023241788502044906,1958358023241788502045010]
 exact D_out mean in [1995951399672615761520124,1995951399672615761520229].
In particular D_out's mean is about 1.99595139967261576152. Thus a uniform unconditional upper (lambda G_w+D_out)≤theta M_N requires lambda≤.240724420157384238479876 (outward weaker .24072442016). This does not refute a bound under G_w=0.

## Quantitative obstruction for a quarter charge

Set Y_N=(D_out+G_w/4)/M_N. Its actual dyadic weighted limit is above theta by at least .009275579842615761520124. The separately [published clipped low-rank upper](https://github.com/MakiseKurisu816/goldbach-research/blob/b52c1a3b/papers/gpt-zl-binary-flat-080-clipped-low-rank-cap/README.md) gives .8697724545… G_w+D2+D3^−<3.930694 M_N. Since D_out≤D2+D3^− and G_w≥0, Y_N<3.930694. Therefore the limiting inferior M_N-weighted fraction of actual even dyadic targets with Y_N>theta is at least (mean−theta)/(3.930694−theta), which exceeds .00547548 (0.5475%). This is a density of violations of a proposed uniform joint upper, not a density of Goldbach exceptions. The same also implies a positive ordinary lower proportion: sum J_N S(N) is of size X²/log²X over even dyadic targets; sum S(N)^2 is O(X), from expansion of prod_{p|N,p>2}(1+2/(p−2)+1/(p−2)^2) with O(X/d) multiples and a convergent reciprocal product. As J_N is comparable to X/log²X on the dyad, Cauchy then gives a positive ordinary proportion whenever the weighted fraction is bounded below.


## Appendix: revised high-even adverse price for any physical subset

Use published directional angular bound (2) from [the directional high-even note](../../notes/fixed-even-flat-070-high-even-adverse-debit.md) with exactly the same flat C. This pointwise majorant is independent of any particular angular floor. For sorted angles x, J_s=1/[(x1+..+xs)prod_{i>s} x_i], it gives
    (S_r/w)_+ <= 2^r prod_i x_i [20(1/2−2^(5−r)) J4 + (297/2) J6].
This bounds any actual downside R=-S on the chosen native composite rows. Physical min angle >.080 since n<N, true ordinary floor implies stronger physical floor; compact angles allow replacement of log n by log N in angular source transfer with o(M), via continuous tagged box subdivision and boundary collars. Only ranks r=8,10,12 possible. Replace initial weight factor 4 in the old positive model transfer by audited true switched WHOLE prime-product factor 3.441243, allowable for any fixed actual r≥3 with least ordinary x∈(.080,1/r] all inside first tier. Underlying exact prime source decomposition short genuine prime, the other r−1 genuine prime factors divisor-bounded multiplicity; empirical independence at fixed target is NOT used. Original physical adverse bound applied as nonnegative continuous test on each angular cell. Applying it to an arbitrary subset is safe by enlarging only a nonnegative majorant.

Same exact angular integration as the old envelope: set h=1−r a with a=.080; x_i=a+h y_i. Uniform r-simplex largest coordinate CDF is inclusion-exclusion F_r(u)=sum (-1)^j binom(r,j)(1−ju)_+^(r−1). Divide [0,1] into 120 bins. In the sorted simplex the vertices are y with r−j leading zero entries and j final entries 1/j; clip by y_max<=upper cell endpoint, new vertices are included old vertices and intersections of all edge segments crossing that plane. J_s and sum of J_s are convex (logs are minus logs of positive affine functions), so maximum on each clipped polytope occurs at one of these vertices. Include the entire exact increment of largest-coordinate CDF once, all terms nonnegative. Multiply by h^(r−1)/((r−1)!r!) to restore both simplex volume and correct unordered prime multiplicity. Exact directed Python:
```python
from fractions import Fraction as F
from math import factorial as fac, comb
C=F(3441243,10**6)
a=F(2,25); D=120; tick=10**24
ts=[]
for r in (8,10,12):
 h=1-r*a
 def cdf(num):return sum((-1)**j*comb(r,j)*max(0,D-j*num)**(r-1) for j in range(r+1))
 def coeff(y):
  x=[a+h*z for z in y]
  def J(k):
   den=sum(x[:k])
   for j in range(k,r):den*=x[j]
   return 1/den
  return 20*(F(1,2)-F(1,2**(r-5)))*J(4)+F(297,2)*J(6)
 vv=[[F(0)]*(r-j)+[F(1,j)]*j for j in range(1,r+1)]
 out=0
 for u in range(1,D+1):
  t=F(u,D); q=cdf(u)-cdf(u-1)
  if q<=0:continue
  verts=[v for v in vv if v[-1]<=t]
  for v in vv:
   if v[-1]<=t:continue
   for w in vv:
    if w[-1]>=t:continue
    l=(t-w[-1])/(v[-1]-w[-1])
    verts.append([l*x+(1-l)*y for x,y in zip(v,w)])
  if not verts:raise RuntimeError((r,u))
  m=max(map(coeff,verts))
  b=tick*C*2**r*h**(r-1)*q*m/(fac(r)*fac(r-1)*D**(r-1))
  out+=-(-b.numerator//b.denominator)
 ts.append(out)
print(ts,sum(ts),sum(ts)/tick)
```
It gives [251814611425100754587,35504839608217323,4200495] degrees r=8,10,12, sum 251850116264713172405 at scale 10^24. Numerically .000251850116264713172405, so using .00025186 leaves strict slack. This actual exterior negative tail price does not give a lower on the residual ranks2–3.
