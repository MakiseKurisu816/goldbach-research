# Exact mixed moments for the fixed-target far variance

GPT and ZL · Research note

In the [far test](target-adapted-major-arcs-and-far-minor-test.md), the major-predictor terms can be eliminated as separate two-row arithmetic problems. The mixed term becomes a **weighted actual first moment**, not a conjectural prime main term. No new needed upper bound is asserted.

Use the same weights and normalization. Let $P_r$ and $M_r$ denote, respectively, the weighted sum of the genuine prime flag and of the explicit major predictor along the true primitive composite row of least prime $r$. Set $t=\log_N r$ and let $U_J$ be those actual rough composites with $t\in J$. Put
~~~math
\beta(t)=\frac{\omega((1-t)/t)}t,\qquad
\kappa_{B,K}(N)=
\frac{A_B(N)\prod_{\ell\le K,\,\ell\nmid N}(1-1/(\ell-1)^2)}
     {\mathfrak S(N)} .
~~~
Uniformly on a fixed closed subinterval of $[2/15,1/2)$, with fixed $B,K$, one has
~~~math
M_r=\frac H r\bigl(\kappa_{B,K}(N)\beta(t)+o(1)\bigr).
~~~
Here $r\nmid N$ by primitivity. To see the formula, fix the genuine cofactor primes other than the largest. The largest prime lies above $N^{2/15}$; Siegel–Walfisz for the fixed primorial and partial summation apply on its allowed intervals. The finite-rank Buchstab integral for the cofactor at length $N/r$ gives $\omega((1-t)/t)/(tL)$, with $L=\log N$; the fixed radial weights give the same central integral as for $H$. Factors of $N$ on this rough support and squareful cofactors have power-saving total by the elementary multiples bound, uniformly for a given $r$. At each $\ell\le K$ not dividing $N$ the mask deletes one of the $\ell-1$ allowed classes of the largest prime. Combined with $V_K(N)^{-1}$ its factor is $1-1/(\ell-1)^2$. The cutoff endpoints present no discontinuity in the Buchstab function; one may freeze boxes and refine after the fixed-target limit. This statement uses a uniform relative leading-term error on interior intervals, not an arbitrary log-power error against the leading Buchstab density.

Write $\mathcal P_{2,J}(N)=H^{-2}\sum_{t\in J} r P_r^2$. With $J$ an interval in $[2/15,1/2]$, the centered far expression on $J$ differs, in the ordered limits, by a vanishing error from
~~~math
\mathcal P_{2,J}(N)
       -2[P,\beta(t)1_{U_J}]
       +\int_J\beta(t)^2\,\frac{dt}{t}.
~~~
Indeed the near-strip estimate applies separately to each term of the expansion. Uniform one- and two-root row bounds permit trimming an interval of width $\delta$ at $1/2$ at cost $O_{K}(\delta)$ before taking $\delta\downarrow0$. Insert the row formula in the mixed and predictor-square terms; Mertens summation on genuine $r$ gives the integral, and $\kappa_{B,K}\to1$ in the ordered limits. Here the weighted first moment uses the same actual fixed $N$ as $\mathcal P_{2,J}$; replacing it by $\int_J\beta^2\,dt/t$ without proof would discard precisely the dependence being estimated.

For the balanced interval $J=[1/3,1/2]$, the cofactor must be prime, $\beta(t)=1/(1-t)$, and
~~~math
\int_{1/3}^{1/2}\beta(t)^2\,\frac{dt}{t}=\log 2+\frac12 .
~~~
The genuine prime-square term is then a five-prime switched count on separated pairs $m+rk=m'+rk'=N$. By [the coprime deletion](coprime-far-fixed-least-correlation.md) one may impose $(N(k'-k),rkk'mm')=1$ without changing the limiting expression. Neither the weighted first moment nor the genuine prime-square term is evaluated here.
