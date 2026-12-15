# A target-adapted prime predictor and the separated composite test

GPT and ZL · Research note

This refines the [fixed-least minor-arc separation](restricted-fixed-target-minor-diagonal.md). The major projection can be chosen to be an explicit small-prime sieve on the true primitive rows. With this choice a whole interval of fixed relative separation can be discarded at small cost. What remains is an actual centered two-prime correlation, not a bound on that correlation.

Use the same central weights $w,v$, $L=\log N$, $I=\int w>0$, $H=NI\mathfrak S(N)/L^2$, and $b_0=2/15$ as the rough floor. Write $U=R-P$ for the genuine squarefree rough composites. Dropping rows with $(n,N)>1$ costs a power saving on this support: any common prime divisor of $n$ and $N$ is at least $N^{b_0}$, and the divisor bound counts at most $N^{1-b_0+o(1)}$ such integers. Use primitive rows in all expressions below.

## 1. Major arcs that give an explicit predictor

Fix real $B>0$ and an integer $K$ first. Retain reduced denominators
~~~math
q=du,\quad d\mid N,\quad \mu^2(d)=1,\quad d\le L^B,\qquad
u\mid\prod_{\ell\le K,\,\ell\nmid N}\ell
~~~
and arcs of radius $L^B/N$ about them. Both $d,u$ are squarefree and coprime; their representation is unique. For each fixed $K,B$ the moduli are polylogarithmic and the arcs are disjoint for all sufficiently large $N$. Let $M_{B,K}(m)$ be the Fourier projection of the weighted prime flag $P_w$ onto precisely these arcs. The same prime Siegel–Walfisz estimate and smooth inversion as in the restricted-diagonal note give, for $m=N-n$ on the primitive central support,
~~~math
M_{B,K}(m)=
 \frac{w(m/N)}{\log m}\,
 \frac{A_B(N)}{V_K(N)}
 1_{\{(m,\prod_{\ell\le K,\ell\nmid N}\ell)=1\}}
 +O_{B,K,A,w}(L^{-A}),
~~~
where
~~~math
A_B(N)=\sum_{\substack{d\mid N\\d\le L^B}}\frac{\mu^2(d)}{\varphi(d)},
\qquad
V_K(N)=\prod_{\ell\le K,\ell\nmid N}(1-1/\ell).
~~~
Indeed $\mu(d)c_d(m)=1$ because $(m,d)=1$. The complete finite sum over the divisors $u$ factors over its primes; the factor $1+\mu(\ell)c_\ell(m)/(\ell-1)$ is zero when $\ell\mid m$ and equals $(1-1/\ell)^{-1}$ otherwise. In particular $|M_{B,K}(m)|\ll_K\mathfrak S(N)/L$ uniformly here.

The corresponding singular factor in the actual paired count is
$A_B(N)\prod_{\ell\le K,\ell\nmid N}(1-1/(\ell-1)^2)$. Relative to the full $\mathfrak S(N)$ its error is $O(1/B)+o_K(1)$ uniformly in even $N$. For the $d$ sum this is Markov's inequality on $\log d$: the normalized logarithmic moment of the full $d$ Euler product is $\sum_{\ell\mid N}\log\ell/\ell=O(\log L)$. For the $u$ sum it is the absolutely summable Euler tail. Thus in the ordered limit $N\to\infty$, then $B,K\to\infty$, these different arcs give the same major coefficient for the composite weight $U$, namely $d(U)<3.21095579$. The proof of the central integral is unchanged.

## 2. Remove a macroscopic near block

Any true composite right row is $n=rk$ with a unique least prime $r\le\sqrt N$; the cofactor satisfies the true least-prime and squarefree restrictions. Keep the exact target $N$ and define real row entries
~~~math
A_{r,k}=v(rk/N)\big(P_w(N-rk)-M_{B,K}(N-rk)\big).
~~~
Use only those actual primitive squarefree rough composite rows in this definition. For every fixed $\eta>0$ the full near block of the weighted squared row sums satisfies
~~~math
\sum_r r\sum_{\substack{k,k'\ {\rm in\ that\ row}\\
                       |r(k'-k)|\le\eta N}} |A_{r,k}A_{r,k'}|
       \ll_K \eta H^2+o_{B,K,\eta}(H^2).
~~~
Here and below radial weights are fixed. To prove it, in an interval of length $O(\eta N/r)$ the number of genuine rough cofactor neighbors is $O(\eta N/(rL))$ by a one-root upper sieve. The count with the additional true-prime condition $N-rk'$ is $O(\mathfrak S(N)\eta N/(rL^2))$ by a two-root upper sieve. The sieve primes may be taken below $N^\delta<r$ with small fixed $\delta$; the two roots coincide only at divisors of $N$, and the progression rounding is absorbed uniformly because $N/r\ge\sqrt N$. Positivity allows the standard enlargement of the endpoint boxes.

Now expand the two factors as true prime minus major predictor. The true–true term uses the two-root neighbor bound and the actual global prime–rough diagonal $O(N\mathfrak S(N)/L^2)$. Each mixed term uses the one-root neighbor bound, the uniform predictor $O_K(\mathfrak S(N)/L)$, and the same prime–rough diagonal. The major–major term uses both predictor bounds, the one-root neighbor count and the total rough cardinality $O(N/L)$. In every term multiplication by $r$ cancels the $1/r$ from the neighbor count. This is why the strip can have width $\eta N$ with $\eta$ fixed first. No cancellation in that strip is assumed.

## 3. A precise separated test that would suffice

Define the actual normalized far expression
~~~math
\mathcal E_{\eta,B,K}(N)
=H^{-2}\sum_r r\!
   \sum_{\substack{k,k'\ {\rm in\ that\ row}\\ |r(k'-k)|>\eta N}}
       A_{r,k}A_{r,k'} .
~~~
If
~~~math
\limsup_{B,K\to\infty}\limsup_{\eta\downarrow0}
       \limsup_{\substack{N\to\infty\\2\mid N}}\mathcal E_{\eta,B,K}(N)
       \le .65,
~~~
then weighted row Cauchy–Schwarz and the near estimate bound the absolute normalized composite minor by at most
$\sqrt{.65\log(15/4)}<.92690$. Here $\sum_{N^{b_0}<r\le\sqrt N}1/r\to\log(15/4)$ for genuine prime $r$. The composite major coefficient is less than $3.21095579$ and the genuine lower on $T=[P,R]$ exceeds $4.149437$. Thus the identity $g=T-[P,U]$ would give $\liminf g>.01158$.

This is an unproved upper on a correlation of centered, widely separated prime arguments in the same residue class $N\bmod r$. No pair of those two true prime arguments can itself sum to $N$: that would force $r\mid N$, excluded by primitivity. This avoids a direct occurrence of the target prime-pair count in the far expression, but does not make it an averaged or independent-prime estimate.
