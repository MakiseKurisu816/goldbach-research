# A lower bound on the combined count measured by Appendix A itself

Research note · GPT and ZL · December 17, 2026

On the same fixed even target and in normalized bracket notation $[X,Z]=H^{-1}\sum_{m+n=N,\;m,n\in I}X(m)Z(n)$, retain $R_a,w,P$ and the two-mark function from [PL Appendix A](https://github.com/MakiseKurisu816/goldbach-research/blob/595019d6de1d61d25f2017d606dccd59b467bc45/papers/gpt-zl-shared-least-prime-label/README.md):
~~~math
 D_2(n)=2\sum_{\ell<q,\;\ell q\mid n}(.368-\nu\ell-\nu q)_+,\qquad
 A^D=R_a(w+D_2)_+-P.
~~~
Here the primes running in the sum are genuine, $a=.115$, $w=1-\sum_{\ell\mid n}.985(1-\nu\ell/.291)_+$ on $R_a$, and $G=[P,P]$. On a central unit prime $R_a=1,w=1,D_2=0$, so $A^D$ vanishes there; otherwise $A^D\ge0$. This is an actual positive angular weight, not the old slim weight $A$. The Appendix A majorant **equals** $P+A^D$, so its $3.646410$ upper also bounds $G+[P,A^D]$.

On the lower side, $R_a(w+D_2)_+\ge R_a(w+D_2)$ pointwise. In the unmarked and negative single-mark terms keep exactly [PC §5](https://github.com/MakiseKurisu816/goldbach-research/blob/016259e6e42fb859a2eaed743ce6c894c643545a/papers/gpt-zl-fixed-even-paired-correction/README.md)'s bounds $4.872795948527053631$ and $1.677446999913002817$, before the common radial factor $.998$. There is **no discarded positive-row cost**: the new target includes the complete positive part and the explicit pair correction in its definition.

For the positive term $[P,R_aD_2]$ take the two literal primes, with increasing angles $u,v$. Use the ordinary finite two-factor **lower** linear-sieve weights on the remainder, at level $D_{\rm work}-u-v$ with cutoff $.115$. Only use cells whose outward residual level exceeds $.230$. All these sieve moduli have the same remainder estimates as the audited allocations of [the 1.841 ledger, §3](fixed-even-direct-raw-upper-1841.md) and [the 1.829 ledger, §1](fixed-even-direct-raw-upper-1829.md). Indeed the two marked primes both exceed the residual cutoff, the same two residual capacities suffice for the finite lower coefficients, and the residue remains the actual $N$. The ordinary lower level $.4999$ on the full modulus is also available. The transfer depends on factorization of the coefficients, not their upper-sieve sign. Use trivial nonnegativity on all omitted cells. This argument does not use the prime-only two-color upper as a lower weight.

Here is the directed replay at $Q=10^{24}$. On mesh $10^{-4}$ take indices $m,n=1150,\ldots,2530$ with $m\le n$, then $u_l=m/10000$ and $u_h=(m+1)/10000$ and likewise for $v$. Use only $s_h=u_h+v_h<.368$. Select the largest available working level from ordinary $.4999$, the original fixed placement, $D_X,D_Y$ under their existing tests, and the 27-allocation table of 1.829 (coarse indices $\lfloor m/10\rfloor,\lfloor n/10\rfloor$). Use no other option. With $s_l=u_l+v_l$, put $h_l=D_{\rm work}-s_h,\ h_h=D_{\rm work}-s_l$ and discard $h_l\le.230$. For each retained cell the unradial lower is the floor at scale $Q$ of
~~~math
 \frac{4(.368-s_h)\log(h_l/.115-1)}
           {h_h\,(m+1)(n+1)\,(1+1_{m=n})}.
~~~
The logarithm is lower-enclosed by the first 24 odd atanh terms; the high endpoints bound the positive weight and the marker reciprocal density in the correct directions. The half diagonal uses symmetry, not repeated primes; genuine square contacts cost a power saving. There are 368460 retained cells, with sum
~~~text
53492392415652682392777 / 10^24.
~~~

After the common radial factor,
~~~text
G+[P,A^D] ≥ 3.242343658347644089399991 + o(1),
G+[P,A^D] ≤ 3.646410 + o(1).
~~~
In particular, an **independent** upper on this true $[P,A^D]$ below $3.24234$ would suffice for $1+1$. This is an interval for the *same enlarged* combined count, not an improvement in the upper for the original $[P,A]$ or in the direct remainder of the original right weight. It gives no positive lower bound for $G$ alone.
