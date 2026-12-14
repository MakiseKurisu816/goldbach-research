# The terminal overshoot: three possible shapes and a complete elimination of one

We use [AA, the adaptive angular cutoff](adaptive-angular-cutoff.md) on the actual terminal right three-prime test in WP (3). Throughout this note a shape, a sign, or a deletion is about a **strip-divisor occurrence** $`d\mid n`$, not the complete factorization or sign of n. All estimates are for the given even N with AA's order of limits. The assertions in §5 concern the three shapes **before** the additional signed deletion in §3.

## 1. The test

Write $`\nu=\log_N`$, $`\ell=\log N`$, $`B=\sqrt N/\ell^A`$, $`D=B/N^\delta`$, $`\delta=\eta^{.999}`$, $`\sigma=\eta^{.9995}`$, $`Y=N^\sigma`$, $`\theta=\eta^{.9}`$ or $`\eta^{.99}`$, and $`H=\mathfrak S(N)N/(2\ell^2)`$. We use the original window $`J=[N/\ell^8,N-N/\ell^8]`$ on integers. Here $`m>N/2>n`$, $`m+n=N`$, $`m,n\in J`$, with m a product of three distinct primes, $`U(m)=-2`$, and

~~~math
  \gamma=\tfrac12-\max_{q\mid m,\ q\le\sqrt N}\nu(q)>\Gamma=25/224 .
~~~
Write $`p_1<p_2<p_3`$ for the primes of m. Then $`\nu p_3=.5-\gamma`$ and

~~~math
   \nu p_1\ge 2\gamma-O(1/\ell),\qquad
   \nu p_1\le1/3,\qquad \gamma\le1/6+O(1/\ell).
~~~
Indeed no prime exceeds $`\sqrt N`$ on this triple test and the product of any two exceeds $`\sqrt N`$, since the other prime has exponent at most $`.5-\Gamma`$. Take the AA bins $`I_i`$ through $`.168`$ of width at most $`\theta`$, with

~~~math
   a=\sup I_i+10\theta,\qquad b=(25/32+\inf I_i)/4-10\theta,\qquad h=b-a.
~~~
Thus $`b>.223,\ h>.069,\ 5b-4a>.51`$ for sufficiently small parameters. Keep **all** AA conditions on these pairs: n is squarefree and $`Y`$-rough, $`D<d\le B`$, $`d\mid n`$, no divisor of d has exponent in $`[a,b]`$, and $`\neg\Xi(d)`$ with AA's unaltered two-slot removal.

Write $`S=\nu d`$, $`d=fR`$ with f the full part through $`N^h`$, $`z=\nu f`$, $`\alpha=a-z`$. The exact test AA (7) says $`z<a`$ and every nonempty subset of the prime exponents of R has sum either $`<\alpha`$ or $`>b`$. Let M be the exponents in $`(h,\alpha)`$, and L the exponents above b. The **regular** case is $`\sum M<\alpha`$, equivalently the full part through $`N^b`$ has exponent $`<a`$. The **overshoot** case is $`\sum M>b`$. These cases partition all allowed occurrences; we say nothing new about the sign of the regular case.

## 2. A thin endpoint and the full finite classification

Discard first the actual occurrences with

~~~math
                          S-z\le3\alpha+100\theta.                    \tag{1}
~~~
Their normalized absolute weight is $`O_{\rm ls}(\eta^{.8})`$. Indeed $`S>.5-2\delta`$ eventually and $`a\le\gamma+11\theta`$, so (1) implies $`z=O(\theta)`$ and $`\gamma\ge1/6-O(\theta)`$. Fix $`q=p_3`$ with exponent in an interval of size $`O(\theta)`$ about $`1/3`$. Use the actual two-root sieve on $`m=qk,\ n=dv`$ of [AA §4](adaptive-angular-cutoff.md). Its normalized upper bound per $`(q,d)`$ is $`\ll1/(qd\sigma)`$ apart from summably negligible rounding and common-prime errors. The harmonic cost of q is $`O(\theta)`$. The cost of f through exponent $`O(\theta)`$ is $`O(\theta/\sigma)`$ including its unit atom, since $`\theta>\sigma`$ and the unsigned reciprocal density past the atom is at most $`1/\sigma`$. The remaining product R has all prime exponents above $`.069`$ and total in a translated strip of length $`\delta`$ away from zero, costing $`O(\delta)`$. For this upper bound one may count all these factorizations independently of the bin, as every actual occurrence has such a factorization. This gives $`O_{\rm ls}(\delta\theta^2/\sigma^2)=O_{\rm ls}(\eta^{.8})`$.

Off (1) we have $`S-z>3\alpha+100\theta`$, in particular $`\alpha<1/6-30\theta`$. The overshoot possibilities are **only** the following:

~~~math
 \begin{array}{c|c|l}
 |M|&|L|&\text{additional constraints}\\ \hline
 2&1&\text{the two sum to more than } b\\
 3&1&\text{all pairs sum to less than }\alpha,\ \sum M>b\\
 4&0&\text{all pairs sum to more than } b .
 \end{array}                                                       \tag{2}
~~~
Conversely, with the single-coordinate tests, f and the exterior conditions still imposed, these conditions suffice for the one-slot absence and overshoot. The pair exclusion $`\neg\Xi(d)`$ must still be checked.

To prove this, an overshoot requires at least two entries of M and at most one of L since $`3b>.5`$. If there is one L, four M entries are impossible by $`4h+b=5b-4a>.51`$. In the case of three M entries each pair is below $`.5-b-h<b`$ and hence below $`\alpha`$.

With no L write the ordered exponents of M as $`x_1<\cdots<x_k`$. We have $`k\ge4`$ off (1). Every triple exceeds $`3h>\alpha`$, thus exceeds b. For $`k\ge7`$ the average triple sum is at most $`3/14<b`$, impossible. For $`k=4`$ a pair below $`\alpha`$ leaves two entries each below $`\alpha`$, contradicting $`S-z>3\alpha`$. Consider $`k=5,6`$. If $`x_1+x_k<\alpha`$ then $`x_k<\alpha-h<.098`$, so all pairs are below b, hence below $`\alpha`$. Their mean forces the total below $`k\alpha/2\le3\alpha`$. Thus $`x_1+x_k>b`$. If $`x_1+x_{k-1}>b`$ too, two disjoint pairs exceed b and a further entry exceeds h, impossible since $`2b+h>.5`$. It follows that $`x_{k-1}<\alpha-h`$, so all pairs among the first $`k-1`$ are below $`\alpha`$. For five entries this gives total below $`2\alpha+\alpha`$. For six the first five have total less than $`.5-b+x_1\le.5-b+1/12`$, and the mean of their triples is less than $`3(.5-b+1/12)/5<b`$. This proves (2).

## 3. A further deletion, including all of the middle shape

Take a common grid starting at $`\Gamma`$ (both new gap coordinates exceed it). Subdivide each m cell further by $`\gamma_j'=.5-\nu p_j`$, $`j=1,2`$, into intervals of width at most $`\theta`$ with respective endpoints $`l_j,u_j`$. Denote the refined tests by $`G_i=-2`$ on their support and zero elsewhere, reusing i as a refined index; $`a,b`$ retain the **old** values. Define

~~~math
     k_j=u_j+10\theta,\qquad
     c_j=\min(2l_j,(25/32+l_j)/4)-10\theta .
~~~
An interval with $`c_j<k_j`$ is empty. On each of the three shapes in (2) take x the smallest M entry and y the second-smallest, **except** in the middle shape where y is the sum of the two remaining M entries. Delete the occurrence if for at least one $`j=1,2`$ any of the following hold:

~~~math
 \begin{array}{ll}
 (i)&x+y\in[k_j,c_j],\\
 (ii)&\text{L is nonempty and its entry belongs to }[k_j,c_j],\\
 (iii)&x+y\ge k_j,\qquad 2x+y\le2l_j-10\theta .
 \end{array}                                                       \tag{3}
~~~
Let $`E_i(n)`$ be the sum of $`\mu(d)`$ on the indicated deleted occurrences for bin i, **excluding (1)**. Then

~~~math
 \boxed{\displaystyle
        \sum_i\frac1H\left|\sum_{m+n=N}G_i(m)E_i(n)\right|
                          \ll_{\rm ls}\eta^{.599}.}                  \tag{4}
~~~
In particular the middle shape disappears entirely in this signed deletion. Indeed there $`3\alpha>2b`$ by its pair inequalities, so $`\gamma>.156`$ eventually by the definitions of a and b. Thus $`\gamma'_1\le.5-2\gamma+O(1/\ell)<.189`$, and $`x+y>b>k_1`$. Also $`2x+y`$ is the sum of two pair sums, below $`2\alpha<1/3-60\theta`$, whereas $`l_1\ge1/6-\theta`$. This verifies (iii).

Here is the true distribution step. Use the same positive-part brackets, ordered prime-slot meshes, and one chosen admissible assignment per box as in [AA §2](adaptive-angular-cutoff.md). The new short variable is the prime $`p_j`$ itself. On the strip side of (i) or (ii) take the indicated product as the second modulus variable and the auxiliary sieve c as the third; the inequalities of AA (6) apply verbatim with $`\gamma'_j`$ in place of $`\gamma`$. In (iii) write X and Z for the products of exponents x and y respectively. Use

~~~math
                 q_1=d/(XZ),\qquad q_2=Z,\qquad q_3=Xc .
~~~
This last coefficient separates since every prime in X exceeds Y and every prime of c is at most Y. In the notation of [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) write $`u=\nu p_j`$. Then, up to $`o_\eta(1)`$ in the exponents,

~~~math
 \nu(Q_1)\le.5-x-y\le u-10\theta,\qquad
 2u+y+2x+2\theta\le1-8\theta.
~~~
In all three shapes $`x\le y<\alpha<1/6`$ (the middle y is a low pair). Also $`u\le.5-\Gamma`$. Consequently

~~~math
  7/32+u+\nu(Q_1)+5y+2x+2\theta
    \le7/32+(.5-\Gamma)+.5+5/6+2\theta<1.95 ,
~~~
and the other spectral exponent $`2(7/32)(u+x+\theta-y)`$ is at most $`7/32`$. These are the remaining two required margins for a sufficiently small theorem parameter. The short prime has exponent above $`.22`$ and the stated support and Siegel–Walfisz requirements hold with arbitrary interval endpoints. The comparison (1) is linear on the ordered slots. All assignment and sign choices are made inside the same finite-mesh argument as AA, never as arbitrary weights depending jointly on the three moduli. Therefore we obtain (4) of AA here, with the actual $`b_{G_i}`$ times the signed reciprocal scalar for these d and superpower relative errors.

## 4. Controlling the signed scalar

We give the extra argument because an abrupt cutoff such as (1) should not be put into an assumed Lipschitz estimate. **Only in the scalar**, first drop the requirement of being off (1) from the three shapes and their rules (3). The additional mass is bounded absolutely as in §2: each relevant bin must have $`\gamma\ge1/6-O(\theta)`$, the d mass is $`O(\delta\theta/\sigma)`$, and the total $`b_{|G_i|}`$ in those bins is $`O(\theta)`$ by fixing $`p_3`$ and using the bounded prime reciprocal sums and Chebyshev on a remaining prime. This holds after refinement. Including the factor $`\ell V_0(Y)\ll1/\sigma`$ costs only $`O_{\rm ls}(\eta^{.8})`$.

As in AA §3, replace $`\Xi`$ by $`\mathcal P_s^{>g}`$ at superpower cost in this model, $`g=\eta^{.20},\ s=\eta^{.19}`$. Write $`f=f_0 e`$ where $`f_0`$ is the complete product through $`N^g`$. Use $`t=\nu f_0`$, so $`z=t+\nu e`$. For fixed t integrate the other prime slots by reciprocal PNT with signs, as in AA, denoting the resulting scalar by $`F(t)`$ for $`0\le t\le a`$. It satisfies

~~~math
            \|F\|_\infty+\operatorname{Lip}F\ll\delta/g.             \tag{5}
~~~
To see this, integrate S over the strip of width $`\delta`$ and solve for the largest exponent of R as the final variable, with Jacobian one. It is the L entry for the first two shapes, and $`x_4`$ for the third; in the latter shape $`2x_4>x_3+x_4>b`$. Thus in every shape the last variable is above $`.1`$, so it **cannot** occur in $`\mathcal P_s^{>g}`$. This test involves only e and the remaining M entries. It has no dependence on t. The total unsigned reciprocal integral for e is at most $`\exp(\int_g^h du/u)\ll1/g`$, including the atom. The number of other variables is absolutely bounded, with all M and L denominators uniformly bounded away from zero. The solved denominator is Lipschitz on its accepted range.

For each fixed S and e every moving boundary in the M and L tests, including those in (3), has a free M coordinate with nonzero coefficient. In detail, the individual upper bounds $`x_j<a-z`$ and low pair bounds $`x_j+x_k<a-z`$ on unsolved entries have that property directly. For an L entry, its size tests after substitution involve the sum of the free M entries. For $`x_4`$ in the last shape the upper test $`x_4<a-z`$ is independent of t after substitution, the lower and ordering tests involve the other entries, and each pair containing it involves the complementary pair. The x and y in (3) are unsolved. The condition $`z<a`$ is redundant since the first M entry must be positive and below $`a-z`$. The solved largest-coordinate bound above $`.1`$ can be repeated explicitly without affecting the domain. Thus a displacement r of t changes the comparisons only in finitely many slabs of total volume $`O(r)`$, with an absolute constant. This proves (5), including unions and all signed integrands. The statement uses the exact three shapes, not a replacement of the smaller primes of f by independent labels.

Finally uncap $`f_0`$ by the same reciprocal convolution as AA §3, now with cutoff g. The resulting function $`\Phi=F+\int_0^a R_g(v-\cdot)F(v)\,dv`$ satisfies $`\|\Phi\|_\infty+\operatorname{Lip}\Phi\ll\delta/g^2`$ by (5) and $`\|R_g\|_\infty+\operatorname{TV}R_g\ll1/g`$. Partial summation against the signed $`Y`$-rough cumulative $`\varrho(t/\sigma)`$ and multiplication by $`\ell V_0(Y)`$ therefore cost $`O(\delta/g^2)=O(\eta^{.599})`$. Summing the actual masses $`b_{|G_i|}`$ proves (4).

## 5. Real overshoots with both signs, before the extra deletion

The three shapes are not just formal exceptions to greedy multiplication. The table below gives actual divisor occurrences of **both signs on every sufficiently large even target** in each, after AA but before (3). Entries are prime exponents. Each indicated slot varies independently within $`10^{-5}`$ of its displayed center, subject to the original strip on d and $`N/2<m\le3N/4`$ on the right. All listed slots are distinct primes in their respective integer. The entire d consists of exactly the displayed primes, whereas $`n/d`$ is only subject to the original common conditions (no restriction of its sign). A dash means an empty product.

~~~math
\begin{array}{c|c|c|c|c|r}
 (|M|,|L|)& m & f & M & L &\mu(d)\\ \hline
 (2,1)&.310,.343,.347&-&.130,.132&.238&-1\\
 (2,1)&.310,.343,.347&.005&.125,.132&.238&+1\\
 (3,1)&.330,.333,.337&-&.079,.080,.081&.260&+1\\
 (3,1)&.330,.333,.337&.0005&.079,.080,.081&.2595&-1\\
 (4,0)&.310,.343,.347&-&.122,.123,.127,.128&-&+1\\
 (4,0)&.310,.343,.347&.005&.120,.122,.125,.128&-&-1
\end{array}
~~~
In the first and last shapes $`\gamma`$ is near $`.153`$ and b near $`.2335625`$; in the middle $`\gamma`$ is near $`.163`$ and b near $`.2360625`$. The two-entry sums in the first shape exceed b, every pair in the last exceeds b, and in the middle the largest pair is near $`.161<.163-.0005`$, with all three together near $`.240>b`$. The omitted endpoints of (1) do not intrude. In the first and last shapes at most one prime exponent is below $`.1`$. In the middle shape two of the M entries exceed the upper test $`v+.6u\le.1`$ when used together, and a single one with the optional small entry cannot reach $`u+v>.1`$. Thus $`\Xi`$ never holds here. These are genuine counterexamples to imposing (3) of **AA** on the whole terminal range by a pointwise greedy argument.

For the first shape use the smallest prime of m and rule (ii), since $`\gamma'_1`$ is near $`.190`$ and $`(25/32+.190)/4>.242`$. For both middle rows (iii) has already been proved. For the last two use that same smallest prime and (iii), with $`2x+y`$ at most $`.368<.380`$. The margins are strict on the indicated boxes for all sufficiently small fixed parameters. Hence the positive-part distribution of §3 applies to each of these subfamilies separately, keeping the same prime interval cuts. In the harmonic limit each d box has mass $`\asymp\delta`$: for the lower bound first confine all but the last exponent to neighborhoods of radius $`10^{-7}`$ about their centers, then let the last exponent meet the strip of length $`\delta`$. All denominators are bounded above and below by fixed constants. The m boxes have limiting $`b_{|G|}\asymp1`$ by reciprocal PNT on the first two primes and PNT on the third, using the same smaller neighborhoods. The high sign is $`-2`$ and the normalized rough factor is $`\asymp1/\sigma`$. Thus the absolute mass of **each** indicated set of occurrences is

~~~math
                          \asymp_{\rm ls}(\delta/\sigma)H .
~~~
The signed cost in (4) is for the **whole deletion**, not the sum of these six boxes alone. In particular one cannot keep the selected positive amounts while dropping the rest of that signed estimate. The regular case and the remaining first and last shapes have not been proved to have either sign.

## 6. A common complementary collar and the exact conditions still left

Use the same subdivision for $`\gamma'_1,\gamma'_2`$, so $`k_1\ge k_2,\ c_1\ge c_2,\ l_1\ge l_2`$. In the first and last shapes write

~~~math
                w=x+y,\qquad \zeta=S-z-w.
~~~
Thus $`\zeta`$ is the L entry in the first and the largest pair $`x_3+x_4`$ in the last. We have $`w,\zeta>b`$ in both shapes. The three actual gap coordinates satisfy

~~~math
   \gamma'_1\ge\gamma'_2\ge\gamma,\qquad
   \gamma'_1+\gamma'_2+\gamma=.5+O(1/\ell).
~~~
In particular $`k_2<b`$ as $`\gamma'_2\le.25-\gamma/2+O(1/\ell)`$.

First, the collar $`\zeta<k_1`$ in **either** shape costs $`O_{\rm ls}(\eta^{.8}H)`$ absolutely. Indeed $`S>.5-2\delta`$, $`k_1\le.5-2\gamma+11\theta+O(1/\ell)`$, and $`x,y<\alpha\le\gamma+11\theta-z`$. Hence

~~~math
    w>2\gamma-z-12\theta,\qquad z<34\theta,\qquad
              \gamma-23\theta<x,y<\gamma+11\theta
~~~
eventually. Count the two indicated d primes of moving width $`O(\theta)`$ by AA §4, using $`q=p_3`$ with $`\nu(q)\in.5-I_i`$ on the original grid. The remaining d mass is in a translated strip of length $`\delta`$ away from zero. This gives the same $`\delta\theta^2/\sigma^2`$ bound, with no bin-count multiplier. This is a bound on the original labels and hence also on the subset still present after (3).

There is a useful minor strengthening of the **whole** signed rule (3). In the last shape additionally allow (i) and (iii) with $`(x,y)`$ replaced by $`(x_3,x_4)`$ for $`j=1,2`$. Apply this rule by Boolean union, still before the absolute collar deletion. The proof of (4) holds without change to its bound: in (iii) $`x_3\le x_4<\alpha`$ is sufficient, and all changing faces in the scalar involving $`x_3+x_4`$ or $`2x_3+x_4`$ have nonzero coefficient on $`x_1`$ after substituting $`x_4`$. In particular we do not apply a signed bound for the old rule to an extra subfamily by inclusion.

After this strengthening and the absolute collar deletion, **within (2), with (1) already removed**, the exact common necessary and sufficient additional tests for the two remaining shapes are

~~~math
 \boxed{\begin{gathered}
 \zeta\ge k_1,\quad \zeta>c_1,\quad w>c_2,\quad w+x>2l_2-10\theta,\\
 \text{either}\quad w<k_1\qquad
 \text{or}\quad w\ge k_1,\quad w>c_1,\quad w+x>2l_1-10\theta .
 \end{gathered}}                                                     \tag{5a}
~~~
In the last shape impose also $`\zeta+x_3>2l_1-10\theta`$. This follows by negating the tests, using $`w>k_2`$ and the order of the thresholds. As throughout, $`\neg\Xi(d)`$ remains required unless it follows from the inequalities.

These inequalities constrain the shapes together. In the last shape $`\zeta<.5-b<.277`$ and $`x_3\le\zeta/2`$, whence $`\gamma'_1<.75\zeta+6\theta<.209`$ by the extra test. Therefore $`w>k_1`$ there. In the common $`w\ge k_1`$ branch of (5a) we have

~~~math
 \gamma'_1<.75w+6\theta,\qquad
 c_1\ge25/128+\gamma'_1/4-10.25\theta,\qquad
 z<7/64-\gamma'_1/2+21\theta\le5/192+21\theta.
~~~
The first bound uses $`x\le w/2`$, the last uses $`w,\zeta>c_1`$ and $`\gamma'_1\ge1/6`$. Since $`w<.5-z-c_1`$ this gives, in the two shapes respectively,

~~~math
 \begin{array}{ll}
 (2,1):&\gamma'_1<117/608-(12/19)z+12\theta,\\
 (4,0):&\gamma'_1<3/16-(3/8)z+6\theta ,
 \end{array}
~~~
where the last uses the sharper $`w\le(.5-z)/2`$. In the last shape all pairs now exceed $`c_1`$, so $`2x>3c_1-.5+z`$ by adding the three pairs containing x. Thus $`x>.105`$ eventually. The whole part available below $`.1`$ is then contained in f, with total exponent below $`.027`$, proving that $`\Xi`$ is impossible there.

Only the first shape can have $`w<k_1`$. It must then have $`\gamma'_1>.223-11\theta`$ and $`\gamma<.1385+6\theta`$. Also $`w>c_2,\ \zeta>c_1`$ imply $`z<\gamma/4-1/64+21\theta`$ by the sum of the three gap coordinates. On this part one must not infer $`w>c_1`$ merely from absence of (i).

For clarity, these constraints need not be inconsistent at the level of real exponent lists. For instance take the m list $`(.330,.332,.338)`$ and the d lists $`(.120,.130,.250)`$ or $`(.122,.123,.127,.128)`$; take $`(.242,.377,.381)`$ and $`(.114,.116,.270)`$ for the $`w<k_1`$ alternative. In each list decrease the largest d exponent by $`\delta/2`$ to lie in the limiting strip. All relevant inequalities have strict margins for small parameters. These last lists are only checks on the exponent domain, **not** assertions of occurrence on every N. Every actual thick family of §5 was already inside the deletion, and none of its lower bounds is being asserted for (5a).
