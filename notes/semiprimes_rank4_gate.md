# A uniform obstruction for bounded low-rank comparison defects

[Exact arithmetic replay](semiprimes_rank4_gate.py). This strengthens the
[single-table test](semiprimes_parity_gate.md): the obstruction covers an
entire class of continuous comparison kernels. **It does not lower-bound
the true prime-pair count.** It uses the true triple-shell lower estimates
but additional hypotheses on a comparison law, not on the arithmetic.

## Model hypotheses

Use the half-bracket and unordered intensity $`d=d_\delta`$ of the
[single-table note](semiprimes_parity_gate.md), with
$`0<\delta\le a=1/320000`$. Write $`P`$ for the rank-one atom, $`d(P)=1`$.
Let $`K`$ be a signed measure with $`|K|\le d`$, supported at ranks at most
four with every label larger than $`1/40`$. Assume $`K`$ annihilates
$
 D_\phi(\mathbf t)=\sum_{S:\,\sum_{i\in S}t_i\le .55}
                \phi((t_i)_{i\in S})
$
for every bounded symmetric measurable $`\phi`$, including the empty term.
These are the hypotheses used to build the
[low-rank comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/1c1c00708bfd7adaaf22055aed10553931bfd8a8/notes/two-arm-profile-zero-coupling.md).
Suppose the half-bracket law $`d\otimes d-K\otimes K`$ satisfies the
genuine family of triple-shell lower bounds (2) below. Then
$
                |K(P)|<.99178,\qquad 2(1-K(P)^2)>.0327.              \tag{1}
$
The second quantity is the comparison prime mass in the unhalved
[finite-square normalization](https://github.com/MakiseKurisu816/goldbach-research/blob/1c1c00708bfd7adaaf22055aed10553931bfd8a8/notes/finite-composite-square-proof.tex).
The same conclusion holds with a Hilbert-valued density $`k`$ of norm
at most one, vanishing outside the indicated support, whose vector
measure annihilates these tests, and joint density
$`1-\langle k(\mathbf t),k(\mathbf u)\rangle`$. Indeed, project onto the
unit direction of $`k(P)`$ if nonzero. Each defect square decreases and
the absolute prime value is unchanged. This is a hypothesis about a
class of models. It assumes no positive semidefiniteness of the
reflected form and draws no such conclusion for general joint laws.

## The actual triple-shell input

Take three different positive angles greater than $`1/40`$, of sum
$`T>.55`$. Suppose a nonempty proper subset of the three angles has sum
$`B`$ satisfying
$
                  2T-B+.0002<1,\qquad
                  2T+3B+.0002+7/32<2.
$
Take a sufficiently small open box $`\mathcal R`$ around the ordered
angles with disjoint intervals. Let $`Z`$ count triples of prime labels
in this box on squarefree integers rough to $`N^a`$ and put
$`H=\int_\mathcal R \prod dt_i/t_i`$. No rank cut is imposed on $`Z`$.
The genuine half-bracket satisfies
$
             [Z,Z]_0\ge d(Z)^2-10^{-24}H^2-o(1).                    \tag{2}
$
To see this use the oriented prime-slot argument of the
[single-table note](semiprimes_parity_gate.md), with sieve level
$`N^{.0001}`$, ratio 32. Group the primes of the indicated subset in
the second modulus slot, any one remaining mark of exponent $`A`$ in
the first slot, and all remaining marks with the sieve divisor in
the third slot of exponent $`C\le T-A-B+.0001`$. Factorizations are
unique since the intervals are disjoint and the sieve divisor is
smaller than every mark. On the source arm the copy of the first mark
is the Siegel--Walfisz prime variable $`\sigma`$. At $`\sigma=A`$ the
two displayed strict inequalities imply the second and third walls of
[Lichtman, Prop. 5.2](https://arxiv.org/pdf/2309.08522v1#page=20).
Also $`\sigma+C-B\le T-2B+.0001<.5`$, giving the fourth. Choose a
sufficiently small box to retain all these strict inequalities and
orient the separated first-slot subbins so $`\sigma>A`$. The two
first-slot exponents sum to less than $`1-B-.0002`$ at the center.
As $`B>.025`$, equal or adjacent bins are negligible in the mesh limit
by the same two-dimensional progression sieve, now at level
$`N^{.001}`$. Source product trimming, unit restrictions, and
squarefree exclusions are as in that proof. Thus (2) follows from
$
 b_+-b_-\le\frac{2}{a\,32!},\qquad b_+\le\frac1a+(b_+-b_-),
 \qquad b_+(b_+-b_-)<10^{-24}.
$
Every box is fixed before the arithmetic limit; no uniformity as
the box shrinks is required.

Write $`k=dK/dd`$. Since $`K`$ annihilates the observed triples, $`k=0`$
almost everywhere at rank four if any angle is at least $`.45`$:
the other three sum to at most $`.55`$, determining the entire profile.
Similarly (2) implies $`|K(Z)|\le10^{-12}H`$ in the model. Only rank
four contributes to this integral, since $`T<1`$ and $`K`$ is supported
through rank four. The ordered triple reconstructs its missing label
$`x=1-T`$, giving
$
  K(Z)=\int_\mathcal R k(t_1,t_2,t_3,1-T)
                 \frac{dt_1\,dt_2\,dt_3}{t_1t_2t_3(1-T)} .
$
The four-coordinate assignment factor cancels $`4!`$. Lebesgue
differentiation on the open charts gives $`|k|\le10^{-12}`$ almost
everywhere whenever any omitted label has an admissible complementary
triple. The possibility of a repeated angle is null. Call the union
of these rank-four regions, including the region of exact vanishing,
the covered set.

## A single test with small composite mass

Start with $`\sum_{S:\,t_S<1/2}(-1)^{|S|}`$, where $`t_S`$ is the subset
sum. Add singletons of weight
$`g(x)=1_{[.425,.45)}(x)+2\,1_{[.45,.5)}(x)`$. For each pair $`u<v`$
subtract 1 if $`.425\le v<.45`$ and $`u+v\le.55`$, and subtract 2 if
$`.45\le v\le1-u-v`$. Every such pair is observable, so the resulting
function $`F`$ satisfies $`K(F)=0`$ and $`F(P)=1`$. Faces have measure
zero at ranks at least two. The following values are pointwise there.

* At rank two $`F=g(\min t_i)`$.
* At rank three the uncorrected half sum is $`-2`$ for a balanced
  triple and zero if its largest angle exceeds $`.5`$. If the largest
  angle is at least $`.45`$, its singleton cancels the uncorrected
  sum, while the middle singleton is canceled by the pair of the
  two smaller labels. If all angles are smaller than $`.45`$, no pair
  correction applies and $`F=-2+\#\{t_i\ge.425\}\le0`$.
* At rank four the uncorrected sum vanishes by complementarity.
  On the support of $`K`$ with all labels below $`.45`$,
  \[
      F=\sum_{x\ge.425}\bigl(1-\#\{t_i\ne x:t_i\le.55-x\}\bigr).
  \]
  Each count is at most two, as $`3(.55-x)<1-x`$, so $`|F|\le2`$.

For rank two and rank three the resulting upper prices are
$
 \begin{split}
 R_2&=\log(.575/.425)+\log(.55/.45),\\
 R_3&=\tfrac23\int_{.10}^{.425}b(t)\,dt
              -\tfrac13\int_{.425}^{.45}b(t)\,dt,\qquad
 b(t)=\frac{\log(.45/(.55-t))}{t(1-t)}.
 \end{split}
$
Indeed with all three labels below $`.45`$ the density of a marked
coordinate is $`b(t)`$, obtained by integrating the other two with their
symmetry factor, and every such coordinate exceeds $`.10`$. The positive
mass of the rank-three constant 2 is therefore $`2/3`$ of its marked
integral. The replay bounds the logs by the first 30 positive terms
of the atanh series and a geometric remainder, integrates the
numerator and denominator in opposing directions on mesh $`1/4000`$,
and rounds outwards at scale $`10^{14}`$.

## Rank-four directed grid

Charge the absolute value separately for each marked $`x\ge.425`$,
sorting the other labels $`u\le v\le z`$. The assignment multiplicity
cancels the symmetry factor. With $`M=1600`$ let $`i,j,k`$ be the floors
of $`Mx,Mu,Mv`$ respectively, $`T_0=M-i`$ and $`r=T_0-j-k-3`$; then
$`r\le Mz\le r+3`$. The replay uses $`17M/40\le i<9M/20`$,
$`M/40\le j\le T_0/3`$, and
$`\max(j,T_0-j-9M/20-3)\le k\le (T_0-j)/2`$.
Drop any cell where $`u\le.55-x<v`$ is guaranteed, since its marked
summand is zero. In the remaining cells use the following conservative
test. For an upper bound $`T_*`$ on the scaled complementary sum let
$
 l=2T_*-M+\lfloor M/2500\rfloor+1,\qquad
 h=\left\lfloor(57M/32-2T_*-\lfloor M/2500\rfloor-1)/3\right\rfloor .
$
If a nonempty proper subset of the complementary triple has its
scaled sum inside $`[l,h]`$ throughout, the triple is covered. Here
the integer reserve $`\lfloor M/2500\rfloor+1`$ exceeds $`.0002M`$.
With $`x`$ omitted take $`T_*=T_0`$ and test the six intervals
$
 [j,j+1],\ [k,k+1],\ [r,r+3],\ [j+k,j+k+2],\
 [T_0-j-2,T_0-j],\ [T_0-k-2,T_0-k].
$
Also when $`r>.402M`$ test omission of $`z`$ with $`T_*=M-r`$ and the
intervals for $`u,v,u+v`$. This second orientation matters. Only the
part where every label is below $`.45`$ must be considered, so the
complementary sum exceeds $`.55`$ for either omission.

Each retained cell costs at most $`M/(ijkr)`$ by its volume and
reciprocal lower endpoints. In units of $`10^{-14}`$ the resulting
upper costs are
$
 R_2\le50295156733510,\qquad R_3\le47905298034043,\qquad
 R_4\le976873011187
$
where the displayed integers are the upward counts of those units.
The covered region costs at most
$`2\cdot10^{-12}\cdot40^4/(4!\,3!)<10^{-6}`$ using the crude simplex
volume; the region with any label above $`.45`$ costs zero. Consequently
$`|K(P)|=|K(F\,1_{\mathrm{composite}})|<.99178`$, proving (1).

The all-rank opposite-parity model is outside these hypotheses.
The argument neither establishes an analogous bound for arbitrary
non-factorized defects nor asserts the lower-divisor conditional
identities for actual reflected integers.
