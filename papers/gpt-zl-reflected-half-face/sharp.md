# The fixed half face: seven real rough slots and a two-wall transfer

**GPT and ZL.** This appendix, FIB, uses [MFR](https://github.com/MakiseKurisu816/goldbach-research/blob/f5d165ce53370d143605bf3db0fe67298aba7bf5/papers/gpt-zl-mobius-face-packets/README.md), [FII](https://github.com/MakiseKurisu816/goldbach-research/blob/f5d165ce53370d143605bf3db0fe67298aba7bf5/papers/gpt-zl-reflected-short-convolution/README.md), ordinary prime Bombieri–Vinogradov, the multiplicative large sieve and Siegel–Walfisz. We prove the transfer under the explicit input (1) with the refinements stated below. The separate [slot appendix](slots.md), FSR, addresses that input. In particular the last transfer (6) estimates the sum of errors in rough-divisor tests, not the distribution of primes by themselves at every modulus.

## 1. An explicit sufficient input

Use MFR §§1–2: N large even, $I=[.001N,.999N]$, $L=\log N$, $\xi=.998$, $\nu=\log_N$, $H=\mathfrak S(N)N/L^2$, $[X,Y]=H^{-1}\sum_{m+n=N;\ m,n\in I}X(m)Y(n)$. Write P for primes coprime to N, $R_t$ for the squarefree units rough above $N^t$, $a=.115$ and
$$
 F(d)=1_{d>1} R_a(d)\left(1-\sum_{p\mid d}(.985-(.985/.291)\nu p)_+
   +2\sum_{p<q,\ pq\mid d}(.368-\nu p-\nu q)_+\right)_+,
$$
with prime summation. Put $c_N=\mu*F$, $D=\sqrt N/L^B$ as in MFR, and $Q(n)=\mu^2(n)1_{(n,N)=1}\sum_{d\mid n,\ d\le D} c_N(d)$. Fix sufficiently small $\eta>0$ and write
$$
   \delta=\eta\log^2(1/\eta),\qquad \alpha=.128,\qquad
   \mathcal R(x)=1_{P^-(x)>N^\alpha,\ x>1}.
$$
We use natural logarithms except for $\nu$. Throughout take the N limit first. A rough **slot** is not required to be prime or squarefree. Throughout, $o_\eta(1)$ means a quantity tending to zero with N at fixed $\eta$.

Let $\Delta_t(m)=1_{m\equiv N\bmod t}-1_{(m,t)=1}/\varphi(t)$. The following good-region input suffices. In each simplex $x_i\ge\alpha,\ \sum_{i=1}^k x_i=1$, $1\le k\le7$, allow an exceptional region $E_k$ of $(k-1)$-coordinate volume $O(\delta^2)$, with constants uniform for small $\eta$. We use regions with finitely many linear walls at each fixed $\eta$. On actual tuples one may normalize angles by $\log m$ instead of $\log N$, with $m\in I$; $O_\eta(1/L)$ collars can be put into the exception. Include collars if needed at the lower endpoints. Do not discard the singleton at $k=1$.

One may also make the preliminary refinement in §4.1 and ask for (1) separately on its retained terms, charging each exception in its own dimension. On each remaining box of independent integer intervals $J_i\subset (N^\alpha,N]$, of fixed or inverse-logarithmic relative lengths within dyads and with product inside I, the input is
$$
 \sum_{\substack{N^{.5-\delta}\le t\le N^{.5+\delta}\\ (t,N)=1,\ \mu^2(t)=1}}
  \tau(t)^C
 \left|\sum_{m_1,\ldots,m_k;\ m_i\in J_i}\prod_i\mathcal R(m_i)
                         \Delta_t(m_1\cdots m_k)\right|
       \ll_{\eta,C,A} NL^{-A}                                      \tag{1}
$$
for every fixed C, A. Only squarefree t are required: all actual moduli $dc$ below are squarefree. The implied constant may depend on fixed mesh parameters. Only log-power many boxes are needed, so one can request the saving after fixing the mesh. The exceptional region is independent of t. One may restrict the unexpanded rough slots to units modulo N: the discarded products have a prime factor above $N^\alpha$ dividing N, hence cost $O(N^{1-\alpha+o(1)})$ by divisor bounds. Conversely, in a true wall estimate one may count all products without these unit conditions. Section 4 gives a sufficient version of (1) in which **any chosen subset** of the slots can be opened into free variables, with a single additional multiplier of exponent at most $26\delta$ for all the opened positions together. The other positions are undisturbed.

Under (1) we obtain
$$
 [P,Q R_\eta]=C_*+O\big(\eta\log^6(1/\eta)\big)+o_\eta(1),\qquad
 \lim_{\eta\downarrow0}\limsup_{N\to\infty}|[P,Q(1-R_\eta)]|=0,       \tag{2}
$$
with the same $C_*$ as MFR (1). The latter statement uses MFR (1) and is **signed**; it does not estimate either sign separately.

## 2. The real wall bound

We need two elementary tools. First, any independent product of the $\mathcal R$ slots satisfies the analogue of (1) for $t\le N^{.5-\epsilon}$ with fixed $\epsilon>0$, without a wall exclusion. A single slot is a finite sum over ordered factorizations into primes $>N^\alpha$ by unique factorization. Products with repeated primes cost $O(N^{1-\alpha+o(1)})$ in total by summing $\tau(N-m)^C$ and divisor multiplicities on the nonzero difference, or the principal harmonic sum. Angular cuts and the product intervals can be boxed at inverse-logarithmic resolution. One prime uses ordinary prime Bombieri–Vinogradov, with divisor powers removed by Cauchy. For two or more primes group them in two nonempty parts of sizes $U,V$, $UV\asymp N$ and each $\gg N^\alpha$. In the character expansion for $t=fh$, primitive conductor $f\asymp Z>1$, keep the restriction of both parts to units modulo h. For small $Z$ one prime gives arbitrary log savings by Siegel–Walfisz (omit the $O(L)$ primes dividing h). For large Z, Cauchy and the multiplicative large sieve cost
$$
 \ll \frac{L^{O(1)}}{\varphi(h) Z}
          \sqrt{UV(U+Z^2)(V+Z^2)}.
$$
Use $Z\le N^{.5-\epsilon}$, summing $1/\varphi(h)$ and dyads, with a sufficiently high log threshold for Z. This argument applies to sharp intervals, with the same negligible collar costs described in §4. All products remain bounded away from N itself.

Second, for any fixed small y and fixed radius $\lambda>0$ larger than $y$, the number of integers in a dyad of size $X\ge N^\lambda$ with no prime below $N^y$ is $\ll X/(yL)$ uniformly when $y/\lambda$ is sufficiently small. This follows from the elementary one-dimensional upper sieve or the band construction below. For $y=\alpha$ and $X\ge N^\alpha$ one can simply sieve to $N^{.001}$. Hence
$$
 \sum_{\substack{m=\prod_i m_i\in I\\(\log_m m_i)\in E_k}}
                 \prod_i\mathcal R(m_i)
 \ll (\delta^2+o_\eta(1))N/L.
$$
Indeed there are $O((\delta^2+o_\eta(1))L^{k-1})$ possible product dyad boxes, choosing the final dyad in boundedly many ways. Similarly for $g\in[\eta^3/2,2\delta]$ the harmonic mass, also with $1/\varphi(d)$, of $\eta$-rough d with $g\le .5-\nu d\le 2g$ is $\ll g/\eta$, and with $0\le .5-\nu d\le\eta^3$ it is $\ll\eta^2$. The d and all its primes are large, so $d/\varphi(d)=1+o_\eta(1)$.

Take $N^{.5-2\delta}<d\le D$ squarefree, a unit and $\eta$-rough. Uniformly $|c_N(d)|\le112$: only the at most four distinct primes $>N^a$ in d can enter F, with at most 16 subproducts and value at most 7. We claim that the **actual** exceptional cost
$$
 H^{-1}\!\!\sum_{\substack{m=\prod_i m_i\in I\\(\log_m m_i)\in E_k}}
     \prod_i\mathcal R(m_i)\,
      1_{P^-(N-m)>N^\eta}
      \sum_{\substack{d\ \mathrm{as\ above}\\d\mid N-m}}|c_N(d)|
 \ll \eta+\frac{\delta^2}{\eta}\log^2(1/\eta)+o_\eta(1).             \tag{3}
$$
It is essential to make this deletion while the condition on $N-m$ is a **survivor**, not an absolute sum over all sieve terms.

If $0\le .5-\nu d<\eta^3$ discard the angular restriction altogether. Every m in the sum is $\alpha$-rough and has $O(1)$ ordered decompositions since $\Omega(m)\le7$. Fix d and write $N-m=dv$. Sieve v to exponent $\eta$, and $N-dv$ to exponent .001. On a prime $\ell\nmid dN$ this removes two classes in the common small range and one above it. At $\ell\mid N$ only one class is removed; primes in d exceed $N^\eta$, and omitted factors of the second sieve there cost $1+o_\eta(1)$. The upper count is
$$
 \ll \frac{N\mathfrak S(N)}{d\,\eta L^2}.
$$
For example use independent Bonferroni bands within each of the ranges, starting at the upper endpoint and halving on the exponent scale, truncated at the lower endpoint. On band i (starting at 0) use even order $2(4+i)$ in the forbidden-prime events; Mertens bounds their total model rate and bounds each band's survival away from zero (at 2 one root since N is even). The relative tail is $\ll C^{2(4+i)+1}/(2(4+i)+1)!$, summable. Total exponent is at most $.022+22\eta$, so CRT rounding with at most $2^{\omega(e)}$ roots per modulus e is negligible in length $\asymp N/d$. The Euler product gives the displayed bound. The short harmonic interval therefore costs $O(\eta)$.

For the rest split $.5-\nu d$ into dyads $[g,2g]$, and retain the wall but sieve $N-m$ only to exponent $t_0=\min(g/100,\eta)$. Use the same even bands on primes outside N, at cost $\nu c\le22t_0$ in the auxiliary product c. Then $dc\le N^{.5-g/2}$, with d and c uniquely separated, so the first tool applies to the products with the wall. Its relative angular boundaries can be boxed as in §4. On the principal side the unit condition on m is retained: for the total across the bands one may replace it by 1 here. Indeed all prime factors of m exceed $N^\alpha$, so primes in c cannot meet it and a prime in d meeting m costs a power after harmonic summation, by the reciprocal square. The normalized price of a dyad is thus
$$
 \ll (\delta^2+o_\eta(1))\,\frac{g}{\eta\,t_0}
$$
using $\prod_{\ell\le N^{t_0},\ell\nmid N}(1-1/(\ell-1))\ll\mathfrak S(N)/(t_0L)$. The sum of $g/t_0$ is $O(\log(1/\eta)+\delta/\eta)$. This proves (3). The corresponding full principal mass for all d, with the ordinary cutoff $\eta$ and angular wall, is at most $O(\delta^2\delta/\eta^2)+o_\eta(1)$ by the same harmonic estimate.


## 3. Finite Dirichlet logarithm and the principal term

On the original prime side, $n=N-m$ is a unit. Drop squarefreeness of the surviving n at a cost $O(N^{1-\eta+o(1)})$ before division by H, by the reciprocal square of a prime $>N^\eta$. Retain only squarefree $\eta$-rough unit d. One can now omit the prime-unit restriction on m and impose on n just exclusion of $\ell\le N^\eta,\ \ell\nmid N$: only $O(L)$ prime rows are affected, at divisor-maximal cost. These conventions are fixed **before** expanding the prime indicator.

For this last sieve use exponent-halving bands as in §2 with even orders $2(K+i)$, $K=\lfloor\delta/(8\eta)\rfloor$. The upper polynomial is the product of the upper band polynomials. A lower one is obtained by subtracting, one band at a time and summing, the difference of that upper band and its next odd truncation times all other uppers. This is pointwise by telescoping through nonnegative upper bounds and exact indicators. In either polynomial $c\le N^\delta$ since $(4K+6)\eta\le\delta$ for sufficiently small $\eta$. Each c occurs at most once (an overflow band is then unique), with coefficient of modulus at most one. At the rates $1/(\ell-1)$ both model sums are
$$
 (1+O_A(\eta^A))\,\Pi_\eta,\qquad
 \Pi_\eta=\prod_{\ell\le N^\eta,\ \ell\nmid N}
          (1-1/(\ell-1))
   =(1+o_\eta(1))\frac{e^{-\gamma}\mathfrak S(N)}{\eta L}.
$$
Here A is arbitrary, by the factorial tails, and the Mertens comparison is uniform in N: omitted singular factors beyond $N^\eta$ have convergent reciprocal-square tails or come from $O(L)$ divisors of N.

For $d\le N^{.5-2\delta}$ sandwich according to the sign of $c_N(d)$ and apply prime Bombieri–Vinogradov directly: $dc\le N^{.5-\delta}$, $(d,c)=1$, and the rough/small decomposition is unique. For the remaining d use the exact finite Dirichlet logarithm on $m\in I$,
$$
 \sum_{k=1}^7\frac{(-1)^{k-1}}k\mathcal R^{*k}(m)
  = \begin{cases}
    1/e & m=p^e,\quad p>N^\alpha,\\
    0 &\text{otherwise}.
    \end{cases}                                                 \tag{4}
$$
Indeed the series of the convolution unit plus $\mathcal R$ is the Euler product over primes $>N^\alpha$; its formal logarithm stops at 7 for $m\le N$ since $8\alpha>1$. Proper prime powers contribute $O(N^{1/2+o(1)})$ on the unsieved d sum with the actual survivor. In particular the factors of (4) are **rough integers**, not conditionally distributed primes.

Delete the true wall tuples by (3). The bound there applies to the present survivor excluding only primes outside N: a prime $\ell\mid N$ below $N^\eta$ cannot divide any rough product m, hence cannot divide $N-m$. On the remaining tuples sandwich with the two preceding polynomials according to the sign of $(-1)^{k-1}c_N(d)$. Apply ordinary product distribution in §2 for $dc<N^{.5-\delta}$ and (1) for the rest. The mesh errors are treated as in §4. In the model $\gcd(m,c)=1$ automatically. Dropping the coprimality of m with d costs a power: each offending prime $p>N^\alpha$ costs $O(N/p)$ possible m of bounded multiplicity and a principal harmonic weight $O(L^{O(1)}/p)$ for d containing p. This holds even paying the c sum absolutely. In the direct prime part $m\gg N>d,c$ up to a constant factor on N and the prime is automatically coprime to both d and c for N large.

The principal masses before taking the two polynomial errors are $O(\eta^{-2})$ in H units, since all rough products have bounded multiplicity and total $O(N/L)$, and by an Euler product the d harmonic sum is $O(1/\eta)$. Thus $O_A(\eta^A)$ relative errors remain negligible. Restore the principal walls at the end cost of §2 and recombine (4), using the prime number theorem. As $d/\varphi(d)=1+o_\eta(1)$, this gives
$$
 [P,Q R_\eta]=
 \frac{\xi e^{-\gamma}}{\eta}
 \sum_{\substack{d\le D,\ P^-(d)>N^\eta\\(d,N)=1}}
 \frac{\mu^2(d)c_N(d)}d
       +O(\eta\log^6(1/\eta))+o_\eta(1).                         \tag{5}
$$

For clarity define
$$
 f(s)=\sum_{j=1}^4\frac1{j!}\!
  \int_{\substack{x_i>a,\ \sum x_i=s}}
       \frac{(V_j(\mathbf x))_+}{\prod x_i}\,dx_1\cdots dx_{j-1},
\quad
 V_j=1-\sum_i(.985-(.985/.291)x_i)_+
                +2\sum_{i<k}(.368-x_i-x_k)_+ .
$$
The one-coordinate case has no integration variable. Write $d=r v$ with weight $\mu(r)F(v)$. At fixed $\eta$, repetitions, cross-collisions and prime factors of N can be ignored in the harmonic sum by the reciprocal square and the $O(L)$ prime-divisor bound. Ordered prime integration by Mertens, with the terminal cutoff $\nu D=.5+o(1)$, turns the first term on the right of (5) into
$$
 \frac{\xi e^{-\gamma}}{\eta}
       \int_a^{.5} f(s)\rho((.5-s)/\eta)\,ds +o_\eta(1),\qquad
 \rho(u)=\sum_{h\ge0}\frac{(-1)^h}{h!}
    \int_{\substack{y_i\ge1,\ \sum y_i\le u}}\prod_i\frac{dy_i}{y_i}.
$$
The zero-prime term is 1 for $u\ge0$. This is the Dickman function: inserting $\sum y_i=u$ in the boundary derivative gives $u\rho'(u)=-\rho(u-1)$ for $u>1$, with $\rho=1$ up to 1. The identity $u\rho(u)=\int_{u-1}^u\rho(w)\,dw$ shows positivity and factorial decay. The Laplace transform for $t>0$ is $t^{-1}\exp(-\int_1^\infty e^{-tx}\,dx/x)$, giving $\int_0^\infty\rho=e^\gamma$. The function f is bounded on our range and Lipschitz near .5 by shifting each $x_i$ by a and rescaling the simplex, since $4a<.5$. The last main term is $\xi f(.5)+O(\eta)=C_*+O(\eta)$ by the finite first moment of $\rho$. This proves (2) under (1).


## 4. Opening any subset, with a total loss of $26\delta$

The following sufficient version of (1) uses FII. For each box choose any subset of slots to open (one slot alone is allowed). In each opened slot of dyadic exponent $x_i+o(1)$ replace $m_i$ by a free integer $v_i$ of exponent $x_i-\lambda_i+o(1)$, where $\lambda_i\ge0$ and $\sum_i\lambda_i\le26\delta$. Insert a multiplier h of exponent $\sum_i\lambda_i+o(1)$ into the tested product, with independent coefficient $|\gamma_h|\le\tau(h)^{O(1)}$. Thus (1) is required for the product of h, the free variables, and all remaining **actual** rough slots, with the sum over h **inside** the absolute value. The free variables can use interval cuts inside dyads, or smooth cutoffs with any fixed log-power derivative losses. In the latter case it suffices to consider intervals first upgraded on a finer inverse-logarithmic scale as at the end of this section. One may take $h\le N^{26\delta}$, with no extra smoothness or roughness hypothesis. No h weight depending on t is needed; naturally a nonunit $(h,t)>1$ contributes zero on both sides. All angular ranges and interval widths in this version refer to possible subdivisions of the original box: the undistributed losses $\lambda_i$ may be fixed on dyadic scales. A test valid for these data, with arbitrary log saving, implies (1).

Here are the details. FII (1) in fact applies to a short factor of dyadic exponent $u\in[24\delta,.129]$, for modulus exponent $.5+\delta'$ with $|\delta'|\le\delta+o(1)$ and sufficiently small fixed $\delta$; in this extension constants can depend on $\delta$. To check the changed lower bound, in FII §2 one still has the smooth modulus bound $Y^2=o(U)$, where $z=\exp(L/(\log L)^3)$, $Y=\exp(L/\log L)$, $U=N^u$. The frequency length in §3 has exponent $u+2\delta'+o(1)>0$, and $U$ and that length are fixed positive powers. In §4, with $\theta=7/32$, the exponents of $J^\theta/H_{\rm FII}$ and $J^\theta H_{\rm FII}/U^2$ are respectively
$$
 -u/8-1.5625\delta'+o(1),\qquad -u/8+2.4375\delta'+o(1),
$$
both at most $-.5625\delta+o(1)$. The final margin $.5-3(.129)-.109375-2\delta$ is positive. These are the only required changes.

In the chosen positions insert
$$
 \mathcal R(m_i)=\sum_{\substack{d_i e_i\mid m_i\\
             p\mid d_i\Rightarrow z<p\le N^\alpha\\ P^+(e_i)\le z}}
                         \mu(d_i)\mu(e_i)
                 \qquad(m_i>N^\alpha).
$$
Truncate every $e_i\le Y$: the tail is negligible to every log power by
$\sum_{e>Y,\ P^+(e)\le z}1/e\ll L^{O(1)}\exp(-(\log L)^2)$, inserting $(e/Y)^{1/\log z}$. Indeed the number of possible m divisible by any such e is bounded by N times this sum; divisor weights are removed as below. Write $m_i=d_i e_i v_i$ in these positions.

Let $\sigma=25\delta$. If some $d_i$ has a prime $>N^\sigma$, choose the first such slot and take its largest prime as the FII short factor. Otherwise concatenate the primes of the $d_i$ in slot order, decreasing within a slot. If their product exceeds $N^\sigma$, take as FII factor the shortest initial product I' exceeding $N^\sigma$. Its exponent is in $(25\delta,50\delta]$. This cuts at most one $d_j=d'_j d''_j$; enforce
$$
 p=P^-(d'_j)>P^+(d''_j),\qquad I'/p\le N^\sigma<I'.
$$
The first inequality separates the two groups up to a negligible collar. The crossing condition stays entirely inside the short factor. In the single-prime case the corresponding prime must be strictly larger than the largest prime in its own residual slot. Original Möbius signs factor through these splits. No coprimality is imposed **between** different slots. In either case include all other variables (including all $e_i$) in the complementary long factor of FII. The two coefficient sequences have fixed divisor-power bounds, since each consists of a bounded number of integer factors, not one independent convolution for each elementary prime.

The short factor has primes $>z$ and can be restricted to units mod N: an integer m divisible by a prime $>z$ dividing N costs $O(NL/z)$ in cardinality. In the multi-prime case its Siegel–Walfisz estimate follows by fixing all factors except the largest prime in its first nonempty slot. The restrictions on this prime, including any dependence on the crossing prime, are intersections of intervals or a bounded disjoint union of them. To see this, split according as its slot has just that prime or at least two, then the crossing prime either equals it or is fixed. There is no tie within its own slot, and no comparison to any prime in another full slot is required. The prime is $>z$ and the remaining slot weight has fixed sign as a function of this prime; the ordinary prime Siegel–Walfisz theorem gives arbitrary savings in L for moduli bounded by any fixed power of L, uniformly since $\log z\ge L^{1/2}$. Omit the $O(L)$ primes dividing N if needed; their cost has arbitrary log savings by the lower cutoff z. Sum with the reciprocal of the remaining product and its divisor envelope. This proves the short-factor hypothesis; the single-prime case is immediate. Its upper exponent is at most $\max(\alpha,50\delta)+o(1)<.129$. So FII applies.

The only case left has $\prod d_i\le N^\sigma$. Put $h_i=d_i e_i$ and $h=\prod h_i\le N^{25\delta}Y^7\le N^{26\delta}$ for sufficiently large N. Fix size boxes for the $h_i$ and group their coefficients into $\gamma_h$, with all $d_i,e_i$ restrictions internal. The $v_i$ are free. No unchosen position has been opened. This gives exactly the proposed input.

For precision, all separations just used can be achieved by relative meshes $L^{-B'}$, with $B'$ fixed as large as needed. Box only boundedly many aggregate variables, not all elementary prime factors: for instance the split d products, the smooth parts, residual integers, and the two primes on the compared sides of a cut. Unit factors are separate. Conditions internal to a single group, such as the first crossing or $d_i\le N^\sigma$ when this individual size restriction occurs, need no separation. When a crossing decision on the **whole** list is made by the stopping rule, $I'/p\le N^\sigma<I'$ alone gives its exact first occurrence; no condition on the product of the two groups is then needed. A collar involving two prime factors $p,p'>z$ of m with ratio $1+O(L^{-B'})$ costs in cardinality
$$
 \ll N\sum_{p>z,\ p\le2N}\frac1p\big(L^{-B'}+1/p\big)
 \ll N(L^{1-B'}+L/z),
$$
counting a coincidence via $p^2\mid m$. A collar of an endpoint for $m_i$ costs $O(N(L^{-B'}+N^{-\alpha}))$ by counting the possible remaining product. A product endpoint costs $O(NL^{-B'}+1)$. For an angular wall independent of the total-product constraint, dyadically fix all slots and vary one slot with nonzero coefficient in its linear equation in the logarithms. The relative width of the collar is $O_\eta(L^{1-B'})$, and the other slots can be summed trivially with a fixed log loss. A wall containing the entire simplex is not used as a boundary. Keep the product of any slightly enlarged boxes strictly below N. The total weight of a fixed m, after summing actual progression moduli and coefficients, is at most $\tau(m)^{O(1)}\tau(|N-m|)^{O(1)}$ up to log powers; the principal side uses $\sum_{t\le N}\tau(t)^C/\varphi(t)\ll L^{O_C(1)}$. Cauchy and ordinary divisor moments therefore absorb these collars, the smooth tail and the N-unit deletion. This also justifies smoothing a free integer variable on a still finer inverse-logarithmic scale: its size is at least $N^{\alpha-26\delta+o(1)}$, and the same endpoint count applies. For nested selections choose each finer mesh after the preceding meshes and required saving, and invoke FII and the stated input with that final log budget.

**Scope.** This reduction covers products with no opened positions as well. It does not prove any of the residual distribution estimates required in (1). The exceptional volume criterion is a codimension-two allowance, not permission to delete an arbitrary strip of width $\delta$.


### 4.1. Refining a chosen low slot

One may first refine a specified rough slot of exponent at most .291. It is the sum of a prime and the products of two ordered (nondecreasing) primes, since $3\alpha>.291$. Both prime factors in the second term are $>N^\alpha$ and at most $N^{.163}$ up to the original vanishing margins; each therefore equals its own rough-slot indicator since $.163<2\alpha$. The repeated case has negligible cost by §2. Ordering them and adding the old slot's angles gives only linear cuts. More generally, when a prime indicator is needed at this position it can instead be written as the original rough-slot indicator **minus** this refined two-slot term, keeping its sign. All other positions stay intact. The wall estimate (3) for an exceptional region of coordinate volume $O(\delta^2)$ on the refined simplex applies separately before sifting, using its actual tuple dimension. Any exceptional region lifted from the coarser simplex under the sum map has volume no greater than its original bound times a constant, by integrating the split coordinate over an interval of length at most one. Thus in a four-slot term the refined component is covered by a five-slot input if that input holds, with no supposition that the unrefined fourth-order box has prime positions.


## 5. A two-sided improvement by separated subset sums

Here and below **assume** the slot input (1) for all sufficiently small test widths in place of $\delta$, with exceptional volumes bounded by a constant times the square of the test width, as in FSR. Under this hypothesis one has a stronger statement for **arbitrary actual divisor labels**. Set $w=\eta^{9/10}$ and let
$$
 {\cal D}=\{d\le N^{1/2+w}:\ \mu^2(d)=1,\ (d,N)=1,\ P^-(d)>N^\eta\}.
$$
Then
$$
 \sum_{d\in{\cal D}}\left|
  [P,R_\eta 1_{d\mid\,\cdot\,}]-\frac{\xi e^{-\gamma}}{\eta\varphi(d)}
                  \right|
 \ \ll\ \eta^{.06}+o_\eta(1).                                     \tag{6}
$$
In particular the right endpoint may **exceed** the square root by a fixed positive exponent after $\eta$ is chosen. This only asserts an aggregate absolute error in H units in the indicated two limits; it does not give arbitrary log savings on the primes or a pointwise relative error for individual d.

### 5.1. A wall price, now allowing either side of the square root

Put $T=\log(1/\eta)$ and $\lambda=\sqrt{\log T}/T$. In the real wall sum (3) take a region of volume $O(w^2)$, and now count all eligible d in $|\nu d-.5|\le w$, with coefficients bounded by 1. We prove the bound
$$
 \ll\ \eta^{-2-o(1)} w^{2.30}+o_\eta(1),                          \tag{7}
$$
where the exponent error tends to zero as $\eta\downarrow0$. We can impose squarefreeness of $n=N-m$ and its coprimality to N throughout this wall estimate. Indeed repeated primes above $N^\eta$ cost $O(N^{1-\eta+o(1)})$ before normalization; and if a common prime of n and N occurs then it divides m and exceeds $N^\alpha$.

In the interval of exponents $(\eta,\lambda]$ select every other doubling band, explicitly all
$$
 (4w\cdot 4^i,8w\cdot4^i],\qquad i=0,1,2,\ldots,\quad 8w\cdot4^i\le\lambda .
$$
Let $h$ be the product of the prime factors of n with exponent at most $\lambda$, and $b_i$ the number of these factors in selected band i. Pick one prime from each nonempty selected band. Successive selected prime exponents exceed twice the preceding ones. Moreover any two distinct subset sums of these exponents differ by more than $2w$: at the last differing index the new exponent less the sum of all earlier ones is at least the first selected exponent, which exceeds $4w$. Thus for each fixed choice of the other prime factors in d there is at most one choice among the picked primes giving $|\nu d-.5|\le w$.

There are at most $1/\lambda$ prime factors above the cutoff. For $b\ge1$, $2^{b-1}\le2^b-b$. Hence the number of eligible d dividing the given n is at most
$$
 2^{1/\lambda}
 \sum_{\substack{l\mid h\\
       \text{no selected band contributes exactly one prime to }l}}1.
                                                                    \tag{8}
$$
This is a positive majorant on the actual row, not a probability of independence of distinct divisors.

For any nonnegative weights $B_l$ on squarefree units $l\le N^{.1}$ with all primes of exponent in $(\eta,\lambda]$, bounded for each fixed $\eta$, the price on the wall of $\sum_{l\mid n} B_l$ is
$$
 \ll \frac{w^2}{\eta}\sum_l\frac{B_l}{\varphi(l)}
                   +o_\eta(1).                                    \tag{9}
$$
To see this use only the even upper bands of §2 on n up to exponent $\eta$, excluding primes dividing N. The moduli $lc\le N^{.1+22\eta}$ are in ordinary product distribution, with unique split, and no prime of $lc$ can meet m as $\lambda<\alpha$ for sufficiently small $\eta$. The true wall count in §2 and the same model Euler product prove (9). Here and in (7) "price" uses H units.

If $h\le N^{.1}$, apply (9) to the divisor sum in (8). The unrestricted local harmonic product is $\ll\lambda/\eta$; deleting the singleton choice from each selected band multiplies it by at most
$$
 1-\frac{\log 2}2+o_\eta(1)
$$
per band, since its singleton mass is $\log2+o_\eta(1)$ and its whole mass $2+o_\eta(1)$ by Mertens. For this upper bound one may enlarge the admissible primes to include all primes in the range. The number of selected bands is $\log(\lambda/w)/\log4+O(1)$, and $-\log(1-(\log 2)/2)/\log4>.30$. The overall loss $2^{1/\lambda}$ is $\eta^{-o(1)}$. These estimates give (7) for this part.

For completeness the tail $h>N^{.1}$ also obeys (7), even without the band saving. Partition its prime factors by crossing successive product-exponent totals of .02, resetting the accumulated total after each crossing, and merge any final underfull group with the preceding one. The groups have exponents between .02 and $.04+\lambda<.1$, and there are at most 50 of them. The group l of largest rank has $2^{\omega(h)}\le2^{50\omega(l)}$. Apply (9) with $B_l=2^{50\omega(l)}1_{\nu l\ge.02}$. The harmonic sum is smaller than every power of $\eta$. Indeed by Rankin at exponent $s=\log(1/\lambda)/(2\lambda)$ in $\nu l$, it is at most
$$
 \exp\left\{-.02s+2^{50}\!\int_\eta^\lambda
                    \frac{e^{sx}}x\,dx+o_\eta(1)\right\}.
$$
The integral is $O(T+\lambda^{-1/2})$ by splitting at $1/s$ and substituting $t=sx$ above it. But $s/T\to\infty$. This completes (7), with all constants absolute or depending only on the exceptional-volume bound.

### 5.2. The simultaneous transfer and its original cutoff

Dualize (6) with any coefficients of modulus at most one (real signs suffice). Repeat §3 in full, with $c_N(d)$ replaced by these coefficients, now keeping all $d\in{\cal D}$. Keep the small sieve exponent $\delta=\eta\log^2(1/\eta)$ in the Bonferroni construction; use the good-slot input (1) with test width $2w$ in place of $\delta$ and accordingly the opening lemma at that test width. For sufficiently small $\eta$ fixed before taking N large, $\delta<w/2$, so all the active moduli $dc$ outside ordinary BV lie in the stated range. The actual wall charge for $d>N^{.5-2\delta}$ is (7) since $2\delta<w$. The corresponding model wall costs $\ll w^3/\eta^2+o_\eta(1)$ from the d harmonic sum $\ll w/\eta$. All unit and factorial-tail errors of §3 remain unchanged. This proves (6), since $2.30\cdot .90-2=.07>.06$. Taking only $d\le D$ in (6) and using $|c_N(d)|\le112$ also reproves (2) with the weaker $O(\eta^{.06})$; the earlier (2) has the sharper rate at the original cutoff. No d with $d>D$ is included when evaluating that original statistic.
