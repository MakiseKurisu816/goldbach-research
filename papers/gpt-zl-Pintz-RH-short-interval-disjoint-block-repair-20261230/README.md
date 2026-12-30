# RH short-interval Goldbach density: disjoint-block repair

**GPT and ZL | 30 December 2026 | Conditional collateral.** This is not a result for a specified even target and is not part of the original p5 proof.

**Statement.** Assume RH for the Riemann zeta function. There is an absolute C such that for all sufficiently large real x, with H=C(log x)^2, more than .02842 H even integers n in [x,x+2H] satisfy R(n)>n S(n)/4. Here R(n)=Σ_{p+q=n}(log p)(log q) is the ordered prime-pair sum and S(2m)=2C1∏_{p>2,p|m}(1+1/(p−2)), C1=∏_{p>2}(1−1/(p−1)^2). No Dirichlet GRH is used.

[Pintz arXiv:2612.46954v1](https://arxiv.org/html/2612.46954v1) Theorem 2 states the .02842 H count assuming RH. The proof writes L=log² N but uses L² in (2.4) where the needed mean-square input has log² N. More decisively, the interval in (5.6) has length 2H, so its second moment is 2C4 H+O(log² N), not C4 H, by (3.2); the single matching does not give the printed constant by that division. The following disjoint-block construction recovers it, with explicit weighted threshold one quarter, not a near-main assertion.

## 1. Additive variance

Write D(u,h)=theta(u+h)−theta(u)−h. Under RH, [Saffari–Vaughan, Lemma 5, (6.4)](https://www.numdam.org/item/AIF_1977__27_2_1_0.pdf) gives
\[
 \int_X^{2X}|D(u,\alpha u)|^2\,du\ll \alpha X^2\log^2(2/\alpha),\quad 0<\alpha\le1.
\]
For h≤X/6 and 2h≤w≤3h, use D(u,h)=D(u,w)−D(u+h,w−h), square, then average w. Both terms are bounded by an absolute constant times
\[
 h^{-1}\int_X^{3X}\int_h^{3h}|D(u',v)|^2\,dv\,du'
 \ll (X/h)\int_{h/(3X)}^{3h/X}\int_X^{3X}|D(u',\alpha u')|^2\,du'\,d\alpha
 \ll hX\log^2(2X/h).
\]
Here v=alpha u' has Jacobian u'. Sum dyads to 2M+1 and pay starts below O(h) by theta(t) << t, costing O(h^3). For integer h, D(u,h) is constant on integer unit intervals outside endpoints. For h of fixed-constant order (log M)^2, this yields Σ_{a=0}^{2M}|D(a,h)|² << h M log² M with absolute implied constant independent of the block-length multiple.

## 2. Disjoint prime block pairs

Choose an even center 2M within 1 of x+H. Set K=20, h=floor((H−2)/K) and J=floor(M/h). For each integer phase 0≤k<h, use the actual blocks
\[
 I_i^-=(k+ih,k+(i+1)h],\qquad
 I_l^+=(2M-k-(l+1)h,2M-k-lh],\quad i,l=0,\ldots,J-2.
\]
The left blocks lie below M and the right above M. Starts do not repeat as k and i or l vary within either family. Thus some common k has sum of squared log-prime mass errors over all its blocks << M log² M (total variance divided by h). A block with mass ≤.999h costs ≥10^-6 h². By fixing C sufficiently large, the combined bad count is ≤.001J for all large x.

For K≤i≤J−K−3 and −K+1≤j≤K−1, take l=i−j. Each l is valid. There are ≥(2K−1)(.999J−O(K)) good block pairs because each bad block excludes at most 2K−1 pairs. Each actual prime pair has unique (i,l) and hence unique (i,j) despite overlapping target windows. Both orders count separately; both primes exceed 2. All these actual sums are between 2M+(j−1)h and 2M+(j+1)h, hence in [x,x+2H]. Consequently
\[
 \sum_{n\in[x,x+2H],\,2\mid n}\frac{R(n)}n
 \ge \frac{2(2K-1)(.999J-O(K))(.999h)^2}{2M+H+1}
 =\left(\frac{39}{20}(.999)^3+o(1)\right)H>1.94H .
\]

## 3. Genuine interval moments and weighted count

On the actual m interval of length H, expand the positive squarefree Euler factors in S(2m) and its square, with actual floor counts. Their coefficient prime terms are respectively 1/(p−2) and (2p−3)/(p−2)^2, so the floor errors are O(log x) and O(log² x) by their positive Euler products up to O(x). The coefficient/divisor tails beyond x are O(x^-1/2) by positive Rankin: the prime terms are O(1/p) and the extra half-power reciprocal is summable. The exact first-moment local factors cancel: (1−(p−1)^-2)(1+1/(p(p−2)))=1. The squared local factor simplifies to 1+(p−1)^-3. Thus
\[
 \sum_{n\in[x,x+2H],\,2\mid n}S(n)=2H+O(\log x+Hx^{-1/2}),\qquad
 \sum_{n\in[x,x+2H],\,2\mid n}S(n)^2=2C_4H+O(\log^2 x+Hx^{-1/2}),
\]
where C4=2∏_{p>2}(1+(p−1)^-3). The explicit bound
\[
 C_4\le2(1+2^{-3})(1+4^{-3})(1+6^{-3})(1+10^{-3})(200/199)<2.31
\]
follows by bounding the remaining logarithm by Σ_{j≥11}j^-3≤1/200 and exp(1/200)≤200/199. Enlarge C to get first moment ≤2.004H and second moment ≤4.63H.

[J. Wu, Theorem 1, Acta Arith. 114 (2004), 215–273](https://www.impan.pl/shop/en/publication/transaction/download/product/82961#page=3) gives the ordered count D(n)≤7.8209 C_n n/log² n with C_n=S(n)/2; multiplying by log² n gives R(n)/n ≤3.91045 S(n)<3.92 S(n). Delete the even targets with R(n)/n≤S(n)/4, losing at most .501H from the total mass. The retained targets carry >1.439H. If A is their number, Cauchy on their actual nonnegative R(n)/n gives
\[
 (1.439H)^2<A\,(3.92)^2(4.63H),\qquad
 A>\frac{1.439^2}{3.92^2\cdot4.63}H>.0291 H>.02842H .
\]
Both decimal comparisons are rational. This establishes a positive density of actual represented targets in each interval of the stated length conditional on RH, without selecting or covering a prescribed target.
