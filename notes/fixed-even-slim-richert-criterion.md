# A two-rank Goldbach criterion with a larger certified allowance

Research note · GPT and ZL · December 16, 2026

Fix an even integer $N$, put $L=\log N$ and $\mathcal H_N=\mathfrak S(N)N/L^2$, and use the central interval $I=[.001N,.999N]$ on both arms. Sieve conventions and the polylogarithmic major arcs are those of the [two-rank reduction](fixed-even-composite-minor-arc-rank-reductions.md).

**Result.** A signed minor-arc upper bound $.480\mathcal H_N$ on the following *two actual weighted composite families* suffices for a positive lower bound on the number of central Goldbach representations, uniformly in sufficiently large even $N$:

* Squarefree semiprimes with least prime in $[N^{.115},N^{.49})$.
* Squarefree three-prime products with all factors at least $N^{.115}$ and product of the two smallest factors greater than $N^{.2865}$.

In both families use the weight $w_+=\max(w,0)$, where
~~~math
 w(m)=1-.985\sum_{p\mid m}(1-\log p/(.291L))_+.
~~~
Exclude factors dividing $N$ as in the preceding note. The remaining upper bound is **not proved**; the result certifies the baseline and the parts no longer needed. The changed weight matters: this is not an upper bound or a larger allowance for an unchanged observable.

## 1. Sieve baseline and a marked-prime transfer

Write $a=.115$, $b=.291$, $c=.985$. The lower bound before the common width $.998$ is
~~~math
 B=\frac2{d_0}\left(\log(d_0/a-1)+
       \int_0^{d_0/a-4}\frac{C(t)}{3+t}\,dt\right)
       -2c\int_a^b\frac{(1-u/b)(1+C((d(u)-u)/a-3))}{u(d(u)-u)}\,du,
 \quad C(t)=\int_0^{\max(t,0)}\frac{\log(1+x)}{2+x}\,dx .
~~~
Take $d_0=.552$ for the unmarked lower sieve and the following total levels (including the literal mark) for the negative summands:
~~~text
u interval                  d(u)
.115–.130                   .554
.130–.160                   .564
.160–.195                   .579
.195–.200                   .589
.200–.210                   .574
.210–.220                   .559
.220–.230                   .544
.230–.240                   .529
.240–.250                   .514
.250–.253                   .510
.253–.254                   .509
.254–.291                   .4999
~~~
In the unmarked bound, use [Lichtman, Proposition 6.6](https://arxiv.org/pdf/2309.08522#page=28) with its modified lower weights. Use $\alpha=1.000001$ for the moving residue and $\theta=7/32$. For boxes with at least four specified factors and sieve prime exponents below $.115$ their inflated box exponents are below $.116$. In (6.4), the first argument of $w(t_1,t_2,t_3)$ is at least $.554156$: the minimum is bounded using $t_i\le.116$. If the cutoff of that term sets it to zero, the alternative direct term $(1+t_1)/2$ already exceeds that lower bound. Boxes with at most three specified factors have modulus size at most $N^{3(.115)+O(\epsilon)}$ including the small auxiliary factor from [(5.15) of the modification paper](https://arxiv.org/pdf/2109.02851#page=23), and are covered by ordinary Bombieri–Vinogradov. A strict fixed power reserve absorbs the auxiliary size and the coarse-box inflation. The lower sieve main term is the standard linear-sieve $f$, obtained by taking the fixed spacing and sieve slack sufficiently small after fixing the target constants.

For the marked bound the weight is **not** simply declared triply well-factorable. Use the ordinary upper sieve with the order-one remainders of [Wu, Lemma 2.2](https://www.impan.pl/shop/publication/transaction/download/product/82961#page=6). In each bin and prime subdyad $(P/2,P]$ fix the common residual level $Q=N^d/P$ and common cutoff $\min(N^a,\sqrt Q)$. No literal marker is used as a residual sieve prime. Restrictions from the prime set can be imposed on the two residual factors separately, after enforcing that each is squarefree and they are coprime. Weights and indicator functions on the literal marker are bounded and independent of the residual factors. On multiplying the residual remainder by the marker, a finite number of order-one pieces is sufficient, uniform over the subdyad. If the residual sieve parameter would be below 2, decreasing the cutoff as above keeps the upper main coefficient $2/(d-u)$.

For clarity the needed transfer from [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) can be checked with the following four inequalities for a band $[u_0,u_1]$ at level $d$:
~~~math
 2d-u_0<1,\qquad
 \alpha\theta+2d+3u_1<2,\qquad
 (2+2\theta)d+(3-4\theta)u_1<2,\qquad
 d>2u_1 .
~~~
The minimum reserves over the displayed nonordinary bands exceed or equal $.002,.0012497,.1393125,.001$, respectively. Expand the prime input by the order-three Heath–Brown identity as in the proof of Lichtman's Theorem 1.7. On a short slot of exponent $n\le1/3+\eta$, split the residual weight into two factors. When $n\le d-u$ use caps $(n-\varepsilon,u,d-u-n+\varepsilon)$ and put the literal prime in the middle. Otherwise use $(n-\varepsilon,d-n+\varepsilon,0)$ and absorb the literal prime in the first factor, which is possible by $d>2u$. In the first case the second, third, and fourth tests of Proposition 5.2 have exponents $2d-u$, $\alpha\theta+2d+3u$, and $(2+2\theta)d+(3-4\theta)u$, up to the displayed reserves. In the second they are bounded by $1/3+\eta+d$, the same third, and the same fourth, because $n>d-u$ and $-3+4\theta<0$. Take $0<\varepsilon\ll\eta$ and the input exponent loss smaller still. The merged marker coefficient is bounded: the marker is the only prime at or above the residual cutoff. For the two residual slots enforce coprimality by inserting the Möbius sum on their gcd. Restricting it to divisors $e\le L^K$ permits fixing both occurrences of $e$ with only a polylogarithmic change of caps. The omitted terms are bounded by $NL^{O(1)}\sum_{e>L^K}\tau(e)^{O(1)}/e^2$ using the modulus-wise count. All caps have a fixed power reserve. The remaining Heath–Brown patterns with no short slot use the one-long-slot fundamental lemma or Proposition 3.2 for two long slots, as in Theorem 1.7; those steps need only divisor-bounded modulus weights at levels below $5/8$. For the final band use ordinary absolute Bombieri–Vinogradov. This establishes the marked estimate for this literal marker in the moving residue $N$, without absolute distribution above $1/2$ for unrestricted moduli.

The reduced residue is excluded only when its modulus shares a factor of $N$. Sieve products on the initial prime input use the dimension-one local factor $1/(p-1)$ for $p\nmid N$; restricting the set cannot worsen the interval Mertens upper condition. Repeated surviving factors cost $O(N^{1-a})$ numbers before weighting. All interval endpoint and short-prime dyad variations can be handled by partial summation. The stated main coefficients use $\log(N^d/P)=(d-u)L+O(1)$ on each subdyad.

## 2. Four and more factors, and the two low-rank cuts

On five or more factors $w\le1-c(5-1/b)<0$ exactly, since $\log m\le L$. For rank four we pay its **actual positive part**. Its angular mass is at most $.0444185806932$ on the ordered simplex with normalization $1/(4!\prod_i x_i)$, with $x_i=\log p_i/L$. For the exact outward-bin calculation take $G=2000$ and bins with lower endpoints $i/G$. If $k$ of the four bins are below $b$, and the sums of the small and large bin indices are $J$ and $K$, then the sum of the small exponents is at most $\min(J+k,G-K)/G$. The affine weight is increasing in this sum; bound each reciprocal factor by $G/i$. At $J+K=G-m$ the unit-box simplex slice has factor $\langle3,m-1\rangle/(3!G^3)$ for $m=1,2,3$. Sum all ordered bins with the $1/4!$ factor and round upwards. The same grid bounds the limiting radial slices because $\log m/L=1+O(1/L)$ on the central interval and all endpoints have piecewise continuous slice volumes. Genuine products of four primes in fixed angular boxes satisfy [Liu–Park–Song, Theorem 3.2](https://arxiv.org/pdf/1607.03887#page=9) at ordinary level $.4999$ with maximum over the reduced residue. Apply the ordinary upper sieve to the reflected complementary prime on that source, taking the same central window. The resulting rank-four count costs at most $.177709864745749150$ before width and arbitrarily small limiting errors. This is the full actual positive upper bound, not merely an angular or a minor-arc estimate.

The **signed** low-rank angular major coefficients $C_2,C_3$ are the integrals in the prior note with $1/(4b-1)$ replaced by $c/b$. Equivalently the subtraction at marked coordinate $x$ has density $c(1-x/b)$ times the one-mark integrand. The directed results, all before width at scale $10^{18}$, are
~~~text
unmarked lower    4867728158102242735
marked upper      1723623027899134668
weighted lower    3144105130203108067
rank two major    1658383537372480698
rank three major   694491926254163842
rank four debit    177709864745749150
~~~
Thus the signed rank-two and rank-three minor estimate has an allowance of more than $.6122927\mathcal H_N$ after width, before the following optional cuts.

Rank two is nonnegative. On the central rank-three support a negative weight requires exactly two marks and their sum $s<s_0=b(2-1/c)=.2865685279\ldots$. Their angular negative mass is
~~~math
 \int_{2a}^{s_0}\frac{c(s_0-s)}b
     \frac{\log((s-a)/a)}{s(1-s)}\,ds<.004172 .
~~~
We may overcount the real rank-three term by replacing $w$ with $w_+$. Its major increases by at most that debit. The application to positive rank three then has no support at all when the product of the two smallest factors is $\le N^{.2865}$: those two have exponents below $b$, the largest is above $b$ on the radial interval, and $s<s_0$.

For the rank-two section with least exponent $u\in[.49,.5]$, use the true small prime as the short slot in Proposition 5.2. A switched sieve upper level $d_2(u)=\max(.4999,.9998-u)$ is available. For the improved branch, use caps $u-\delta,.9998-2u+\delta,0$ with $\delta$ sufficiently small; the second exponent is $.9998+\delta$ and the remaining walls are strictly inside their limits. When the improvement branch has no fixed slack over $.4999$, use the ordinary product BV result, or use a short-box limiting argument. The full count less the actual major then contributes at most
~~~math
 .998\int_{.49}^{.5} \frac{2/d_2(u)-1}{u(1-u)}\,du < .118263
~~~
in normalized units. The weights are exactly one on this sector. The directed residual allowance after both cuts exceeds $.48985$. In particular $.480$ suffices, and leaves room for all fixed-cutoff asymptotic errors. The positive statement is still conditional on that **unproved** residual upper bound. The finitely many smaller even targets are not covered by this argument.


### A narrower alternative at the numerical allowance .280

With the same new weight one can move the rank-two threshold from $.49$ down to $.473$. The same switched calculation on $[.473,.5]$ holds with the identical $d_2(u)$ and strict wall margins; the outward debit is $.31257774739968148380$. After the rank-three positive clipping the normalized residual allowance is still greater than $.29554$. Thus the numerical allowance $.280$ also suffices on the smaller actual geometry: semiprime least exponent below $.473$, and triple small-pair exponent above $.2865$, with roughness $.115$. This is the same new weighting, not a statement of the $.280$ bound on any observable.

## Unchanged observable: raising the earlier .280 allowance to .360

The marked transfer also strengthens the **old** roughness and weight without changing either observable or its major arcs. Keep $a=.089$, $b=.3945$, $c=b/(4b-1)$, and keep the **unmarked** baseline at ordinary $.4999$. Add a marked bin $[.089,.110]$ at level $.533$, extend the $.554$ bin down to $.110$, and extend the final ordinary range up to $.3945$. The four marked-transfer inequalities still hold. Replay gives the upper marked debit $3.341066783277441369$ before central width, in place of $3.421830886465772726$. The lower-minus-major allowance after width is more than $.4868495$. Subtracting the unchanged positive-clipping allowance $.0022$ and near-square debit $.118263$ leaves more than $.36638$. Hence **$.360$ is sufficient on exactly the earlier nonnegative weighted two-rank observable** after the same rank-two removal. This gives greater numerical slack without changing the open arithmetic sum; it does not prove any bound on that sum.

[Run the exact integer replay](../scripts/check-fixed-even-slim-richert.mjs) with Node.js. It gives directed bounds, not floating-point numerics or evidence for the missing minor estimate.
