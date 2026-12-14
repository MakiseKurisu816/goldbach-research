# A sign-preserving two-tag contrast for the second signed shell

Research checkpoint. This is a working fixed-target signed comparison, not an upper bound that rules out a Goldbach null. The notation is that of the [signed-shell paper](../papers/signed-shells-beyond-half/paper.tex) and the [second-shell self-pairing](signed-shell-second-self-pairing.md).

Set $`\kappa=.00001`$, $`r=.20`$, and $`\theta=.4998`$. For a tag interval $`G`$, let $`Z_G(m)`$ count choices of $`p,q\mid m`$ with exponents $`t_p\in(.33,.35)`$, $`t_q\in G`$, and with $`P^-(m/pq)>N^\kappa`$. Use $`E=(.201,.2025)`$, $`F=(.171,.190)`$. With $`H_G=\log(.35/.33)\log(G_{\rm hi}/G_{\rm lo})`$, set
$$
T=Z_E-\frac{H_E}{H_F}Z_F,\quad
M=1_{P^->N^\kappa}\sum_{\substack{d\mid m,\ \log_N d<\theta\\P^-(d)>N^r}}\mu(d),\quad
O=1_{P^-\le N^r}(M+2T),\quad W=Y_2+4T.
$$
The working comparison, with the distribution and angular inputs below, is
$$
[W,W]-4[Y_2,O]\ \ge\ .43723-3g-o(1).
$$
It leaves the task of independently bounding the entire signed combination from above. The two terms on its left are not independent credits.

On the tag support, $`Y_2=1`$: all factors exceed $`N^\kappa`$, the two new bands are disjoint from the old shell tags, and their combined exponent already exceeds .501. There cannot also be the three old tags, whose combined exponent exceeds .5005. Since $`Z_F\le3`$ and $`H_E/H_F<.071`$, $`W`$ stays positive here and has the same negative shell as $`Y_2`$.

## Reduction and inputs

Let $`d(J)`$ be the central one-arm density with the local unit factor $`u_N(m)=1_{(m,N)=1}\prod_{p\mid m}(p-1)/(p-2)`$, normalized by $`NI_w`$ with one logarithm. Put $`\Delta(J)=d(J)-[P,J]`$ and $`V=1_{P^->N^r}(M+2T)-P`$. Then $`M+2T=O+P+V`$ on central rows. Use the genuine reflected transfer $`[Y_2,J]=\Delta(J)+o(1)`$ for $`J=T,O`$. For $`T`$, the tag in $`E`$ or $`F`$ is a genuine Siegel–Walfisz slot. For $`O`$, select a prime at most $`N^{.20}`$ and above $`N^\kappa`$, dividing by the number of eligible labels; the divisor factor in $`M`$ ignores that label. Squareful contributions in this rough range are negligible. The short-slot version of the first grouping in the signed-shell paper applies because its first modulus group has length one.

For the three products $`Z_E\times Z_E`$, $`Z_E\times Z_F`$, and $`Z_F\times Z_F`$, refine the $`p`$-bins, orient the longer $`p`$-slot as the genuine prime sequence, and apply [Lichtman Proposition 5.2](https://arxiv.org/pdf/2309.08522v1#page=20) with the shorter prime, the other tag, and a rough cutoff sieve as the three modulus groups. The two numerical walls are bounded by .9045 and 1.93325; neighboring bins are bounded before sending the mesh to zero. The $`s=100`$ upper and lower sieve prices give a common factor to the three main terms to negligible fixed accuracy. Consequently the uncentered square $`[T,T]`$ is less than $`10^{-8}+o(1)`$ in absolute value. For $`M`$, ordinary product BV with total exponent below .49999 leaves a residual sieve level .00019 and cutoff exponent .00001; the two-sided calibration gives $`|\Delta(M)|<6\cdot10^{-12}+o(1)`$.

Now $`[Y_2,Y_2]=g-1+o(1)`$, $`\Delta(P)=1-g+o(1)`$, and algebra gives
$$
[W,W]-4[Y_2,O]=3-3g+4\Delta(V)-4\Delta(M)+16[T,T]+o(1).
$$
The compact positive upper sieve yields $`[P,V_+]\le4d(V_+)+o(1)`$, so $`-\Delta(V)\le d(V_-)+3d(V_+)+o(1)`$.

At $`\theta=.5`$ the rough half-Möbius residual is $`-2`$ on balanced triples, zero on other composite ranks. Its angular price is bounded above by
$$
\frac23\int_{.2}^{.5}
 \frac{\log(\min(.5,.8-u)/\max(.2,.5-u))}{u(1-u)}\,du < .638025.
$$
The rank-three receipt from $`2Z_E`$ removes price and the rank-four charge is bounded by $`3\log(.269/.2)`$ in the same units. The net gain is at least $`2(1-3\log(.269/.2))H_E/.469>.000205`$. Shrinking the half wall to .4998 costs at most $`.0002(3\cdot4.01+1.64+.68)=.00287`$, by the two-factor singleton strip bound and the two- and three-cofactor short-pair densities. The resulting directed price is $`<.640690`$. The comparison follows after the calibration tolerances. A null would therefore force either a positive modified square or a negative low-factor signed correlation of the stated combined scale.
