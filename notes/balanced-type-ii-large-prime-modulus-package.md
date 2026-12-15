# Regrouping all completed moduli carrying a large right prime

GPT and ZL · Research note

A right completed modulus which is itself prime is outside the factor-transfer approach. One can, however, treat it together with **all** completed moduli carrying the same large prime. On this complete physical package the right Type II weight collapses exactly to a semiprime weight, and its old zero modes sum to the ordinary unit-progression center for the smaller prime. This is a reduction, not a bound on the resulting signed correlation.

## 1. Exact lattice identity

In the reflected [Vaughan Type II sum](balanced-two-sided-type-ii.md), put
~~~math
    R(m)=\sum_{\substack{u\mid m\\u>V}}\mu(u)g(m/u),
    \qquad
    g(z)=\sum_{\substack{q\mid z\\q>U}}\Lambda(q).
~~~
Keep an actual large prime $p>\sqrt N$ on the right, with $m=pv\le N$, and take the term **package** consisting of all right signed labels $u$ divisible by $p$. Equivalently, after the small log-divisor expansion, keep all completed labels $b=u f$ divisible by $p$, since $f\le U<p$. A polynomial range for $p$ may be chosen, and a smooth restriction on $v=m/p$ can be imposed; do not impose a sharp cut that drops some of the other divisors inside this package. Assume $p>V$. Since $p$ occurs once, these labels are exactly $u=p s$ for $s\mid v$, and all are legal. Their contribution equals
~~~math
   -\sum_{s\mid v}\mu(s)g(v/s)
      =-\big(\mu*1*(\Lambda\,1_{>U})\big)(v)
      =-\Lambda(v)1_{v>U}.
~~~
So the original right prime completed denominator $b=p$ and its composite companions $b=p s f$ are not independent obstructions. On their union, the physical right expression is supported on $p$ times a prime power, apart from this exact sign and logarithmic weight. The corresponding primitive masks, the actual least-prime row on the left, and radial weights independent of $s,f$ are unchanged. This identity is before Poisson or any Fourier-conductor projection.

## 2. Match the explicit original zero modes

Fix the left completed modulus $a$ (containing the literal row prime), a legitimate $p$ coprime to $aN$, and a central radial point $w$ with $m=N-w=pv$. The left primitive divisor is $h\mid N$ as in the [original completion](balanced-type-ii-completed-nonzero-modes.md). Take $v/U>N^\delta$ for fixed $\delta>0$. This holds, for example, when $p$ has exponent $.60$, $v$ exponent $.40$, and the short cutoff is taken as in the balanced construction. Write $K=aN$. After grouping the right labels, the harmonic coefficient on the old zero modes, apart from the common $1/(a p h)$ and the original radial weight, is
~~~math
   -\sum_{\substack{s\le v/U\\(s,K)=1}}\frac{\mu(s)}s
       \left(\log v-\log s
             -\sum_{\substack{f\le U\\(f,K)=1}}\frac{\Lambda(f)}f\right).
~~~
Indeed the right long-variable requirement is $v/s>U$, before dividing off $f$. On this range all $f\le U$ fit, and the original denominator factor $p s f$ gives the separate weight $1/f$. Replacing strict by non-strict endpoints here changes the harmonic coefficient by a power-small amount. The remaining smooth factors (including the full-integer logarithmic divisions and any left log branch) do not depend on $s,f$.

By the uniform coprime harmonic evaluations in [the Type II reduction](balanced-two-sided-type-ii.md), the two sums of $\mu(s)/s$ and $\mu(s)\log s/s$ at polynomial cutoff are $O((\log N)^{-A_0})$ and $-A(K)+O((\log N)^{-A_0})$, respectively, for arbitrarily large fixed $A_0$, where $A(K)=\prod_{\ell\mid K}(1-1/\ell)^{-1}$. Thus the displayed coefficient is $-A(K)$ with arbitrarily small logarithmic error. After summing primitive $h$ with coefficient $\mu(h)$, use
~~~math
 \sum_{h\mid N}\frac{\mu(h)}h=\frac1{A(N)},\qquad
 \frac{A(aN)}{a A(N)}=\frac1{\varphi(a)}\quad ((a,N)=1).
~~~
The summed original zero mode is therefore
~~~math
                 -\frac1{p\varphi(a)}\int G(w)\,dw
~~~
up to negligible logarithmic errors after the harmonic label sums. Here $G$ denotes the original smooth radial weight, including any fixed cutoff on $p,v$. A primitive tail can be truncated as before, or kept in this harmonic formula; proper prime powers may be retained in the exact arithmetic term. The last integral is exactly the model for the smaller prime in the unit progression
~~~math
                         v\equiv N\bar p\pmod a ,
~~~
using the change of variables $w=N-pv$.

Thus, after centering, the large-prime package can be attacked as a single fixed-target shifted semiprime correlation with its explicit center, instead of treating the lone prime modulus and every multiple separately. In the $.60$ example the smaller variable has exponent $.40$, whereas the left progression modulus can have exponent $.60$. No known input in the preceding estimates supplies the required signed estimate at those scales. Also the regrouping cannot be combined additively with already removed constituent boxes without first checking overlap.

## 3. Peel a second Type I term in the large prime without changing target

In a smooth rectangular dyadic package let $p\asymp P$, $v\asymp V_1$, with $P V_1\asymp N$, $P>N^{1/2+\epsilon}$, and $v>U$ by a power. Suppose the left completed labels are $a=rde$ in a fixed-margin box with $a\le N^{1-\epsilon}$ and that the primitive conditions and smooth central weights are as above. Choose $Z=N^\xi$ with $\xi>0$ and $V_1Z^2<N^{1/2-\epsilon'}$. Then, in the genuine centered row norm, the package can be replaced by the uncentered primitive lattice with the right weight
~~~math
             -\frac{\Lambda(v) R_Z(p)}{\log p},\qquad
 R_Z(p)=\sum_{\substack{d j=p\\d>Z}}\mu(d)
                    \sum_{\substack{e\mid j\\e>Z}}\Lambda(e).
~~~
Here the symbol $p$ in the replacement ranges over integers in the original prime dyad. The residual is an actual three-variable correlation on the right, with $v$ and both of the large-variable factors of $p$ still present. There is no claim that this residual is small.

First replace the large prime indicator by $\Lambda(p)/\log p$. Proper powers in the dyad have total number $P^{1/2+o(1)}$. After fixing $p,v$ with nonzero central weight, each genuine row prime divides $N-pv\ne0$ and the other arithmetic labels have divisor-bounded multiplicity. Hence the power-pair error has summed absolute rows $\ll V_1P^{1/2}N^{o(1)}=N^{1+o(1)}P^{-1/2}$. Each absolute row is $\ll (N/r)N^{o(1)}$ by the single-divisor bound on a fixed physical row point. These two estimates give a power saving in the weighted square norm.

Use the [exact Vaughan expansion](balanced-two-sided-type-ii.md) $\Lambda(p)=T_Z(p)+R_Z(p)$, where
~~~math
 T_Z=\mu_{\le Z}*\log-\mu_{\le Z}*\Lambda_{\le Z}*1 .
~~~
In the physical Type I terms reopen $p=c y$ with $c\le Z$ or $c=d f\le Z^2$, respectively. The new right completed modulus is $v c\ll V_1Z^2$, and $y$ is an independent smooth summation variable after the logarithms and dyadic endpoints are put in the weight. The coefficient on $v c$ is divisor-bounded up to logarithms, with the actual $\Lambda(v)$ included. The long modulus $rde$ still factors into the genuine row prime and $de$. The [short-modulus character estimate](balanced-type-ii-short-modulus-character-sieve.md) therefore makes the **nonzero modes** of these Type I terms power-small in the actual row norm. For smooth weights originally depending on $p,v$, substitute $p=c y$ and, at fixed radial point, $p=(N-w)/v$. Logs such as $\log y=\log p-\log c$ separate exactly. Smooth cutoffs and factors depending separately on $c,v$ can be expanded on their scaled log dyads with rapidly decaying coefficients; phases of $\log c,\log v$ are absorbed into their bounded sequences before regrouping $vc$. The remaining amplitude has the scaled derivatives used by the short-modulus proof. Thus the regrouping does not require smoothness of a coefficient on a product of integers.

It remains to compare means. Fix $a$ and the radial point $w$, put $m=N-w$, and temporarily factor out all common left weights and signs. With $v$ frozen and $(v,aN)=1$, the explicit zero mode for $T_Z$ is the harmonic expression from [the two-sided Type II mean calculation](balanced-two-sided-type-ii.md#1-the-residual-has-zero-short-progression-main-term), with $K=aN$ and the physical value $p=m/v$. Its three terms are $\log p\,S_0(K)$, $-S_1(K)$, and $-S_0(K)\sum_{f\le Z,(f,K)=1}\Lambda(f)/f$. The same primitive factor $1/A(N)$ yields density $1/\varphi(a)$ after the evaluation, with arbitrarily small logarithmic error. Including $dp=-dw/v$ in absolute value and the smooth weight $F(p,v)$ (which can include the common $w$ dependence), the Type I zero mode at $w$ is therefore
~~~math
 -\frac1{\varphi(a)}
       \sum_{(v,aN)=1}\frac{\Lambda(v)}{v}
                 \frac{F(m/v,v)}{\log(m/v)} .
~~~
By contrast §2 expresses the old center at the same $w$ as
~~~math
 -\frac1{\varphi(a)}
       \sum_{\substack{p\ \mathrm{prime}\\(p,aN)=1}}\frac{F(p,m/p)}p .
~~~
By partial summation with the ordinary prime number theorem on polynomial-size smooth dyads, their harmonic sums agree up to $O_M(L^{-M})$ for any fixed $M$: the first is approximated by $\int F(m/v,v)\,dv/[v\log(m/v)]$, the second by $\int F(p,m/p)\,dp/[p\log p]$, and these are identical by $pv=m$. Removing prime or prime-power divisors of $aN$ from the sums costs at most $N^{o(1)}/\min(P,V_1)$ on these dyads. The remaining left label sums are harmonic with fixed log-power costs, so the total center mismatch per row is $O_M((N/r)L^{-M})$. This proves the reduction without assuming prime equidistribution for modulus $a$.

At $a,P$ of exponent $.60$, $V_1$ of exponent $.40$, and $Z$ of exponent $.04$, the second Type I completion uses only moduli of exponent at most $.48$. This step does not depend on any smooth atom in the original prime package. It neither bounds the residual on the both-large core nor allows it to be added to earlier deletions of constituents of the package.

## 4. An asymmetric cutoff reaches the both-large switched moduli

Section 3 can remove substantially larger Möbius factors by using the centered Gram estimate where the switched modulus exceeds the square root. Keep polynomial cutoffs $D_0,F_0$ separately for Möbius and the short von Mangoldt factor:
~~~math
 T_{D_0,F_0}=\mu_{\le D_0}*\log-\mu_{\le D_0}*\Lambda_{\le F_0}*1,
 \qquad
 R_{D_0,F_0}=\mu_{>D_0}*1*\Lambda_{>F_0}.
~~~
Then $\Lambda=T_{D_0,F_0}+R_{D_0,F_0}$ for integers greater than $F_0$: expanding $\mu=\mu_{\le D_0}+\mu_{>D_0}$ and $\Lambda=\Lambda_{\le F_0}+\Lambda_{>F_0}$ in $\mu*\log$ leaves the correction $\Lambda_{\le F_0}$, which vanishes there. The two harmonic moments for $\mu$ are now taken at $D_0$; the separate sum over the short $\Lambda$ factor only multiplies $S_0(aN)$, still negligible. Thus the center match of §3 holds unchanged with these distinct cutoffs.

The switched completed modulus is $b=v c$, where $c=d\le D_0$ or $c=d f\le D_0 F_0$. Its coefficient after smooth separation is an arbitrary divisor-bounded sequence, as allowed in the [shared-factor Gram](balanced-type-ii-shared-factor-gram-spectral.md); the opposite shared label remains the actual row prime and the left cofactor is unchanged. Smooth majorants and the allowed truncation of the primitive index keep the same shape as in §3. In particular the Gram bound is applied only to the **nonzero** initial completion modes. The proof of that estimate uses no cancellation or special sign on the coefficient of $b$ and does not replace the mean just matched.

For $r,a,P,V_1$ with exponents $.41,.60,.60,.40$ respectively, take $D_0=N^{.180}$, $F_0=N^{.008}$. Up to small box reserves, the exponent $b_*=\log_N b$ is at most $.588$. Use the character estimate when $b_*\le .49$, and use the [relaxed fourth-moment Gram wall](balanced-type-ii-spectral-hecke-fourth-moment.md#5-allowing-the-powered-short-sequence-to-exceed-the-level) for $.49\le b_*\le .588$. On the latter interval $b_*$ is strictly above $.41$, $x+b_*\le .998$ and $a_*+2b_*\le1.776$, with $a_*=.60$ and $x=.41$. The last wall is, uniformly on the interval,
~~~math
  2(.60)+b_*/2-1-3(.41)/2
     +7/128+\tfrac14(.50-2(.19))
     +\tfrac12(.60-b_*)=-.0303125 .
~~~
All margins are strict, so the four incoming exponents and the auxiliary completion reserves may vary in sufficiently small neighborhoods. In particular the $b_*$ upper endpoint is not a boundary assertion.

Consequently, on these representative scales the entire centered large-prime package reduces to the primitive weight $-\Lambda(v)R_{D_0,F_0}(p)/\log p$, with the Möbius divisor strictly above $N^{.180}$. A character-sieve-only removal at $v$ exponent $.40$ could not reach even $.10$ on this divisor after paying the short factor. The gain here deals with actual switched moduli above the square root, without requiring an independent long smooth atom in the original package. The extended deletion replaces, rather than adds to, §3; no bound for the remaining signed three-variable sum is supplied.

## 5. At the opposite end, split a long Möbius factor on the primitive lattice

A short complementary factor can be used even if the corresponding long variable carries a Möbius coefficient rather than a smooth weight. Keep the setup of §4 and, in its residual, restrict by a smooth dyadic weight on $j=p/d$ to $j\le N^{.140}$. The restriction is imposed on the primitive convolution before completing, not on a frequency projection. On this part $d>N^{.46-o(1)}$ so the cut $d>D_0$ is automatic. Write $g(j)=\sum_{e\mid j,\ e>F_0}\Lambda(e)$. The physical weights on this part are $-\Lambda(v)g(j)\mu(d)/\log(dj)$ with $a z+v j d=N$.

For $Y=N^{.024}$, set $M_0=\mu_{\le Y}$ and $M_1=\mu_{>Y}$. The exact identity
~~~math
     \mu=2 M_0-M_0*M_0*1+M_1*M_1*1
~~~
follows by expanding $M_1=\mu-M_0$ and using $\mu*1=\delta_1$. The first term vanishes on the actual $d$ range. After opening the second term, $d=s_1s_2 u$ with $s_i\le Y$ and $u$ genuinely free; its switched completed modulus is $b=v j s_1s_2$. Its exponent is at most $.400+.140+2(.024)=.588$, so the two estimates and the strict margins of §4 remove its nonzero modes. The sequence on $b$ is divisor-bounded after grouping even though both $v$ and $j$ carry arithmetic weights. All smooth factors at fixed physical radial point use $p=(N-w)/v$ and $d=p/j$, so the dependence on $v,j$ separates on scaled log dyads exactly as in §3. Choose small box reserves so the scaled inequalities stay strict.

There is no new compensating mean for this term. At fixed left $a$, radial point $w$, and $v,j$ satisfying the unit masks, the zero mode has the common primitive factor from §2, the smooth factor from $p,d,v,j$, and the two harmonic sums
~~~math
    \sum_{\substack{s_1\le Y,\ s_2\le Y\\(s_1s_2,aN)=1}}
            \frac{\mu(s_1)\mu(s_2)}{s_1s_2}
        = S_0(aN)^2 .
~~~
No condition of being coprime to $v j$ is present between these right factors: the primitive lattice imposes coprimality only with the target and the opposite completed modulus. Repeated prime factors therefore do not change the product. The common smooth weights and the cut on $j$ are independent of $s_1,s_2$ in the radial integral. The uniform harmonic estimate, followed by the divisor-harmonic sums on the other labels, makes this mean smaller than $(N/r)L^{-M}$ per row for all fixed $M$.

It follows that on these dyads the actual part of the residual with short $j$ can be replaced by the primitive lattice
~~~math
       a z+v j s_1s_2 u=N,\qquad s_1,s_2>N^{.024},
~~~
carrying the two original Möbius signs $\mu(s_1)\mu(s_2)$ and the same factor $-\Lambda(v)g(j)/\log(j s_1s_2u)$. This replaces a long indivisible signed slot by a pair of genuinely nontrivial signed slots and a free variable; it is not a bound on their correlation. It does not affect the central complementary lengths $j>N^{.140}$ and does not by itself close the variance estimate.

## 6. Delete long free slots in the true two-sign residual

In the residue of §5, put a smooth dyadic localization on the free variable $u$, to $u\ge N^{.414}$ by a fixed power margin (in particular its dyad can have exponent $.414$). This whole localized **arithmetic contribution** is negligible in the true weighted row norm, even with both Möbius factors above $Y$. This claim is stronger than smallness of a nonzero-frequency projection of the long-slot subregion.

Indeed the switched modulus is now the genuine product
~~~math
                  b=v j s_1s_2=\frac{N-w}{u}\ll N^{.586}.
~~~
Choose smooth dyads on $v,j,s_1,s_2$ and on the long $u$, and keep the original central radial weight. The short-modulus and Gram estimates of §4 cover the entire switched range after the box reserves. All four factors can carry their arithmetic weights when regrouped into the single bounded-divisor coefficient on $b$; on the actual row $r$ the left coefficients are unchanged. A cutoff on $u$ is a smooth weight on the sampled free variable in this completion. Thus the nonzero completion modes of this localized lattice are negligible.

For the zero mode let $m=N-w$ at a fixed radial point, and fix the opposite completed label $a$ and the three labels $v,j,s_2$. The zero-mode harmonic sum over $s_1>Y$ is
~~~math
   \sum_{\substack{s_1>Y\\(s_1,aN)=1}}\frac{\mu(s_1)}{s_1}
         \,\varphi\!\left(s_1,\frac{m}{v j s_1 s_2}\right),
~~~
where $\varphi$ here denotes the scaled smooth dyadic test, not the totient. The remaining signs, weights and the factor $1/[a\,v j s_2 A(N)]$ are outside this sum. On the $s_1$ dyad the test has bounded variation as a function of $s_1$, uniformly in the frozen parameters. By partial summation, the harmonic Möbius bound at polynomial arguments at least $Y$ makes the displayed sum $O_M(L^{-M})$ for every fixed $M$. This is valid with either endpoint from the cut $s_1>Y$; it does not factor the product restriction $s_1s_2u=m/(vj)$ into independent cutoffs. The remaining divisor-harmonic sums recover the usual per-row error $(N/r)L^{-M}$ after increasing $M$. Consequently the zero and nonzero modes together prove the stated deletion for the physical row itself.

For instance, on the $\log_N j=.10$ dyad, the residue now requires $\log_N(s_1s_2)\ge .086-o(1)$ after removal of the long free slot, instead of the floor $.048$ supplied by the two short-label exclusions alone. This follows from $v j s_1s_2u\asymp N$ and $u<N^{.414}$ up to the smooth transition region. It excludes a true subregion while leaving the remaining signed terms, in particular the shorter-free-variable central region, without a useful upper bound.

## 7. Remove shorter free slots by sharing the smaller genuine prime factor

In §6 the literal row prime $r$ is the shared variable in the Gram. Instead, one may share the smaller prime-power factor $v$ by using the [opposite-factor Gram comparison](balanced-type-ii-opposite-factor-gram.md). This gives a genuine deletion between the literal first wall and the long-slot range of §6.

On a fixed physical dyadic box put $b=v c$ with $c=j s_1s_2$. The weight on $v$ contains $\Lambda(v)$, and the weight on $c$ is the divisor-bounded convolution in $j,s_1,s_2$. The factorization is independent in the expanded sum; it need not be unique in the integer $b$. Retain each weighted factorization. Freeze the short left divisor and the primitive index as in the opposite-factor comparison. At fixed radial coordinate, the dependent variables are $p=(N-w)/v$ and $u=(N-w)/(vc)$, with $d=p/j$. Smooth weights on these variables, the independent factors in $c$, and the left slots separate by Fourier inversion on scaled log boxes. Phases on the factors of $c$ are absorbed before forming its coefficient. Thus the comparison deals with the actual completed nonzero modes, while any zero mode is still the explicit original one. That zero is negligible by the harmonic partial summation of §6 for each smooth dyadic box, with no lower bound on the free-variable exponent other than having uniform scaled weight bounds.

Take $r,a,v$ at exponents $.410,.600,.399$, respectively. If the free-variable exponent is in $[.391,.414]$, then the switched right completed modulus exponent $\alpha=\log_N(vc)$ lies in $[.586,.609]$ up to box constants. In the moved orientation the shared exponent is $x=.399$, the opposite exponent is $\beta=.600$, and the two geometric walls satisfy
~~~math
                x+\beta=.999,\qquad \alpha+2\beta\le1.809 .
~~~
Use the relaxed fourth-moment exponent in the moved orientation, where $d_*=\alpha-x$. At its worst endpoint $\alpha=.609$, it evaluates to
~~~math
 2(.609)+.600/2-1-3(.399)/2+7/128
       +\tfrac14(.50-2(.210))+\tfrac12(.609-.600)
       =-.0013125 .
~~~
The exponent is increasing in $\alpha$ on the full indicated interval: the first linear term has slope $2$, and the only decreasing positive-part term can subtract slope at most $1/2$. All estimates thus have a strict reserve, including the common-modulus condition. For example the exponents $(v,j,s_1,s_2,u)=(.399,.100,.050,.060,.391)$ give a genuine eligible shape. There the literal shared row would have first-wall sum $.410+.609=1.019$, and §6 would not apply.

Combined with the long-slot removal in §6 (valid with this small change of $v$ as well, since it only uses the switched modulus and the left scales), the resulting two-sign residue restricted to these input neighborhoods need keep only free-variable exponents below $.391$, up to smooth partitions. This is not a result on the exact geometric boundary $v$ of exponent $.400$, nor on generic shorter free variables.

## 8. On the square-root wall, use the old free slot as the new shared label

Section 7 cannot share $v$ when its exponent is exactly $.400$ and the opposite modulus has exponent $.600$. On one representative part of that wall a further Type I removal is nevertheless possible. This time expand $\Lambda(v)$, not the large slot already expanded in §4. The point is to put the **old** free variable $u$ into the new completed modulus, then share $u$ rather than $v$ in the Gram.

In the two-sign residual of §5, take $a,v,u$ at exponents $.600,.400,.386$, with their original smooth dyadic weights and all primitive masks. Let $Z=N^{.001}$. Write $\Lambda(v)=T_Z(v)+R_Z(v)$ as in §3, which is exact here since $v>Z$. On the Type I branches write $v=\ell y$ with $\ell\le Z^2$ (including the logarithm branch with $\ell\le Z$). The primitive equation becomes
~~~math
                 a z+(u\, j s_1s_2\ell)y=N .
~~~
The only free variable on the right of this presentation is the genuinely smooth $y$. Since at fixed radial coordinate $y=(N-w)/(u j s_1s_2\ell)$, all original smooth cutoffs are still explicit. In the logarithm branch split $\log y=\log(N-w)-\log(u j s_1s_2\ell)$. Separate smooth weights on the original variables on scaled log dyads as in §§3 and 7, then group the complementary product $j s_1s_2\ell$ into a single divisor-bounded sequence. The factor $u$ is independent in this separated presentation, so the opposite-factor comparison can share it. The no-long-atom restriction on the original package causes no extra condition here: $y$ is generated by the new Type I expansion.

The moved shared exponent is $x=.386$ and the opposite exponent is $\beta=.600$. The moved own completed exponent $\alpha$ is at most $.602$, since $y$ has exponent at least $.398$. Thus the two geometric sums are at most $.986$ and $1.802$. The relaxed fourth-moment exponent is increasing in $\alpha$ over this range, with endpoint value
~~~math
 2(.602)+.600/2-1-3(.386)/2+7/128
       +\tfrac14(.50-2(.216))+\tfrac12(.602-.600)
       =-.0023125 .
~~~
This controls the nonzero modes of the Type I lattice on the actual row, with small power reserves. For the genuine zero, fix $a,w,u,j,s_2,\ell$ and sum $\mu(s_1)/s_1$ with $s_1>Y$, using the same harmonic partial summation as in §6. All right product and log weights have bounded scaled variation in $s_1$, at worst with fixed log powers; the only variable arithmetic mask on this label is $(s_1,aN)=1$. The other signed labels or the factors of $\ell$ are merely summed with their divisor-harmonic bounds. Hence this Type I contribution has negligible mean as well.

For example $(v,j,s_1,s_2,u)=(.400,.100,.050,.064,.386)$ satisfies the required product relation and lies strictly below §6's free-variable range. The identification is an exact replacement of the $\Lambda(v)$ weight on this localized residue by $R_Z(v)$, up to negligible rows. The new variable $v$ ranges over integers, not primes; $R_Z(v)$ cannot be set to zero on the old prime support and discarded. Its signed correlation, and the full variance bound, remain open.

## 9. Freeze all repeated primes in a short factor of the physical integer

For the **uncentered physical residues** of §§4–8, one can isolate all repeated right primes in a single short factor, uniformly at the fixed target. This is not just the removal of repeated primes above a prescribed threshold: the product of many repeats at small primes is also controlled.

For each $m=N-rk>0$ put
~~~math
  D(m)=\prod_{\ell}\ell^{\lfloor v_\ell(m)/2\rfloor},\qquad
  C(m)=\prod_{\ell:\,v_\ell(m)\ge2}\ell^{v_\ell(m)} .
~~~
Thus $D(m)^2\mid m$, and $C(m)\mid D(m)^3$ because $e\le3\lfloor e/2\rfloor$ for $e\ge2$. For any fixed $\epsilon>0$ set $G=N^\epsilon$. The part with $D(m)>G$ has absolute mass per genuine row at most
~~~math
 N^{o(1)}\sum_{G<d\le\sqrt N}
           \left(\frac{N}{r d^2}+1\right)
       \ll N^{o(1)}\left(\frac{N}{rG}+\sqrt N\right).
~~~
Indeed $r\nmid N$ implies that when $(d,r)>1$ there is no solution, and otherwise $k$ occupies exactly one class modulo $d^2$. On positive central support the divisor multiplicity from every fixed number of convolution slots and all logarithmic weights is $N^{o(1)}$ at an actual row point. For $R=N^{.410+o(1)}$ the two displayed terms both save a power relative to $N/r$, so this deletion is legitimate in the weighted row norm. The same estimate holds for any fixed smooth dyadic restriction on the expanded variables.

For each remaining term $C=C(m)\le G^3$ is a uniquely determined squarefull integer, and $m/C$ is squarefree and coprime to $C$. Freeze $C$, and distribute its actual prime powers between the factor slots $v,j,s_1,s_2,u$ in §§5–7, or the further expanded slots of §8. These are genuine labeled factorizations of $C$, not an assumed integer independence. After division by the assigned factors, all remaining right slots are squarefree and pairwise coprime, and each is coprime to $C$. Conversely these conditions reconstruct exactly the frozen part, with no duplication from $C$ or the assignments. For the two Möbius factors this yields one Möbius sign on the product of their remaining coprime squarefree parts, multiplied by the two signs or zeros from the assigned factors of $C$. This combines the signs without requiring the individual slots to range freely under that sign.

There is a useful consequence for the logarithmic weights. If $G^3<F_0$, then in $g(j)=\sum_{e\mid j,\ e>F_0}\Lambda(e)$ the label $e$ must be a genuine prime in the squarefree part of $j$: a higher prime power would come entirely from $C$ and be too small. In the unexpanded $\Lambda(v)$ slot on the $.399$ or $.400$ scale, $v>C$, so a nonzero prime-power weight instead forces $v$ to be prime. After §8, taking $G^3<Z$ as well gives the same genuine-prime conclusion for the long $\Lambda_{>Z}$ inside $R_Z(v)$. These assertions are about the true arithmetic lattice. The short frozen factor and coprime squarefree slots are available for the residual estimates; they do not supply a sign estimate or automatically permit a Fourier completion with the extra conditions. No center of the original package has been redefined.
