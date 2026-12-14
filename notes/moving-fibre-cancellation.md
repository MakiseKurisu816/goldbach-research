# Actual moving labels: absolute compensation over the exact remaining cofactor

We use [MC, the moving physical-wall labels](moving-parity-crossing.md), [MT, the actual high-gap payments](moving-tag-comparison.md), [FC, the full moving compensation](moving-full-compensation.md), and [SL, the shrinking two-lift estimate](shrinking-lift.md). In particular FC (2) is an **unsigned separated calculation before marking the good set**, and its q-only distribution input is used below. This note has moving parameters throughout.

Write $`L=\log N,\ l=\log L,\ B=\sqrt N/L^A,\ A\ge10^6`$ fixed, $`J_-=[N/L^8,N/2)`$, $`n=N-m,\ m\in J_-`$, with even N. Put

~~~math
 \sigma=L^{-.8},\quad\eta=L^{-.8/.9995},\quad
 W=N^\eta,\quad Y=N^\sigma,\quad
 U=\log(1/\sigma),\quad a=U^{-3},\quad\zeta=U^{-2},\quad Z=N^\zeta,
 \qquad H=\mathfrak S(N)N/(2L^2).
~~~
The label $`h=bQ`$ contains $`b=p_0b_1,\ Q=q_1q_2q_3q_4`$ and the isolated odd-cardinality subset I of the ordered prime factors of $`b_1`$, exactly as in MC. Use the **true good rows** $`m=hv`$ of MT, including squarefreeness, $`(hv,N)=1,\ P^-v>Z`$ and all proper-crossing exclusions. Each good row has just one label. Let

~~~math
 M(n)=1_{P^-n>W}\mu^2(n)\sum_{d\mid n,\ d\le B}\mu(d),\qquad
 V=M-P-S_B,\qquad
 \Sigma=\sum_h1/h,\quad \mathcal M=e^{-\gamma_E}H\Sigma/\zeta ,
~~~
where $`\Sigma`$ is over labels before the test on v. We prove

~~~math
 \boxed{\quad\sum_v\left|\sum_{h:\,hv\ {\rm good}}
                 M(N-hv)\right|\ll_A H L^{-.0125}.\quad}             \tag{1}
~~~
The same conclusion holds with $`P+V`$ in place of M. The absolute value can therefore be tested by **any** bounded function of the actual integer v, including $`\mu(v)`$; it does not assert the same freedom in h. In particular it is not an assertion of positive overlap between two different marker types.

## 1. A wider balanced lift and the split of the small sieve

We first give the extension of SL needed here, following a suggestion by the continuation collaborator. In this paragraph call the dyadic lengths of i,j the letters X,T. They lie in $`\sqrt N L^{\pm C}`$ for any fixed C (i.e. between $`\sqrt N L^{-C}`$ and $`\sqrt N L^C`$). Take

~~~math
 Z_1=e^{L^{.001}},\quad N^{.498}\le Q_1\le\sqrt N e^{-L^{.005}/3},
 \quad Z_1/2\le R\le N^{.001},\quad q\sim Q_1,\ r\sim R,
 \quad (q,r)=1,\ P^-r>Z_1.
~~~
The letter $`Q_1`$ here is a dyadic scale, not a prime slot. For arbitrary selected pairs, $`|\alpha_i|,|\beta_j|\le1`$ and unit lifts $`a_{qr}`$ of a common unit $`b_q\bmod q`$, we have

~~~math
 \sum_{q,r}\left|\sum_{i,j}\alpha_i\beta_j
   \left(1_{ij\equiv a_{qr}\ (qr)}
         -\frac{1_{ij\equiv b_q\ (q)}}{\varphi(r)}\right)\right|
            \ll XT Z_1^{-1/2}.                                      \tag{2}
~~~
No global principal substitution is claimed in this estimate.

Use SL §2 up to the expanded first Cauchy square, with
$`\mathcal B=TX^2/Q_1,\ g=(r_1,r_2),\ D=[r_1,r_2]`$.
For $`g>1`$ bound the four signed terms by the four **positive** counts, dropping $`\alpha_i,c_{qr}`$ before doing Poisson. Preserve the smooth j weight. For fixed lifts and $`i_1`$, the possible $`i_2`$ lie in one class modulo $`qg`$, of size $`O(1+X/(Q_1g))`$. Thus the zero-mode bound for each g is

~~~math
 \ll Q_1(R/g)^2 X\left(1+\frac{X}{Q_1g}\right)
                   \frac{Tg}{Q_1R^2}
   =\mathcal B\left(\frac1{g^2}+\frac{Q_1}{Xg}\right).
~~~
As $`g>Z_1`$, summation gives $`O(\mathcal B/Z_1)`$.

For the nonzero frequencies of these positive counts use SL (2) with
$`0<|h|\le\lceil100 L^3 Q_1R^2/(gT)\rceil`$, the tail negligible exactly as there. Put $`i_2=i_1+qk`$ and **fix k before completing**. The only restrictions remaining on $`i_1`$ are an interval, coprimality to q, and a periodic test modulo D, including compatibility modulo g. The extra phase off q is also D-periodic. The phase at q is $`h b_q\bar D\overline{i_1}/q`$. Splitting into D classes and completing as in SL §3 gives

~~~math
 \ll D(1+X/q)\tau(q)\log(2q)\sqrt{q|h|}
           \le N^{.002+.002+.25+.001+o(1)}
~~~
for the i sum. Here $`D\ll N^{.002},\ |h|\le N^{.002+o(1)}`$. There are at most $`N^{.5+.002+.002+.002+o(1)}`$ choices of $`q,r_1,r_2,k,h`$ (g is determined), and the prefactor is $`O(T/Q_1)\le N^{.002+o(1)}`$. The total $`O(N^{.77})`$ is admissible.

For $`g=1`$ retain the original coefficients. The zero modes cancel. Use SL (3)–(4) with $`S=R`$ and $`H_1=\lfloor100 L^3 Q_1R^2/T\rfloor`$ in place of the frequency bound there. In the noncollision estimate $`J\ll N^{.004}`$, $`X/q\le N^{.002+o(1)}`$, $`|\Delta|\le N^{.004+o(1)}`$, so the i sum is at most $`N^{.258+o(1)}`$; the number of pairs of triples is at most $`N^{.008+o(1)}`$. This still costs $`O(N^{.27})`$ per q,k. The collision bound $`O(H_1R^2L^6)`$ is unchanged, and after the two Cauchy steps the bound for this part of the expanded first square is

~~~math
   \ll\mathcal B L^3 \sqrt{H_1}/R
      \ll\mathcal B L^{9/2}\sqrt{Q_1/T}.
~~~
The floor is valid even if $`H_1=0`$: every discarded nonzero frequency is above the stated real threshold. The last bound is $`O(\mathcal B/Z_1)`$. SL §4 removes the unit condition at r, proving (2).

Here is the use of (2). Sieve n to W with adjacent Bonferroni orders $`2\lceil l^2\rceil`$ and $`2\lceil l^2\rceil+1=K`$, after separating signs. Thus c is squarefree, $`P^+c\le W`$ (including $`c=1`$), and

~~~math
                 \log c\le K L^{1-.8/.9995}=o(L^{.201}).
~~~
For squarefree $`d\le B,\ P^-d>W`$, let $`k'=dc,\ (k',N)=1`$. The two factors d,c are recovered from $`k'`$; all coefficients in their expansion are bounded by 1. Put

~~~math
     \delta=L^{-.995},\qquad t=L^{-.799},\qquad D'=B/N^\delta .
~~~
* If $`d\le D'`$, split $`c=c_0 r`$, taking $`c_0`$ to be the entire product of primes through $`Z_1`$. Then $`\log c_0\le K L^{.001}=o(L^{.005})`$ and $`q=dc_0\le\sqrt N e^{-L^{.005}/2}`$. The whole remaining factor r, possibly with many primes, has $`\log r=o(L^{.201})`$ and $`P^-r>Z_1`$ when $`r>1`$. If $`dc\le\sqrt N e^{-L^{.005}/2}`$ just use the ordinary q-only estimate with $`q=dc`$ (no lift). Otherwise $`r>1,\ q>N^{.498}`$ with room for dyads, and use (2).
* For $`D'<d\le B`$, if d has a divisor in $`[N^t,N^{.001}]`$, choose one deterministically as r and put $`q=dc/r`$. Then $`P^-r>W>Z_1,\ N^{.498}<q<\sqrt N e^{-L^{.005}/2}`$ with room for dyads, and (2) applies. All the primes assigned to r come from the squarefree d, so $`(q,r)=1`$.
* In the remaining case put d in $`\mathcal E`$. Remove that entire positive majorant **on the real rows** as in §2, before expanding c.

In all lift cases take $`a_{qr}=b_q=N`$ in the respective residue rings. The large $`q`$ here is the **same base residue for every r**, not a representative depending on the factorization of $`k'`$.

## 2. Paying the untreated edge in absolute value

Every $`d\in\mathcal E`$ is $`fR_0`$, with $`f<N^t,\ P^-f>W,\ P^-R_0>N^{.001}`$: multiply all primes below $`N^t`$, noting that the first crossing would give a forbidden divisor below $`N^{2t}`$. For each f, the interval $`D'/f<R_0\le B/f`$ has $`O(\delta L)`$ dyads. Since $`R_0=N^{.5+o(1)}`$, the reciprocal sum of these rough numbers on each dyad is $`O(1/L)`$ by the elementary upper sieve at a fixed smaller power. Mertens gives

~~~math
        \sum_{d\in\mathcal E}\frac1d
              \ll\delta\!\!\sum_{f<N^t,\ P^-f>W}\frac1f
              \ll\delta\, t/\eta.                                    \tag{3}
~~~
There is no factor $`\log L`$ from counting the dyads: $`\delta L=L^{.005}\to\infty`$ and their number is bounded by an absolute multiple of this quantity.

Even for **arbitrary signs chosen at v**, bound the true removed sum by the sum over **all labels with multiplicity** with positive weight $`1_{P^-n>W}\sum_{d\mid n}1_{\mathcal E}(d)`$. This is precisely FC (2) with $`W_1=W,\ \lambda_d=1_{\mathcal E}(d)`$: no good-label Boolean or v mask is used in its evaluation. Hence the error is

~~~math
 \ll N\mathfrak S(N)V_0(Z)V_0(W)\Sigma\,\delta t/\eta
               +O_J(N L^{-J})
 \ll \mathcal M\,\delta t/\eta^2+O_J(NL^{-J}),                        \tag{4}
~~~
where $`V_0(z)=\prod_{p\le z}(1-1/p)`$. The rapid-error convention throughout means the bound for each fixed J with its own constant. In particular no inverse power of the bad-label rarity has been used. By MC (9) the explicit normalization is

~~~math
 \frac{\mathcal M}{H}\asymp L^\alpha l^{-1.94},\qquad
 \alpha=.8\cdot.74(1+\log(2/.74))-1=.1805973458\ldots .
~~~
Thus

~~~math
 \alpha-.995-.799+\frac{1.6}{.9995}
          =-.0126022539\ldots<-.0125 .                               \tag{5}
~~~
The implied constants in (3)–(4) are absolute or depend on the fixed A. We kept the singular factor $`\mathfrak S(N)`$ inside H; the only log-log power in this estimate is the **negative** one just displayed. No j or $`\tau(v)`$ multiplicity is introduced.

## 3. The real good-label Boolean, with v not rounded

Let $`0\le u(v)\le1`$ be arbitrary, and put

~~~math
     C_u(m)=\sum_{hv=m,\ hv\ {\rm good}}u(v).
~~~
We use (9) of FC with two precise changes: **complement** the bad Boolean and multiply the second sequence by $`u(v)`$. We give details because an arbitrary v mask cannot be treated as a Siegel–Walfisz sequence.

Let $`s_i=\log_N p_i`$ for the ordered k primes of $`b_1`$ and $`b_I=\prod_{i\in I}p_i`$. For each choice of I subdivide the $`k+5`$ prime coordinates of h into multiplicative cells of ratio $`1+L^{-T_0}`$, where $`T_0`$ is any sufficiently large fixed constant. Cut also at each individual slot endpoint. Keep different cells for the ordered primes in $`b_1`$, and apply the isolation inequalities of MC and the $`q_1`$ wall to the cell representatives. In each such box use

~~~math
                i=Qp_0 b_I,\qquad j=b_{I^c}v.
~~~
All the slots of i are distinguished by disjoint intervals, including the prime $`q_1>N^{.38}`$; in j the assigned primes are below Z and every prime of the integer v exceeds Z. Thus i and j **separately** recover their slots in the box. Evaluate $`hv\in J_-`$ with h frozen but v exact. For every nonempty proper slot product $`q'\mid Q`$ and every **actual divisor** $`j'\mid v`$, evaluate

~~~math
        \sum_{b'\mid b}\mu(b')1_{\{q'j'b'\le B\}}
~~~
with representative products for $`q', b'`$ and parity of the selected subset for $`\mu(b')`$. Require all these sums to vanish. This is now a Boolean on j, not a function of the actual $`q_1`$ inside its cell. Multiply it by $`u(v)`$ at the actual v, and impose the actual v roughness and squarefreeness. The imposed coprimality to N separates. Cross-squares, e.g. a shared prime of v and Q, can be charged as exceptions. There is no cross condition placed on the freely varying first prime in the distribution theorem.

The condition on i is $`i=B N^e`$ with
$`2A l/(3L)\le e\le 4A l/(3L)`$ up to log error $`O(k L^{-T_0}/L)`$. Thus after dyad cuts the bounds on X,T of §1 hold with $`C=2A+100`$. There are at most $`(O(L^{T_0+1}))^{k+5} 2^k L^{O(1)}=\exp(O_{T_0,A}(l^2))`$ boxes. Each has the product form $`\alpha_i\beta_j`$ with $`\alpha`$ exactly of the free-prime type in FC §3, $`|\beta|\le1`$, and no dependence of either on the later progression modulus.

For clarity, extending the true column by zero, the aggregate error satisfies for arbitrary fixed J

~~~math
   \sum_m \tau(N-m)
      \left|C_u(m)-\sum_{\rm boxes}\sum_{ij=m}\alpha_i\beta_j\right|
                         \ll_{J,A}N L^{-J}.                            \tag{6}
~~~
Here m in the enlarged support is still in $`[N/(2L^8),.51N]`$. The proof of FC §4 uses an absolute count of all changing rows, unchanged by complementing the Boolean. In particular $`u(v)`$ need not have any regularity: the cell operation never changes the argument v. We recall the boundary costs. At a given m the total list multiplicity is $`O(2^k\tau(m))`$, since h recovers its sorted slots and each actual prime is in one half-open cell. Square errors with a prime above Y cost rapidly little by divisor moments. Without any joint conditions the reciprocal cost of all ordered lists and subset choices is a fixed log power, since the k-slot sum is bounded by $`(O(l))^k/k!`$ before subset choices. A close pair, altered isolation or altered wall fixes one prime to relative width $`O(kL^{-T_0})`$, of reciprocal cost $`O(kL^{-T_0}+1/Y)`$; choose the differing coordinate in a subset difference. The two distinguished coordinates of a close pair, or one for a wall, cost at most a polynomial in k outside the corresponding factorial. An altered endpoint of $`hv`$ is bounded by the short interval on v with one rounding error per h. For a change in the proper-crossing test some true divisor satisfies

~~~math
           |\log(q'j'b'/B)|\ll kL^{-T_0}.
~~~
The missing prime of Q and $`u_b=\log_N b<a`$ give $`j'>N^{.0009}`$; the integer reciprocal cost of this interval is $`O(kL^{-T_0}+N^{-.0009})`$, and there are $`O(N/(hj'))`$ cofactors per allowed $`j'`$. The subset choices cost another fixed log power only. These are total costs, not repeated per cell. Cauchy and fixed divisor moments prove (6) by taking $`T_0`$ large in terms of J. The analogous unweighted estimate holds also.

## 4. The remaining true arithmetic sum and the absolute v sum

Write $`\mathcal D=\{d\le B:\mu^2(d)=1,\ P^-d>W\}\setminus\mathcal E`$.
Before boxing, discard nonsquarefree n on $`P^-n>W`$: these are a rapid error by the square tail $`O(N/W)`$ and fixed divisor moments. Restrict to $`(d,N)=1`$, automatic at the original hits. Split $`\mu(d)`$ into its positive and negative supports, and apply the adjacent brackets of §1 to $`n/d`$ through W, omitting the primes of N. Every term is a progression $`ij\equiv N\pmod{dc}`$, with $`(dc,N)=1`$.

Use the ordinary convolution estimate FC (8) with upper limit $`\sqrt N e^{-L^{.005}/2}`$. Indeed its large-conductor endpoint saves $`\exp(-L^{.005}/2)`$ up to fixed log powers, still stronger than $`\exp(-l^4)`$; its small-conductor proof is unchanged. Remove the one possible exceptional conductor $`t_*`$ of that estimate by omitting **all multiples** $`t_*\mid dc`$ before boxing. In the true expanded sum this costs at most

~~~math
       \sum_{m\in J_-,\ t_*\mid N-m}\tau(m)\tau(N-m)
                  \ll NL^{O(1)}/\sqrt{t_*}
~~~
by Cauchy, since $`dc`$ recovers the two factors. It is rapid by the classical ineffective Siegel bound used in FC §3. The principal counterpart costs rapidly little by $`\sum_{t_*\mid k',\, k'\le N}1/\varphi(k')\ll L/\varphi(t_*)`$. This exclusion is common to all the boxes. The replacement by (6) now costs rapid error because there are at most $`\tau(N-m)`$ moduli per m. When lifting is needed, the two comparisons on each box are

~~~math
 \sum_{ij\equiv N\ (qr)}\alpha_i\beta_j
 \ \rightsquigarrow\
 \frac1{\varphi(r)}\sum_{ij\equiv N\ (q)}\alpha_i\beta_j
 \ \rightsquigarrow\
 \frac1{\varphi(qr)}\sum_{(ij,q)=1}\alpha_i\beta_j .
~~~
They have summed errors only. The first uses (2), the second FC (8), since $`t_*\nmid q`$. At each fixed q the absolute coefficient after the first comparison is at most $`\sum_{r\le N}1/\varphi(r)\ll L`$; the two classes of lifts can be separated. For the no-lift case use only FC (8) directly. In every case the errors absorb all dyads and boxes since $`L^{.001}\gg l^4\gg l^2`$ in the limit. In the final numerator one may drop the q-unit test: each boxed m has all prime factors above Y and the reciprocal cost is

~~~math
    \sum_{p\mid m}\sum_{k'\le N,\ p\mid k'}1/\varphi(k')
                     \ll L^2/Y .
~~~
Recover the original unrestricted numerator $`\sum_m C_u(m)`$ by (6), and restore omitted exceptional principal terms.

By the independent local rates $`1/(p-1)`$ for $`p\le W,\ p\nmid N`$, the two c brackets now give the same product up to rapid errors. Indeed the mean sum of the rates is $`O(l)`$ and the order is $`\gg l^2`$. The product is $`\mathfrak S(N)V_0(W)(1+O(L/W))`$; replacing $`1/\varphi(d)`$ by $`1/d`$ and restoring the d not coprime to N both cost rapidly little, by FC §5. We have proved, uniformly in $`0\le u\le1`$,

~~~math
 \left[C_u,\ 1_{P^->W}\sum_{d\in\mathcal D,\,d\mid\cdot}\mu(d)\right]
  =\Big(\sum_m C_u(m)\Big)\mathfrak S(N)V_0(W)
                     \sum_{d\in\mathcal D}\frac{\mu(d)}{d}
                      +O_J(N L^{-J}).                               \tag{7}
~~~
Here brackets count only the stated orientation $`m\in J_-`$.

By FC §1, $`J_W(B)=\sum_{d\le B,P^-d>W}\mu(d)/d`$ is rapidly small in L. Thus (3) bounds the absolute last reciprocal sum in (7) by $`O(\delta t/\eta)`$. The mass $`\sum C_u`$ is at most $`O(N\Sigma/(\zeta L))`$ by the elementary upper sieve on v (length $`\gg N^{.48}`$ at each h). This proves the same bound as (4) for (7). Combining, we get

~~~math
       |[C_u,M]|\ll \mathcal M\,\delta t/\eta^2+O_J(NL^{-J}).
~~~
Split any real $`|u|\le1`$ into its two nonnegative parts. Now choose its sign separately for each v according to the inner sum in (1). Equations (4)–(5) prove (1); no dyadic or marker multiplicity multiplies the final coefficient. Finally the entire $`S_B`$ cost is at most $`O_A(\mathcal M l/(\zeta L))`$ by FC (3), smaller than the asserted bound. This proves the $`P+V`$ version.

**Consequence and scope.** For each v let $`P_v,G_v,L_v`$ be the actual sums over its good h of $`P,\ 1_{\gamma>.048}V,\ -1_{\gamma\le.048}V`$, respectively, at $`N-hv`$, with the gap $`\gamma`$ of MT. Then

~~~math
                 \sum_v |L_v-P_v-G_v|\ll_A H L^{-.0125}.
~~~
Thus the aggregate small-gap offset cannot be evaded by reselecting the remaining cofactor, even by a parity test or an arbitrary subset of the v. No lower bound for $`P_v+G_v`$ at each v follows, and arbitrarily chosen h signs would in general put an unverified weight on the free prime. This is a result on genuine moving labels, not on all rough integers, not a fixed-$`\eta`$ substitution, and not a Goldbach lower bound.

