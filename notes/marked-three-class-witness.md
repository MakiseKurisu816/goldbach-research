# A three-class parity witness on genuine marked rows

Use [Beyond one half](marked-beyond-half.md) (BH), [Simultaneous gates](marked-simultaneous-rough.md) (SG), [Absolute marker mass](marked-absolute-share.md) (AM), and the [least-slot transfer](least-slot-wide-transfer.md) (LS), §§1–3. We retain the same fixed even N and work on the actual pairs $`m+n=N`$. The result identifies a common parity sign, not which of its two possible values occurs. It does **not** assert that both signs occur on prime rows.

## 1. Notation and statement

Take $`L=\log N,\ \ell=\log L,\ J=[N/L^8,N-N/L^8]\cap\mathbb Z,\ S=\mathfrak S(N)N/L^2`$, and $`D=N^{1/4}L^{-A/2},\ Y=\log D`$, with A fixed as in BH. For $`0<\eta\le10^{-5}`$, put $`z=N^\eta`$ and use SG's $`\mathcal C`$: $`n,m\in J,\ (m,N)=1`$, both squarefree with least prime $`>z`$. With $`A_0,A_1`$ as in SG §1 define the three n tests

~~~math
 \begin{split}
 \mathcal P(n)&=1_{n\ {\rm prime}},\\
 \mathcal O(n)&=1_{\Omega(n)\ {\rm odd},\ \Omega(n)\ge3,\ P^+(n)<\sqrt n}\,A_0(n),\\
 \mathcal E(n)&=1_{\Omega(n)\ {\rm even}}\,A_1(n).
 \end{split}
~~~
Here $`A_0(n)=\sum_{d\mid n,\ d<\sqrt n}\mu(d)`$ and $`A_1(n)=w_{\sqrt n}(n)`$. These three supports are disjoint. On $`\mathcal C`$, $`\mathcal P+\mathcal O=A_0`$ and $`\mathcal P+\mathcal E=A_1`$.

The marker is $`t=abu`$ from BH §5, where the prime exponents lie respectively in $`(.034,.035],(.074,.075],(.004,.006]`$ and $`(t,N)=1`$. With $`\kappa=.0003`$, use **exactly** the BH increment

~~~math
 G_t(v)=\frac1Y\sum_{\substack{d\mid v\\(d,t)=1}}\mu(d)
       \left(\log\left(\frac{D N^\kappa}{td}\right)_+
                    -\log\left(\frac{D}{td}\right)_+\right)
~~~
where the subscript + means positive part of the logarithm. Write

~~~math
  B(m)=\sum_{t\mid m} w_D(m)G_t(m/t),\qquad
  R(m)=\sum_{t\mid m}G_t(m/t)^2,\qquad
  Z(m)=W(m)X(m)X_0(m)=\sum_{t\mid m} w_D(m)^2 .
~~~
The t sums throughout are over marked tuples only. In particular B is a **signed** weight, R and Z are nonnegative and $`|B|^2\le R Z`$. Define

~~~math
 T_s(K)=\sum_{\substack{n\in\mathcal C\\\lambda(m)=s}} K(n) B(m),
 \qquad
 Z_s(K)=\sum_{\substack{n\in\mathcal C,\ \lambda(m)=s\\K(n)\ne0}} Z(m)
 \quad(s=\pm1).
~~~
Let

~~~math
            c=\log(35/34)\log(75/74)\log(3/2),\qquad c_*=16\kappa c.
~~~
For each fixed sufficiently small $`\eta`$, for every sufficiently large even N there is a sign $`s=s(N,\eta)`$ such that

~~~math
 \boxed{\qquad T_s(\mathcal P)\ \ge\ c_* S/3,\qquad
           T_s(\mathcal O)\ \le\ -c_* S/3,\qquad
           T_{-s}(\mathcal E)\ \ge\ c_* S/3 .\qquad}                \tag{1}
~~~
In particular, for this same sign,

~~~math
  Z_s(\mathcal P)\gg c_* S,\qquad
  Z_s(\mathcal O)\gg c_* \eta S,\qquad
  Z_{-s}(\mathcal E)\gg c_* S.                                    \tag{2}
~~~
The estimates in (2) are **original positive square masses on the indicated supports**, not sums of the original square multiplied by a signed n test. The losses in (2) are uniform for sufficiently small fixed $`\eta`$, with N large depending on $`\eta`$. These three results are concurrent, not a sum of gains in a different ledger. In all three classes $`\lambda(n)\lambda(m)=-s`$; no choice of this product's sign is forced.

## 2. Mixed and square means

In the following estimates $`o_\eta(1)`$ tends to zero as $`N\to\infty`$ with $`\eta`$ fixed. We use

~~~math
    \sum_{m\in J}B(m)=(c_*+o(1))N/L,\qquad
    \sum_{m\in J}R(m)=(c_*+o(1))N/L,\qquad
    \sum_{m\in J}\lambda(m)B(m)=o(N/L).                             \tag{3}
~~~
For the first two, expand on $`m=t v`$ as in BH §5. In place of its prime progression count use the elementary density $`1/(tj)`$ for lcm j, $`(j,t)=1`$. The total rounding cost is $`O(N^{.5003+o(1)})`$, since $`j\le D^2 N^\kappa/t`$ and each lcm has $`O(3^{\omega(j)})`$ possibilities up to a bounded factor. The two-slot minimum formula from [TG, §3](marked-two-rough-gates.md), now with hit probability $`1/p`$ for primes not dividing t, has constant $`\prod_{p\mid t}(1-1/p)^{-1}=1+O(N^{-.004})`$. Indeed the one-pair Euler factor is $`1-(x+y-xy)/p`$, or 1 for omitted primes, divided by the same zeta quotient there; its residual at the all-ones point is 1 for nonomitted primes. Its two log moments are bounded as in that calculation. The signed combinations of minima for B and R are **both** $`\kappa L`$ by BH §5. Thus (3) follows for these two means by $`\sum_t1/t=c+o(1)`$.

For the third estimate, each $`tj\mid m`$ leaves a variable of length parameter $`N/(tj)\ge N^{.4997}`$; complete multiplicativity and the ordinary Liouville prime-number-theorem estimate give arbitrary log savings uniformly on the scaled interval. The absolute reciprocal coefficient cost is $`O(L^3)`$ by the bound on the lcm multiplicities and $`\sum_t1/t=O(1)`$. This also follows from the zero-frequency case of [LD, §2](marked-liouville-divisors.md).

The absolute loss in restricting to $`P^-m>z`$ in either B mean is $`O((\sqrt{\eta}+o_\eta(1))N/L)`$. To see this, use $`|B|\le\sqrt{R Z}`$, (3) and

~~~math
 \sum_{\substack{m\in J\\P^-m\le z}} Z(m)
          \ll(\eta+o_\eta(1))N/L.                                  \tag{4}
~~~
For (4) one may simply bound $`XX_0\le377\cdot250`$. For each prime $`p\le z`$, on $`p\mid m`$ the two slots of W use the cutoffs $`D,D/p`$, omitting p. The one-pair calculation just used gives the main contribution
$`\frac{|J|}{pY^2}\big(\frac p{p-1}\log p+O((\log L)^{O(1)})\big)`$
and rounding error $`O(D^2)`$. Summing proves (4), including $`p=2`$. Nonunit and square exceptions **after roughness** cost $`N^{1-\eta+o(1)}`$, by summing the number of multiples of primes $`>z`$ dividing N or of prime squares above z, with divisor bounds.

Write $`B_s^*(m)=1_{m\in J,\ (m,N)=1,\ \mu^2(m)=1,\ P^-(m)>z,\ \lambda(m)=s}B(m)`$, and $`B_{\rm abs}^*(m)`$ for the same restrictions without the sign and with the sum of absolute marked summands. We have proved

~~~math
  \sum_m B_s^*(m)=\left(c_*/2+O(\sqrt\eta)+o_\eta(1)\right)N/L,\qquad
  \sum_m B_{\rm abs}^*(m)\ll N/L.                                   \tag{5}
~~~
For the absolute estimate use Cauchy on the individual marker occurrences, (3), and $`\sum_{m\in J} Z(m)\ll N/L`$ by the elementary square mean. On the prime side BH (13) gives

~~~math
             \sum_{p\in J,\ p\ {\rm prime}} B(N-p)
       = (c_*+o(1))S,\qquad
             \sum_{p\in J,\ p\ {\rm prime}} R(N-p)
       = (c_*+o(1))S .                                             \tag{6}
~~~
Hence AM (1) and Cauchy give

~~~math
        T_+(\mathcal P)+T_-(\mathcal P)
                    = (c_*+O(\sqrt\eta)+o_\eta(1))S .               \tag{7}
~~~
This argument neither assumes nor implies that $`T_+(\mathcal P),T_-(\mathcal P)`$ are individually nonnegative.

## 3. Two homogeneous transfers and one nonzero center

The two sign-specific identities we need are

~~~math
 \begin{split}
 T_s(\mathcal P)+T_s(\mathcal O)
                  &= (O_j(\eta^j)+o_\eta(1))S,\\
 T_s(\mathcal P)+T_s(\mathcal E)
                  &= (c_*+O(\sqrt\eta)+o_\eta(1))S                 \tag{8}
 \end{split}
~~~
for every fixed $`j>0`$. Unlike the transfer of the full Liouville sign, the second equation has a **nonzero** main term on each sign subset.

**Applicability of LS.** In $`m=u h`$, for each h sum over the two-prime markers $`ab\mid h`$; then $`t=abu`$ and $`m/t=h/(ab)`$. When $`m`$ is squarefree, all these factors of h are coprime to u, so in $`G_t`$ the condition $`(d,t)=1`$ on the remaining divisor can be tested just at $`ab`$. As u increases, each normalized log term in $`G_t`$ has bounded variation, as does each term of $`w_D(uh)`$, by splitting the latter into divisors of h and u times divisors of h. The at most 377 choices of $`ab`$ do not change the fixed divisor-power bound on the total variation. The exceptional test $`u\mid h`$ has at most $`\omega(h)`$ isolated primes. The sign test uses $`\lambda(uh)=-\lambda(h)`$; $`P^-h>z`$ supplies the needed roughness. Thus $`B_s^*`$, the sum of absolute marked summands, their positive and negative parts, and any additional interval of m satisfy LS (1) with $`Q=N^{.50025}`$. For real log weights, interpolation of their values between successive admissible primes gives the required step function. In particular, the arbitrary cofactor in LS is not being used for an arbitrary joint function of u and h.

We spell out the moving endpoint issue. LS (1) suffices also with a different test $`f_q(n)`$ of supremum plus total variation at most 2 for each q. Partition J into $`\lceil L^M\rceil`$ intervals of essentially equal length, with M a sufficiently large fixed constant. On each interval use LS for the constant approximant to $`f_q`$ there and for the absolute marked weights. Their summed errors still have arbitrary log savings. The sum of the omitted variations over the intervals for each q is at most 2. Thus the main contribution to the interpolation error, summed over q, is bounded by

~~~math
    O\left(\sum_{q\le Q}\frac1{\varphi(q)}\
                 \max_I\sum_{N-m\in I} B_{\rm abs}^*(m)\right)
               \ll NL^{10-M/2},
~~~
where the maximum is over the grid intervals. Indeed $`B_{\rm abs}^*\ll\tau(m)^2`$, so Cauchy with $`\sum_{m\le N}\tau(m)^4\ll NL^{15}`$ applies. The same estimate covers variation in the proposed principal sum. M may be taken as large as needed.

**Rough n.** Expand $`A_{i,z}`$ from SG §3. Here $`d<\sqrt n,\ P^-(d)>z,\ (d,N)=1`$, and $`f_d(n)=1_{d<\sqrt n}(1-2\log d/\log n)^i`$ has supremum plus variation at most 2. On $`d\mid n`$, sieve n through z away from primes of N, since $`(m,N)=1`$. The grouped upper and lower brackets of LS §4 have auxiliary length $`N^{.0001}`$. Specifically take even orders $`2\lfloor10^{-6}/\eta\rfloor+2j'`$ on the bands in SG §2 and the next odd orders. The length follows from (2) there with these smaller orders. Split positive and negative weights and Möbius signs when using the two brackets. The auxiliary divisor b is made of primes at most z, so $`db\le N^{.5001}`$ with both parts unique and coprime. The LS estimate with the tests just justified applies. Each local sieve rate is $`1/(p-1)`$, $`p\nmid N`$. Their sum on one band is bounded absolutely, and each survival product is bounded below by an absolute positive constant since N is even. Thus the relative bracket error is $`O_j(\eta^j)`$ for every fixed j by the factorial tail, including the sum over all bands. The main survival product is

~~~math
          \prod_{\substack{p\le z\\p\nmid N}}
                      \left(1-\frac1{p-1}\right)
          = \mathfrak S(N)\frac{e^{-\gamma}+o_\eta(1)}{\eta L}.
~~~
This uses Mertens, with the missing singular-series tail $`1+O(L/z)`$. The absolute harmonic cost of d is $`O(1/\eta)`$ by Mertens. Thus (5) pays all bracket errors even after the normalization by S. The rough but nonsquarefree n cost $`N^{1-\eta+o(1)}`$ by the actual row bound. We have obtained

~~~math
  \sum_{n\in\mathcal C} A_i(n)1_{\lambda(m)=s}B(m)
   =\frac{\mathfrak S(N)e^{-\gamma}}{\eta L}
       \sum_m B_s^*(m)\!
           \sum_{\substack{d<\sqrt{N-m}\\P^-(d)>z}}
                       \frac{\mu(d)}{d}\,f_d(N-m)
       +(O_j(\eta^j)+o_\eta(1))S .                                  \tag{9}
~~~
Restoring d sharing primes with N and replacing $`1/\varphi(d)`$ by $`1/d`$ in the principal term are harmless: every prime dividing d exceeds z, and for fixed $`\eta`$ the total reciprocal loss is $`O_\eta(L/z)`$.

In log coordinates $`v=\log_z d`$, the signed reciprocal cumulative in (9) is the Dickman function $`\rho(v)+o_\eta(1)`$ by [Rough §2](marked-rough-least.md). This includes the atom at d=1 and holds uniformly on the intervals in use; the strict endpoint changes the sum by at most $`1/\sqrt n`$. Put $`a=\log n/(2\eta L)`$. For $`i=0`$ the inner sum is $`\rho(a)+o_\eta(1)`$, hence $`O_j(\eta^j)+o_\eta(1)`$ for every j. For $`i=1`$ it is

~~~math
        \frac1a\int_0^a\rho(v)\,dv+o_\eta(1)
                    =2\eta e^\gamma+O_j(\eta^j)+o_\eta(1),
~~~
uniformly for $`n\in J`$, since $`\log n/L\to1`$. For the normalization, the reciprocal convolution series of Rough gives
$`\int_0^\infty e^{-t v}\rho(v)\,dv=t^{-1}\exp(-\int_t^\infty e^{-x}dx/x)`$ for $`t>0`$; at $`t\downarrow0`$ the right side tends to $`e^\gamma`$ by the elementary exponential integral expansion. The discarded tail decays factorially. Substitution in (9), then (5), proves (8). In particular the second line of (8) uses the factor 2 from the linear half-divisor weight, not the zero center of the sharp weight.

## 4. Returning from the mixed weight to the original square

We need genuine second moments for the two nonprime tests on the same reflected rows. We prove

~~~math
   \sum_{n\in\mathcal C}\mathcal O(n)^2 R(m)\ll c_* S/\eta,\qquad
   \sum_{n\in\mathcal C}\mathcal E(n)^2 R(m)\ll c_* S .               \tag{10}
~~~
The constants do not grow with the number of allowed prime slots. This is where we use the **square of the auxiliary increment**, not an assertion that B is a positive weight.

For composite $`n\in\mathcal J,\ P^-(n)>z`$ put $`p=P^-(n),\ n=pv`$; v is squarefree, $`v>1,\ P^-(v)>p`$. Write
$`A_x(v)=\sum_{d\mid v,\ d\le x}\mu(d)`$ in this paragraph, and $`Z_\sigma=p^{\sigma-1/2}\sqrt v`$ for $`0\le\sigma\le1/2`$. This notation with a variable cutoff is distinct from the n tests $`A_0,A_1`$. Complementing divisors in v gives

~~~math
  A_0(n)=-(1+\mu(v))\,A_{\sqrt{v/p}}(v),\qquad
  |A_1(n)|\le \frac{4\log p}{\log n}
                    \int_0^{1/2}|A_{Z_\sigma}(v)|\,d\sigma.          \tag{11}
~~~
The first identity follows by splitting the p-free divisors and the p-multiples in n; $`\sqrt{v/p}`$ is not an integer as $`p\nmid v`$. The second is Rough (2).

Fix a p dyad $`P<p\le2P`$ restricted to $`z<p\le\sqrt N`$ and let
$`D_\sigma(n)=(\log p)|A_{Z_\sigma}(v)|^2`$ on these n, zero elsewhere. By Rough (3) and [TG §2](marked-two-rough-gates.md), uniformly in $`\sigma`$,

~~~math
      \sum_n D_\sigma(n)\ll N\sum_{p\ \mathrm{in\ dyad}}\frac1p .
~~~
We claim

~~~math
    \sum_n D_\sigma(n)R(N-n)
       \ll \frac{c_*\mathfrak S(N)}{L}\sum_n D_\sigma(n)
                                   +O(N L^{-10}).                   \tag{12}
~~~
In expanding $`R`$, every modulus is $`q=tj`$ with $`j`$ the lcm of two increment slots coprime to t. Crucially,

~~~math
            tj\le t E_2^2 = D^2 N^{2\kappa}/t\le N^{.3886},
                \qquad E_2=D N^\kappa/t ,
~~~
because $`t>N^{.112}`$. For fixed q there are boundedly many t, since each marker prime exceeds $`N^{.004}`$; hence the coefficient has modulus $`O(3^{\omega(q)})`$. Only $`(q,N)=1`$ contributes on $`\mathcal J`$.

The progression proof of Rough §4 for its $`B_2=D_\sigma`$, with the extension through $`p\le\sqrt N`$ in TG §2, allows us to substitute

~~~math
          \frac1{\varphi(q)}
             \sum_{n,\ (n,q)=1}D_\sigma(n)
~~~
for the sum in the class $`N\bmod q`$, with total error $`O(NL^{-10})`$ including these coefficients. For clarity, the same proof uses the small-conductor Siegel–Walfisz estimate on the p slot with $`O(\tau(v))`$ interval endpoints. After finite Fourier separation, the primitive large sieve on the two lengths $`P,N/P`$ gives, for a conductor dyad $`K\ge L^{10000}`$, at most the fixed log cost of Rough times $`N/K+N/\sqrt P+\sqrt{NP}+\sqrt N K`$; here $`K\le N^{.3886}`$ and $`\log P\gg_\eta L`$. The unrestricted absolute-discrepancy saving exceeds $`L^{1000}`$ before the divisor weight. To absorb $`3^{\omega(q)}`$, use Cauchy and sum the absolute sum of the count plus principal estimate with weight $`\mu^2(q)9^{\omega(q)}`$: the former costs at most $`\sum_n D_\sigma(n)\tau(N-n)^4`$ since $`\sum_{q\mid k}\mu^2(q)9^{\omega(q)}=10^{\omega(k)}\le\tau(k)^4`$, and the latter costs $`O(L^{10}\sum_n D_\sigma(n))`$. With $`D_\sigma(n)\ll L\tau(n)^2`$ this is $`O(NL^{150})`$ altogether by the divisor moments of orders 4 and 8. In particular the weighted error fits in (12).

After swapping the principal sums, fix n. The t must be coprime to n and the remaining lcm coprime to $`Nnt`$. The ordinary minimum formula of BH §5 makes its signed two-slot combination

~~~math
       \frac{\mathfrak S(Nnt)\kappa L+O((\log L)^{O(1)})}
                         {Y^2\varphi(t)} .
~~~
All primes of nt exceed z, so $`\mathfrak S(Nnt)=(1+o_\eta(1))\mathfrak S(N)`$ uniformly. Sum $`1/\varphi(t)`$ over at most the full family, of mass $`c+o(1)`$, to obtain (12). The roughness condition on m may be dropped at the start of (10) by positivity of R, but the actual n test has been kept throughout.

For the first bound in (10) apply (12) at $`\sigma=0`$ using (11) and dividing by $`\log p`$ on each dyad. For the second use Cauchy in $`\sigma`$ and multiply the bound per dyad by $`O(\log(2P)/L^2)`$ as one $`\log p`$ is already inside $`D_\sigma`$. The needed estimates are

~~~math
      \sum_{z<p\le\sqrt N}\frac1{p\log p}\ll\frac1{\eta L},
          \qquad \sum_{p\le\sqrt N}\frac{\log p}{p}\ll L .
~~~
This proves (10) uniformly for fixed sufficiently small $`\eta`$. Alternatively, if only positivity at a single fixed $`\eta`$ is desired, the weaker but immediate bound $`O_\eta(S)`$ for each moment follows by $`|A_i(n)|\le2^{1/\eta}`$ and majorizing the rough n indicator by $`w_{N^\eta}(n)^2`$. The product with R has total CRT length at most $`N^{.3886+2\eta}`$; the two-slot minimum at the increment contributes $`\kappa L`$, and the n pair contributes $`\eta L`$, as in TG §3. This weaker observation is not needed for (10).

## 5. Choosing one sign on the same target

By (7), for at least one sign s we have

~~~math
         T_s(\mathcal P)\ge(c_*/2-O(\sqrt\eta)-o_\eta(1)) S .
~~~
For that same sign the first line of (8) gives
$`-T_s(\mathcal O)=T_s(\mathcal P)+(O(\eta)+o_\eta(1))S`$.
For the opposite sign, subtract (7) from the second line of (8) and add back $`T_s(\mathcal P)`$; this gives

~~~math
           T_{-s}(\mathcal E)
                     =T_s(\mathcal P)+(O(\sqrt\eta)+o_\eta(1))S .
~~~
Take $`\eta`$ sufficiently small, then N sufficiently large. This proves (1). Finally on each indicated support separately,

~~~math
   |T_\sigma(K)|^2\le Z_\sigma(K)\sum_{n\in\mathcal C} K(n)^2 R(m).
~~~
Use (6) for primes and (10) for the other two classes to obtain (2). One may even restrict each $`Z_\sigma(K)`$ in (2) to rows on which $`K(n)B(m)`$ has the strict sign displayed in (1), since those rows alone must pay at least the stated signed magnitude. This does not make B nonnegative, and it does not identify a sign of $`K(n)`$ separately from that of B.

