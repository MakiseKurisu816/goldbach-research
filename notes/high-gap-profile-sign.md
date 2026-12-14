# Actual high-gap product: a phase-uniform sign law on complete small-prime profiles

Use HG = [the high-gap pair strip](../PROGRESS.md#a-two-divisor-deletion-on-the-actual-high-gap-strip), MT = [the moving tenth-boundary strip](../PROGRESS.md#reaching-the-one-tenth-boundary-of-the-rough-strip), RC = *atg-fixed-B-rough-critical-strip-en*, and PE = *atg-fixed-B-power-extension-v1*. Our conclusions are about the **transformed HG summand itself**, on the original full set of pairs before any optional unordered deletion. We do not restrict an old signed deletion to selected labels. In particular the positive and negative template tests for an earlier expression cannot be added to this one.

## 1. Setup and conclusions

Use even N, $`\ell=\log N,\ l=\log\ell,\ J=[N/\ell^8,N-N/\ell^8]\cap\mathbb Z,\ B=\sqrt N/\ell^A`$ at the original large fixed A. Let $`H=\mathfrak S(N)N/(2\ell^2)`$, with the full binary singular series. All sums below have the **one orientation** $`m+n=N,\ m,n\in J,\ m<N/2<n`$. Write $`b_F=\ell\sum_{n\in J}F(n)/N`$, $`[X,F]=\sum X(m)F(n)`$ in this orientation and $`V_0(z)=\prod_{p\le z}(1-1/p)`$, over primes p. First fix sufficiently small $`\eta`$, then take the limsup through even N; $`O_{\rm ls}`$ refers to this limsup with a constant independent of small $`\eta`$. A superpower error is $`O_{{\rm ls},A'}(\eta^{A'})`$ for every fixed $`A'>0`$.

Use HG's

~~~math
 \begin{gathered}
 \delta=\eta^{.999},\quad w=N^\eta,\quad D=B/N^\delta,\quad
 \theta=\eta^{.9}\ \text{or}\ \eta^{.99},\\
 \epsilon=\eta^{.6},\quad s_0=\eta^{.19},\qquad g_0=\eta^{.20},
 \qquad \sigma=\eta^{.9995},\quad Y=N^\sigma .
 \end{gathered}
~~~
Here $`s_0`$ is HG's pair margin parameter and $`\sigma`$ is the **new profile** parameter. In particular $`\eta\ll\sigma\ll\delta\ll\epsilon\ll g_0\ll s_0`$, with all successive ratios tending to zero. On J write

~~~math
 M_w(m)=\mu^2(m)1_{P^-m>w}\sum_{d\mid m,\,d\le B}\mu(d),\qquad
 V_w=M_w-P-S_B,\quad T=1_{m<N/2}\min(V_w,0),\qquad U=V_w-T .
~~~
P indicates primes and $`S_B`$ squarefree semiprimes with both factors above B. Set

~~~math
       \gamma(n)=\tfrac12-\max_{d\mid n,\ d\le\sqrt N}\log_N d,\qquad
       s(m)=\prod_{\substack{p\mid m\\p\le Y}}p,\qquad
       L_s(m)=1_{s(m)=s}.
~~~
The entire small prime product is used, with $`s=1`$ allowed.

For precision, $`\mathcal P_{\lambda}(d)`$ requires two coprime divisors $`r_2,r_3>1`$ of d, with exponents $`u=\log_N r_2,\ v=\log_N r_3`$ satisfying

~~~math
       v-u\ge\lambda,\qquad u+v\ge.1+\lambda,\qquad v+.6u\le.1-\lambda .
~~~
A superscript $`>g_0`$ requires all their prime factors above $`N^{g_0}`$. The actual HG exclusion and surviving coefficient are

~~~math
 \Xi(d)=\mathcal P_{2s_0}(d)\ \lor\ \mathcal P_{s_0}^{>g_0}(d),
 \qquad
 C_j^\#(m)=\mu^2(m)1_{P^-m>w}
 \sum_{\substack{d\mid m,\ D<d\le B\\\neg\Xi(d),\ \neg\Psi_j(d)}}\mu(d).
~~~
For the **fixed high bins** $`.048<\gamma(n)\le.098`$, $`\Psi_j`$ is existence of a divisor of d in $`[N^a,N^b]`$, $`a=\sup I_j+10\theta,\ b=.099`$, where here $`I_j`$ in the endpoint notation is HG's gap bin of width at most $`\theta`$.  For the **moving bins** $`.098<\gamma(n)\le.1-\epsilon`$ use $`t\le.1-\gamma<2t,\ t=2^i\epsilon`$, clipped as in MT, and $`a=.1-t+10\theta,\ b=.1-t/2`$. For the **terminal test** use no single-slot exclusion, $`\Psi_*\equiv0`$, and use precisely

~~~math
      F_*(n)=1_{\{n>N/2,\ \gamma(n)>.1-\epsilon,\ \Omega(n)=3,\
                         U(n)\ne0\}},\qquad U(n)=-2\quad(F_*(n)=1).
~~~
Here and below $`\Omega`$ is the number of prime factors counted with multiplicity. Take as nonnegative right tests $`G_j`$ the two sign magnitudes of U separately on each fixed high or moving bin, and $`F_*`$ for the terminal test. For a nonterminal test write $`U(n)=e_jG_j(n)`$ on its support with $`e_j=\pm1`$; take $`e_*=-2`$. Use j to include the sign choice.

Our main estimate is

~~~math
 \boxed{\displaystyle
       \frac1H\sum_{s,j}
          \left|[L_s(M_w-C_j^\#),G_j]\right|
                             =O_{\rm ls}(\eta^{.398}).}              \tag{1}
~~~
In particular any unit-bounded phase chosen separately for **each exact profile and each actual right bin and sign**, even depending on N, is allowed outside the corresponding sum. No arbitrary weighting on the rest of either integer is asserted.

Every n on these tests has $`\gamma(n)>.048`$, so has no divisor in $`(D,B]`$. Thus the entire one-orientation HG product here is $`e_j(U(m)-C_j^\#(m))G_j(n)`$, without the reverse strip or any quadratic completion. Denote its sum on profile s by $`J_{s,j}`$. It follows that

~~~math
 \frac1H\sum_{s,j}
 \left| J_{s,j}-e_j[L_s|T|,G_j]+1_{s=1}e_j[P,G_j]\right|
                          =O_{\rm ls}(\eta^{.398}).                 \tag{2}
~~~
In particular,

~~~math
 \begin{split}
  &\frac1H\sum_{s>1}
      \big|J_{s,*}+2[L_s|T|,F_*]\big|=O_{\rm ls}(\eta^{.398}),\\
  &J_{1,*}/H=2[P,F_*]/H-2[L_1|T|,F_*]/H+O_{\rm ls}(\eta^{.398}).
 \end{split}                                                       \tag{3}
~~~
Hence $`\sum_{s>1}(J_{s,*})_+/H=O_{\rm ls}(\eta^{.398})`$. The analogous assertion holds with signs reversed for each positive right cell and summed over those cells. Only the empty profile allows a positive main candidate on the terminal three-prime test; **even there** a negative term remains. The independent global gain $`2[|T|,P]`$ of the full ordered HG comparison has not been reassigned here. Doubling these one-orientation products accounts for both orders.

MT leaves the terminal five-prime rows in the rough square, not in its strip test. They have not been imported into $`F_*`$. Those products are already nonnegative for a left endpoint, since $`U(m)\ge0`$ and the surviving rank-five right value is $`+6`$. If desired, (1)–(2) can include this as a further cell with $`C_j^\#=0`$, at the weaker error $`O_{\rm ls}(\eta^{.199})`$; see §4.

## 2. Tail and exact profiled progressions

We first give an absolute bound for the full tail $`s(m)>N^{\delta/4}`$. On its contributing rows both endpoints are squarefree and w-rough. There is a divisor $`v\mid s(m)`$ with $`N^{\delta/8}<v\le N^{\delta/4}`$ by greedy multiplication since $`\sigma<\delta/8`$ eventually. Remove true common prime divisors of N on the rough pair at the cost of $`O(N\ell/w)`$ rows before fixed divisor powers. For each such v the actual upper sieve on $`m=ve,\ n=N-ve`$ with both e and n w-rough costs $`O(H/(\eta^2v))`$ plus rounding $`O(N^{.1+o(1)})`$ per v, as in the large-profile estimate of [the two-cap profile calculation](two-cap-profile-erasure.md) §4. Explicitly one uses the two roots for e and $`N-ve`$, coalescing at primes of N, omitting primes of v (which exceed w), and the grouped upper product of SS (*atg-fixed-B-small-small-null-v1*) §2. The auxiliary level $`N^{.1}`$ is more than sufficient at small fixed $`\eta`$ and the total rounding is negligible. Rankin at $`1/(\sigma\ell)`$ gives

~~~math
 \sum_v1/v\ll e^{-\delta/(8\sigma)}
       \prod_{w<p\le Y}\left(1+p^{1/(\sigma\ell)}/p\right)
            \ll\eta^{-1}e^{-\delta/(8\sigma)}
~~~
by the prime logarithm sum. With the genuine rough-pair estimate

~~~math
 H^{-1}\sum_{P^-(mn)>w}\mu^2(m)\mu^2(n)\tau_2(m)^2\tau_2(n)^2
                  \ll_{\rm ls}\eta^{-8}
~~~
from the same §4 (two increasing-prime prefixes up to $`N^{.1}`$, each with Euler weight $`4^{\omega}`$), Cauchy gives normalized divisor-weighted tail

~~~math
       O_{\rm ls}\big(\eta^{-11/2}e^{-\delta/(16\sigma)}\big).
~~~
This is superpower-small since $`\delta/\sigma=\eta^{-.0005}`$. Here $`\tau_2`$ denotes the number of divisors. The profile and test supports partition the relevant rows, so this absolute estimate covers the entire tail in (1), without multiplying by a number of profiles.

For $`s\le N^{\delta/4}`$ a possible s is squarefree with prime factors in $`(w,Y]`$. Write

~~~math
           m=s q f,\qquad d=x q,\quad x\mid s,\quad P^-(qf)>Y .
~~~
In this expression d is the divisor used in $`M_w-C_j^\#`$; x is its full part at primes up to Y, **not** an extra slot counted with multiplicity. It contributes $`\mu(x)\mu(q)`$ on these three disjoint pieces:

~~~math
 \begin{array}{ll}
 {\rm (i)} & xq\le D,\\
 {\rm (ii)}& D<xq\le B,\ \Psi_j(xq),\\
 {\rm (iii)}&D<xq\le B,\ \neg\Psi_j(xq),\ \Xi(xq).
 \end{array}                                                       \tag{4}
~~~
Use no (ii) for the terminal test. For these tests let $`\mathcal E_j(x)`$ denote the corresponding q range in (4), including $`P^-q>Y`$. Each piece separately has model

~~~math
 2 b_{G_j}\,\ell V_0(Y)\,
        \frac1s\sum_{x\mid s}\mu(x)
                      \sum_{q\in\mathcal E_j(x)}\frac{\mu(q)}q .      \tag{5}
~~~
More precisely the **sum over $`s,j`$ of absolute discrepancies**, between the corresponding normalized real sums and (5), is superpower-small. We give the details because a global cancellation does not imply this claim.

First on true rows discard any common prime with N as above. Drop the squarefree test outside the fixed squarefree s and q at negligible cost by the $`O(N/w)`$ square tail, since every remaining factor must be rough. Retain $`(sq,N)=1`$ for the progression. Sieve f to Y away from primes of N and sq. Omission at a prime of s can introduce only a repeated prime on m; primes of q exceed Y. An omitted prime of N dividing m must also divide n and hence exceed w, so the same exceptional sets justify both brackets. All these costs are on genuine rows before expansion, with total multiplicity at most $`N^{o(1)}`$. Even spurious repetitions under this relaxation cannot contribute more than fixed divisor powers; no profile count is charged.

Use the grouped upper and lower inequalities of SS §2 on these primes with orders $`2\lfloor\delta/(500\sigma)\rfloor+2i`$ on $`Y^{2^{-i-1}}<p\le Y^{2^{-i}}`$, including the single-group lower corrections. The auxiliary c satisfies $`\log_N c\le.008\delta+6\sigma\le\delta/4`$. Its coefficients cost $`O(1+l)`$. The true progression on n has residue N modulo

~~~math
                               v=s q c .
~~~
It is coprime to N, with c supported at primes up to Y and coprime to sq. In the expanded count v determines q as its entire part above Y. Its part in $`(w,Y]`$ can be divided between s and c in at most $`2^{1/\eta}`$ ways, and x can be selected from s in at most $`2^{1/\eta}`$ ways. These bounds, or any fixed-$`\eta`$ powers of them, enter **only** the arbitrary-log-saving estimates at fixed $`\eta`$; they are not used in the relative model error.

* On (i), $`v\le DN^{\delta/2}\le N^{.5-\delta/2}`$. Use ordinary BV for each true $`G_j`$, as in RC (3): all contributing rows have minimum prime $`>N^{.09}`$ by the least-prime gap bound, and their largest prime is $`<N/B`$. The fixed-rank decisions for the true half, sign and gap are the same as in HG §2.
* On (ii) and (iii), $`D<v\le BN^{\delta/2}`$, and the selected divisor or selected pair of divisors of $`xq`$ is still present **in v** because $`x\mid s`$. Use respectively RC (4) and MT §2 for the single slot, and HG §2 for the two slots with margin $`s_0`$. For (iii) the modulus exponent differs from .5 by at most $`2\delta`$ after dyadic padding; exactly the margins HG (5) apply. For (ii) the smaller endpoint of the legal second slot is $`\sup I_j+10\theta`$ or $`.1-t+10\theta`$, with the same $`t\ge\epsilon\gg\theta`$ in the moving cells. Thus the [Maynard III, Propositions 5.2–5.4](https://arxiv.org/pdf/2006.08250#page=9) checks in those references apply with the same first residue N independently of the remaining factors. A single admissible factorization per represented modulus suffices for each test. One may multiply the summed absolute discrepancy bound by the fixed-$`\eta`$ multiplicity just established. No further p-, s- or x-sum is put after this bound.

In the principal term removing $`(n,v)=1`$ costs at most $`O_\eta(N\ell/w)`$ per modulus before the reciprocal-totient multiplier, and the sum of these multipliers is polylogarithmic at fixed $`\eta`$. Restoring $`(sq,N)=1`$ to the unrestricted reciprocal model costs $`o_\eta(1)`$ after normalization by summing over primes of N above w. For each $`s,q`$ the model rates are $`1/(p-1)`$, with group totals bounded and survival bounded below since 2 divides N. Their full survival, divided by $`\varphi(sq)`$, is

~~~math
            (1+o_\eta(1))\mathfrak S(N)V_0(Y)/(sq)
~~~
uniformly, by Mertens and omission only of prime factors of sq greater than w. Apply the bounds separately to both signs of the original Möbius coefficient on each $`s,j`$ and take absolute differences before summing the errors. The relative sieve cost is $`O(e^{-c_1\delta/\sigma})`$ times at most

~~~math
 \ll\left(\sum_j b_{G_j}\right)\frac1{\sigma^2}
                \prod_{w<p\le Y}(1+2/p)
     \ll \sigma^{-2}(\sigma/\eta)^2 .
~~~
Here the q harmonic mass is $`O(1/\sigma)`$, $`\ell V_0(Y)\ll1/\sigma`$, and $`\sum b_{G_j}=O(1)`$ in limsup by HG §2. In particular the estimate is superpower-small. This proves the aggregate absolute error assertion for (5).

## 3. Scalar uniformity **after** the progression estimate

For each fixed x in (4) put $`\omega=\log_N x\le\delta/4`$, $`S=\log_N B`$. On (i), PE (3) bounds the reciprocal sum by $`O_M(\sigma^M)`$ for every fixed M since $`\log_N(D/x)>.48`$. Likewise the entire shifted strip without any angular or two-divisor test is superpower-small by subtraction. Thus for (ii) we may subtract the single-slot **absence** sum from this whole sum. We now bound the absence sum and (iii) directly, after (5).

For the two-divisor test, replace $`\Xi(xq)`$ by $`\mathcal P_{s_0}^{>g_0}(q)`$ **in the reciprocal model only**. Indeed $`P^+x\le Y<N^{g_0}`$, and if the product of the primes of $`xq`$ up to $`N^{g_0}`$ has exponent at most $`s_0/3`$, removing them from two witnesses at margin $`2s_0`$ leaves legal witnesses at margin $`s_0`$. Both remain nonempty by the lower bound $`u\ge5s_0`$ of HG (5); changes in each inequality have size at most $`s_0/3`$. The converse inclusion is automatic. In the exceptional case q itself has small-part exponent $`>s_0/4`$ eventually; the reciprocal mass is

~~~math
      \ll \sigma^{-1}\exp(-s_0/(4g_0))
~~~
by Rankin at exponent $`1/(g_0\ell)`$ as in HG §3. This is superpower-small even after all polynomial factors in (5).

Use $`h=g_0`$ for the fixed and terminal bins, $`h=\min(g_0,t/4)`$ in a moving bin. Decompose $`q=f_0R`$ with $`f_0`$ the full product over primes $`\le N^h`$, and put $`z=\omega+\log_N f_0`$. All coordinates of $`xf_0`$ have exponent at most h. When there is a single-slot test, $`h\le b-a`$, so absence is exactly $`z<a`$ and exclusion of the nonempty subset products of R with exponent in $`[a-z,b]`$ by RC (7): starting from a too-small subproduct, multiply by primes of $`xf_0`$ until the first crossing. The empty subproduct explains the requirement $`z<a`$. In the terminal test use $`a=.05`$ as a truncation **only in the model**, with no subset exclusion; the tail $`z\ge a`$ is superpower-small by the same Rankin argument on $`f_0`$. For (iii) the remaining two-divisor restriction $`\mathcal P_{s_0}^{>g_0}`$ is intrinsic to R, since $`h\le g_0`$.

Let $`K(y,z)`$ be HG §3's signed large-slot density on $`.39\le y\le.51,\ 0\le z\le a`$:

~~~math
  K(y,z)=\sum_{k\ge1}\frac{(-1)^k}{k!}
        \int_{\substack{x_i\ge h\\\sum x_i=y}}
    1_{\rm absent}\,1_{\rm pair}
                  \frac{dx_1\cdots dx_{k-1}}{x_1\cdots x_k}.
~~~
Here $`x_k=y-\sum_{i<k}x_i`$, the first predicate is the stated nonempty subset exclusion or 1 at the terminal test, and the second is the stated two-divisor condition or 1 for the single-slot absence estimate. We have

~~~math
 \|K\|_\infty\ll h^{-1},\qquad
 \operatorname{Lip}K\ll h^{-2}+h^{-1}g_0^{-2}
~~~
by MT (4) and HG (6). These bounds do not involve x. They follow by canceling one denominator after multiplication by y: an absence boundary costs the product of two reciprocal densities, and a moving pair boundary costs one interval of length $`O(|\Delta y|)`$ in its nonempty complement, plus two groups of primes $`>N^{g_0}`$ each costing $`O(1/g_0)`$. The complement is nonempty since the involved exponent sum is at most .125.

Set

~~~math
             F(z)=\int_{S-\delta}^S K(v-z,z)\,dv .
~~~
The arguments lie in the indicated range uniformly; the argument of y decreases by the **whole** z, not just the $`f_0`$ part. Hence

~~~math
 \|F\|_\infty\ll\delta/h,\qquad
 \operatorname{Lip}F\ll\delta(h^{-2}+h^{-1}g_0^{-2}).
~~~
At fixed $`\eta`$, reciprocal PNT on the large slots, with repetitions deleted, gives the required model sum up to superpower tails and $`o_\eta(1)`$ as

~~~math
  \sum_{\substack{f_0<N^{a-\omega}\\P^-f_0>Y,\ P^+f_0\le N^h}}
       \frac{\mu(f_0)}{f_0} F(\omega+\log_N f_0).                   \tag{6}
~~~
The PNT errors are uniform over $`\omega`$ and the other fixed lower-slot exponents: the finite prime-slot tests at fixed $`\eta`$ are Boolean combinations of linear inequalities, so each one-dimensional section consists of boundedly many intervals. The sum of the other absolute harmonic masses is finite at fixed $`\eta`$. This suffices also when (6) is summed with weights $`1/s`$ over the profiles and their x divisors; their total reciprocal cost is $`O((\sigma/\eta)^2)`$.

For clarity, removing $`P^+f_0\le N^h`$ in (6) uses the exact convolution

~~~math
 \mu(f_0)1_{P^-f_0>Y,\,P^+f_0\le N^h}
          = \big(\mu\,1_{P^->Y}\big)*1_{P^->N^h}(f_0),
~~~
where the right side means evaluation of the convolution at $`f_0`$. It replaces $`F(z)`$ by

~~~math
          \Phi(z)=F(z)+\int_z^a R_h(v-z)F(v)\,dv ,
~~~
up to uniform $`o_\eta(1)`$, with $`R_h`$ the unsigned large-slot density of MT (3), zero below h and $`\|R_h\|_\infty+\operatorname{TV}R_h\ll h^{-1}`$. The unit term is included. This formula follows either by the same reciprocal PNT or by the argument of MT (6); prime powers above $`N^h`$ give vanishing reciprocal mass. Translation of $`R_h`$, using its total variation and extension by zero, gives

~~~math
 \|\Phi\|_\infty+\operatorname{Lip}\Phi
                      \ll\delta(h^{-2}+h^{-1}g_0^{-2}) .
~~~
The new unrestricted $`\mu`$-sum has argument $`\Phi(\omega+\log_N f_0)`$, integration length $`a-\omega>.04`$ and lower roughness Y. By PE (3),

~~~math
     \int_0^{a-\omega}|J_Y(N^t)|\,dt\ll\sigma,\qquad
       J_Y(N^{a-\omega}-)\ll_M \sigma^M,
 \qquad J_Y(X)=\sum_{d\le X,\ P^-d>Y}\mu(d)/d .
~~~
The minus sign inside the endpoint denotes a left limit; strict and non-strict endpoints have the same estimate after $`N\to\infty`$. Partial summation, starting before the atom at 1, gives an upper bound for the absolute value in (6) of

~~~math
                \ll \sigma\delta(h^{-2}+h^{-1}g_0^{-2})
                                +o_\eta(1).                         \tag{7}
~~~
The estimate concerns the **signed sum at fixed x**, not the sum of the absolute values of its divisor terms.

## 4. Summation, prime term and the opposite orientations

In (5) use (7), $`\ell V_0(Y)\ll1/\sigma`$, and

~~~math
           \sum_s\frac{\mu^2(s)\tau_2(s)}s
                \le \prod_{w<p\le Y}(1+2/p)\ll(\sigma/\eta)^2 ,
~~~
with s restricted to the possible profiles. The absolute cost across all x was reserved here. On the fixed and terminal cells and those with $`h=g_0`$ the result is at most
$`O_{\rm ls}((\sigma/\eta)^2\delta g_0^{-3})`$
by their bounded total $`b_{G_j}`$. In the remaining moving cells MT (2) gives the actual disjoint mass $`O(t)`$ per cell, so the extra cost is at most

~~~math
 \ll_{\rm ls}(\sigma/\eta)^2\delta
                  \sum_t(t^{-1}+g_0^{-2})
 \ll (\sigma/\eta)^2\delta
                  \big(\epsilon^{-1}+g_0^{-2}(1+\log(1/\eta))\big).
~~~
Since $`(\sigma/\eta)^2=\eta^{-.001}`$, $`\delta g_0^{-3}=\eta^{.399}`$ and $`\delta/\epsilon=\eta^{.399}`$, these estimates prove (1).

On the left endpoint the exact relation is

~~~math
          U-C_j^\#=(M_w-C_j^\#)+|T|-P-S_B .
~~~
A prime or a balanced semiprime in J has empty small profile. The $`S_B`$ term against all the $`G_j`$ is $`o_\eta(H)`$: each row has a prime divisor in $`(B,N/B]`$ with total reciprocal mass $`O_A(l/\ell)`$, and the two cofactors can be bounded by the ordinary true upper sieve (on the remaining prime and the reflected w-rough integer), uniformly on these fixed-$`\eta`$ rows. Explicitly, exclude common prime divisors of N above w at negligible cost, then for each prime in that thin interval sieve the quotient and the reflection to w. The length is $`\gg B`$, the usual grouped two-root bound is $`O_\eta(H/p)`$ with negligible rounding, and the disjoint right tests have bounded sum of magnitudes per row. This proves (2)–(3), including the prime sign.

For the optional terminal five-prime cell with $`G_j=6`$ on its right support, no single- or two-slot test is needed. Split $`M_w`$ as its ordinary prefix (i) and its whole signed strip. The profile prefix proof is unchanged (all five slots are of fixed positive size), and MT §4 bounds the **absolute** strip witness sum against this test by $`O_{\rm ls}(\delta\epsilon^2/\eta^2)=O_{\rm ls}(\eta^{.199})`$ after normalization, so partitioning by s cannot enlarge it. This justifies the optional extension without mistaking MT's treatment of the strip for a removal of the rough square.

## 5. Two genuine edge tests on the nonempty terminal profiles

Here the only angular rule is the original Boolean $`\Xi`$; $`C_*^\#`$ has no single-slot exclusion. Let $`s>1`$, $`p=P^-s=P^-m`$ on the w-rough squarefree rows of that profile, and $`u=\log_N p\le\sigma`$. Define

~~~math
 \begin{split}
 E_B(m)&=\mu^2(m)1_{P^-m>w}
      \sum_{\substack{d\mid m/p,\ B/p<d\le B\\\Xi(d)}}\mu(d),\\
 E_D(m)&=\mu^2(m)1_{P^-m>w}
      \sum_{\substack{d\mid m/p,\ D/p<d\le D\\\neg\Xi(d)}}\mu(d),
 \end{split}
~~~
taking both columns to be zero off the nonempty profiles. Then

~~~math
 \begin{split}
 \frac1H\sum_{s>1}
        [L_s|M_w-C_*^\#-E_B-E_D|,F_*]
                &=O_{{\rm ls},A'}(\eta^{A'})\quad(A'>0),\\
 \frac1H\sum_{s>1}\left(
    |[L_s E_B,F_*]|+|[L_s E_D,F_*]|\right)
                &=O_{\rm ls}(\eta^{.3985}).                        \tag{8}
 \end{split}
~~~
The first bound is an actual absolute error; the second takes absolute values **after** summing each true signed edge by profile.

To see the first assertion, discard the actual rows on which the product of all prime factors of m up to $`N^{g_0}`$ has exponent greater than $`s_0/3`$. This is a superpower absolute error by the same greedy and weighted-tail argument as §2, using a witness of exponent in $`(s_0/6,s_0/3]`$ since $`g_0=o(s_0)`$, and exponential factor $`e^{-s_0/(6g_0)}`$ in the raw count. On every remaining row and every $`d\mid m/p`$ we have

~~~math
                         \Xi(pd)=\Xi(d).
~~~
Indeed either test reduces to $`\mathcal P_{s_0}^{>g_0}`$ by removing all prime factors up to $`N^{g_0}`$ from the stronger-margin pair, and p is below that cutoff. Pair d with pd in $`M_w`$, and separately in the two prefixes of $`C_*^\#`$, keeping the angular decisions on the actual divisors. The upper unselected term cancels, leaving exactly $`E_B+E_D`$, with the positive lower sign in (8).

For the second assertion use the §2 model on each edge separately. For $`s\le N^{\delta/4}`$ write $`d=xq`$ with $`x\mid s/p`$, and $`m=s q f`$ as there. At fixed s the prime p is recovered, so the progression multiplicity does not increase. On the upper edge $`\Xi(xq)`$ provides the same slot pair as before (now $`v=s q c\ge p d>B`$); on the lower edge $`v\le DN^{\delta/2}`$ and the Boolean restriction is just a coefficient in the ordinary BV estimate. The formula (5) applies with the corresponding edge ranges and $`x\mid s/p`$. The exceptional larger profiles have the same absolute tail. For either scalar the proof of (7) applies on an exponent interval of length u, ending at S or $`S-\delta`$ respectively, with $`h=g_0`$ and no absence condition. On the lower edge subtract the selected $`\Xi`$ sum from the whole interval, whose signed harmonic mass is superpower-small by PE (3). Both the supremum and Lipschitz bounds for F and $`\Phi`$ now gain u in place of $`\delta`$; the integrated arguments still stay in $`[.39,.51]`$. Thus the final cost is

~~~math
        O_{\rm ls}\big((\sigma/\eta)^2\sigma g_0^{-3}\big)
                     =O_{\rm ls}(\eta^{.3985}),
~~~
as asserted. This verifies a real sign-preserving paired reduction for the **remaining** HG strip. It does not imply a sign for the terms of either edge individually or a lower bound for the Goldbach count.
