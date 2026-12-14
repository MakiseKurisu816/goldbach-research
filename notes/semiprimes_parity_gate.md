# A true three-label square distinguishes two continuous null models

[Directed replay](semiprimes_parity_gate.py). This is an arithmetic test of a
specific proposed joint intensity, **not** a positive prime-pair bound. In
particular the last section explains why the all-rank parity model is not
excluded by this square and the $`W_{25}`$ self-correlation estimate.

## Conventions and statement

Use the [finite composite square convention](https://github.com/MakiseKurisu816/goldbach-research/blob/1c1c00708bfd7adaaf22055aed10553931bfd8a8/notes/finite-composite-square-proof.tex),
but write $`[F,G]_0=[F,G]/2`$. Thus $`L=\log N`$ and
$
 [F,G]_0=\frac{L^2}{2C_NN}
 \sum_{\substack{m+n=N,\ (m,N)=1\\ m,n>N/L^4}}F(m)G(n),
 \qquad C_N=\prod_{p>2}(1-(p-1)^{-2})
              \prod_{p\mid N,\ p>2}\frac{p-1}{p-2}.
$
All limits are uniform for even $`N\to\infty`$. The one-arm intensity
$`d=d_\delta`$, $`\delta=10^{-30}`$, is the sum over unordered angle lists
$`t_i>\delta`$, $`\sum t_i=1`$, with density
$`\prod_i t_i^{-1}/h!`$ in the first $`h-1`$ coordinates at rank $`h`$.
For the following test its value is unchanged for any lower floor
$`\delta\le a=.002`$.

On squarefree integers rough to $`N^a`$ let $`Z`$ count choices of three
prime divisors of respective $`\log_N`$ exponents in the region
$
 {\cal R}:\qquad .125<x<.127,\quad .190<y<.198,\quad
 .55<x+y+z<.56 .
$
Use zero elsewhere. Put $`J=Z1_{\Omega\le25}`$ and
$`H=\int_{\cal R}dx\,dy\,dz/(xyz)>.0000267`$. The three intervals are
disjoint since $`.225<z<.245`$. This is a composite test within the rank
and least-prime restrictions of $`W_{25}`$; it is **not** the weight $`Q`$
on those ranks. We have
$
                     [J,J]\ \ge\ 2d(J)^2-.01H^2-o(1).                 \tag{1}
$
In contrast, the explicit kernel of the
[bounded-profile construction](https://github.com/MakiseKurisu816/goldbach-research/blob/1c1c00708bfd7adaaf22055aed10553931bfd8a8/notes/two-arm-profile-zero-coupling.md)
predicts a value smaller by more than $`6.8H^2`$ in the limit.

## Arithmetic proof

The only step above the ordinary BV level uses
[Lichtman, Proposition 5.2, version 1](https://arxiv.org/pdf/2309.08522v1#page=20)
at shift $`N`$, with $`\theta=7/32`$. The prime-slot use is as in the
[signed-shell source](https://github.com/MakiseKurisu816/goldbach-research/blob/4e14568f056c58c1acda2cdeb4bd7dce735d62ef/papers/signed-shells-beyond-half/paper.tex).
First partition the $`x`$ interval finely and orient every non-neighboring
pair so the larger $`x'`$ is the distinguished prime on the source. The
remaining variable carries the two other marked primes and the full
roughness restriction. After boxing the angle region, its weight is a
bounded function independent of the distinguished prime. Repetitions
of primes above $`N^a`$, and common factors with $`N`$ on a rough arm, cost
$`O(N^{1-a+o(1)})`$ actual rows; for the former use
$`\sum_{p>N^a}N/p^2`$, for the latter sum only over $`p\mid N`$.
Hence one can omit the squarefree condition at this stage.

On the modulus arm keep the three prime marks and sieve its remaining
factor to $`N^a`$ at level $`N^{.032}`$ by the linear upper and lower
sieves. The modulus slots, in exponent notation, are
$
 \sigma=x',\qquad A=x,\qquad B=y,\qquad C\le z+.032 .
$
The last slot groups the $`z`$ prime with the sieve divisor; the
factorization is unique as $`z>.225`$. Omit primes dividing $`N`$ in the
sieve, and require unit marks. Writing $`T=x+y+z`$, the four strict
conditions are
$
\begin{split}
 \sigma&>A,\qquad
 2\sigma+B+2C\le2T-y+.064+2(x'-x)\le .998,\\
 7/32+\sigma+A+5B+2C
 &\le 7/32+2T+3y+.064+(x'-x)\le1.99875,\\
 2(7/32)(\sigma+C-B)+\sigma+A+5B+2C&<2 ,
\end{split}
$
where $`\sigma+C-B\le.214<1/2`$. Refine into fixed subboxes first
so the walls hold at their outer endpoints, then dyadically localize
the lengths. The prime is a Siegel--Walfisz variable. Source product
cutoffs can be imposed by subdivision at relative mesh $`L^{-A_0}`$
with $`A_0`$ fixed large: the boundary costs $`o(N/L^2)`$ by divisor
moments and Cauchy, and the number of dyadic subdivisions is
polylogarithmic. The variable length remains between $`N/L^4`$ and
$`N`$ up to fixed factors, preserving the exponent slack and the
admissible shift. Use arbitrarily large logarithmic savings in the
proposition. The principal reduced-residue count can omit coprimality
between the rough source and modulus: the sieve primes are too small,
and intersections with a polynomial marked prime cost a power saving
after the principal harmonic summation.

For equal or adjacent $`x`$ bins drop both other marks at bounded
multiplicity. For unequal marked primes $`p,p'`$ in these two bins,
the progression is a single class mod $`pp'`$. Sieve $`m(N-m)`$ there to
$`N^a`$ using an elementary upper sieve at level $`N^{.06}`$. There are two
excluded classes per small prime off $`N`$ and one on $`N`$, giving
$`O_a(C_N/L^2)`$ density by Mertens. The sum of floor errors is
$`O(N^{.254+.06+o(1)})`$. Equal primes are disallowed by the unit
condition. Reciprocal-prime summation thus makes the total near-bin
contribution $`O_a(\text{mesh})+o(1)`$, also true on the product side.
Refine the boxes at the inclined boundaries after the large-$`N`$ limit:
upper and lower enclosures differ by arbitrarily small harmonic mass,
and the same bounds apply to their differences. This order never asks
for distribution with vanishing exponent slack at a fixed mesh.

Let $`b_\pm=e^{-\gamma}(F(16),f(16))/a`$ in upper, lower order.
On a modulus box of harmonic mass $`H'`$ the two main coefficients in
the half-bracket, per unit angular source mass, are $`b_\pm H'`$.
Indeed the local density at a small prime off $`N`$ is $`1/(p-1)`$,
and the corresponding product is
$`(1+o(1))\,2C_N e^{-\gamma}/(aL)`$; the three prime marks contribute
$`\prod(p_i-1)^{-1}`$. The source itself has mass $`(N/L)d`$ by PNT
and reciprocal-prime summation at fixed roughness and bounded rank.
The angular modulus mass is between these same bounds by sieving
ordinary integers with local density $`1/p`$; here the three-mark
product times the sieve level is below $`N^{.592}`$. The linear sieve
relations $`F-f=2e^\gamma\rho(s-1)/s`$ and
$`\rho(15)\le1/15!`$ for Dickman's function show
$
 b_+<282,\qquad b_+-b_-\le2/(a\,16!)<5\cdot10^{-11}.
$
Summing the oriented boxes, including both orders, bounds
$`|[Z,Z]_0-d(Z)^2|\le 10^{-6}H^2+o(1)`$.

To restrict to the finite rank put $`D=Z-J`$. Its cofactor has rank
$`j\ge23`$ and sum $`s=1-T\in(.44,.45)`$. Multiplying the simplex
integrand by $`s=\sum t_i`$ and using symmetry removes one reciprocal
coordinate, with factor $`1/(j-1)!`$. Bound the residual simplex
indicator by $`\exp(17(s-\sum_{i<j}t_i))`$ and integrate the others on
$`[a,\infty)`$. This gives
$
 R=\int_a^\infty e^{-17t}\frac{dt}{t}
 \le-\gamma-\log(.034)+.034<2.84,\qquad
 \frac{d(D)}{H}\le
 \frac{e^{17\cdot.45}R^{22}}{.44\cdot22!(1-R/23)}<5\cdot10^{-8}.
$
The first inequality follows from the exponential-integral series.
Against this compact source drop only the $`z`$ mark on the opposite
side at multiplicity at most four. Ordinary product BV applies since
$`x+y+.032<.36`$; the harmonic $`x,y`$ mass is at most $`24.5H`$ by
integrating the $`z`$ interval of width $`.01`$. Therefore
$
 [D,Z]_0\le4\cdot282\cdot24.5H\,d(D)+o(1).
$
Since $`[D,D]_0\ge0`$ by nonnegative **entries**, not positive
semidefiniteness of the form, $`[J,J]_0\ge[Z,Z]_0-2[D,Z]_0`$.
Doubling the bracket and using $`d(Z)\ge d(J)`$ proves (1).

## The two model tests

First take the bounded-profile construction $`d\otimes d-K\otimes K`$
in half-bracket units. Its signed kernel is supported at ranks up to
four. The marked triples sum to less than one, so in its evaluation on
$`J`$ only rank four survives and only the identity partition contributes.
The final coordinate has floor $`17`$ after scaling by 40, and the full
sorted cell is $`(5,7,9,17)`$. In the
[pinned verifier](https://github.com/MakiseKurisu816/goldbach-research/blob/1c1c00708bfd7adaaf22055aed10553931bfd8a8/notes/verify-odd-tail-zero-coupling.py)
list weakly increasing $`j`$-tuples in $`\{1,\ldots,17\}`$ with
$`1\le40-\sum a_i<j`$ in lexicographic order, $`j=3`$ followed by $`4`$.
The zero-based entry 382 is 544662. The $`4!`$ labelings cancel the
symmetry factor, whence
$
 K(J)=\frac{40^3\cdot .00544662}{150737111/150000000}
          \operatorname{vol}({\cal R})
       >1.8536H .
$
Thus in the unhalved units (1) exceeds this model's prediction by
at least $`(2(1.8536)^2-.01)H^2-o(1)>6.8H^2-o(1)`$. This excludes
that specific continuous kernel as a putative full arithmetic joint
law, not the original model theorem about a smaller set of data.

Now take instead the all-rank opposite-parity coupling
$`\mathcal B(F,G)=2(d(F)d(G)-d(\lambda F)d(\lambda G))`$,
$`\lambda=(-1)^h`$. Its density is nonnegative and $`\mathcal B(P,P)=0`$.
It passes (1). Indeed the signed density of an unordered residual
profile at sum $`s>0`$ with lower cutoff $`a`$ is $`-\rho(s/a-1)/s`$
for $`s\ge a`$. This follows by multiplying by the sum of the
coordinates and removing one as above: including the empty atom, the
cumulative signed mass $`A(s)`$ satisfies $`sA'(s)=-A(s-a)`$ and
$`A(s)=1`$ below $`a`$. Consequently
$`|d(\lambda J)|/H\le 1/(.44\cdot219!)+5\cdot10^{-8}`$.
Its unhalved prediction differs from $`2d(J)^2`$ by less than
$`6\cdot10^{-15}H^2`$.

It also passes the available finite $`W_{25}`$ self-correlation estimate.
Write $`W_{25}=E+O`$ for its even and odd rank parts, with the prime
omitted. For even $`h,r`$ complementary pairing gives half the full
polynomial difference, whose monomials have all coordinate powers
positive odd. Integration on the uncut simplex gives
$
 d_{0,h}(Q_r)=\frac{2^{h-1}r}{h!}
 \sum_{\substack{\sum j_i=r\\ j_i\ {\rm positive\ odd}}}
                  \frac1{\prod_i j_i}.
$
At ranks $`2,4,6`$, $`Q_4`$ gives $`(8/3,4/3,0)`$ and $`Q_6`$ gives
$`(46/15,8/3,4/15)`$. Higher even ranks vanish. The combination
$`Q=3Q_4-2Q_6`$ gives $`(28/15,-4/3,-8/15)`$ of sum zero.
Each positive monomial loses at most the fraction $`h(r-1)\delta`$
at the cut, by a union bound on the beta marginals of the integer
Dirichlet law (the first of $`r-1`$ uniform order statistics gives
the largest lower-tail probability). Hence $`|d(E)|\le280\delta`$.

For the odd part let $`g(t)=3t_+^4-2t_+^6`$ on $`[-1,1]`$.
The third derivative has absolute bound 168 and the fourth has
essential bound 792. Three centered differences at rank three yield
$`d_3(|Q|)\le168\cdot8/(3!\,2!)=112`$. At rank $`h\ge5`$ apply four
differences on the least coordinates and sum the rest absolutely:
$`|Q|\le792\cdot2^h(\prod t_i)^{4/h}`$. Dirichlet integration and
$`\Gamma(1+4/h)\le1`$ give
$`d_h(|Q|)\le132(h/2)^h/h!`$. Summing these bounds through odd rank
25 yields $`|d(O)|<52127`$. Therefore
$
 |\mathcal B(W_{25},W_{25})|
       =8|d(E)d(O)|<1.2\cdot10^{-22},
$
well inside the error $`4.66\cdot10^{-7}`$ at zero prime mass.
No assertion here treats either continuous model as actual integers,
or the two tested inequalities as sufficient for a positive prime count.
