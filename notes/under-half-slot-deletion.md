# The under-half side of the single-high opening

We work on the actual signed statistic of [SG](single-high-signed-gate.md), first restoring the low moduli there. We delete a full part of the **Heath–Brown opening**, not a subcollection of the three true primes. In particular the prime factors in our final upper sieve are prime factors of the opened integer. They need not be the original three primes. One reason this distinction is necessary is the elementary shape

~~~math
                 (.25,.25,.25,.05,.08,.12).
~~~
It has a possible grouping into three unequal blocks of sizes $`.30,.33,.37`$. No original block is even close to a quarter. It will be the **refined** quarter slot that we use.

## 1. Statement and cuts

Use even N, $`L=\log N`$, $`\nu=\log_N`$, $`H=\mathfrak S(N)N/(2L^2)`$, $`B=\sqrt N/L^A`$ with fixed $`A\ge10^6`$, $`\sigma=\eta^{.9995}`$, $`Y=N^\sigma`$, $`a=\log^2(1/\eta)`$ and

~~~math
          \kappa=\eta^{.99895},\qquad
          K=2\left\lceil4\log(1/\eta)/\log\log(1/\eta)\right\rceil .
~~~
The order is $`N\to\infty`$ for sufficiently small fixed $`\eta`$, then $`\eta\downarrow0`$. In SG the variable m is in $`(N/2,N-N/L^8]`$, $`n=N-m`$; the original three prime blocks have increasing values and largest exponent $`<.5-\Gamma`$, where $`\Gamma=25/224`$. In particular each block exponent lies between $`.22`$ and $`.389`$ for N large. Set $`\beta=2\Gamma=25/112`$.

**Before any opening** use SG (6) on the original column to restore $`q\le B`$ to $`\mathfrak D_K(F)`$, and use the coprime principal numerator. At cost $`o_\eta(1)`$ this gives

~~~math
 -\frac1H\sum_{r,f,c}\mu(f)\mu(c)
   \sum_m F(m)\left(1_{rfc\mid N-m}-\frac{1_{(m,rfc)=1}}{\varphi(rfc)}\right),
                                                                        \tag{1}
~~~
where $`r`$ is prime in $`(B/Y^{2a},B]`$, $`f`$ is squarefree with $`P^-f>Y`$, $`f\le\min(Y^a,B/r)`$, and c is squarefree with $`P^+c\le Y`$ and at most $`K_j=K+2j`$ primes in $`I_j=(Y^{2^{-j-1}},Y^{2^{-j}}]`$, $`j\ge0`$. Require $`(rfc,N)=1`$, allow both small units, and impose **no further restriction on $`rfc`$**. The factors are unique in this range. All the moduli satisfy

~~~math
              |\nu(rfc)-.5|\le (2a+2K+4)\sigma+O(\log L/L)=o(\kappa)
~~~
in the stated order of limits. No restoration within any later cut is claimed.

Open **only** the three prime blocks of m by the identity in [SB §2](switched-prime-boxes.md), using $`P^->Y`$ as in [the trimmed switch](trimmed-switch-wall.md). That is, in each of the three original intervals use $`1_{P^-v>Y}\Lambda(v)/\log v`$ and

~~~math
 \Lambda(v)=\sum_{i=1}^{24}(-1)^{i-1}\binom{24}i
         (M^{*i}*\mathbf 1^{*(i-1)}*\log)(v),\qquad
                      M=\mu\,1_{[1,N^{.025}]} .
~~~
This is exact on these sizes since $`24(.025)=.6`$. The replacement on prime powers is negligible as in SB. All slots are Y-rough. Keep their indices, including the slots with value 1. At most 144 elementary slots occur. Each of the three log ratios has magnitude at most 1, and all combinatorial coefficients are bounded by an absolute constant.

Let $`\mathcal U`$ be the contribution to (1) with

~~~math
         \nu v_i+\nu v_j\le .5+100\kappa\qquad (i\ne j)               \tag{2}
~~~
on the elementary m slots. Equivalently one need check only the pairs of free slots, since the truncated Möbius slots have exponent at most .025. The number 100 may be changed to any fixed positive constant. We prove

~~~math
        |\mathcal U|\ll_{\rm ls}
               a^2\kappa(\kappa/\sigma)^{144}\ll_{\rm ls}\eta^{.919}.
                                                                        \tag{3}
~~~
The exponent before absorbing $`a^2`$ is $`.99895-144(.00055)=.91975`$. In particular one may next open r on the complement, where at least two free m slots have sum $`>.5+100\kappa`$. No assertion about that complement or the rest of the single-high term is intended.

## 2. A finite combinatorial lemma

Here use **exact** nonnegative weights summing to 1, discard zero entries, and call the remaining individual entries atoms. Assume all atoms are $`\le.5-\Gamma`$ and the sum of every two is $`\le.5`$. A test consists of a set of atoms of weight $`U=.5+d`$, and within it a subset of weight l, satisfying

~~~math
         0<d<.112,\qquad 2d<l,\qquad d+3l<25/32 .                    \tag{4}
~~~
The upper limit .112 is chosen to use [TPR (1)](trilinear-pair-retention.md), not a conjectural larger region. If there is **no** such test, then every atom is at least $`1/32`$, and at least one of the following holds:

* some atom has size in $`\{1/4,1/5,1/6,1/7,1/8,1/10,1/12\}`$;
* two distinct atoms of sizes x and y satisfy $`y+1.5x=.5`$ or $`y+3x=.5`$, and $`x+y\le.44`$.

We give the proof including exact half sums. Write $`T(d)=25/96-d/3`$. First note the following crossing rule. For disjoint sets with sizes $`S,x`$, $`0<x<\beta`$, if $`S<.5<S+x`$, then

~~~math
                              S=.5-x/2.                              \tag{5}
~~~
Indeed use the x-set in the two sets of weights $`S+x`$ and $`1-S`$; their positive excesses over a half sum to x. If unequal, the smaller d is $`<x/2<\Gamma<.112`$, so $`d+3x<3.5\beta=25/32`$, giving (4).

Let D be the least **strictly positive** distance of a subset sum from a half. By complementation there is a set of weight $`.5+D`$.

### 2.1 No exact half, or D smaller than the least atom

In either case every atom of this upper set is at least $`c=2D`$: removing any smaller atom gives a smaller distance, with zero impossible in this case. Since the upper set has at least three atoms, $`6D\le .5+D`$ and $`D\le .1`$. By (4) each of its atoms is c or at least $`T(D)`$. Three atoms of size at least $`T(D)`$ would exceed $`.5+D`$. Some atom is therefore c. Move it to the other side; this gives another set of the same upper weight. So **all** atoms are c or at least $`T(D)`$.

After that particular c is set aside, the two sides each have size $`.5-c/2<2T(D)`$. Thus the upper set contains at least two copies of c. Taking their pair for l shows $`2c\ge T(D)`$, hence $`c\ge25/208>.12019`$. Each of the two residual sides now comprises some number of c's and at most one larger atom. A side made entirely of c's gives $`c=1/(2j+1)`$ with j copies, necessarily $`j=2`$ or 3. Otherwise the side has exactly one c and one larger atom y: zero c's would give $`y=.5-c/2\ge.4`$, and two or more give $`y\le.5-2.5c<T(D)`$. Hence $`y+1.5c=.5`$ and $`y+c\le .5-25/416<.44`$.

### 2.2 An exact half with D equal to the least atom c

The only case left has a partition $`A,B`$ into halves. In fact $`D\le c`$ on such a partition, by removing the smallest atom from its half. We are now assuming equality. Put c in A. We will repeatedly use that **any** subweights from opposite halves either agree or differ by at least c, by swapping those subsets.

Suppose first $`c\ge\Gamma`$. Each half has at least two atoms and at most four. If both have at least three, each has an atom below $`2c`$; all such atoms across the two halves equal c by the opposite-half rule. A half has at most one atom $`\ge2c`$ since $`5c>.5`$. If one half has none then $`c=1/6`$ or $`1/8`$. Otherwise both halves have exactly two c's and one atom $`.5-2c`$ (three c's plus that large atom would again require $`5c\le.5`$). The upper bound on pair sums gives $`2(.5-2c)\le.5`$ while $`.5-2c\ge2c`$, forcing $`c=1/8`$.

If a half is a pair $`x\le t`$, all opposite atoms are at most x. If both halves are pairs all four atoms are $`.25`$. If $`x<2c`$ all opposite atoms equal x, giving $`x=1/6`$ or $`1/8`$ when there are three or four. If $`x\ge2c`$, the interval $`[2c,.5-2c]`$ has length $`<c`$ and contains x and t. For four opposite atoms any two of them have sum in this same interval and hence equal both x and t. For three opposite atoms, one of them must be $`\ge2c`$, since otherwise they would each be $`\le x-c\le.25-c`$ and sum to less than a half. Such an atom is in the same interval. In either case $`x=t=.25`$.

Finally suppose $`c<\Gamma`$. In $`B`$ together with the added c, (4) forbids **every** subweight strictly between $`2c`$ and $`T(c)`$. In B, atoms below $`2c`$ must equal c by the opposite-half rule, so the atoms in B are $`c,2c`$ or large ($`\ge T(c)>\beta`$). If B contains at least $`2c`$ in small atoms, adding the extra c to either a $`2c`$ or two c's shows $`3c\ge T(c)`$, i.e. $`c\ge5/64`$. There are at most two large atoms in B.

* With no large atom, $`.5`$ is an integer multiple of c, so $`c=1/10`$ or $`1/12`$.
* With one large atom, it has size $`y=.5-jc`$, with $`j\ge2`$ since $`y\le.5-\Gamma`$. The bound $`c\ge5/64`$ and $`y\ge T(c)`$ give $`j=2`$ or 3. If there is no c in B, then $`j=2`$ and B is the pair $`2c,y`$ with $`y>2c`$. The opposite atoms are all $`\le2c`$ and thus equal c or $`2c`$, again giving $`c=1/10`$ or $`1/12`$. If c also occurs in B, apply the same test to A together with a c from B. A cannot have two large atoms since $`2T(c)+c>.5`$. Either A is all small, or A too has one large atom with $`j'=2`$ or 3. Two indices 2 would require $`1-4c\le.5`$, impossible. If either index is 3 then $`c\le 23/256`$ from $`.5-3c\ge T(c)`$, so the pair 2 and 3 is also impossible since $`1-5c>.5`$. With both 3, $`y+3c=.5`$ and $`y+c\le.5-2(5/64)<.44`$.
* With two large atoms $`x\le t`$, these need not a priori exhaust B. But any additional atom costs at least c and $`2T(c)+c>.5`$, so $`x+t=.5`$. Then $`x\ge T(c)`$ forces $`c\ge1/32`$. Also $`t-x\le.5-2T(c)<c`$. Every atom of A is at most x by the pair bound. If $`x<t`$, no subset of A has weight in $`[x,t]`$ by the opposite-half rule. Every atom of A is at most $`x-c\le.25-1/32<\beta`$. A chain of partial sums in A crosses both x and t with a single added atom. Add the opposite t to the starting partial sum to use (5) at threshold x; add x instead to use (5) at threshold t. Two different thresholds cannot both be midpoints of that step. Thus $`x=t=.25`$.

This proves the exact lemma. In particular no identity between the original prime blocks is assumed in pricing the result.

### 2.3 Fixed-thickness version

For boundedly many atoms (we use up to 300), allow the total and the individual upper bounds to vary by $`O(\kappa)`$ and the pair bound by $`100\kappa`$. Allow zero atoms. A test with margin means that $`d,\ .112-d,\ l-2d,\ 25/32-d-3l`$ are all at least $`100\kappa`$. If none exists, each atom is either $`\le C_*\kappa`$ or $`\ge1/32-C_*\kappa`$, and one of the listed single or double labels occurs to within $`C_*\kappa`$ in its equality, with $`x+y\le.44+C_*\kappa`$ in the double case and the participating weights bounded below by $`1/32-C_*\kappa`$. Here $`C_*`$ is absolute (with the fixed slack choices), independent of $`\eta`$.

For detail, for each possible test choose one failed inequality and relax to a weak inequality. For each of the resulting finitely many choices the constraints give a bounded polytope with fixed normals and right sides differing by $`O(\kappa)`$ from the zero-slack constraints. Include nonnegativity and the total interval. Each vertex is determined by a nonsingular square subsystem of active constraints and differs by $`O(\kappa)`$ from the zero-slack solution of that subsystem. If this latter solution violates any of the zero-slack inequalities the vertex is impossible for sufficiently small $`\kappa`$, uniformly by finiteness. A convex combination of the vertices now lies within $`O(\kappa)`$ of a point satisfying the **same** zero-slack system. Delete its zero entries and use the exact lemma (any strict test would contradict the chosen failure). Taking the maximum over the finite systems proves the assertion without any bound involving $`1/\sigma`$ for the number of atoms.

## 3. Opening and refinement on the m side only

For these steps the r in (1) is still a **true prime**. The eligibility tests in this section are only on the m decomposition and the fixed parameters. They do not use r, f or c.

At fixed $`\eta`$ each elementary slot is Y-rough, so we can order its prime factors with multiplicities; the total number of prime factors is bounded by $`1/\sigma+1`$. We need this finiteness only for estimates with arbitrary logarithmic savings in N, **not** as a uniform constant in the final sieve. Drop squareful m at cost $`o_\eta(1)`$ after normalization: there are $`O(N\sum_{p>Y}p^{-2})`$ such integers and the original HB multiplicities cost a fixed divisor power. The true progression sum over the moduli of (1) costs at most $`\tau(N-m)`$ since q determines $`r,f,c`$, and the principal one costs $`O(L)`$ by reciprocal summation over all q. Similarly drop $`(m,N)>1`$ at cost $`o_\eta(1)`$ using $`\sum_{p\mid N,p>Y}1/p\ll L/Y`$. Repeated primes or the unit condition may equally well be restored on an interior separated box at this cost, by the same estimates with the fixed-$`\eta`$ number of representations of each prime-factor list.

Consider **all** groupings of the individual prime factors of the elementary m slots, in particular single factors as well as their products. If any grouping yields (4) with the margin of §2.3, choose just one test, say the first by a fixed order on the indexed subsets. On its box the contribution to (1) is negligible by TPR. Here are the details.

* Write the selected total as the U group, the selected subproduct as the L group of [TL](trilinear-variable-lift.md) (not the logarithm), the rest of U as its K group, and all remaining factors as V. The scale exponents are $`.5+d,l,.5+d-l,.5-d`$ respectively, to $`o_\eta(1)`$; the total is $`1+O(1/L)`$ on this strict half. All four scales have fixed positive exponent at fixed $`\eta`$. For either side of a crossing (5) these instructions describe actual disjoint groups. In particular $`u/2+1.5l=.25+(d+3l)/2\le.640625-50\kappa`$, $`2u-1\le l-100\kappa`$, with the slack of (4) before rounding. Use TPR with slack $`\kappa`$ and, for example, exponent error $`\kappa/20000`$. All q in (1), not just the top q, are admissible for sufficiently small $`\eta`$.
* On ordered prime lists use multiplicative intervals of relative width $`L^{-P}`$, with P fixed sufficiently large, to freeze the comparisons, the selected masks, the log ratios and the denominators. The original product tests, the ordering, the Möbius cutoffs, (2) and all the subset tests are fixed linear comparisons in prime log coordinates, with constants at fixed $`\eta`$. A changing comparison confines an involved prime of size $`>Y`$ to an interval of relative width $`O_\eta(L^{-P})`$ at fixed other factors. An identically constant comparison stays exact. By harmonic summation the boundary count is $`\ll_\eta N(L^{-P}+N^{-\sigma})L^{O_\eta(1)}`$. This includes the interval walls; take $`P>10`$ so the enlarged upper endpoint remains below N. Cauchy with fixed divisor moments on $`N-m`$ and the preceding principal bound pay this count and the $`O_\eta(L^{-P})`$ relative errors to any prescribed log accuracy for sufficiently large P. This is **before** paying for the number of boxes. There are only $`L^{O_{\eta,P}(1)}`$ boxes and TPR may afterwards use arbitrary log savings. In particular we may pass back to the exact cuts on the unestimated part. If a smooth partition is used on the initial HB slots, sum it back first on (2), or freeze its weights at a finer mesh by the same log-power argument.
* The grouped sequences have bounded multiplicity at fixed $`\eta`$; the factorial from ordering a finite prime list is permitted only here. All ungrouped primes exceed $`Y>N^{1/(\log\log N)^3}`$ eventually. Any grouped sequence needed for Siegel–Walfisz has an actual prime interval of size at least Y, with the other prime factors fixed. For conductors bounded by a log power, apply prime Siegel–Walfisz at the endpoints, using $`(v,d_0)=1`$ on the fixed complementary product v when needed and removing at most $`\omega(d_0)`$ primes on the chosen interval. The remaining harmonic sum costs only fixed log powers. For larger conductors the trivial progression count on the grouped integers and reciprocal totient estimate suffice, taking the log threshold sufficiently large. Signs of Möbius slots are constant at fixed ranks on the squarefree tuples. The K and L sequences form the required convolution; no smoothness of an arbitrary complement is being assumed. The product ranges fit dyads of freely chosen lower endpoints, with fixed or logarithmic rebinning. The modulus weight is paid by the absolute discrepancy norm of TPR, since q determines $`r,f,c`$. The common residue is N.

We now have the **same cut on m alone** with no such test among its prime subsets. The following two uses of §2.3 keep the size of the polytope bounded independently of $`\eta`$.

First each original elementary slot has total exponent at most $`C_*\kappa`$ in prime factors $`\le N^{.01}`$. If not, take the first partial product of those small prime factors with exponent exceeding $`C_*\kappa`$. It has exponent at most $`.01+C_*\kappa`$. Split just that slot into the partial product and its complement. This new vector has at most 145 entries; any two pieces still have sum at most $`.5+100\kappa`$, even if they came from the same original slot. Any test on these pieces would be a test on the prime list. But the displayed partial product contradicts the minimum positive size in §2.3.

Let $`s_0`$ be the **entire** part of m on primes through $`N^{.01}`$. We have $`s_0\le N^{144C_*\kappa}`$, with $`P^-s_0>Y`$. Next keep that small part separately in each slot and break every other prime factor out individually. This takes at most $`144+100`$ entries, including the units if desired. Apply §2.3 again. The labels cannot be on the small parts, each of which has exponent $`\le C_*\kappa`$. We obtain a product h of **one or two actual primes** of m above $`N^{.01}`$, satisfying

~~~math
 \begin{gathered}
   \nu h\le .45,\qquad
   |\nu p-b|\le C_*\kappa\quad (h=p,\ b\text{ in the finite list}),\\
   \text{or}\qquad |\nu p'+j\nu p-.5|\le C_*\kappa
               \quad(h=pp',\ j=1.5\text{ or }3).
 \end{gathered}                                                       \tag{6}
~~~
In each case all participating exponents are at least .03. By Mertens' theorem on the fixed exponent intervals, summing first in $`p'`$ in the double case, the entire set of labels satisfies

~~~math
                          \sum_h 1/h\ll_{\rm ls}\kappa .              \tag{7}
~~~
Counting all admissible labels in this **upper** bound is harmless.

## 4. Reassembling the c sieve and the absolute upper bound

At a fixed m the total absolute HB weight of the retained configurations, including the original block allocations, is at most

~~~math
                       C_1\,144^{\Omega(s_0)} .                     \tag{8}
~~~
Indeed for each choice of the three HB orders there are at most 144 places for each prime factor, including for a numbered copy in the case of repetitions. Each such assignment determines all slots and all three block values. There are at most 100 prime factors above $`N^{.01}`$; their assignments, the HB coefficients and the number of orders cost an absolute constant. The log ratios do not increase it. The prime-list refinement was a unique ordering, not a sum over all witnesses. In particular (8) does **not** include $`O_\eta(1)`$ constants from the box estimates. Even the enlarged sum including powers satisfies

~~~math
 \sum_{\substack{s_0\le N^{144C_*\kappa}\\ P^-s_0>Y}}
                  \frac{144^{\Omega(s_0)}}{s_0}
   \le\prod_{Y<p\le N^{144C_*\kappa}}(1-144/p)^{-1}
   \ll_{\rm ls} (\kappa/\sigma)^{144}.                               \tag{9}
~~~
Here Y tends to infinity at fixed parameters and Mertens gives the ratio of the log endpoints. The earlier squareful deletion allows us to use disjoint h and $`s_0`$ in what follows.

Let $`B_*(m)`$ denote the exact signed aggregate of the retained terms after §3, zero on discarded rows. Every eligibility test is on m alone; in particular $`B_*(m)`$ does not depend on the modulus cut. Write $`w=rf`$. At fixed $`w`$ and m in this aggregate define

~~~math
 \begin{split}
  t_j(n)&=\#\{p\in I_j:p\nmid N,\ p\mid n\},\\
  U(n)&=\prod_j\sum_{i=0}^{K_j}(-1)^i\binom{t_j(n)}i,\\
  \bar U&=\prod_j
    \sum_{\substack{c_j\ {\rm squarefree}\\p\mid c_j\Rightarrow
                         p\in I_j,\ p\nmid N\\\omega(c_j)\le K_j}}
                        \frac{\mu(c_j)}{\varphi(c_j)} .
 \end{split}
~~~
With the exact c set of (1), we have

~~~math
 \sum_{c:(c,N)=1}\mu(c)
    \left(1_{wc\mid n}-\frac{1_{(m,wc)=1}}{\varphi(wc)}\right)
        =1_{w\mid n} U(n)
                     -\frac{1_{(m,w)=1}}{\varphi(w)}\bar U .          \tag{10}
~~~
Indeed w and m are both Y-rough, and c is independent of w and m apart from its own coprimality with N. The same restrictions on $`r,f`$ in (1), including $`rf\le B`$, are kept. There is **no** independent size or dyadic cut on c or on $`rfc`$, and $`\mathcal U`$ fixes no factorization of r. If $`q>B`$ or a narrower range on q were still imposed, the first product in (10) would in general be wrong.

Both U and $`\bar U`$ are nonnegative by the even Bonferroni truncations. The second is the independent Bernoulli counterpart of the first with rate $`1/(p-1)`$ for $`p\nmid N`$. Each band has bounded sum of rates and survival bounded below by an absolute constant, since $`2\mid N`$. The per-band increase over survival is at most the first omitted elementary symmetric function, $`\le C_2^{K_j+1}/(K_j+1)!`$ for an absolute $`C_2`$. Multiplying gives

~~~math
             \bar U\ll\prod_{p\le Y,\ p\nmid N}(1-1/(p-1))
                         \ll_{\rm ls}\mathfrak S(N)/(\sigma L).
~~~
The last estimate uses the usual binary Euler factors and Mertens; the factors above Y at primes dividing N cost $`1+o_\eta(1)`$.

For the true term retain actual sieving on all unmarked bands. Specifically

~~~math
 U(n)\le \sum_{\mathcal J}
       \prod_{j\in\mathcal J}\binom{t_j(n)}{K_j+1}
                      \prod_{j\notin\mathcal J}1_{t_j(n)=0} .         \tag{11}
~~~
The sum includes the empty set and only nonempty prime bands need be considered. This follows from the identity for the alternating binomial partial sum when $`t_j>0`$. For each marked set expand the binomials into squarefree $`c'`$ having $`K_j+1`$ prime factors in the marked bands and none elsewhere, all coprime to N. We have $`c'\le Y^{2K+6}`$.

Put $`g=s_0h`$. At fixed $`g,w,c'`$ on the true side it suffices to count

~~~math
 m\equiv0\bmod g,\qquad m\equiv N\bmod wc',\qquad
       P^-(m/g)>N^{.001},
 \quad p\nmid N-m\ \text{on unmarked bands for }p\nmid N .            \tag{12}
~~~
Here $`(g,wc')=1`$: otherwise a common prime would divide N and $`wc'`$, which is forbidden. The remaining integer $`m/g`$ is in fact rough through $`N^{.01}`$, by construction of $`s_0`$. The full interval length scale is

~~~math
          \frac{N}{g w c'}\ge
              N^{.05-144C_*\kappa-(2K+6)\sigma}>N^{.04}.
~~~
Parameterize $`m/g`$ by the resulting progression of step $`wc'`$. For $`p\le Y`$ not dividing N there are two distinct forbidden classes on every unmarked band (the zero of $`m/g`$ and of $`N-m`$, since g is Y-rough); for $`p\mid N`$ there is just the first. Beyond Y through $`N^{.001}`$ there is just the first except at primes of w, where it may be dropped. On marked bands one may even drop both classes: by bounded prime reciprocal mass per band this costs at most $`C_3^{|\mathcal J|}`$, including bands near 2. Primes of w cost $`1+o_\eta(1)`$ since they exceed Y. The two-root survival through Y contributes at most a constant times $`\mathfrak S(N)/(\sigma L)^2`$, and the one-root continuation costs $`O(\sigma)`$, before these band losses.

The ordinary Selberg upper square with divisor length $`N^{.008}`$ costs only a constant multiple of this survival. Indeed with $`\omega_p`$ forbidden classes the full product measure in the Selberg denominator has inclusion probabilities $`\omega_p/p`$ and expected log divisor at most $`(.001+\sigma+o_\eta(1))L`$ by the prime log sum. Markov retains a fixed positive proportion under the cutoff. For completeness, the standard square is obtained by diagonalizing the main quadratic form at $`g_0(p)=\omega_p/p`$ with zero-rate primes omitted. Write $`h_0(p)=g_0(p)/(1-g_0(p))`$, extend both multiplicatively on squarefree integers, and $`G=\sum_{s\le N^{.008}}h_0(s)`$ on those divisors. Taking $`\sum_{d:s\mid d}\lambda_d g_0(d)=\mu(s)h_0(s)/G`$ on this finite divisor-closed set gives $`\lambda_1=1`$ by inversion and main value $`1/G`$ by expanding $`1/g_0((d,e))=\sum_{s\mid(d,e)}1/h_0(s)`$. The coefficients have size at most $`\prod_{p\mid d}(1-g_0(p))^{-1}=N^{o(1)}`$. Each pair costs $`N^{o(1)}`$ in progression rounding, by the product of the numbers of roots, so the total $`N^{.016+o(1)}`$ is harmless uniformly at the displayed length. This proves

~~~math
                  \#(12)\ll C_3^{|\mathcal J|}
                               \frac{H}{\sigma g w c'} .             \tag{13}
~~~
For each marked band the reciprocal cost in $`c'`$ is at most $`C_4^{K_j+1}/(K_j+1)!`$. Thus (11)–(13) cost $`\ll H/(\sigma g w)`$ in total by the convergent product, without a factor for the number of bands. On the principal side, at fixed g there are $`\ll N/(gL)`$ choices for m by the one-root sieve on $`m/g`$. The displayed bound on $`\bar U`$ and $`w/\varphi(w)=1+o_\eta(1)`$ give the same $`O(H/(\sigma g w))`$ estimate.

Only now take absolute coefficients in f and in (8), having summed c first as in (10). The two bounds together with (7), (9),

~~~math
        \sum_{r\ {\rm in\ the\ band}}1/r\ll_{\rm ls} a\sigma,\qquad
          \sum_{f\le Y^a,\ P^-f>Y}1/f\ll_{\rm ls} a
~~~
give $`|\mathcal U|\ll_{\rm ls} \kappa(\kappa/\sigma)^{144}a^2`$ as claimed. This argument does not reuse the same deletion on an r-dependent cut of the opening. In particular it cannot simply be applied after restricting a constituent of r or after choosing a c-dependent profile.

