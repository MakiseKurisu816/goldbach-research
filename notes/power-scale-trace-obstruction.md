# Backtracking on actual reflected-prime-list edges at power scales

This is an obstruction to a **specific extension of a trace argument**, not to Goldbach or to a bilinear estimate that still uses the coefficients' separation. The [prime-window calculation](prime-parity-windows.md) leaves the true square mass predominantly off the subexponential prime pools. A tempting proposal is to use fixed positive powers of the target in those pools instead. The argument below shows why simply doing that while retaining absolute exceptional-edge deletion and the same even-moment estimate cannot work.

For the graph convention see [Lichtman, §9, especially (9.6)–(9.11) and (9.22)](https://arxiv.org/pdf/2611.28392#page=24). Here we use the exact target-locked orientation: [minor kernel](https://github.com/Visio-Vanitas/goldbach-chowla/blob/a44433dba9584a36bcfa299051868e47a0015916/paper/main.tex#L414-L434) and [reflected lift, lattice and trace](https://github.com/Visio-Vanitas/goldbach-chowla/blob/a44433dba9584a36bcfa299051868e47a0015916/paper/main.tex#L685-L777). Our proof is elementary and independent of the bounds asserted in those sources. Their actual subexponential scales are **not** challenged here.

## 1. A precise power-scale test

In this note H denotes the even **target**, not half of a singular-series normalization. Put $`L=\log H,\ l=\log L`$. Fix $`k\ge1`$ disjoint exponent intervals $`(u_i,v_i]`$ inside $`(0,.19)`$ and interior points $`\xi_i`$ with $`\xi=\sum_i\xi_i<.13`$. Take the primes of each interval $`H^{u_i}<p\le H^{v_i}`$ not dividing H as pool $`i`$. Its reciprocal mass $`V_i`$ tends to $`\log(v_i/u_i)>0`$; put $`V=\prod V_i`$. Fixed separation conditions between intervals can be imposed if desired. For instance the single pool $`(.030,.045]`$ already covers an active prime in the first slot of family II of the prime-window note. Two separated pools $`(.004,.006]`$, $`(.09,.115]`$, with interior points .005 and .096, give another example. The other prime slots, when not being used as active primes, would belong to cofactor weights in an attempted application.

Let $`\mathcal A`$ consist of one prime from each pool, multiplied together. Fix an auxiliary list length $`J\ge0`$. An auxiliary d is a squarefree product of J primes from each pool, with dyadic label D chosen by $`D\le d<2D`$. At power scales, any restriction $`D\le H^C`$ for fixed C forces J to stay bounded. Choose $`Y=2^{\lfloor\log_2 H^\xi\rfloor}, M=\lfloor H^{.20}\rfloor,\ B=\lfloor H/(2M)\rfloor`$. Use a real dyadic cutoff $`\eta_Y`$ supported on $`[Y,4Y]`$ and bounded below by an absolute positive constant on $`[1.99Y,2.01Y]`$, for instance the [logarithmic tent](https://github.com/Goldbach-Proofs/binary-goldbach-chowla/blob/v1.0.0/Conjectures/Goldbach/MoebiusShiftedPrimesLargeShift.lean#L5034-L5054).

Use states $`(\alpha,v,c)`$ with $`v=(x,y)`$ in

~~~math
            [DYM,16DYM]\times[B,2B],\qquad y\equiv \alpha x\bmod H ,
~~~
primitive in the corresponding lattice, and c a divisor of x having exactly $`J+1`$ distinct primes in each pool and no other factors, each to exponent one. Equip each state with weight
$`\kappa=((J+1)!)^k V^{-(J+1)}`$. In particular the weight is between positive constants depending only on the fixed choices, not on D or H. All vectors constructed below satisfy $`(x,y)=(x,H)=(y,H)=1`$, so the lattice label is unique and lattice primitivity holds even if ordinary primitivity is required as well.

A transition within a lattice from $`c=bd`$ to $`c'=ad`$ with $`a,b\in\mathcal A,\ (a,c)=1`$ has matrix entry

~~~math
 \frac1{(J+1)^k}\frac Dd\,V^{-1}\eta_Y(a)\eta_Y(b)
             K\left(\frac{\det(v,v')}{d};a,b\right).              \tag{1}
~~~
The kernel K vanishes off multiples of H, and on them can be taken to be

~~~math
 \psi\!\left(\frac t{HY}\right)
   \int_{\mathbb T\setminus\mathfrak M}
            e\!\left(\theta(t/H-b+a)\right)d\theta
~~~
with even $`\psi=1`$ on $`[-4,4]`$, real, and $`|\mathfrak M|=o(1)`$. This includes the usual excluded rationals of denominator at most $`L^{A_0}`$ and radius $`2L^{A_0}/Y`$, for fixed $`A_0`$. It suffices to use any Hermitian version satisfying $`K(H(b-a);a,b)=1+o(1)`$ uniformly on the indicated interior band. The common divisor of c and $`c'`$ is d, so a pair of states has at most one such transition. Let $`A_D`$ be the resulting self-adjoint matrix after any diagonal zero-one projection at both ends. Write

~~~math
 T_R(D)=\sum_{\alpha,v}
       \langle u_{\alpha,v},A_D^{2R}u_{\alpha,v}\rangle,\qquad R\ge1
~~~
for integers R, where $`u_{\alpha,v}`$ has entry one at every state above $`(\alpha,v)`$ and zero elsewhere.

The endpoint vector before projection can be taken as $`f(v,c)=\alpha_0(x/c)\beta_0(y)`$ where $`\alpha_0(m)=\mu(m)`$ on $`M<m\le2M`$ restricted to $`(m,H)=1`$ and $`P^-(m)>z`$, zero otherwise, and $`\beta_0=1_{(y,H)=1}`$ on $`(B,2B]`$, zero otherwise. Any $`z<M`$ is allowed. The same conclusion applies if $`\alpha_0`$ is simply supported on the primes in that dyad coprime to H and has modulus one there.

**Dichotomy.** There are constants $`c,c_0>0`$ independent of H and R, with $`c_0\le1`$, such that either

* the absolute sum of the discarded physical entries against this f, including state weight and $`1/D`$, is at least $`cHY/(L^4 l)`$; or
* the retained moment satisfies

~~~math
 \boxed{\displaystyle\sum_D\frac{T_R(D)}D
                 \ \ge\ c\,c_0^{2R}\frac{HY}{L^4 l}
                         \quad\text{for every }R\ge1 .}            \tag{2}
~~~

In the first alternative the absolute sum means summing the absolute value of each discarded matrix term, not taking the absolute value only after summation. The same lower bound holds for discarded raw exact edges with the minor kernel replaced by $`1_{t=H(b-a)}`$. There are $`O_{k,J}(L)`$ labels D. Thus one cannot have both a deletion cost $`O(HYL^{-10})`$ by this absolute method and a uniform bound $`T_R(D)\ll DYH L^{-2RE}`$ for fixed $`E\ge4`$, even if R is allowed to grow with H. In fact this pair of bounds would give $`c\,c_0^{2R}\ll l L^{5-2RE}`$, impossible uniformly for $`R\ge1`$. The obstruction does not assume or dispute any equidistribution of base points.

## 2. Producing the exact edges

The number of active products in $`[1.99Y,2.01Y]`$ is $`\gg Y/L`$. Indeed restrict the first $`k-1`$ prime exponents to sufficiently narrow **fixed positive-width** intervals around $`\xi_i`$ so that for every tuple the final multiplicative interval lies strictly inside its pool. The prime number theorem on that interval gives $`\gg Y/(L\prod_{i<k}p_i)`$ choices and the fixed reciprocal masses finish the estimate. Removing factors of H has negligible cost. The same estimate holds if any bounded list of primes is excluded. Likewise
$`\sum_d 1/d\gg1`$ for the auxiliary products, since in each pool the ordered reciprocal mass tends to $`\log(v_i/u_i)^J`$ before division by $`J!`$, and repeated primes have negligible mass. This includes $`d=1`$ when $`J=0`$.

For each d choose ordered a,b in the stated band with $`(a,b)=(ab,d)=1`$, giving $`\gg Y^2/L^2`$ possibilities. Choose distinct primes m,r in $`(M,1.01M]`$ not dividing H, with $`\gg M^2/L^2`$ choices. They exceed all the pool primes and $`|a-b|`$. Now require

~~~math
 .15 H/Y<q\le.16H/Y,\quad
       aq\equiv H\bmod m,\quad bq\equiv H\bmod r,\quad (q,H)=1.
~~~
CRT and inclusion-exclusion over the divisors of H give, before the next exclusion,

~~~math
             \frac{.01H}{Ymr}\frac{\varphi(H)}H+O(\tau(H))
                      \gg\frac H{YM^2l}.
~~~
The last inequality uses $`Y M^2\le H^{.53}`$ and the usual Mertens bound. Put

~~~math
                 n=(H-aq)/m,\qquad s=(H-bq)/r .
~~~
Both lie in $`(B,2B]`$, and are coprime to H. Discard the q for which $`(d,ns)>1`$: each prime $`p\mid d`$ excludes at most two additional classes modulo p, costing $`O(H/(Ymrp)+1)`$ by CRT without the coprimality restriction on q. There are at most $`kJ`$ such primes, all at least $`H^{\min u_i}`$, leaving the same lower bound.

Take

~~~math
                v=(bdm,s),\qquad v'=(adr,n).
~~~
The bounds defining the box hold. We have $`(s,b)=(n,a)=1`$. Further $`m\mid s`$ would imply $`m\mid(a-b)q`$, impossible since $`m\nmid q`$, $`a\ne b`$, $`m>|a-b|`$; likewise $`r\nmid n`$. Thus both vectors are primitive. Their determinant satisfies

~~~math
             \det(v,v')/d=bmn-ars=H(b-a)
~~~
exactly, so they are in the same H-fiber. Both endpoints have exactly one state label: the factors in the pools are precisely bd and ad, respectively. Hence $`|f|=1`$ on each endpoint. The ordered edge recovers d from the two labels by gcd, then b and a, then m,r and q. There is no multiplicity loss.

On every such edge (1) has absolute value at least a constant $`c_0>0`$ since $`D/d>1/2`$ and the minor integral is $`1-|\mathfrak M|`$. The count per d is at least a constant times

~~~math
              \frac{Y^2}{L^2}\frac{M^2}{L^2}
                       \frac H{YM^2l}=\frac{HY}{L^4 l}.
~~~
The total count weighted by $`1/D`$ meets the same bound because $`\sum_d1/d\gg1`$. Therefore either half this weighted count is discarded, proving the first alternative after adjustment of constants, or at least half is retained.

## 3. The retained trace

At any retained source above, $`u_{\alpha,v}`$ is a single coordinate vector, say $`e_i`$. The spectral theorem for the self-adjoint matrix and convexity of $`t^R`$ on $`[0,\infty)`$ give

~~~math
 \langle e_i,A_D^{2R}e_i\rangle
     \ge \kappa\left(\sum_j|(A_D)_{ji}|^2\right)^R
     \ge \kappa\sum_j|(A_D)_{ji}|^{2R}.
~~~
In particular there is no assumption of termwise nonnegativity in a signed path expansion. Every other diagonal summand in the trace definition is nonnegative. Summing over the retained directed edges and over D with weights $`1/D`$ gives (2).

The proof identifies the limitation of this interpolation: even a single non-negligible edge on an ordinary primitive arithmetic row forces a backtracking contribution to the positive trace. At the original subexponential scales an unbounded auxiliary list can make individual entries very small. The argument here concerns bounded lists at fixed power scales. It leaves open a method using cancellation between different entries before any absolute deletion, a different operator or normalization, or an argument retaining more of the actual separated endpoint weights.

