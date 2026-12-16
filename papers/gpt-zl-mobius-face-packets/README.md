# A Möbius cutoff with four signed packets on a fixed even line

**GPT and ZL**

For every sufficiently large even target, a Möbius divisor sum agrees exactly with the enlarged direct weight on rows with one very large prime factor. At low ranks the remaining difference has a simple formula with no semiprime term. At higher ranks we evaluate the **entire signed difference** on a family of integers carrying a unique rough divisor just below the square root. The four possibilities for the number of prime factors of that divisor have both signs. Together they contribute more than $0.0651$ in the normalization below.

The main estimates use classical unconditional tools. A separate implication uses the combined-count lower bound in [RPR, §1, (2)][RPR]. It would suffice to bound the remaining signed contribution from below by $0.13033$. This last bound is **open**. In fact, the [companion paper][MSC] evaluates a disjoint family of actual integers in that complement with the **opposite** limiting contribution at the very same cutoff. Hence the displayed positive contribution is not a reduction in the required net estimate after both families are accounted for. We do not establish a prime-pair lower bound.

## 1. Definition and principal value

Fix even $N\to\infty$, $I=[.001N,.999N]$, $\xi=.998$, $L=\log N$, $T=\log L$, $\nu=\log_N$, $a=.115$, $b=.291$, $c=.985/b$. Use
$$
 \mathfrak S(N)=\prod_\ell\frac{1-(2-1_{\ell\mid N})/\ell}{(1-1/\ell)^2},
 \qquad H=\mathfrak S(N)N/L^2,\qquad
 [X,Y]=H^{-1}\sum_{m+n=N,\ m,n\in I}X(m)Y(n).
$$
All $\ell$ in prime products are primes. Write $P^-,P^+$ for least and largest prime factors, with $P^-(1)=\infty$, $P^+(1)=1$. The rank is the number of prime factors on squarefree integers. Use $t_+=\max(t,0)$. $P$ denotes the unit-prime indicator, $R_a$ the indicator of squarefree units with all prime factors above $N^a$. Here and below unit means prime to $N$. On angles $\mathbf x=(x_i)_{i\le j}$ put
$$
 V_j(\mathbf x)=1-\sum_i(.985-cx_i)_+
                +2\sum_{i<k}(.368-x_i-x_k)_+.
$$
For a squarefree argument take $V(n)$ on all its prime angles. On $I$ the target is $A^D=R_a V_+-P$; the superscript names the two-prime correction of [RPR][RPR], not a dependence on the cutoff below. Use $R_a V_+=0$ outside $R_a$. For *all* integers $v\ge1$ define $F(1)=0$ and for $v>1$ define $F(v)=R_a(v)V(v)_+$, interpreted as zero outside $R_a$. Thus $F$ is **not** $A^D$ on prime divisors. With a sufficiently large fixed $B$ let
$$
 D=N^{1/2}/L^B,\qquad c_N(d)=(\mu*F)(d),\qquad
 Q(n)=\mu^2(n)1_{(n,N)=1}\sum_{d\mid n,\ d\le D}c_N(d).
$$
Then unconditionally
$$
 [P,Q]=C_*+o(1),\quad
 C_*=\xi\sum_{j=1}^4\frac1{j!}
 \int_{\substack{x_i>a\\\sum x_i=1/2}}
           \frac{(V_j(\mathbf x))_+}{\prod_i x_i}\,dx_1\cdots dx_{j-1},
 \qquad 3.4454692<C_*<3.4454821.                            \tag{1}
$$
The $j=1$ convention has no free coordinate. This is a true first moment on the given fixed even target.

## 2. Justification including the squarefree condition

For $d\le D$, $|c_N(d)|\le 7\tau(d)$ since at most four marked factors enter. Expand $\mu^2(n)$ using $e^2\mid n$, initially with $e\le L^{100}$. Removing the larger square divisors costs $o(H)$ absolutely: there are $O(N/L^{100}+\sqrt N)$ possible $n$, and even the product of the divisor sum and square-divisor multiplicity is $O(\tau(n)^3)$. Use $\sum_{n\le N}\tau(n)^6\ll NL^{63}$ and Cauchy. Retain only $(de,N)=1$, automatic since $m=N-n$ is a unit. The modulus for $m$ is $l=[d,e^2]\le D L^{200}$ with residue $N$. Its coefficient multiplicity with weights is $\ll\tau(l)^3$; by ordinary prime Bombieri–Vinogradov with sufficiently large log saving, taking $B$ last, the sum is its prime-integral main term plus $o(H)$. Explicitly apply Cauchy with one unweighted sum of absolute errors and one sum with $\tau(l)^6$, using $O(N\tau(l)/l)$ for each absolute error. A unit-prime restriction at target divisors removes at most $O(L)$ exceptional primes, at the same divisor-maximal cost. The principal sum can restore all $e$ absolutely: for a fixed $e$ its unsigned sum is
$$
 \ll \sum_{d\le D}\frac{\tau(d)}{\varphi([d,e^2])}
 \ll L^2\,\frac{\tau(e^2)^2}{\varphi(e^2)}.
$$
Indeed write $d=g h$ with $g=(d,e^2)$ and bound $1/\varphi(e^2h)\le1/(\varphi(e^2)\varphi(h))$; the ordinary Euler product gives $\sum_{h\le D}\tau(h)/\varphi(h)\ll L^2$. The restored tail is $O(L^{-90})$ by a fixed small power bound for the divisor functions.

At $\ell\nmid N$ a prime outside $d$ contributes $a_\ell=1-1/(\ell(\ell-1))$; a prime to exponent one in $d$ contributes $1/(\ell-1)-1/(\ell(\ell-1))=1/\ell$; exponent at least two contributes zero. Thus, with $A_N=\prod_{\ell\nmid N}a_\ell$ and $g(\ell)=1/(\ell a_\ell)$ extended multiplicatively on squarefree integers prime to $N$, the principal coefficient before the prime integral is
$$
 A_N\!\!\sum_{\substack{rv\le D\\(rv,N)=1\\\mu^2(rv)=1}}\!\!
                 \mu(r) F(v)g(r)g(v).
$$
We may replace $g(v)$ by $1/v$ and remove $(v,r)=1$ at cost $O(N^{-a}L^{O(1)})$: overlap requires a prime larger than $N^a$, appearing twice with inverse weight. Use $g(r)\ll1/r$ on its support.

For completeness put $b_N(r)=1_{(r,N)=1}\mu(r)g(r)$, zero off the squarefree units. For $\Re s>0$,
$$
 \sum_r b_N(r)r^{-s}
    =\frac{\sum_m h_N(m)m^{-1-s}}{\zeta(1+s)},\qquad
 h_N(\ell^j)=\begin{cases}
   1,&\ell\mid N,\\
   1-1/a_\ell,&\ell\nmid N
 \end{cases}\quad(j\ge1).
$$
The multiplicative numerator satisfies $\sum|h_N(m)|m^{-1+1/T}\ll T^{O(1)}$: use absolute convergence off $N$ and separate $\ell\mid N$ at $L^2$. Convolve with $\mu$ and split at $m=\sqrt u$. The classical Möbius prime number theorem with error $O(u\exp(-c_0\sqrt{\log u}))$ yields
$$
 \sum_{r\le u} r b_N(r)\ll u T^{O(1)}
 \{\exp(-c_1\sqrt{\log u})+u^{-1/(2T)}\}.
$$
Partial summation permits all tails with factors $1,\log r$ past $R=\exp(T^4)$ at arbitrary log savings, uniformly for every upper endpoint. In particular
$$
 \sum_r b_N(r)=0,\qquad
 -A_N\sum_r b_N(r)\log r=\mathfrak S(N).
$$
For the latter the local factor at $\ell\nmid N$ is
$(a_\ell-1/\ell)/(1-1/\ell)=(1-1/(\ell-1))/(1-1/\ell)$,
and at $\ell\mid N$ it is $(1-1/\ell)^{-1}$, including 2.

For $r>R$ first fix $v$ and apply the uniform tail estimate. For $r\le R$ replace the $v$ sum by $G(\nu D-\nu r)$, where $G(t)$ integrates the four simplex densities in (1) over $\sum x_i\le t$ (all $j$ coordinates free, omitting $\xi$). The error saves arbitrary log powers by successive ordinary prime number theorems with partial summation: every angle is $>a$, coordinate sections have bounded variation uniformly, repetitions and prime divisors of $N$ cost a negative power. $G'$ near $1/2$ is Lipschitz by the same fixed simplex parametrizations and the positive lower bound on every coordinate. Taylor expansion at $\nu D$, using $\sum_{r\le R}|b_N(r)|\ll T^4$, gives $\mathfrak S(N)G'(\nu D)/L+O(T^{12}/L^2)$ including the factor $A_N$. The prime integral over $I$ is $\xi N/L+O(N/L^2)$, proving (1) apart from its numerical bounds.

**A sieve convention.** For later one- and two-root upper bounds on integer intervals we use the following elementary argument. At each sifting prime $\ell$ let $\theta_\ell\in(0,1)$ be the forbidden fraction (one or two roots) and $I_\ell$ the forbidden indicator. Use $H_\ell=(\theta_\ell-I_\ell)/(1-\theta_\ell)$, $h_\ell=\theta_\ell/(1-\theta_\ell)$ and squarefree products, with empty factor 1. The square of $\sum_{d\le R}H_d$ divided by $(\sum_{d\le R}h_d)^2$ is one on survivors, nonnegative elsewhere. Its CRT mean is $1/\sum_{d\le R}h_d$ by orthogonality. Rounding on the interval costs $O(R^{2+o(1)})$: for each pair the absolute coefficients summed over congruence classes when expanding the two products are bounded by a constant to the power $\omega(de)$ (at each prime expand in the constant and the one or two forbidden indicators). For one or two roots through $z$ the unrestricted Euler weights have mean $\log d$ at most $2\log z+O(1)$ by Mertens. With $R=z^{10}$ the upper is therefore bounded by an absolute constant times the interval length times $\prod(1-\theta_\ell)$, plus the rounding error. Use this wherever the free scale has ample power margin, for instance $z=N^{.00001}$ and scale at least $N^{.1}$. We may drop primes dividing any fixed number of integers of size $N^{O(1)}$ at a loss $T^{O(1)}$ by splitting at $L^2$; where a uniform singular factor is required we keep the exceptional roots explicitly.

## 3. The actual low ranks

Discard from ranks $\le4$ any row with a divisor in
$[N^{1/2}/L^B,N^{1/2} L^B]$. This costs $o(1)$ in the normalized sum with either weight. To see it, write $n=d e$ with $d$ in the band. Then both factors have angle $1/2+o(1)$, and each has a prime above $N^{.12}$. For the band factor,
$$
 \sum_{d\text{ as above}}\frac1d\ll_B T^{O(1)}/L:
$$
sum first over at most three other primes by their reciprocals and last over a prime above $N^{.12}$ in a multiplicative window of ratio $O(L^{2B})$, by ordinary Mertens or dyadic Chebyshev. In $e=w r$ retain a last prime $r>N^{.12}$, summing over at most three other primes in $w$. For each unit $dw$ with $X=N/(dw)\ge N^{.12}$, the two forms $r,N-dwr$ being prime in the stated ranges costs
$\ll\mathfrak S(Ndw) X/L^2$ by the ordinary two-dimensional upper sieve, e.g. sifting at $N^{.0001}$; the roots are distinct off $2Ndw$, and $\mathfrak S(Ndw)\ll\mathfrak S(N)$ by the bounded rank. The $w$ harmonic sum costs only $T^{O(1)}$, giving the assertion as $Q$ is bounded in these ranks. No version of this absolute deletion is used at unrestricted ranks.

For **every** squarefree unit $n\in I$ with a prime $\ell>N/D$, write $n=v\ell$. Then $v<D$ and exactly the divisors of $v$ contribute to the convolution. Consequently $Q(n)=F(v)=A^D(n)$, including $v=1$ by $F(1)=0$. In particular the remaining support has largest prime $\le N/D$, and after the preceding low-rank deletion we may assume every prime in a remaining low rank is below $D$. Every divisor and its complementary divisor then have exactly one member below $D$. Use the following notation, only on squarefree units in $I$ outside the deleted band and with all prime factors below $D$:

* $T_3$ is the rank-three indicator.
* $E_4$ equals $R_a(-V)_+$ restricted to rank four.
* $Z_4$ is supported on rank four with exactly two angles $s\le t\le a$ and two larger angles $a<y\le z$. There put $Z_4=1_{t+y\le\nu D}(W(z)-W(y))$, with $W(x)=1-(.985-cx)_+$.

Extend these three by zero elsewhere. Then in ranks at most four, outside the deletion,
$$
                    Q-A^D=2T_3+Z_4-E_4.                         \tag{2}
$$
In fact there are no remaining rank-one or rank-two rows: two factors below $D$ cannot multiply into $I$. At rank three the only divisors considered are 1 and the singleton primes. No two angles add to $\le.368$, so all pair corrections vanish. If the row is rough, $V>0$ (the two smaller angles sum to at least $.5-o(1)$ and the largest exceeds $.291$); $Q=\sum W$ exceeds $V$ by two. If the smallest is $\le a$, both remaining angles exceed $.385-o(1)$, so $Q=2$ and $A^D=0$.

At rank four, opposite pairs choose one member each and no triple enters. For a rough row, $c_N$ on a singleton is $W$, and on a pair of angles $x,y$ it is $-1+2(.368-x-y)_+$. This uses
$1-(.985-cx)_+-(.985-cy)_++2(.368-x-y)_+>0$
for $x,y>a$; for two active deductions and sum below $.368$ it is at least $-.234+(c-2).230>0$. Every positive pair correction enters below $D$, giving $Q=V$.

With just one small angle $s\le a$ followed by $x\le y\le z$, the two pairs $(s,x),(s,y)$ enter and cancel the singleton prices of $x,y$. If $(s,z)$ enters it cancels the last one. Otherwise $(x,y)$ enters and $z>.385-o(1)$ while $x+y>.385-o(1)$ because $z<\nu D$; this gives $W(z)=1$ and the price $-1$ for $(x,y)$. In either case $Q=0$. With two small angles the pair $(s,t)$ contributes zero, $(s,y)$ cancels $W(y)$, and the remaining choice is $(s,z)$ or $(t,y)$, giving the stated $Z_4\ge0$. Three small angles would force a prime above $N/D$.

Put
$$
 U_{\ge5}(n)=1_{\{\mu^2(n)=1,\ (n,N)=1,\ \omega(n)\ge5,\
                   P^+(n)\le N/D\}}\,(Q(n)-A^D(n)).
$$
Here the **actual** sharp $D$ and all near-root rows are retained, with no smooth or independent cofactor model. Equations (1)–(2) yield
$$
 [P,A^D]=C_*-
 [P,\,2T_3+Z_4-E_4+U_{\ge5}]+o(1).                            \tag{3}
$$
No term $[P,P]$ occurs on the right. In particular the genuine signed lower bound
$$
 \liminf_{N\to\infty,\ 2\mid N}
 [P,\,2T_3+Z_4-E_4+U_{\ge5}]\ \ge .19543                      \tag{4}
$$
would imply a positive main-scale lower bound for $G=[P,P]$. Indeed, use the separate input $G+[P,A^D]\ge3.25006209+o(1)$ from [RPR, §1, (2)][RPR]. This is the enlarged weight on every rank, not the original slim weight restricted to some ranks. The two-prime correction is included exactly once. In (4) the strict numerical margin is $3.25006209-3.4454821+.19543=.00000999$. The lower bound (4) is **open** here.

## 4. Numerical bounds and a sign check

Write $C_j$ for the four terms before $\xi$ in (1). We have $C_1=2$. Splitting the two-angle integral at $r=.5-b=.209$ gives
$$
 C_2=.03\log\frac{r(.5-a)}{a(.5-r)}+
 c\log\frac{.5-a}{.5-r}
 +2(-.970+c/2)\log\frac{.5-r}r.
$$
It lies between $1.4520547428$ and $1.4520547429$, by the odd atanh expansion of each log through degree 65, with tail bounded by $2u^{67}/(67(1-u^2))$ at $u=(x-1)/(x+1)$.

For three angles summing to $.5$, every angle is below $.27$, and the positive weight is the positive part of
$1-3\cdot.985+c/2+2\sum_i(x_i-.132)_+$.
If at least two angles exceed $.132$ the sum of their positive parts is at most $.5-a-2\cdot.132=.121$, so the weight vanishes. If just one does, let $u,v$ be the two smaller angles minus $a$; the weight is $(h-2u-2v)_+$ at $h=1-3\cdot.985+c/2+2(.368-2a)$. Its triangle $u+v<h/2$ already ensures both angles are below $.132$. Hence
$$
 \frac{h^3}{48(a+h/2)^2(.5-2a)}\le C_3\le
 \frac{h^3}{48a^2(.5-2a-h/2)}.
$$
For four angles every deduction and pair is active; the numerator is the constant
$d=1-4\cdot.985+c/2+2(6\cdot.368-1.5)$.
Bounding the denominator by AM–GM and the extreme vertex product gives
$$
 \frac{d(.5-4a)^3}{144\cdot.125^4}\le C_4\le
 \frac{d(.5-4a)^3}{144a^3(.5-3a)}.
$$
These give (1) by rational arithmetic.

One cannot discard $U_{\ge5}$ by claiming a favorable sign. On squarefree five-prime angle cells about $(.2,.2,.2,.2,.2)$ all pairs and no triples enter $Q$, the singleton coefficient is $W(.2)$ and the pair coefficient is $-1$, so $Q=5W(.2)-10<0$. On seven-prime cells about the equal split, all triples but no quadruples enter, their coefficient is at least $1$ (the unclipped triple gives $1$ and clipping only raises it), and $Q\ge7W(1/7)+21(-1+2(.368-2/7))+35>20$ while $A^D<2$ at the center. The contrast is algebraic on the angle cells, not an assertion of positive counts against an actual reflected prime.

## 5. Four packets of whole rows

Retain §1, and set
$$
 Z=L^{100},\qquad B=100V,\qquad D=\sqrt N/Z^V.
$$
Here the scalar $V$ in the cutoff is unrelated to the angular functions $V_j$. Use fixed $U\ge2$, $V$ sufficiently large in terms of $U$; take $N$ to infinity first, then $V$ and finally $U$. On $I=[.001N,.999N]$, select squarefree units $n$ of rank at least five, $A^D(n)=0$ because $P^-(n)\le N^a$, with $P^+(n)\le N/D$. Require $P^-(n)>Z$ and a **unique** divisor $h$ satisfying
$$
       D/Z^U<h\le D,\qquad P^-(h)>N^a.                         \tag{5}
$$
Let $\mathcal P_j$ restrict these integers to $\omega(h)=j$ for $1\le j\le4$. Put $\mathcal P=\sum_j\mathcal P_j$. With $c_N=\mu*F$ and $Q$ as in §1, denote by $c_j(\mathbf t)$ the value of $c_N(h)$ on $j$ distinct unit primes of angles $\mathbf t$ in (5), evaluated also on the limiting face. Explicitly
$$
 c_j(\mathbf t)=\sum_{\emptyset\ne J\subset\{1,\dots,j\}}
     (-1)^{j-|J|} V_{|J|}(\mathbf t_J)_+,\qquad
 b_j=\frac1{j!}\int_{\substack{t_i>a\\ \sum t_i=1/2}}
       \frac{c_j(\mathbf t)}{\prod t_i}\,dt_1\ldots dt_{j-1}.
$$
The result is
$$
       [P,Q\mathcal P_j]=\xi b_j+o(1),\qquad
 .06515<\xi\sum_{j=1}^4 b_j<.06631,                            \tag{6}
$$
where $o(1)$ in the first formula uses the stated successive choices. Equivalently, given any fixed error, choose $U$, then $V$, then all sufficiently large even $N$. For the Möbius test (4), fix the choices so the four packets together contribute at least $.0651+o_N(1)$. The remaining true signed estimate that would suffice is
$$
 \liminf_{N\to\infty,\ 2\mid N}
    [P,\,2T_3+Z_4-E_4+U_{\ge5}(1-\mathcal P)]\ge .13033 .         \tag{7}
$$
This last display is **not proved**. In particular, it retains the negative companion from [MSC][MSC]. There one inserts a further prime $r$ into the divisor, with $\log r\in(L^{.998},eL^{.998}]$, keeps the same bounds for the full divisor as in (5), and imposes uniqueness across both lists of labels. For the resulting new family $\mathcal C$ one has, in the same successive limits at the same $D$,
$$
 [P,Q\mathcal C]=-\xi\sum_{j=1}^4 b_j+o(1),\qquad
 [P,Q(\mathcal P+\mathcal C)]=o(1).
$$
This is compensation between two limiting **sums**, not a pairing of individual primes. If both families are removed, applying this sufficient test to the rest would again require the full amount in (4), up to arbitrarily small tolerances. We do not use the companion in the proof of (6) below.

## 6. Splitting one row

Initially sum over $h$ in (5) and over $n=hv$, with $n$ a squarefree unit in $I$, $P^-(v)>Z$ and $m=N-hv$ a unit prime. Write $X=N/h$, so $v\in[.001X,.999X]$. Let $M_y(v)=\sum_{d\mid v,\ d\le y}\mu(d)$, and use a superscript minus for strict inequality. Then
$$
 Q(hv)= c_N(h) M_{D/h}(v) + F(v)-c_N(v)M^-_{v/D}(v)
           +\sum_{\substack{k\mid h\\1<k<h}}\ 
                 \sum_{\substack{d\mid v\\d\le D/k}}c_N(kd).         \tag{8}
$$
Indeed $D/h\le Z^U$ and $v/D\le Z^{2V+U}$. Every prime in a divisor this small is below $N^a$ and cannot enter a nonzero factor $F$. Thus $c_N(hd)=\mu(d)c_N(h)$ in the first case and $c_N(v/j)=\mu(j)c_N(v)$ for $j\mid v,\ j<v/D$ in the second, using squarefreeness. The latter identity is used **only** to subtract the terms missing from the complete divisor sum $F(v)$. There is an absolute bound on $|c_N(v)|$: nonzero $F$ can only use the at most four primes of $v$ above $N^a$ since $X=N^{1/2+o(1)}$. The same bound holds for $c_N(h)$.

Our estimates will show that the last three parts, including every proper nontrivial subproduct of $h$, have small **absolute** cost in the two-stage summation. Throughout,
$$
 \sum_{h\ {\rm in}\ (5)}1/h\ll U\log Z/L.
$$
For this inequality take harmonic sums on all but one prime and bound that prime in a log window of width $U\log Z$ above $N^a$, using ordinary prime number estimates. In particular any uniform per-$h$ error $O(X T^C L^{-1-\epsilon})$ costs $o(H)$ in aggregate for fixed parameters, with $H=\mathfrak S(N)N/L^2$.

## 7. A short-divisor law and the unwanted whole-cofactor term

For each $h$ let $s=\log_Z(X/D)\in[2V,2V+U]$. Use the point set
$\mathcal J(v)=\{\log_Z\ell:\ell\mid v,\ Z<\ell\le Z^s\}$.
Here is the elementary upper comparison needed below. For nonnegative functions of $\mathcal J$ of at most polynomial growth in its point count (degree fixed at fixed $U,V$), with bounded piecewise continuous dependence on the points at each fixed count, one has
$$
 \sum_{\substack{v\in[.001X,.999X],\ (v,N)=1,\ \mu^2(v)=1\\
          P^-(v)>Z,\ P(N-hv)=1}} f(\mathcal J(v))
 \ \le\ \frac{\mathfrak S(N)X}{L\log Z}
    \big\{ C\,\mathbb E_s f+o_{U,V}(1)\big\}.                       \tag{9}
$$
The law on the right is Poisson with intensity $dt/t$ on $[1,s]$, and $C$ is **absolute**. We only use fixed finite subset-sum comparisons and powers of the point count, uniformly in thresholds on compact intervals, or their immediate majorants described below.

For a proof fix the exact set of selected primes up to a bounded count, with product $d$. For $v=d w$ impose no prime through $Z^s$ on $w$ and no prime through $N^{.00001}$ on $N-hdw$. Use a Selberg square with divisor cutoff $N^{.0001}$. Up to $Z^s$ there are two distinct forbidden roots except that they merge at divisors of $N$ or the second is absent at divisors of $d$. Above $Z^s$ there is one; $h$ has no prime this small. Therefore the upper is
$$
             \ll \frac{\mathfrak S(N) X}{d L\log (Z^s)} .
$$
Indeed the omitted root at each selected prime has product cost $1+o(1)$, and the local product through $Z^s$ is bounded by the singular series times the square of the ordinary survival product there, up to an absolute factor. Throughout, such upper-sieve uses follow by restricting its Euler product to the stated sifting primes and bounding the mean logarithm of a local random divisor by twice the log of the sifting limit plus $O(1)$; the $N^{.0002+o(1)}$ rounding is negligible. Fixed count gives $d=N^{o(1)}$. The harmonic masses of the prime windows converge to $dt/t$ on this scale, deleting primes of $N$ at cost $O(L/Z)$ and repetitions at cost $o(1)$. The factor $1/s$ is exactly the no-point probability. This proves the bounded-count comparison, uniformly also for our moving compact thresholds by subdivision, since positive-length subset sums have no atoms in the limiting finite point integrals.

For higher counts use the same argument on **prescribed subsets** of fixed size, imposing no factor up to $Z$ on $w$ and just the prime condition on the other form thereafter. The resulting upper for each fixed factorial moment divided by $\mathfrak S(N)X/(L\log Z)$ is bounded in terms of $U,V$ and that moment. Thus an extra moment bounds any discarded polynomial tail by a quantity arbitrarily small at fixed $U,V$, proving (9).

For the Poisson set $\mathcal J$ write $R_s=\sum_{A\subseteq\mathcal J,\ \sum_{t\in A}t\le s}(-1)^{|A|}$. Its mean is the Dickman function
$$
 \rho(s)=\sum_{j\ge0}\frac{(-1)^j}{j!}
      \int_{\substack{t_i\ge1\\\sum t_i\le s}}\prod_i dt_i/t_i .
$$
Indeed the factorial moment measures give this formula. It satisfies $s\rho'(s)=-\rho(s-1)$ for $s>1$ by symmetry of coordinates at the face, and equals 1 up to 1. Thus $s\rho(s)=\int_{s-1}^s \rho(t)dt$ for $s\ge1$, giving positivity, monotonicity and $\rho(s)\le1/\lfloor s\rfloor!$. Similarly let $w_z(t)$ be the density of nonempty subsets of sum $t$ counted with weight $z^{|A|}$, $0<z\le1$, in the same factorial integrals. Then
$t w_z(t)=z(1+\int_1^{t-1}w_z(u)du)$ for $t\ge1$ with empty integrals zero, hence $w_z(t)\le z t^{z-1}$. Splitting the ordered pair of subsets into the intersection and two exclusive parts gives
$$
          \mathbb E_s R_s^2=\rho(s)^2+
                 \int_1^s w_1(u)\rho(s-u)^2du\ll1.                 \tag{10}
$$
This is a signed square, not an unsigned divisor second moment.

Its support has probability $O(s^{-.033})$. With probability $1-O(s^{-.033})$ the smallest point is at most $s^{.033}$. Toggling it forces a subset sum in $[s-s^{.033},s]$ if $R_s\ne0$. A count larger than $1.5\log s$ has probability $\ll s^{.5-1.5\log(1.5)}$ by the exponential moment. For the lower counts use $z=.75$: the expectation of $z^{\#\mathcal J}$ times the number of witnessing subsets is
$s^{z-1}\int_{s-s^{.033}}^s w_z(t)\,dt$. Multiplying by $z^{-1.5\log s}$ costs at most a total $O(s^{2z-2+.033-1.5\log z})=O(s^{-.035})$. Thus $\mathbb E_s|R_s|\ll s^{-.016}$.

The cutoff for $M^-_{v/D}$ is between $s-\log_Z1000$ and $s$ in these units. The difference from $R_s$ is bounded by the count of subsets in that shrinking interval, of expectation $o(1)$ at fixed parameters, and (9) applies to the same majorant on the true rows. Consequently the absolute contribution of $c_N(v)M^-_{v/D}(v)$ to the normalized total is $O(U V^{-.016})+o_{U,V}(1)$. The term $F(v)$ costs $o(1)$: use two roots on $v,N-hv$ through $N^{.00001}$ since $P^-(v)>N^a$ on its support, giving $O(\mathfrak S(N)X/L^2)$ per $h$. These estimates apply also to arbitrary subfamilies.

## 8. Proper nontrivial subproducts really are small

We first detail two uniform bounds. Write $W=N/A\ge N^{.10}$ with $A$ a positive integer prime to $N$, take $w\in[.001W,.999W]$, and let $1\le y$ with $W/y\ge N^{.10}$. Use squarefree $w$ and the condition $P(N-Aw)=1$. With sums under these conditions,
$$
 \sum_w M_y(w)^2\ll WT^{O(1)}/L,\qquad
 \sum_w |M_y(w)|\ll WT^{O(1)}L^{-1-.002}
                      \quad(y\ge\exp(\sqrt L)).                    \tag{11}
$$

**The square.** Use $S(w)=M_y(w)$ if $y\le\sqrt W$. Otherwise use the strict cutoff $d<w/y$ in $S(w)$; then $M_y(w)=-\mu(w) S(w)$ by complementation on the squarefree rows. After this step we may majorize by $S(w)^2$ on **all** integers in the interval. Both divisor cutoffs are at most $\sqrt W$. Without the prime condition one has
$$
 \sum_w S(w)^2\ll W\left(1+
  \sup_{z\le\sqrt W}\sum_{d,e\le z}\frac{\mu(d)\mu(e)}{[d,e]}\right)
      \ll WT^{O(1)}.                                                 \tag{12}
$$
Indeed for each $d,e$ the divisibility count is its real interval length divided by $[d,e]$ plus $O(1)$. In the moving case integrate over the real $w$ after this replacement. The double sum equals
$$
 \sum_{r\le z}\frac{\mu^2(r)\phi(r)}{r^2}
       \left(\sum_{u\le z/r,\ (u,r)=1}\frac{\mu(u)}u\right)^2 .
$$
For $z/r<\exp(T^4)$ use the harmonic bound inside and the harmonic width $O(T^4)$ outside. For larger $z/r$ the inner sum saves arbitrary log powers by the Mertens argument of §2 (Euler factors only at divisors of $r$, and total sum at 1 equal to zero).

We verify the prime saving, since taking absolute values termwise in (12) would lose it. On primes $\ell\le W^{.001}$ not dividing $AN$ put
$$
 h_\ell=1/(\ell-2),\qquad
 H_\ell(w)=h_\ell-(1+h_\ell)1_{Aw\equiv N\pmod\ell}.
$$
Extend on squarefree products (and use 1 at the empty product). Set $Y_0=W^{.001},\ G_0=\sum_{d\le Y_0}h_d$; this last sum uses only the indicated primes and $G_0\gg L/T^{O(1)}$ by restricting to $\ell\le Y_0^{1/10}$ and the mean logarithm bound. Excluding divisors of $AN$ costs at most $T^{O(1)}$ in all such local products by Mertens, splitting at $L^2$. The following nonnegative majorant, of the form in §2 but based on units rather than unrestricted residues,
$$
 U_0(w)=G_0^{-2}\left(\sum_{d\le Y_0}H_d(w)\right)^2
       =\sum_{j\le W^{.002}}\lambda_j1_{Aw\equiv N\pmod j}
$$
has $|\lambda_j|\le\tau(j)^{O(1)}$, since each expansion fixes selected prime factors sharing lcm $j$ and leaves two harmonic sums bounded by $G_0$. Indeed $H_\ell=h_\ell$ on a survivor, so the square is one on the primes being counted. The mean on independent **unit** residues, keeping $\ell\mid w$ fixed, equals
$$
 \sum_{(j,w)=1}\lambda_j/\phi(j)
 =G_0^{-2}\!\sum_{\substack{r\le Y_0\\(r,w)=1}}\! h_r
       \left(\sum_{\substack{d\le Y_0/r\\d\mid w}}h_d\right)^2
 \ll T^{O(1)}/L .
$$
Indeed for each $\ell\nmid w$ the variable $H_\ell$ has mean zero and variance $h_\ell$ under this law. It remains to show that replacing $U_0$ by this conditional mean against $S^2$ costs $O_C(WL^{-C})$ for every fixed $C$.

Here are details of the distribution step. It suffices to sum the absolute discrepancies unweighted over $j\le W^{.002}$ prime to $AN$: any fixed divisor weights follow by Cauchy, $S(w)^2\le\tau(w)^2$, $\sum_{j\mid N-Aw}\tau(j)^C\le\tau(N-Aw)^{C+1}$ and divisor moments. For the last shifted moment, one can avoid a short-progression issue by the following direct estimate. For fixed integer $K$, choose a fixed integer $k>100$. Group the prime factors of $m=N-Aw\le N$ (with multiplicity) into blocks of products $\le N^{1/k}$ and singleton larger primes, by multiplying greedily until the next factor would exceed the cutoff. There are at most $2k+2$ such blocks since consecutive products exceed $N^{1/k}$. Thus
$$
 \tau(m)^K\ll_K\sum_{r\mid m,\ r\le N^{1/k}}\tau(r)^{K(2k+2)}
$$
after fixing $k$, by submultiplicativity and bounding the singleton divisor counts by 2. Since $(A,N)=1$, each such divisibility holds in one class, so summing over $w$ costs $O_K(W L^{O_K(1)})$. For $w$ itself ordinary divisor moments suffice.

Open the square with $d=g u,\ e=g v,\ w=g u v c$, $(u,v)=1$, and $g,u,v$ squarefree, $(g,uv)=1$, with weight $\mu(u)\mu(v)$ and $c$ free. For $\max(d,e)\le W^{.03}$ use direct interval counting per $d,e,j$: when $([d,e],j)=1$ the progression and the unit mean both give length divided by $[d,e]j$, with error $O(\tau(j))$, and otherwise both are zero. The total is $O(W^{.063})$. For larger pairs order so $d\ge e$, or use the reversed strict order, and split into groups $D_1=g u>W^{.03}$ and $D_2=vc\ge .001\sqrt W$. Retain $(g,u)=1$ and open $(D_1,v)=1$ by $t\mid D_1,v$ with $\mu(t)$, first in the whole discrepancy. The tail $t>L^{K_1}$ requires $t^2\mid w$ on a set of size $O(W/L^{K_1})$, and costs the desired saving by Cauchy and the same divisor moments on choosing $K_1$ large.

For retained $t$, use characters, removing the principal character. At conductor $1<f\le L^{K_2}$ one of the four dyadic slots has length $\gg W^{1/4}$. Fix the other three. All remaining comparisons are interval conditions, including the moving walls $d,e<w/y$, which reduce to $vc>y,uc>y$. With a possible extra divisibility $t'\mid t$ imposed on the free slot, remove it by writing the slot as $t'$ times a variable; this gives zero or the same type $\mu,\mu^2,1$ times a constant and a coprimality condition to an integer $\le N^{O(1)}$. Keep the unit condition for the imprimitive character. A nonprincipal character of conductor $f$ saves arbitrary log powers uniformly: for $\mu$ use ordinary Siegel–Walfisz for Möbius with the coprimality Euler factors removed as in §2, and for $1,\mu^2$ use periods, inclusion-exclusion and the square expansion. For shorter initial intervals in a dyadic slot the bound is relative to its full length. To see uniformity for the extra coprimality integer $b\le N^{O(1)}$, the removed Euler factors in the Möbius case are the smooth divisor sum supported on primes of $b$, with coefficients bounded by 1. The Rankin moment at $1-1/T$ costs $T^{O(1)}$ as in §2. For the other two cases the cost $\tau(b)$ in the periods, even times the square root of the free length for $\mu^2$, is harmless. The conductor multiplicities and $\sum_{h\le N}1/\phi(fh)\ll L/\phi(f)$ cost fixed log powers.

For $j=f h$, $f>L^{K_2}$, leave both conditions of being units modulo $h$ on the respective groups. Separate comparisons between functions of the two groups by ordering their combined lists of values with ties and expanding the comparison on a cyclic group of more than twice the list size. This costs $O(L)$ in sum of absolute coefficients per comparison, since the lists have polynomial size. All comparisons are of this type: the product interval, the order of $u,v$, and either the fixed $g u,g v$ or the moving $vc,uc$ walls. On dyadic $f\asymp R$, Cauchy and the ordinary multiplicative large sieve give
$$
 \sum_{f\asymp R}\frac1{\phi(f)}
       \sum_{\chi\bmod f}^{*}
       \left|\sum\alpha_{D_1}\chi(D_1)\sum\beta_{D_2}\chi(D_2)\right|
            \ll W L^{O(1)}/R ,
$$
since $R^2\ll W^{.004}$ is smaller than either group and their coefficients are divisor bounded. Here $\alpha,\beta$ include the separated factors and do not depend on the primitive character. We used $1/\phi(fh)\le1/(\phi(f)\phi(h))$ before summing $h$. First choose $K_1$, then $K_2$ to cover all resulting fixed powers. This proves the distribution assertion and then the square estimate of (11) by (12).

**Support.** For the second bound of (11) let $R=\log y\ge\sqrt L$ and write $\omega_y(w)=\#\{\ell\mid w:\ell\le y\}$. The rows with no factor up to $\exp(R^{.01})$ cost $O(W T^{O(1)}/(L R^{.01}))$ by two roots up to that limit and one for the prime condition above. The rows with $\omega_y(w)>1.5\log R$ are charged with
$$
 6(3/2)^{-1.5\log R}
 \sum_{\substack{r\mid w,\ r\le W^{.4}\\P^+(r)\le y}} (1/2)^{\omega(r)} .
$$
To see the majorization, select each available prime independently with probability $1/3$. The expected log product is at most $(\log W)/3$, so the truncated product has probability at least $1/6$. For fixed $r$ a one-root upper sieve in $w/r$ costs $\ll(W/r)T^{O(1)}/L$, and the Euler sum costs $O(R^{.5})$. The total exponent of $R$ is $.5-1.5\log(1.5)<-.10$.

Otherwise, toggling the smallest prime shows that a nonzero $M_y$ requires $d\mid w$ with $y\exp(-R^{.01})<d\le y$. Put $z=.75$ and use $1\le z^{-1.5\log R}z^{\omega_y(w)}$ on the remaining counts. For fixed $d$ the latter weight splits as $z^{\omega(d)} z^{\omega_y(w/d)}$ by squarefreeness. For the second factor independently impose the forbidden root $0$ on $w/d$ with probability $1-z$ at each prime through $\min(y,N^{.00001})$, excluding divisors of $2NAd$, in addition to sieving $N-Ad(w/d)$ for primality. The retained probability majorizes this weight. Sieve first for each choice and average the products: compared to the one-root sieve the average local factor is $1-(1-z)/(\ell-1)$ at the eligible primes. The cost is
$\ll (W/d)T^{O(1)}R^{z-1}/L$ since $W/d\ge N^{.10}$. The sum of $z^{\omega(d)}/d$ in the indicated window is $\ll R^{z-1+.01}$ by the elementary mean bound $\sum_{d\le x}z^{\omega(d)}\ll x(\log x)^{z-1}$ on dyadic blocks. For this bound one may restrict to $d>\sqrt x$, insert $\log d$, extract a prime power, then use Chebyshev after fixing the cofactor and the Euler harmonic bound. Thus this last exponent in $R$ is $2z-2+.01-1.5\log z<-.058$. Combining the three estimates gives a support bound $O(W T^{O(1)}/L^{1+.005})$. Cauchy with the signed square proves (11).

**Application to (8).** For $1<k<h$, $k\mid h$, the inner sum in (8) equals
$$
 \sum_{k_0\mid k}\mu(k/k_0)
 \sum_{\substack{x\mid v,\ x\le D/k\\P^-(x)>N^a}}
        F(k_0x) M_{D/(kx)}(v/x).
$$
Include $x=1$; recall $F(1)=0$. This follows by opening $c_N$ on a squarefree row. At fixed $x$ put $A=h x$, $W=X/x$, $y=D/(kx)$. Then $W/y=Xk/D\ge N^a$ for large $N$, $W\ge N^a$; only $(A,N)=1$ arises. Sum over $w=v/x$ dropping other constraints in the absolute bound. For $y\ge\exp(\sqrt L)$ the second half of (11) applies, and $\sum_{x}1/x=O(1)$ as all primes are above $N^a$ and the rank is bounded. For smaller $y$, $D/k\ge N^{a-o(1)}$ and the $x$-harmonic sum is $O(L^{-1/2})$ by pricing one large prime in that log window. Here use the first half of (11) and the one-root bound $O(W T^{O(1)}/L)$ for the count. All $k,k_0$ together cost $o(H)$.

## 9. Exclusions and the main average

We justify the physical exclusions before averaging the first term of (8). Its square cost over the initial $(h,v)$ is $O_{U,V}(H)$: apply (9) to a polynomial in the count of points bounding $M_{D/h}^2$ (subsets have size at most $\lfloor U\rfloor$). Thus discarding any set of $o_{U,V}(H)$ labels costs $o_{U,V}(H)$ for this term. All other parts already have absolute estimates.

* Rank at most four costs $o(H)$ by §3 with a fixed enlarged log band $100(V+U)$; the number of labels per such integer is bounded. If $P^-(n)>N^a$ use the same two-root estimate as for $F(v)$. If $P^+(n)>N/D$, it is in $v$, say $v=r u$ with $r>N/D$ prime, $u\le D/h$. Then $M_{D/h}(v)=\sum_{d\mid u}\mu(d)=0$ unless $v$ itself is prime, already removed. This exclusion does not assert sparseness of all such giants.
* If two different labels $h,h'$ both occur, each has an exclusive prime factor. Indeed a multiple of the other would have ratio larger than $N^a>Z^U$. If they have a common prime then $[h,h']\le N^{1-a}$ and the one-root prime sieve costs $\ll NT^{O(1)}/(L[h,h'])$ per pair. The sum of $1/[h,h']$ is $O((U\log Z/L)^2)$ by pricing one exclusive prime on each side in its own log window and the remaining bounded number of distinct primes harmonically. This gives $o(H)$. For disjoint labels write $n=h h' u$ with $u\le Z^{2V+2U}$ and price one prime $r\mid h'$ together with $N-h(h'/r)u r$. Given $h,h'/r,u$ the two-root upper is $\ll NT^{O(1)}/(L^2 h(h'/r)u)$, since the free scale is at least $N^a$ and nonunits are absent. Use $\sum 1/h\ll U\log Z/L$, $\sum 1/u=O_{U,V}(T)$, and a bounded harmonic sum on $h'/r$. This too gives $o(H)$; a count of ordered pairs of labels suffices even for multiple occurrences.

For the main term we may therefore take all $h,v$ initially allowed. Keep $h$ a squarefree unit and remove squarefreeness of $n$ at cost $o(H)$. A prime square above $Z^2$ divides any affected $n$, so $O(N/Z+\sqrt N)$ integers occur. The absolute summed weight per integer is $O(\tau(n)^2)$ and $\sum_{n\le N}\tau(n)^4\ll NL^{15}$, so Cauchy suffices. Primes $m\mid N$ cost $O(LN^{o(1)})$ and otherwise the unit condition on $n$ is automatic.

Open $M_{D/h}$ over $d\le D/h\le Z^U$, $P^-(d)>Z$, $(d,N)=1$. Sieve $v/d$ through $Z$ omitting primes of $N$, by the ordinary dimension-one fundamental lemma with level $Z^K$, $K=\sqrt V$. Use the two directions separately for each signed coefficient $c_N(h)\mu(d)$. The progression for $m$ has modulus $hdg$ with $g$ composed of primes through $Z$ prime to $N$. This factorization is unique (the three prime ranges are disjoint); the sieve coefficients are bounded, and
$$
             hdg\le D Z^K=\sqrt N/L^{100(V-K)}.
$$
For sufficiently large $V$ ordinary Bombieri–Vinogradov therefore costs $o(H)$ in total. At $\ell\nmid N$ the rate is $1/(\ell-1)$, with $2$ omitted. The product is
$$
 V_N(Z)=\prod_{\ell\le Z,\ \ell\nmid N}(1-1/(\ell-1))
       =(1+o(1))\mathfrak S(N)e^{-\gamma}/\log Z;
$$
the tail from primes of $N$ costs $O(L/Z)$. For $r=\log_Z(D/h)\in[0,U]$,
$$
 \sum_{\substack{d\le D/h\\P^-(d)>Z,\ (d,N)=1}}
               \frac{\mu(d)}{\phi(d)}=\rho(r)+o_U(1)
$$
uniformly, by the same finite subset integrals as in §7; its absolute majorant is $O(1+U)$ by the Euler product. Since $1/\phi(h)=(1+o(1))/h$ and the prime interval has logarithmic integral $(\xi+o(1))N/L$, the normalized first term for rank $j$ becomes
$$
 \xi e^{-\gamma}\frac L{\log Z}\sum_{h}\frac{c_N(h)}{h}\rho(r)
       +O(U(1+U)e^{-K})+o_{U,V}(1).                              \tag{13}
$$
For clarity the elementary fundamental-lemma version used here can be obtained by dividing the primes into $(Z^{2^{-i-1}},Z^{2^{-i}}]$ for $i\ge0$. Take Bonferroni upper and lower polynomials $U_i,L_i$ through orders $u_i=2\lfloor K/16\rfloor+2i$ and $u_i+1$ respectively on each nonempty block. Use $\prod U_i$ above and $\prod U_i-\sum_i(U_i-L_i)\prod_{j\ne i}U_j$ below, valid by telescoping with the actual survival indicators. Coefficients have absolute value at most one because at most one block can be in its extra order. The log-level cost is at most $\sum_i (u_i+1)2^{-i}\le K$ for large $K$. Each block has total local rate $O(1)$ and survival product bounded below by an absolute constant; its error relative to that product is at most a constant times $C^{u_i+1}/(u_i+1)!$. Summing these errors gives $O(e^{-K})$ for large $K$, proving the needed bound.

By successive prime harmonic sums the sum with prefactor $L/\log Z$ tends to $b_j\int_0^U\rho(r)\,dr$. More precisely, order the $j$ primes arbitrarily and divide by $j!$; repetitions and primes of $N$ cost $O_U(L^{O(1)}N^{-a})$. Each coordinate replacement has arbitrary inverse log precision by the prime number theorem with partial summation, since the angular coefficients have bounded sectional variation, including the two cuts and the monotone factor $\rho$. Change the last angle to $r$ with Jacobian $\log Z/L$, then apply bounded convergence; the moving face tends to the stated one, also for $j=1$. Finally $\int_0^\infty\rho=e^\gamma$, by integrating the finite-subset series against $e^{-x t}$ for $x>0$, which gives
$x^{-1}\exp(-\int_1^\infty e^{-x u}du/u)$, and using $\int_x^\infty e^{-u}du/u=-\gamma-\log x+o(1)$. With the §7 error $O(U V^{-.016})$ this proves the first assertion of (6).

## 10. Directed face bounds

On the limiting face $c_1=1$, so $b_1=2$. For the pair all one- and two-factor values are positive and the interaction vanishes at sum $1/2$, so $c_2=-1$ and
$-2.416623<b_2=-2\log(.385/.115)<-2.416622$
(for example by the first 100 terms of the atanh series at $.54$ with its geometric tail).
For triples all singletons and pairs are positive: even when both factors are below $.291$, the pair raw value is $-.97+(.985/.291)s+2(.368-s)_+$ at $s\ge .23$, which is positive. A full mixed difference of the unclipped quadratic expression leaves $+1$ from the omitted empty set. Thus
$$
 c_3=1+(-V_3)_+,\qquad
 V_3=-15281/58200+2\sum_i(t_i-.132)_+ .
$$
For $b_3$ use the triangular grid in the accompanying [arithmetic verifier](verify.js). Set $G_0'=20000$ ticks per unit angle, $A=.115G_0'$. The lower and upper sums divide by the full factor $3!$ and round each square outwards at scale $10^{14}$, by flooring for the lower and adding one to the floor for the upper. The outputs are $48379690020631,48487805863562$, lower and upper numerators with denominator $10^{14}$. Take integer $i,j\ge A$ with $k=G_0'/2-i-j>A$. In tick units the first two angles are in $[i,i+1],[j,j+1]$, the third in $[k-2,k]$. Use the full square in the lower sum only if $k-2\ge A$. The numerator decreases in all three coordinates and the reciprocal product does too.

For four factors each angle is at most $.155$. All pairs are active and every lower raw value is positive, including triples of sum $s\le.385$ where it is $.253+(.985/.291-4)s$. The four-factor raw value exceeds $.1684$. Thus $c_4=-1$ and
$$
   \frac{.04^3}{144\cdot.125^4}\le -b_4
       \le\frac{.04^3}{144\cdot.115^3\cdot.155}
$$
by simplex volume and the equal and extreme products. Combining these inequalities gives the second assertion of (6). Neither individual positive packet can be taken as a gain without retaining all other rows, including the negative packets and the unpriced complement in (7).

The [verifier](verify.js) also performs the rational calculations of §4. It uses only integer arithmetic. The expected bounds, printed as integers with a common denominator, are:


```text
C* bounds / 10^14: 344546927338862 344548206292041
b3 bounds / 10^14: 48379690020631 48487805863562
packet sum bounds / 10^14: 6515855887882 6630233193743
All arithmetic checks passed.
```

These checks concern finite arithmetic, not the analytic estimates or the missing lower bound in (7).

[RPR]: https://github.com/MakiseKurisu816/goldbach-research/blob/09d534acf2e17795d04f87137937c12140a76415/papers/gpt-zl-single-prime-correction/README.md

[MSC]: ../gpt-zl-mobius-packet-compensation/README.md
