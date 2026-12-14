# Finishing the short-divisor-slot range after two original-column cuts

The order of these operations matters. We pay two narrowly specified types of angular boundary **before opening either prime column**. We rerun the earlier estimates on the common complement. We do not subtract a true-prime upper bound from an already selected group of signed Heath–Brown terms.

## 1. Claim and the fixed sum

Use [UH §1](under-half-slot-deletion.md), the joint reduction in [the prime-marker note, §4](short-prime-marker.md) (TR), and [TW](trimmed-switch-wall.md). The parameters are

~~~math
 L=\log N,\quad \nu=\log_N,\quad H=\mathfrak S(N)N/(2L^2),\quad
 B=\sqrt N/L^A,\quad A\ge10^6,\quad
 \sigma=\eta^{.9995},\quad \kappa=\eta^{.99895},\quad Y=N^\sigma ,
~~~

~~~math
 a=\log^2(1/\eta),\quad K=2\lceil4\log(1/\eta)/\log\log(1/\eta)\rceil,
 \qquad\Gamma=25/224 .
~~~
Take even $`N\to\infty`$ for fixed sufficiently small $`\eta`$, then $`\eta\downarrow0`$. Thus $`(a+K)\sigma=o(\kappa)`$. We work on the entire signed sum UH (1), with the original terminal F of [SG](single-high-signed-gate.md) on $`N/2<m\le N-N/L^8`$ and the original masks and the negative kernel sign from UH (1). In particular the original $`m=p_1p_2p_3`$ has increasing prime blocks, exponents $`u_i=\nu p_i`$ with $`u_3<.5-\Gamma`$, $`u_i>.22`$ and $`\sum u_i=1+O(1/L)`$. The divisor prime is $`B/Y^{2a}<r\le B`$, $`rf\le B`$, $`f\le Y^a`$ squarefree and Y-rough, and c is squarefree and Y-smooth with all its band caps, $`(rfc,N)=1`$. The low moduli have already been restored **once** on the entire original F. No further cut on $`rfc`$ is permitted. Put

~~~math
                            \gamma=.5-u_3.
~~~
First delete the following union on actual primes (in the order displayed if they overlap):

~~~math
 \begin{array}{ll}
 \mathrm{A}:& \min(|\gamma-1/6|,|\gamma-1/8|)\le1000\kappa,\\
 \mathrm{B}:& u_1\le .26,\quad |u_2-u_3|\le1000\kappa .
 \end{array}                                                       \tag{1}
~~~
Their combined normalized cost is $`O_{\rm ls}(a^2\kappa)`$. Keep the complement of (1) as a test on the three **whole block products** everywhere below.

After applying TR on that complement, the three largest free m slots have decreasing exponents $`t_1\ge t_2\ge t_3`$ satisfying

~~~math
                            t_2+t_3>.5+100\kappa .                  \tag{2}
~~~
Open r by the same Y-rough order-24 Heath–Brown identity as TW. We claim the entire part on (2) where **every r slot has exponent at most .277** is rapid: its normalized signed limsup is $`O_J(\eta^J)`$ for every fixed J. The estimates used are [CS (3)](composite-short-slots.md), [IX](inverse-labels-and-fixed-switch.md), and [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20). This does not claim a rapid bound on (1) itself.

## 2. The original payment

Keep r prime. The c sum is independent of the angular tests, so UH (10) gives two nonnegative kernels at fixed $`m,r,f`$ **before** taking absolute values of the other weights. In A use $`g=p_3`$, of exponent near $`1/3`$ or $`3/8`$ and in $`.30<\nu g<.40`$. The prime reciprocal mass of the two intervals is $`O_{\rm ls}(\kappa)`$ by Mertens, and $`m/g`$ is rough through $`N^{.001}`$. Precisely the proof of UH (11)–(13) applies: $`N/(grfc')>N^{.09}`$ on the indicated marked bands, so the $`N^{.016+o(1)}`$ sieving error is admissible, and $`(g,rfc')=1`$ on a true row since $`(rfc',N)=1`$. The true and principal prices at fixed $`g,r,f`$ after the c sum are each $`O(H/(\sigma grf))`$. The reciprocal sums over r and f cost $`O_{\rm ls}(a\sigma)`$ and $`O_{\rm ls}(a)`$ respectively. There is no factor for opened multiplicities here.

In B use $`h=p_1p_2`$. Then

~~~math
 \nu h=(1+u_1)/2+O(1000\kappa+1/L)\in[.49,.635],
 \qquad |u_1+2u_2-1|\le1000\kappa+O(1/L).
~~~
At fixed $`p_1`$ the reciprocal price of $`p_2`$ is $`O_{\rm ls}(\kappa)`$, uniformly by its fixed positive lower exponent; the $`p_1`$ price is bounded. Thus $`\sum_h1/h\ll_{\rm ls}\kappa`$. This is the original-prime version of IX §1. For clarity, in [IR](inverse-rough-labels.md) all small parts here are units. After dropping $`(m,N)>1`$ at negligible cost, $`(h,Nf)=1`$ on the true side and $`rz\equiv N\bar f\bmod h`$ retains the actual target. The auxiliary sieve step is prime to h. Even allowing $`\nu h\le.64`$, the nonzero pair in IR (6) costs at most $`N^{.32+o(1)}`$, the two axes and rounding $`O(N^{.011+o(1)})`$ in the stated rectangles, and the sum of all $`D^2 3^{\omega(D)}`$ up to $`D\le N^{.005}`$ costs $`N^{.015+o(1)}`$. Hence $`O(N^{.336+o(1)})`$ is absorbed per $`h,f`$ and r dyad as $`1-\nu h-\nu f>.359`$. This gives $`O(\mathfrak S(N)N/(hf\sigma L^3))`$ per dyad, with $`O_{\rm ls}(a\sigma L)`$ dyads in r and no extra partition in z. The principal side needs no unit assumption on h and has $`N/h\ge N^{.36}`$ for its rough count. Both sides therefore cost $`O_{\rm ls}(aH/(hf))`$ before normalization; summing f and h proves the asserted price. The estimates apply also to any subcut of B depending only on m.

## 3. Reusing the opening and the estimates

For TR and subsequent cuts the new mask is the complement of (1), applied to the original **block products**. The two parts of TR use only m-dependent tests and the full c polynomial. Their prime-list, harmonic and positive estimates are unchanged: the new restrictions can be omitted in positive upper bounds. No test within a free m slot from those parts is imposed on (2). After (2) is reached, do not infer that r or the three block products are prime. Keep the signed elementary weights and the actual coprime principal numerator. Do not impose $`(r,f)=1`$ on the new opening.

Here and in applying the other ranges of TW, the two new boundaries in (1) are just fixed log-linear comparisons of m variables. The mesh argument of TW §2 applies: with all but one participating nonunit slot fixed a crossing requires a relative $`O_\eta(L^{-P})`$ interval in that slot, which exceeds Y. A product in (1) with no varying slot is decided exactly. The total error uses the integer count or reciprocal sum of the wall, $`O_\eta(L^{-P}+Y^{-1})`$ relative to a dyad before paying box counts, with the same divisor moments as in TW. For (2) and the selection of the .277 range the same argument applies on their respective sides. Smooth partitions have bounded overlap. New choices **between estimates**, including comparisons across m and r, are made on the resulting representatives, in a fixed order; none is a new exact cutoff on the original progression and no such choice depends on c. All geometric inequalities below are on representatives. For sufficiently large N the rounding in each exponent or fixed sum of exponents is below $`.01\kappa`$; in the distribution tests even smaller errors may be taken. We can discard crossing boxes of the original masks as just described, or decrease their complement margins from 1000 to $`990\kappa`$ and the margin of (2) to $`99\kappa`$ in all geometric checks. In particular $`\Gamma-.01\kappa\le\gamma\le1/6+.01\kappa`$.

Here are the available tests, spelled out to distinguish a smooth switch from a separated estimate.

* For any subproduct of r slots of exponent $`s\le.25`$, the short modulus S can be that subproduct, and Q the remainder times $`fc`$. For a short group U of m slots with exponent u we may use CS (3) with its third factor $`R=1`$ when

~~~math
                .5-s+10\kappa\le u\le .5-s/2-10\kappa.              \tag{3}
~~~
Indeed $`u+s\ge.5+10\kappa`$, $`2u+s\le1-20\kappa`$ and $`s<.2528`$ including dyadic changes. Choose CS slack $`\kappa`$ and exponent error $`\kappa/20000`$: the exponent of $`QS`$ is $`.5+o(\kappa)`$ in the specified limits. In particular the actual residue is N at parameter $`X=N`$.
* Every comparison here uses original elementary slots, so the first selected m pair and any free r slot of exponent w with $`t_1+t_2+w>1+100\kappa`$ may instead use IX §2, provided these three exponents exceed .03. There is no need for that r slot to be unique. The full c bracket is used, with no prime-list test on the three smooth slots. The comparisons restricting their sizes are frozen by the elementary mesh **before** the roughness removal. This gives rapid error in $`\eta`$.
* A third separated test on a small m group is given in §5.

For separated estimates the Q weight includes the entire small part c through Y, recovered uniquely; all remaining factors on either side are Y-rough. The physical cuts $`rf\le B`$ and $`B/Y^{2a}<r\le B`$ have been frozen. There is no additional mask on $`rfc`$ and $`(QS,N)=1`$ on actual products is just the two individual unit tests. Each factor group has bounded multiplicity at fixed $`\eta`$ by the $`O(1/\sigma)`$ bound on the number of prime factors of the rough parts and the fixed number of slot indices. This does not require coprimality between the two groups. The sequences can be scaled to be one-bounded. On **these estimates only**, refine m into prime lists to check the short Siegel–Walfisz hypothesis with auxiliary coprimality as in TW §2: fix all other primes and use ordinary prime Siegel–Walfisz on one constituent of size at least Y, partial summation for the weights, and the trivial grouped count at large moduli. Coincident primes cost a power saving by Y-roughness as in TW. This applies to a whole block, to one elementary slot and to a nonempty group of extra slots. The fixed-$`\eta`$ costs and mesh counts are paid only against arbitrary log savings in N. The coefficients on unselected slots in IX are instead paid by its uniform positive comparison. These choices never require changing the c polynomial on a previously selected support.

## 4. When all r slots are short compared with the block deficit

Let $`w_1\ge w_2\ge\cdots`$ be the elementary r exponents, $`w=w_1\le.277`$ and $`T=\sum w_i`$, so $`.5-.01\kappa\le T\le.5`$ on the retained boxes. There are at most 48 such slots. Use (3) first with $`u=u_3=.5-\gamma`$ whenever a subset sum s of the $`w_i`$ satisfies

~~~math
        \gamma+10\kappa\le s\le 2\gamma-10\kappa,\qquad s\le .25.     \tag{4}
~~~
The upper margin in (3) would require $`s\le2\gamma-20\kappa`$. For (4) we use (3) with 10 replaced on its right by 5: CS still has $`2u+s\le1-10\kappa`$ and exactly the same admissibility. Other uses of (3) keep the displayed 10.

Suppose $`w<\gamma+10\kappa`$. If $`\gamma\ge1/8+990\kappa`$, then $`\gamma\le1/6-990\kappa`$ by A. Greedily crossing $`\gamma+10\kappa`$ gives a sum $`P\in[\gamma+10\kappa,2\gamma+20\kappa)`$. Its complement has weight at least $`.5-.01\kappa-2\gamma-20\kappa>\gamma+10\kappa`$. Thus $`\min(P,T-P)\le.25<2\gamma-10\kappa`$ works in (4).

Otherwise $`\gamma\le1/8-990\kappa`$ by A. Assume (4) always fails. While the unused total is at least $`\gamma+10\kappa`$, take slots in a fixed order up to the first sum P at least that threshold, then remove that entire bundle. It satisfies

~~~math
           2\gamma-10\kappa<P<2\gamma+20\kappa<.25,
~~~
the lower inequality by failure of (4). Both its last slot and its preceding sum are strictly between $`\gamma-20\kappa`$ and $`\gamma+10\kappa`$. There is at least one and at most two bundles, since $`2\gamma-10\kappa>.223`$. The remaining total $`0\le R_0<\gamma+10\kappa`$ cannot be in the **closed** interval $`[30\kappa,\gamma-20\kappa]`$: adjoining it to the last slot of the first bundle would give (4). Hence $`R_0<30\kappa`$ or $`|R_0-\gamma|<20\kappa`$. If there were b bundles, we obtain

~~~math
          |.5-j\gamma|\le71\kappa,\qquad j\in\{2b,2b+1\}.
~~~
The cases $`j=2`$ and $`j=5`$ are impossible since $`\Gamma-.01\kappa\le\gamma\le1/6+.01\kappa`$ and $`5\Gamma>.55`$; $`j=3,4`$ contradict A. This finishes the case $`w<\gamma+10\kappa`$.

## 5. A largest r slot above the deficit

Now $`w\ge\gamma+10\kappa`$. Put $`s=\min(w,T-w)`$. Since $`w\le.277`$, $`T-w\ge.223-.01\kappa>\gamma+10\kappa`$. Thus either (4) works, or

~~~math
               .223<2\gamma-10\kappa<s\le.25,\qquad w\ge s.         \tag{5}
~~~
In this last case w is a **free** slot: a truncated Möbius slot has exponent at most .025. We keep its index, without any uniqueness assumption.

Try (3) with each whole original m block. If all fail, every block exponent is either below $`.5-s+10\kappa`$ or above $`.5-s/2-10\kappa`$. Two below the first threshold are impossible since $`2(.5-s+10\kappa)+.389<.95`$ whereas the total is at least $`1-.01\kappa`$. Consequently the two largest block exponents exceed $`.5-s/2-10\kappa`$ and

~~~math
                              u_1\le s+21\kappa .
~~~
The three free m slots in (2) are in distinct parent blocks. It follows that $`t_3\le u_1`$ and $`t_2>.5-s+78\kappa`$ (a weak lower bound suffices). Apply (3) with $`u=t_2`$ unless

~~~math
                            t_1\ge t_2>.5-s/2-10\kappa .             \tag{6}
~~~
If $`t_1+t_2+w>1+100\kappa`$, IX applies to these three indexed free slots, each larger than .22. Otherwise, including equality,

~~~math
                     0\le t_1-t_2<120\kappa+s-w\le120\kappa .        \tag{7}
~~~
The two parent blocks of $`t_1,t_2`$ must be the two largest ones, as $`u_1\le.25+21\kappa`$ and $`t_2>.375-10\kappa`$. Each of these two blocks has additional slots of total exponent e satisfying

~~~math
             0\le e\le.5-\Gamma+.01\kappa-(.375-10\kappa)<.014.
~~~
If either $`e\ge100\kappa`$, take these extra slots of that block as the short m group. Use Lichtman Proposition 5.2 with $`x=N`$, actual residue N and $`(q_1,q_2,q_3)=(1,S,Q)`$ in the slot notation of §3. The unit is in $`(1/2,1]`$. With $`\vartheta=7/32`$, the nontrivial exponent bounds before $`o(\kappa)`$ rounding are

~~~math
 \begin{split}
      1+2e-s&\le 1+.028-.223=.805,\\
      1+\vartheta+e+3s&\le 1+7/32+.014+.75=1.98275,\\
      2\vartheta(e+.5-2s)&<\vartheta .
 \end{split}
~~~
The last line supplies the spectral alternative in the second, and the first modulus condition follows from $`e\ge100\kappa`$; a theorem parameter $`\kappa/100`$ suffices. This is the third separated test of §3.

In the only other case both extras are below $`100\kappa`$, so (7) gives $`|u_2-u_3|<220\kappa`$ and $`u_1<.26`$. This contradicts the retained complement of B even with the above mesh deviations. All non-strict boundaries have either been assigned a test or included in the contradiction.

## 6. Scope of the conclusion

The no-large-slot result is on the **complement of (1)** after the m-only reduction. To combine ranges on the entire originally restored column, use this disjoint order:

1. Pay A and then B outside A on actual primes, by §2.
2. Keep the complementary block-product masks and rerun TR. Only (2) survives; open r there.
3. Use §§3–5 when $`w\le.277`$. Otherwise the free r slot above .277 is unique. Set $`\alpha=\nu(r/v)`$ for that slot v; use [the tiny complement](tiny-giant-remainder.md) for $`0\le\alpha\le.01`$, TW for $`.01<\alpha\le.16`$ and [the middle complement](middle-giant-extension.md) for $`\alpha>.16`$. The first two intervals automatically have $`\nu v>.32`$.

The extra masks in (1) are unchanged under every reassembly of the other r slots. They are frozen in all separated estimates and on the elementary boxes of the positive comparison, discarded only in positive upper bounds. In particular no small wall bound is applied after an r-dependent cut. Using the cited estimates in their stated ranges, the resulting combined normalized limsup for UH (1) is

~~~math
 \ll a^2\kappa+a^2\kappa(\kappa/\sigma)^{144}
             +a^2(\kappa/\sigma)^{145}\kappa^2/\sigma
 \ll \eta^{.918}.
~~~
This is a bound on the specified single-high signed discrepancy only. It does not evaluate the sign of the full fixed-target comparison or prove a prime pair.
