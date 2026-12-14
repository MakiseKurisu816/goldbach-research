# A logarithmic lower bound for every single hard-prefix assignment

The logarithm in [QR](quarter-rough-crossing.md) is not removed by a better choice of coefficients on the same ordinary divisor prefix. We prove this for actual integers, with no independence model, no coefficient bound in the principal obstruction, and no assumption on any prime-pair count. The calibrated or nonlinear cuts of [BM](largest-prime-bin-matching.md) are **not** covered by the obstruction.

## 1. Test class and conclusion

Fix the QR parameters

~~~math
  J_-=[N/\ell^8,N/2),\quad\ell=\log N,\quad
  \eta\downarrow0,\quad L=\log(1/\eta),\quad\delta=\eta^{.999},\quad
  w=N^\eta,\quad D=\sqrt N/(\ell^A N^\delta),\quad
  \rho=\mu^2 1_{P^->w},\quad b_U=(\ell/N)\sum_{J_-}U(n).
~~~
First let N grow through even numbers at fixed sufficiently small $`\eta`$. For any real coefficients $`\lambda_d`$, possibly depending on both N and $`\eta`$, set on all positive integers

~~~math
        F(n)=\rho(n)\sum_{\substack{d\mid n\\d\le D}}\lambda_d .
~~~
Require only that on the **actual** prime and squarefree two-prime rows of $`J_-`$ with all factors above $`N^{1/4}`$, F agree with $`M_{\eta,D}=\rho\sum_{d\mid n,d\le D}\mu(d)`$. We will prove

~~~math
                         b_{|F|}\gg L .                             \tag{1}
~~~
The implied constant is absolute, even if the coefficients have no size bound. The weaker assumptions $`\lambda_1=1,\ \lambda_p=-1`$ on primes in the bins of §3 suffice. In fact $`\lambda_1=1`$ follows from any prime in $`J_-`$; for every prime $`N^{1/4}<p\le D`$ take a prime q with $`N/(4p)<q<N/(3p)`$. The prime number theorem supplies one uniformly for large N, it exceeds $`\sqrt N`$, and the prescribed value on pq is 0. Only 1 and p can enter, so $`\lambda_p=-1`$.

If F is required to agree on **all** quarter-rough rows, (1) holds already on the complement: those rows have rank at most three and $`M_{\eta,D}`$ is bounded there, while their b mass is $`O(1)`$ by the ordinary upper sieve. For the very last eligible primes in QR a smooth divisor $`pq`$ with q nonunit need not satisfy $`pq\le D`$ literally. The proof below allows a wider prefix up to the square root and §5 gives the precise version covering QR. It also records the stronger tradeoff for approximate matching.

## 2. An elementary uniform rough Möbius bound

Write $`z=N^\zeta`$ with fixed $`\zeta>0`$, and let $`z\le T\le N`$. Then

~~~math
          \left|\sum_{\substack{1<u\le T\\P^-u>z\\(u,a)=1}}\mu(u)\right|
                          \ll T/\log T                              \tag{2}
~~~
for any $`a\le N^2`$ all of whose prime factors exceed z. The constant is absolute for all sufficiently large N depending on $`\zeta`$. It follows also for a difference of two such initial intervals with upper endpoint T, declaring the sum empty at endpoints below z. Omitting primes of a costs at most $`O_\zeta(T/z)`$, so let $`a=1`$.

First

~~~math
   \left|\sum_{\substack{u\le X\\P^-u>z}}\mu(u)/u\right|\le2
~~~
for every $`X\ge1`$: multiplying by X and replacing $`X/u`$ by its integer part costs at most X, and the resulting sum counts the positive integers through X with no prime factor above z. Also $`\sum_{u\le N,P^-u>z}1/u=O_\zeta(1)`$, by the elementary prime reciprocal product.

Write $`\vartheta(t)=\sum_{p\le t}\log p`$ over primes. Extracting a prime from a squarefree u gives exactly

~~~math
 -\sum_{\substack{u\le T\\P^-u>z}}\mu(u)\log u
   = \sum_{\substack{v\le T/z\\P^-v>z}}\mu(v)
          \sum_{\substack{z<p\le T/v\\p\nmid v}}\log p .
~~~
Replace $`\vartheta(T/v)`$ by $`T/v`$, using the prime number theorem uniformly above z. The total error is $`o_\zeta(T)`$ by the absolute reciprocal bound. The term involving $`\vartheta(z)`$ is $`O(T)`$ by counting v, and restoring primes dividing v costs at most $`O((T/z)\log T)`$. The remaining signed reciprocal sum is bounded by 2. Thus the absolute value of the log-weighted sum is $`O(T)`$ with absolute constant. To pass to the unweighted sum over $`u>1`$, the difference after multiplying that sum by $`\log T`$ costs at most $`\sum_{1\le u\le T}\log(T/u)\le T`$. This proves (2).

## 3. A genuine order-one obstruction per bin

For convenience allow the prefix endpoint to be any $`D'`$ with

~~~math
                     D\le D'\le\sqrt N,
~~~
so in this section and §4 use $`F(n)=\rho(n)\sum_{d\mid n,d\le D'}\lambda_d`$, with no requirement on any coefficient until we deduce (1). Use dyadic $`V=2^j\delta,\ j\ge0,\ 2V\le10^{-5}`$, and primes

~~~math
               p\in I_V,\qquad
     I_V=\{p:N^{1/4}<p\le D,\quad V\le x_p=.5-\log_N p<2V\}.
~~~
Take $`p v=n\in[N/4,N/3]`$, v squarefree and coprime to p, $`P^-v>Z=N^{5V}`$. These conditions define the true occurrence set $`\mathcal U_V`$ of pairs $`(p,v)`$. Its mass is

~~~math
               \frac{\ell}{N}\#\mathcal U_V\gg1                 \tag{3}
~~~
uniformly in the bins. Here are elementary details. For fixed p sieve the interval $`[N/(4p),N/(3p)]`$ to Z. The grouped lower bracket with logarithmically halved bands, even orders $`2000+2i`$ and adjacent lower corrections as in QR §5, has auxiliary exponent at most $`4006\cdot5V<.101`$. One has a single root per prime and inverse survival and reciprocal prime sums bounded absolutely in each band. The relative principal error is below .02 by the same factorial estimate, since the one-root rates $`1/r`$ are no larger than the rates used there for odd primes, and the single band containing 2 is harmless. The total endpoint rounding is $`O(N^{.101+o(1)})`$ for that p: each squarefree sieve modulus identifies its primes in each band, with at most a logarithmic factor for the choice of correction. Thus the count is $`\gg N/(pV\ell)`$ by Mertens' product. Removing squares above Z and multiples of p costs $`O(N/(pZ)+N/p^2)`$ by direct divisibility, negligible in this range. Finally $`\sum_{p\in I_V}1/p\asymp V`$ by the reciprocal prime theorem, with the displacement $`A\log\ell/\ell`$ in the first bin vanishing at fixed $`\eta`$. This proves (3).

On every such pair, the only divisor containing p and at most $`D'`$ is p itself, since $`p Z>\sqrt N`$. And $`v>D'`$, while every proper divisor of v is at most $`v/Z\le N^{.5-3V}<D`$ eventually, because $`V\ge\delta`$. Hence

~~~math
    F(pv)=F(v)+\lambda_p,\qquad
    F(v)=-\sum_{\substack{t\mid v\\t\le D'}} F(t)\mu(v/t).         \tag{4}
~~~
For the second identity, Möbius inversion on the divisors of this squarefree rough v gives $`\sum_{t\mid v}F(t)\mu(v/t)=0`$, since v itself is above the prefix. The extension to all positive arguments in §1 is used only to express this identity. No sign of an individual cofactor is assumed.

## 4. A simultaneous charge to true one-variable rows

By (3)–(4),

~~~math
 \sum_{p\in I_V}\frac{|\lambda_p|}{pV}
 \ll\frac{\ell}{N}\sum_{(p,v)\in\mathcal U_V}|F(pv)|
         +\frac{\ell}{N}\sum_{p\in I_V}
            \left|\sum_{v:\,(p,v)\in\mathcal U_V}F(v)\right|.
                                                                    \tag{5}
~~~
Here the fixed-p lower count from (3) was applied before taking the sum over p; cancellation between different p is not needed. The first terms summed over all bins cost at most $`2b_{|F|}`$: each distinct p in the entire family exceeds $`N^{.49}`$, so no integer in the interval has three such factors.

In the second term insert (4), fix p and interchange v and t, and write $`u=v/t,\ y=.5-\log_N t`$. The actual conditions on u are **exactly**

~~~math
   \frac{N}{4pt}\le u\le\frac{N}{3pt},\qquad
      u>1,\quad P^-u>Z,\quad (u,pt)=1
~~~
on squarefree u, where t is squarefree Z-rough and $`(t,p)=1`$. Conversely these conditions with $`t\le D'`$ produce the original occurrence and a proper divisor. Put $`T=N/(3pt)`$. A nonempty sum requires $`T\ge Z`$, so

~~~math
            y+x_p\ge5V,\qquad y\ge3V.
~~~
In particular $`\log T\gg y\ell`$ at fixed $`\eta`$ and large N. The t condition does not vary with u inside its interval. Estimate (2) gives the bound $`O(N/(pty\ell))`$ on its signed u sum. An interval endpoint counted once instead of being open costs at most one and is absorbed in the same bound. Therefore the second term of (5) is at most

~~~math
         \ll \sum_{\substack{t\le D'\\ y\ge3V}}
                          \frac{|F(t)|}{t}\frac{V}{y}.             \tag{6}
~~~
For each t, $`\sum_{V\le y/3}V/y\le2/3`$. This is where a signed estimate on the **true** complementary variable is necessary: the rough absolute bound $`O(T/\log Z)`$ would not suffice.

Each t occurring in (6) satisfies $`t\le N^{.5-3\delta}`$. For every such t with $`F(t)\ne0`$, count the primes q in $`(N/(4t),N/(3t))`$. Uniformly there are $`\gg N/(t\ell)`$ by the prime number theorem. Each q exceeds $`\sqrt N`$, so $`F(tq)=F(t)`$; the prime q is recovered from $`tq`$ uniquely. Thus the sum of (6) over all bins is at most a constant times $`b_{|F|}`$, with no coefficient-bound loss. Overlap between this charge and the first term of (5) is harmless: at most one additional copy of a row is charged here. In particular we have proved the stronger uniform inequality

~~~math
              \boxed{\displaystyle
           \sum_V\sum_{p\in I_V}\frac{|\lambda_p|}{p V}
                              \ll b_{|F|}.}                       \tag{7}
~~~
There are $`\asymp L`$ bins, each with $`\sum_{p\in I_V}1/p\asymp V`$, proving (1) when $`\lambda_p=-1`$.

## 5. Endpoint, approximate matching, and sign qualifications

The same argument applies to the wider prefix in §3, since p stays below D, the only extra divisors involving p would exceed $`\sqrt N`$, and all the q in §4 exceed $`\sqrt N`$. In particular QR's G is such a wider prefix with

~~~math
                D'=\sqrt N/N^{(1-1/C)\delta};
~~~
the unit smooth term has exponent at most $`1/(4C)`$, and a p term has exponent at most $`.5-(1-1/C)x_p`$. One may combine coefficients of an identical divisor first. The stipulated coefficients of the isolated primes are exactly $`-1`$. This observation, together with QR (6), proves that logarithmic growth of the absolute b cost is optimal in this **linear hard-prefix class**. It does not apply to a nonlinear bin assignment, extraction of a largest factor, or a second distribution beyond this set of moduli.

There is also a quantitative approximation tradeoff. Define the actual one-variable errors

~~~math
       e_1=b_{P|F-M_{\eta,D}|},\qquad
       e_2=b_{T_2|F-M_{\eta,D}|},
~~~
where $`T_2`$ means two distinct prime factors above $`N^{1/4}`$. Uniformly for sufficiently small fixed bounds on $`e_1,e_2`$,

~~~math
           b_{|F|}\ \ge\ c\log\!\frac1{\delta+e_2}-C_0             \tag{8}
~~~
with absolute positive constants c and $`C_0`$, even when both errors vary with N. Indeed $`|\lambda_1-1|\ll e_1`$ by the ordinary prime count. For each p of the bins use q in $`(N/(4p),N/(3p))`$ as above. These rows have $`M_{\eta,D}=0,\ F=\lambda_1+\lambda_p`$ for the wider prefix as well. The rows are distinct, giving $`\sum_{V,p\in I_V}|\lambda_1+\lambda_p|/p\ll e_2`$. Restrict (7) to $`V\ge\max(\delta,e_2)`$, and apply $`|\lambda_p|\ge|\lambda_1|-|\lambda_1+\lambda_p|`$. Each bin contributes at least an absolute positive constant before subtracting the errors, and the total subtracted error is $`O(e_2/\max(\delta,e_2))=O(1)`$. This proves (8), including the case of no retained bins by increasing $`C_0`$. For example an error $`e_2\ll\eta^{.01}`$ still forces a logarithmic cost even though the required matching is far from exact.

For comparison, for a fixed tolerance $`a\in[2\delta,10^{-5}]`$ chosen at fixed $`\eta`$, retain in QR's G only the unit and primes with $`x_p\ge a`$. This is now a prefix through D itself for sufficiently large N, since $`(1-1/C)a>\delta`$. It has $`e_1=0,\ e_2\ll a`$, by the reciprocal prime sum on the omitted strip and the elementary upper prime bound for the other factor. Its $`b_{|F|}\ll 1+\log(1/a)`$ by QR (6), and its **signed** reflected price is still superpower-small by QR (5). Thus (8) identifies the order of the price of decreasing the tolerated one-variable error, not a claim about a leading constant.

If $`b_F=o_{\rm ls}(L)`$ as well, both $`b_{F_+}, b_{(-F)_+}\gg_{\rm ls}L`$, by (1) and $`F_++(-F)_+=|F|`$. The same separate conclusion holds for any nonnegative columns $`A,B'`$ satisfying $`A-B'=F-Q`$, since $`b_Q=O(1)`$. For left columns also satisfying (1) of the [right-thinning note](chebyshev-right-thinning.md), this also obstructs a bounded cost for the corresponding negative shoulder product without modifying the left test outside the linear prefix class.

This is a real-integer lower bound on b costs, **not** a theorem that each possible coefficient choice has a large reflected-prime price. In particular one cannot replace the last q sum by a count in which $`N-tq`$ must also be prime. The argument uses no such assertion.

