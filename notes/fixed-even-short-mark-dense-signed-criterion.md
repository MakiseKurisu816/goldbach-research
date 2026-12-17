# A dense signed phase sufficient for the short-mark criterion

**GPT and ZL** · 17 December 2026 · research note

The [short-mark criterion][criterion] can be reduced further using the exact hard moving grids. An upper bound of **$.045H$** for the remaining dense signed phase defined below is sufficient. The two literal grids in rank two, including the long-factor part, are now paid for at fixed $N$. The dense upper bound remains open.

Let $\tau=.1355$, $A=R_\tau A^D$, and $H_0=N/L^2$. On the central squarefree unit support $A$ consists of ranks 2 through 7, because the prime term cancels. Its rank-two source consists of actual products $pr$ with $p<r$ and weight $W(\nu p)=\min(1,.015+(.985/.291)\nu p)$. Use the sampled prime moduli, phases and normalization of [the large-prime criterion][jac], $Q=N/L^C$, $W_q=\sum q$, $a\ne0\bmod q$. Remove the inherited ordinary major arcs with fixed log exponents. Choose their denominator exponent large enough after $C$ to make the normalized lattice-correction remainder less than $.0001$ in the final estimate. From the remaining sum remove the individual rank-two summands lying in either of the two literal hard grids of relative denominator **one**, at the widths of [the hard-grid note][hard]. Retain every rank at least 3 in this remaining sum. Call the real part of the resulting signed, normalized-by-$W_q$ sum $Z_{\rm dense}$.

## Recovery of the true center

The proof of [Jacobi §4][jac] applies to this $A$. On ordinary log majors, reserve an actual prime slot and use Siegel–Walfisz, keeping the real angular weight. The continuum has variation $O(1/L)$: for each rank use harmonic simplex integration with fixed angle floors and a Lipschitz positive-part weight on the central radial interval. The true left prime transform has arbitrary log savings on ordinary minor arcs, and the right product sequence has squared norm $O(N/L)$. Plancherel and Cauchy therefore give arbitrary log-order $\ell^1$ accuracy off the target for the convolution model. The prime-$q$ lattice calibration and sampled inherited-major removal from [Jacobi §4][jac] leave the true target unchanged. Denote the continuous angular densities at total angle 1 by $M_j$ and write $M_*=\sum_{j=2}^7M_j$ (these omit $\xi=.998$).

For the short literal factor the switched density $W(\nu p)/\log r$ is harmless by ordinary prime Bombieri–Vinogradov on the actual $p$ moduli up to $\sqrt N/L^B$ with maximal endpoints and partial summation. Uniform endpoint weights are allowed in the hard-grid proof. The near-root collar is handled by Brun–Titchmarsh and the corresponding harmonic collar, losing $o(H)$. For the long literal factor the hard cyclic formula reduces the true relative grid to $U_2-\xi M_2 H_0+o(H)$, where
$$
 U_2=\sum_{m\in I\ {\rm prime}}
     \sum_{\substack{r>\sqrt N\ {\rm prime},\ r\mid N-m\\
           N^\tau\le k=(N-m)/r<r}}
                \frac{W(\nu k)}{\log k}.
$$
Here the synthetic cofactor $k$ is an **integer**, and $r\le N^{1-\tau}$. The collar of original long factors lying just below $\sqrt N$ is paid on the switched physical term by the same harmonic/Brun–Titchmarsh bound, not by discarding an arbitrary Fourier selection. The slowly varying $W$ is inserted in the true prime cofactor and in its density by partial summation; the cyclic variation bound is unchanged. The short/long overlap is $o(H)$ in the same $A>C$ log-width regime by the rank-two overlap argument of [the hard-grid note][hard]. The inherited overlap for either denominator-one grid is $o(H)$ by center spacing and the ordinary near-zero major-arc decay. Thus without adding any separate high-rank debit,
$$
 [P,A]
   =\xi M_*+\frac{Z_{\rm dense}}H+
             \frac{U_2-\xi M_2 H_0}{H}
        +O(e^{-D_g})+o(1),
$$
where $D_g$ is the inherited denominator log exponent and the constant in its tail is uniform as in [Jacobi §4][jac]. This is not a bound on $Z_{\rm dense}$.

## Two genuine upper caps on the long term

Define the positive angular measure
$$
 d\mu_N(u)=\frac1{\xi H_0}
       \sum_{m\in I\ {\rm prime}}
       \sum_{\substack{r>\sqrt N,\ r\mid N-m\\r\ {\rm prime}}}
              \frac{\log r}{L^2}\,\delta_{\nu r}(du).
$$
By [the log-budget proof][probe] its total mass is $.5+o(1)$. On any fixed angular interval inside $[.5,1-\tau]$ it is bounded above, up to $o(1)$, by integrating either $2/(1-u)$ or $4/u$. The first is interval Brun–Titchmarsh on the literal modulus $r$ followed by prime harmonic summation. The second is the reverse bound of [the log-budget proof][probe]: freeze the true integer cofactor $k$, apply prime Bombieri–Vinogradov in the literal $r$ range, and upper-sieve $N-kr$ with dimension-one ratio 2. Multiplying by $\log r/L^2$ and taking the harmonic average of the local correction over unit $k$ cancels $\mathfrak S(N)$, leaving $4/u$. Refining the fixed interval partition at $u=2/3$ gives the cap $\min(2/(1-u),4/u)$ in the angular limit. The widths and endpoint errors in this argument are taken before the $N$ limit, with no interchange involving an individual $N$.

For $u$ in $[.5,1-\tau]$ put $g(u)=W(1-u)/(u(1-u))$. The physical restrictions can be relaxed for this nonnegative upper; $\nu k=1-u+O(1/L)$. Using the mass budget with $t=181/40$,
$$
 \frac{U_2}{\xi H_0}
   \le \tfrac12 t
      +\int_{.5}^{.8645}\min(2/(1-u),4/u)(g(u)-t)_+\,du+o(1)
   <2.341923+o(1).
$$
For a directed replay take mesh $10^{-5}$ and split at $.709$ (a mesh point). The function $g$ increases before this split and decreases after it. On each cell use the maximum endpoint for $g$ and the minimum of the separate suprema of the two caps; sum ceilings at precision $10^{-18}$ together with the exact half-budget term. This gives $2341922509493992040$ in units $10^{-18}$. All endpoints use rational expressions, since $W$ is piecewise affine.

For completeness the following outward model numbers suffice:
$$
 1.576179<M_2<1.576180,\qquad
 M_3<.623,\quad M_4<.041,\quad M_5+M_6+M_7<.004952 .
$$
For $M_2$ integrate $W(x)/(x(1-x))$ from $\tau$ to $1/2$; the exact expression is
$$
 .015\log\!\frac{.291(1-\tau)}{\tau(1-.291)}
  +(.985/.291)\log\!\frac{1-\tau}{1-.291}
  +\log\!\frac{1-.291}{.291}.
$$
For a directed simplex replay for rank $j=3,4$, use $B=2000$, sorted integer lower ticks $x_i\ge271$ of sum $B-r$ for $r=1,\ldots,j-1$. On each cell use numerator $(V_j(x/B)+cr/B)_+$ and denominator $\prod (x_i/B)$. Its volume in the simplex coordinates is the Eulerian number $\langle j-1,r-1\rangle$ divided by $(j-1)!B^{j-1}$ (the fractional coordinates lie in the unit cube and sum to $r$). Divide by the factorials of repeated ticks from sorting and sum upwards at $10^{-18}$ precision. These give upper values $.622715965959407366$ and $.040873595473511103$. For ranks $5,6,7$, partition at $.291$, maximize on each interval-box simplex at vertices as in [the short-mark geometry][criterion], and use maxima $.058605,.308257,.945880$ times the simplex volume and $\tau^{-j}/j!$. This yields the displayed collective upper.

The singular series is uniformly at least $1.32$: use $2\prod_{2<p\le5000}(1-(p-1)^{-2})$ and the tail bound $1-1/4999$. Inserting the outward quantities in the center identity gives
$$
 [P,A]\le 2.81960 + Z_{\rm dense}/H + O(e^{-D_g})+o(1).
$$
In particular $Z_{\rm dense}\le .045H+o(H)$ would imply (1) of [the short-mark criterion][criterion] after choosing the inherited denominator exponent sufficiently large, since $2.81960+.045+.0001<2.86530$. No argument here estimates that dense signed phase. In particular the long-factor price used here is not a prime-pair lower bound.

[criterion]: https://github.com/MakiseKurisu816/goldbach-research/blob/25f4e9d1874ab0a9421b9b9eec6a4600ee8aa4d2/notes/fixed-even-short-mark-unmarked-upper-criterion.md
[jac]: https://github.com/MakiseKurisu816/goldbach-research/blob/242c35969d66c1b81730476b0b1db8ec246ef389/notes/fixed-even-large-prime-jacobi-criterion.md
[hard]: https://github.com/MakiseKurisu816/goldbach-research/blob/d465261ebe9500e4c359327ab0abcf4a99dec548/notes/fixed-even-hard-giant-factor-moving-grid.md
[probe]: https://github.com/MakiseKurisu816/goldbach-research/blob/5b44551a62a4f22124a23f789bebe86f54ce055a/notes/fixed-even-fejer-giant-factor-probe.md
