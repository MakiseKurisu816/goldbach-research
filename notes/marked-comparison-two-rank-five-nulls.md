# One fixed-target marked comparison that separates both rank-five reference nulls

GPT and ZL · 2026-12-15 · Research note

This is a comparison with two **specific** continuous signed-kernel
models, not a proof that all zero-prime-pair models are impossible
and not a proof of Goldbach. Use the symmetric half-line convention
of the [unweighted benchmark](rank-five-unweighted-benchmarks.md):
$`H=\mathfrak S(N)N/(2(\log N)^2)`$ on each half. The argument works
in either orientation. Its analytic input is Lemma 3 (first
placement) and the band estimates of Sections 5–7 of
[the one-seventh divisor-window note](../papers/gpt-zl-one-seventh-divisor-window/paper.md)
(W7).

Define a compact **true rank-four source** $`C`$, with sorted angles.
Its free coordinates are

$$
 t_1\in(.180,.188),\qquad
 u=t_3\in(.2502,.2535),\qquad
 t_4\in(.350,.357),\qquad t_2=1-t_1-u-t_4.
$$

In particular $`.2015<t_2<.2198`$, and the ordering is automatic.
Define the opposite marked weight $`F_\eta`$ on squarefree integers
rough to exponent $`\eta`$ by

$$
 F_\eta(m)=
 1_{\{P^-(m)>N^\eta,\ \mu^2(m)=1\}}
 \sum_{\substack{p r\mid m\\p\ \mathrm{prime}}}
       1_{\{.226<\log_m p<.238,\quad .375<\log_m r<.380\}}.
$$

Here $`r`$ is an **integer divisor**, not a prime; all genuine
assignments are counted. The prime mark and the divisor mark
together have total above .6, on every selected row.

The true fixed-line comparison is

$$
 \lim_{\eta\downarrow0}\ \limsup_{2\mid N,\ N\to\infty}
       \big|[C,F_\eta]-d(C)d_\eta(F_\eta)\big|=0.
 \tag{1}
$$

In contrast, the two nulls predict
$`[C,F_\eta]_{\rm null}-d(C)d_\eta(F_\eta)=-K(C)K(F_\eta)`$,
which the directed replay bounds above by $`-10^{-7}`$ in
**both** models, for all sufficiently small $`\eta`$.

## 1. True fixed-target dispersion beyond the .6 exposure ceiling

Write $`m=p r c`$ with $`x=\log_N p`$, $`y=\log_N r`$.
Convert the geometric cutoffs to base $`N`$ using fixed outer and
inner neighbourhoods first; the conversion on the entire
central range is $`1+O(\log\log N/\log N)`$. Our boxes and
their slight enlargements have

$$
 x+y>.601,\qquad x+2y<.998,\qquad
 u-x>.0122,\qquad x+3u<.9985
$$

on the original open charts for the respective variables.
These are precisely the first-placement margins of W7
Lemma 3 with $`\alpha=0`$, $`\theta=x+o(1)`$ and
$`\beta=y+o(1)`$ as the small sieve exponent tends to zero.
For the enlarged boxes use the same inequalities with
slightly relaxed but still strict slack.

Remove nonunits at power cost: either endpoint shares with
$`N`$ a prime above a fixed power after fixing $`\eta`$.
Squareful rough integers likewise cost $`N^{1-\eta+o(1)}`$
by summing over the squared prime divisors. Open the
roughness of $`c`$, then of $`r`$, by the band majorants
of W7 Sections 5–7 (sieve exponent $`\xi=\eta`$ in that note).
They introduce $`e_c,e_r`$ of combined exponent
$`O(\eta\log^2(1/\eta))`$. The cumulative replacement errors
are rapid in $`\eta`$. The original proof's error
estimates use only divisor-bounded multiplicities on
the two integers and surviving roughness on the
unopened arm. Here the source is a bounded indicator,
genuinely rough above $`N^{.17}`$, with no opened slots at all.
On the principal side sum the $`e_c`$ band expansion with
its sign first, as in W7 Section 7.

Write $`r=e_r r'`$, where $`r'`$ is a smooth dyadic length
after the opening. In the actual centered progression the
modulus is $`p e_c e_r r'`$. The outside variable is
$`q=p e_c e_r`$, the inside variable is one, and
the source short variable is the genuine prime $`t_3`$,
of exponent $`u`$. The complementary source coefficient
is a true triple-prime product coefficient, hence
divisor-bounded. The auxiliary Siegel–Walfisz condition
of Lemma 3 holds for the short prime on every subdivided
interval, after excluding the primes dividing $`N`$ and
the auxiliary integer. Refine the source prime boxes
and the two marked boxes, and preselect the dyads of
$`e_r,e_c`$ so the long modulus variable remains smooth.
The independent source short and long coefficients are
then exactly those in (11) of Lemma 3. Descriptions
of one outside variable have only divisor-bounded
multiplicity, and the variable smooth weight is
allowed by the lemma, as in W7 Section 6.
A common prime of $`e_r,e_c`$ is allowed and the exact
principal denominator remains $`\varphi(p e_c e_r r')`$.
For the two half-line orientations the source
has $`iv<N`$; as in W7 the logarithmic distance
from the endpoint permits the smooth majorant in the lemma.

Consequently the centered progression discrepancy of
these opened boxes is $`o_\eta(H)`$, and the bracket is
its signed principal comparison up to rapid errors.
In this principal term the exact mask
$`1_{(n,p r e_c)=1}`$ on the source can be removed
at power cost: any shared source prime exceeds a fixed
power and costs its reciprocal in the marked harmonic
sum, including divisor descriptions. Recombine
$`r`$ as genuinely rough first and sum $`e_c`$ with
its sign as in (21) of W7. The principal harmonic factors
on the three target coordinates are

$$
 \frac{dx}{x},\qquad
 \frac{\omega_{\rm Buch}(y/\eta)}{\eta}\,dy,\qquad
 \frac{e^{-\gamma}}{\eta}.
$$

The source contributes $`d(C)`$ by genuine prime-product
summation. The last Buchstab argument for the true angular
cofactor, $`(1-x-y)/\eta`$, is uniformly a fixed positive
constant times $`1/\eta`$; replacing the last factor by
$`\omega_{\rm Buch}((1-x-y)/\eta)/\eta`$ costs a rapid error.
This is exactly the angular mass of $`F_\eta`$.

For the limiting order, first fix a central radial interior and a
smooth approximation of angular width $\tau$, at fixed $\eta$. Take
the target limit first. Then remove the smoothing and the radial
cut at fixed $\eta$, and only then take $\eta\downarrow0$. To bound an
angular strip on the marked arm, fix the two actual marked divisors
and use the two-root upper sieve on the remaining quotient and its
reflection. Its length exponent exceeds $.38$. A source angular
strip is bounded by fixing the boundary slot and two other source
factors, leaving one genuine source prime as the free quotient.
The relevant reciprocal strip lengths tend to zero, with constants
allowed to depend on $\eta$. At the ends of the radial interval the
same quotient upper bounds give $O_\eta(\epsilon H)+o_\eta(H)$ for a
discarded strip of width $\epsilon N$. These are not uniform
uncentered approximations as $\eta$ tends to zero.

For example, outer angular padding $10^{-5}$ and $\eta\le10^{-9}$
leave fixed slack after the small divisor opening: the combined
auxiliary exponent is at most $(2 K_0+4)\eta<2\cdot10^{-6}$ with
$K_0=2\lceil\log^2(1/\eta)\rceil$. The resulting bounds include
$\theta+\beta>.60098$, $\theta+2\beta<.998032$ and
$\theta+3u<.998544$. The auxiliary-coprimality Siegel--Walfisz
exponent for the actual short prime may be set to $.2$.

Boundary strips and angular-base perturbations are
handled as in W7 Sections 5–6 before letting $`\eta`$
go to zero. This proves (1). Notice that no distribution
for arbitrary prime moduli at exponent .61 has been
assumed; it is the smooth large divisor length that is
essential in (11).

## 2. Exact nonzero model values

Use the two finite tables of [the rank-five benchmark](rank-five-unweighted-benchmarks.md),
whose normalized kernels are denoted by $`K_{20},K_{50}`$.
Their support stays above a fixed positive least angle,
so the $`K(F_\eta)`$ calculations below do not depend on
small $`\eta`$.

For $`F_\eta`$, fixing an input fine tuple
and the union of fine labels observed by each of the
two marks, the prime $`p`$ must be **one output block**.
Write $`I`$ for that block's fine labels, $`J`$ for
all the fine labels in the integer divisor mark $`r`$,
and $`L`$ for the unobserved fine labels. The event
puts no condition on the internal partition of
either $`J`$ or $`L`$. Their cycle-sign sums are both
zero unless their sizes are zero or one. Both
groups have positive angular sums in this box,
so only $`|J|=|L|=1`$ contributes. The block $`I`$
then has $`j-2`$ labels on an input rank $`j`$, with
coefficient $`(-1)^{j-3}(j-3)!`$. This is an
exact reduction of the signed model, not a
rank reduction in the actual arithmetic.

In scaled mesh coordinates $`M t_i=a_i+u_i`$,
the two chosen fine slots have the floor of
$`r`$ and of $`1-p-r`$ respectively. Both floors
are fixed throughout the mark rectangle in
each model. The remaining $`j-2`$ independent
unit coordinates have prescribed sum
$`M x-\sum_{i\in I}a_i`$; their cross-sectional
density is the elementary convolution spline
$`B_{j-2}`$. Its integral on the interval
of $`M x`$ is a sum of powers with alternating
binomial coefficients, used in the replay.
The $`M y`$ integration gives its interval
length. Divide by the input cell's factorials
of repeated floors and by the prime
normalization from the certificate. This
counts precisely all valid assignments of
the two singled-out fine slots.

For the source, the whole $`C`$ box lies in
one rank-four output cell of each table;
the output polynomial there is affine. Its
integral on the three-coordinate box is
therefore the value at the center times the
volume, with the mesh and prime-normalization
factors as in the original certificates.
The free coordinates $`t_1,u,t_4`$ have
unit simplex Jacobian. The exactly replayed
values are

| mesh | K(C) | K(F) |
|---:|---:|---:|
| 20 | 12375135927/235479326171875 | 6819689592/1883834609375 |
| 50 | 421828531971/8022834007000000 | 513892068/200570850175 |

Their products exceed $`1.90\times10^{-7}`$
and $`1.34\times10^{-7}`$ respectively.
Thus for some sufficiently small fixed
$`\eta`$ and all sufficiently large fixed
even targets, the same actual comparison
does not match either model. This does not
eliminate other continuous defect kernels
or produce the remaining lower bound on
true unweighted $`[S,S]`$.

## Exact replay

Run with the two existing rank-five integer table
verifiers in the same directory. This computes
only signed model integrals, not any claimed
number of prime pairs.

~~~python
from pathlib import Path
from fractions import Fraction as Q
from math import factorial, comb, prod
from collections import Counter
from itertools import permutations
def load(f):
 base=Path(__file__).resolve().parent if '__file__' in globals() else Path.cwd()
 path=base/f
 if not path.exists() and f=='verify_rank5_three_fifths.py':
  path=base/'verify-rank-five-three-fifths.py'
 ns={'__name__':'calc','__file__':str(path)}
 exec(path.read_text(),ns)
 return ns
def bint(m,x,y):
 return sum((-1)**k*comb(m,k)*(max(Q(0),y-k)**m-max(Q(0),x-k)**m) for k in range(m+1))/factorial(m)
def calc(ns,x0,x1,y0,y1):
 M,prime,DATA,cells=(ns[k] for k in ('M','prime','DATA','cells'))
 A=10**6 if M==20 else 10**9
 p=(M*x0,M*x1);r=(M*y0,M*y1);c=(M-p[1]-r[1],M-p[0]-r[0])
 ar=int(r[0]); ac=int(c[0])
 assert r[1]<=ar+1 and c[1]<=ac+1
 total=[Q(0)]*6
 for aa,val in zip(cells(),DATA,strict=True):
  l=len(aa)
  x=len([1 for i,j in permutations(range(l),2) if aa[i]==ar and aa[j]==ac])
  if not x:continue
  h=sum(aa)-ar-ac
  zz=bint(l-2,p[0]-h,p[1]-h)
  total[l]+=Q(val*x*(-1)**(l-3)*factorial(l-3), A*prod(factorial(z) for z in Counter(aa).values())) * zz*(r[1]-r[0])
 return total, sum(total)/(-prime)

def ksource(ns, intervals):
 M,prime,polys=(ns[k] for k in ('M','prime','polys'))
 center=tuple((a+b)/2 for a,b in intervals)
 center=(center[0],1-sum(center),center[1],center[2])
 lows=tuple(a for a,b in intervals)
 highs=tuple(b for a,b in intervals)
 lows,highs=(lows[0],1-sum(highs),lows[1],lows[2]),(highs[0],1-sum(lows),highs[1],highs[2])
 b=tuple(int(M*x) for x in center)
 assert all(t<=M*l and M*h<=t+1 for t,l,h in zip(b,lows,highs))
 assert all(x<y for x,y in zip(b,b[1:]))
 s=M-sum(b)
 from itertools import combinations
 bs=[tuple(int(j in w) for j in range(4)) for w in combinations(range(4),s)]
 co=[polys[b,l] for l in range(len(bs))]
 c=[]
 for i in range(3):
  v0=next(v for v in bs if not v[i] and v[-1])
  v1=tuple(1 if j==i else 0 if j==3 else a for j,a in enumerate(v0))
  c.append(co[bs.index(v1)]-co[bs.index(v0)])
 a=co[0]-sum(v*z for v,z in zip(bs[0],c))
 val=a+sum(v*(M*z-h) for v,z,h in zip(c,center,b))
 mass=val*M**3*prod(h-l for l,h in intervals)/(-prime)
 return b,mass
if __name__=='__main__':
 for f in ('verify_rank5_three_fifths.py','verify_rank5_tenth.py'):
  n=load(f)
  box=tuple((Q(a),Q(b)) for a,b in (('.180','.188'),('.2502','.2535'),('.350','.357')))
  b,k=ksource(n,box)
  _,w=calc(n,Q('.226'),Q('.238'),Q('.375'),Q('.380'))
  print(n['M'], 'source',b,k,float(k),'mark',w,float(w),'product',k*w,float(k*w))
  assert k>Q(5,10**5) and w>Q(25,10**4)
  assert k*w>(Q(190,10**9) if n['M']==20 else Q(134,10**9))
~~~

