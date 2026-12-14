# A strictly positive signed net on a full family of reflected rows

We use the labels of PL = [A fixed positive lower bound for the actual left correction against reflected primes](prime-left-correction-template.md). In this note membership of a left integer **does not test its reflection**. We include every right-hand sign on that family. The first proof is directly for the original signed product, before a left correction. Its transfer to the corrected comparison counts the same net once, **not** as a second bonus in addition to PL.

## 1. One-sided family and the two products

Retain $`N,\ell,l,J,B,w,D,\eta,\delta,H,\mathfrak S(N),M_w,V_w,P,S_B,U,H_0`$ from PL §1 and $`T=10^{20},\ \zeta=10^{-9},\ \xi=10^{-5},\ \sigma=T\delta<\zeta,\ Z=N^\sigma`$ from PL §2. Use the .098 version of RC §4 (the fixed rough critical-strip comparison) and LC (*A nonnegative left arm and the exact sign of its calibration*). Thus $`\theta=\eta^{.9}`$ or $`\eta^{.99}`$, the first bin is $`[0,\theta]`$, and the subsequent disjoint bins through .098 have width at most $`\theta`$. Define

~~~math
 \gamma(n)=\tfrac12-\max_{d\mid n,\,d\le\sqrt N}\log_N d.
~~~
For $`\gamma(n)\in I_j`$, $`C(m;n)=C_j(m)`$ retains the signed terms of $`C_\infty(m)`$ whose divisor d has **no** subdivisor with exponent in $`[a_j,.099]`$, $`a_j=\sup I_j+10\theta`$. For $`\gamma(n)>.098`$ use the full column. Write

~~~math
 \begin{split}
 \mathcal J_U(m,n)&=U(m)U(n)-C(m;n)U(n)-C(n;m)U(m),\\
 R_*(m;n)&=U(m)-C(m;n),\qquad
 Y_L(m;n)=R_*(m;n)+H_0(m).
 \end{split}
~~~
Here $`R_*`$ is the R of LC, not the four-prime product R below. First fix sufficiently small $`\eta`$, then take $`N\to\infty`$ through even targets; any subsequent small-parameter limit is $`\eta\downarrow0`$.

Let $`\mathcal G`$ consist of all m in $`[N/4,N/2)`$ of the form $`h f`$ with the PL §2 prime labels, $`P^-f>Z,\ \mu^2(m)=1`$, and **no** extra crossing PL (3). This omits the last, prime-reflection restriction of PL (2). Explicitly

~~~math
 \begin{gathered}
 h=R p s_1 s_2 t,\quad R=q_1 q_2 q_3 q_4,\quad
 \frac{\log_N(p,s_1,s_2,t)}{\delta}\in(4,5,6,9)+(-.01,.01]^4,\\
 \log_N q_2\in(.029,.031],\quad
 \log_N q_3\in(.074,.076],\quad
 \log_N q_4\in(.001,.002],\qquad
 11.49<\log_N(B/R)/\delta\le11.51 .
 \end{gathered}
~~~
The vector logarithm is coordinatewise. There must be no $`1<x<R,\ x\mid R,\ y\mid p s_1 s_2 t,\ u\mid f`$ such that $`B/p<xyu\le B`$. All these predicates depend on m and the fixed target scales only. Write $`G=1_{\mathcal G}`$. For $`m\in\mathcal G`$, $`n=N-m`$ always lies in $`(N/2,3N/4]`$.

Our first assertion, with the left integer listed first, is

~~~math
 \boxed{\displaystyle
 \liminf_{2\mid N\to\infty}\frac1H
  \sum_{m\in\mathcal G}\mathcal J_U(m,N-m)
 =
 \liminf_{2\mid N\to\infty}\frac1H
  \sum_{m\in\mathcal G}R_*(m;n)R_*(n;m)
 >2\cdot10^{-36}.}                                                   \tag{1}
~~~
The two sums agree term by term. Thus the ordered reflection sum restricted to pairs with **either** integer in this family counts exactly twice this net: the two halves are disjoint and the kernels symmetric. Section 5 gives the matching corrected comparison and unordered-deletion statement. Nothing here bounds the complementary signed rows.

## 2. Exact signs for all right integers

The PL §2 complete divisor table and uniqueness proof use no assumption on the reflection. In particular each good m has one label,

~~~math
 M_w(m)=V_w(m)=U(m)=0,\qquad H_0(m)=1,\qquad
 \{d\mid m:D<d\le B\}=\{d_*\},\quad d_*=Rs_1s_2,\quad\mu(d_*)=1 .
~~~
Indeed the four critical terms with the least prime p removed are $`Rt,Rs_1s_2,fs_1s_2,ft`$, with signs $`-1,+1,\mu(f),-\mu(f)`$; the narrow strip includes only the second term even after allowing p. Thus $`C(m;n)\in\{0,1\}`$, with the following implications for our fixed bins:

~~~math
 \gamma(n)\le.073\ \Longrightarrow\ C(m;n)=0,\qquad
 \gamma(n)\ge.080\ \Longrightarrow\ C(m;n)=1.                        \tag{2}
~~~
For the first, $`a_j\le.073+11\theta<.074`$, so the divisor $`q_3`$ hits the slot. For the second, if the bin is finite then $`a_j\ge.080`$; no subdivisor of $`d_*`$ with exponent at most .099 has exponent as large as .079. In fact $`q_1>N^{.390}`$, $`q_2q_3>N^{.103}`$, and the largest possible exponent below the cap is at most $`.076+.002+11.02\delta`$. On the far bin there is no exclusion. If $`C(m;n)\ne0`$, (2) implies n has no divisor in $`(D,B]`$ since $`\delta+A l/\ell<.073`$, hence $`C(n;m)=0`$. It follows for every reflected n that

~~~math
 R_*(m;n)R_*(n;m)=\mathcal J_U(m,n)=-C(m;n)V_w(n).                   \tag{3}
~~~

Suppose $`\gamma(n)>.073`$ and $`V_w(n)\ne0`$. Then n is squarefree and w-rough of rank at least three: primes and the two-large-prime semiprimes were subtracted, a semiprime with one prime at most B gives zero, and $`n>B^2`$. Let r be its least prime. Pairing by r gives some $`d\mid n/r`$ with $`B/r<d\le B`$. Both d and $`n/(rd)`$ are $`\le N/B`$ and their maximum is at least $`\sqrt{n/r}`$. If that maximum is above $`\sqrt N`$, its complement in n lies in $`[B/2,\sqrt N]`$, contradicting the gap for large N. Otherwise $`\gamma(n)\le\frac12\log_N r+O(1/\ell)`$, so $`r>N^{.145}`$. The rank is at most six. No divisor lies in $`(B,n/B)`$, since the smaller complementary divisor then lies in $`(B,\sqrt N]`$. For even rank the two half sums of $`\mu`$ agree, and each vanishes. Only ranks three and five remain.

* At rank three, any factor larger than B has its complement at most B. The sum over divisors then runs exactly over the divisors of that complement and vanishes. Otherwise all factors are at most B and all pairs exceed B, so $`V_w(n)=-2`$.
* At rank five, every pair has exponent at most $`1-3\cdot.145=.565`$. If it exceeds .5 the complementary triple has exponent at least .435 and at most .5, which contradicts the gap. Each pair therefore has exponent at most .427. All pairs are at most B and all triples exceed B, so $`V_w(n)=1-5+10=6`$. Writing individual exponents as $`t_i`$, summing the four pair inequalities incident to i gives $`3t_i+\log_N n\le4\cdot.427`$, whence $`t_i<.237`$ eventually.

Let $`G_3,G_5`$ indicate squarefree integers in $`(N/2,3N/4]`$ with respectively three prime factors of exponent in $`(.150,.420]`$, or five of exponent in $`(.145,.237]`$. For $`G_3=1`$ all pairs have exponent at least $`.580-o(1)`$, whence $`\gamma\ge.080`$ and $`V_w=-2`$. The $`G_5`$ box may include superfluous rows, which only weakens the next inequality. By (2)–(3) on **every** m in the family,

~~~math
               \mathcal J_U(m,n)\ \ge\ 2G_3(n)-6G_5(n).             \tag{4}
~~~
In particular the transition zone in (2) is covered without a sign hypothesis.

## 3. True fixed-rank boxes at the required moduli

For $`i=3,5`$ let

~~~math
 M_i=\frac1{i!}
 \int_{\substack{\sum_{j=1}^i t_j=1\\ t_j\ {\rm in\ the\ }G_i\ {\rm box}}}
             \frac{dt_1\cdots dt_{i-1}}{t_1\cdots t_i}.
~~~
The last variable is $`1-\sum_{j<i}t_j`$; there is no surface-measure factor. We have

~~~math
 \sum_n G_i(n)=\frac{N}{4\ell}(M_i+o(1)),\quad
       M_3\ge .1521,\qquad M_5<.0094.                               \tag{5}
~~~
For the count fix the first $`i-1`$ primes and apply PNT to the remaining interval, with relative endpoints $`1/2,3/4`$ times N over their product. Away from its two limiting exponent walls this gives the density $`N/(4\ell t_i)`$ divided by that product. Reciprocal PNT gives the other factors; the boundary layers vanish by first using fixed arbitrarily thin neighborhoods of those walls, with the same reciprocal upper bound and all $`t_j`$ bounded away from zero. Repetitions cost $`O(N^{1-.145})`$ rows up to fixed multiplicity, and the distinct ordered lists have multiplicity $`i!`$. For the first lower bound put $`x_j=.420-t_j`$; nonnegative x with sum .260 give the whole simplex, since $`t_j\ge .160`$ there. Its two-coordinate volume is $`.260^2/2`$, and $`1/\prod t_j\ge27`$ by AM–GM. For the upper bound enlarge the projection to a four-dimensional box; $`.092^4/(120\cdot.145^5)<.0094`$.

We use JR = the reflected fixed-rank progression estimate for the joint rough comparison, §3.2 (7), its fixed-rank argument with the tests $`G_i`$. Specifically for one represented factorization per modulus $`v=v_1v_2v_3,\ (v,N)=1,\ B<v\le N^{.50002}`$, with

~~~math
 .009\le x=\log_N v_2\le.046,\qquad
 .1015-x\le y=\log_N v_3\le.0994-.61x ,
~~~
the needed estimate, for each fixed A' of arbitrary size, is

~~~math
  \sum_v\left|
  \sum_{n\equiv N\bmod v}G_i(n)
  -\frac1{\varphi(v)}\sum_{(n,v)=1}G_i(n)
         \right|\ll_{A'}N\ell^{-A'}.                               \tag{6}
~~~
There is no assertion that arbitrary two-variable masks satisfy (6). Here the proof of JR (7) applies verbatim with these simplifications. Use three or five ordered distinct prime slots, each of size between $`N^{.145}`$ and $`N^{.420}`$, with a product restricted to $`(N/2,3N/4]`$, and divide by the permutation count if using all orders. In place of the JR hard sign and rank predicates there are just power and product inequalities. The mirror integer $`N-n`$ always has size at least $`N/4`$; the error charge $`\tau_2(N-n)+O(\ell)`$ works unchanged, also on boundary boxes since their enlargement stays inside $`[.4N,.8N]`$. Spurious prime powers after the von Mangoldt replacement cost $`O(N^{1-.145/2}\ell)`$ rows before fixed divisor moments. The five-step Heath–Brown expansion at $`N^{.101}`$ suffices since $`(N^{.101})^5>N^{.420}`$. The smoothing, Siegel–Walfisz and exponent checks in JR §3.2 for [Maynard III, Propositions 5.2–5.4](https://arxiv.org/pdf/2006.08250#page=9) are unchanged: a subproduct of exponent in $`[.4,.6]`$ supplies the two groups of 5.2 or 5.3; otherwise there are three smooth free slots larger than the .2 power with remainder exponent below .1 for 5.4. At each stage the first residue is the reduction of N independently of the remaining modulus factor. The JR upper rank and slot sizes more than cover these boxes; in particular (6) is not a prime theorem applied to a composite column.

## 4. Counting all signs before and after removing extra crossings

Let $`\mathcal N_i`$ count the labels of §1 with $`G_i(N-m)=1`$ before excluding extra crossings. Set $`\Sigma=\sum_h1/h`$ over the PL labels without f conditions. We record slightly sharper elementary constants already in the proof of PL §3:

~~~math
 \liminf_N\Sigma/\delta>6\cdot10^{-15},\qquad
 \limsup_N\Sigma\ll\delta .
~~~
Indeed its reciprocal-prime lower bound, with each log replaced by $`(x-y)/x`$ for $`\log(x/y)`$, is

~~~math
 \frac{.02}{.397}\frac{.002}{.031}\frac{.002}{.076}\frac12
          \prod_{a\in\{4,5,6,9\}}\frac{.02}{a+.01}
       >6.28\cdot10^{-15}.
~~~
Also the grouped upper and lower model values of PL §3 are within the factors 1.02 and .98 of the full product. The sum of the relative group errors there is below .01, so the upper ratio is at most $`e^{.01}`$ and the lower at least $`1-.01e^{.01}`$.

We now show

~~~math
 \liminf_N\frac{\sigma\mathcal N_3}{H\Sigma}
          \ge .98\, e^{-\gamma_E}M_3/2,\qquad
 \limsup_N\frac{\sigma\mathcal N_5}{H\Sigma}
          \le 1.02\,e^{-\gamma_E}M_5/2 .                           \tag{7}
~~~
Unlike the PL prime reflection a composite n can have a common prime with m. On either box such a prime divides N and exceeds $`N^{.145}`$. There are at most $`O(N^{1-.145}\ell)`$ affected integers before label multiplicity $`\le\tau_2(m)=N^{o(1)}`$. Thus we may discard $`(h,N)>1`$ in the real count at negligible cost. For $`(h,N)=1`$ sieve f at primes $`r\le Z,\ r\nmid hN`$. Primes below that cutoff dividing N cannot divide f, as they would divide n. Repetitions with h and the temporary relaxation of squarefreeness cost $`o_\eta(H)`$ on the real rows just as in PL §4: every prime factor exceeds $`N^{3.99\delta}`$ apart from a possible endpoint, and we have a reciprocal-square tail with the same divisor multiplicity.

For each grouped sieve term the actual modulus is $`v=hc`$ with $`c\le N^\xi,\ (c,hN)=1,\ P^+c\le Z`$; the congruence on n is $`n\equiv N\bmod v`$. We have $`B<v\le BN^{12.55\delta+\xi}<N^{.50002}`$. In (6) use $`v_2=q_2,\ v_3=q_3`$. Indeed $`x+y>.103`$, $`y+.61x\le.09491`$, and the range for x is inside the required interval. The four factors above Z in v are exactly the four distinct $`q_j`$, uniquely placed by their exponent ranges; one chooses four further primes from the small factors in $`O(\ell^4)`$ ways and c is fixed. The grouped coefficients are $`O(1+l)`$. Thus (6) gives total error $`o_\eta(H)`$.

In the principal term $`(n,c)=1`$ is automatic, and $`(n,h)>1`$ removes at most $`O(N^{1-.145})`$ integers per h. Restoring this last restriction to the full mass in (5) costs $`o_\eta(H)`$, since the total reciprocal totient sum, including multiplicities and coefficients, is polylogarithmic. The exclusion rates are then $`1/(r-1)`$, exactly as in PL §4, with survival product

~~~math
 (1+o_\eta(1))\,\mathfrak S(N)\,e^{-\gamma_E}/(\sigma\ell).
~~~
Restoring bad h in the model only, and replacing $`\varphi(h)`$ by h there, have the same vanishing relative costs as in PL. Together with the factors .98 and 1.02, the interval length $`N/4`$ in (5) and $`H=\mathfrak S(N)N/(2\ell^2)`$, this proves (7).

Only the favorable box needs subtraction for the extra crossings. Let $`\mathcal E_3`$ count the bad labels in $`\mathcal N_3`$. Then

~~~math
 \limsup_N\frac{\sigma\mathcal E_3}{H\Sigma}
         \le \frac{2\cdot224\cdot300\cdot100}{\zeta T}
         =.0001344<.001 .                                           \tag{8}
~~~
For clarity, first discard the actual rows sharing a prime dividing N as above. For each of the 224 choices of proper nonempty x and arbitrary y in the sense $`y\mid p s_1s_2t`$ (including both extreme y), write $`f=uv'`$ as in PL §5. We can now require $`(hu,N)=1`$. The two variables have the very same lower power bounds there and the reciprocal sum of the eligible squarefree u is at most $`300/T`$. The upper sieve on $`v'`$ only requires $`P^-v'>Z`$ and $`P^-(N-huv')>N^\zeta`$, both necessary here. The roots at the small primes, coalescences at primes of N, omissions at primes of hu and the length of the interval do not depend on primality of the reflection. Thus the PL bound $`100\mathfrak S(N)N/(hu\sigma\zeta\ell^2)`$ for the number of $`v'`$ applies unchanged. This proves (8) on genuine reflected labels.

Good labels are unique. Equations (4), (7) and (8) give

~~~math
 \begin{split}
 \liminf_N\frac{\sigma}{H\Sigma}
       \sum_{m\in\mathcal G}\mathcal J_U(m,N-m)
 &\ge \liminf_N\frac{\sigma}{H\Sigma}
          (2\mathcal N_3-2\mathcal E_3-6\mathcal N_5)\\
 &\ge e^{-\gamma_E}(.98\cdot.1521-3\cdot1.02\cdot.0094)-.002
       > .05 .
 \end{split}                                                        \tag{9}
~~~
Here $`e^{-\gamma_E}>1/2`$, for instance by $`\gamma_E\le137/60-\log 5<\log 2`$. Since $`\sigma=T\delta`$, (9) proves (1) with slack.

## 5. Exact reconciliation with the corrected product

Write $`b_G=\ell\sum G/N`$, $`V_0(w)=\prod_{r\le w}(1-1/r)`$, and use the LC scalar $`\chi`$ for which $`\ell V_0(w)\chi=O_{\rm ls}(\delta)`$. For these rows $`H_0(m)=1,\ H_0(n)=0`$. Since the true strip divisor $`d_*`$ forces $`\gamma(m)\le\delta+A l/\ell<\theta`$, the opposite column is exactly $`C(n;m)=C_0(n)`$, whether or not the term in (3) vanishes. Therefore, on the full family,

~~~math
 \begin{split}
 Y_L(m;n)Y_L(n;m)+(P+S_B)(n)
   &=R_*(m;n)R_*(n;m)+(V_w-C_0)(n)+(P+S_B)(n)\\
   &=\mathcal J_U(m,n)+(M_w-C_0)(n).                               \tag{10}
 \end{split}
~~~
The term $`P+S_B`$ is precisely the unit of correction on each such left row in the one-orientation count.

The same proof as LC (6) gives

~~~math
       \langle G,M_w-C_0\rangle/H
                  \simeq -2\ell V_0(w)\chi\, b_G.                  \tag{11}
~~~
Here $`\simeq`$ means that the absolute normalized limsup error is $`O_j(\eta^j)`$ for every fixed j. We detail why the test is admissible. The ordinary rough count of f (PL §5, or the grouped sieve of PL §3 on one root) gives $`b_G\ll_{\rm ls}\Sigma/\sigma\ll1/T`$, since $`N/h>N^{.49}`$. The label and no-extra-crossing predicates at fixed $`\eta`$ are finite comparisons of subset products of the squarefree prime list of m, with no reference to $`N-m`$ whatsoever. In particular $`B/p<xyu`$ can also be written $`B<pxyu`$; if p divides y the exponent of that coordinate is two, still giving a monotone predicate in a single positive coordinate and the same bounded relative variation under mesh perturbation. Existence of a qualifying label adds only finitely many Boolean operations. The rank is at most $`1/\eta`$. The ordinary BV argument of LC §3 applies since the true $`d_*\in(D,B]`$ ensures the largest prime is at most $`N/D`$ and at least w, and its cofactor has fixed power size. For the selected-strip extension the same $`d_*`$ is a subset product in $`[N^{.5-\theta},\sqrt N]`$; the fixed-predicate cell argument and the three single-slot margins of LC §3 apply without change. The nonreduced common factors above w, squareful rows and model coprimality have the same costs there. The grouped error $`O(b_G\eta^{-2}e^{-c\delta/\eta})`$ is superpolynomially small in $`\eta`$. This proves (11) on G, **never** on a subset cut by the opposite integer, or on $`G(m)C(m;n)`$.

Consequently the portion of the LC comparison assigned to either orientation of this pair family is

~~~math
 \begin{split}
 &2\sum_{m\in\mathcal G}Y_L(m;n)Y_L(n;m)
        +2\langle G,P+S_B\rangle+4H\ell V_0(w)\chi\, b_G\\
 &\hspace{30pt} =2\sum_{m\in\mathcal G}\mathcal J_U(m,n)
                                      +O_{{\rm ls},j}(\eta^j H)      \tag{12}
 \end{split}
~~~
for each fixed j, where $`n=N-m`$. All complementary LC terms stay unchanged: use $`H_0-G`$ for the remaining correction and its scalar mass. The negative-part gain involving $`T_\eta`$ is untouched, since $`V_w=0`$ on this family. By (1), the liminf in (12) divided by H is greater than $`10^{-36}`$ for every sufficiently small fixed $`\eta`$. Dropping just the assigned scalar in (12) still permits that bound after making $`\eta`$ sufficiently small, as its normalized size is $`O_{\rm ls}(\delta/T)`$.

The same conservative $`10^{-36}`$ bound holds if the product in (12) is limited to the retained unordered pairs of UG (*Unordered strip gate*), with its correction gains left intact. Indeed the absolute loss on any subset for the corrected product is $`O_{\rm ls}(\eta^{.0006}H)`$ by the maximal-window gate, and the original product has loss $`O_{\rm ls}(\eta^{.0015}H)`$ by the double-strip completion. Both vanish after $`N\to\infty`$ and then $`\eta\downarrow0`$. There is no midpoint in the family.

This is a signed **net** on all right partners of a fixed left family, not an extra lower bound for the corrected product in isolation. For example when n is prime, both products are zero and the correction on that pair is +1, precisely the value of $`(M_w-C_0)(n)`$. The cancellation of this difference in (11)–(12) occurs only in aggregate, not on individual prime rows. The direct positive net in (9) comes instead from the surviving negative three-prime weight on the right, with the entire possible five-prime loss charged. A lower bound on the remaining ordered sum is still missing.
