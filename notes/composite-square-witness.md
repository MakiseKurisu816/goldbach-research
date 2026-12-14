# A nonnegative, bounded-rank composite test and its square-root witness obstruction

## 1. Statement and scope

No zero hypothesis is used. Let $`N`$ tend to infinity through the even integers, $`L=\log N,\ l=\log L`$, and let $`w\ge0`$ be fixed, smooth, supported in $`(.26,.74)`$, not identically zero, with $`w(x)=w(1-x)`$. Write

~~~math
 [F,G]=\sum_{m+n=N}w(m/N)F(m)G(n),\quad
 P(m)=1_{m\ {\rm prime}},\quad g=[P,P],\quad I=\int w,
~~~

~~~math
 \mathfrak S=\prod_{p\mid N}(1-1/p)^{-1}
             \prod_{p\nmid N}(1-1/(p-1)^2),\qquad
 B=\mathfrak S NI/L^2,\qquad D=N^{1/4}\exp(-L/\sqrt l).
~~~
All sums on the line are ordered. Put $`W(m)=1_{(m,N)=1}A_D(m)^2`$, where the real Selberg linear form $`A_D`$ is specified in §2. Take $`Q=N^\alpha,\ .4\le\alpha\le .5`$, with $`\alpha`$ fixed or varying. For fixed $`0<\eta<.01`$ define two **genuine composite** columns

~~~math
 J(m)=W(m)1_{P^-(m)\le Q},\qquad J_\eta(m)=W(m)1_{N^\eta<P^-(m)\le Q},
 \qquad M_\alpha=\log\frac{1-\alpha}{\alpha}.
~~~
Here $`P^-`$ is the least prime factor. Every contributing row of $`J_\eta`$ has at most $`\lfloor1/\eta\rfloor`$ prime factors counted with multiplicity. Put $`a'=1/4-\eta/2,\ c'=1/a'`$ and

~~~math
 \Xi_\eta=2\left(\sqrt{4c'\eta/a'}+\sqrt{4(c'-4)}\right)^2=O(\eta).
~~~
We prove

~~~math
 \boxed{\quad
  8+g/B-8M_\alpha-\Xi_\eta-o_\eta(1)
     \ \le\ [J_\eta,J_\eta]/B\ \le\ 8+g/B+o(1).
 \quad}                                                        \tag{1}
~~~
For $`J`$ omit $`\Xi_\eta`$. For example $`\alpha=.49,\eta=.001`$ give $`8M_\alpha+\Xi_\eta<.70`$. A uniform lower bound $`8+c`$, $`c>0`$, for this last **nonnegative** test would suffice for a positive lower bound on g at the scale B. This bound is **not** proved. Neither the number 8 nor the value of a one-arm test is an additional gain.

There is a limitation on one natural route to that lower bound. On the line $`n=N-m`$, with $`(m,N)=1`$, consider **all** tests

~~~math
    T(m,n)=\sum_{\substack{d,e>1,\ de\le D^2\\
                   \mu^2(de)=1,\ (de,N)=1}}
                  b_{d,e}\,1_{d\mid m}1_{e\mid n},               \tag{2}
~~~
with real or complex coefficients depending arbitrarily on N. These locate actual pairs of composites: both divisors are nontrivial and below Q if $`\alpha\ge .5-2/\sqrt l`$. For smaller Q, restrict the terms to $`d,e\le Q`$ to have that support. On writing $`dm_*=w(m/N)1_{(m,N)=1}`$ for a discrete weight, one has

~~~math
 \boxed{\quad
 \sup_T\frac{\big|\sum_{m+n=N}dm_*\, A_D(m)A_D(n)\overline{T(m,n)}\big|^2}
                {\sum_{m+n=N}dm_*\, |T(m,n)|^2}
                  =o(B) .\quad}                                \tag{3}
~~~
Omit zero denominators. Thus projecting the square root of the true weight onto these signed witnesses, then using Cauchy on $`[J,J]`$, does not even recover a positive constant at scale B. For (1) itself the clipped support conditions of $`J_\eta`$ must not be dropped: (3) concerns (2), not a new test with a full rough mask multiplied into it. It does not constrain other nonlinear tests, larger joint levels, use of prime information inside the coefficients of sequences depending on m beyond (2), or the sign of any actual prime correlation.

## 2. The square and the exact finite probability spaces

For $`p\nmid N`$ let $`g_p=1/(p-1)`$, $`h_p=1/(p-2)`$; extend multiplicatively to squarefree integers prime to N, using $`g_1=h_1=1`$. For $`1\le x\le D`$, use

~~~math
 G(x)=\sum_{r\le x}^{*}h_r,\qquad
 \lambda_d(x)=\frac{\mu(d)h_d}{g_dG(x)}
                    \sum_{\substack{s\le x/d\\(d,s)=1}}^{*} h_s,\qquad
 A_x(m)=\sum_{d\le x,\ d\mid m}^{*}\lambda_d(x).
~~~
A star here means squarefree and prime to N. Set absent coefficients to zero. Since $`h_d/g_d=\prod_{p\mid d}(1+h_p)`$, adjoining all divisors of d shows $`|\lambda_d|\le1`$, with $`\lambda_1=1`$. In a single family of independent Bernoulli variables $`X_p`$ of means $`g_p`$ for $`p\le D^2,\ p\nmid N`$, use the same symbols for functions of the divisibility indicators, so $`1_{d\mid m}`$ is replaced by $`\prod_{p\mid d}X_p`$. Möbius inversion gives

~~~math
 y_r(x)=\sum_{r\mid d}^{*}\lambda_d(x)g_d
       =1_{r\le x}\frac{\mu(r)h_r}{G(x)}.
~~~
Indeed inversion on multiples is precisely the displayed formula for $`\lambda_d`$. For any two such forms, expanding the common prime factors gives

~~~math
 \mathbb E A_x A_z=\sum_r^* y_r(x)y_r(z)/h_r=1/G(\max(x,z)).
                                                                    \tag{4}
~~~
Equivalently $`A_x`$ is perpendicular to every nonconstant divisibility monomial of index $`1<d\le x`$:
$`\mathbb E[A_x\prod_{p\mid d}X_p]=g_d\sum_{r\mid d}y_r(x)/h_r=0`$.
The normalized inclusion probability of p under the $`A_x^2`$-tilted law is

~~~math
 \pi_p(x)=G(x)\mathbb E[X_pA_x^2]
  =\frac{g_p}{G(x)}\sum_{\substack{x/p<r\le x\\p\nmid r}}^* h_r .      \tag{5}
~~~
To see this, set $`X_p=1`$. For $`p\nmid r`$ the resulting y-coordinate is $`y_r+(1/g_p-1)y_{pr}`$, zero if $`pr\le x`$, and $`y_r`$ otherwise. This proves (5), including $`p>x`$.

Uniformly for $`1\le t\le D`$,

~~~math
       G(t)=\frac{\log t}{\mathfrak S}+O(l^C),\qquad
       \mathfrak S\ll l^C.                                          \tag{6}
~~~
For the first formula factor the series as $`\zeta(1+s)\sum a_r r^{-s}`$. The local factors of the second series are $`1-p^{-1-s}`$ for $`p\mid N`$ and $`(1+h_pp^{-s})(1-p^{-1-s})`$ otherwise. Its value at zero is $`1/\mathfrak S`$. The absolute moment $`\sum|a_r|r^{1/l}\ll l^C`$ follows by splitting $`p\mid N`$ at L: below L use Mertens and $`p^{1/l}\le e`$; above L use $`\#\{p\mid N:p>L\}\le L/l`$. Other local tails are absolutely summable. Convolving with the harmonic sum proves (6), including the tail $`r>t`$ by $`\log t\le\log r`$; the second estimate follows by the same prime split. In particular for $`x=N^{a+o(1)}`$, $`a\ge.20`$,

~~~math
 \pi_p(x)\le g_p,\qquad
 \pi_p(x)\ll g_p\,(\log p+l^C)/L .
~~~

Let X and Y be independent copies of the entire Bernoulli family. Write $`\mathcal A`$ for the event that no p has $`X_p=Y_p=1`$. Conditioning on $`\mathcal A`$ gives exactly the local CRT distribution of $`p\mid m,p\mid n`$: the two lone successes have probabilities $`1/p`$ each and the joint success is impossible. Its probability is $`\prod_{p\le D^2,p\nmid N}(1-g_p^2)\gg1`$, and

~~~math
   \frac{\varphi(N)}{N\Pr(\mathcal A)}
                 =(1+o(1))/\mathfrak S .
~~~
For any polynomial in the squarefree monomials with sum of absolute coefficients $`C_1`$, the weighted sum on the line with $`dm_*`$ is

~~~math
      NI\,\frac{\varphi(N)}N\,
            \frac{\mathbb E[1_{\mathcal A}F(X,Y)]}{\Pr(\mathcal A)}
                         +O_w(\tau(N)C_1).                         \tag{7}
~~~
Indeed each compatible pair of divisors imposes a single residue modulo their product; imposing also $`(m,N)=1`$ uses inclusion-exclusion on divisors of N. The two terms on the line and in the model for incompatible pairs are zero. Apply summation by parts to the weight. Since $`\tau(N)=\exp(O(L/l))`$, any fixed power of L times $`D^4\tau(N)`$ is smaller than $`N L^{-A}`$ for every fixed A.

## 3. Evaluating the full square and the actual pollution

Applying (7) to the uncut product, the probability of any common hit under the $`A_D(X)^2 A_D(Y)^2`$-tilted law is $`\le\sum_p\pi_p(D)^2=o(1)`$ by (5)–(6). Here and below an $`o(1)`$ is along the actual even integers, not just an average over N. Consequently

~~~math
        [W,W]=(16+o(1))B .
~~~
Likewise

~~~math
        [P,W]=(4+o(1))B .                                         \tag{8}
~~~
For (8), a prime on the support sharing a factor with N is one of at most $`O(L)`$ exceptional integers. Its costs even with a squared divisor bound are negligible. Expand $`A_D(n)^2=\sum_{k\mid n}c_k`$ with $`|c_k|\le\tau_3(k)`$, $`k\le D^2,\ (k,N)=1`$. Use ordinary prime Bombieri–Vinogradov with endpoints, followed by smooth partial summation. The model is $`(1+o(1))NI/L`$ times $`\sum c_k/\varphi(k)=1/G(D)`$ by (4). The weight $`\tau_3`$ is permitted by Cauchy between the unweighted arbitrarily strong logarithmic saving and the trivial individual bound $`O(NL/k)`$, using $`\sum_{k\le D^2}\tau_3(k)^2/k\ll L^9`$.

Put $`R(m)=1_{(m,N)=1}1_{P^-(m)>Q}`$ on the support of w. We have $`W=J+R`$, since $`Q>D`$. Write $`R=P_0+E`$ for its actual prime and composite parts. The negligible exceptional primes above give $`[P_0,P_0]=g+o(B)`$. Every m in E is $`pr`$ with two primes $`p,r>Q`$, as $`Q^3>N`$. We claim

~~~math
          [E,W]=(4M_\alpha+o(1))B .                              \tag{9}
~~~
For completeness, first omit the coprimality with N from this composite sequence, at a cost $`O(N^{1-.4+o(1)})`$ since a prime factor exceeding Q must then divide N. This is an estimate on the actual weighted line using $`A_D^2`$; we have used $`(m,N)=(n,N)`$ to lift the common restriction only once. Use half the ordered convolution of the two primes. Squares cost $`O(N^{1/2+o(1)})`$ and require no special distribution claim. The total smooth mass of this convolution, including the factor $`1/2`$, is

~~~math
        \frac{NI}{L}(M_\alpha+o(1)).
~~~
Indeed replace each prime by its prime integral by the prime number theorem and partial summation. On writing $`pr=Ny,\ t=\log_N p`$ the inner density is $`dt/(t(1-t+(\log y)/L))`$ for $`\alpha<t<1-\alpha+(\log y)/L`$, truncated to the empty interval if needed. Its half-integral is $`M_\alpha+O(1/L)`$ uniformly on the support. The PNT errors are uniform for the stated range of $`\alpha`$, by summing the reciprocal integers in the second variable.

Here is the progression estimate used on this ordered convolution. Each $`k`$ in the square is supported on primes at most $`D<Q`$, so both factors are automatic units. It suffices to show arbitrarily strong log savings without $`\tau_3(k)`$ first, since the product coefficients are bounded. Use dyadic factors of lengths $`U,V\gg N^{.4}`$ with $`UV\asymp N`$, cutting at Q, and Mellin inversion of w. The separable coefficients have modulus bounded by 1 with smooth Mellin phases $`p^{it},r^{it}`$; truncate $`|t|`$ at a sufficiently large log power with negligible cost by rapid decay, using the trivial progression and principal estimates $`O(NL/k)`$. For the nonprincipal characters modulo k, group by primitive conductor $`c>1,\ k=hc`$. There are no extra prime exclusions. Conductors through $`L^{A_0}`$ give arbitrary log savings by Siegel–Walfisz and partial summation; the character multiplicity after division by $`\varphi(k)`$ costs only log powers. For $`c\asymp T`$ larger, Cauchy and the multiplicative large sieve bound each dyad, at fixed h, by

~~~math
 \ll \frac{\sqrt{UV}}{T\varphi(h)}
               \sqrt{(U+T^2)(V+T^2)}
 \ll \frac{1}{\varphi(h)}
        \left(\frac NT+\frac{N}{\sqrt{\min(U,V)}}+\sqrt N T\right).
~~~
Here use $`\varphi(hc)\ge\varphi(h)\varphi(c)`$. The restriction on k is retained in the principal model and discarded by positivity for upper bounds on the nonprincipal moment. Sum $`1/\varphi(h)`$ and the dyads, using $`T\ll D^2`$, choosing $`A_0`$ sufficiently large. This proves the claimed estimate. The same weighted expansion as in (8) yields (9).

Now the exact expansion with symmetric w gives

~~~math
   [J,J]=[W,W]-2[P_0,W]+[P_0,P_0]-2[E,J]-[E,E].
                                                                  \tag{10}
~~~
Here $`0\le2[E,J]+[E,E]\le2[E,W]`$. This proves (1) for J. In particular for the fully explicit cap-one column R, the linear small-factor charge vanishes and the one-sided Selberg deficit, measured against the prime model in (8) before normalization, is $`O_{w,A}(N L^{-A})`$ for each fixed A by BV and $`R\ge P_0`$. But a positive lower bound on $`[R,R]`$ does not follow from these charges. The actual one-way comparison is

~~~math
            g\ \ge\ [R,R]-(8M_\alpha+o(1))B .                    \tag{11}
~~~
More generally for $`0\le b\le1`$ and $`U_0(b)=\sum_m w(m/N)b_m(1-R(m))`$, the supremum of $`[b,b]-2U_0(b)`$ is exactly $`[R,R]`$. Drop every pair not on the two R supports by the union bound and use the cap; take $`b=R`$ for equality. This is why just optimizing a candidate column's close fit to the linear tests cannot manufacture a strict gain. To retain exact logarithmic accuracy in the one-sided deficit one uses the integral $`\int w(t/N)dt/\log t`$ divided by $`G(D)`$, not its leading approximation $`4B`$.

## 4. Two fixed-rank columns, with an absolute loss

Set $`D'=DN^{-\eta/2}`$. On the set $`P^-m\le N^\eta`$, replace the first $`A_D(m)`$ by $`A_{D'}(m)`$ in the norm with discrete weight $`dm_* A_D(n)^2`$. The squared cost of the difference on **all** m is at most

~~~math
  \left(4(c'-4)+o_\eta(1)\right)B.
~~~
Indeed take the nonnegative polynomial $`(A_D(X)-A_{D'}(X))^2 A_D(Y)^2`$ in (7), discard $`1_{\mathcal A}`$ for an upper bound, and use (4). Its independent mean is
$`(1/G(D')-1/G(D))/G(D)`$. For the replaced form use
$`1_{P^-m\le N^\eta}\le\sum_{p\le N^\eta,p\nmid N}X_p`$ on the coprime rows. This now costs in squared norm at most

~~~math
   (4c'+o_\eta(1))B\sum_{p\le N^\eta,p\nmid N}\pi_p(D')
                    +o_\eta(B)
        \ \le\ (4c'\eta/a'+o_\eta(1)) B .
~~~
The CRT error is allowed because $`N^\eta (D')^2D^2=D^4`$. For the last inequality use (5), bound the inner sum by $`G(D')-G(D'/p)`$, then use (6), $`\sum_{p\le N^\eta}(\log p)/(p-1)\le\eta L+O(1)`$, and $`\sum_{2<p\le N^\eta}1/(p-1)\ll l`$. Here $`\eta<a'`$. Add the two square roots, square, and use the union bound on the two endpoints. This proves exactly the cost $`\Xi_\eta+o_\eta(1)`$ in (1), with no growing divisor factor on the rows discarded.

## 5. Why even unrestricted square-root witness coefficients fail

Let $`\|T\|_0^2=\mathbb E[|T|^2\mid\mathcal A]`$ and $`\|T\|_i^2=\mathbb E|T|^2`$, where the second norm uses the independent law. The key first fact, valid for every T in (2), is

~~~math
       \mathbb E[A_D(X)A_D(Y)\overline T]=0 .
~~~
Indeed at least one index of every monomial is in $`(1,D]`$, so §2 applies on that leg. We need quantitative control in passing to the actual, not the independent, law.

**Extension of a local norm.** Holding other variables fixed, write $`T_{ij}`$ for the four values on $`(X_p,Y_p)=(i,j)`$. No allowed monomial uses both indicators for the same p. Hence $`T_{11}=T_{10}+T_{01}-T_{00}`$. At this p let $`E_p`$ be the mean square on the locally conditioned law, of weights $`1-2/p,1/p,1/p`$. Then

~~~math
      g_p^2 |T_{11}|^2 \le 3p g_p^2 E_p\ll p^{-1} E_p.
~~~
Consequently undoing this one conditioning multiplies the bound for the squared norm by at most $`1+C/p`$. This comparison is valid with any other local measures left in place. Undoing it at all primes through $`2T_0`$ costs at most $`(\log(3T_0))^C`$ after changing an absolute constant, by Mertens. In particular $`\|T\|_i\ll L^C\|T\|_0`$.

**Only extend up to the largest common prime.** Partition $`\mathcal A^c`$ by the dyad $`T_0\le p<2T_0`$ of the largest simultaneous hit. Denote such an event by $`\mathcal B`$. By the preceding extension bound, since no prime above this dyad is hit simultaneously,

~~~math
       \mathbb E[1_{\mathcal B}|T|^2]\ll(\log(3T_0))^C\|T\|_0^2 .
~~~
Independence and (5) give

~~~math
  \mathbb E[1_{\mathcal B} A_D(X)^2 A_D(Y)^2]
       \le G(D)^{-2}\sum_{T_0\le p<2T_0,\ p\nmid N}\pi_p(D)^2
       \ll G(D)^{-2}\frac{(\log(3T_0)+l^C)^2}{L^2 T_0}.
~~~
Apply Cauchy separately, then sum the **dyadic** bounds; all fixed powers of $`\log(3T_0)`$ against $`1/\sqrt{T_0}`$ are summable. Thus

~~~math
  |\mathbb E[1_\mathcal A A_D(X)A_D(Y)\overline T]|
       \ll \frac{l^C}{L G(D)}\,\|T\|_0.                            \tag{12}
~~~
The full independent expectation was zero. Extending at all primes before the split would not give the same saving.

**Unrestricted coefficients and true rounding.** To use (7) uniformly, expand T in the independent orthogonal basis

~~~math
    \prod_{p\mid r}(X_p-g_p)\prod_{p\mid s}(Y_p-g_p).
~~~
Its indices have $`rs\le D^2`$ squarefree, allowing either unit. Their squared norms are $`\prod_{p\mid rs}g_p(1-g_p)\gg1/(rs)`$, since
$`p g_p(1-g_p)=1-1/(p-1)^2`$ and the product over odd primes stays positive. Returning each such basis vector to the monomials has coefficient absolute sum $`\prod_{p\mid rs}(1+g_p)\ll L^C`$. By Cauchy and $`\sum_{rs\le D^2}rs\ll D^4L`$,

~~~math
       \sum_{d,e}|b_{d,e}|\ll D^2 L^C\|T\|_i
                                  \ll D^2L^C\|T\|_0 .
~~~
Therefore the (7) rounding errors on $`|T|^2`$ and $`A_D(X)A_D(Y)\overline T`$ are respectively $`O_A(NL^{-A})\|T\|_0^2`$ and $`O_A(NL^{-A})\|T\|_0`$ for arbitrary fixed A. The denominator of (3) is $`(1+o(1))NI\varphi(N)\|T\|_0^2/N`$. Combining (6), (7), (12) in the numerator gives (3), in fact a bound $`O(l^C/L^2)B`$. This holds for a best test chosen after inspecting N, not just a preselected basis element.

The obstruction has a precise boundary: it applies to the indicated signed square root and divisor-polynomial test space with the two nontrivial indices and the joint level in (2). In particular it is **not** an assertion that the positive square $`[J_\eta,J_\eta]`$ is small.
