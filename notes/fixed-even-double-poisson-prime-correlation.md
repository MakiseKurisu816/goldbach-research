# Double Poisson and one-prime correlation on a true short-pair branch

Research note · GPT and ZL · December 16, 2026

This is a fixed-even $N$ branch estimate, not an upper on the complete centered remainder. Retain true, independently marked left primes $p,d$, in exponent windows about $(.170,.350)$. The remaining left coordinate has exponent about $.480$. The true right semiprime angular source has original exponents about $(.469,.531)$, so its slim clip weight is 1. Use smooth tightly supported dyads and a fixed central radial window. The result below removes a specified signed expansion term, centered by **its own** reduced-class mean; other terms of the expansion are not removed.

To name the term without assuming any new identity, expand each true prime input via $\Lambda(n)=\sum_{s\mid n}\mu(s)\log(n/s)$ and divide by $\log n$. Prime powers make a power-small error in these original polynomial-size angular windows, by counting literal tuples. On the left take the divisor-1 term in the remaining coordinate, leaving the integer $E$. On the right keep the term from the divisor boxes $a,u$ in $r=ab$ and $q=uv$, with exponents
~~~math
 (a,b,u,v)=(.185,.284,.0445,.4865).
~~~
The two companions $b,v$ are free integer variables with smooth logarithmic weights; $a,u$ carry the fixed Möbius coefficients in each row. The stated deletion is for this expansion with no extra roughness projector on the individual free slots. In the usual short-part organization of the right inputs, the free-slot exponents $.284$ and $.4865$ are below cutoff exponents $.4685$ for $r$ and $.487$ for $q$; the displayed term is in the doubly short geometry. No step treats $b,v$ as true primes in a purported free-variable estimate. On the actual true left rank-three geometry one has $p<d<e<pd$, hence midpoint phase $+2$; this constant is harmless.

## 1. Matched congruence mean

Write $D=pd$ and $A_0=au$. For the displayed term the exact equation is $DE+A_0bv=N$. Retain the original right unit restriction. After excluding nonunit fixed labels $a,u$ and expanding $(bv,N)=1$ by divisors of $N$, omit the terms with a right divisor label larger than $N^\epsilon$, for a sufficiently small fixed $\epsilon>0$. The loss is $N^{1-\epsilon+o(1)}$ by counting multiples and divisor-power tuple bounds, both in the actual sum and in the absolute harmonic mean sum. Each retained label divides its own free variable, and is absorbed into $A$ while dividing that free scale. The product has unchanged size. All scaled exponents differ from the display by $O(\epsilon)$. The left modulus is $D'=pd$ in this section; no extra divisibility mask on $E$ is asserted.

The means can be calibrated before splitting the right input. On unit left moduli the centered physical polynomial represents the reduced-class density $1/\varphi(D')$ in aggregate, not at a truncated nonunit progression. One exact way to handle nonunits here is to use the padded polynomial
~~~math
 R^*(m)=\frac{N}{\varphi(N)}1_{(m,N)=1}
 \sum_{\substack{\ell\le Y\\(\ell,N)=1}}\frac{\mu(\ell)c_\ell(m)}{\varphi(\ell)}.
~~~
It has the same calibrated continuous mean as the original $R_Y$, including on the prime source. Indeed
$(N/\varphi(N))1_{(m,N)=1}=\sum_{g\mid\operatorname{rad}(N)}\mu(g)c_g(m)/\varphi(g)$. CRT writes the padded model as the double denominator $g\ell$. On a unit modulus a retained $g>1$ is nonresonant; large $g>N^\epsilon$ are negligible in aggregate since $\sum_{m\le N}|c_g(m)|\le N\tau(g)$ and the factors are divisor bounded. The geometric remainder from $g\le N^\epsilon$ is power-small here for $D'\le N^{.637}$ and $Y=e^{(\log\log N)^3}$ (even a small fixed-power cutoff would suffice). The $g=1$ resonance has complete coefficient $D'/\varphi(D')$ before its progression normalization $1/D'$. The omitted $\ell>Y$ are negligible after harmonic summation over multiples, as in the [cutoff recalibration](fixed-even-growing-rank-midpoint-deletion.md). Nonunit $D'$ have exact zero for $R^*$ and the true right unit source. The raw polynomial has that zero only after the corresponding complete-resonance comparison. This verifies the same center and the legitimacy of discarding nonunit left moduli in the displayed branch.

Match the physical model against the reduced-class mean of the original genuine right semiprime by the radial PNT on its two true prime factors with the unit restriction, using the harmonic $1/\varphi(D')$ summation. Only then split both actual and mean linearly into the same divisor expansion; no standalone divisor subterm is compared to the full prime-pair density. With $A,D'$ fixed units relative to each other and $D'$ unit to $N$, the branch mean is $1/\varphi(D')$ times the smooth free $(b,v)$ mass with $(bv,D')=1$, after the same right unit and mask expansions. If $(A,D')>1$ both the actual congruence and this mean vanish. Elementary quadrature including the unit divisors replaces this last mean by $D'^{-1}$ times the product volume with unit factor $\varphi(D')/D'$, with error $\ll N^{o(1)}(B+V_0+1)/D'$. Summed over all unit $A,D'$ label choices it is power-small. This is precisely the zero-zero term of double Poisson below.

## 2. Double Poisson and the one-prime correlation

After solving for $E$ in the smooth weight, double Poisson in $b,v$ gives
~~~math
 \frac{B V_0}{D'^2}
 \sum_{h,j\in\mathbb Z}\widehat W(hB/D',jV_0/D')\,
 S(h,jN\overline A;D'),
~~~
where $S$ is the ordinary Kloosterman sum. Derivatives of the scaled smooth function are bounded (a fixed dyadic/angular partition is sufficient), so the frequencies can be truncated at $H=N^{\epsilon'}D'/B,\ J=N^{\epsilon'}D'/V_0$, with an arbitrary small fixed $\epsilon'$ and negligible tails. The zero-zero mode was subtracted above. The two axes reduce to Ramanujan sums; $\sum_{1\le |h|\le H}|c_{D'}(h)|\ll H\tau(D')$ and similarly for $j$. At the base exponents the larger summed axis is $N^{.716+o(1)}$.

At the base box the frequency lengths have exponents $.236,.0335$. In all the retained narrow boxes $H<d$ and $J<\min(p,d)$. For a fixed nonzero $j$, normalize the two prime Kloosterman factors. The $d$ component then has form $K_d(c h)$ with a unit $c\bmod d$,
~~~math
 K_d(n)=d^{-1/2}\sum_{x\bmod d}^{*} e_d(x+n/x).
~~~
Group $h$ modulo $p$. The other CRT factor is constant in a group and bounded after normalization. Cauchy across the residue classes followed by opening the square gives
~~~math
 \left|\sum_{h} f(h) K_{D'}(j;h)\right|^2
 \ll N^{o(1)}(p H+H\sqrt d).
~~~
Here $K_{D'}(j;h)$ denotes the product of the two normalized prime factors , and $f$ is a smooth dyadic weight of bounded variation up to $N^{o(1)}$. The diagonal costs $pH$. Off-diagonal shifts $s$ are nonzero multiples of $p$, with $|s|\ll H<d$, so there are $O(H/p)$ of them and they are all nonzero modulo $d$. For completeness the additive Fourier coefficient in $h$ of $K_d(c(h+s))\overline{K_d(ch)}$ is the sum over $x,y\ne0$ constrained by $c/x-c/y+t=0$, with remaining phase $x-y+cs/x$. For $t=0$ it is $-1$; for $t\ne0$ eliminate $y=cx/(c+tx)$. The rational phase $x-cx/(c+tx)+cs/x$ has simple poles at $0$ and $-c/t$, both nonremovable. The rational additive [Weil bound](https://msp.org/ant/2014/8-9/ant-v8-n9-p03-p.pdf#page=32) is $O(\sqrt d)$, uniformly in these units and shifts. Completion and partial summation therefore give $O(\sqrt d\log d)$ for an incomplete correlation; the interval and smooth weight may depend on the fixed $j$ and labels. Multiplying by the Cauchy factor $p$ gives the stated off-diagonal bound. This calculation includes $h$ divisible by either large prime. The frequency $j$ is automatically unit at both large primes.

## 3. Summed exponents and exact scope

At the base values, the Cauchy estimate on the normalized $h$ sum has exponent
~~~math
 \max\{(.170+.236)/2,\;(.350/2+.236)/2\}=.2055.
~~~
Restore the $\sqrt{pd}$ factor, sum over $j$, and multiply the Poisson factor and the $A,D'$ row counts. The mixed total exponent is
~~~math
 .2295+.520+.284+.4865-2(.520)+.0335+.260+.2055=.979.
~~~
For example all original exponent windows of half-width $10^{-5}$, the unit truncation at $10^{-5}$, and a Poisson margin $10^{-5}$ retain a strict margin below $1$. Together with the zero axes this is $o(\mathcal H_N)$ on the displayed centered term. Termwise Weil in the same box instead has exponent $1.0095$; the ordinary two-divisor AP criterion would require $.520<\frac23(.284+.4865)=.513666\ldots$. The previous one-free determinant wall at these sizes also does not cover this selected allocation.

The same inequalities give a narrower second example with left $(p,d,E)=(.192,.384,.424)$ and right $(a,b,u,v)=(.094,.375,.0445,.4865)$. Then $D$ has exponent $.576$, $H,J$ have exponents $.201,.0895$, and the normalized $h$ exponent is $.1965$. The mixed total exponent is $.998$, versus the ordinary two-divisor cutoff $(2/3)(.375+.4865)=.574333\ldots$. Fixed angular and auxiliary margins of size $10^{-6}$ suffice here. This is an application to that box, not a uniform level $.576$.

This is a genuine branch cancellation with the left literal primes retained and with its own exact reduced-class subtraction. Other short right placements and other left signed terms remain, so it supplies neither a whole-chamber cancellation nor the remaining global one-sided bound.

## 4. Three genuine modulus primes: further localized boxes

The same calibrated double Poisson admits a different left term: in the expansion of the largest original left prime retain a prescribed Möbius divisor $s$ which is itself a literal prime and leave $E$ free. Then the actual squarefree modulus is $D=psd$. No assertion is made for the other (in particular composite) choices of the Möbius divisor. There is no supplementary roughness mask on the free slots. In the proof above, replace the one-prime correlation estimate by [Irving, Lemma 4.1](https://arxiv.org/pdf/1403.8031#page=11), the two-stage bound for a sum of Kloosterman values along an interval modulo a squarefree product. For a nonzero unit $j$ exchange the two Kloosterman arguments to write the sum as $S(c,h;D)$ with $(c,D)=1$. The lemma applies to arbitrary partial intervals by taking their intersections with the length-$K$ blocks and expressing each piece as a difference of prefixes. Take $K\asymp H$, with the factors $q_2=p,q_1=s$ each below $K$, and $q_0=d$. Partial summation inserts the smooth Fourier multiplier. After dividing out the $\sqrt D$ normalization, the four bounds on the $h$ sum are
~~~math
 H^{1/2}p^{1/2},\quad H^{3/4}s^{1/4},\quad
 H^{3/4}d^{1/8},\quad H d^{-1/8},
~~~
up to $N^\epsilon$ for any fixed $\epsilon>0$. These are the $l=2$ terms of that lemma; the choice does not require a global smooth-modulus hypothesis. A nonzero frequency $j$ or $h$ sharing a large core prime has a power saving by counting its multiples; the worst Weil loss is a square root of a common prime only when both frequencies share it. Hence each nonunit class in the boxes below costs no more than the raw termwise Weil bound times $N^{-\min(\log_N p,\log_N s,\log_N d)/2+o(1)}$. Axis terms are treated exactly as above. In the unit-$j$ row one may apply Irving to the full $h$ interval; if the unit-$h$ part is isolated, the just-estimated nonunits may be subtracted.

Here are exact base exponents for three **specified** left-right placements:
~~~text
 left actual (p,d,sE)       keep (s,E)       right free (a,b,u,v)
 (.179,.331,.490)           (.090,.400)      (.0595,.4095,.0442,.4868)
 (.172,.338,.490)           (.115,.375)      (.0189,.4501,.0442,.4868)
 (.1676,.3329,.4995)         (.136,.3635)     (.00125,.46775,.0442,.4868)
~~~
The actual right exponent pairs are $(.469,.531)$ in every row. Their left modulus exponents are respectively $.600,.625,.6365$. The $(H,J)$ exponent pairs are $(.1905,.1132)$, $(.1749,.1382)$ and $(.16875,.1497)$. Restoring the Poisson prefactor, the $\sqrt D$ normalization and the four exterior label counts gives respectively
~~~text
 raw termwise Weil          two-stage Irving       ordinary d2 AP cutoff
 1.003700                   .997950                .597533...
 1.000600                   .999150                .624600
 1.000200                   .999625                .636366...
~~~
The aggregate exponent is $1-\frac12\log_N D+\log_N J$ plus the largest of the four normalized $h$ exponents. The rightmost column is $\frac23\log_N(BV_0)$ for the two free companions. The root-size requirements and the strict inequalities all persist on sufficiently narrow fixed boxes (for example widths and all exponent losses much less than $10^{-6}$ in the last row). These are actual selectable signed branch ranges with the same unit mean calibration, **not** a uniform distribution theorem at level $.6365$ and not a cancellation of the full literal chamber.

## 5. The third modulus block can be an arbitrary squarefree Möbius label

In the placements of section 4, the divisor $s$ may be any squarefree integer in its stated dyadic cell. It need not be prime; no lower bound on its individual prime factors is imposed. We still keep exactly the stated arithmetic branch without an extra roughness mask on the free left variable $E$. The true primes $p,d$ cannot divide $s$ by size. Thus $Q=pd\,s$ is squarefree, and [Irving, Lemma 4.1](https://arxiv.org/pdf/1403.8031#page=11) applies to the three factors $q_2=p,q_1=s,q_0=d$; the lemma's total modulus hypothesis requires squarefreeness, not primality of the three factors.

Here is the nonunit-frequency estimate that permits small primes in $s$. Work after the same actual right unit mask and residue calibration, with $(A,Q)=(N,Q)=1$. On the axes use the same summed Ramanujan bounds as before. For any other $j$, let $g=(j,Q)$ and $g_i=(g,q_i)$. At each prime dividing $g$ one argument of the Kloosterman sum is zero. CRT therefore writes the kernel as $c_g(h)$ times a Kloosterman sum of modulus $Q'=Q/g$, with fixed second argument a unit (the harmless local rescalings are units). Expand the exact $c_g(h)=\sum_{f\mid(g,h)} f\mu(g/f)$. For each divisor $f\mid g$ set $h=f h'$, absorb the unit rescaling $f$ into the remaining Kloosterman arguments, and bound the smooth weighted interval of length $K\asymp H/f$. A term with $f$ larger than the nonzero $h$ cutoff is empty. The needed $K\le Q'$ holds because $g\le |j|\ll J$ and $HJ\ll Q$ on these boxes (indeed $BV_0\gg Q$). Constant-factor interval endpoints are harmless.

Write a typical unnormalized Irving bound at the original lengths as $\sqrt Q\,H^a\prod q_i^{b_i}$, ignoring the arbitrary tiny exponent loss. The four tuples $(a,\mathbf b)$ are read off from section 4: $a=1/2,3/4,3/4,1$, with respectively one nonzero $b_i=1/2,1/4,1/8,-1/8$. If a reduced factor $q'_1$ or $q'_2$ exceeds $K$, its associated positive term already bounds the trivial $K$-length normalized sum, so the differencing hypothesis introduces no gap. For fixed $g$ there are $O(J/g)$ possible $j$. Relative to the original term times $J$, the bound after the Ramanujan expansion and the shortened Irving interval therefore acquires the factor
~~~math
 f^{1-a}g^{-3/2}\prod_i g_i^{-b_i}.
~~~
It is at most 1 in all four cases, since $f\le g$ (in the last case the sole increasing factor is $g_0^{1/8}$). The divisor choices for $g,f$ cost $N^{o(1)}$. All shifts of the shorter Fourier weight are handled by ordinary partial summation on the same interval. This proves the same exponent estimates of section 4 uniformly over arbitrary squarefree $s$ in those boxes, even with many small prime factors.

For example, at modulus exponent $.6365$, a real Möbius label with two distinct prime exponents $.060,.076$ (coefficient $+1$) is included, as are other squarefree decompositions. The aggregate exponent is still $.999625$ at the base parameters. The bound is on this specified expansion term with its own mean, not on the full literal chamber or a general distribution exponent. No conclusion about additional rough/square-divisor masks on $E$ is needed here.

## 6. Four-factor Irving partition on an actual selected branch

The same frequency argument works for Irving's finite number of differencing stages. For squarefree $Q=q_0q_1\cdots q_l$, the normalized interval terms in Lemma 4.1 are $H^{1-2^{-r}}q_{l-r+1}^{2^{-r}}$ ($1\le r\le l$), $H^{1-2^{-l}}q_0^{2^{-(l+1)}}$, and $Hq_0^{-2^{-(l+1)}}$. On the nonzero axes or when $g=(j,Q)>1$, use the same Ramanujan decomposition from section 5. In the unnormalized version the $f/g$ factor from opening Ramanujan and counting $j$ multiples, times the quotient of the $\sqrt Q$ factors, is $f/g^{3/2}$. Each $H^a\prod q_i^{b_i}$ then gains $f^{-a}\prod g_i^{-b_i}$. All products are at most 1, including the sole negative exponent on $q_0$, since $f\le g$. Thus the same interval bounds control the aggregate without a minimum prime size. The condition $HJ<Q$ and the trivial fallback when a differencing block exceeds the shortened interval work as in section 5.

There is a real selected branch with left actual prime exponents $(p,d,e)=(.1583,.3701,.4716)$. Expand both $d=x\,y'$ and $e=sE$ by $\Lambda=\mu*\log$. Take the exponent choices
~~~text
 p       x       y'       s       E
 .1583   .1433   .2268    .1134   .3582
~~~
with signed squarefree Möbius labels $x,s$ and the integer divisor companion $y'$ fixed in the modulus. Here restrict to the squarefree core, i.e. $p,x,s,y'$ pairwise coprime with $y'$ squarefree. Such a restriction is applied to this selected expansion term and its own mean, not to all companions. In particular $x,s$ need not be primes. Their sum of exponents with $p,y'$ is $.6418$. The right true semiprime has exponents $(.469,.531)$ and the right selected divisor placement is
~~~text
 a       b       u       v
 .00051  .46849  .04401  .48699 .
~~~
Use $q_0=y',q_1=s,q_2=x,q_3=p$, with left free $E$. At the displayed base sizes $H,J$ have exponents $.17331,.15481$, and the raw aggregate is $N^{1.00722}$ before differencing. The five savings from the three-stage estimate are
~~~math
 (.17331-.1583)/2,\quad
 (.17331-.1433)/4,\quad
 (.17331-.1134)/8,\quad
 (2\cdot.17331-.2268)/16,\quad .2268/16.
~~~
Their minimum is $.00748875$, so the summed exponent is $.99973125$. The squarefree and residue conditions, and unit-truncation and Fourier losses, are preserved under sufficiently small fixed width (for this example exponent errors much smaller than $10^{-6}$ suffice). The two original right factors are still on the doubly short placement, and the original left midpoint phase is $+2$. Calibration uses the same padded center and the exact AP mean of this very branch. This is not a uniform $.6418$ modulus theorem.

For orientation only, the corresponding two-stage method also reaches a concrete $.639$ placement if both left large prime flags are split: the left actual exponents are $(.1582,.3423,.4995)$, keep $x=.1643$, $y'=.1780$, $s=.1385$, $E=.3610$, and group $(q_0,q_1,q_2)=(y's,p,x)$ squarefree and pairwise coprime. With the same right placement the shortest relevant saving is $.003065$, giving $.999955$ at the base point. This narrower comparison requires correspondingly smaller fixed margins. Both examples concern specifically displayed branches and do not close the true fixed-even remainder.
