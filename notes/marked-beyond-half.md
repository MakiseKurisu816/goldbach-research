# Beyond one half on a positively weighted marked family

Use the [marked Liouville divisor estimate](marked-liouville-divisors.md) (**LD**) and the [prime-window calculation](prime-parity-windows.md) (**PW**) for notation. All assertions are unconditional for every sufficiently large even N. There is an extra small **power-scale** prime marker but no change to the Selberg square.

## 1. Statements

Write $`L=\log N,\ J=[N/L^8,N-N/L^8]\cap\mathbb Z,\ D=N^{1/4}L^{-A/2}`$ with fixed $`A\ge10^6`$, and

~~~math
  w_D(m)=\sum_{d\mid m}\mu(d)(1-\log d/\log D)_+,\quad W=w_D^2,\quad
  \lambda=(-1)^\Omega,\qquad S=\mathfrak S(N)N/L^2.
~~~
Here $`\mathfrak S`$ is the full singular series of PW. Take the full marker set $`\mathcal R`$ of $`r=ab`$ with a and b prime,
$`N^{.034}<a\le N^{.035},\ N^{.074}<b\le N^{.075},\ (r,N)=1`$.
Define

~~~math
 \mathcal U=\{u\ {\rm prime}:N^{.004}<u\le N^{.006},\ u\nmid N\},
 \quad X(m)=\sum_{r\in\mathcal R}1_{r\mid m},\quad
 X_0(m)=\sum_{u\in\mathcal U}1_{u\mid m},\quad
 F_0(m)=\lambda(m)W(m)X(m)X_0(m).
~~~
We have $`0\le X\le377,\ 0\le X_0\le250`$ on $`1\le m\le N`$, and $`X(uh)=X(h)`$ for every $`u\in\mathcal U`$.

For $`Q=N^{.503}`$ and every fixed $`B\ge1`$, we claim

~~~math
 \boxed{\displaystyle
 \sum_{u\in\mathcal U}\ \sum_{\substack{q\le Q\\(q,Nu)=1}}
    \max_{I\subset J}
    \left|\sum_{\substack{N-uh\in I,\ (h,N)=1\\q\mid N-uh}}
                      \lambda(h)W(uh)X(h)\right|
                           \ll_{A,B} N L^{-B}.}                    \tag{1}
~~~
The maximum is over intervals. In particular, since $`\lambda(uh)=-\lambda(h)`$,

~~~math
 \sum_{q\le Q}\max_{I\subset J}
     \left|\sum_{\substack{n\in I,\ (n,N)=1\\q\mid n}}F_0(N-n)\right|
                          \ll_{A,B} N L^{-B}.                       \tag{2}
~~~
The q sharing a factor with N or, in one u summand, with u, make that inner count empty. As in LD, (1) does not allow arbitrary shifts in place of the same N.

This extra marker retains actual mass in the **prime** measure:

~~~math
 [P,WXX_0]\ge
  \big(16\kappa\,\log(35/34)\log(75/74)\log(3/2)+o(1)\big)S,
 \qquad\kappa=.0003,                                                \tag{3}
~~~
where $`[P,G]=\sum_{p\in J,\ p\ {\rm prime}}G(N-p)`$. In particular this is not a transfer onto a family of weight $`o(S)`$. All contributing m in (3) have at least five prime factors with multiplicities. We give a consequence of (2) for the genuine signed prime sum in Section 6; it is a reduction, not a bound on its remaining part.

## 2. Small frequencies and the Cauchy step

Use $`O(L)`$ disjoint dyads $`U<u\le2U`$ with $`N^{.004}\le U\le N^{.006}`$ and $`H=N/U`$. Put $`K_0=L^{2B+80}`$. As in LD (3), split

~~~math
   1_{q\mid N-uh}=L_{u,q}(h)+D_{u,q}(h),\qquad
   L_{u,q}(h)=\frac1q\sum_{\substack{k\mid q\\ k\le K_0}}
             \sum_{a\bmod k}^{*}e\!\left(\frac{a(h-N\overline u_k)}k\right),
                                                                    \tag{4}
~~~
where star denotes reduced residues, including 0 for $`k=1`$, and $`e(t)=e^{2\pi i t}`$. Here D with subscripts is the complement. The low terms cost at most $`O(L K_0)`$ in total absolute coefficient mass per u, by LD (4).

Uniformly for an interval $`I'\subset[1,H]`$, $`\alpha\in\mathbb R`$ and any fixed E,

~~~math
 \sum_{h\in I',\ (h,N)=1}\lambda(h)W(uh)X(h)e(\alpha h)
                                  \ll_E H L^{-E}.                  \tag{5}
~~~
Indeed sum over $`r\in\mathcal R`$ and write $`h=r t`$, so the square is $`W(ur t)`$. Its divisor expansion on t has length at most $`D^2`$ and absolute reciprocal mass $`O(L^3)`$ by the argument of LD (6), with eight choices for the divisor of ur in each slot. On $`t=\delta v`$, the common length parameter $`H/(r\delta)`$ is at least $`N^{.384}`$. The proof of LD (5) by Davenport's bound applies unchanged with lower exponent .38 in place of .39, discarding $`(\delta,N)>1`$, and using the scaled frequency $`\alpha r\delta`$; $`\sum_r1/r=O(1)`$. This proves (5). Thus the low terms of (1) have arbitrary log savings, even with independent phases and intervals.

For the remaining sum take arbitrary $`|c_{u,q}|\le1`$ and any admissible intervals of h, one per pair. Put $`T=2\lceil H\rceil+1`$. Every such interval has an exact Fourier expansion on $`\mathbb Z/T\mathbb Z`$ with coefficient at $`-\lceil H\rceil\le j\le\lceil H\rceil`$ bounded by $`C/(1+|j|)`$ for an absolute C, by the geometric sum. Divide each coefficient by this common bound, absorbing the quotient into $`c_{u,q}`$. There is only an $`O(L)`$ external mass; the factor $`e(jh/T)`$ is now **common** to all pairs at that frequency. The h sum can be over all $`1\le h\le H`$, with no further interval cut. In particular a decomposition into many independently costed endpoint intersections is unnecessary.

When $`(u,h)=1`$, use LD §3's exact triangular Fourier separation

~~~math
 W(uh)=\iint Z_s(u)Z_t(u)Z_s(h)Z_t(h)\,d\nu(s)d\nu(t),\quad
 Z_s(h)=\prod_{p\mid h}(1-e(s\log p/\log D)),\quad
 d\nu(s)=\left(\frac{\sin\pi s}{\pi s}\right)^2 ds .
~~~
This probability integral has $`|Z_s(u)Z_t(u)|\le4`$ and
$`\sum_{h\le H}|X(h)Z_s(h)Z_t(h)|^2\ll H L^{15}`$ by LD (8). Replacing W by this formula throughout, including the exceptions, costs $`O(H N^{o(1)})`$ per dyad and frequency: $`u\mid h`$ occurs at most $`\sum_{u\sim U}H/u=O(H)`$ times, and

~~~math
        \sum_{q\le Q,\ (q,Nu)=1}|D_{u,q}(h)|
                \le \tau(|N-uh|)+O(LK_0)\ll N^{o(1)}.              \tag{6}
~~~
Here $`N-uh\ne0`$ even after removing all intervals, since $`u\nmid N`$.

Fix a smooth nonnegative function $`\phi`$ supported on $`[-2,2]`$, at least one on $`[0,1]`$. Cauchy in h, absorbing $`1_{(h,N)=1}\lambda(h)e(jh/T)`$ on the first side, reduces the question to

~~~math
 \mathcal E=
   \sum_{h\in\mathbb Z}\phi(h/H)
        \left|\sum_{u,q} z_{u,q}D_{u,q}(h)\right|^2
    \ll H U^2\big(L^3/K_0+N^{-.001}\big),                           \tag{7}
~~~
where u is in the dyad and the coefficients on the admissible pairs are arbitrary of modulus at most 4. In fact the resulting scalar bound before summing the $`O(L)`$ Fourier mass and dyads is $`O(N L^{15/2}(L^{3/2}K_0^{-1/2}+N^{-.0005})+H N^{o(1)})`$. This suffices for (1).

## 3. The diagonal and the entire constant part

In (7) the terms with the same u in both slots, summed over $`q,q'`$, are $`O(HU N^{o(1)})`$ by (6), valid also on the extended support. For $`u\ne v`$, put $`g=(q,q')`$, $`q=ga,\ q'=gb`$; a,b here are **integer residual moduli**, not the primes defining $`\mathcal R`$. We always have $`(q,Nu)=(q',Nv)=1`$, so $`g`$ is coprime to $`Nuv`$.

The constant term from the complete indicators in (4) is

~~~math
       H\widehat\phi(0)\frac{g\,1_{g\mid v-u}}{qq'}
         =\frac{H\widehat\phi(0)}{qq'}\sum_{k\mid g}c_k(v-u),        \tag{8}
~~~
with $`c_k(d)=\sum_{a\bmod k}^* e(ad/k)`$. This follows either by CRT or by the shared additive modes: $`N(\overline v_k-\overline u_k)`$ is a unit times $`u-v`$. In the product of the high parts, each subtracted low-full or full-low term has the same constant with $`k\le K_0`$, as does the added low-low term. **All other Fourier products involving at least one low frequency** have distance from the nearest integer at least $`1/(K_0 Q)`$; under the smooth h weight they therefore cost $`O_J(N^{-J})`$ in total for any fixed J (here J is just an error exponent), by Poisson summation and rapid decay, since $`H/(K_0 Q)\ge N^{.48}`$ eventually. There are only polynomially many terms.

The remaining constant part of (7) has absolute value

~~~math
 \ll H L^2\sum_{K_0<k\le Q}\frac1{k^2}\sum_{u\ne v}(k,u-v)
             \ll H L^3 U^2/K_0.                                    \tag{9}
~~~
Indeed sum $`1/q`$ over multiples of k in each slot. For a divisor $`d\mid k`$, $`d\mid u-v,\ u\ne v`$ occurs at most $`O(U^2/d)`$ times, and only for $`d\le U`$. Expand the gcd by totients to get $`O(U^2\tau(k))`$; dyadic summation gives (9). This argument also permits $`g\nmid u-v`$, where the full constant is zero but its low part need not vanish.

## 4. The off-diagonal CRT remainder

Only the product of **full** indicators can still contribute. Fix distinct u,v, and $`g\mid v-u`$ meeting the unit condition. The solutions $`h`$ of the two congruences can be described exactly by

~~~math
      uh=N-ga y,\qquad
      y\equiv \frac{N(v-u)}{g}\overline{va}_{ub}\pmod{ub}.            \tag{10}
~~~
Indeed substitution into $`vh\equiv N\bmod gb`$, after multiplying by u, gives $`va y\equiv N(v-u)/g\bmod ub`$. This already forces $`ga y\equiv N\bmod u`$, so $`h`$ is an integer and the manipulation reverses. Here $`(va,ub)=1`$ follows from $`u\ne v`$ prime, $`(u,a)=(v,b)=(a,b)=1`$. One need not impose $`(a,v)=1`$ or $`(b,u)=1`$.

One solution $`h_0`$ in (10) specifies a class modulo $`gab`$. Take $`\widehat\phi(t)=\int\phi(x)e(-tx)\,dx`$. By Poisson summation the nonconstant contribution for that pair of moduli is

~~~math
 \frac{H}{gab}\sum_{f\ne0}\widehat\phi\left(\frac{fH}{gab}\right)
     e\left(\frac{fN}{guab}
                 -\frac{fN(v-u)}g\frac{\overline{va}_{ub}}{ub}\right).
                                                                    \tag{11}
~~~
Use dyadic boxes $`A_1/2<a\le A_1,\ A_2/2<b\le A_2`$, with $`A_i\le2Q/g`$; bounds $`ga,gb\le Q`$ can stay inside the coefficients. Put $`F=N^{.001}g A_1 A_2/H`$. The frequencies $`|f|>F`$ cost a rapidly small total by the Schwartz decay in (11), even when $`F<1`$. Indeed with $`t_0=H/(g A_1 A_2)`$ their absolute sum per pair is
$`O_M(t_0\sum_{f\ge1,\ ft_0>N^{.001}}(1+ft_0)^{-M})=O_M(N^{-.001(M-1)})`$.

For each $`0<|f|\le F`$ use [Bettin–Chandee, Theorem 1, (1.2)](https://arxiv.org/pdf/1502.00769#page=2) with their third length 1, sole coefficient 1, and

~~~math
 M_1=v A_1,\quad M_2=u A_2,\qquad
                 \vartheta=-fN(v-u)/g\ne0 .
~~~
The product of the two sequences is supported on the sparse variables $`va,ub`$; their respective norms are $`O(\sqrt{A_1}),O(\sqrt{A_2})`$, not $`O(\sqrt{M_1}),O(\sqrt{M_2})`$. Their coprimality in the theorem imposes exactly the remaining $`(a,b)=1`$. There is no coprimality requirement on $`\vartheta`$. By the choice of F and $`H=N/U`$,

~~~math
       \frac{|\vartheta|}{M_1 M_2}\ll N^{.001},\qquad
       \frac{|f|N}{g u A_1 A_2}\ll N^{.001}.
~~~
On this box the smooth multiplier

~~~math
       \frac{H}{gab}\widehat\phi(fH/(gab))\,e(fN/(guab))
~~~
therefore has supremum plus normalized first and mixed derivative bounds
$`O(t_0 N^{.002})`$; this follows by differentiating in $`a/A_1,b/A_2`$, using bounded $`x^j\widehat\phi^{(j)}(x)`$ for $`0\le j\le2`$. Two-dimensional partial summation removes it with that cost; subrectangles are allowed by setting coefficients to zero. The sum over frequencies therefore costs $`O(N^{.003})`$ times the unweighted estimate, since $`t_0 F=N^{.001}`$.

More explicitly the estimate per box at fixed u,v,g, including all nonzero f, is

~~~math
 \begin{split}
   \ll N^{.0035+o(1)}\sqrt{A_1 A_2}
       \left((M_1 M_2)^{7/20}(M_1+M_2)^{1/4}
           +(M_1 M_2)^{3/8}(M_1+M_2)^{1/8}\right)
     \ll N^{.99005+o(1)}.                                           \tag{12}
 \end{split}
~~~
In this convention $`N^{o(1)}`$ allows any fixed arbitrarily small extra power, with its corresponding constant. Indeed $`M_i\ll N^{.509}`$ and $`\sqrt{A_1A_2}\ll N^{.503}`$; the larger exponent is $`.0035+.503+.95\cdot.509=.99005`$. The extra .0005 is the square root loss from the numerator in Theorem 1. There are $`O(L^2)`$ boxes and at most $`\tau(|u-v|)=N^{o(1)}`$ choices of g. Since $`H\ge N^{.994}`$, summing (12) over all $`O(U^2)`$ ordered pairs of distinct primes costs $`O(H U^2 N^{-.002})`$. Together with (9) and the same-u bound this proves (7), hence (1) and (2).

## 5. Positive marked square mass at prime arguments

We give the modification of PW §5, including its modulus accounting. Write $`t=abu`$, $`Y=\log D`$, $`E_1=D/t,\ E_2=E_1 N^\kappa`$. On $`m=t h`$ use

~~~math
 B_Z^{(t)}(h)=\sum_{\substack{d\mid h\\(d,t)=1}}\mu(d)\log(Z/d)_+,
 \quad
 G_t(h)=\frac{B_{E_2}^{(t)}(h)-B_{E_1}^{(t)}(h)}Y,\qquad
 w_D(th)=\frac1Y\sum_{v\mid t}\mu(v) B_{D/v}^{(t)}(h).
~~~
The subscript + on a logarithm means its positive part. All these identities include $`h`$ sharing factors with t. The tuple $`a,b,u`$ is recovered uniquely from t. We claim

~~~math
 \sum_t\ \sum_{\substack{p+t h=N,\ p\in J\\p\ {\rm prime}}}G_t(h)^2
 \ =\ (16\kappa c+o(1))S,\qquad
 \sum_t\ \sum_{\substack{p+t h=N,\ p\in J\\p\ {\rm prime}}} w_D(th)G_t(h)
 \ =\ (16\kappa c+o(1))S,                                          \tag{13}
~~~
where $`c=\log(35/34)\log(75/74)\log(3/2)`$. The mixed sign is now **positive** because t has three primes rather than two.

In both sums the lcm j of the expanded h slots satisfies $`(j,t)=1,\ j\le D E_2`$, hence $`t j\le D^2 N^\kappa`$. If $`(j,N)>1`$, the class of $`p=N\bmod tj`$ contributes nothing because $`p>tj`$. Otherwise apply [Maynard III, Theorem 1.2](https://arxiv.org/pdf/2006.08250#page=3) with $`\delta=.0006`$ at both endpoints $`x=N^{1+o(1)}`$ of J, using

~~~math
                  q_1=u j,\quad q_2=a,\quad q_3=b.
~~~
As in PW, partition the a,b exponent windows into fixed bins of width at most .00005 and take their upper powers of N for $`Q_2,Q_3`$, $`Q_1=x^{.5+\delta}/(Q_2Q_3)`$. The inequalities $`.034>.024,\ .035<.05-7\delta,\ .034+.074>.1+12\delta,\ .075+.6\cdot.035<.1-4\delta`$ are strict. Also $`uj Q_2Q_3\le N^{.5004}<x^{.5006}`$ for large N. The class N modulo $`q_1q_2`$ is fixed before b is chosen. For fixed $`q_1`$, the number of possible u is bounded by an absolute constant since $`u>N^{.004}`$ and $`q_1\le N^{.503}`$. Thus the aggregate normalized coefficient has modulus $`O(3^{\omega(q_1)})`$. The weighted replacement by $`\operatorname{Li}(J)/\varphi(tj)`$ costs $`O(N/L^{20})`$ in total exactly as in PW, by Cauchy with arbitrary log savings, the trivial bound $`O(NL/(t j))`$ and the reciprocal moment $`\sum_{d\le N}\mu^2(d)9^{\omega(d)}/d\ll L^9`$.

After extracting $`1/\varphi(t)`$, the two-slot density of $`B_Z^{(t)}B_{Z'}^{(t)}`$ is
$`\mathfrak S(Nt)\min(\log Z,\log Z')+O((\log L)^{O(1)})`$
by PW (12) and §5. Here $`\mathfrak S(Nt)=\mathfrak S(N)(1+O(N^{-.004}))`$, since just three large primes were added. The square of the difference has main minimum $`\kappa L`$. For the mixed product the difference of minima is $`\kappa L`$ for each proper $`v\mid t`$, since $`t/v\ge N^{.004}>N^\kappa`$; it vanishes for $`v=t`$. The signs of all proper v sum to $`-\mu(t)=1`$. As $`\sum_t1/\varphi(t)=c+o(1)`$ by Mertens and $`Y\sim L/4`$, (13) follows. Cauchy on exactly these rows implies (3). A row with $`m=t`$ is too small; if $`m=tq`$ for a prime q, then $`q>D,\ t<D`$, so the linear weights cancel over all divisors of t and $`w_D(m)=0`$. This proves the rank assertion.

## 6. Removing a full fixed-power region about the square root

Let $`R=N^{.498},\ \mathcal J=\{n\in J:(n,N)=1,\ \mu^2(n)=1\}`$. There is the following consequence for the **same** signed marker:

~~~math
 \boxed{\displaystyle
 [P,F_0]=-\sum_{\substack{n\in\mathcal J\\\Omega(n)\ {\rm even}}}
    F_0(N-n)\sum_{\substack{d\mid n\\d\le R}}
               \mu(d)\left(1-2\frac{\log d}{\log n}\right)
          +O_{A,B}(N L^{-B}).}                                      \tag{14}
~~~
It is important that (14) is an identity of signed sums. The deleted individual rows need not be small in absolute value.

First, for arbitrary weights $`w_d(n)`$ of uniformly bounded supremum and total variation on J, (2) implies

~~~math
      \sum_{n\in\mathcal J}F_0(N-n)
                 \sum_{\substack{d\mid n\\d\le N^{.502}}}w_d(n)
                         \ll_{A,B} N L^{-B}                         \tag{15}
~~~
with dependence also on those bounds. Expand the squarefree indicator by $`e^2\mid n`$. The $`e>N^{.0003}`$ cost at most $`N^{.9997+o(1)}`$ by summing $`N/e^2`$ with pointwise divisor bounds. The rest have $`[d,e^2]\le N^{.5026}<Q`$. For a given modulus q each d and e divides q, so the coefficient multiplicity costs at most $`\tau(q)^2`$. To pay for it, put $`E(q)`$ equal to the maximum in (2); then $`E(q)\le\sum_{q\mid n,n\in J}|F_0(N-n)|`$ and

~~~math
 \sum_{q\le Q}\tau(q)^4 E(q)
     \le\sum_{n\in J}\tau(n)^5|F_0(N-n)|\ll N L^{600}
~~~
by Cauchy and the fixed divisor moments of orders 10 and 4. Apply Cauchy to $`\sum\tau(q)^2 E(q)`$ using (2) with sufficiently large B, and partial summation for each weight. This proves (15).

For squarefree $`n>1`$, the complementary-divisor identity

~~~math
                (1-\lambda(n)) w_{\sqrt n}(n)=2P(n)
~~~
holds: the sum of $`\mu(d)(1-2\log d/\log n)`$ over **all** divisors is $`2\Lambda(n)/\log n`$ and pairing $`d,n/d`$ gives the left side. Thus $`w_{\sqrt n}=P`$ on odd ranks. By (15) with $`w_d(n)=\mu(d)(1-2\log d/\log n)_+`$, the sum against $`F_0`$ over all $`\mathcal J`$ has arbitrary log savings. The omitted primes dividing N have negligible total weight by the divisor bound. This proves (14) initially with the inner cutoff $`\sqrt n`$.

Finally use (15) with

~~~math
       w_d(n)=\tfrac12\mu(d)\,1_{d>R,\ n/d>R}
                              \big|1-2\log d/\log n\big|.
~~~
Both d and $`n/d`$ on the indicated support are at most $`N^{.502}`$, and the weight has bounded variation for each fixed d. Complementary terms cancel on odd ranks and add on even ranks to exactly the missing lower half $`R<d<\sqrt n`$, since $`R<\sqrt n`$ throughout J for large N. This proves (14). In particular, this deletion is not an assumption that $`\lambda(m)`$ is uncorrelated with the surviving n factors; that correlation is still open.

