# A fixed-parameter sign ledger at the actual wall

This note concerns **each** sufficiently large even target, first at fixed sufficiently small $`\eta>0`$ and only then as $`\eta\downarrow0`$. It uses [the balanced two-lift calculation](moving-fibre-cancellation.md) (**FV §1**) with a fixed-power margin, and [the separated CRT calculation](moving-full-compensation.md) (**FC §1**) with a grouped upper sieve. We do not substitute moving thresholds into a fixed-parameter theorem or conversely. The physical wall is always $`B=\sqrt N/L^A,\ L=\log N,\ A\ge10^6`$ fixed. A second endpoint will be used **only to take a difference**.

## 1. Exact marked rows and result

Put $`W=N^\eta,\ \rho(m)=\mu^2(m)1_{P^-m>W}`$,
$`J_-=[N/L^8,N/2)\cap\mathbb Z,\ n=N-m`$,

~~~math
   H=\mathfrak S(N)N/(2L^2),\qquad
   M_s(m)=\mu^2(m)\sum_{\substack{x\mid m\\x\le s}}\mu(x),
   \quad M=\rho M_B,\qquad V=M-P-S_B,
~~~
with the full binary singular series, prime indicator P and the indicator $`S_B`$ of two distinct primes both above B. Write $`[U,G]=\sum_{m\in J_-} U(m)G(N-m)`$. Choose

~~~math
 \Delta=\eta^{1.60},\quad D'=B/N^\Delta,\qquad
 K(m)=\#\{x\mid m:\ D'<x\le B\}.
~~~
Only real $`\rho(m)=1`$ rows with $`K(m)>0`$ are used. Each marked representation $`m=xy`$ means the **actual** divisor $`x\in(D',B]`$ with $`y=m/x`$; the divisor need not be prime, have prescribed slots, or satisfy a lower bound on its number of factors.

Allow real tests $`F(x,y)`$, $`|F|\le1`$, on the marked rows as follows. Sort the distinct prime factors of m and record which ones form x. At each fixed $`\eta`$, the test may use the rank, this subset, and a bounded number (depending on $`\eta`$) of comparisons of any subproduct with arbitrary prescribed positive thresholds depending on N. Allow either strict or weak inequalities. The value on each truth table may depend on N but no other prime data are needed. In particular using **all** subset comparisons is allowed; at fixed $`\eta`$ the rank is bounded by $`1/\eta`$. The following bound holds with an absolute implied constant in the indicated limsup:

~~~math
 \boxed{\displaystyle
   \limsup_{2\mid N\to\infty}
     \frac1H\sum_{D'<x\le B}
          \left|\sum_{\substack{y:\,xy\in J_-\\\rho(xy)=1}}
                       F(x,y) M(N-xy)\right|
                         \ll \eta^{.16}.}                            \tag{1}
~~~
The analogous sum with absolute values at each y instead of x also satisfies (1). Either estimate holds for $`P+V`$ in place of M. The two estimates are not asserted simultaneously for arbitrary functions of the joint pair.

For example put $`\sigma=\eta^{.9995},\ Y=N^\sigma,\ Q=P+S_B`$, and

~~~math
 T_s(m)=1_{P^-m>Y}(Q(m)-M_s(m))_+,\qquad U=T_B-T_{D'}.
~~~
The squarefree prime or $`S_B`$ convention in Q is **not moved**. On the true rows

~~~math
   |U|\le K,\qquad
   F(x,y)=\frac{U(xy)}{K(xy)}\quad(K(xy)>0).
~~~
Indeed the positive part is 1-Lipschitz and the difference of the two divisor sums has at most K terms. Outside the squarefree support both terms vanish; when $`P^-m\le Y`$ both are zero. All truth tables, including the original $`P^->Y`$ test, are of the permitted form. Summing the allocations over every witness of one row returns U exactly. In particular

~~~math
        |[T_B,P+V]-[T_{D'},P+V]|\ll_{\rm ls}\eta^{.16}H .           \tag{2}
~~~
The notation in (2) means the absolute limsup after division by H. One can use the other sign part, a 1-Lipschitz function in place of the positive part (in a difference), or any permitted row test bounded by K. No comparison of $`[T_B,P]`$ and $`[T_{D'},P]`$ alone follows.

## 2. Real prices of the untreated edge

In this proof let

~~~math
      \delta=\eta^{1.57},\qquad \beta=\eta^{1.58},\qquad
      t=\eta^{.99},\qquad D_*=B/N^\delta.
~~~
Thus $`\Delta=o(\beta),\ \beta=o(\delta),\ \eta=o(t)`$.
For squarefree W-rough $`d\le B`$, say d is untreated if
$`D_*<d\le B`$ and there is no divisor in $`[N^t,N^{.001}]`$.
Let $`\mathcal E`$ be the set of these d. Uniformly after the N limit,

~~~math
 \sum_{\substack{D'<x\le B\\P^-x>W}}\frac1x\ll\Delta/\eta,\qquad
 \sum_{d\in\mathcal E}\frac1d\ll\delta t/\eta.                         \tag{3}
~~~
For the first sum cover by $`O(1+\Delta L)`$ dyads, each with reciprocal mass $`O(1/(\eta L))`$ by the elementary upper sieve on intervals at scale $`>N^{.48}`$. For the second, the entire product f of primes below $`N^t`$ in d is $`<N^t`$ by first crossing, since $`2t<.001`$. Then $`d=fR,\ P^-R>N^{.001}`$; f has reciprocal cost $`O(t/\eta)`$ by Mertens, and the interval $`D_*/f<R\le B/f`$ has $`O(1+\delta L)`$ dyads of reciprocal cost $`O(1/L)`$ each. The same one-variable sieve, or the two-root construction below with a single root, justifies both dyadic bounds with absolute constants. In particular

~~~math
   \sum_{m\in J_-}\rho(m)K(m)\ll N\Delta/(\eta^2 L)                 \tag{4}
~~~
by sieving y through W at each x and using (3).

Here is the positive **joint** bound for the actual integers, not two separate marginal bounds:

~~~math
 \sum_{\substack{m+n=N\\m\in J_-}}\rho(m)K(m)\,1_{P^-n>W}
                           \sum_{d\in\mathcal E,\ d\mid n}1
 \ll H\,\frac{\Delta\delta t}{\eta^4}+o_\eta(H).                      \tag{5}
~~~
The same proof for the smaller prime of $`S_B`$ in place of d gives
$`[\,\rho K,S_B\,]=o_\eta(H)`$, using
$`\sum_{B<p\le\sqrt N}1/p\ll_A\log L/L`$.
Common-prime rows $`(m,N)>1`$ on the rough support cost $`o_\eta(H)`$: some prime $`>W`$ of N divides m, and the original marked multiplicities are bounded at fixed $`\eta`$. Thus impose $`(xd,N)=(x,d)=1`$.

We give the sieve and rounding details. For primes through W use the union of the two roots $`m=0,N\bmod p`$, with just one root when $`p\mid N`$. The fixed x,d use none of these primes. Use bands

~~~math
        2^{-j-1}\eta<\log_Np\le2^{-j}\eta
~~~
down to a fixed large absolute prime cutoff, treating smaller primes exactly and clipping the final band. The even orders are
$`K_j=2\lceil\log^2(1/\eta)\rceil+2j`$.
In each band use the Bonferroni upper polynomial of order $`K_j`$. It is nonnegative. Its model surplus over the exact survival product is at most $`C^{K_j+1}/(K_j+1)!`$, since the sum of rates on each band is bounded by an absolute C. The survival per band is bounded below by a positive constant by the same prime reciprocal bound and the low cutoff. Hence their product is within a relative $`O_J(\eta^J)`$ of the exact survival for each fixed J. In particular the upper model is

~~~math
     \ll\prod_{p\le W}(1-(2-1_{p\mid N})/p)
                    \ll \mathfrak S(N)/(\eta L)^2.
~~~
Expanding each union with the coincident root assigned to just one side gives auxiliary products $`j_1\mid m,\ j_2\mid n`$ with $`(j_1,j_2)=1`$. Their product is at most

~~~math
  N^{O(\eta(1+\log^2(1/\eta)))+o_N(1)}< N^{10^{-6}}
~~~
for sufficiently small fixed $`\eta`$ and then sufficiently large N, since $`\sum_j (K_j+1)2^{-j}\ll1+\log^2(1/\eta)`$.

For fixed $`j_1,j_2`$ the two CRT coordinates $`x j_1,d j_2`$ have separate coefficients and recover x,d, with remaining coprimality imposed between the coordinates. The rounding estimate of FC §1 applies: dyadic upper lengths R,S satisfy $`R+S\ll N^{.50001}, RS\ll N^{1.00001}`$. For $`RS\le N^{.999}`$ trivial rounding suffices; otherwise the Fejér cutoff $`N^{.004}`$ costs $`O(RS N^{-.002})`$ plus logarithmically many in harmonic weight of the [Bettin–Chandee](https://arxiv.org/pdf/1502.00769#page=2) bounds

~~~math
 \ll (1+fN/(RS))^{5/2}
     \left((RS)^{.8501}(R+S)^{1/4}
            +(RS)^{.8751}(R+S)^{1/8}\right)\ll N^{.989}
           \quad(1\le f\le N^{.004}).
~~~
There are at most $`N^{.000001+o(1)}`$ auxiliary pairs, so all rounding costs $`o_\eta(H)`$. The coefficient of the interval length at fixed x,d is the above upper model divided by xd, by CRT. Multiplication by the two reciprocal sums in (3) proves (5). Crucially
$`\Delta\delta t/\eta^4=\eta^{1.60+1.57+.99-4}=\eta^{.16}`$.

## 3. Distribution on the allocated rows

We give the details for signs on x. For signs on y interchange the roles of x and y in the character bound. Extend each tuple by the factor $`\varepsilon_x`$ of modulus at most one; it suffices to take real signs. Split the test $`\varepsilon_x F(x,y)`$ into its positive and negative parts before sieve bracketing.

**True multiplicities and boundaries.** For each fixed rank and marked subset, subdivide the ordered primes into disjoint multiplicative cells of ratio $`1+L^{-T_0}`$, with the cutoff W included as a cut. Remove coincidences of two prime slots in the same cell. Use the cell representatives to evaluate $`xy\in J_-,\ D'<x\le B`$ and **all** the comparisons in the test. Keep the identity of the subset being marked. At a point where no comparison changes, every other witness is also counted correctly whenever the test uses K: the truth table can and then does include all those subset comparisons. The sign $`\varepsilon_x`$ is always evaluated on the real integer x, never on the representative.

Uniformly in the permitted thresholds, for each required fixed J this yields an approximation by $`L^{O_\eta(T_0+1)}`$ product boxes $`\alpha_x\beta_y`$ at cost $`O_{\eta,J}(NL^{-J})`$ in aggregate absolute value, even against $`\tau(N-xy)^C`$ for any prescribed fixed C. To check this, a changed nonempty comparison places a prime in that subset in relative width $`O_\eta(L^{-T_0})`$ after the other slots are fixed. Its reciprocal cost, by all-integer counting, is $`O_\eta(L^{-T_0}+1/W)`$. A same-cell pair gives the same estimate by fixing one of the two. All remaining prime-slot reciprocal sums are $`O_\eta(1)`$ by Mertens; convert back to counts by $`xy\ll N`$. Empty-subset comparisons are exact. There are only $`O_\eta(1)`$ comparisons and subset choices. Each actual tuple appears in only one cell list per marked subset; conversely, on the distinct cells the slot decomposition is unique on each side. Thus both the true and frozen multiplicities are $`O_\eta(1)`$, not a factor equal to the number of boxes. Cauchy and fixed divisor moments absorb the additional weight by increasing $`T_0`$. Rows where $`(xy,N)>1`$ can be omitted by the same rough tail as in §2; impose the two unit tests separately. The enlarged product range is contained in $`[N/(2L^8),.51N]`$.

After dyadic subdivision the lengths X,T of the two sides are in $`[N^{.5-2\Delta},N^{.5+2\Delta}]`$. Each box has one side with an arbitrary bounded weight times prime-slot indicators; the other has at least one freely varying prime $`>W`$ in its cell. The frozen coefficient is constant before $`\varepsilon_x`$, so taking positive or negative part does not affect this assertion. In particular the y sequence retains a prime for the small-conductor step when $`\varepsilon_x`$ is arbitrary. This is not a claim of distribution of $`\varepsilon_x`$ itself.

**Moduli.** Remove rough n with a squared factor, or a factor in common with N, at negligible cost by $`O(NL/W)`$ rows before any fixed-parameter divisor weights. On the remaining pairs d is automatically coprime to N. Use only

~~~math
  d\in\mathcal D=\{d\le B:\mu^2(d)=1,\ P^-d>W\}\setminus\mathcal E .
~~~
Split the signs of $`\mu(d)`$ and sieve $`n/d`$ through W omitting primes of N. In addition to the group upper polynomials $`B_j`$ from §2, use the product lower bound

~~~math
      \prod_j B_j -\sum_j (B_j-L_j)\prod_{i\ne j}B_i ,
~~~
where $`L_j`$ is the adjacent odd bracket. Indeed the true band indicator lies between $`L_j`$ and $`B_j`$, and is nonnegative; telescope from the upper product. Include the exact low-prime sieve in both formulas. In the reciprocal model the difference is $`O_J(\eta^J)`$ times the survival for all J by the same factorial estimate. The auxiliary c is squarefree, supported through W, and each coefficient has modulus at most one by the disjoint group supports of the correction terms. Then

~~~math
         \log_N c\ll \eta(1+\log^2(1/\eta))+o_N(1)=o(t)
~~~
in the successive limits. The modulus $`dc`$, a unit relative to N, determines d,c uniquely. Hence changing to the boxes at this stage costs at most $`\tau(N-xy)`$ per true or frozen row, covered above.

For $`d\le D_*`$ split c into $`c_0 r`$, where $`c_0`$ is the product through $`N^\beta`$. The exponent of $`c_0`$ is at most

~~~math
 O\!\left(\beta(1+\log^2(1/\eta)+\log(\eta/\beta))\right)+o_N(1)
                       =o(\delta).
~~~
This follows by summing $`(K_j+1)\eta2^{-j}`$ over the bands meeting the smaller cutoff, with the last intersected band counted in full. Thus $`q=dc_0\le N^{.5-\delta/2}`$. If $`dc\le N^{.5-\delta/2}`$, take $`q=dc,r=1`$ instead. Otherwise $`P^-r>N^\beta`$ and $`r<N^{.001}`$. For $`d>D_*`$ in $`\mathcal D`$ choose one divisor $`r\mid d`$ in $`[N^t,N^{.001}]`$ and take $`q=dc/r`$; then $`P^-r>W`$ and $`q\le N^{.5-\delta/2}`$. In each lift $`(q,r)=1,\ q>N^{.498}`$ with room for dyads.

**The two summed comparisons.** With $`q\sim Q_1,r\sim R`$, the estimate FV (2) applies in the form

~~~math
 \sum_{q,r}
 \left|\sum_{x,y}\alpha_x\beta_y
   \left(1_{xy\equiv N\ (qr)}
         -\frac{1_{xy\equiv N\ (q)}}{\varphi(r)}\right)\right|
                 \ll XT N^{-\beta/2}.                               \tag{6}
~~~
Here the support is the selected lifted pairs. To check the change in lengths directly, in FV §1 put $`Z_1=N^\beta`$, and note
$`Q_1/X,Q_1/T\le N^{-\delta/3}`$ since $`\Delta=o(\delta)`$. For $`g>1`$, the zero frequencies thus cost $`O(\mathcal B/N^\beta)`$, $`\mathcal B=TX^2/Q_1`$; the direct completion exponent is at most $`.255+2\Delta+o_N(1)`$ before counting $`q,r_1,r_2,k,h`$, and the whole bound is still $`O(N^{.77})`$ since $`2\Delta<.00001`$. For $`g=1`$ the noncollision completion costs at most $`N^{.258+2\Delta+o_N(1)}`$, with frequency-pair count at most $`N^{.008+o_N(1)}`$. The collision bound after the first square is $`O(\mathcal B L^{9/2}\sqrt{Q_1/T})=O(\mathcal B/N^\beta)`$ since $`\beta=o(\delta)`$. These are the only uses of the balanced lengths and roughness in that proof. The dropped r-unit test costs $`O(XT L/N^\beta)`$. This proves (6), including arbitrary coefficients on the selected pairs after dualizing the absolute values.

The remaining q-only estimate on each box, for every fixed J, is

~~~math
 \sum_{\substack{q\le N^{.5-\delta/2}\\(q,N)=1}}
 \left|\sum_{x,y}\alpha_x\beta_y
  \left(1_{xy\equiv N\ (q)}
             -\frac{1_{(xy,q)=1}}{\varphi(q)}\right)\right|
                         \ll_{\eta,J} NL^{-J}.                       \tag{7}
~~~
Indeed $`XT\ll N`$, and the large-conductor calculation of FC §3, at conductor size R and induced multiplier h, costs

~~~math
  \ll \frac{1}{\varphi(h)}
           (N/R+N^{.75+\Delta}+R\sqrt N)
~~~
up to fixed log factors. Sum for $`R>L^{J+20}`$, using the upper endpoint. For smaller conductors apply the classical prime Siegel–Walfisz theorem to the free prime on the unweighted side after fixing its other slots. Its interval is cut by a dyad and a cell and may be very short; use the **absolute** endpoint error at the full upper scale of the prime, which is at least $`N^\eta`$. The extra condition of coprimality to $`hN`$ removes $`O(L)`$ primes per complement. Summing over complements costs at most their elementary harmonic sum for the endpoint bound, and there are at most $`O(T/N^\eta)`$ complements on the y side for the removed primes. This proves (7) with arbitrary log savings by increasing the small-conductor saving. The large-conductor cut may likewise be chosen arbitrarily high to absorb all the polynomially many boxes.

After (6) the reciprocal $`\varphi(r)^{-1}`$ at a given q sums to $`O(L)`$; each pair q,r determines $`dc`$. Therefore the principal comparison for each signed bracket is to its coefficients times $`\sum_{(xy,q)=1}\alpha_x\beta_y/\varphi(dc)`$, in aggregate. Restoring the omitted numerator units costs $`O(L^2/W)`$ in reciprocal weight per row by all primes of xy being larger than W. Recover the unrestricted true left count from the boxes with the aggregate boundary error. This completes the comparison without placing an arbitrary joint sign on the two factors.

## 4. Recombination, with the signs retained

For the c brackets the local rates are $`1/(p-1)`$ at primes through W not dividing N. Thus the common model, up to the relative $`O_J(\eta^J)`$ bracket errors, is

~~~math
    \prod_{p\le W,\ p\nmid N}(1-1/(p-1))
            =\mathfrak S(N)V_0(W)(1+o_\eta(1)),\qquad
       V_0(W)\sim e^{-\gamma_E}/(\eta L).
~~~
For the d sum replacing $`1/\varphi(d)`$ by $`1/d`$ and restoring d sharing primes with N costs $`o_\eta(1)`$ on absolute reciprocal weights, since d is W-rough and the full such harmonic sum is $`O(1/\eta)`$ by an Euler product. At fixed $`\eta`$,

~~~math
     \sum_{\substack{d\le B\\P^-d>W}}\frac{\mu(d)}d
                         \longrightarrow\varrho(1/(2\eta)),
~~~
where $`\varrho`$ is the Dickman function. Indeed expand the finitely many possible ranks with factorial denominators, omit repeated primes at negligible reciprocal cost, and use prime reciprocals in $`\log_W p`$ coordinates. The limiting cumulative alternating convolution of $`1_{u>1}du/u`$, including the unit atom, is 1 through 1 and satisfies $`v\varrho'(v)=-\varrho(v-1)`$ above 1 by multiplying each convolution by its coordinate sum. Its bound $`0\le\varrho(v)\le1/\lfloor v\rfloor!`$ follows from $`v\varrho(v)=\int_{v-1}^v\varrho(z)\,dz`$. Consequently

~~~math
        \limsup_N\left|\sum_{d\in\mathcal D}\frac{\mu(d)}d\right|
                       \ll \delta t/\eta+O_J(\eta^J)                 \tag{8}
~~~
by (3).

Recombine the original signs of d in each of the upper and lower bounds. Before summing the left signs the common signed main coefficient is $`\mathfrak S(N)V_0(W)`$ times the sum in (8); its bracket error is $`O_J(\mathfrak S(N)V_0(W)\eta^J/\eta)`$. Both are charged against at most (4), not against a factor for the number of cells or the rank. On dividing by H this costs

~~~math
       \ll\frac{\Delta\delta t}{\eta^4}
                 +O_J(\Delta\eta^{J-4})+o_\eta(1).
~~~
The same estimate for the actual untreated edge is (5). Take $`J=10`$ and choose the sign on x in each outer summand, or on y in the reverse estimate. This proves (1), including its claimed order of limits. The version with $`P+V`$ follows by the $`S_B`$ estimate in §2.

Two direct consequences specify the scope.

* For an arbitrary bounded truth-table row test supported on the **whole** near-root region $`\gamma(m)=.5-\max_{d\mid m,\ d\le\sqrt N}\log_Nd\le\Delta`$ of the squarefree W-rough left side, its pairing with $`P+V`$ is $`O_{\rm ls}(\eta^{.16}H)`$. Indeed each such row has a divisor $`x\in(D',\sqrt N]`$, so assign the row divided by its actual number of witnesses in that larger interval. Marks $`x>B`$ cost $`o_\eta(H)`$ against $`P+V`$ absolutely: at fixed $`\eta`$, $`|M|\le2^{1/\eta}`$ on its rough support, and the two-root upper sieve on $`m=xy`$ with $`B<x\le\sqrt N`$ gives $`O_\eta(H\sum_{B<x\le\sqrt N,P^-x>W}1/x)=o_\eta(H)`$, by the dyadic rough bound of §2. The actual $`S_B`$ cost obeys the same estimate since $`S_B`$ also implies W-roughness. Other x are handled by (1) with precisely this enlarged witness denominator.
* In (2) the right signed pair $`P+V`$ must be kept together. In particular a small absolute sum over x of the changes of the **combined** price cannot be counted as a positive payment from one component. The formula neither changes B elsewhere nor permits a switch to $`D'`$ in an unrelated identity. The general unbounded weight $`T_B`$ on an entire near-root strip need not be dominated by K; we asserted (2) for a difference, not that stronger statement.

