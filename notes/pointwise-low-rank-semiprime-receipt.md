# A pointwise low-rank receipt from a near-balanced semiprime source

Use the symmetrized **half-line** normalization from the [bilateral linear note](../papers/gpt-zl-bilateral-linear-correlation/paper.md). The proof uses the [subproduct anchor](richert-complete-semiprime-packet-removal.md#actual-subproduct-choices) from Iwaniec's bilinear linear-sieve remainder and Lichtman's grouped distribution theorem. This is a lower bound on a sum of **true arithmetic correlations at one even target**, not a bound on the number of prime pairs.

For a squarefree semiprime whose smaller log angle is $`t\in(1/4,1/2)`$, define three nonnegative weights
$$
 \begin{split}
 q_2&=4t-1,\qquad f_2=1-2t,\\
 \ell(t)&=\min(1-t,57/160+3t/5),\qquad w_2=(2\ell(t)-1)q_2.
 \end{split}
$$
They are zero elsewhere. On balanced rank-three profiles let $`h_B=\min(4t_1,1)`$, where $`t_1`$ is the least angle, and zero elsewhere. For each sufficiently large even target the following bound holds:
$$
 \boxed{\quad [q_2,q_2]+[f_2,h_B]+[w_2,P]>.02303676 .\quad} \tag{1}
$$
The first two terms are actual composite pairs and the third is a prime–semiprime payment. In particular the third term cannot be omitted when quoting the inequality.

## Sieve and pointwise charge

Use a genuine two-prime source with the smaller prime as the Siegel–Walfisz slot. On a fixed compact inner interval of $`t`$, take group capacities $`t-\eta,\ \ell(t)-t-2\eta,\ 0`$ and overall level $`D=\ell(t)-3\eta`$ for sufficiently small fixed $`\eta>0`$. The middle group is positive in the interior. The walls of the [subproduct anchor](richert-complete-semiprime-packet-removal.md#actual-subproduct-choices) hold with strict margin:
$$
 2t+(\ell-t-2\eta)\le1-2\eta,\qquad
 7/32+t+(t-\eta)+5(\ell-t-2\eta)\le2-11\eta .
$$
The first group has the required gap below $`t`$, and the final wall follows from $`t-(\ell-t-2\eta)<1/2`$ after fixing the compact interval and taking $`\eta`$ small. The Iwaniec remainder splits between the first two groups. Apply prime-product boxes inside the source interval; the actual prime is used in its short slot. For $`1/4<z<D/2`$ sieve the opposite argument through $`N^z`$, using fixed compact $`z`$ intervals first. The source mass in either orientation is the ordinary semiprime angular mass on that half-line, the sieve density is $`\mathfrak S(N)e^{-\gamma}/(zL)`$, and $`2<D/z<3`$ here. The linear lower function on this range is $`2e^\gamma(z/D)\log(D/z-1)`$. Thus the normalized lower price per unit source in each orientation tends to
$$
                    \frac2{\ell(t)}\log\frac{\ell(t)-z}{z}.
$$
Take the target limit first with interior radial and angular windows and level slack fixed; then exhaust the open intervals and remove the slack. The same estimate in both orientations gives the displayed symmetrized bracket. This does not use the grouped estimate at $`t=1/2`$.

Integrate with the nonnegative source weight $`4q_2\,dz`$. An actual shifted integer that survives for $`z>1/4`$ is prime, semiprime, or a triple with all angles above $`1/4`$; in the triple case the largest angle is below $`1/2`$. Repeated large prime factors and primes shared with $`N`$ give only the usual power-saving exceptional rows. For a semiprime opposite, the length of the surviving $`z`$ interval times $`4q_2`$ is at most $`q_2(m)q_2(n)`$. For a triple it is at most $`q_2(m)(2\ell(t)-1)\le f_2(m)`$; that triple has $`h_B(n)=1`$. For a prime the full allowed charge is $`w_2(m)`$. These are three disjoint charges on actual integer rows, giving the left side of (1). The limiting lower integral is
$$
 \beta=\int_{1/4}^{1/2}
       \frac{q_2(t)}{t(1-t)}\,8\{a_t\log(2a_t)+(1-a_t)\log(2-2a_t)\}\,dt,
 \qquad a_t=\frac1{4\ell(t)} .
$$

## Directed lower and consequences

For $`r=1-1/(2\ell)`$, the entropy expression with prefactor eight is
$`4\sum_{j\ge1}r^{2j}/(j(2j-1))`$. Retaining only its first three terms gives a lower bound. On each cell use the smaller endpoint of the concave function $`\ell`$, the left endpoint for $`q_2`$, and the right endpoint for $`t(1-t)`$. The integer replay is
~~~python
n,S=65536,10**15
T=4*n
J=0
def F(x):
    return min(160*(T-x),57*T+96*x)
for i in range(n):
    l=n+i
    u=l+1
    d=min(F(l),F(u))
    h=(d-80*T)**2
    k=d*d
    J+=S*(4*l-T)*4*h*(30*k*k+5*h*k+2*h*h)//(u*(T-u)*30*k**3)
assert J==23036764183073
~~~
Thus $`\beta\ge .023036764183073`$, giving (1) with room for the limiting errors.

The maximum of $`w_2`$ is $`975/8192`$, at the intersection $`t=103/256`$ of the two level bounds. The product is increasing on the left branch and decreasing on the right. Hence if the actual symmetrized prime–semiprime count $`[1_{\mathrm{rank}\ 2,\ t>1/4},P]`$ is at most $`.1`$, the two composite terms in (1) already sum to more than **.01113**. Conversely if their sum tends to zero along a sequence, that actual prime–semiprime count has lower limit at least $`\beta\cdot8192/975>.1935`$ along the sequence. Neither alternative gives a positive prime–prime count.

One may remove the prime symbol algebraically using compact linear transfer: $`[w_2,P]=2d(w_2)-[w_2,E]+o(1)`$. Since
$$
 d(w_2)=\int_{1/4}^{1/2}\frac{(4t-1)(2\ell(t)-1)}{t(1-t)}\,dt
       =.05585122066\ldots ,
$$
this yields a true composite-only lower bound
$`[q_2,q_2]+[f_2,h_B]-[w_2,E]\ge\beta-2d(w_2)+o(1)`$,
but its constant is **negative** (about $`-.088666`$). No positive sign for this difference or for $`[P,P]`$ is established by this transfer.
