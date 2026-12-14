# Power-sized prime payments on isolated subset packets, and a compensated subfamily

Use the matched left arms and the **same retained pairs** as [US, the unit prime shoulder](unit-prime-shoulder.md). We prove lower bounds for both actual prime pairings, not just for one-variable means. In a second choice of packet the two diverging amounts cancel to a power-saving error on their union. These are statements on weighted terms already present in the comparison; they are not additional terms and imply no strictly positive Goldbach margin.

## 1. Statement

Use US's even N, $`\ell=\log N,\ J=[N/\ell^8,N-N/\ell^8]\cap\mathbb Z,\ B=\sqrt N/\ell^A,\ H=\mathfrak S(N)N/(2\ell^2)`$. We write n for the **left** integer, $`m=N-n`$ for the right, and $`[P,G]=\sum_{n\in J_-} G(n)P(N-n)`$ with P the prime indicator. Put

~~~math
 L=\log(1/\eta),\qquad \delta=\eta^{.999},\qquad D=B/N^\delta,
 \qquad w=N^\eta,\qquad \tau=\frac{10^{-8}}{(K+1)(1+L)},\quad z=N^\tau .
~~~
Keep fixed K and first fix sufficiently small $`\eta>0`$ before taking even $`N\to\infty`$. Bounds $`\gg_{\rm ls}`$ mean lower bounds with a positive constant in this N-liminf, uniform for sufficiently small $`\eta`$; $`O_{\rm ls}`$ is the corresponding absolute limsup convention.

To recall the actual signs, write

~~~math
 M_Y=\mu^2 1_{P^->w}\sum_{d\mid\,\cdot,\ d\le Y}\mu(d),\quad
 Q=P+S_B,\quad U=(M_B-Q)_+,\quad T^-=(Q-M_B)_+,
~~~
where $`S_B`$ is the balanced squarefree semiprime indicator. On the left let

~~~math
 C_L=M_B-M_D,\qquad H_0=(C_L-U)_+,\qquad
 A_0=(U-C_L)_+,\qquad B_0=T^-+H_0 .
~~~
The signed comparison assigns $`B_0(n)P(m)+(J_0(m)-\Theta(m))A_0(n)`$, with US's right weights and exclusions. Its calibrated prime difference is $`[P,B_0]-[P,A_0]`$.

We prove

~~~math
 \boxed{\displaystyle
     \frac{[P,B_0]}H\ \ge\ \frac{[P,H_0]}H\ \gg_{\rm ls}\eta^{-.90},
       \qquad
     \frac{[P,A_0]}H\ \gg_{\rm ls}\eta^{-.90}.}                       \tag{1}
~~~
The witnesses have $`M_B=0`$, and each has $`M_D=1`$ or $`-1`$, not a large multiplicity. The two classes are disjoint and all their true prime pairings survive US's original gate. In particular US (3) and the prime upper bound of US §7 imply

~~~math
  b_{A_0},\, b_{B_0}\gg_{\rm ls}\eta^{-.90},\qquad
                   \mathscr N/H\gg_{\rm ls}\eta^{-.90}/\tau .
~~~

There is also an explicitly specified union $`\mathcal G_+\sqcup\mathcal G_-`$ of left labels, requiring **no test of m**, with

~~~math
 \begin{array}{c|cccc}
     &A_0&B_0&H_0&T^-\\ \hline
   \mathcal G_+&1&0&0&0\\
   \mathcal G_-&0&1&1&0 .
 \end{array}
~~~
For this second version, if $`D_\pm=[P,1_{\mathcal G_\pm}]/H`$, then

~~~math
 \boxed{\displaystyle
           D_\pm\gg_{\rm ls}\eta^{-.24},\qquad
           |D_+-D_-|=O_{\rm ls}(\eta^{.031}).}                     \tag{2}
~~~
In the actual US comparison, the full assignment to these two sets is respectively $`-D_++O_{\rm ls}(\eta^{.0015})`$ and $`+D_-`$ after normalization by H. Hence their union has total assigned amount $`O_{\rm ls}(\eta^{.0015})`$. The versions of (1) and (2) are alternatives, not presumed disjoint.

## 2. Exact packets and the complementary divisor

Use two external exponents $`a,\sigma`$:

~~~math
 \begin{array}{c|cc}
               & a&\sigma\\ \hline
  \text{fixed, for (1)}&10^{-30}&10^{-10}\\
  \text{moving, for (2)}&\eta^{.35}&\eta^{.01}.
 \end{array}
~~~
Write $`Z=N^\sigma`$, $`\zeta=10^{-9}`$, $`\xi=10^{-5}`$, and $`M_*=2^{4000}`$. Eventually $`\sigma\le\zeta`$, $`\sigma\ge10^{20}a`$, $`M_*\delta\ll a`$, and $`\eta<.009\delta`$. The very large constants are fixed; no practical N bound is asserted. Write $`u_j=\log_N j`$.

Take $`b=b_0 b_1`$, a squarefree product of primes with:
* $`b_0`$ the product of one prime of exponent in $`(.010,.011]\delta`$ and one in $`(.020,.021]\delta`$;
* all k primes of $`b_1`$ of exponents $`u_i\in(M_*\delta,a/100]`$, total at most $`a/2`$, and

~~~math
        k\ge1.41\,R,\qquad
        R=\log\frac{a}{100M_*\delta},\qquad
        \#\{i:u_i\le\tau\}\ge .8L .
~~~
Here the index i denotes a prime of $`b_1`$. Let $`d_0=\log_N b_0`$ and $`d_b=\log_N b\le a`$. For a subset I of these k slots let $`s_I=\sum_{i\in I}u_i`$. Say I is isolated if

~~~math
                      |s_I-s_J|>5\delta
                  \quad\hbox{for every }J\ne I.                   \tag{3}
~~~
No separation is required between two other subsets. The complement of I is also isolated.

Choose four distinct primes with

~~~math
    u_{q_2}\in(.029,.031],\qquad u_{q_3}\in(.074,.076],\qquad
    u_{q_4}\in(.001,.002],\quad Q_4=q_1q_2q_3q_4 .
~~~
For an isolated I choose $`q_1`$ by the condition

~~~math
   x=\log_N(D/Q_4)=s_I+t,\qquad
   t\in E_1=(.003,.005]\delta\quad\hbox{or}\quad
   t\in E_2=(.024,.026]\delta .                                   \tag{4}
~~~
In particular $`.390<u_{q_1}<.397`$ eventually, $`0<x<d_b`$, and $`D/b<Q_4<D`$. Write

~~~math
  h=bQ_4,\qquad n=hf\in[N/4,N/2),\qquad P^- f>Z,\qquad\mu^2(n)=1.
~~~
Delete a label if for any $`q\mid Q_4,\ 1<q<Q_4,\ j\mid f`$ one has

~~~math
                 D/b<qj\le D \quad\text{or}\quad B/b<qj\le B.      \tag{5}
~~~
These two windows use the **whole** b, not a union bound over its divisors. Define $`\mathcal G_+`$ or $`\mathcal G_-`$ by the sign of $`(-1)^{|I|}`$ on $`E_1`$ and its opposite on $`E_2`$, for the surviving labels.

Here is the exact divisor calculation. Put $`F_c(y)=\sum_{l\mid c,\,\log_Nl\le y}\mu(l)`$. Then

~~~math
  F_b(y)=\sum_{J\subseteq[k]}(-1)^{|J|}F_{b_0}(y-s_J),
  \qquad
  F_{b_0}\text{ is supported in }[0,d_0).
~~~
It equals $`1`$ throughout $`E_1`$ and $`-1`$ throughout $`E_2`$, since $`.030\delta<d_0\le.032\delta`$. For $`Y=B,D`$,

~~~math
       M_Y(n)=\sum_{q\mid Q_4,\,j\mid f}
                          \mu(qj)\,F_b\!\left(\log_N(Y/(qj))\right).
~~~
By (5) a proper nonempty q contributes nothing. For $`q=Q_4`$, every $`j>1`$ gives $`Q_4 j>B`$ since $`\sigma>\delta+x`$; $`j=1`$ gives $`F_b(x)`$ at D and $`F_b(x+\delta)`$ at B. For $`q=1`$ and a proper divisor j of f,
$`bj\le n/(Q_4 Z)<D`$ since $`N/(D Q_4 Z)=\ell^{2A}N^{2\delta+x-\sigma}=o_\eta(1)`$.
Thus only $`j=f`$ remains to check. Its two arguments at D and B are

~~~math
      d_b-x-2\delta+e_n,\quad d_b-x-\delta+e_n,
          \qquad e_n=\log_N(B^2/n)=o_\eta(\delta)
~~~
uniformly on the indicated n interval. These lie within $`3\delta`$ of $`s_{I^c}`$ but **strictly below it**, since $`d_b-x=s_{I^c}+d_0-t`$. By the separation of $`I^c`$ neither belongs to any translated support. Similarly $`x+\delta`$ is above $`s_I+d_0`$ and outside the other supports. Only $`x`$ contributes. Hence, without any assumption on $`\mu(f)`$,

~~~math
           M_B(n)=0,\qquad M_D(n)=F_b(x)=\pm1.                   \tag{6}
~~~
This proves the sign table; these rows are neither prime nor balanced semiprime.

The labels are unique on a surviving n. The full product of primes $`\le Z`$ gives b, hence $`b_0,b_1`$. Any other candidate $`Q_4'\mid n/b`$ has $`D/b<Q_4'\le D`$ and $`F_b(\log_N(D/Q_4'))\ne0`$. In the enumeration just given the only such product is $`Q_4`$; in particular even the possibility $`Q_4'=f`$ has been checked, not assumed absent. The four disjoint prime ranges now fix all labels, and (3) makes I unique. There is no loss by a growing factor of $`2^k`$. On a true prime reflection the right endpoint has no strip divisor and satisfies the original cutoff $`u>\epsilon`$ of US. The left count of primes below z is at least $`.8L`$; thus the original low-count deletion also fails on the left, since $`k'=(\omega_{\le z}(n)-K)_+\ge .7L`$ eventually and $`.7(1+\log(4/.7))>.997`$. This verifies the gate **pointwise** on both kinds of prime pairings.

## 3. A uniform certificate for the number of isolated subsets

Use only the following real integral in this section. Its transfer to primes occurs in §4 after fixing $`\eta`$; no independence of actual prime subset sums is used. Let

~~~math
 \mathcal S=\sum_{k\ge0}\frac1{k!}
   \int_{(M_*\delta,a/100]^k}
      1_{\rm cuts}\,
      \#\{I\subseteq[k]: I\text{ isolated}\}
                              \prod_i du_i/u_i ,
~~~
where the cuts are the three conditions on $`b_1`$ in §2. We claim

~~~math
           \tfrac12 e^{s_*R}\le\mathcal S\le e^{2R},\qquad
           s_*=1.42+1.41\log(2/1.42)=1.9029113356\ldots .           \tag{7}
~~~
The upper bound simply includes all subsets and drops the cuts.

For the lower bound use the finite-mass Poisson model on this interval of intensity $`c\,du/u,\ c=1.42`$: k has mean $`cR`$, and conditionally its coordinates are independent of density $`1/(Ru)`$. Mark each coordinate independently in or out of I with probability $`1/2`$. The expected number with $`u_i\le\tau`$ is

~~~math
 c\log\big(\min(\tau,a/100)/(M_*\delta)\big)
   =\begin{cases}
       (1.42\cdot.999+o(1))L&\text{fixed case},\\
       (1.42\cdot.649+o(1))L&\text{moving case}.
     \end{cases}
~~~
Both exceed $`.8L`$ with a fixed relative margin. Poisson variance or Chebyshev gives probability $`1-o(1)`$ for both count cuts. The expected total of the coordinates is at most $`ca/100`$, so the total-size failure probability is at most $`2c/100`$.

Let $`b_j=2^j M_*\delta`$ for integers $`j\ge0`$, and let $`N_j`$ count all coordinates up to $`2b_j`$. The event

~~~math
      N_j\le1.44(j+1)\log2+3000\qquad\text{for every }j\ge0        \tag{8}
~~~
has failure probability less than .01. Indeed the exponential moment at .01, with Poisson mean at most $`c(j+1)\log2`$, gives the convergent upper bound

~~~math
     e^{-30}\sum_{j\ge0}2^{-(j+1)(.0144-c(e^{.01}-1))}<.01 ,
~~~
where the positive exponent in parentheses exceeds .000128.

If isolation fails, choose the **largest differing atom** between I and a competing J; ties have measure zero. Suppose this distinguished atom lies in $`(b_j,2b_j]`$. Fix all other atoms and their marks, and the distinguished mark. The difference $`s_I-s_J`$ has the form
$`\pm u+\sum_{i\in E}\varepsilon_i u_i`$, where $`u`$ is the distinguished atom, and E is a subset of the other atoms up to $`2b_j`$. Each sign $`\varepsilon_i`$ is already fixed by membership of that atom in I. Thus, on (8), there are at most $`2^{1.44(j+1)\log2+3000}`$ possible sums for the other atoms. Each excludes an interval of length at most $`10\delta`$ for u. It is harmless to include atoms of this dyad larger than u in this upper bound. If the remaining count already violates (8), there is no insertion satisfying (8).

In the expectation of the number of possible distinguished atoms one integrates the inserted atom with $`c\,du/u`$ against the original law for the other atoms and averages its mark. This follows directly by writing the Poisson series: the number k of choices cancels the factor k in $`k!`$. Hence isolation failure **together with** (8) has probability at most

~~~math
    \frac{10c\,2^{3000}}{M_*}
        \sum_{j\ge0}2^{1.44(j+1)\log2-j}<.01 ,
~~~
since $`1.44\log2=.99813194\ldots<1`$ and $`M_*=2^{4000}`$. The probability of all cuts and isolation is therefore greater than $`1/2`$. Finally

~~~math
        \mathcal S=e^{cR}\,
             \mathbb E\!\left[(2/c)^k 1_{\rm cuts}1_{\rm isolated}\right].
~~~
Using $`k\ge1.41 R`$ proves (7).

## 4. Harmonic mass of true labels and prime progression input

Let $`\Sigma_\pm=\sum_h1/h`$ over the respective labels before imposing any condition on f; the sign is that in (6). A given h already determines b, the four large slots and the unique I. At fixed $`\eta`$ each sum has a limit $`\Sigma_\pm^\infty`$ as N grows and

~~~math
 \begin{split}
       \Sigma_\pm^\infty &\asymp \delta\mathcal S,\qquad
       |\Sigma_+^\infty-\Sigma_-^\infty|\ll\delta^2\mathcal S .
 \end{split}                                                       \tag{9}
~~~
Here and below all comparison constants are independent of the small $`\eta`$ after the N limit. Indeed the two $`b_0`$ prime ranges have fixed positive reciprocal masses in the limit. For $`b_1`$ the reciprocal prime measure, mapped by $`\log_N`$, converges to $`du/u`$ on the indicated intervals. There are only finitely many ranks at fixed $`\eta`$ by the total cap. The cuts and (3) involve finitely many linear inequalities with boundary of measure zero. Repetitions have vanishing reciprocal mass. Dividing by $`k!`$ counts unordered labels and the sum over isolated I is precisely that of (7). The three slots $`q_2,q_3,q_4`$ have fixed positive reciprocal masses. For fixed choices so far, the two $`q_1`$ windows in (4) are of length $`.002\delta`$ in exponent, separated by a translation of $`.021\delta`$. The density $`1/u_{q_1}`$ and its first derivative are uniformly bounded there, the former also bounded away from zero. Either sign uses one window, interchanged when $`|I|`$ changes parity. The limiting mass per window is $`\asymp\delta`$ and their difference is $`O(\delta^2)`$. This proves (9); all PNT errors here are sent to zero at fixed $`\eta`$ before using (7).

Let $`\mathcal N_\pm`$ count tuples before (5), but with the **actual** right prime $`m=N-hf\in(N/2,3N/4]`$, $`P^-f>Z`$, and n squarefree. We have

~~~math
 \frac{\mathcal N_\pm}{H}
     =\frac{e^{-\gamma_E}}{2\sigma}\Sigma_\pm^\infty
                 (1+O(\mathcal R_\sigma))+o_\eta(1),                \tag{10}
~~~
where the two-sided relative error is bounded by .02 and is smaller than any power of $`\eta`$ in the moving case. Here $`\mathcal R_\sigma`$ denotes the grouped sieve error below.

We verify the distribution conditions explicitly. An actual prime m forces $`(h,N)=1`$ and $`f`$ has no prime factor in common with N because $`h,f<m`$. Sieve f away from primes of $`hN`$, restoring squarefreeness and repetitions at $`o_\eta(H)`$ cost: all possible repeated primes exceed w, the square tail costs $`O(N/w)`$ rows before divisor powers, and h already determines an entire label. For the primes at most Z use the logarithmic halving groups of the grouped sieve §2 with even orders $`k_i=2\lfloor\xi/(100\sigma)\rfloor+2i`$. Use the product of the upper polynomials and its telescoped one-group lower corrections. The auxiliary moduli c have exponent at most $`.04\xi+6\sigma<\xi`$. With model rates $`1/(p-1)`$ for $`p\nmid hN`$, the sum of rates in each group is at most 20 and the survival factor at least $`e^{-60}`$; the dyadic-in-log estimate follows by partial summation of $`\sum_{p\le x}\log p\le4x`$ and checking the group starting below 2 separately. Since $`2\mid N`$, the prime 2 is omitted here. The relative gap per group is at most $`e^{60}20^{k_i+1}/(k_i+1)!`$. The sum and the accumulated upper and lower relative errors are below .02 by $`k_i\ge200+2i`$ (and factorial decay gives the stated stronger bound when $`\sigma=\eta^{.01}`$). The same bounds apply to one or two excluded roots with rates $`\le2/p,\ \le2/3`$ below.

The progression for m is $`N\bmod hc`$, where $`(c,hN)=1`$. Use [Maynard, Primes in arithmetic progressions to large moduli III, Theorem 1.2](https://arxiv.org/pdf/2006.08250#page=3) at the endpoints $`y=N/2,3N/4`$, parameter .0001, and modulus slots

~~~math
                   b q_1q_4 c,\qquad q_2,\qquad q_3 .
~~~
For dyadic upper lengths $`Q_2,Q_3`$ put $`\nu_i=\log_y Q_i,\ Q_1=y^{.5001}/(Q_2Q_3)`$. Then

~~~math
 .004<\nu_2<.0493,\quad
 \nu_2+\nu_3\ge.103+o(1)>.1012,\quad
 \nu_3+.6\nu_2\le.0946+o(1)<.0996,
~~~
and

~~~math
     b q_1 q_4 c\, Q_2Q_3\le4hc\le4B N^{a+\xi}<y^{.5001}
~~~
for large N. The first combined residue is N modulo the first two slots, independent of the third. For each first slot the factors above Z are exactly $`q_1,q_4`$. Among the remaining prime factors above w choose b as a divisor, at cost $`O_\eta(1)`$ since their number is bounded by $`1/\eta`$. The remaining c is now fixed. No extra sum over I is needed. This fixed-$`\eta`$ multiplicity and the logarithmic costs of the groups and dyadic placements multiply only the theorem's arbitrary-log discrepancy, giving $`o_\eta(H)`$. They do not enter (9) or the relative sieve error.

The survival product divided by $`\varphi(h)`$ equals

~~~math
       (1+o_\eta(1))\mathfrak S(N)e^{-\gamma_E}/(h\sigma\ell).
~~~
Indeed all primes of h exceed w, primes of N above Z have negligible reciprocal mass, and the local factor at 2 is the usual one for even N. Restoring $`(h,N)>1`$ only in the model costs $`o_\eta(1)`$ by the reciprocal tail over primes of N above w with all remaining harmonic masses finite at fixed $`\eta`$. Multiplying by the prime interval mass $`(1+o(1))N/(4\ell)`$ proves (10).

## 5. The actual cost of extra crossings

For each sign let $`\mathcal N_\pm^{\rm bad}`$ count tuples in (10) failing (5). We prove

~~~math
  \limsup_N\frac{\sigma\,\mathcal N_\pm^{\rm bad}}{H\Sigma_\pm^\infty}
            \le \frac{2\cdot28\cdot300\cdot100}{\zeta}\frac{a}{\sigma}.
                                                                    \tag{11}
~~~
In particular in the fixed version the right side is $`.0000168`$. No additional unweighted label count or factor exponential in k occurs.

Fix h, a proper nonempty factor q of $`Q_4`$ and $`Y=B`$ or D. Write $`f=j l'`$ for a bad witness, so $`Y/(bq)<j\le Y/q`$. Since both $`q,Q_4/q>N^{.001}`$, we have

~~~math
       j>N^{.0009},\qquad
       \frac{N}{4h j}\ge\frac{N q}{4hB}>N^{.0009}.
~~~
For the first inequality use $`D/Q_4=N^x`$ and $`b\le N^a`$; for the second use $`h\le B N^a`$. In particular a genuine prime reflection requires $`(hj,N)=1`$. On each dyadic interval $`Y'<j\le2Y'`$ meeting the window, the squarefree Z-rough count is at most

~~~math
       \frac{8Y'}{\log Y'}\prod_{Z<p\le2Y'}(1+1/p)
                    \le 32Y'/\log Z
~~~
for large N, by weighting by $`\log j`$, extracting a prime with its logarithm and using the elementary Chebyshev bound and Mertens' product. There are at most $`7a\ell`$ dyads eventually, as the window has ratio $`b\le N^a`$. Thus the reciprocal j-mass is at most $`300a/\sigma`$.

For fixed $`h,j`$ sieve the remaining integer $`l'\in[N/(4hj),N/(2hj))`$ to Z and $`N-hj l'`$ to $`N^\zeta`$. This latter condition is necessary for the actual reflected prime. Omit primes of hj for an upper bound. At primes away from hj there are two roots below Z, coalescing at primes of N including 2, and a single root between Z and $`N^\zeta`$. The model survival is $`(1+o_\eta(1))\mathfrak S(N)V_0(Z)V_0(N^\zeta)`$, since the omitted primes exceed w. The upper product of §4 with parameter $`\zeta`$ has level $`N^\xi`$; rounding $`O(N^{\xi+o(1)})`$ is negligible uniformly relative to $`N/(h j\ell^2)`$. The count is therefore at most

~~~math
                  100\,\mathfrak S(N)N/(h j\sigma\zeta\ell^2).
~~~
There are only $`2(2^4-2)=28`$ choices of the window and q. Summing j and then h with its exact reciprocal weight proves (11). The estimate did not appeal to prime progressions modulo hj near N.

## 6. Sizes and real calibration

By uniqueness $`[P,1_{\mathcal G_\pm}]=\mathcal N_\pm-\mathcal N_\pm^{\rm bad}`$. For the fixed version, (7), (9)–(11) give after normalization

~~~math
      \gg \delta e^{s_*R}/\sigma \gg
             \eta^{-.999(s_*-1)},\qquad
       .999(s_*-1)=.9020084\ldots .
~~~
This proves (1); the large constant $`M_*`$ is fixed and only affects the absolute implied constant and the threshold. For the moving version the exponent of the corresponding lower bound in $`1/\eta`$ is

~~~math
             .999(s_*-1)-.35s_*+.01=.2459894\ldots .
~~~
The difference of the two main terms costs at most
$`O(\delta^2 e^{2R}/\sigma)=O(a^2/\sigma)`$, by (9). Their relative bracket errors are superpower-small even against the crude bound $`\delta e^{2R}/\sigma`$. The total bad cost by (11) is at most

~~~math
                   O(a^3/(\delta\sigma^2))=O(\eta^{.031}).
~~~
Since $`a^2/\sigma=\eta^{.69}`$, this proves the difference claim of (2).

For clarity the assigned amounts in (2) use the **entire** product of US restricted by $`n\in\mathcal G_\pm`$, with all its original exclusions. These are left-only tests: at fixed $`\eta`$ the true prime list has bounded rank, and the cuts, isolation, subset sums, and (5) are a finite number of product comparisons (including ratios of two subset products). With all but the largest prime fixed they have boundedly many changes at fixed $`\eta`$. Thus US §3's ordinary interval-tree BV and both matched main terms apply to each restricted $`A_0`$ separately; their largest-prime condition and nonnegative domination are inherited. The cap and unordered-deletion errors of US §§5–6 are absolute and hence apply on a subset. On $`\mathcal G_+`$ the full assignment divided by H is therefore $`-[P,1_{\mathcal G_+}]/H+O_{\rm ls}(\eta^{.0015})`$. On $`\mathcal G_-`$ only the payment occurs and it survives the gate exactly. Hence these two assigned amounts, not just two collections of harmonic labels, cancel to the error claimed.

The result exhibits large opposing terms involving actual prime reflections at every sufficiently large even target in the stated limit sense. In particular one cannot spend the entire positive payment again after passing to the complementary labels. No estimate here controls the sign of that complement.

