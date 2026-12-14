# Strict matching of the actual triple and higher-odd masses on two complete left arms

Use [the dynamic true-B comparison](dynamic-odd-rank-balance.md) (DB), [the mirror geometry](mirrored-negative-template.md) (MN), [the long-coordinate sieve](capped-double-packet.md) (DP), and the fixed-rank progression estimate (JR). The templates here serve only as **lower witnesses for a nonnegative count**. The signed result in §3 is on each entire left arm in the small-minimum range, not on a selection of labels. It does not sum the gains of different rewritings.

## 1. Exact clipping and units

Use DB's $`B=\sqrt N/\ell^A`$, $`\ell=\log N`$, $`H=\mathfrak S(N)N/(2\ell^2)`$, $`\eta,\delta=\eta^{.999}`$, $`D=B/N^\delta`$, $`v(m)=\log_NP^-m`$, and first keep $`\eta`$ fixed. Let $`R_3`$ denote the product of three distinct primes all at most $`B`$. On $`N/2<n\le3N/4`$, measure a density relative to $`N/(4\ell)`$, the ordinary one-variable prime scale, **not relative to H**. For fixed $`0<b<1/4`$, the limiting density of $`R_3 1_{v>b}`$ is

~~~math
 \begin{split}
 c_3(b)&=\frac16\int_{\substack{x+y+z=1\\ b<x,y,z\le1/2}}
                  \frac{dx\,dy}{xyz}\\
       &=\frac{\pi^2}{12}
                  -\int_0^b\frac{-\log(1-2x)}{x(1-x)}\,dx .         \tag{1}
 \end{split}
~~~
Indeed fix two prime slots and use PNT for the last, with endpoints $`N/(2pq),3N/(4pq)`$ and the actual lower and upper prime walls $`N^b,B`$. Their log exponents are $`b`$ and $`.5-A\log\ell/\ell`$. Away from arbitrarily thin fixed neighborhoods of the limiting walls the complete interval contributes $`N/(4pq\,z\ell)`$ to leading order or is empty. On those neighborhoods its count is $`\ll_b N/(pq\ell)`$ by an upper bound on the whole interval when the upper endpoint is at least $`N^b`$. Reciprocal PNT and then shrinking the neighborhoods give the first integral. Repetitions cost $`O_b(N^{1-b})`$ up to fixed multiplicity. Six is the actual number of permutations; there is **no surface-measure factor**.

To evaluate the uncut integral as $`b\downarrow0`$, fix $`x\in(0,.5)`$ and integrate in $`y\in(.5-x,.5)`$. This gives $`2[-\log(1-2x)]/(1-x)`$ before the $`1/x`$ factor. On substituting $`u=2x`$ the density is

~~~math
  \frac13\int_0^1-\log(1-u)
         \left(\frac1u+\frac1{2-u}\right)du
       =\frac{\zeta(2)+\zeta(2)/2}{3}=\frac{\pi^2}{12}.
~~~
The second term follows by $`t=1-u`$ and the alternating square sum. At most one coordinate is $`\le b<1/4`$ on the limiting domain, so the removed piece is exactly the last integral of (1). In particular $`0\le c_3(0)-c_3(b)\le3b`$ for $`b\le.01`$, and for $`0<t<.01`$ the band $`t/2<v\le t`$ has density

~~~math
                       c_3(t/2)-c_3(t)\ \ge\ t .                  \tag{2}
~~~
These are uniform bounds on the **limiting integrals**; no uniform-in-$`b`$ prime asymptotic for $`b`$ varying with N has been used.

## 2. A real lower witness with no small-prime loss in the bad-label sieve

Put $`L=\log(1/\eta)`$ and

~~~math
        t=\frac{\log L}{2\cdot10^4L},\quad T_0=10^{20}/t,\quad
        \sigma=T_0\delta,\qquad Z=N^\sigma,\qquad I=1_{t/2<v\le t}.
~~~
Thus eventually $`\sigma<\min(10^{-9},t/8)`$ and $`t<10^{-9}`$. This **changes the witness cofactor condition** from MN; we verify the count at these parameters instead of importing its fixed-$`T`$ bound. On the left use the two MN labels

~~~math
 \begin{gathered}
 h=Rps_1s_2r,\qquad
 R=q_1q_2q_3q_4\ \text{or}\ q_1q_2q_3q_4q_5,\\
 \log_N(p,s_1,s_2,r)/\delta\in(4,5,6,9)+(-.01,.01]^4,\\
 \log_N(q_2,q_3,q_4)\in(.029,.031]\times(.074,.076]\times(.001,.002],
 \qquad 11.49<\log_N(B/R)/\delta\le11.51,\\
 .00006<\log_N q_5\le.00095\qquad\text{when present}.
 \end{gathered}
~~~
All slots are primes. Use $`\mathcal G_+`$ for the four-prime R, $`\mathcal G_-`$ for the five-prime R. Take $`m=hf\in[N/4,N/2)`$ squarefree with $`P^-f>Z`$, excluding the extra crossings

~~~math
          B/p<xyu\le B,\qquad
       1<x<R,\quad x\mid R,\quad y\mid ps_1s_2r,\quad u\mid f .     \tag{3}
~~~
By MN §2 the only divisor in $`(D,B]`$ is $`Rs_1s_2`$, and $`M_{\eta,B}=V_\eta=0`$. To recall the check, a proper nonempty part x is ruled out by (3), while the full R requires $`u=1`$ and the empty part forces $`u=f`$ in the least-prime crossing. Pairing by p leaves $`Rr,Rs_1s_2,fs_1s_2,fr`$ with canceling signs. The unique strip divisor and the four slots below Z recover all labels. These statements use only the strict exponent margins of MN, unchanged as $`T_0`$ increases. Thus each actual left integer occurs once, and

~~~math
 \mathcal A=1,\ \mathcal B=0\quad\text{on }\mathcal G_-;\qquad
 \mathcal A=0,\ \mathcal B=1\quad\text{on }\mathcal G_+ .
~~~
Both have $`\eta<v(m)\le\sqrt\eta`$ eventually. Write $`\Sigma_\pm=\sum 1/h`$ on the unfiltered labels (not including f); these are the original MN sums. In particular $`\liminf_N\Sigma_\pm/\delta>6\cdot10^{-15}`$ by MN (6) and its positive-template computation. One can also obtain the positive lower bound by multiplying

~~~math
 \frac{.02}{.397}\frac{.002}{.031}\frac{.002}{.076}\frac12
                 \prod_{a\in\{4,5,6,9\}}\frac{.02}{a+.01}
~~~
by $`\delta`$ using reciprocal PNT; inserting $`q_5`$ gains at least $`\log(.00095/.00006)`$ in the limit as it lowers the $`q_1`$ window.

Before (3) count left labels with the real opposite test $`I R_3(n)`$, $`n=N-m`$. If $`\mathcal N_\pm`$ denote these counts, the claim is

~~~math
 \liminf_N\frac{\sigma\mathcal N_\pm}{H\Sigma_\pm}
       \ \ge\ .98\,\frac{e^{-\gamma_E}}2\,\big(c_3(t/2)-c_3(t)\big).
                                                                     \tag{4}
~~~
Here are the distribution details at the moving external parameters. For fixed $`\eta`$, all three prime slots are $`>N^{t/2}`$ and $`\le B`$. Apply JR §3.2 (7) with the fixed lower prime exponent $`t/2`$ in place of the old slot floor. The three slots have only product and prime-window restrictions; the five-step Heath–Brown expansion at $`N^{.101}`$ covers $`B`$. The spurious prime-power cost is $`O_\eta(N^{1-t/4}\ell)`$ before divisor weights, and the boundary proof uses slots at least $`N^{t/2}/2`$, as in JR. All true moduli are $`hc`$ with auxiliary $`c\le N^{10^{-5}}`$, supported at primes $`\le Z`$ and coprime to $`hN`$ after discarding shared-prime exceptions. They satisfy $`B<hc<N^{.50002}`$ and have the **same** $`q_2,q_3`$ slots inside the JR angular region. The checks of Maynard III Propositions 5.2–5.4 in JR use only those modulus exponents and a subdivision into a balanced split or three smooth slots; the smaller positive prime floor does not change them. The four low labels can be assigned in $`O(\ell^4)`$ ways per modulus; all primes above Z determine R, after which c is known. This and the grouped weights are absorbed by arbitrary log saving at fixed $`\eta`$.

Sieve f to Z as in MN §4, omitting primes of h and N. The latter omissions or square repetitions affect at most $`O_\eta(N\ell/N^{3.99\delta})`$ real integers before divisor powers. Removing the principal coprimality on n costs $`o_\eta(H)`$ after summation by the $`N^{t/2}`$ floor. The grouped upper and lower orders $`200+2i`$ use moduli $`\le N^{406\sigma}<N^{10^{-5}}`$, with relative errors below $`.02`$ (DP §4). The survival including $`1/\varphi(h)`$ is $`(1+o_\eta(1))\mathfrak S(N)e^{-\gamma_E}/(\sigma\ell h)`$. Multiplying by the one-variable counts in (2), with scale $`N/(4\ell)`$, gives precisely the factor $`1/2`$ in (4).

To remove (3), write $`f=u v'`$ and take the smaller coordinate $`d=\min(u,v')`$ as fixed. The d intervals are respectively

~~~math
       (B/(pxy),B/(xy)],\qquad [Nxy/(4hB),Np xy/(2hB)).
~~~
Both variables exceed $`N^{.00005}`$ by MN (8), since $`x`$ and $`R/x`$ exceed $`N^{.00006}`$. Further $`d\le N^{.25}`$ and the remaining coordinate e has $`N/(4hd)\le e<N/(2hd)`$ with lower endpoint $`\ge N^{.24}`$. Each orientation costs at most $`300/T_0`$ in reciprocal d mass: at most $`7\delta\ell`$ dyads of cost $`32/\log Z`$ as in DP §5. Remove real shared primes with N before this upper bound.

Crucially, first extract the **right** prime $`z`$ with $`t/2<\log_N z\le t`$. It is unique: otherwise two such primes and any third $`\le B`$ would have product $`<N/2`$. The sum of $`1/z`$ over this interval is $`\log2+o_\eta(1)<1`$. Now $`z\nmid Nhd`$ and e is in the single class $`N/(hd)\bmod z`$. In that class impose

~~~math
                   P^-e>Z,\qquad P^-\big((N-hde)/z\big)>N^{.0005}.
~~~
The second condition is necessary because each remaining prime has exponent at least $`.5-t-o(1)`$. This extraction avoids a factor $`1/t`$ in the upper bound. Write $`e=e_0+zj`$. At primes away from $`hdz`$ there are the same two roots coalescing at primes of N as in DP §5, with one root beyond Z. Omit primes of $`hdz`$ at relative cost $`1+o_\eta(1)`$; all exceed $`N^{3.99\delta}`$. In j the grouped upper orders $`200+2i`$ have level exponent $`.203`$, strictly below $`.24-t`$. Thus the count for each fixed $`h,d,z`$ is at most

~~~math
         100\,\mathfrak S(N)N/(hdz\,\sigma\cdot.0005\,\ell^2);
~~~
the rounding term $`O(N^{.203+o(1)})`$ is uniformly negligible against $`N/(hdz\ell^2)`$. There are at most $`32\cdot16`$ choices of $`x,y`$. Including the two orientations and the factor 2 from H, the normalized loss in (4) is at most

~~~math
           \frac{2\cdot2\cdot32\cdot16\cdot300\cdot100}{.0005\,T_0}
                   <2\cdot10^{-9}t .
~~~
As $`e^{-\gamma_E}>1/2`$, this proves

~~~math
         \liminf_N\frac{\sigma [1_{\mathcal G_\pm},I R_3]}
                               {H\Sigma_\pm}>.24t .                 \tag{5}
~~~

## 3. The actual sign and what is not gained

Take $`\mathcal W`$ equal to **either full column** $`\mathcal A1_{\eta<v\le\sqrt\eta}`$ or $`\mathcal B1_{\eta<v\le\sqrt\eta}`$. The respective template is a pointwise minorant. Thus (5) implies

~~~math
        \liminf_N [\mathcal W,I R_3]/H>10^{-35}t^2 .
~~~
The proof actually gives the constant $`.24\cdot6\cdot10^{-35}=1.44\cdot10^{-35}`$ before a harmless reduction. For every DB dyad $`V`$, the common band $`(t/2,t]`$ lies in $`(\beta_0(V),\beta_1(V)]`$: $`\beta_0(V)\le\eta^{.0095}=o(t)`$ and $`\beta_1(V)\ge2t`$. Sum DB (3) over the true disjoint slices. For either full left column we obtain, for sufficiently small fixed $`\eta`$,

~~~math
 \boxed{\displaystyle
    \liminf_N H^{-1}[\mathcal W,I\,1_{\{\Omega\ge5,\ \Omega\ {\rm odd}\}}V_\eta]
             >2\cdot10^{-35}t^2 .}                                  \tag{6}
~~~
The same strict lower bound holds with the *entire* dynamic interval $`(\beta_0(V),\beta_1(V)]`$ in each dyad: use monotonicity only on the triple count and reapply DB (3), **not** monotonicity of the signed sum. Either version survives the original unordered deletion, since the total $`O_{\rm ls}((\eta^{.002007}+\eta^{.0015})H)`$ is $`o(t^2H)`$ in the iterated limit.

Thus the higher odd contribution in the true B comparison cannot be treated as negligible to every positive power of $`\eta`$, even after deleting the unordered bad pairs. However its size on this band matches the negative triple term up to exactly the error just cited. This is **not** an added positive margin in the prime count. It says nothing favorable about the prime payment on the higher-minimum tail DB (4), and makes no assertion for a changed divisor cutoff on the right.

