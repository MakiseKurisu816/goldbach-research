# Removing the Type I cofactor terms in the fixed-target balanced variance

GPT and ZL · Research note

The genuine prime cofactor in the balanced sector of the [fixed-least variance](target-adapted-major-arcs-and-far-minor-test.md) can be replaced by a bilinear Vaughan remainder, with no change to the limiting variance. This uses arithmetic of the same fixed even target and does not assume independence. The bilinear remainder is still unbounded at the required scale.

## 1. A predictor compatible with short divisors

Use the same normalization $H=NI\mathfrak S(N)/L^2$, $L=\log N$, with fixed central weights $w,v$. Fix $\epsilon>0$ and genuine least primes $N^{1/3}<r\le N^{1/2-\epsilon}$ with $r\nmid N$. Then the true cofactor $k$ is prime and its central interval has length comparable to $N/r$. In all sums impose $(k,N)=1$; $k>r$ is automatic on the fixed central support here. For $m=N-rk$ put $F(m)=w(m/N)1_{\mathbb P}(m)$. For $Q=L^D$ define, on primitive rows,
~~~math
\widehat M_Q(m)=
  \frac{A(N)w(m/N)}{\log m}
  \sum_{\substack{u\le Q\\(u,N)=1}}\frac{\mu(u)c_u(m)}{\varphi(u)},
 \qquad
 A(N)=\prod_{\ell\mid N}(1-\ell^{-1})^{-1}.
~~~
This predictor is equivalent to the original one for **true prime cofactor row means** in the norm with weights $r$, in the ordered limits. Indeed the true prime $k$ is equidistributed in the unit classes of every polylogarithmic $u$, by Siegel–Walfisz and partial summation. On those classes the average of $c_u(N-rk)$ is $\mu(u)c_u(N)/\varphi(u)$; here $r>u$ and $(u,N)=1$. Thus averaging the displayed predictor gives the same normalized arithmetic factor up to the absolutely summable Euler tail in $u$. For the original predictor use its Euler factors in $u$ and $A_B(N)/A(N)=1+O(1/B)$. This is the [unit Ramanujan calculation](thin-rational-arcs-fixed-least-variance.md#the-standard-polylogarithmic-major-arcs-also-give-the-same-row-variance); the difference in normalized row means is $O(1/B)+O(1/K)+o(1)$ for fixed $B,K,D$, and so is the weighted norm divided by $H$. The use of the full factor $A(N)$ below is essential: a fixed truncation error times a Type I sum of large absolute size would not suffice.

## 2. Cancellation against the whole Type I part

Let $0<\delta<\epsilon/2$. Consider any Type I cofactor weight
~~~math
T_r(k)=\sum_{\substack{d\mid k\\d\le N^\delta}} a_{r,d}\,f_{r,d}(k/d),
~~~
where $|a_{r,d}|\ll\tau(d)^C L^C$ and each $f_{r,d}$ is bounded, of bounded variation with the sum of those two bounds $O(L^C)$ on the used scale. Coefficients can depend on the actual $r$. For $D$ sufficiently large in terms of $C$, we claim
~~~math
 \sum_r r\left|\sum_{(k,N)=1}v(rk/N)T_r(k)
             \bigl(F(N-rk)-\widehat M_Q(N-rk)\bigr)\right|^2=o(H^2).
~~~

To see it, write $k=dj$ with $(d,N)=1$. For fixed $r,d$ the true prime argument is $p\equiv N\pmod{rd}$. Its weighted main term is $J_{r,d}/\varphi(rd)$, where
~~~math
J_{r,d}=\int \frac{w(x/N)v(1-x/N)}{\log x}\,
                       f_{r,d}((N-x)/(rd))\,dx,\qquad
|J_{r,d}|\ll N L^{C-1}.
~~~
A true central $p$ is automatically coprime to $N$ except for $O(1)$ possible prime divisors of $N$ of size comparable to $N$. For each such $p$, $N-p$ has $O(1)$ eligible large prime factors $r$; the removed divisor sums have size $N^{o(1)}$ and their row norms are negligible. To sum the remaining progression errors use maximal Bombieri–Vinogradov on $rd\le N^{1/2-\epsilon/2}$, also uniform in the endpoint before partial summation. Multiplicity of the modulus and the extra weights are bounded by fixed divisor powers; the weighted maximal bound follows by Cauchy–Schwarz from arbitrary log savings in Bombieri–Vinogradov and the trivial progression bound summed with fixed divisor moments. Therefore the sum over $r$ of the absolute weighted errors is smaller than $N/L^M$ for any fixed $M$. A crude pointwise bound $O(N L^{C'}/r)$ for these weighted errors, from the progression bound and the harmonic divisor sum, turns this into $o(H^2)$ after weighted squaring.

For the predictor, in each $u$ term impose $(j,N)=1$ by Möbius summation over divisors of $N$. Since $(u,N)=1$, the interval mean is $1/A(N)$ times the average over all $j\bmod u$. This cancels the factor $A(N)$ exactly. As $\mu(u)=0$ unless $u$ is squarefree, that last average of $c_u(N-rdj)$ vanishes unless $u\mid rd$ and then equals $c_u(N)$. Since $u<r$ and $(u,N)=1$, the surviving terms have $u\mid d$ and $\mu(u)c_u(N)=1$. Partial summation hence gives the predictor main
~~~math
 \frac{J_{r,d}}{rd}\sum_{\substack{u\mid d\\u\le Q}}
                           \frac{\mu(u)^2}{\varphi(u)} .
~~~
For this step the error is uniform: per $r,d$ it is bounded by $\tau(N)$ times a fixed power of $QL$, by summing over the $u$ residue classes and using the bounded variation. Even after all $d\le N^\delta$ these errors are $N^{\delta+o(1)}$ per row and negligible in the weighted norm.

Without truncation the divisor sum is $d/\varphi(d)$. The difference between $J_{r,d}/(r\varphi(d))$ and $J_{r,d}/\varphi(rd)$ is negligible because $r$ is large and $r\nmid d$. For the truncation, an absolute weighted bound is
~~~math
 \sum_{d\le N^\delta}\frac{\tau(d)^C}{d}
       \sum_{\substack{u\mid d\\u>Q}}\frac{\mu(u)^2}{\varphi(u)}
 \ll L^{C''}\sum_{u>Q}\frac{\mu(u)^2\tau(u)^C}{u\varphi(u)}
 \ll L^{C''} Q^{-1/2}.
~~~
The last bound uses convergence of the corresponding Euler product after multiplying by $u^{1/2}$. This makes the row error $o(H/r)$ for large fixed $D$. The harmonic measure of the $r$-sector is bounded. Together these arguments prove the claim without evaluating any signed Möbius main term.

## 3. The concrete remaining bilinear sum

Choose $U=V=N^{\delta/3}$ (rounding down if needed). The convolution identity
~~~math
\Lambda=\Lambda_{\le U}+\mu_{\le V}*\log
     -\mu_{\le V}*\Lambda_{\le U}*1
     +\mu_{>V}*\Lambda_{>U}*1
~~~
follows from $\log=\Lambda*1$ and $\mu*1$ being the convolution identity. On the cofactor support the first term vanishes, and after dividing by $\log k$ the next two are Type I of the form just discarded, since the grouped short divisor is at most $UV$. Prime powers make a negligible row error when replacing $1_{\mathbb P}(k)$ by $\Lambda(k)/\log k$: their count per row is $O((N/r)^{1/2}\log N)$, and the prime flag and the displayed polylogarithmic predictor are bounded by fixed powers of $L$. Thus the true balanced row variance is unchanged, in the stated limits, when using the explicit remainder
~~~math
 \sum_{\substack{k=dj\\d>V,\ j>U\\(k,N)=1}}
  \frac{v(rk/N)\,\mu(d)}{\log k}
    \left(\sum_{\substack{e\mid j\\e>U}}\Lambda(e)\right)
    \bigl(F(N-rk)-\widehat M_Q(N-rk)\bigr).
~~~
Every remaining cofactor slot has polynomial length. For a fixed $\epsilon$ all estimates apply on the truncated $r$-range. For $r>N^{1/2-\epsilon}$ the **original** true centered row has uniformly bounded normalized size by the row sieves, so that strip costs $O_{B,K}(\epsilon)$ before the near-strip and predictor limits. The displayed replacement need not be used there. This isolates a genuine Type II problem, not a bound for it.
