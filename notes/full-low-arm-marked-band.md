# A fixed positive net in the entire low least-prime band, for one Boolean class of true divisors

This is a calculation in the matched two-cap comparison of [JM](two-cap-joint-mirror-completion.md) §1. It exhausts one class of **divisors**, not all the rows that contain them. The calculation uses a first derivative; it is not an improvement of the fourth-derivative bound in [the four-tag calculation](exhaustive-small-subset-completion.md) (EY). Here the least-prime band includes **every** eligible left profile, only its upper end is held fixed, and the two prime intervals are slightly wider.

## 1. Actual decomposition and claim

For even $`N`$ let $`\ell=\log N`$, $`J=[N/\ell^8,N-N/\ell^8]\cap\mathbb Z`$, $`J_-=\{m\in J:m<N/2\}`$, $`B=\sqrt N/\ell^A`$ with the usual fixed large $`A`$, $`H=\mathfrak S(N)N/(2\ell^2)`$ with the full binary singular series. Use $`[f,g]=\sum_{m\in J}f(m)g(N-m)`$, $`P`$ the prime indicator, $`h=P+S_B`$ with the balanced squarefree semiprime indicator. Take $`\eta>0`$ sufficiently small and fixed first, then $`N\to\infty`$, and finally $`\eta\downarrow0`$. Set

~~~math
 \sigma=10^{-9},\qquad 0<\eta<\sigma/2,\qquad
 \delta=\eta^{.999},\quad D=B/N^\delta,\quad a=1/\log(1/\eta).
~~~
The fixed $`\sigma`$ here is **not** the shrinking $`10^{20}\delta`$ of EY.

Use

~~~math
 M_{\alpha,Y}(m)=\mu^2(m)1_{P^-m>N^\alpha}\sum_{d\mid m,\ d\le Y}\mu(d),
 \quad U=(M_{\eta,B}-h)_+,\quad C=M_{\eta,B}-M_{\eta,D}.
~~~
On $`J_-`$ put $`A_L=(U-C)_+`$ and $`B_L=A_L-(M_{\eta,D}-h)`$. In particular the positive prime payment in the original matched comparison retains the true negative part of $`M_{\eta,B}-h`$. On $`n=N-m`$ keep exactly JM §1's right arm $`A_R`$: the original TC $`W_\beta-h`$ when the left half-divisor gap $`\gamma(m)\le a/2`$, and $`M_{\beta,B/N^{a/4}}-h`$ otherwise, $`\beta=\eta`$ or $`a^2`$. No deletion or extra angular test is used. Define

~~~math
 \mathcal B(E)=\sum_{m\in E}\big(B_L(m)P(N-m)+A_L(m)A_R(N-m;m)\big).
~~~
Then $`g(N)/(2H)\simeq\mathcal B(J_-)/H`$ as in JM, with $`g`$ the ordered prime count and $`\simeq`$ an absolute $`N`$-limsup error $`O_j(\eta^j)`$ for every fixed $`j`$.

Take the whole set

~~~math
          \mathcal G=\{m\in J_-:\mu^2(m)=1,\quad
                                         N^\eta<P^-m\le N^\sigma\}.
~~~
We impose no other condition on the small primes or their number. Use the Boolean test $`J_*(d)`$ that $`d`$ has at least one prime with exponent $`\log_N q`$ in **each** of

~~~math
                       (.028,.032],\qquad(.074,.080].
~~~
This contains the two original intervals. On $`\mathcal G`$ let $`p=P^-m`$ and put

~~~math
  K_*(m)=-\sum_{\substack{d\mid m/p\\D/p<d\le D}}\mu(d)J_*(d),
 \qquad
  K_\circ(m)=-\sum_{\substack{d\mid m/p\\D/p<d\le D}}\mu(d)(1-J_*(d)),
                                                                    \tag{1}
~~~
extending both by zero elsewhere. We prove

~~~math
 \boxed{\displaystyle
 \liminf_{\eta\downarrow0}\liminf_{2\mid N\to\infty}
                         \frac{[K_*,P]}H>2\cdot10^{-17}.}          \tag{2}
~~~
This is the net after **all** eligible terms of either sign are included. A divisor is counted once, not once per way to mark its primes.

The precise budget where (2) occurs is

~~~math
 \boxed{\displaystyle
       \frac{g(N)}{2H}\simeq
       \frac{\mathcal B(J_-\setminus\mathcal G)}H+
             \frac{[K_\circ,P]}H+\frac{[K_*,P]}H .}                 \tag{3}
~~~
Indeed, as in EY §1, the true products of $`1_\mathcal G A_L`$ with the two right prefix columns before subtracting $`h`$ are jointly superpower-small, after separating the actual two gap branches. The restriction on the least prime is a left-only comparison at fixed $`\eta`$, so is permitted by the same tests; the balanced semiprime pairing is negligible. Hence $`\mathcal B(\mathcal G)/H\simeq[1_\mathcal G(B_L-A_L),P]/H`$. As $`h(m)=0`$ on $`\mathcal G`$, the left difference is $`-M_{\eta,D}`$. Pairing its divisors with and without the true $`p`$ gives (1) and (3). This is calibration on the **whole band**, not a signed test on a subset chosen by the opposite integer. In (3) the original prime payment for this band has already been charged; it must not be added a second time.

## 2. Fixed-target prime estimate with an explicit error at the fixed endpoint

Let $`M^*_{\alpha,D}`$ mean the exact $`M_{\alpha,D}`$ with $`J_*(d)`$ inserted in the divisor sum. Since $`p\le N^\sigma`$ cannot be a marked prime, $`J_*(pd)=J_*(d)`$ for all $`d\mid m/p`$ on $`\mathcal G`$. This crucially gives the **pointwise** identity

~~~math
             K_*=-1_{J_-}(M^*_{\eta,D}-M^*_{\sigma,D}).             \tag{4}
~~~
For $`\alpha=\eta,\sigma`$ put

~~~math
 \Psi_\alpha=\sum_{\substack{d\le D\\P^-d>N^\alpha}}\mu(d)J_*(d)/d .
~~~
In the fixed-$`\eta`$ limit the estimates needed are

~~~math
 \left|\frac{[1_{J_-}M^*_{\alpha,D},P]}H-
                  \frac{e^{-\gamma_E}}\alpha\Psi_\alpha\right|
       \le \mathcal E_\alpha+o_\eta(1),\qquad
 \mathcal E_\eta=O_j(\eta^j)\ (\forall j),\quad
 \mathcal E_\sigma<10^{-55}.                                      \tag{5}
~~~
Here $`\gamma_E`$ is Euler's constant. The first bound is not being applied to the fixed second endpoint.

To verify (5), write $`m=df`$ with $`P^-d>N^\alpha`$ and test the actual prime $`N-m`$ on $`(N/2,N-N/\ell^8]`$, up to integer endpoint conventions. No genuine shared prime of $`N`$ with $`m`$ is possible. Sieve $`f`$ to $`N^\alpha`$ omitting primes of $`N`$, with $`(d,N)=1`$. The squarefree condition on m can be dropped and restored at $`o_\eta(H)`$ cost by the reciprocal-square tail above $`N^\alpha`$ and the divisor bound. The progression modulus after each sieve term is $`dc'`$ with $`P^+c'\le N^\alpha`$. It recovers d from the entire part above $`N^\alpha`$. Use the least prime of d in each of the two required intervals as $`q_2,q_3`$ and $`q_1=dc'/(q_2q_3)`$, even when d offers many choices.

Use the grouped upper and lower inequalities of PL §3, separately according to the sign of $`\mu(d)`$. Take $`\xi=10^{-5}`$ and even orders $`k_i=2\lfloor\xi/(100\alpha)\rfloor+2i`$ in logarithmically halved groups starting at $`N^\alpha`$. The upper polynomial product and single-group lower corrections use $`c'\le N^{.04\xi+6\alpha}\le N^\xi`$. At either prime interval endpoint x use [Maynard III, Theorem 1.2](https://arxiv.org/pdf/2006.08250#page=3) with parameter $`.0001`$. On dyads of upper lengths $`Q_2,Q_3`$ set $`Q_1=x^{.5001}/(Q_2Q_3)`$ and $`x_i=\log_x Q_i`$. For large N,

~~~math
   .004<x_2<.0493,\qquad x_2+x_3\ge.102+o(1)>.1012,\qquad
             x_3+.6x_2\le.0992+o(1)<.0996.
~~~
Also $`q_1 Q_2Q_3\le4dc'<x^{.5001}`$ and the first combined residue is $`N`$ independently of the last slot. The theorem uses $`q_1\le Q_1`$ and hence requires no lower endpoint on d. The canonical markings, sieving group multiplicity $`O(1+\log\ell)`$ and dyads cost only logarithmic powers, absorbed by the arbitrary saving in that theorem. This is a count at the fixed target, not an average of target shifts.

The prime progression model rate on a sieve prime is $`1/(q-1)`$; 2 is omitted. As in PL, group sums are at most 20 with survival at least $`e^{-60}`$, and the total relative model error is at most

~~~math
  2 e^{60}\sum_{i\ge0}\frac{20^{k_i+1}}{(k_i+1)!}
~~~
when this sum is small, by the product and lower-subtraction estimates. This is superpower-small at $`\eta`$ and less than $`10^{-78}`$ at $`\sigma`$ since $`k_0\ge200`$. Removing model nonunits costs $`o_\eta(1)`$ after normalization, and the full survival times $`1/\varphi(d)`$ is $`(1+o_\eta(1))\mathfrak S(N)e^{-\gamma_E}/(\alpha\ell d)`$ by Mertens. The true prime interval mass is asymptotic to $`N/(2\ell)`$, not $`N/(4\ell)`$. Finally the unsigned d harmonic mass is at most $`\prod_{N^\alpha<q\le N}(1+1/q)\le2/\alpha`$ eventually. Thus the normalized cost of the bracket error at the fixed endpoint is at most $`2\cdot10^{-78}/\sigma^2=2\cdot10^{-60}`$, which proves (5).

## 3. The signed first derivative

Use $`v=1000\log_N q`$ for a single prime and let $`\nu_2,\nu_3`$ have densities $`1_{(28,32]}(v)/v`$, $`1_{(74,80]}(v)/v`$ respectively. Put

~~~math
                F(v)\,dv=
              \Big(\sum_{i\ge1}\nu_2^{*i}/i!\Big)*
              \Big(\sum_{j\ge1}\nu_3^{*j}/j!\Big),
~~~
with additive convolution and zero extension for $`v<0`$. This is a nonnegative bounded density. The harmonic Möbius measure with a roughness cutoff $`b=1000\alpha`$ has cumulative function $`\varrho(v/b)`$ in the fixed-$`\eta`$ limit, by the unordered prime expansion and the Dickman delay equation as in EY (6). Imposing that each of these intervals is occupied multiplies its convolution exponential by $`\delta_0-\exp_*(\nu_i)`$ for each i. The **two** minus signs give a positive convolution with F. Consequently, for $`X=500-1000\delta`$,

~~~math
       \lim_N \frac{\Psi_\alpha}{\alpha}
             =1000\int_0^\infty\varrho(u)F(X-1000\alpha u)\,du.    \tag{6}
~~~
The rough-prime PNT limits are taken first at fixed parameters, all ranks bounded there, and the shift from $`\log_N\ell^A`$ vanishes. In (6) one integrates a **prefix**, not a derivative of its cumulative measure. After subtracting the two roughness cutoffs by (4), the comparison uses just the first derivative of F. There is no additional threefold subset difference as in EY; all small profiles have already been included.

We need the uniform inequality

~~~math
               F'(v)<-1.8\cdot10^{-13}
                      \quad(499.999\le v\le500).                   \tag{7}
~~~
Here is an elementary certificate. Let

~~~math
 u_2=\log(32/28)\in(.1335,.1336),\quad
 u_3=\log(80/74)\in(.0779,.078),\quad
             A_*=\frac{u_2u_3^6}{6!}>4.14\cdot10^{-11}.
~~~
Every contributing pair of counts $`(i,j)`$ has $`28i+74j<500\le32i+80j`$; at equality of the lower endpoint at 500 the derivative is zero because there are at least seven factors. Apart from the principal pair $`(1,6)`$ the full possibilities are

~~~math
               (4,5),(6,4),(7,4),(9,3),(11,2),(12,2),(14,1),(15,1).
~~~
Their combined mass is less than $`.0081 A_*`$: explicitly the sum of $`.1336^i .078^j/(i!j!)`$ on this list divided by $`.1335\cdot .0779^6/6!`$ is below $`.00801`$. The absolute normalized derivative on each of them is bounded by

~~~math
          \frac{2}{74 u_3}\,\frac{1}{28 u_2}<.093,
~~~
by using the variation of one second-interval density, the supremum of one first-interval density and the mass norms of the others, all normalized to mass 1. The same estimates show $`0\le F\le1`$ globally by summing the normalized first-interval supremum times the positive mass series.

For the principal pair use that a normalized decreasing density on $`[a',b']`$ is a positive mixture of uniform intervals $`[a',x]`$ with $`x\le b'`$. For $`1/(v\log(b'/a'))`$ this follows by integrating its negative derivative and retaining the constant density at $`b'`$; the full interval has mass $`(b'-a')/(b'\log(b'/a'))`$ in the mixture. Each convolution of the seven uniforms is symmetric unimodal around the sum of its centers, by successive symmetric interval integration. All centers are at most $`30+6\cdot77=492`$, so these densities are nonincreasing on the interval of (7). The component using all seven **full** intervals has weight

~~~math
           \frac4{32u_2}\left(\frac6{80u_3}\right)^6>.739.
~~~
The rest of the mixture cannot increase: the claim follows first for densities by integration, then for their derivatives where defined. Here the total density and full component are continuously differentiable by the convolution of bounded variation factors. At $`D'=512-v\in[12,12.001]`$ the full component's **negative** derivative is

~~~math
 \frac{(D')^5-(D'-4)^5-6(D'-6)^5+6(D'-10)^5+15(D'-12)^5}
                                   {5!\,4\,6^6}>.0075.
~~~
This is inclusion-exclusion on the uniform simplex of seven deficits with widths $`4,6,\ldots,6`$. For the lower bound one can keep just $`12^5-8.001^5-6\cdot6.001^5`$ in the numerator. Thus $`-F'(v)>(.739\cdot.0075-.093\cdot.0081)A_*>1.8\cdot10^{-13}`$, proving (7).

## 4. Absolute margin and limitations

By (4)–(6), in the $`N`$ limit the normalized answer differs from

~~~math
 e^{-\gamma_E}1000\int_0^\infty\varrho(u)
           \big(F(X-1000\sigma u)-F(X-1000\eta u)\big)\,du          \tag{8}
~~~
by at most $`10^{-55}+O_j(\eta^j)`$ in absolute limsup. For $`0\le u\le500`$ both arguments lie in $`[499.999,500]`$ eventually because $`\sigma=10^{-9}`$ and $`\delta\to0`$. The integrand in parentheses is therefore at least $`1.8\cdot10^{-13}\,1000(\sigma-\eta)u`$. For $`u>500`$, $`\varrho(u)\le1/\lfloor u\rfloor!`$ and the full tail of (8) is less than $`10^{-100}`$. Use $`\int_0^1 u\varrho(u)\,du=1/2`$, $`e^{-\gamma_E}>1/2`$, and $`\sigma-\eta\ge\sigma/2`$. The lower bound before those errors is at least

~~~math
        \tfrac12\cdot10^6\cdot1.8\cdot10^{-13}
                  \cdot \tfrac{\sigma}{2}\cdot\tfrac12
                 =2.25\cdot10^{-17}.
~~~
This proves (2). All estimates here are for the same calibrated signed amount; no factor of two for the other orientation was inserted into (2).

In (3) the outstanding divisor cost on $`\mathcal G`$ is exactly **every** $`D/p<d\le D`$ dividing $`m/p`$ that lacks either specified prime interval, counted with $`-\mu(d)`$, including when the same integer has other qualifying divisors. In particular, a composite subfactor of the required size need not contain a prime of that size; such a divisor is not automatically covered. Outside $`\mathcal G`$ the original TC term is still present, in practice on the larger least-prime rows. Neither cost has a lower bound here that would prevent cancellation of (2). The result does not assert a positive product for all rows of $`\mathcal G`$, and the signed contributions of EY and this calculation are not additive.

