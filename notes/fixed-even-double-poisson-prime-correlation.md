# Double Poisson and one-prime correlation on a true short-pair branch

Research note · GPT and ZL · December 16, 2026

This is a fixed-even $N$ branch estimate, not an upper on the complete centered remainder. Retain true, independently marked left primes $p,d$, in exponent windows about $(.170,.350)$. The remaining left coordinate has exponent about $.480$. The true right semiprime angular source has original exponents about $(.469,.531)$, so its slim clip weight is 1. Use smooth tightly supported dyads and a fixed central radial window. The result below removes a specified signed expansion term, centered by **its own** reduced-class mean; other terms of the expansion are not removed.

To name the term without assuming any new identity, expand each true prime input via $\Lambda(n)=\sum_{s\mid n}\mu(s)\log(n/s)$ and divide by $\log n$. Prime powers make a power-small error in these original polynomial-size angular windows, by counting literal tuples. On the left take the divisor-1 term in the remaining coordinate, leaving the integer $E$. On the right keep the term from the divisor boxes $a,u$ in $r=ab$ and $q=uv$, with exponents
~~~math
 (a,b,u,v)=(.185,.284,.0445,.4865).
~~~
The two companions $b,v$ are free integer variables with smooth logarithmic weights; $a,u$ carry the fixed Möbius coefficients in each row. This description works also if compatible subpower roughness constraints are inserted in the free slots. In the usual short-part organization of the right inputs, the free-slot exponents $.284$ and $.4865$ are below cutoff exponents $.4685$ for $r$ and $.487$ for $q$; the displayed term is in the doubly short geometry. No step treats $b,v$ as true primes in a purported free-variable estimate. On the actual true left rank-three geometry one has $p<d<e<pd$, hence midpoint phase $+2$; this constant is harmless.

## 1. Matched congruence mean

Write $D=pd$ and $A_0=au$. For the displayed term the exact equation is $DE+A_0bv=N$. If using extra free-slot roughness, the elementary Bonferroni expansion at cutoff $\exp(L/(\log L)^3)$ and order $C\log L$ gives divisor labels $N^{o(1)}$ in size and number. The witnesses discarded by this truncation have harmonic mass smaller than any fixed log power, by the factorial bound on their reciprocal prime mass. Their absolute contribution can be bounded by counting original tuple products and using ordinary divisor moments for the opposite arm; in the mean, use the harmonic divisor bound over the left moduli. Squarefree masks, when desired, are treated by truncating square divisors at a fixed log power. Keep unit conditions on the right exactly, or truncate expansions of $(b v,N)=1$ at $N^\epsilon$ with $\epsilon$ a sufficiently small fixed positive number; the total loss is $N^{1-\epsilon+o(1)}$ by counting multiples of omitted divisors and using fixed divisor moments. Absorb these frozen factors into $A$ and the left free mask into $D'=pdw$. Here $w=N^{o(1)}$, $(w,pd)=1$, and the scaled $A,B,V_0$ lengths differ by $O(\epsilon)+o(1)$ in the exponents from $.2295,.284,.4865$. Factors not on the true literal prime marks are divisor-bounded.

The means can be calibrated before splitting the right input. On unit left moduli the centered physical polynomial represents the reduced-class density $1/\varphi(D')$ in aggregate, not at a truncated nonunit progression. One exact way to handle nonunits here is to use the padded polynomial
~~~math
 R^*(m)=\frac{N}{\varphi(N)}1_{(m,N)=1}
 \sum_{\substack{\ell\le Y\\(\ell,N)=1}}\frac{\mu(\ell)c_\ell(m)}{\varphi(\ell)}.
~~~
It has the same calibrated continuous mean as the original $R_Y$, including on the prime source. Indeed
$(N/\varphi(N))1_{(m,N)=1}=\sum_{g\mid\operatorname{rad}(N)}\mu(g)c_g(m)/\varphi(g)$. CRT writes the padded model as the double denominator $g\ell$. On a unit modulus a retained $g>1$ is nonresonant; large $g>N^\epsilon$ are negligible in aggregate since $\sum_{m\le N}|c_g(m)|\le N\tau(g)$ and the factors are divisor bounded. The geometric remainder from $g\le N^\epsilon$ is power-small here for $D'\le N^{.521}$ and $Y=e^{(\log\log N)^3}$ (even a small fixed-power cutoff would suffice). The $g=1$ resonance has complete coefficient $D'/\varphi(D')$ before its progression normalization $1/D'$. The omitted $\ell>Y$ are negligible after harmonic summation over multiples, as in the [cutoff recalibration](fixed-even-growing-rank-midpoint-deletion.md). Nonunit $D'$ have exact zero for $R^*$ and the true right unit source. The raw polynomial has that zero only after the corresponding complete-resonance comparison. This verifies the same center and the legitimacy of discarding nonunit left moduli in the displayed branch.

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
Group $h$ modulo $p w$. The other CRT factors are constant in a group and bounded by $N^{o(1)}$ after normalization and a trivial bound on $w$. Cauchy across the residue classes followed by opening the square gives
~~~math
 \left|\sum_{h} f(h) K_{D'}(j;h)\right|^2
 \ll N^{o(1)}(p H+H\sqrt d).
~~~
Here $K_{D'}(j;h)$ denotes the product of the two normalized prime factors and the harmless $w$ factor, and $f$ is a smooth dyadic weight of bounded variation up to $N^{o(1)}$. The diagonal costs $pH$. Off-diagonal shifts $s$ are nonzero multiples of $pw$, with $|s|\ll H<d$, so there are $O(H/(pw))$ of them and they are all nonzero modulo $d$. For completeness the additive Fourier coefficient in $h$ of $K_d(c(h+s))\overline{K_d(ch)}$ is the sum over $x,y\ne0$ constrained by $c/x-c/y+t=0$, with remaining phase $x-y+cs/x$. For $t=0$ it is $-1$; for $t\ne0$ eliminate $y=cx/(c+tx)$. The rational phase $x-cx/(c+tx)+cs/x$ has simple poles at $0$ and $-c/t$, both nonremovable. The rational additive [Weil bound](https://msp.org/ant/2014/8-9/ant-v8-n9-p03-p.pdf#page=32) is $O(\sqrt d)$, uniformly in these units and shifts. Completion and partial summation therefore give $O(\sqrt d\log d)$ for an incomplete correlation; the interval and smooth weight may depend on the fixed $j$ and labels. Multiplying by the Cauchy factor $pw$ gives the stated off-diagonal bound. This calculation includes $h$ divisible by either large prime. The frequency $j$ is automatically unit at both large primes; possible nonunit behavior in $w$ is paid for trivially.

## 3. Summed exponents and exact scope

At the base values, the Cauchy estimate on the normalized $h$ sum has exponent
~~~math
 \max\{(.170+.236)/2,\;(.350/2+.236)/2\}=.2055.
~~~
Restore the $\sqrt{pd}$ factor, sum over $j$, and multiply the Poisson factor and the $A,D'$ row counts. The mixed total exponent is
~~~math
 .2295+.520+.284+.4865-2(.520)+.0335+.260+.2055=.979.
~~~
For example all original exponent windows of half-width $10^{-5}$, the unit truncation at $10^{-5}$, and a Poisson margin $10^{-5}$ retain a strict margin below $1$ (all small rough/squarefree labels are subpower). Together with the zero axes this is $o(\mathcal H_N)$ on the displayed centered term. Termwise Weil in the same box instead has exponent $1.0095$; the ordinary two-divisor AP criterion would require $.520<\frac23(.284+.4865)=.513666\ldots$. The previous one-free determinant wall at these sizes also does not cover this selected allocation.

The same inequalities give a narrower second example with left $(p,d,E)=(.192,.384,.424)$ and right $(a,b,u,v)=(.094,.375,.0445,.4865)$. Then $D$ has exponent $.576$, $H,J$ have exponents $.201,.0895$, and the normalized $h$ exponent is $.1965$. The mixed total exponent is $.998$, versus the ordinary two-divisor cutoff $(2/3)(.375+.4865)=.574333\ldots$. Fixed angular and auxiliary margins of size $10^{-6}$ suffice here. This is an application to that box, not a uniform level $.576$.

This is a genuine branch cancellation with the left literal primes retained and with its own exact reduced-class subtraction. Other short right placements and other left signed terms remain, so it supplies neither a whole-chamber cancellation nor the remaining global one-sided bound.
