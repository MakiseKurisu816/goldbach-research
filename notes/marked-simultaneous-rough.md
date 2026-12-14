# Two simultaneous rough gates and both parity transfers on a fixed-power marked set

Use [Beyond one half](marked-beyond-half.md) (**BH**) and [Two fixed roughness gates](marked-two-rough-gates.md) (**TG**). This note is unconditional, retains $`m+n=N`$ throughout and applies to **the three-slot marker** of BH. The gain over the two-slot reduction is the ability to make a sharp half-divisor transfer and a linear half-divisor transfer on the **same pair of roughness cutoffs**. It does not claim a sign estimate for either residual.

## 1. Statement

For even N write $`L=\log N,\ J=[N/L^8,N-N/L^8]\cap\mathbb Z,\ \mathcal J=\{n\in J:\mu^2(n)=1,(n,N)=1\}`$, $`S=\mathfrak S(N)N/L^2`$. Retain BH's

~~~math
       F_0(m)=\lambda(m)w_D(m)^2 X(m)X_0(m),\qquad D=N^{1/4}L^{-A/2}.
~~~
Here $`w_Z(m)=\sum_{d\mid m}\mu(d)(1-\log d/\log Z)_+`$, $`\lambda=(-1)^\Omega`$, and $`X,X_0`$ are the two-prime and single-prime marker counts of BH §1. In particular $`X X_0\le377\cdot250`$, and all marker primes are $`>N^{.004}`$. Fix sufficiently small $`\eta>0`$ and put $`z=N^\eta,\ T(x)=1_{P^-(x)>z}`$. As usual $`P^-(1)=+\infty`$. Write

~~~math
  A_0(n)=\sum_{d\mid n,\ d<\sqrt n}\mu(d), \qquad A_1(n)=w_{\sqrt n}(n).
~~~
All sums below run over **actual** pairs $`n+m=N`$. Use

~~~math
 \mathcal C=\{n\in\mathcal J:\ T(n)T(m)=1,\ \mu^2(m)=1\},\qquad
 \mathcal P_\eta=\sum_{n\in\mathcal C,\ n\ {\rm prime}}F_0(m),
~~~

~~~math
 \mathcal O_\eta=\sum_{\substack{n\in\mathcal C,\ \Omega(n)\ {\rm odd},\ \Omega(n)\ge3\\P^+(n)<\sqrt n}}
                           A_0(n) F_0(m),\qquad
 \mathcal E_\eta=\sum_{\substack{n\in\mathcal C,\ \Omega(n)\ {\rm even}}}
                           A_1(n) F_0(m).
~~~
With $`\mathcal D(\eta)=\exp(-10^{-5}\eta^{-1}\log(1/\eta))`$, the bounds are

~~~math
 \boxed{\begin{aligned}
 \limsup_{\substack{N\to\infty\\2\mid N}}
   \frac{|\mathcal P_\eta+\mathcal O_\eta|+
         |\mathcal P_\eta+\mathcal E_\eta|}{S}&\ll_A\mathcal D(\eta),\\
 \limsup_{\substack{N\to\infty\\2\mid N}}
   \frac{|[P,F_0]-\mathcal P_\eta|}{S}&\ll_A\eta .
 \end{aligned}}                                                     \tag{1}
~~~
The constants are independent of sufficiently small $`\eta`$; the second bound concerns the original prime sum, not just an auxiliary measure. We take N large first for each fixed $`\eta`$, then let $`\eta\downarrow0`$. The estimate for the rough prime loss holds also with $`|F_0|`$ replacing $`F_0`$, so BH (3) ensures genuine positive unsigned mass remains when $`\eta`$ is small enough. None of these statements drops the marker $`X_0`$.

## 2. Short positive approximants

Assume $`0<\eta\le10^{-5}`$. In blocks

~~~math
     I_j=(z^{2^{-j-1}},z^{2^{-j}}],\qquad j=0,1,\ldots,
~~~
take just the finitely many blocks containing primes. Put $`r_j(x)=\#\{p\in I_j:p\mid x\}`$, $`k_j=2\lfloor .0001/\eta\rfloor+2j`$, and

~~~math
 U_j(x)=\sum_{i=0}^{k_j}(-1)^i{r_j(x)\choose i},\quad
 V_j(x)={r_j(x)\choose k_j+1},\qquad
 U(x)=\prod_j U_j(x),\quad
 V(x)=\sum_j V_j(x)\prod_{i\ne j}U_i(x).
~~~
By the adjacent Bonferroni inequalities

~~~math
          0\le1_{r_j=0}\le U_j,\quad
          0\le U_j-1_{r_j=0}\le V_j,\qquad
          0\le U-T\le V.
~~~
Both U and V are sums of divisor indicators $`1_{b\mid x}`$ with squarefree b, primes through z, and coefficients of modulus at most 1. In V the distinguished block is uniquely identified by its count $`k_j+1`$. On expanding, the length is at most $`N^{.001}`$, since

~~~math
    \eta\sum_{j\ge0}(k_j+1)2^{-j}
           \le .0004+6\eta<.001.                                  \tag{2}
~~~
In particular $`|U(x)|,|V(x)|\le\tau(x)`$.

## 3. Transferring both approximants in the signed estimate

For either $`i=0,1`$ impose roughness only on the divisor in

~~~math
  A_{i,z}(n)=
     \sum_{\substack{d\mid n,\ d<\sqrt n\\P^-(d)>z}}
              \mu(d)\left(1-2\log d/\log n\right)^i.
~~~
Then $`A_{i,z}(n)=A_i(n)`$ for $`n\in\mathcal J`$ with $`T(n)=1`$, and

~~~math
                         |A_{i,z}(n)|\le2^{1/\eta}                  \tag{3}
~~~
for all $`n\in J`$, since there are at most $`1/\eta`$ different primes above z dividing n. We assert

~~~math
        \sum_{n\in\mathcal J}F_0(m)\,U(m)\,U(n)\,A_{i,z}(n)
                                \ll_{A,B} N L^{-B}                  \tag{4}
~~~
for every fixed $`B\ge1`$.

First BH (1) and (2) hold with $`F_0`$ multiplied by $`U(m)`$, and the summand of BH (1) multiplied by $`U(h)`$: $`U(uh)=U(h)`$ since $`u>z`$. For details, in the proof of BH (5) at $`h=r t`$ also $`U(h)=U(t)`$; a term $`b\mid t`$ from U adds an lcm $`[b,\delta]`$ in place of $`\delta`$ in that proof. The length $`H/(r[b,\delta])`$ is at least $`N^{.383}`$, and the absolute reciprocal coefficient cost is

~~~math
 \ll\sum_{\delta\le D^2}\frac{\mu^2(\delta)3^{\omega(\delta)}}{\delta}
            \sum_{b\le N^{.001}}\frac{(b,\delta)}b
 \ll L\sum_{\delta\le D^2}\frac{\mu^2(\delta)6^{\omega(\delta)}}{\delta}
 \ll L^7 .
~~~
Indeed each prime in the lcm of the W slots has three choices and the marker slots contribute only a bounded factor. Thus the same Davenport bound applies. For the high terms $`U(h)`$ is absorbed in the first side of Cauchy, now with second moment $`O(H L^{63})`$ by $`\tau(h)^6\le\tau_{64}(h)`$. The square-prime exceptions still cost $`O(H N^{o(1)})`$ per dyad and frequency. The proof of BH (7) is unchanged; one can enlarge $`K_0`$ to $`L^{2B+140}`$ throughout. No frequency saving needs to be postulated.

Next expand $`U(n)`$ and the squarefree indicator of n. For $`e^2\mid n,\ e>N^{.0003}`$ the trivial total bound is $`N^{.9997+o(1)}`$ as before. The other moduli satisfy

~~~math
       q=[d,b,e^2]\le N^{.5+.001+.0006}<N^{.503}.
~~~
Each d contributes a bounded-variation interval weight in n. Its restriction $`P^-(d)>z`$ depends only on d. The total number of preimages for a modulus q is at most $`\tau(q)^3`$. As in BH (15), the Cauchy cost is a fixed power of L: the corresponding trivial sixth moment sum is at most
$`\sum_{n\in J}\tau(n)^7|F_0(m)U(m)|\ll N L^{9000}`$
by the fixed divisor moments of orders 14 and 6. This proves (4). The positive power room beyond one half is being used here for the sieve length on the n side.

## 4. A positive CRT bound for the error, with both endpoints kept

Here is a short positive majorant which avoids taking absolute values in the long signed expansion of W. Put $`C=4^8`$. For $`1\le m\le N`$,

~~~math
  W(m)\le4^{\omega(m)}\le
       M(m):=4^8\sum_{\substack{d\mid m\\d\le N^{1/4}}}
                       \mu^2(d)\, C^{\omega(d)}.                    \tag{5}
~~~
The first inequality counts squarefree divisors. At most eight prime factors exceed $`N^{1/8}`$. Group all the smaller distinct primes greedily, closing a group when its product first exceeds $`N^{1/8}`$; each product is at most $`N^{1/4}`$. There are at most seven closed groups and at most one final group, so one of them has at least an eighth of the small prime factors, proving (5), with $`d=1`$ covering the empty case.

We now show

~~~math
  \limsup_{\substack{N\to\infty\\2\mid N}}
   \frac{2^{1/\eta}}{S}\sum_{n\in J}W(m)
                    \{V(m)U(n)+U(m)V(n)\}\ll\mathcal D(\eta).      \tag{6}
~~~
Use (5) by positivity. Expand **all three** weights $`M,U,V`$, count the two divisibility conditions on $`m,n`$ by CRT, and sum. The exact main term is the interval length times the expectation of $`M(m)\{V(m)U(n)+U(m)V(n)\}`$ in the following finite probability space: independently for each prime $`p\le N^{1/4}`$, select m modulo p uniformly and set $`n=N-m\bmod p`$ using that same residue. In particular simultaneous divisibility by p is impossible when $`p\nmid N`$ and has probability $`1/p`$ when $`p\mid N`$. This is simply the CRT calculation for the expanded weights. Its total discrepancy is $`O(N^{.25+.002+o(1)})`$ by (2), an $`O(1)`$ discrepancy per expanded triple and the fixed bound $`C^{\omega(d)}=N^{o(1)}`$, uniform for $`d\le N`$. No probabilistic hypothesis on the original signed sum is used.

**Only in this expectation**, all three polynomials are nonnegative, so M can be increased to

~~~math
                 4^8\prod_{p\le N^{1/4}}(1+C1_{p\mid m})
~~~
by removing the restriction on the product d. Above z the expected factor is $`\prod_{z<p\le N^{1/4}}(1+C/p)\ll_C\eta^{-C}`$ by Mertens. Within a block $`I_j`$ the probability of no prime there dividing either variable is

~~~math
      b_j=\prod_{p\in I_j}\big(1-(2-1_{p\mid N})/p\big)\gg1 .
~~~
This uniform bound uses $`\sum_{p\in I_j}1/p=O(1)`$ and the fact that only one root occurs at 2 because N is even. Put $`t_j=\#\{p\in I_j:p\mid mn\}`$. The probability of exactly t hits is at most $`C_1^t/t!`$ for an absolute $`C_1`$, by the elementary symmetric sum of probabilities.

Off the no-hit event, $`U_j(m)U_j(n)`$ vanishes unless $`t_j\ge k_j+1`$; indeed any count from 1 through $`k_j`$ has zero alternating sum. The same necessary condition holds for $`V_j(m)U_j(n)`$ and $`U_j(m)V_j(n)`$, which also vanish on the no-hit event. Each of these three products times $`(1+C)^{r_j(m)}`$ is bounded by $`(4(1+C))^{t_j}`$. Hence the expectation of the first is at most $`b_j(1+\rho_j)`$, and of either of the other products at most $`b_j\rho_j`$, where for all sufficiently small $`\eta`$ one can take

~~~math
     \rho_j=C_2\,\frac{C_3^{k_j+1}}{(k_j+1)!}
~~~
with absolute constants depending only on C. By independence between blocks the full expectation is

~~~math
     \ll_C \eta^{-C}\left(\prod_j b_j\right)
                   \exp\left(\sum_j\rho_j\right)\sum_j\rho_j .
~~~
Now $`\prod_j b_j\ll \mathfrak S(N)/(\eta L)^2`$: divide the local factors by $`(1-1/p)^2`$ and use Mertens; the missing nonexceptional tail of the singular product is bounded away from zero, and the omitted exceptional factors only increase it. Since $`k_j=k_0+2j`$ and $`k_0=.0002/\eta+O(1)`$,

~~~math
  2^{1/\eta}\eta^{-C-2}\sum_j\rho_j
     \le \exp\big(-(.0002+o(1))\eta^{-1}\log(1/\eta)\big)
        \ll\mathcal D(\eta)\qquad(\eta\downarrow0).
~~~
For example, successive tails have ratio $`O_C((k_j+1)^{-2})`$, and the first term obeys the displayed estimate by Stirling. This proves (6), including the factor in (3). It is an asymptotic small-$`\eta`$ estimate, not an assertion of good numerical constants at a prescribed moderate $`\eta`$.

## 5. Passing to the actual rough rows

The pointwise inequalities give

~~~math
   0\le U(m)U(n)-T(m)T(n)\le V(m)U(n)+U(m)V(n).
~~~
Thus (3), (4) and (6), with the bounded marker multiplicities, give

~~~math
       \limsup\frac1S\left|\sum_{n\in\mathcal C}F_0(m) A_i(n)\right|
                       \ll_A\mathcal D(\eta)\qquad(i=0,1).
~~~
Indeed on the truly rough rows $`A_{i,z}=A_i`$, and the remaining m with a square factor number $`O(N^{1-\eta})`$ by summing $`N/p^2`$ over $`p>z`$. Their weights cost $`N^{o(1)}`$ each, giving $`o_\eta(S)`$.

For squarefree $`n>1`$ of even rank, complementary divisors have the same Möbius sign, so $`A_0(n)=0`$. On primes $`A_0(n)=1`$; if n is composite with $`p=P^+(n)>\sqrt n`$, all divisors below $`\sqrt n`$ are exactly the divisors of $`n/p>1`$, hence $`A_0(n)=0`$. For $`A_1`$, the identity from BH §6 gives precisely the prime indicator on odd ranks. This proves the first line of (1).

For the second line, primes in J exceed z for fixed $`\eta<1`$, and those dividing N cost $`O(N^{o(1)})`$ in total. On the other prime rows $`p+m=N`$, we have $`(m,N)=1`$. By the same square-factor estimate it remains to remove m with a prime factor at most z. Such factors are distinct from all three marker slots. Use the bound on $`XX_0`$; on the prime side $`w_{N^{.05}}(p)^2=1`$. The sum over the excluded rows is therefore bounded by $`377\cdot250`$ times the positive majorant TG (3) with its two parameters $`\epsilon=\eta,\ \eta_{\rm TG}=.05`$, whose asymptotic is $`(320\eta+o_\eta(1))S`$. This proves (1) and the unsigned assertion.

In particular the same rough signed prime measure is represented, to the stated accuracies, by **either** a sum on odd composite n of rank at least three with no dominant prime **or** a sum on even composite n. In each representation the squarefree marked m has at least five slots when its contribution is nonzero, and both ranks are at most $`1/\eta`$. These are sums over the original exact equation. Equality of the two residuals up to the indicated small error does not force either of them to be small.

