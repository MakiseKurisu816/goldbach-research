# Only a three-prime sector remains in the hard negative term

This continues SP, [The singly labelled strips against an actual prime and a bounded negative part](single-label-prime-reduction.md). The distribution input is **the original** TL, [A trilinear progression estimate with a varying common residue](trilinear-variable-lift.md), (1)–(2), with coefficient $`1.5+1/32`$ and exponent $`7/32`$, not any proposed strengthening. We also use LS, [A fixed-target distribution estimate for the full small-least-prime arm](least-slot-wide-transfer.md), (1) and the proof of (9). Neither a prime pool nor an extra zero hypothesis is used in this reduction. The two prime terms of SP are **not** estimated here.

## 1. Statement

Use the same even N, $`L=\log N,\ \nu=\log_N,\ J=[N/L^8,N-N/L^8]`$, $`m<n,\ m+n=N`$ in J, $`J_+=J\cap(N/2,N]`$, $`H=\mathfrak S(N)N/(2L^2)`$, $`B=\sqrt N/L^A`$ with fixed $`A\ge10^6`$, and the same iterated limits as SP. Write $`[F,G]=\sum F(m)G(n)`$ in this orientation and

~~~math
 \sigma=\eta^{.9995},\quad \delta=\eta^{.999},\quad
 \rho=\eta^{.9988},\quad \epsilon=\eta^{.9987},\quad
 \tau_*=\eta^{.9986},\quad \chi_*=\eta^{.99865},\quad
 Y=N^\sigma,\quad Z=N^\rho,\quad D=B/N^\delta,\quad h=.012 .
~~~
In particular $`\epsilon=o(\chi_*),\ \chi_*=o(\tau_*)`$; here $`\chi_*`$ is **smaller** than SP's auxiliary level parameter, while the actual input columns are unchanged. Let

~~~math
 \begin{split}
 W_s(n)&=1_{\{s(n)=s\}}\mu^2(n)1_{P^-n>Y}\sum_{d\mid n,\ d\le D}\mu(d),
       \qquad s(n)=\prod_{p\mid n,\ p\le Z}p,\\
 V_h(m)&=\mu^2(m)1_{P^-m>N^h}\sum_{d\mid m,\ d\le B}\mu(d)
                                     -P(m)-S_B(m),\qquad T_h=(-V_h)_+ .
 \end{split}
~~~
Here p in a prime product is prime, P is primality and $`S_B`$ means two distinct primes both above B. Write

~~~math
 \gamma(m)=.5-\max_{d\mid m,\ d\le\sqrt N}\nu d .
~~~
Define $`F_{\rm last}(m)`$ to be the indicator of the **actual** triples $`m=p_1p_2p_3`$ of increasing primes $`p_1<p_2<p_3`$, with $`a=\nu p_1,b=\nu p_2,c=\nu p_3`$, such that

~~~math
         a>h,\quad c<.5-100\tau_*,\qquad
               .5-c+\frac{49}{32}a>\frac{25}{64}-100\tau_* .       \tag{1}
~~~
On these triples $`\gamma=.5-c`$ and $`T_h=2`$ for sufficiently large N at fixed $`\eta`$. We prove

~~~math
 \boxed{\displaystyle
       \frac1H\sum_{s>1}\left|[T_h-2F_{\rm last},W_s]\right|
                               \ll_{\rm ls}\eta^{.0418}.}           \tag{2}
~~~
In particular, for the original $`L_s,R_s`$ of SB after SP, the third surviving term can be replaced by twice a single true three-prime column at the existing error exponent $`.0414141481\ldots`$. This does not preserve the sharper intermediate exponent .199 of $`L_s^\circ,R_s^\circ`$. The positive factor 2 is a scalar multiplier of a **signed** correlation. There is no unweighted pointwise cancellation on each three-prime row and no conclusion on the sign of SP.

## 2. Two thin sets via the soft endpoint

Put $`\kappa=(1-\lambda_0+\lambda_0\log\lambda_0)/2=.04303566\ldots,\ \lambda_0=1/\log2`$. For an absolute estimate put

~~~math
        F(n)=\sum_{s>1}|W_s(n)|
          =\mu^2(n)1_{Y<P^-n\le Z}\left|\sum_{d\mid n,\ d\le D}\mu(d)\right|.
~~~
Then

~~~math
                   b_F=\frac LN\sum_{n\in J_+}F(n)
                                \ll_{\rm ls}\sigma^{-1+\kappa}.      \tag{3}
~~~
This is the proof of LS (9) with D rather than B in the prefix, not a bound for an absolute divisor count. Indeed the support argument there takes the least prime in a dyad $`v<\nu p\le2v`$, $`v\ge\sigma`$, and needs a witness divisor of $`n/p`$ between $`D/N^{2v}`$ and D. Both it and the cofactor exceed $`N^{.25}`$, and the same $`O(1+vL)`$ dyadic intervals suffice. Thus the high-rank bound with $`\lambda_0`$ and the low-rank bound with $`\lambda_0/2`$ still give support $`O((N/L)\sigma^{-1+2\kappa})`$. In the reciprocal second moment of LS §5 replace the ceiling $`\log_{Y} B`$ by $`\log_Y D`$: still $`n>D^2`$ and $`t-2\log_Y D>0`$ for $`t=\log_Y n`$. The fourth factor in that expansion cannot be the unit, and its argument remains above the greatest-common-divisor exponent as required for the factorial density tail. Hence the second moment bound $`O(N/(L\sigma))`$ is unchanged, giving (3).

The LS (1) summed progression estimate through $`N^{.50025}`$ applies to F with its least prime as the free variable: at fixed complementary integer l the prefix is
$`\sum_{j\mid l,\ j\le D}\mu(j)-\sum_{j\mid l,\ jp\le D}\mu(j)`$.
The step variation after absolute values, squarefree restriction, half and least-prime cut is $`O(\tau(l)^2)`$. The unit restriction can be imposed at negligible cost as only primes above Y could divide both N and the true row.

Consider first $`T_h\ne0,\ \gamma(m)\le100\tau_*`$. Majorize the indicator of at least one witness by summing over **all** $`d\mid m`$ with $`.5-100\tau_*\le\nu d\le.5,\ P^-d>N^h`$. Their total reciprocal cost is $`O_{\rm ls}(\tau_*)`$, by the ordinary rough upper sieve over dyads. For the second exceptional set suppose $`p_1,p_2`$ are the two least primes of m with

~~~math
       h<\nu p_1<\nu p_2\le1/6,\qquad
                            \nu p_2-\nu p_1\le100\tau_* .
~~~
Use instead the modulus $`d=p_1p_2`$ of exponent at most $`1/3`$. The same reciprocal price follows by the prime reciprocal theorem, first for $`p_2`$ at fixed $`p_1`$. Endpoints do not affect these limsup estimates.

For either choice fix d and upper-sieve $`m/d`$ through $`N^{10^{-6}}`$, dropping common primes of N on the true rows before doing so. At prime $`p\nmid N`$ this requires one root in the reflected progression with rate $`1/(p-1)`$. Even inclusion-exclusion orders $`8+2j`$ on successive halved exponent bands give a positive upper product at most an absolute constant times the full survival; indeed the band rates have bounded sums and survival bounded below since $`2\mid N`$, so the relative errors sum to $`O(\sum_j C^{9+2j}/(9+2j)!)`$. The auxiliary factors e satisfy $`\nu e\le .000022`$. Each $`de`$ determines the split and is below $`N^{.50025}`$. Thus LS (1) pays all the summed errors with arbitrary logarithmic saving at fixed parameters. Since the main rate is $`\ll\mathfrak S(N)/(dL)`$ by Mertens, both exceptional sets together have **absolute** price

~~~math
       \ll_{\rm ls} H\tau_* \sigma^{-1+\kappa}.
                                                                    \tag{4}
~~~
Here $`T_h`$ is bounded absolutely by the rank ceiling 83. The exponent of $`\eta`$ on the right after dividing by H is $`  .9986-.9995(1-\kappa)>.0421 `$.

## 3. The actual split of the negative column

Outside the small-gap set, $`m>B^2`$ and no divisor lies in $`(B,m/B)`$, since the smaller complementary divisor would be below $`\sqrt N`$ and above B. Thus exactly one divisor of each complementary pair is at most B. At even rank the prefix is half the complete sum, hence zero on these composite rows. On $`T_h>0`$, primes and balanced semiprimes cannot occur and every prime is at most B: a prime $`\ge m/B`$ would exceed B and leave a complete zero divisor sum. Hence the rank is odd and at least three. The rank-three value of the prefix is $`1-3=-2`$, and its nearest divisor to half is its largest prime.

At every odd rank at least five on these rows, the two smallest primes satisfy

~~~math
                        a=\nu p_1 < b=\nu p_2\le 1/6 .             \tag{5}
~~~
From rank seven onward this follows from the sum of the largest six exponents. At rank five let j count the pair products above B. Their complementary triples are precisely those below B, and every fourfold product is above B. Thus the prefix is $`1-5+(10-j)-j=6-2j`$, so $`j\ge4`$. Two of these pairs cannot be disjoint, since each has exponent at least $`\nu(m/B)>.5`$ for large N. A pairwise intersecting family of four distinct edges on five vertices is a star: any triangle admits no fourth intersecting edge, and otherwise the first two edges force their common vertex on all others. The centre must be the largest prime by monotonicity. In particular $`p_1p_5>B`$, hence $`p_1p_5\ge m/B`$, giving $`p_2p_3p_4\le B`$ and (5).

We select a **real** subproduct of m with exponent u and within it a prime slot of exponent $`l_*`$. The target inequalities are

~~~math
 \begin{split}
 .5+5\tau_*<u<.61-5\tau_*,\qquad
  2u-1+5\tau_*<l_*,\qquad
           u+(49/32)l_*<57/64-5\tau_* .                            \tag{6}
 \end{split}
~~~
At ranks at least five pair the divisors with and without $`p_1`$. Nonzero prefix forces $`k\mid m/p_1`$ with $`B/p_1<k\le B`$. Fix the first such k in a fixed subset order, and put $`w=m/(p_1k)`$. As $`w<m/B`$, it too is at most B. Both exponents are at most $`.5-100\tau_*`$ by the gap. Put $`j_0=|\nu k-\nu w|`$. If $`j_0\ge10\tau_*`$, take $`p_1\min(k,w)`$ with $`l_*=a`$; then $`2u=\nu m+a-j_0`$. Otherwise take the product of $`p_1`$ with **the one of k and w that contains $`p_2`$** and use $`l_*=b`$. Now $`2u\le\nu m+a+10\tau_*`$ and $`b>a+100\tau_*`$ by the second deletion of §2. Both choices give $`u\ge\nu m-.5+100\tau_*`$ and $`u\le.5+1/12+5\tau_*`$. These bounds and (5) prove (6).

At rank three write $`c=\nu p_3`$, so $`\gamma=.5-c`$. The complement of (1) outside the small-gap set satisfies

~~~math
          \gamma+(49/32)a\le25/64-100\tau_* .
~~~
Take the subproduct $`p_1p_2`$, $`u=a+b=\nu m-c`$, $`l_*=a`$. Since $`a\ge2\gamma-o_\eta(1)`$, we have $`\gamma\le 5/52+o_\eta(1)<.10`$. Further,

~~~math
                a-(2u-1)=c-b+1-\nu m .
~~~
Thus (6) again holds unless $`c-b\le10\tau_*`$. In that exception $`a=\nu m-2c+(c-b)\le 2\gamma+10\tau_*`$, hence $`a<.194`$ eventually. These are **two large primes near one another**, not the two small primes of §2. They require a separate argument.

## 4. Distribution and the original D prefix on the useful splits

Take the nonnegative column G equal to $`T_h`$ on precisely the rows just assigned (6), zero elsewhere. Then $`b_G=L\sum G/N\ll1`$, by the ordinary fixed-h rough upper bound. For each fixed J' we have

~~~math
 \sum_{\substack{v\le N^{.5+\tau_*/10^6}\\ (v,N)=1}}
 \left|\sum_{m\equiv N\bmod v}G(m)
        -\frac1{\varphi(v)}\sum_{(m,v)=1}G(m)\right|
                       \ll_{\eta,J'} N L^{-J'}.                      \tag{7}
~~~
For $`v`$ below $`N^{.5-\tau_*/10^6}`$, use ordinary below-half distribution on the actual prime boxes. For clarity, choose the short prime of (6) as one factor and group the rest. Both lengths exceed $`N^{.011}`$ with product $`O(N)`$. For conductors of size $`R>L^C`$, grouping the modulus as conductor times j, the multiplicative large sieve and Cauchy give $`O((N/R+N^{1-.005}+R\sqrt N)/\varphi(j))`$ per dyad at fixed j, retaining the unit tests with j in both factors. Smaller conductors use ordinary prime Siegel–Walfisz with the loss of at most $`\omega(j)`$ primes on the extra unit test. Choose C after the required log savings.

Above that threshold apply the proof of TL (1)–(2) at $`X=UV`$, the product of the two main dyad lengths, with its $`\kappa_{\rm TL}=\tau_*,\ \epsilon_{\rm TL}=\tau_*/20000`$. On a nonempty box $`N/(4L^8)\le X\le N`$, so the modulus dyad satisfies the latter condition, including dyadic rounding. Although the displayed supremum of TL (2) stops at X, its proof directly after (2) bounds both errors for $`|a|\le X^{1+\epsilon_{\rm TL}}`$; [Lichtman, Proposition 4.5](https://arxiv.org/pdf/2309.08522#page=11) starts with precisely $`0<|a|<X^{1+\epsilon_{\rm TL}}`$, so the common residue N is admissible. The base change from N to X costs $`o_\eta(1)`$ in the exponents. The variable of scale L in TL is the selected prime, that of scale K the other part of the selected product, the remaining factors giving TL's V. The product $`K L`$ is on TL's U dyad of exponent u. In both calculations the following separation is used. Order the at most 83 prime factors. All tests, including the first admissible subset, the gap, the signs in the prefix, the rank and both near-equality tests, are fixed-rank product or order comparisons. Use multiplicative prime boxes of mesh $`1+(\log N)^{-T}`$ for sufficiently large fixed T. A changing comparison confines an involved prime to such a relative band at fixed others, after cancelling any identical factors; hence all boundary tuples are $`O(N(L^{-T}+N^{-h})L^{O(1)})`$ by harmonic summation. Before multiplying by the box count, Cauchy with the usual divisor moments absorbs the progression multiplicity $`\tau(N-m)`$ and principal multiplicity $`O(L^2)`$. This also handles ties. All other signs and masks are constant on their boxes. Use containing dyads for each of the three products and for K, L separately, subdividing the prime subsequences if necessary; the strict margins in (6) allow vanishing exponent perturbations. On a full box the coefficients are bounded by fixed divisor powers, the two groups comprising U are rough through $`N^{1/(\log\log N)^3}`$, and the convolution for U is Siegel–Walfisz by one prime interval at fixed other factors, as above. Large auxiliary progression moduli use Cauchy with the trivial size of one class. Thus TL applies to exactly these coefficients with common residue N. Arbitrary log savings absorb the number of boxes. This proves (7).

For $`\nu s\le\epsilon,\ x\mid s`$, write the soft argument $`n=s d v'`$ with tested divisor $`xd\le D`$, $`P^-(dv')>Z`$. The larger s tail is superpower by JS (5) with JD parameters as in SP. Split signs of $`\mu(x)\mu(d)`$ before bracketing. Use SP §2's actual sieve on $`v'`$, now with even orders $`2\lfloor\chi_* /(500\rho)\rfloor+2i`$ and adjacent odd orders, on successive halved exponent bands. Omit primes of N and sd, at expense only of squares and common primes on the actual rows. These cost $`O(NL/Y)`$ before fixed divisor powers. The modulus is $`s d e`$ with $`\nu e\le.008\chi_*+6\rho`$. Hence it is below the upper limit of (7) for sufficiently small $`\eta`$, even though $`\nu s`$ may exceed $`\delta`$. It determines d as the full part above Z; choices of s and x cost only a fixed-parameter multiplicity in the arbitrary-log discrepancies. The test $`P^-v'>Z`$ is essential here. No $`s`$ count is charged to the model.

With $`V_0(Z)=\prod_{p\le Z}(1-1/p)`$, the normalized main expression for each s is therefore

~~~math
     \frac{2b_G L V_0(Z)}s\sum_{x\mid s}\mu(x)
                       \sum_{\substack{d\le D/x\\P^-d>Z}}\frac{\mu(d)}d .
~~~
As in SP, principal nonunits and restoration of the N-coprimality exceptions in the model have negligible cost by roughness; the factorial bracket errors are superpower in $`\chi_*/\rho`$ against $`O(\rho^{-2}(\rho/\sigma)^2)`$ absolute total. The last signed sum tends uniformly to $`\varrho((\nu D-\nu x)/\rho)`$, using Dickman's function including its initial unit term. This is superpower-small since $`\nu D-\nu x>.48`$. Thus $`\sum_{s>1}|[G,W_s]|/H`$ is superpower. No restriction on d to a selected angular subfamily was made.

## 5. A folded absolute estimate, including the long side of the fold

It remains to price triples with their **two large** primes close together. The LS estimate alone cannot be used on their product as a small modulus. Put

~~~math
 \zeta=\eta^{.003},\qquad R=(\log(1/\eta))^2,\qquad
         M_*=\zeta/\sigma,\qquad Q_0=N^\zeta .
~~~
Assume $`\eta`$ sufficiently small that $`\zeta R<.0001,\ \zeta<10^{-6},\ M_*>R>2`$. On $`F(n)>0`$, write f for the full product of primes of n through $`Q_0`$, so $`f>1`$ since $`s(n)>1`$.

First remove $`\nu f>\zeta R`$ at superpower absolute cost after division by H. To see this without a uniformity assumption on the rough integer limit, take a first-crossing divisor $`d_0\mid f`$ with $`\zeta R<\nu d_0\le\zeta(R+1)`$, and use, for squarefree n,

~~~math
 F(n)\le\tau(n)\le 2^{10}\sum_{u\mid n,\ u\le N^{.1}}2^{10\omega(u)}
~~~
by the product of the least $`\lfloor\omega(n)/10\rfloor`$ primes. At fixed $`[d_0,u]`$ the two true endpoints are Y-rough, so on $`n=[d_0,u]r`$ the two linear forms in r have at most two forbidden roots at each prime through Y, exactly two away from N and one on N. The even orders of §2 give

~~~math
 \ll \frac{H}{\sigma^2[d_0,u]}+O(N^{22\sigma+o(1)})
~~~
possible r. The rounding terms are negligible summed over $`u,d_0`$, including the divisor weights. In the harmonic sum use
$`1\le e^{-R}\exp(\nu d_0/\zeta)`$;
each prime in $`d_0`$ costs an extra factor at most e. At $`Y<p\le N`$ the resulting Euler factor is $`1+O(1/p)`$, including the possibility of a shared prime in $`u,d_0`$. Thus the relative cost is $`e^{-R}\sigma^{-O(1)}`$.

For the remainder define

~~~math
 A_t(f)=\sum_{b'\mid f,\ b'\le Y^t}\mu(b').
~~~
Summing actual divisors of n first on f gives

~~~math
        F(n)\le
          \sum_{\substack{j\mid n/f\\D/f<j\le D}}
                        |A_{\log_Y(D/j)}(f)| .                       \tag{8}
~~~
Indeed $`j\le D/f`$ gives the entire zero sum. In particular the bound still exploits the signs **before** taking the absolute value. We need the harmonic estimate

~~~math
 \sum_{\substack{D N^{-\zeta R}< j\le D\\P^-j>Q_0}}\frac1j
 \sum_{\substack{f\ {\rm squarefree}\\p\mid f\Rightarrow Y<p\le Q_0}}
              \frac{|A_{\log_Y(D/j)}(f)|}{f}
                    \ll_{\rm ls} R M_*^{\,1-\kappa}.                 \tag{9}
~~~

Here are details of the moment bound, in particular for $`t>M_*`$, when the prime pool stops **before** the divisor ceiling. The f mass in (9) is $`\prod_{Y<p\le Q_0}(1+1/p)\sim M_*`$. Normalize it to a probability: independent choices of each prime with probability $`1/(p+1)`$. For $`0\le t<1`$ we have $`A_t=1`$. For $`1\le t\le M_*R`$ put $`M=\min(t,M_*)`$; discard primes above $`Y^M`$ when computing $`A_t`$. We claim uniformly

~~~math
              {\mathbb E}|A_t|\ll_{\rm ls} M^{-\kappa}.             \tag{10}
~~~
All log variables in this paragraph are to base Y. At fixed $`\eta`$, harmonic products over any bounded number of prime slots converge to products of $`dy/y`$ on $`[1,M]`$ by the prime reciprocal theorem, ordered slots paying the usual factorials. Repeated slots cost $`o_\eta(1)`$ by the square reciprocal tail. These statements are uniform in the moving ceilings: approximate indicators by step boxes, since each nonempty moving sum has a continuous limiting distribution, keeping the empty product separately. Exponential series on the bounded interval have uniformly summable factorial tails.

For support, the empty choice among these primes has probability $`\ll1/M`$. With $`\omega`$ now the chosen rank among them, the event $`\omega>\lambda_0\log M`$ costs $`O(M^{-2\kappa})`$ by the $`\lambda_0^\omega`$ moment. Otherwise majorize the indicator by $`M^{-\lambda_0\log w}w^\omega,\ w=\lambda_0/2<1`$. If the least chosen prime has log in $`[V,2V)`$ with V dyadic from 1 through M, pairing divisors at this prime forces a divisor with log in $`(t-2V,t]`$ if $`A_t\ne0`$. For an upper bound permit all divisors and complements with primes of log at least V and at most M, without coprimality between the two factors. The complement costs $`\ll (M/V)^w`$ in the weighted harmonic sum. The divisor costs $`\ll(M/V)^{w-1}`$: rescale logs by V, extend its prime pool to infinity, and write

~~~math
         {\cal B}_w=\exp_*(w\,1_{y\ge1}\,dy/y)
~~~
for convolution exponential including the atom of mass one at zero. Its density away from zero satisfies $`yD_w(y)=w{\cal B}_w([0,y-1])\le w y^w`$ for $`y\ge1`$, by marking one variable and bounding the exponential mass through y. The length-two interval with right endpoint $`t/V\ge M/V`$ has the stated bound; for $`M/V\le4`$ include the possible atom directly. Thus after normalization the low-rank contribution is

~~~math
 \ll M^{-1-\lambda_0\log w}\sum_{V\ {\rm dyadic}\le M}(M/V)^{2w-1}
       \ll M^{2w-2-\lambda_0\log w}=M^{-2\kappa}.
~~~

For the second moment expand the two divisors into their gcd and the two remaining factors. Write $`B_M=\exp_*(1_{1\le y\le M}dy/y)`$, $`C_M=\exp_*(-1_{1\le y\le M}dy/y)`$, $`J_M(y)=C_M([0,y])`$. The occurrence probability of each used prime is $`1/(p+1)`$, which can be replaced by $`1/p`$ in this limit. The gcd has positive sign, the remainders the Möbius signs; hence

~~~math
         {\mathbb E}|A_t|^2=\int_{[0,t]}J_M(t-x)^2\,dB_M(x)
                                     +o_\eta(1).                    \tag{11}
~~~
The measure $`B_M`$ has density at most 1 off its unit atom by the preceding density argument with $`w=1`$. The full negative exponential $`C_\infty`$ has cumulative $`\varrho(y)`$: the marking identity gives $`y\varrho'(y)=-\varrho(y-1)`$ above 1, with value 1 through 1. Now

~~~math
 C_M=C_\infty*\exp_*(1_{y>M}dy/y),\qquad
             0\le J_M(y)\le\varrho(y)+C/M ,
~~~
because the second exponential has density at most $`1/M`$ off its atom by scaling, and $`\varrho`$ is integrable (the recursion gives $`\varrho(y)\le1/\lfloor y\rfloor!`$). Consequently (11) is $`O(1+t/M^2)=O(1)`$, using $`M_*\ge R`$ beyond $`M_*`$. The support bound and Cauchy give (10).

Finally the reciprocal j mass with $`0\le t\le1`$ is $`O_{\rm ls}(1/M_*)`$, and for dyadic $`V\le t<2V,\ V\ge1`$ it is $`O_{\rm ls}(V/M_*)`$, by the ordinary rough upper sieve over intervals of multiplicative length two. Here $`j>N^{.49}`$; the final partial interval can always be enlarged. Thus (10) summed to $`M_*R`$ gives an average cost $`O_{\rm ls}(R M_*^{-\kappa})`$ before the f mass, proving (9).

## 6. The two large primes near equality: the actual reflected pairs

In this exceptional case $`p=p_1`$ has $`h<\nu p\le.194`$, and the two large primes are in $`(N^{.39},\sqrt N]`$ with log difference at most $`10\tau_*`$ in base N. For each p take covering dyads $`y\sim U,\ z\sim V`$ for these primes, with

~~~math
          UV\le N/p,\qquad |\log(U/V)|\le10\tau_* L+O(1).
~~~
After the tail of §5 and (8), fix $`j,f`$ and write $`q=jf`$. The true terms have $`D<q\le DN^{\zeta R}`$, $`N^{.499}<q<N^{.501}`$, $`P^-q>Y`$. We may assume $`(N,pq)=1`$ as the contribution of common primes on the true rows is negligible. Then $`(p,q)=1`$ automatically since $`q\mid N-pyz`$. In particular the fixed p and q of every nonempty term meet both requirements. The actual y and z satisfy

~~~math
     yz\equiv N\bar p\bmod q,\qquad
     P^-((N-pyz)/q)>Q_0 .
~~~
We upper-bound their count by sieving integer pairs in the whole rectangle. Sieve both y and z through $`N^{\xi_0}`$, $`\xi_0=10^{-6}`$, and require $`N-pyz\not\equiv0\bmod r`$ at primes $`r\le Q_0`$, in each test omitting primes of pq. This enlargement keeps every genuine pair since $`Q_0<N^{\xi_0}`$ and the two original primes exceed $`N^{.39}`$. At a tested prime r the survival rate is

~~~math
        (1-1/r)^2
          \left(1-\frac{1_{r\le Q_0,\ r\nmid N}}{r-1}\right).
~~~
Their product is $`\ll\mathfrak S(N)/(\zeta L^3)`$ by Mertens, since $`2\mid N`$ and the omitted primes exceed Y. The same even orders on the log-halved bands as in §2 cost only a constant factor. Every auxiliary modulus e satisfies $`e\le N^{22\xi_0}`$, $`(e,q)=1`$, and the expansion uses at most $`e^2`$ prescribed residue pairs for e.

For clarity the rectangle count with **any** such prescribed pair modulo e is

~~~math
      \frac{\varphi(q)UV}{q^2e^2}
       +O\left(N^{o(1)}\left(\sqrt q+\frac{U+V}{eq}+1\right)\right).
                                                                    \tag{12}
~~~
Complete the y and z progressions modulo q separately. In the normalized expansions the zero coefficients are $`U/(eq)+O(1/q)`$ and $`V/(eq)+O(1/q)`$; a nonzero centred frequency i costs $`O(1/|i|)`$ after permuting by the unit step e. The inverse graph then gives the asserted zero-mode term, a Ramanujan sum bounded by $`(i,q)`$ for a single nonzero mode, and for two nonzero modes the [Weil bound, Proposition 5.3](https://arxiv.org/pdf/1212.4713#page=25)
$`\tau(q)\sqrt{q}\,(i,j',q)^{1/2}`$. The divisor expansion of these gcd factors against the reciprocal weights costs $`N^{o(1)}`$. This proves (12).

The integer q recovers f as its part through $`Q_0`$ and j as its remaining part. Weighted by (8), all errors in (12) together are

~~~math
 \ll N^{.501+.194+.2505+66\xi_0+o(1)}=o(N^{.95}).
~~~
Here the weights are divisor-bounded and both dyad lengths are at most $`\sqrt N`$. For the main term sum first over the allowed dyads, obtaining
$`\sum UV\ll(1+\tau_* L)N/p`$ by geometric summation on each diagonal of fixed dyad ratio. Also $`\sum_p1/p=O_h(1)`$ in the indicated range. By (9), the relative absolute price is therefore

~~~math
 \ll_{\rm ls}\frac{\tau_*}{\zeta}R M_*^{1-\kappa}
       =R\tau_*\sigma^{-1+\kappa}\zeta^{-\kappa}.
~~~
The exponent before R is $`.9986-.9995(1-\kappa)-.003\kappa>.04198`$. This is $`O(\eta^{.0418})`$, including the logarithmic factor. The estimate prices all labels in the exceptional rows simultaneously since $`\sum_s|W_s|=F`$ for $`s>1`$.

Combining the two thin sets of §2, the assignments of §3, the summed signed estimate of §4 and this last absolute estimate proves (2). The remainder is precisely the (1) column in the third term of SP, not an assertion that a true prime or any particular three-prime pair occurs for every N.
