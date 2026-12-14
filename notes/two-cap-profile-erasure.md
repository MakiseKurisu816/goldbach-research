# Complete signed removal of the near two-cap overload, profile by profile

Use [TC, the asymmetric two-cap note](asymmetric-two-cap.md) and [LP, the fixed-target composite-lift calculation](../PROGRESS.md#a-unique-least-prime-deformation-with-a-directional-zero-region). This is a signed deletion on the **same nonnegative left arm**, not an absolute estimate of the negative part of the overloaded rows. We do not transfer any positive lower bound on those rows to the remaining sum.

## 1. Statement

Let $`N`$ be even, $`\ell=\log N,\ l=\log\ell,\ B=\sqrt N/\ell^A`$ with the original large fixed A, $`J=[N/\ell^8,N-N/\ell^8]\cap\mathbb Z,\ J_-=\{m\in J:m<N/2\}`$, and $`H=\mathfrak S(N)N/(2\ell^2)`$ with the full binary singular series. Brackets are the reflected sum over J. Take the parameters of TC,

~~~math
 L=\log(1/\eta),\quad a=1/L,\quad \sigma=a/2,\quad
 T=B/N^a,\quad D=B/N^{a/4},\quad \zeta=a^2.
~~~
First fix sufficiently small $`\eta>0`$, then let N grow and only afterwards let $`\eta\downarrow0`$. Use $`\simeq`$ for an error whose absolute limsup in N is $`O_M(\eta^M)`$ for every fixed M. Take either $`\alpha=\eta,\zeta`$ on the left and either $`\beta=\eta,\zeta`$ on the right. On J write $`\rho_\alpha=1_{P^->N^\alpha}`$, $`M_{\alpha,y}=\rho_\alpha\mu^2\sum_{d\mid\,\cdot,d\le y}\mu(d)`$, $`h=P+S_B`$ for the prime and squarefree balanced semiprime columns of TC, and $`\gamma(m)=.5-\max_{d\mid m,\ d\le\sqrt N}\log_Nd`$. Use respectively the positive part, nonnegative gain and actual near test

~~~math
 \begin{aligned}
 U_\alpha^L&=1_{J_-}(M_{\alpha,B}-h)_+,\quad
 C_\alpha=M_{\alpha,B}-M_{\alpha,D},\\
 A_\alpha^L&=1_{J_-}(U_\alpha^L-C_\alpha)_+,\qquad
 B_\alpha^L=A_\alpha^L-1_{J_-}(M_{\alpha,D}-h),\qquad
 G=A_\alpha^L1_{\gamma\le\sigma}.
 \end{aligned}
~~~
These are the same TC columns, not otherwise modified. The original right near test is $`W_\beta-h`$, where

~~~math
 W_\beta(n)=\rho_\beta(n)\mu^2(n)
       \sum_{\substack{d\mid n\\\exists i,j:\ d=ij,\ i\le N^a,\ j\le T}}\mu(d).
~~~
Write $`s_a(n)=\prod_{p\mid n,\ p\le N^a}p`$ and use the entire squarefree small-prime profile s, including $`s=1`$. Define

~~~math
  W_{\beta,s}(n)=1_{s_a(n)=s}W_\beta(n).
~~~
The main assertion is

~~~math
             \boxed{\displaystyle
        \frac1H \sum_s \big|[G,W_{\beta,s}]\big|\simeq0 .}          \tag{1}
~~~
In particular the whole region $`s_a(n)>N^a`$ can be dropped from the **signed** product; the absolute value in (1) is outside the true sum within each complete s-cell. The sharper form proved below also separates the divisor's entire small part inside each cell.

In the range $`1<s_a(n)\le N^a`$ the original coefficient is zero even pointwise: on squarefree support all divisors $`t\mid s_a(n)`$ can be used in the small slot, and the remaining admissible factor is just a divisor $`Q\mid n/s_a(n)`$ with $`Q\le T`$; sum $`\mu(t)`$ first. At $`s_a(n)=1`$ the right test remains exactly $`M_{a,T}-h`$, with no reweighting. The same sign calculation (1) therefore gives TC's formula in the form

~~~math
 \boxed{\displaystyle
 \frac{g(N)}{2H}\simeq
 \frac{[B_\alpha^L,P]+
       [G,M_{a,T}-h]+[A_\alpha^L1_{\gamma>\sigma},M_{\beta,D}-h]}{H}.} \tag{2}
~~~
The whole near branch now has right rank at most $`\lfloor L\rfloor`$ and no small-prime overload; the original far branch and gain are identical. In particular the right terms still have the known **net** sign $`-[A_\alpha^L,P]/H`$ up to the indicated error. This is not positivity of (2).

## 2. A profile estimate uniform in the remaining cutoff

Put $`w=N^\eta,\ \xi_0=.01,\ \tau_2=`$ the ordinary divisor function. For every squarefree s composed of primes in $`(N^\beta,N^a]`$, let

~~~math
 D_{s,X}(n)=\mu^2(n)\,1_{s\mid n}\,1_{P^-(n/s)>N^a}
                  \sum_{\substack{Q\mid n/s\\Q\le X}}\mu(Q) ,
~~~
interpreted as zero when $`s\nmid n`$. We claim the stronger bound

~~~math
     \frac1H\sum_s\tau_2(s)
        \sup_{N^{.28}\le X\le T}|[G,D_{s,X}]|\simeq0 .              \tag{3}
~~~
For $`s\le N^{\xi_0}`$ and $`t\mid s`$, let $`i_t`$ be the largest divisor of t at most $`N^a`$. A divisor $`d=tQ`$ of n on this profile, $`Q\mid n/s`$, passes the two-cap test precisely when $`Q\le Ti_t/t`$, since every allowed small-slot divisor of d must divide t. The upper limit $`X_t=Ti_t/t`$ lies in $`[N^{.48},T]`$ eventually. Thus for these s

~~~math
                   W_{\beta,s}=\sum_{t\mid s}\mu(t) D_{s,X_t} .      \tag{4}
~~~
This is an exact Boolean test, even if several choices of the small slot were possible. For $`s>N^{\xi_0}`$, both $`|W_{\beta,s}|`$ and $`\tau_2(s)\sup_X |D_{s,X}|`$ on its actual support are at most $`\tau_2(n)`$. Section 4 bounds this whole tail absolutely.

## 3. The two groups of sieving primes and the large lift

For now let $`s\le N^{\xi_0}`$ and choose any cutoff X in (3), independently per s. The genuine G has $`0\le G(m)\le 2\mu^2(m)\rho_\alpha(m)\tau_2(m)`$, $`\limsup b_G\ll\eta^{-2}`$ for $`b_G=(\ell/N)\sum G`$, by the rough count of JR §2. Its decisions, including both positive parts, are fixed-rank product comparisons at fixed $`\eta`$; every active m has a divisor of exponent in $`[.5-a/2,.5]`$. Also its largest prime is $`\le N/D`$: a nonzero U term requires one below $`N/B`$ and a nonzero C term provides a divisor between D and B.

On the right write $`n=sQe,\ P^-Q>N^a`$, keeping $`\mu(Q)`$ and $`Q\le X`$. First discard on true rows all common primes with N on either endpoint and square repetitions on the rough right endpoint. They cost $`o_\eta(H)`$ including all label multiplicity: at most $`O(N\ell/w)`$ such rows occur before the $`N^{o(1)}`$ divisor weights. In the enlarged count keep $`(sQ,N)=1`$ and impose $`P^-e>N^a`$ by sieving out primes up to $`N^a`$ except those dividing $`sN`$. An omitted prime dividing s can occur in e only at a square on n; an omitted prime dividing N on n also occurs on the genuine left row and therefore exceeds w. These exceptions have the same negligible bound **before** expansion of the sieve. Thus the upper and lower comparisons are both legitimate.

Use the two groups of LP §2 with the following parameters and split the sign of $`\mu(Q)`$ before applying them. For primes through $`N^{a^2}`$ take logarithmic dyadic groups from that endpoint with even orders
$`2\lfloor a/(500a^2)\rfloor+2i`$.
For those in $`(N^{a^2},N^a]`$ take logarithmic dyadic groups from $`N^a`$ intersected with this interval, and use orders $`2\lfloor .01/(500a)\rfloor+2i`$. The upper products and one-extra-order lower correction of LP give squarefree auxiliary factors

~~~math
       c_0\le N^{.008a+6a^2}\le N^{a/4},\qquad
       c_1\le N^{.00008+6a}\le N^{.01}
~~~
respectively. All prime classes are assigned to just one group. The progression for m is $`N\bmod qr`$ with

~~~math
                       q=Q c_0,\qquad r=s c_1.                      \tag{5}
~~~
The primes of $`sN`$ are not sieved, so $`q,r`$ are coprime and $`r`$ is squarefree w-rough, $`r\le N^{.02}`$. Also $`q\le T N^{a/4}\le N^{.5-3a/4}`$. The case $`r=1`$ is allowed separately below.

Here are details of the large-modulus assertion needed in (5). For $`q<N^{.45}`$, $`qr\le N^{.47}`$ and ordinary convolution BV from TC §3 suffices; it likewise applies if $`r=1`$ and $`q\le N^{.5-3a/4}`$. For the other pairs apply LP §1 with the exponents in its **dispersion and true-column proof only**: substitute $`\tau=a,\ \delta'=a/2`$ for the two margins in LP (3). The power claim there uses only those displayed inequalities, not the later LP choice of $`\sigma_*`$ or of sieving parameters. More explicitly the first convolution factor $`X_{\rm seq}`$ of G is selected at $`\log_N X_{\rm seq}\in[.5-a/2-o(1),.5+o(1)]`$, $`q`$ has dyadic length at most $`N^{.5-3a/4+o(1)}`$, and the length of r is at most $`N^{.02+o(1)}`$. The common-prime estimate LP (5) thus gains $`N^{o(1)}(N^{-a/4}+1/w)`$. On the coprime terms the three inequalities of Maynard III Lemma 13.1 used there follow from $`Q_{\rm seq}<X_{\rm seq}`$, $`Q_{\rm seq}X_{\rm seq}\le N^{1-3a/4+o(1)}`$ and $`Q_{\rm seq}^{7/2}R_{\rm seq}^{6}\le N^{1.87+o(1)}`$; one can take $`\varepsilon=a/200`$. Here $`Q_{\rm seq},R_{\rm seq}`$ denote the q,r dyadic lengths. The prime-box and ordinary BV proof of LP §1.3 applies without change to G: the extra comparisons are only those just listed, and the same largest-prime and true-gap bounds hold. This gives arbitrary log saving in the discrepancy, with the actual principal density $`\sum_{(m,qr)=1}G(m)/\varphi(qr)`$.

Given q,r, Q is the part of q above $`N^a`$. The factors s and $`c_1`$ need **not** be uniquely determined by r; however there are at most $`\tau_2(r)\le 2^{1/\eta}`$ choices. The outer factor $`\tau_2(s)`$ is also bounded at fixed $`\eta`$. The ordinary BV case with a prescribed product modulus has only $`O_\eta(1)`$ choices of r for the same reason: each r is composed entirely of primes $`>w`$. The bracket coefficients cost $`O(1+l)`$. These fixed-$`\eta`$ bounds affect only discrepancy errors tending to zero with N, not the relative main error. All estimates are uniform in the chosen cutoffs and signs. The principal restriction $`(m,qr)=1`$ can be removed at $`o_\eta(H)`$ summed cost since the actual m is w-rough, exactly as in LP §2.

The model rates on the sieving primes are $`1/(p-1)`$, with bounded sums and survival bounded below per group; two is omitted as $`2\mid N`$. The **factorial** version of the grouped estimate in DS §2 yields total relative error $`O(\exp(-c L\log L))`$ for an absolute $`c>0`$, since both starting orders are $`\gg L`$. For fixed s,Q the survival times the principal density factor is

~~~math
  \frac1{\varphi(sQ)}
     \prod_{\substack{p\le N^a\\p\nmid sN}}(1-1/(p-1))
       =\frac{\mathfrak S(N)V_0(N^a)}{sQ}\big(1+O(\ell/w)\big).
~~~
All omitted primes of s exceed w, and the factor from the singular series above $`N^a`$ is $`1+O(\ell/w)`$. The restriction $`(sQ,N)=1`$ in the model can be removed at $`o_\eta(1)`$ normalized cost by summing tails over the primes $`>w`$ dividing N. The total possible absolute model cost after normalization is polynomial in $`1/\eta`$, since

~~~math
 \ell V_0(N^a)\ll 1/a,\quad
 \sum_s\tau_2(s)/s\le\prod_{N^\beta< p\le N^a}(1+2/p)\ll (a/\beta)^2,
 \qquad\sum_{Q\le T,\ P^-Q>N^a}1/Q\ll1/a.
~~~
In particular there is no exponential-in-rank factor attached to the relative sieve errors. After summing those errors and the progression discrepancies the remaining contribution to (3) on $`s\le N^{\xi_0}`$ is bounded in normalized magnitude by

~~~math
 2 b_G\,\ell V_0(N^a)\sum_{s\le N^{\xi_0}}\frac{\tau_2(s)}s
        \sup_{N^{.28}\le X\le T}
              \left|\sum_{Q\le X,\ P^-Q>N^a}\frac{\mu(Q)}Q\right|.
~~~
By the uniform fixed-parameter Dickman limit LP (9) (with .28 as the positive lower endpoint instead of .45), the limsup of the inner supremum is at most $`1/\lfloor.28 L\rfloor!`$; alternatively use TC (5) with arbitrary fixed K. This proves the required superpower estimate on these s. Choosing maximizing cutoffs per s is valid since each range has only finitely many distinct sums at fixed N.

## 4. The entire large-profile tail on the true reflection

We record the two rough-pair bounds used here in some detail. First

~~~math
 \limsup_N \frac1H
  \sum_{\substack{m+n=N,\ m,n\in J\\P^-(mn)>w}}
   \mu^2(m)\mu^2(n)\tau_2(m)^2\tau_2(n)^2\ll\eta^{-8}.               \tag{6}
~~~
This is the proof of UG §2 with a fixed weight $`4^{\omega}`$ on each side. Remove true common prime divisors with N first, at $`o_\eta(H)`$ cost. In each squarefree integer take its longest initial product of increasing primes at most $`N^{.1}`$ (the **product** is at most this threshold), denoting the two products by b and c. Each has a next prime; put their exponents in $`(1/(i+1),1/i]`$ and $`(1/(j+1),1/j]`$, respectively. Then $`b>N^{.1-1/i},\ P^+b\le N^{1/i}`$, and similarly for c. The unrecorded weights cost at most $`4^{i+j+2}`$. For fixed coprime b,c prime to N, count the two congruences $`b\mid m,\ c\mid n`$ by the joint upper sieve of DS §2 on the remaining factors, through $`N^{10^{-9}/(i+1)}`$ and $`N^{10^{-9}/(j+1)}`$ respectively. Omit primes of bc at cost $`1+O(\ell/w)`$ in the density; take the union of the forbidden residues, coalescing at primes of N. Group from the larger cutoff with parameter $`10^{-9}`$ and level $`N^{10^{-5}}`$, giving a bounded relative upper factor by the summed factorial group errors. The modeled count is $`O(H(i+1)(j+1)/(bc))`$ by Mertens. The total integer rounding error is negligible even trivially, since there are at most $`N^{.2}`$ pairs b,c and $`N^{10^{-5}+o(1)}`$ auxiliary modulus assignments, and all rank weights are bounded at fixed $`\eta`$.

For the b sum insert $`1\le e^{-.1K i+K}b^{Ki/\ell}`$, taking a fixed K so large that $`4e^{-.1K}<1/2`$. The harmonic Euler product is

~~~math
         \prod_{w<p\le N^{1/i}}(1+4p^{Ki/\ell}/p)\ll_K\eta^{-4}.
~~~
Indeed the change in its logarithm produced by the tilt is $`O_K(1)`$ by the prime logarithm sum. The same proof holds for c, and the remaining two geometric series with factors $`i+1,j+1`$ converge. This proves (6) with a constant independent of small $`\eta`$.

Second, on a row with $`s_a(n)>N^{\xi_0}`$, some squarefree $`v\mid n`$ made of primes in $`(w,N^a]`$ satisfies $`N^{\xi_0/2}<v\le N^{\xi_0}`$ by greedy multiplication, since $`a<\xi_0/2`$ eventually. For each v count $`n=ve,\ m=N-ve`$ with $`e,m`$ w-rough. The same grouped upper sieve through w gives $`O(H/(\eta^2 v))`$ and rounding $`O(N^{.1+o(1)})`$ per v. The rounding is negligible since $`v\le N^{\xi_0}`$. For any fixed $`K_1>0`$ the reciprocal v-mass is

~~~math
 \ll e^{-K_1\xi_0/(2a)}
        \prod_{w<p\le N^a}(1+p^{K_1/(a\ell)}/p)
       \ll_{K_1} \eta^{-1}e^{-K_1\xi_0/(2a)} .
~~~
Here again the change in the log Euler product is $`O_{K_1}(1)`$. Thus the normalized count of such rough pairs has limsup
$`O_{K_1}(\eta^{-3}e^{-K_1\xi_0/(2a)})`$. Cauchy against (6) makes the normalized $`\tau_2(m)\tau_2(n)`$-weighted cost at most

~~~math
        O_{K_1}\big(\eta^{-11/2}e^{-K_1\xi_0/(4a)}\big)
~~~
in limsup. This is superpower-small because $`1/a=L`$ and $`K_1`$ can be any fixed constant. It controls the entire tail of (3) as well as the tail of (1), before any use of signed cancellation. Equations (3) and (4) now prove (1), and the unchanged actual TC product gives (2).

The same proof allows an arbitrary bounded multiplier depending on s only, and even individual choices of the cutoff in (3). It does not allow an arbitrary test of the leftover primes above $`N^a`$, nor a sign chosen separately at every actual reflected row. In particular the deletion does not preserve the positive part of the removed signed product.

