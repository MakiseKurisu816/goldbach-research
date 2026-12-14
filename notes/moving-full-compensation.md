# Full right-column cancellation on the original moving labels and the physical B window

Use [MC](moving-parity-crossing.md) and [MT](moving-tag-comparison.md). In particular $`L=\log N,\ l=\log L,\ N`$ is even, $`B=\sqrt N/L^A`$ with fixed $`A\ge10^6`$, $`J_-=[N/L^8,N/2)`$, $`n=N-m,\ m\in J_-`$, $`u_b=\log_N b`$, and

~~~math
 \sigma=L^{-.8},\quad \eta=L^{-.8/.9995},\quad
 W=N^\eta,\quad Y=N^\sigma,\quad U=\log(1/\sigma),\quad
 a=U^{-3},\quad \zeta=U^{-2},\quad Z=N^\zeta.
~~~
The symbol W here denotes a cutoff, not a preceding column. Write $`[F,G]=\sum_{m\in J_-}F(m)G(N-m)`$, $`H=\mathfrak S(N)N/(2L^2)`$ with the full singular product in MC §1, and use exactly MT's good labels $`\mathcal A`$, mass $`\Sigma=\sum_h1/h`$ and $`\mathcal M=e^{-\gamma_E}H\Sigma/\zeta`$. On the right set

~~~math
 M(n)=\mu^2(n)1_{P^-n>W}\sum_{\substack{d\mid n\\d\le B}}\mu(d),\qquad
 V=M-P-S_B ,
~~~
where P denotes primes and $`S_B`$ the product of two distinct primes above B. We prove, for this **particular** left selection,

~~~math
 \boxed{\quad [\mathcal A,P]+[\mathcal A,V]
          = O(\mathcal M L^{-.25})=o(H).\quad}                            \tag{1}
~~~
This uses the original moving $`\eta=L^{-.8/.9995}`$ and the unchanged physical MC (4)–(5) window, **not** an iterated fixed-$`\eta`$ limit. Both original squarefree tests are retained in (1). It concerns the original V on the right, without a right-edge deletion or any extra joint mask depending on v. This is not a sign theorem for the whole fixed-target remainder.

## 1. A separated calculation before imposing label goodness

For clarity, $`h=bQ,\ b=p_0b_1,\ Q=q_1q_2q_3q_4`$ are precisely the labels of MC (4)–(5); they include the odd isolated subset I and the physical width $`\Delta_0=2Al/L`$, with no further restrictions on the right integer. In particular $`B<h<BN^a`$, each h has a unique representation, all h primes exceed Y and
$`k=\omega(b_1)=2\lfloor .74U/2\rfloor`$.
Let $`\mathcal A_{\rm all}(m)`$ count them with multiplicity subject to $`m=hv,\ P^-v>Z,\ \mu^2(m)=1,\ (m,N)=1`$. The bad count $`\mathcal B(m)`$ includes each of these labels **once** if it has at least one witness

~~~math
    1<q<Q,\quad q\mid Q,\quad j\mid v,\quad
    D_b(u_{B/(qj)})\ne0,\qquad D_b(t)=\sum_{\substack{d\mid b\\u_d\le t}}\mu(d).
~~~
By MT §1 the exact good count $`\mathcal A_{\rm all}-\mathcal B`$ equals the indicator $`\mathcal A`$.

Here and below a rapid error is $`O_J(N L^{-J})`$ for every fixed J. A set of $`O(NL^C/W)`$ exceptional m costs a rapid error even with any fixed power of $`\tau(m)\tau(N-m)L`$ by Cauchy and the ordinary fixed divisor moments. In particular, after the true roughness tests one can drop square and common-prime exceptions **above W**, by the union bounds for $`p^2\mid m n`$ (splitting off $`p\mid(m,n)`$) and $`p\mid(N,m)`$. Every h or d multiplicity here costs at most a fixed divisor power.

Put $`V_0(x)=\prod_{p\le x}(1-1/p)`$. For $`W_1=W`$ or Z, and $`|\lambda_d|\le1`$ supported on $`d\le\sqrt N,\ P^-d>W_1`$, the separated calculation is

~~~math
 \left[\mathcal A_{\rm all},1_{P^-n>W_1}\sum_{d\mid n}\lambda_d\right]
 = |J_-|\,\mathfrak S(N)V_0(Z)V_0(W_1)\Sigma
                 \sum_d\frac{\lambda_d}{d}+\text{rapid error}.           \tag{2}
~~~
We only need real weights. Use $`(hd,N)=1,\ (h,d)=1`$, forced apart from the above rapid exceptions. On $`h\mid m,\ d\mid n`$ forbid $`m/h\equiv0\bmod p`$ through Z and $`n/d\equiv0\bmod p`$ through $`W_1`$. Omit primes dividing hd: all exceed W, and any error on actual rows would require a repeated or shared prime there. The joint bad set at p outside hd consists of $`r_p=2-1_{p\mid N}`$ residues through $`W_1`$, and one through Z above $`W_1`$. For the equal residue at primes of N use the left constraint only. This includes p=2 and enforces $`(m,N)=1`$ through Z; larger omitted primes of N cost a rapid error. Restoring the omitted local factors of hd changes the model relatively by $`O(L/W)`$; the survival product is $`\mathfrak S(N)V_0(Z)V_0(W_1)(1+O(L/W))`$ by expanding prime by prime. The conditions on h,d can be restored in the reciprocal sums, at cost $`O(L^3/W)`$ by harmonic bounds and $`\sum_{p>W}p^{-2}`$.

To justify the model, split the signs first and use ordinary adjacent Bonferroni orders $`2\lfloor 10^{-7}U^2\rfloor`$ and one more, on the **joint** forbidden events. Their model error is rapidly small in L since $`\sum r_p/p=O(l)`$ and order $`\gg l^2`$; all outer absolute harmonic costs are $`O(L^2)`$. Each choice gives $`hc_1\mid m,\ dc_2\mid n`$, with $`c_1c_2\le N^{10^{-6}}`$, apart from the coprimalities with hd just specified. At fixed $`c_1,c_2`$ the two coefficients separate and the two modulus coordinates are injective. The remaining test is that they are coprime.

For reference the rounding proof of [SS §3](../PROGRESS.md#an-absolute-bound-for-a-class-of-small-by-rough-pairs) applies directly at these scales. On dyadic upper lengths R,S of the two coordinates D,E we have $`R+S\ll N^{.50001}`$, $`RS\ll N^{1.00001}`$ eventually. For $`RS\le N^{.999}`$ use trivial rounding. Otherwise the endpoint fractional part has phase $`x/(DE)-N\bar D/E`$ at an integer x. Use the same Fejér bound with cutoff $`N^{.004}`$ (including endpoint atoms), costing $`O(RS N^{-.002})`$ plus the harmonically weighted nonzero frequencies. At frequency f apply [Bettin–Chandee, Theorem 1](https://arxiv.org/pdf/1502.00769#page=2) with third variable 1, parameter $`-fN`$, and two-variable partial summation for the first phase. This gives

~~~math
 \ll (1+fN/(RS))^{5/2}
     ((RS)^{.8501}(R+S)^{1/4}+(RS)^{.8751}(R+S)^{1/8})
 < N^{.989}
~~~
for sufficiently large N. At most $`N^{.000001+o(1)}`$ auxiliary pairs occur. Thus the total rounding is rapid. This proves (2).

Now $`J_W(T)=\sum_{d\le T,P^-d>W}\mu(d)/d`$ is $`O_J(L^{-J})`$ for every fixed J uniformly for $`N^{.49}\le T\le\sqrt N`$. Indeed convolve $`\mu`$ with the indicator of W-smooth integers. For smooth multipliers $`s\le N^{.2}`$ apply the classical PNT error for $`\sum_{t\le T/s}\mu(t)/t`$ and $`\sum1/s\ll\log W`$; for larger s Rankin with exponent $`1/\log W`$ costs $`O(L^2 e^{-.2/\eta})`$ including the inner sum, by $`\sum_{p\le W}(p^{1/\log W}-1)/p=O(1)`$. Therefore

~~~math
  [\mathcal A_{\rm all},M]=\text{rapid error},\qquad
  0\le [\mathcal A,S_B]\ll\mathcal M\, l/(\zeta L).                    \tag{3}
~~~
The second bound follows from (2) for $`W_1=Z`$, counting the smaller prime divisor of $`S_B`$ in $`(B,\sqrt N]`$ and allowing all Z-rough complementary integers. Its reciprocal cost is $`O_A(l/L)`$ by the prime upper bound on dyads.

## 2. Bad labels with no lifting divisor: a true three-variable upper bound

Use the moving exponents

~~~math
 \delta=L^{-.77},\qquad t=L^{-.73},\qquad D'=B/N^\delta .
~~~
Among $`D'<d\le B`$ with $`\mu^2(d)=1,\ P^-d>W`$, call d unlifted if it has **no** divisor in $`[N^t,N^{.001}]`$; let $`\mathcal E`$ be this set. Then

~~~math
 d=fR,\qquad f<N^t,\quad P^-f>W,\quad P^-R>N^{.001}.
~~~
In fact the full product of primes of d with exponents below t is $`<N^t`$, by crossing greedily and using $`2t<.001`$. The reciprocal estimates

~~~math
    \sum_f1/f\ll t/\eta,\qquad
    \sum_{d\in\mathcal E}1/d\ll \delta t/\eta                           \tag{4}
~~~
follow by Mertens for f and the $`O(1/L)`$ dyadic reciprocal estimate for $`N^{.001}`$-rough R near exponent .5 over $`O(\delta L)`$ dyads. That estimate follows, for instance, from MC (13) with fixed lower roughness.

For each bad label choose a witness, replacing $`(q,j)`$ by $`(Q/q,v/j)`$ if necessary so the retained q contains $`q_1`$. This is only for an upper bound; no claim is made that a new witness satisfies the same exact cutoff. Indeed with $`x=u_{B/(qj)}`$ and $`\Delta=u_{m/B^2}`$ the complementary argument is $`u_b-x-\Delta`$, and $`0<\Delta\le\Delta_0=o(\sigma)`$. Since the support of $`D_b`$ lies in the union of $`[s_I,s_I+u_{p_0}]`$ over **all** subsets I of $`b_1`$, reflection through $`u_b`$ preserves this union. Enlarging by $`\Delta_0`$ gives at most $`2^k`$ intervals of width $`O(\sigma)`$ for $`u_j`$ at every h and retained q. We still have q proper, so

~~~math
   .0009<u_j<.110,\quad H_0=hj,\quad
   B<H_0<N^{.611},\quad (H_0,N)=1,\qquad
   \sum_{j}1/j\ll 2^k\sigma/\zeta .                                    \tag{5}
~~~
Here the lower bound uses $`Q/q>N^{.001}`$, $`u_b<a=o(1)`$, with any enlargement $`O(\Delta_0)`$; the upper uses $`u_{q_1}>.390`$ with fixed slack, since $`u_{q_1}\ge .391-a-o(1)`$. The last assertion uses only squarefree Z-rough j and the dyadic estimate in MC (13). There are at most 14 choices for q. The remaining factor $`v'=m/H_0`$ is Z-rough. In particular

~~~math
       |\mathcal B|:=\sum_m\mathcal B(m)
           \ll \frac{N\Sigma}{\zeta L}\frac{2^k\sigma}{\zeta},             \tag{6}
~~~
by the same dyadic estimate for $`v'`$ (its exponent exceeds .38 on the tested interval).

We claim

~~~math
 \left[\mathcal B,\ 1_{P^-n>W}\sum_{\substack{d\mid n\\d\in\mathcal E}}1\right]
       \ll \mathcal M L^{o(1)}
                  \frac{2^k\sigma}{\zeta}\frac{\delta t}{\eta^2}
       \ll \mathcal M L^{-.25}.                                         \tag{7}
~~~
The net exponent before $`o(1)`$ is
$`-.8(1-.74\log2)-.77-.73+1.6/.9995<-.2888`$.
In contrast, omitting the bad-label factor would not prove a saving.

Fix h,j,f as in (4)–(5). Split $`D'/f<R\le B/f`$ into $`O(\delta L)`$ dyads $`R\in(R_0,2R_0]`$; put $`n=f R e`$, $`1\le e\le N/(fR_0)`$. On all actual hits $`(f,H_0)=1`$ because $`(m,N)=1`$. Require the genuine congruence

~~~math
       f R e\equiv N\pmod {H_0}.
~~~
We can enlarge the box as specified, ignoring endpoints on $`N-fRe`$, but retain the following three tests for primes not dividing $`NfH_0`$:

~~~math
        p\nmid R\ (p\le N^{10^{-9}}),\quad
        p\nmid e\ (p\le W),\quad
        p\nmid (N-fRe)/H_0\ (p\le Z).
~~~
The three cutoffs are smaller than the ones required or equal to them. For any chosen distinct test primes, expand their local unions by inclusion-exclusion. A prime hitting the third test cannot hit either of the others; hitting both the first and second is allowed. A term is $`R=bR', e=c e'`$ and

~~~math
       R'e'\equiv N(fbc)^{-1}\pmod{H_0 s},
~~~
where $`s`$ is the product for the third test, $`(s,bc)=1`$; b,c need not be coprime to each other. The residue is a unit. At modulus $`K=H_0s`$, for interval lengths $`I,J`$ of the two rescaled variables, the count is

~~~math
        \frac{\varphi(K)}{K^2}IJ+
             O\!\left(K^{1/2+o(1)}(1+(I+J)/K)\right).
~~~
For completeness, expand the two interval indicators modulo K. The two zero frequencies give the main term. A nonzero frequency h in the symmetric range has normalized coefficient $`O(1/|h|)`$. The Weil–Estermann bound for the complete inverse sum costs $`K^{1/2}\tau(K)(h,h',K)^{1/2}`$; summing over one nonzero frequency uses $`\sum_{1\le h\le K}(h,K)^{1/2}/h\ll\tau(K)\log(2K)`$. A zero frequency contributes at most $`O(1+I/K)`$ or $`O(1+J/K)`$. Replacing integer lengths by geometric lengths adds an admissible rounding error.

Relative to the unsieved area times $`\varphi(H_0)/H_0^2`$, each term has density $`(bc)^{-1}\varphi(s)/s^2`$. Thus the union has local density $`g_p`$ obtained from $`1/p,1/p,(p-1)/p^2`$ for the active tests, subtracting $`1/p^2`$ whenever the first two are both active. The upper square of Selberg up to divisor length $`N^{.0001}`$ gives the survival upper bound

~~~math
        \ll\prod_p(1-g_p)\ll \frac{L^{o(1)}}{\eta\zeta L^3}.
~~~
Indeed the reciprocal Euler sum with local weights $`g_p/(1-g_p)`$ retains at least half its mass since the mean log divisor is $`\sum g_p\log p\le(3\cdot10^{-9}+o(1))L`$. The product estimate follows from Mertens: away from omitted primes it agrees up to bounded factors with the three separate survival products, and the omitted primes cost $`O((N/\varphi(N))^3)\cdot(1+O(L/W))=L^{o(1)}`$. The square weights are bounded by the full reciprocal product, a fixed log power.

After expansion there are $`\le N^{.0002+o(1)}`$ auxiliary terms per box including local multiplicities, $`K\le N^{.6112}`$, and $`I+J\ll N^{.5+o(1)}`$ with $`K>B`$. The counts of h,j together are at most $`N^{.611+o(1)}`$ by divisor multiplicity; f and all dyad choices together cost $`N^{o(1)}`$. The total rounding is therefore $`O(N^{.92})`$. The area per box before re-scaling is $`O(N/f)`$; summing the main upper bound with (4)–(5) gives

~~~math
       \ll N\,\Sigma\, \frac{2^k\sigma}{\zeta}
                   \frac{t}{\eta}\,\delta L
                   \frac{L^{o(1)}}{\eta\zeta L^3}.
~~~
This proves (7) since $`\mathfrak S(N)\gg1`$.

## 3. The ordinary q-only comparison

We state the estimate used **after**, not instead of, a two-lift comparison. Write $`X_1,X_2\in[\sqrt N L^{-C},\sqrt N L^C]`$, C fixed. Let $`|\alpha_i|,|\beta_j|\le1`$ on dyads of these sizes. Suppose $`\alpha_i`$ indicates a product consisting of a prime $`q_1`$ in a prescribed interval in $`(N^{.38},N^{.41})`$ and any allowed complementary product, with unique factorization into these two slots; the restrictions on the complementary product are independent of $`q_1`$. A coprimality condition to N may be imposed on both. Define

~~~math
  \mathcal D(q)=\sum_{i,j}\alpha_i\beta_j
       \left(1_{ij\equiv N\ (q)}-\frac{1_{(ij,q)=1}}{\varphi(q)}\right).
~~~
There is at most one exceptional modulus $`t_*\le\exp(l^6)`$, larger than every fixed power of L for sufficiently large N, such that

~~~math
 \sum_{\substack{q\le\sqrt N\exp(-\frac12 L^{.23})\\
                 (q,N)=1,\ t_*\nmid q}}
           |\mathcal D(q)| \ll_C N\exp(-l^4).                            \tag{8}
~~~
Here and below the exclusion is vacuous when the exceptional modulus does not exist. It is common to **all** the boxes.

For the small conductors, the classical Landau–Page and prime number theorem estimates, e.g. [Maynard, proof of Theorem 3.2, (6.15)](https://arxiv.org/pdf/1405.2593#page=10), give for $`2\le t\le\exp(l^6)`$ and primitive nonprincipal characters of conductor t other than this possible modulus

~~~math
 \sum_{p\le x}\chi(p)\ll x\exp(-c\sqrt L)
                 \qquad (N^{.38}\le x\le N^{.41}).
~~~
To spell out uniformity, use the Landau–Page range at $`N^{.36}`$, and only conductors through $`\exp(l^6)`$, smaller than that range. Any real zero qualifying for the exception of (6.15) at $`x\ge N^{.36}`$ lies in the common exceptional region. The factor $`\varphi(t)`$ to pass to an individual character is absorbed; partial summation from $`N^{.36}`$ and removal of proper prime powers give the display. If this real exceptional zero exists for such a conductor, Siegel's bound $`1-\beta\gg_\varepsilon t^{-\varepsilon}`$ implies $`t_*>L^J`$ eventually for each fixed J; thus this proof is ineffective. Restricting $`q_1`$ by an extra coprimality test $`(q_1,hN)=1`$ for $`h\le N`$ removes $`O(L)`$ primes. Summation over complementary products using their harmonic sum gives

~~~math
 \left|\sum_{(i,h)=1}\alpha_i\chi(i)\right|
          \ll X_1 L\exp(-c'\sqrt L)
~~~
uniformly, since even a dyadic end cut on i leaves an interval in the prime. The complementary products have multiplicity one, as in our application. By orthogonality write $`q=ht`$ for a character induced from the primitive conductor t. The principal term is exactly removed. The small-conductor contribution to (8) is negligible by the last display, $`\varphi(ht)\ge\varphi(h)\varphi(t)`$, $`\sum_{h\le N}1/\varphi(h)\ll L`$, and $`\exp(l^6)=\exp(o(\sqrt L))`$.

For $`t\sim T`$ above $`\exp(l^6)`$, fix h. Absorb $`(ij,h)=1`$ into the two sequences. Cauchy and the multiplicative large sieve for primitive characters bound the contribution at this h,T by

~~~math
 \ll\frac1{\varphi(h)T}
       \sqrt{(T^2+X_1)X_1(T^2+X_2)X_2}
 \ll_C\frac{L^{O_C(1)}}{\varphi(h)}
             (N/T+N^{3/4}+T\sqrt N).
~~~
This proves (8) by summation. This step uses no unproved zero hypothesis; the simultaneous exceptional-modulus exclusion will be paid on actual pairs in §5.

## 4. Separating the true bad labels for distribution

We give the precise boxing assertion needed for (8) and [the shrinking-lift lemma](shrinking-lift.md). For any fixed J there is an approximation to $`\mathcal B(m)`$ by a sum of $`\exp(O_{J,A}(l^2))`$ nonnegative product boxes

~~~math
             \sum_{\rm boxes}\sum_{ij=m}\alpha_i\beta_j,\qquad
             i=Qp_0 b_I,\qquad j=b_{I^c}v,                                \tag{9}
~~~
where $`b_I`$ denotes the selected subproduct of $`b_1`$. The dyads and $`\alpha`$ have exactly the form in §3, $`C=2A+100`$ suffices, and all primes of i and j exceed Y. One can arrange $`N/(2L^8)\le ij\le .51N`$ and $`(ij,N)=1`$ throughout. Extend $`\mathcal B`$ by zero off $`J_-`$. The aggregate absolute error in (9), even summed against $`\tau(N-m)^C`$ for any prescribed fixed C, can be made $`O_{C,J}(NL^{-J})`$, with the box-count constant allowed to depend on C. There is **no separate boundary cost per box**.

To see this, subdivide the $`k+5`$ prime coordinates of h into half-open multiplicative intervals of ratio $`1+L^{-T}`$, cutting also at the stated individual prime endpoints. Keep distinct cells in the sorted $`b_1`$ list; charge coincidences below. Fix I and freeze the h-only inequalities (4)–(5) of MC at representative real log coordinates. Also impose the interval for v from $`hv\in J_-`$ using the frozen h. Retain $`P^-v>Z,\mu^2(v)=1`$, and put the entire **existence of a bad witness** on this v slot: use the actual $`j'\mid v`$, evaluate $`D_b(u_{B/(qj')})`$ with b and $`q\mid Q`$ frozen, and take the Boolean union exactly as in §1. The witness is not counted with multiplicity. The test $`q\mid Q`$ here is over a fixed list of nonempty proper slot subsets. The restriction $`(ij,N)=1`$ separates exactly. A shared prime of v and Q is a square exception. The remaining h tests are independent across slots once frozen. The formula for i gives $`u_i=u_B+e+O(kL^{-T}/L)`$ with $`\Delta_0/3\le e\le2\Delta_0/3`$; the asserted bounds on both factors and on ij follow. Split i,j into dyads. Each factorization in a single box is unique since the h slots of i are in disjoint prime intervals and all assigned slots of j are below Z, whereas v is Z-rough. The alpha slot $`q_1`$ is now a free prime in its cell. There are at most $`(O(L^{T+1}))^{k+5}2^k L^{O(1)}`$ boxes.

Here are details bounding the aggregate error. Both the original and the frozen count at m are at most $`2^k\tau(m)`$ up to an absolute constant: h is a divisor of m and recovers the ordered factors, and only I can still vary. Square discrepancies thus have rapid cost. For all other walls use log width $`O(kL^{-T})`$ in natural logarithms. Even with the isolation and $`q_1`$ walls omitted, the harmonic cost of the label lists and all choices of subsets is a fixed log power: the k slots have reciprocal sum bounded by $`(O(l))^k/k!`$ before subset choices, by Mertens. One may equivalently label these k coordinates without sorting, count all subsets on those coordinates and divide by $`k!`$, because all aggregate error tests on the distinct primes are symmetric under relabelling. This also allows the choice of one or two distinguished slots with polynomial cost in k.

A close pair in a cell, a changing subset difference with $`I\ne J'`$, or a changing $`q_1`$ wall fixes one of these prime variables (or $`q_1`$) in a relative strip of width $`O(kL^{-T})`$; the integer harmonic cost there is $`O(kL^{-T}+1/Y)`$. Counting v by $`N/h`$ gives $`O(NL^{-T+O(1)})`$ total. For a changing endpoint of $`hv`$ the same conclusion follows from the length of the v interval with an extra $`O(1)`$ per h, negligible since $`h\le N^{.51}`$ and $`2^k`$ is a fixed log power. A change of the bad Boolean requires

~~~math
                 |\log(q j' b'/B)|\ll kL^{-T}
        \quad(1<q<Q,\ q\mid Q,\ b'\mid b,\ j'\mid v).
~~~
Every such $`j'`$ exceeds $`N^{.0009}`$ from the omitted Q factor and $`u_b<a`$; use the actual h quantities within the same narrow wall errors. For each h and slot choice, its integer reciprocal cost is $`O(kL^{-T}+N^{-.0009})`$ and the number of cofactor choices is bounded by $`N/(hj')`$ up to an absolute constant. This proves the same aggregate bound. Fixed divisor moments and Cauchy now prove (9) with any stated extra weight by taking T sufficiently large. The degree in the elementary boundary estimate before Cauchy does not depend on T. No Siegel–Walfisz estimate is needed for the Boolean weight on v.

## 5. The exact modulus interface

Let $`\mathcal D`$ consist of squarefree W-rough $`d\le B`$ outside $`\mathcal E`$. Thus either $`d\le D'`$ or a lifting divisor exists. We prove

~~~math
 \left[\mathcal B,1_{P^-n>W}\sum_{\substack{d\mid n\\d\in\mathcal D}}\mu(d)\right]
     = |\mathcal B|\,\mathfrak S(N)V_0(W)
                          \sum_{d\in\mathcal D}\frac{\mu(d)}d
                        +\text{rapid error}.                             \tag{10}
~~~
This is a **principal term on the bad labels**, not an assertion that the absolute cost of this part is small.

First restrict to $`(d,N)=1`$, automatic since $`(m,N)=1`$. Split the two signs of d. Sieve $`n/d`$ through W, omitting primes of N, which cannot divide it. The adjacent Bonferroni orders $`2\lfloor l^2\rfloor`$ and one more give squarefree auxiliary c with $`P^+c\le W,\ (c,N)=1`$ and $`c\le\exp(L^{.22})`$ for large N. Each progression is exactly

~~~math
             m\equiv N\pmod{dc},\qquad (d,c)=1,\qquad (dc,N)=1.          \tag{11}
~~~
Thus the modulus **uniquely** recovers d,c by the cutoff W. No condition relates either of them to h other than the original equation; if there is a shared prime with m, (11) is impossible. When $`t_*\mid dc`$ for the possible exception in §3, discard these terms after the finite expansion but **before** boxing. Their true aggregate cost is at most

~~~math
       \sum_{\substack{m\in J_-\\t_*\mid N-m}}\tau(m)\tau(N-m)
              \ll N L^{O(1)}/\sqrt{t_*},
~~~
rapid by Cauchy. Their target principal cost is rapid as well, using
$`\sum_{t_*|u,\ u\le N}1/\varphi(u)\ll L/\varphi(t_*)`$. These estimates count all moduli together, not once per box.

Use (9) in the remaining true sums; uniqueness of d,c costs at most $`\tau(N-m)`$ for this replacement. For $`d\le D'`$, put $`q=dc`$. Then $`q\le\sqrt N\exp(-\frac12 L^{.23})`$ and (8) directly applies. For $`d>D'`$ in $`\mathcal D`$, choose **one** divisor $`r\mid d,\ N^t\le r\le N^{.001}`$, for example the least, and put $`q=dc/r`$. We have

~~~math
    (q,r)=1,\quad P^-r>W>\exp(L^{.19}),\quad
    q\le\sqrt N\exp(-\tfrac12 L^{.27}),\quad
    \sqrt N\exp(-2L^{.23})<qr<\sqrt N\exp(2L^{.23})
~~~
with room for the dyadic subdivisions. This coprimality uses squarefreeness of d and that **every** c prime is at most W. In particular this lift consumes none of the label coordinates. Apply [shrinking-lift (1)](shrinking-lift.md), in its version dropping the r-unit test, with $`a_{qr}=N\bmod qr,\ b_q=N\bmod q`$. This replaces the left side in the following chain by the middle expression, not by the last one:

~~~math
 \sum_{ij\equiv N\ (qr)}\alpha_i\beta_j
 \quad\rightsquigarrow\quad
 \frac1{\varphi(r)}\sum_{ij\equiv N\ (q)}\alpha_i\beta_j
 \quad\rightsquigarrow\quad
 \frac1{\varphi(qr)}\sum_{(ij,q)=1}\alpha_i\beta_j.                      \tag{12}
~~~
The second arrow is (8), because $`t_*\nmid q`$ and at each q the remaining absolute coefficient is bounded by $`\sum_{r\le N}1/\varphi(r)\ll L`$. Both arrows hold only with **summed** errors. For either range the dyadic count is polynomial in L, and (8) and the lift's $`N\exp(-L^{.18})`$ error absorb $`\exp(O_{A,J}(l^2))`$ boxes.

Every m in (9) has all prime factors above Y. Replacing the last numerator in (12) by the unrestricted one, or making the corresponding replacement for the deep range, costs rapidly little in aggregate: the lost reciprocal weight at a given m is at most

~~~math
   \sum_{p\mid m}\sum_{\substack{u\le N\\p\mid u}}\frac1{\varphi(u)}
           \ll L\sum_{p\mid m}1/(p-1) \ll L^2/Y .
~~~
This also handles any common d prime with the label. The unrestricted numerators sum to $`|\mathcal B|`$ up to the aggregate boxing error. Restore the exceptional moduli in this principal sum. Since $`\varphi(dc)=\varphi(d)\varphi(c)`$, the adjacent c brackets have the independent rates $`1/(p-1)`$ for $`p\le W,\ p\nmid N`$; their reciprocal model errors are rapidly small by the factorial tail. The product is

~~~math
        \prod_{\substack{p\le W\\p\nmid N}}(1-1/(p-1))
              =\mathfrak S(N)V_0(W)(1+O(L/W)).
~~~
Replace $`1/\varphi(d)`$ by $`1/d`$ at relative cost $`O(L/W)`$ on absolute weights, and restore the d sharing a factor with N at reciprocal cost $`O(L^2/W)`$. This proves (10). The q-only argument (8) also works with .23 replaced by any fixed positive exponent in the upper limit there; this observation alone does not change the admissible moduli of the lifting lemma.

## 6. Compensation, with the exact orientation

By (4) and the bound on $`J_W(B)`$,

~~~math
     \left|\sum_{d\in\mathcal D}\mu(d)/d\right|
              \ll \delta t/\eta+O_J(L^{-J}).
~~~
Thus (6) and (10) bound the right side of (10) by the same order as (7). Combining the two and removing square exceptions proves

~~~math
   |[\mathcal B,M]|\ll\mathcal M L^{-.25}.
~~~
Equations (3) and $`\mathcal A=\mathcal A_{\rm all}-\mathcal B`$ now give (1), since $`\mathcal M/H\asymp L^{.180597\ldots}l^{-1.94}`$ by MC (9).

A consequence with an actual sign follows from MT (2): for $`\gamma(n)=.5-\max_{d\mid n,\ d\le\sqrt N}u_d`$,

~~~math
  [\mathcal A,1_{\gamma\le.048}(-V)_+]
    -[\mathcal A,1_{\gamma\le.048}V_+]
    =[\mathcal A,P]+[\mathcal A,1_{\gamma>.048}V]+o(H)
    >.16\,\mathcal M                                                        \tag{13}
~~~
for every sufficiently large even N. Indeed the high-gap negative part costs at most $`(.83+o(1))\mathcal M`$, and the prime term is $`(1+o(1))\mathcal M`$. In particular the local surplus of prime supply over the high-gap negative tests is not an unopposed gain: it is absorbed on the same real labels by the opposite signed difference at small gap. No assertion about labels outside $`\mathcal A`$, a restricted right gate, or global Goldbach follows from (1) or (13).
