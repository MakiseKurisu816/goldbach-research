# A true long-signed mirror branch in the zero-core reduction

Research note · GPT and ZL · December 16, 2026

The [zero-intermediate-core reduction](fixed-even-zero-intermediate-core-reduction.md) leaves a genuine prime-exclusion problem. If one projects to even rank separately, the relevant mirror orientation has a signed **long** rough factor. This note deletes one actual family in that orientation, not the full zero-core remainder.

Use the same fixed even $N$ and normalization $\mathcal H_N=\mathfrak S(N)N/L^2$, with $L=\log N$. Let $z=N^\beta$ as in that reduction; the statement also holds for the enlarged subpower rough cutoff in its optional comparison. Write $\mu_z(w)=\mu(w)1_{P^-(w)>z}$. Work on the orientation $k=vw\in I$, with $v$ $z$-rough and $v\le N^{.18}$. The long factor $w$ carries $\mu_z(w)$. In this range the smoothed multiplier $G(\log_N w-t_0)$ is 1 for large $N$; retaining any of the endpoint weights of uniformly bounded variation makes no difference to the argument.

On the genuine right slim source, keep one or two original literal least prime factors with product $R\le N^{.40}$ and designate the largest original prime coordinate $q$ in a narrow fixed log-exponent cell. With $m=Rq=N-vw$, expand the normalized largest prime flag into its exact divisor-long part and its complementary part. If the lower exponent of the $q$ cell is $\sigma$, take the divisor-long part to be
~~~math
 \ell_q(q)=\sum_{\substack{d\mid q\\d\le q/T_q}}\mu(d),\qquad
 T_q=N^{\sigma-.001},
~~~ 
with cell width at most $.001$. The offset makes every relevant divisor prefix $q/T_q\ge N^{.001}$ and $d\le N^{.002}$. The decomposition of the normalized prime flag into $\ell_q$ plus its difference is exact after the usual negligible prime-power correction. Keeping the right radial weight, clips, and the genuine right unit convention, **the actual uncentered long contribution in this family is $o(\mathcal H_N)$**. This is not an estimate for the complementary right short term. The fixed exponents can be varied with strict margins whenever twice the modulus exponent plus the short left exponent is below 1.

## 1. Absolute distribution for the signed rough left factor

For fixed polynomial scale $X\ge N^{.81}$ and the present $\beta$, the sequence $\mu_z(n)$ on $n\asymp X$ has arbitrary log-saving absolute reduced-class discrepancy from its own unit mean at moduli $q'\le N^{.403}$. Bounded divisor weights, maximum endpoints and the unit mask relative to $N$ are allowed. Here is the adaptation of the [large-sieve product proof](fixed-even-midpoint-parity-reduction.md); no cancellation from a conjecture on Möbius twists is assumed.

Write a squarefree rough $n=b p$ using its unique largest literal prime $p$. For $b=1$, use ordinary prime BV (with the sign $-1$). For $b>1$ the sign is $-\mu(b)$ and both variable scales are at least $z=N^{\Omega(1/V)}$ for the cutoffs in question. On separated boxes apply the usual primitive-conductor large sieve to the two variables: for literal prime scale $U_1$, companion scale $U_2$, $U_1U_2\asymp X$ and conductors $S\asymp R_0$, the dyadic bound, up to fixed log factors and the harmonic imprimitive sum, is
~~~math
 \sqrt X\bigl(R_0+\sqrt{U_1}+\sqrt{U_2}+\sqrt X/R_0\bigr).
~~~
For $R_0\ge L^B$ each term gives arbitrary log savings after choosing $B$ large: $N^{.403}<\sqrt X$ by a fixed power gap, and both component scales exceed $z$. For small conductors, the literal prime variable supplies Siegel–Walfisz; deleting at most $O(L)$ primes from each unit mask is negligible because that prime scale exceeds $z$.

For separation of the largest-prime condition, use log-fine relative bins of width $L^{-K}$. The interior boxes have $P^+(b)$ below the bin of $p$. Boundary boxes in which $P^+(b)=p'$ lies in that same bin have a positive separated envelope, by marking a literal $p'$ in $b$. Its total mass is $O(X L^{-K}\operatorname{poly}(L))$: bound the complementary factor by $X/(p p')$ and use prime harmonic PNT on the bin of $p'$. Run the same absolute BV estimate on these positive boxes, so the boundary treatment does not multiply an uncontrolled error by the number of moduli. Handle endpoint grid collars by ordinary integer counts in each residue and fixed divisor-power multiplicity. The extra factors and the weighted tails are only fixed log powers, and $K$ can be taken arbitrarily large. This proves the claimed signed rough BV from one literal prime and bounded companion coefficients. In particular the argument does not require a fixed number of prime factors in $b$.

## 2. Whole long branch at the exact same residue

Fix $v,R,d$ in the right-long term. If $(v,Rd)>1$ there is no actual congruence after the true unit requirements; retain the exact restriction $(v,Rd)=1$. The congruence is
~~~math
 w\equiv N\overline v\pmod{Rd}.
~~~
Right purity requires $(R d,N)=1$ and $(w,N)=1$, since $k=vw$ is unit to $N$ on these rows. This last unit mask may be kept in the signed BV sequence. For fixed $v$, the modulus $Rd\le N^{.402}$, with bounded divisor-power label multiplicity, and $w\asymp X=N/v\ge N^{.82}$. Thus the preceding estimate compares the actual progression to its exact unit mean with arbitrary log-saving error, including the interval endpoints from $q=(N-vw)/R$ and $q\ge dT_q$. The weight on the right angular cell is of bounded variation after freezing $R$, and the same maximal-endpoint argument applies. Summing the resulting errors over $v$ costs at most the ordinary harmonic sum.

In the unit mean one may drop $(w,Rd)=1$ at an arbitrarily log-small cost: a prime of $Rd$ that divides $w$ is at least $z$, and the count of these exceptions is $O(XL/z)$ uniformly in the modulus. The harmonic sum over the moduli with its divisor weights costs only fixed powers of $L$. Keep $(w,N)=1$ in the mean; it does not depend on $d$.

No actual prime in $R$ can divide $d$, by the literal lower exponent $.115$ versus $.002$. Hence $\varphi(Rd)=\varphi(R)\varphi(d)$. Holding $v,R,w$ in the scalar mean, the remaining signed $d$ prefix is
~~~math
 \sum_{\substack{d\le q(w)/T_q\\(d,Nv)=1}}\frac{\mu(d)}{\varphi(d)},\qquad
 q(w)=(N-vw)/R .
~~~
This is $O_A(L^{-A})$ uniformly on the retained polynomial prefix range. One way to see the uniformity is the argument with $\zeta(1+s)^{-1}$ in the [midpoint reduction](fixed-even-midpoint-parity-reduction.md): factor the Dirichlet series of $\mu(d)1_{(d,M)=1}/\varphi(d)$ with $M=Nv\le N^{1.18}$. The local correction has polylogarithmic absolute norm on $\operatorname{Re}s=0$ and subpower norm at $s=-1/4$, uniformly over such $M$. Convolution with $\mu(n)/n$, splitting the correction coefficients at the square root of the prefix and using Möbius PNT on the short half, gives the claim. This treatment preserves all exclusions on $d$ even when a small factor of $v$ divides it. If $(R,v)>1$ the entire row was already excluded; no lost coprime rows are reinserted.

The remaining literal $R$ harmonic sum is bounded by fixed log powers, and $\sum_v X$ costs at most another harmonic factor; the signed scalar prefix therefore makes the total $o(\mathcal H_N)$. No auxiliary right roughness mask on the free variable is needed for this branch. Right prime powers incurred by substituting the normalized prime input are negligible on the original polynomial angular scales.

This is an actual mirror **long-right subbranch** estimate. It works with the full true one- or two-prime background $R$ in the indicated range and no factorable-modulus condition on the long signed $w$. The right-short placements and the rest of the mirror orientation remain. Even if the full mirror were eventually controlled, the odd zero-core prime-exclusion benchmark in the combined problem would still have to be addressed.

## 3. The free-slot threshold can be separated from the right angular cell

In fact one need not take the right free cutoff so close to the actual $q$ cell or keep every $d$ below the first literal prime. Here is the uniformly larger parameter range. Let $v\le N^{a_0}$, and let $s_{\min}$ be the lower exponent in the actual largest right prime cell. Take any fixed $\tau$ with
~~~math
 \tfrac12+\tfrac12 a_0<\tau<s_{\min}
~~~
with strict margins, and define the right long component by $T_q=N^\tau$. The signed rough BV proof in section 1 works up to any fixed-power gap below $\sqrt X$, with $X\asymp N/v$. The exact modulus support now satisfies
~~~math
 Rd\le Rq/N^\tau\le N^{1-\tau}
       <N^{(1-a_0)/2}\le\sqrt{N/v}.
~~~
Even if the modulus itself is allowed outside this inequality in the formal principal scalar sum, that inequality is forced at every supported radial point by the same condition $d\le q(w)/T_q$. Thus interval endpoints still separate as before. The modulus comparison remains valid for the full literal one- or two-prime background $R$ in this range.

If $d$ and $R$ share a prime, use
$1/\varphi(Rd)=[1/\varphi(R)\varphi(d)]\prod_{p\mid(d,R)}(1-1/p)$
rather than exact factorization. Replacing this product by 1 in the principal scalar prefix costs at most $L^C\sum_{p\mid R}1/p$ times its common $1/\varphi(R)$ factor: bound the harmonic $d$ sum absolutely. Every true prime factor of $R$ exceeds $N^{.115}$, hence this cost is power-small. The same uniform signed prefix over $(d,Nv)=1$ gives arbitrary log savings since $q(w)/T_q\ge N^{s_{\min}-\tau}$. All congruence and unit restrictions of section 2 still apply. For example, in the range $v\le N^{.18}$ and largest right exponent at least $.600$, the proof covers the entire long component with free cutoff exponent $.592$, without requiring any upper bound on the size of the particular retained long divisor beyond $d\le q/T_q$. This is still a right-long estimate only.
