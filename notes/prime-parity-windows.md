# True reflected-prime windows: parity, square mass, and the change of measure

This note concerns an **exact fixed even** $`N\to\infty`$. It gives a conditional parity estimate on the reflection of actual primes, together with unconditional estimates showing when a Selberg square suppresses the measured rows. A second family has a positive lower bound even with the original square. The **weighted parity split on that family is not obtained**.

## 1. Statements

Use

~~~math
 L=\log N,\quad l=\log L,\quad J=[N/L^8,N-N/L^8]\cap\mathbb Z,
 \quad D=N^{1/4}L^{-A/2},\quad Y=\log D,\qquad A\ge10^6
~~~
with fixed A. All rows below have $`p+m=N`$, $`p,m\in J`$, p prime. Let

~~~math
 \mathfrak S=\prod_{p\mid N}\frac p{p-1}
           \prod_{p\nmid N}\left(1-\frac1{(p-1)^2}\right),\quad
 S=\mathfrak S N/L^2=2H,\quad
 w_U(u)=\sum_{d\mid u}\mu(d)\frac{\log(U/d)_+}{\log U},
 \quad W=w_D^2,
~~~
where the subscript + means the positive part of the logarithm. We have $`1\ll\mathfrak S\ll l`$ by Mertens, treating the factors of N above $`L^2`$ separately. Write
$`[P,F]=\sum_{p\in J}F(N-p)`$ with primes p only, and $`\lambda=(-1)^\Omega`$ with multiplicities. Take any subset $`\mathcal R`$ of one of these two families, always excluding the r with $`(r,N)>1`$:

* **I.** Primes $`N^{.35}<r\le N^{.41}`$.
* **II.** Products $`r=ab`$ of primes with
  $`N^{.034}<a\le N^{.035},\ N^{.074}<b\le N^{.075}`$.

Put $`X_{\mathcal R}(m)=\sum_{r\in\mathcal R}1_{r\mid m}`$, $`\theta_{\mathcal R}=\sum_{r\in\mathcal R}1/\varphi(r)`$, and $`I_r(m)=1_{r\mid m}`$. Each row is counted with its number of such markers; this number is at most 2 in I and at most $`29\cdot13=377`$ in II. Marked m are composite.

**Unweighted parity estimate (Dirichlet GRH).** Uniformly over subsets,

~~~math
 \boxed{\displaystyle
 \sum_{r\in\mathcal R}|[P,\lambda I_r]|
       \ll \frac{N\theta_{\mathcal R}}{L^{1+.4}}+\frac N{L^{50}} .} \tag{1}
~~~
Ordinary Bombieri–Vinogradov (BV), using both endpoints of J, gives unconditionally

~~~math
 \sum_{r\in\mathcal R}\left|[P,I_r]-\frac{\operatorname{Li}(J)}{\varphi(r)}\right|
       \ll N/L^{50},\qquad \operatorname{Li}(J)=\int_{\min J}^{\max J}\frac{dt}{\log t}.
 \tag{2}
~~~
In particular the parity errors are summable over disjoint windows across a fixed power interval, not merely small in one signed total. In family I the thin interval

~~~math
              N^{.4}<r\le N^{.4}\exp(.4\mathfrak S)                 \tag{3}
~~~
has $`\theta_{\mathcal R}=(1+o(1))\mathfrak S/L`$, so (1)–(2) give $`H+o(H)`$ actual odd-composite rows and $`H+o(H)`$ actual even-composite rows there. Indeed, partial summation from the prime number theorem with arbitrary fixed log savings gives $`\log(1+\mathfrak S/L)+O(L^{-3})`$ before excluding the factors of N and adjusting $`1/r`$ to $`1/\varphi(r)`$, both power-saving changes. The exponent of the upper endpoint is $`.4+o(1)`$. Multiple marking costs at most $`O(N\theta_{\mathcal R}^2/L)=o(H)`$ by Brun–Titchmarsh in the classes $`N\bmod rr'`$, $`r\ne r'`$, since $`rr'\le N^{.82}`$.

**Square estimates (unconditional).** For either family,

~~~math
 [P,WX_{\mathcal R}]\ll S\theta_{\mathcal R}+N^{.995}.              \tag{4}
~~~
Thus (3) contributes only $`o(H)`$ with W inserted. For the *full* family II there is, in contrast, the lower estimate

~~~math
 \boxed{\displaystyle [P,WX_{\rm II}]\ge
   (16\cdot .0003\log(35/34)\log(75/74)+o(1))S>1.8\cdot10^{-6} S.} \tag{5}
~~~
One can divide by 377 for a union bound. All contributing m in (5) have at least four prime factors with multiplicities: $`m=ab`$ is too small, and for $`m=abq`$ with q prime one has $`q>D,\ ab<D`$ and $`w_D(m)=0`$.

To specify the obstruction to combining (1) and (5), let T indicate the many-pool rows defined in Section 2. Both sets of windows satisfy unconditionally

~~~math
 [P,WX_{\mathcal R} T]\ll S\theta_{\mathcal R}L^{-.4}+N^{.995}.      \tag{6}
~~~
Consequently the **whole** positive lower bound in (5) persists on $`1-T`$, the very part on which (1) uses only unweighted rarity. These statements are not an improvement of the global $`8S`$ threshold in the [positive-square test](uniform-spectral-square.md). In particular, neither replacing indicator counts by W nor changing the measure in (1) by an appeal to positivity is justified.

## 2. Many-pool cancellation in (1)

Here Dirichlet GRH is for every primitive character, including the zeta case. We use the major and minor energy estimates specified in Section 2 of the [prime-pool note](../PROGRESS.md#spectral-alternative-two-sided-prime-pool-deletion), in the form of the pinned declarations [major](https://github.com/Goldbach-Proofs/binary-goldbach-chowla/blob/v1.0.0/Conjectures/Goldbach/BinaryChowlaMoebius.lean#L7611-L7629) and [minor](https://github.com/Goldbach-Proofs/binary-goldbach-chowla/blob/v1.0.0/Conjectures/Goldbach/BinaryChowlaMoebius.lean#L12869-L12893). We check their scope here; this is use of the stated results, not a claim to have rebuilt the formalization.

Set $`\varepsilon=1/4,\ t_i=2^iL^{1/32},\ 0\le i<m_0=\lfloor(7/16)\log_2 L\rfloor`$, and

~~~math
 {\cal P}_i=\{s\text{ prime}:s\nmid N,\ \exp(t_i)<s\le\exp(2t_i)\}.
~~~
They lie below $`\exp(L^{15/32})`$ and each has reciprocal mass $`\log 2+o(1)`$ uniformly. The [pool data](https://github.com/Goldbach-Proofs/binary-goldbach-chowla/blob/v1.0.0/Conjectures/Goldbach/MoebiusShiftedPrimesLargeShift.lean#L10800-L10806) use $`V_i=\sum_{s\in{\cal P}_i}1/s`$; the normalized mass with $`1/(s+1)`$ is at most 1. Select any k indices spaced at least three apart, so their $`t_i`$ grow by factors at least 8 and each cardinality is at most $`\exp(2t_i)`$. Here k and $`A_0`$ are furnished by the minor estimate for $`C_\alpha=1,C_\beta=2000,A_{\rm pos}=10000`$; the major estimate uses these choices with $`A_{\rm maj}=10000`$. The source shifts are **both N**.

Use complete dyads $`x\sim U,\ y\sim V`$, meaning $`U<x\le2U,\ V<y\le2V`$, with $`U,V\ge N^{1/50},\ N/(4L^8)\le UV\le N`$. The first coefficient is precisely

~~~math
 \alpha(x)=\mu(x)1_{(x,N)=1}1_{P^-(x)>z},
 \qquad z=\lfloor\exp(L^{1/2-1/64})\rfloor,
~~~
and $`|\beta(y)|\le L^{2000}`$, supported on $`(y,N)=1`$. These meet both size ranges and the minor roughness requirement. Write $`{\cal A}`$ for the products of one prime in each selected pool. In the [energy definition](https://github.com/Goldbach-Proofs/binary-goldbach-chowla/blob/v1.0.0/Conjectures/Goldbach/BinaryChowlaMoebius.lean#L8518-L8555) the two main sums agree for this exact first coefficient, as is also seen [here](https://github.com/Goldbach-Proofs/binary-goldbach-chowla/blob/v1.0.0/Conjectures/Goldbach/BinaryChowlaMoebius.lean#L16285-L16302). Thus for each source partition function $`J_j(d)`$ supported on $`2^j<d<4\cdot2^j`$,

~~~math
 \sum_{1\le v\le N/2^j}
 \left|\sum_{d\in{\cal A}}J_j(d)
          \sum_{\substack{x\sim U,y\sim V\\N-xy=dv}}\alpha(x)\beta(y)\right|^2
       \ll_k N\,2^j L^{-10000}.
~~~
More precisely the full energy includes $`  |v|\le\lfloor(4UV+N)/2^j\rfloor+1 `$, so restriction to the displayed range is legitimate after taking the square. The factor $`(\prod V_i)^2`$ has been absorbed. Cauchy therefore permits arbitrary bounded coefficients of v in the corresponding linear sum with bound $`O_k(NL^{-5000})`$.

Let T indicate a hit on at least $`3k`$ different pools. For arbitrary $`|\xi_r|\le1`$, write

~~~math
 X_\xi(m)=\sum_{r\in{\cal R},\ r\mid m}\xi_r,\qquad
 F(m)=\lambda(m)T(m) X_\xi(m).
~~~
We prove

~~~math
                             [P,F]\ll N/L^{60}.                       \tag{7}
~~~
In a Type II sum with the dyads above, partition $`m=N-xy\in I\subseteq J`$ into its exact patterns of hit pools (at most $`2^{m_0}\le L`$). For each pattern with T=1, select the first, fourth, seventh, and so on among its hits up to k indices. Write $`m=dv`$ by extracting one prime from each selected pool. The r markers have no prime from those pools, hence $`X_\xi(dv)=X_\xi(v)`$. The Liouville weight is exactly $`(-1)^k\lambda(v)`$. For m without repeated pool primes the multiplicity factor needed is

~~~math
 \prod_{\rm selected\ i}(1+\omega_{{\cal P}_i}(v))^{-1}
~~~
where $`\omega_{\mathcal P}`$ counts distinct prime factors in the pool. The unselected hit tests are on v only. Rows with repeated pool primes are at most $`O(N\exp(-L^{1/32}))`$ by summing $`N/s^2`$; any error on a row is bounded by a fixed power of L times $`\tau(m)\tau(N-m)`$ before summing over patterns. Cauchy and fixed divisor moments absorb these errors, using $`\tau(u)^j\le\tau_{2^j}(u)`$ for integer j. The interval $`dv\in I`$ is separated by truncated Perron at half-integer endpoints with real part $`1/L`$, height $`N^{40}`$, total coefficient mass $`O(L)`$ and error $`O(N^{-39})`$ per cutoff. The resulting $`d^{-s}`$ factors split across the selected primes. For a complex coefficient of modulus at most 1 on each selected prime, resolve real and imaginary parts by positive and negative layer cakes. Subsets of reciprocal mass below $`1/8`$ are differences of the full pool and its complement, both admissible. Thus the **linear** estimate above costs at most a factor $`8^k`$; one has not inserted complex weights in either energy theorem. Summing over the $`O(L)`$ dyadic partition functions, which sum to 1 on $`1\le d\le N`$, proves

~~~math
 \sum_{\substack{x\sim U,y\sim V\\N-xy\in I}}\alpha(x)\beta(y)F(N-xy)
       \ll N/L^{4000}.                                              \tag{8}
~~~

The needed Type I estimate, for every such I, is

~~~math
 \sum_{e\le N^{.041}} b_e
          \sum_{\substack{m\in I\\m\equiv N\bmod e}}F(m)
       \ll_C N/L^C,\qquad |b_e|\le L^{O(1)}\tau(e)^{O(1)}.           \tag{9}
~~~
Expand $`T(m)=\sum_{j\mid m}c_j`$ by subset inversion on the pool primes. Here j is squarefree and $`|c_j|\le2^{\omega(j)}`$. Truncate $`j\le\exp(L^{.8})`$. By Rankin with exponent $`L^{-1/2}`$ the integers supporting the omitted terms number
$`\ll N\exp(-L^{.3})\prod_{s\le\exp(\sqrt L)}(1+s^{-1+1/\sqrt L})`$;
the product is $`L^{O(1)}`$. All costs on a row are bounded by fixed divisor powers and logarithms, so the omitted terms are acceptable. For the rest write $`m=rju`$ since $`(r,j)=1`$. The restriction on u is impossible or one residue class modulo $`e/(e,rj)`$.

For any class mod $`q\le N`$ and interval up to $`Z\le N`$, Dirichlet GRH gives

~~~math
                   \left|\sum_{u\equiv c\bmod q}\lambda(u)\right|
                              \ll Z^{1/2} N^{o(1)}.                 \tag{10}
~~~
For completeness, divide out $`(c,q)`$ and use complete multiplicativity to reduce to a unit class. Character expansion is an average. For each character $`\chi`$, the series is $`L(2s,\chi^2)/L(s,\chi)`$. On $`\Re s\ge1/2+\eta`$, with $`\eta>0`$ fixed, the numerator is absolutely bounded and the reciprocal of the primitive denominator is $`(q(2+|\Im s|))^{o(1)}`$ by the Littlewood bound under GRH. This is the zeta bound for the principal character and requires GRH for the inducing primitive character otherwise. The imprimitive factors cost at most $`\prod_{p\mid q}(1-p^{-1/2-\eta})^{-1}=N^{o(1)}`$. The reciprocal bound also follows by taking the analytic logarithm of the primitive L-function, normalizing zeta by $`(s-1)/(s+1)`$ in the principal case. In the disk about $`2+it`$ of radius $`3/2-\eta/4`$ the real part of this logarithm is bounded above by $`O_\eta(\log(q(2+|t|)))`$ by polynomial growth. Borel–Carathéodory gives this bound for its modulus at radius $`3/2-\eta/2`$; at radius $`1/2`$ it is bounded by the Euler product. Three circles to radius $`3/2-\eta`$ yields a strictly smaller power of the logarithm. Truncated Perron at half-integers with height $`N^4`$, shifting to $`1/2+\eta`$, gives (10) on letting the fixed exponent be arbitrarily small. The pole of zeta at 1 gives a zero of its reciprocal, not a residue. Thus the retained part of (9) costs at most

~~~math
 N^{.041+o(1)}\sum_{r\le N^{.41}}\sqrt{N/r}\ll N^{.746+o(1)}.
~~~

To pass to P, the following specifies the exact decomposition used in Section 5 of the [prime-pool note](../PROGRESS.md#spectral-alternative-two-sided-prime-pool-deletion). Replace P on J by $`1_{(n,N)=1}\Lambda(n)/\log n`$ with cost $`N^{1/2+o(1)}`$ for prime powers and prime divisors of N. For a Möbius variable write $`d=bv`$ with $`P^+(b)\le z<P^-(v)`$ and let $`\mu_s,\mu_b`$ split $`\mu`$ according to $`v\le Y_0`$ or $`v>Y_0`$, $`Y_0=2^{\lceil\log_2(N)/50\rceil}`$. The exact identity is

~~~math
 \Lambda=\Lambda_{\le Y_0}+\mu_s*\log-\mu_s*1*\Lambda_{\le Y_0}
                              +\mu_b*1*\Lambda_{>Y_0}.
~~~
As before Rankin with exponent $`1/\log z`$ discards $`b>N^{.0001}`$ at cost $`O_C(NL^{-C})`$: the number of rows is $`\ll N\exp(-.0001L/\log z)L^{O(1)}`$. The first term vanishes. In the middle terms impose $`(at,N)=1`$ for $`a=bv`$ or $`a=bvr'`$ with $`r'\le Y_0`$ by $`(a,N)=1,\sum_{k'\mid(t,N)}\mu(k')`$. Terms with $`k'>N^{.0001}`$ cost $`N^{1-.0001+o(1)}`$ by counting multiples. Then $`e=ak'\le N^{.0402+o(1)}`$; (9) applies also to the separated weight $`\log t=\log n-\log a`$ by partial summation. The final term has $`x=v>Y_0,\ y=btr'>Y_0`$ with exactly the first coefficient in (8) and

~~~math
 \beta(y)=1_{(y,N)=1}\sum_{\substack{btr'=y\\P^+(b)\le z,\,b\le N^{.0001}\\r'>Y_0}}
                                                   \mu(b)\Lambda(r').
~~~
Its modulus is $`\le L\tau(y)^2`$. On truncating it at $`L^{2000}`$, affected rows have $`\tau(n)>L^{999}`$; the cost is $`\ll L^{-998}\sum_{n<N}\tau(n)^4\ll NL^{-980}`$, since F is bounded. Complete dyads starting at $`Y_0`$ that meet $`xy\in J`$ automatically satisfy the required product conditions. Apply (8) on $`O(L^2)`$ dyads with the factor $`1/\log n`$ inserted by partial summation. This proves (7).

## 3. Unweighted rarity of few hits

It remains to bound $`[P,(1-T)X_{\mathcal R}]`$. Choose any set of fewer than $`3k`$ exceptional pools, requiring no hit outside it. For each r use the even Bonferroni truncation at the first even integer above $`100l`$ on the other pool primes. The moduli are $`rj\le N^{.41+o(1)}`$ with $`j`$ supported only on those primes. All are coprime to N. The factorization into r and j is unique, so BV gives $`O(N/L^{80})`$ total error for this set of exceptional pools. The density factor besides $`1/\varphi(r)`$ is bounded above by

~~~math
 \prod_{\rm other\ s}\left(1-\frac1{s-1}\right)+O(L^{-10})
 \ll_k L^{-7/16+o(1)}.
~~~
Indeed the sum of $`1/(s-1)`$ is $`(7/16+o(1))l`$, and the factorial bound on the first omitted symmetric sum suffices for the truncation error. The $`O_k((1+l)^{3k})`$ choices of exceptional pools are harmless. Together with (7), choosing $`\xi_r`$ as the sign of the individual discrepancies, this proves (1).

## 4. Upper bounds for W and W on the many-pool part

Put $`F_0=N^{.04},\ Z_0=\log F_0`$. On J we have $`P(n)\le w_{F_0}(n)^2`$. For $`u=r`$, or $`u=rs`$ with s any pool prime, write $`m=uh`$. In both cases $`u`$ is squarefree and prime to N. Set

~~~math
 B_X^{(u)}(h)=\sum_{\substack{d\mid h\\(d,u)=1}}\mu(d)\log(X/d)_+ .
~~~
The exact expansion

~~~math
      w_D(uh)=Y^{-1}\sum_{\substack{v\mid u\\v\le D}}\mu(v)B_{D/v}^{(u)}(h)
                                                                    \tag{11}
~~~
requires no coprimality of u and h. In $`w_{F_0}(N-uh)`$ all hits at primes of u are impossible. Expand the two squares and use integer CRT in h on $`uh\in J`$. Total rounding cost, summed over r and also over s when present, is

~~~math
           \ll N^{.41+o(1)} D^2 F_0^2\ll N^{.99+o(1)} .
~~~
For every $`v,v'`$ in (11) the density for
$`B_{D/v}^{(u)}(h)B_{D/v'}^{(u)}(h)w_{F_0}(N-uh)^2/Y^2`$, without the factor $`|J|/u`$, equals

~~~math
 \mathfrak S_u\,\frac{\min(Y-\log v,Y-\log v')}{Y^2 Z_0}
                  +O\bigl(l^{O(1)}L^{-3}\bigr),
 \qquad
 \mathfrak S_u=\mathfrak S\prod_{p\mid u}
              (1-1/p)^{-2}\bigl(1-(p-1)^{-2}\bigr)^{-1}.           \tag{12}
~~~
Here all nonzero cutoff logarithms are comparable to L: in family I the prime r exceeds D and is absent from v; in II the product $`rs\le N^{.11+o(1)}`$. To see (12), use the two-pair local calculation in Section 4 of the [square note](uniform-spectral-square.md). At $`p\nmid u`$, the residues $`0,N/u\bmod p`$ coincide exactly for $`p\mid N`$; at $`p\mid u`$ both divisor expansions omit p. The local series at these omitted primes is therefore 1 before division by the two zeta quotients, giving the indicated correction after division. Their number is bounded by 3, all are at least $`\exp(L^{1/32})`$, and their absolute coefficient sums with two logarithmic moments stay bounded. For unequal cutoffs $`X,X'`$, equation (8) there becomes

~~~math
 \sum_{j\le\min(X/c,X'/c')}\frac1j\Psi(X/(cj))\Psi(X'/(c'j))
          =\min(\log X,\log X')+O(1+\log(cc'))
~~~
for the positive integer convolution indices $`c,c'`$, where
$`\Psi(t)=\sum_{d\le t}\mu(d)\log(t/d)/d=1+O((1+\log t)^{-2})`$ for $`t\ge1`$. Group j by dyadic distance to the smaller endpoint. This proves (12), including its stated uniformity.

For $`u=r`$, (11)–(12) are $`O(\mathfrak S/L^2)`$ after summing over $`v,v'`$. This gives (4). For $`u=rs`$, pair the terms for v and $`vs`$ with $`v\mid r`$, and similarly for $`v'`$. Both members are present or both absent. The signed second difference of the minimum function has modulus at most $`2\log s`$. The resulting density is

~~~math
                 \ll \frac{\mathfrak S\log s+l^{O(1)}}{L^3}.
~~~
Since T implies at least one pool hit, positivity gives (6) on summing this estimate with factor $`|J|/(rs)`$ over all r and s, using
$`\sum_s(\log s)/s\ll L^{15/32},\ \sum_s1/s\ll l`$.

## 5. An orthogonal increment that survives W

Now take the *full* family II. Let

~~~math
 E_1=D/r,\quad E_2=E_1N^{\kappa},\quad \kappa=.0003,\qquad
 G_r(h)=\frac{ B_{E_2}^{(r)}(h)-B_{E_1}^{(r)}(h)}Y.
~~~
We claim the two genuine prime sums satisfy

~~~math
 \begin{aligned}
 \sum_{r\in{\rm II}}\sum_{p+rh=N,\ p\in J\ {\rm prime}}G_r(h)^2
       &=(16\kappa c+o(1))S,\\
 \sum_{r\in{\rm II}}\sum_{p+rh=N,\ p\in J\ {\rm prime}}w_D(rh)G_r(h)
       &=(-16\kappa c+o(1))S,\qquad c=\log(35/34)\log(75/74).
 \end{aligned}                                                     \tag{13}
~~~
Cauchy on these same rows gives (5).

**Distribution input.** On expanding (11) and $`G_r`$, every prime modulus condition is $`p\equiv N\bmod rj`$, where j is an lcm with $`(j,r)=1,\ j\le D E_2`$; here $`E_2<D`$. The modulus satisfies $`rj\le D^2N^\kappa`$. Those with $`(j,N)>1`$ contribute nothing since $`p>rj`$ on J. For the rest one may replace counts by $`\operatorname{Li}(J)/\varphi(rj)`$ in total with error $`O(N/L^{20})`$, as follows.

Use [Maynard, *Primes in arithmetic progressions to large moduli III*, Theorem 1.2](https://arxiv.org/pdf/2006.08250#page=3) with the **fixed** exponent $`\delta=.0006`$ at each endpoint $`x=N^{1+o(1)}`$ of J (using the integer immediately below the lower endpoint). Subdivide both prime-exponent windows into fixed bins of width at most .00005. Take $`Q_2=N^{a_+},Q_3=N^{b_+}`$ from the upper exponents of the bin and $`Q_1=x^{1/2+\delta}/(Q_2Q_3)`$. For any $`r=ab`$ in the bin,
$`jQ_2Q_3\le N^{.5003+.0001}<x^{1/2+\delta}`$, so $`j\le Q_1`$.
Measured relative to x, the required exponent inequalities hold with strict room:

~~~math
 .034>.024=40\delta,\quad .035<.05-7\delta,\quad
 .034+.074>.1+12\delta,\quad .075+.6\cdot.035<.1-4\delta .
~~~
Choose $`q_1=j,q_2=a,q_3=b`$ and the class $`N\bmod ja`$ *before* b is chosen, then $`N\bmod jab`$. This is allowed by the nested supremum. For each triple the aggregate coefficient of the lcm expansion is $`O(3^{\omega(j)})`$. The theorem with arbitrary log savings permits this weight by Cauchy, using the trivial prime discrepancy $`O(NL/(jab))`$ and $`\sum_{j\le N}\mu^2(j)9^{\omega(j)}/j\ll L^9`$. The PNT replacement of $`\pi`$ by $`\operatorname{Li}`$ is equally harmless. The number of bins is fixed. In particular this argument does not use a beyond-half theorem with a bounded absolute shift parameter.

**Main terms.** Write $`B_X=B_X^{(r)}`$. After extracting $`1/\varphi(r)`$ the unit density for $`B_XB_{X'}`$ is

~~~math
               \mathfrak S_r'\min(\log X,\log X')+O(l^{O(1)}),
       \qquad \mathfrak S_r'=\mathfrak S(1+O(N^{-.034})).
~~~
This is the one-pair form of (12) with hit probability $`1/(p-1)`$ for primes not dividing $`rN`$, zero otherwise. Omission of the two large primes in r changes the singular factor by $`1+O(N^{-.034})`$, as is also seen by taking $`Nr`$ in place of N in the local factors. Thus the density for $`G_r^2`$ is $`\mathfrak S_r'\kappa L/Y^2+O(l^{O(1)}/L^2)`$. In the mixed term the minimum difference for $`D/v`$ against $`E_2,E_1`$ is $`\kappa L`$ for $`v=1,a,b`$, and zero for $`v=ab`$. The three signs add to $`-1`$, giving the negative of the previous main term. Finally $`\theta_{\rm II}=c+o(1)`$ by Mertens, $`Y\sim L/4`$, and $`\operatorname{Li}(J)\sim N/L`$, proving (13).

This last increment establishes unsuppressed weighted mass on an explicit two-slot composite support. It does not evaluate $`[P,\lambda W X_{\rm II}(1-T)]`$. That signed sum is the unmeasured part even though the corresponding unweighted errors in (1) are summable.

