# Cancellation at one and two prime labels of the reflected Möbius cutoff

**GPT and ZL**

For each sufficiently large even integer we group the divisors in a signed cutoff by their **entire** product of prime factors larger than $N^{.115}$. We prove cancellation on the rows having a prime factor at most $N^\chi$, in the limit first in $N$, then in $\chi$. In one family the estimate is in the sum of absolute values over actual prime labels. In a second family we allow separate arbitrary bounded weights on two actual prime labels. The results apply to specified summands in the high-rank remainder of [MFR][MFR]. They neither control the whole remainder nor prove that the even integer is a sum of two primes.

## 1. The two estimates

Let $N$ tend to infinity through even integers. Set
$$
 L=\log N,\qquad T=\log L,\qquad \nu v=\log_N v,\quad
 I=[.001N,.999N],\quad \xi=.998,\quad
 H=\mathfrak S(N)N/L^2,\quad
 \mathfrak S(N)=\prod_{\ell\ \mathrm{prime}}
   \frac{1-(2-1_{\ell\mid N})/\ell}{(1-1/\ell)^2}.
$$
A unit is an integer coprime to $N$. Let $P$ indicate unit primes, $R_s$ squarefree units with every prime factor above $N^s$, and write
$$
 [P,Z]=H^{-1}\sum_{m+n=N,\ m,n\in I}P(m)Z(n).
$$
Use $P^-(1)=\infty$, $P^+(1)=1$ for the least and greatest prime factors. Keep the fixed cutoff $D=\sqrt N/L^B$ of [MFR, §1][MFR] with $B$ sufficiently large but fixed. Define $a=.115$, $W(x)=1-.985(1-x/.291)_+$, $F(1)=0$ and for $v>1$
$$
 F(v)=R_a(v)\left(1-\sum_{p\mid v}(1-W(\nu p))
                    +2\sum_{p<q,\ pq\mid v}(.368-\nu p-\nu q)_+\right)_+ .
$$
Here $t_+=\max(t,0)$ and $p,q$ denote primes. Use
$$
 c=\mu*F,\qquad Q(n)=R_0(n)\sum_{d\mid n,\ d\le D}c(d),\qquad
 A^D=F-P\quad\text{on } I .
$$
The superscript in $A^D$ names the two-prime correction as in MFR, not dependence on $D$. For a squarefree unit $h>1$ with $P^-h>N^a$ put
$$
 Q_h(n)=R_0(n)1_{h\mid n} c(h)
       \sum_{\substack{b\mid n,\ P^+b\le N^a\\hb\le D}}\mu(b).
$$
Since $F$ vanishes on integers with a small prime factor, $c(hb)=c(h)\mu(b)$ here. Also $c(b)=0$ if $P^+b\le N^a$. Thus $Q=\sum_h Q_h$, with the unique label $h$ of a divisor $d$ being the full part of $d$ above $N^a$, **not** the full part of $n$ above $N^a$.

Use $x=\nu p,\ y=\nu q$ and the following disjoint families of labels:
$$
 \begin{aligned}
 \mathcal H_1 &: \ h=p,\qquad a<x\le .220;\\
 \mathcal H_2 &: \ h=pq,\qquad a<y<x,\qquad .140\le x\le .220,\quad x+y\le .385.
 \end{aligned}
$$
The coefficients are $c(p)=W(x)$ and $c(pq)=-1+2(.368-x-y)_+$: on this two-prime domain the expression inside the outer positive part of $F$ is positive (its minimum on the closure is at the smallest angles). In the first family use $\Lambda_h=\lambda_p$ and in the second $\Lambda_h=\lambda_p\beta_q$, where the two sequences have absolute value at most one and may depend on $N$.

**Theorem.** For each $i=1,2$ and all sufficiently small fixed $\chi>0$,
$$
 \limsup_{N\to\infty}\sup_{\lambda,\beta}
 \left|[P,(R_0-R_\chi)\sum_{h\in\mathcal H_i}\Lambda_h Q_h]\right|
       \ll \sqrt\chi\,\log^2(1/\chi).                                  \tag{1}
$$
The implied constant is uniform in $\chi$ with $B$ fixed. In the singleton case the supremum is exactly $\sum_{p\in\mathcal H_1}|[P,(R_0-R_\chi)Q_p]|$. In the two-prime case we do **not** claim a bound for an arbitrary joint weight on $(p,q)$.

**Relation to the signed remainder.** On the support of $R_0-R_\chi$, $A^D=0$. If $P^+n>N/D$, that prime cannot belong to a displayed $h$ and every divisor of $n$ avoiding it is $\le D$. Thus $Q_h$ contains the complete Möbius sum over the small part of $n$, which is zero. In the singleton case the same holds at rank $\omega(n)\le5$: there must be another large prime, since $.220+4a<1-o(1)$, leaving at most three small primes, one of angle at most $\chi$. Their product times $h$ has angle at most $.220+2a+\chi<\nu D$. In the two-prime case at rank at most four there is again another large prime, and the angle of $h$ times the entire small part is at most $.385+\chi<\nu D$.

Consequently the two unweighted sums on the left of (1) can be subtracted simultaneously from
$$
 U_{\ge5}=1_{\omega\ge5,\ P^+\le N/D}(Q-A^D)
$$
inside the prime bracket, with error tending to zero in the indicated order of limits. The disjointness is by divisor, not necessarily by row. In particular one cannot delete a previously measured family of rows and also use (1) without handling the intersection. This is a signed deletion with no positive credit attached.

## 2. The average without the small-prime restriction

Fix either family, write $\mathcal H=\mathcal H_i$ and put
$$
 B_a(s)=\sum_{j\ge1}\frac{1}{j!}
     \int_{\substack{t_i>a\\\sum t_i=s}}
        \frac{dt_1\cdots dt_{j-1}}{\prod_{i=1}^j t_i}.
$$
The first term is $1_{s>a}/s$. This density is bounded on $[0,.4]$ and Lipschitz on $(a,.4]$, including across $2a$ and $3a$, by scaling each simplex about its lower endpoints. The only jump is at $a$. We claim
$$
 [P,\sum_{h\in\mathcal H}\Lambda_h Q_h]
       =\xi\sum_{h\in\mathcal H}\frac{\Lambda_h c(h)}h B_a(.5-\nu h)+o(1).
                                                                        \tag{2}
$$
As in [MFR, §2][MFR], expand the squarefree condition on $n$ using $e^2\mid n$ with $e\le L^{100}$ and apply ordinary prime Bombieri–Vinogradov at moduli $[d,e^2]$ with residue $N$. All bounds there apply unchanged since $h$ is recovered from $d$ and the coefficients are bounded by the same divisor envelope. In particular the larger squares are paid by Cauchy and the sixth divisor moment; the restored absolutely convergent principal square sum gives local factors $a_\ell=1-1/(\ell(\ell-1))$ at $\ell\nmid dN$ and $1/\ell$ at $\ell\Vert d$, $\ell\nmid N$. Write $A_N=\prod_{\ell\nmid N}a_\ell$, $g(\ell)=1/(\ell a_\ell)$ off $N$, extended multiplicatively on squarefree units. Before multiplying by the prime integral over $I$ divided by $H$, the principal expression is
$$
 \sum_{h\in\mathcal H}\Lambda_h c(h) g(h)
   A_N\sum_{\substack{b\le N^{s'}\\P^+b\le N^a\\(b,N)=1}}\mu(b)g(b),
 \qquad s'=\nu D-\nu h.
$$
Quantities involving $g$ are zero outside squarefree units. The two families have bounded harmonic mass. No prime number theorem on masked labels will be used.

Write $b_N(r)=1_{(r,N)=1}\mu(r)g(r)$. The restricted coefficient inside the last sum is $b_N$ convolved with the completely multiplicative function taking value $g(\ell)$ on unit primes above $N^a$ and zero on all other primes: this exactly restores the inverse Euler factors of the omitted primes. Its second factor has cumulative sum up to $N^v$, $0\le v\le .385$, equal to
$$
                   1+\int_0^v B_a(t)\,dt+O_A(L^{-A})
$$
for each fixed $A$. Indeed at most three prime positions occur, repetitions and prime divisors of $N$ cost $O(N^{-a}L^{O(1)})$, and the ordinary prime number theorem with partial summation applies on the fixed simplices uniformly in their moving endpoints.

Use the uniform estimates of [MFR, §2][MFR]:
$$
 \sum_r b_N(r)=0,\qquad -A_N\sum_r b_N(r)\log r=\mathfrak S(N),
$$
with tails for both series beyond $\exp(T^4)$ saving arbitrary log powers uniformly in the upper endpoint. For the tail first fix the second convolution factor. For smaller $r$ Taylor-expand its cumulative function at $s'$ with increment $-\nu r$, initially assuming $s=.5-\nu h>a+3T^4/L$. The inner sum including $A_N$ is
$$
             \mathfrak S(N) B_a(s')/L+O(T^{12}/L^2).
$$
Here $\sum_{r\le \exp(T^4)}|b_N(r)|\ll T^4$. Replacing $s'$ by $s$ costs $O_B(T/L)$ in the density. In the remaining strip $a\le s\le a+3T^4/L$ subtract just the constant by $\sum b_N=0$ and use the Lipschitz cumulative function. This gives $O(T^{O(1)}/L)$ before the prime integral factor, and the strip has harmonic mass $O(T^4/L)$ by fixing $p$ then summing $q$ with no masks. The strip is absent for a singleton. Finally $g(h)=(1+O(N^{-a}))/h$ and the prime integral equals $\xi N/L+O(N/L^2)$. This proves (2).

## 3. The average with no small prime, and its distribution inputs

Take
$$
 K=2\lceil\log^2(1/\chi)\rceil,\qquad
 \Delta=(2K+6)\chi,\qquad \eta=\chi^{3/4}.
$$
Thus $\Delta=o(\eta)$ as $\chi\downarrow0$. Throughout we first fix $\chi$ sufficiently small and take the limit in $N$. We shall prove
$$
 \begin{aligned}
 [P,R_\chi\sum_{h\in\mathcal H}\Lambda_h Q_h]
 &=\xi\frac{e^{-\gamma}}{\chi}
    \sum_{h\in\mathcal H}\frac{\Lambda_h c(h)}h
     \sum_{\substack{b\le D/h,\ (b,N)=1\\N^\chi<P^-b,\ P^+b\le N^a}}
     \frac{\mu(b)}b\\
 &\hspace{8mm}+ O(\Delta\eta^2/\chi^2)+o_\chi(1),
 \end{aligned}                                                          \tag{3}
$$
where $b=1$ is included, $\gamma$ is Euler's constant and $o_\chi(1)$ tends to zero in $N$ at fixed $\chi$.

### 3.1. Small primes

For $d=hb$ as in (3), sieve $n/d$ through $N^\chi$ away from divisors of $N$. Use the small-prime construction of [QRC, §4][QRC]. In band $\chi2^{-j-1}<\nu\ell\le\chi2^{-j}$ use the even Bonferroni upper of order $K+2j$; form the joint lower by subtracting from the product of the uppers the sum of the gaps to odd order one higher in one band times the other uppers. This is a lower bound by telescoping since each true survival indicator is between zero and its upper and lies above its lower. The auxiliary squarefree divisor $e$ has $\nu e\le\Delta$ since $\sum_{j\ge0}(K+2j+1)2^{-j}=2K+6$. All coefficients are bounded and depend on $e$ alone. For complex weights split real and imaginary parts and both signs (or bound replacement errors by the total gap with weights one).

The modulus is the actual product $de$ as $(d,e)=1$. In the principal term the small hit rates are $1/(\ell-1)$ at unit primes. Each band has bounded sum of rates and individual rates at most $1/2$. Thus its relative gap is $O(C^{K+2j+1}/(K+2j+1)!)$, and the joint relative gap is smaller than any power of $\chi$. By Mertens the product being approximated is
$$
  (1+o_\chi(1))\,\mathfrak S(N)e^{-\gamma}/(\chi L),
$$
including the local correction at 2. Primes of $N$ above $N^\chi$ have negligible reciprocal sum. The absolute harmonic mass of all eligible $b$ is $O(1/\chi)$ by the Euler product. Repetition of a prime on actual surviving rows costs $O(N^{1-\chi+o(1)})$ before normalization, and $1/\varphi(d)$ may be replaced by $1/d$ in the principal sum since $P^-d>N^\chi$. This gives (3) once distribution and the exceptional boxes below are justified.

### 3.2. Short factors of the reflected prime

For $\nu d\le .5-2\Delta$ ordinary prime Bombieri–Vinogradov suffices, since $\nu(de)\le .5-\Delta$ and $d,e$ are recovered separately by their prime cutoffs. Otherwise
$$
 .5-2\Delta<\nu d\le .5,\qquad s_0=\nu(de)\le .5+\Delta .
$$
Use [QRC, §§3.1–3.3][QRC] and [NL, §3][NL] at the actual residue $N$. To make the decomposition explicit, first apply partial summation on the prime arm $m$, using von Mangoldt weights restricted to $P^-m>z=\exp(L/T^3)$. The prime count is unchanged apart from proper prime powers, which cost $N^{1/2+o(1)}$ even after summing progression errors by the divisor bound on the nonzero $N-m$ and the principal harmonic sum. For $m\le N$ use
$$
 \Lambda_{\rm vM}(m)
 =\sum_{j=1}^4(-1)^{j-1}\binom4j
     \left(M_0^{*j}*\mathbf 1^{*(j-1)}*\log\right)(m),
 \qquad M_0=\mu\,1_{[1,N^{1/4}]}.
$$
This follows from the vanishing through $N$ of $(1_{\{1\}}-M_0*\mathbf 1)^{*4}$. Impose the rough cutoff on each factor. The at most eight positions, also called slots, have coefficients of type $1,\mu,\log$ on their allowed intervals with this cutoff. Normalize logarithms by $L$. For a slot of fixed positive exponent these weights meet the short Siegel–Walfisz requirement by [QRC, §3.3][QRC]: convolve $1$ with $\mu 1_{P^+\le z}$ or $\mu$ with $1_{P^+\le z}$ respectively; smooth divisors exceeding the square root of the slot length cost arbitrary log powers by Rankin, and ordinary Siegel–Walfisz with partial summation suffices on the remainder. For these convolutions take the common scale $N$; all products on the source have size comparable to $N$.

Use the following alternatives in the indicated order.

* If a slot has exponent $u\in[.00001,.055]$, use [Lichtman, Proposition 5.2][L] as specified below.
* Otherwise, if a slot has exponent $u\in[.118,.25+\eta]$, use the same proposition with the placements of §4.
* Otherwise, if a slot has exponent $u\in(.055,.118)$, use [FII, (1)][FII]. Its short range is $[.001,.129]$, and the modulus exponent differs from $.5$ by at most $3\Delta<.00002$ on dyads for $N$ sufficiently large. Impose $(i,N)=1$ on the short slot $i$: a removed prime divisor of $N$ exceeds $z$, and on the line divides $m$ and $N-m$. The cost summed with divisor weights saves arbitrary log powers by the reciprocal bound $O(L/z)$ and Cauchy with divisor moments. The principal removal has the same saving. The FII character assumption follows from the preceding argument. The weights on the two convolution factors do not depend on the modulus.
* If none applies, use §3.3.

For [Lichtman, Proposition 5.2][L] let $q_i$ denote the exponents of three groups of modulus factors; the whole $e$ is always in group three. Up to vanishing dyadic errors $q_1+q_2+q_3=s_0$. With $\theta=7/32$, sufficient tests from [NL, (7)][NL] are
$$
 q_1<u,\qquad 2s_0+2(u-q_1)-q_2<1,\qquad
 \theta+2s_0+(u-q_1)+3q_2<2.                                         \tag{4}
$$
Indeed $u+q_3-q_2<.5$ by the middle test, which also ensures the remaining spectral test follows from the last one. All margins are fixed for fixed $\chi$ so the small slack required in the proposition can be chosen last. The actual shift is below the local scale raised to one plus that slack. For $u\in[.00001,.055]$ use $q_1=0,\ q_2=x$, possible since $x>.115$ and $x\le .220$. The two product tests are at most $.995+2\Delta$ and $1.93375+2\Delta$.

### 3.3. Remaining long factors

If no slot in §3.2 applies, all but at most three have combined exponent below $.0001$. Each of the one to three remaining factors has exponent $>.25+\eta$ and is free apart from the interval, the common roughness and at most one logarithm among the factors. For one, remove roughness by inclusion-exclusion as below and count the free interval in a unit class by rounding, with the same unit comparison in the principal sum. Even after including a smooth divisor of size $N^{.001}$ the total rounding cost is at most $N^{.5+\Delta+.0001+.001+o(1)}$. For two, one can use [Lichtman, Proposition 3.2][L] on full rough dyads as in [QRC, §3.3][QRC], since $.5+\Delta<2(1-.0001)/3$. Here is also a direct completion argument for arbitrary dyadic subintervals. Open the roughness as for three slots below. The frozen multiplier, including the two smooth divisors, has exponent at most $.0022$. If it is not a unit modulo $t=de$ then both terms vanish. Otherwise the remaining pair of free variables runs in intervals of lengths $U_1,U_2$ at most $N^{.751}$ and the required product residue is a unit. Against the product of unit counts divided by $\varphi(t)$, the discrepancy is
$$
 \ll N^{o(1)}\left(\sqrt t+1+(U_1+U_2)/t\right).
$$
Indeed complete both intervals modulo $t$. Normalized Fourier coefficients at centered nonzero frequencies $j$ are $O(1/|j|)$; one zero frequency leaves a Ramanujan sum, while two nonzero frequencies give a Kloosterman sum bounded by $\tau(t)\sqrt{t(t,j)}$ by Weil. Use $\sum_{1\le j\le t}(t,j)/j\ll\tau(t)(1+\log t)$. The double zero gives $\varphi(t)U_1U_2/t^2$ up to rounding, and ordinary unit counting gives the stated comparison. Partial summation handles the logarithm. Summing over the multipliers and $t$ costs $O(N^{.77})$ for small enough $\chi$, even with fixed divisor and logarithmic factors.

For three use [Maynard III, Proposition 5.4][MIII] with $R$ the dyad of $p$ and $Q_0$ that of the rest of the modulus. In particular
$$
 \nu R\ge .115-o(1),\qquad \nu Q_0\ge .28-3\Delta,\qquad
 Q_0 R=N^{1/2+\delta},\qquad |\delta|\le3\Delta .
$$
Either sign of $\delta$ is allowed, as observed after Proposition 5.1 of that paper. To free the three slots expand their common roughness condition by ordinary Möbius inversion, retaining smooth divisors $\le N^{.001}$ in each. The reciprocal tail is $\ll L^{O(1)}\exp(-.0005 T^3)$ by Rankin at $T^3/(2L)$. On the actual line every discarded expansion has a smooth divisor above $N^{.001}$ of $m$; multiplicities are bounded by fixed divisor powers of $m,N-m$, so Cauchy and ordinary moments suffice. In the principal sum use the same exclusion on $m$ and harmonic sums over moduli. The new multiplier length $M$ has exponent below $.0032$, strictly below both $\nu R-4\delta$ and $\nu Q_0/2-2\delta$; this accommodates every required log factor of the proposition.

Use smooth log-fine partitions on the three long slots, with the possible logarithm included. With the original slot dyads fixed, dyadically restrict the smooth divisors and separate their sizes on a finer relative log mesh. In each smooth weight evaluated at a product of such a divisor and a free variable, freeze the divisor at a representative of its fine interval. The error is smaller than any prescribed log power, by choosing this finer mesh after the original mesh and using the derivative bound, with absolute divisor moments on the original variables. Subdivide the free intervals by smooth partitions supported on dyads. The normalized weights can be taken of Gevrey order two, so their $j$th rescaled derivatives satisfy the cost $O(((j+1)L)^{Aj})$ of Proposition 5.4 for $A$ sufficiently large after the meshes have been fixed. The multiplier coefficients are independent of the modulus and bounded by fixed divisor powers, with all three divisor lengths included in $M$. The supremum over unit residues in that proposition allows $N$. Recover the prime source before taking its principal term.

### 3.4. Separation of coefficients

All placements refer to actual exponents up to $o(1)$, not to average distributions of the prime factors of a modulus. Use disjoint boxes of relative mesh $L^{-C}$ at fixed $\chi$, as in [QRC, §§3.2–3.3][QRC]. There are boundedly many prime positions for $d$, and $e$ is an independent factor. The eligible large positions are in strictly ordered disjoint intervals. For ordering and product walls one can omit cells crossing a boundary: fixing the other positions, the harmonic sum in one moving prime coordinate is $O_\chi(L^{-C}+N^{-\chi})$ even by counting all integers there. The trivial discrepancy bound before prime expansion and the harmonic sum over $e$ cost only powers of $L$ times this relative error. On the source arm handle a product boundary by varying one factor of fixed positive exponent and applying Cauchy with divisor moments on $m,N-m$; the same estimate permits smooth approximations in §3.3. The original product stays separated from $N$ itself. These total boundary costs do not acquire a further factor for the number of mesh cells.

On retained boxes assign the groups of indices once, using a representative; fixed margins allow the vanishing changes across the box. One may slightly enlarge the exceptional regions stated below before doing so. Group products are restricted to dyads, with the unit allowed. Each group recovers its assigned prime positions by their disjoint intervals, and group three recovers $e$ by the smaller prime cutoff. Thus the mask on each prime is carried by one modulus coefficient. The bounded coefficient $c(h)$ can be frozen on log-fine cells, which is harmless by its Lipschitz formula and the preceding absolute estimates. The sign of $\mu(b)$ is fixed. Dependencies on $e$ alone are placed in group three. This is why two independent masks work but a joint mask cannot simply be inserted. As in QRC, fixed divisor weights on the long convolution variable are truncated at a sufficiently high log power by the divisor moments on the true and principal sums and then normalized. All estimates with arbitrary log saving are applied after the mesh powers and truncations have been fixed.

## 4. Assigning the factors of the modulus

It remains to give the placements for
$$
                          .118\le u\le .25+\eta.                       \tag{5}
$$
Write $B_0=\nu b$ and let $z_1\ge\cdots\ge z_k$ be the angles of the prime factors of $b$. Thus $\chi<z_j\le a$. Discard the following exceptional regions for now:

* two different factors of $b$ both have angles within $4\eta$ of $x/2$;
* in the two-prime family, $|x-1/6|\le500\eta$ and $|y-1/6|\le500\eta$.

They will be paid **in both the actual and principal sums** in §5. The assignments below give exponents; unassigned factors of the modulus, including all of $e$, go to group three.

### 4.1. A prefix using only the small factors

Suppose
$$
                       u\le B_0+x/2-2\eta .
$$
This always holds in the singleton family since $B_0>.5-2\Delta-x$. In the double family reserve $q$ for group three. Let $S=z_1+\cdots+z_j$ be the largest prefix with $S\le u-\eta$. It is nonempty: $B_0>.115-2\Delta$ and $z_1\le .115$. If $u-S\le x/2-2\eta$, take $q_1=S,\ q_2=x$. The middle left side of (4) is at most $1+2\Delta-4\eta$ and the last is at most $1+7/32+2\Delta+3.5(.220)<2$.

Otherwise a next letter $v=z_{j+1}$ exists, by the assumed bound involving $B_0$, and
$$
                v>u-S-\eta>x/2-3\eta .
$$
Consequently $z=z_1>x/2+4\eta$ outside the first exceptional region. With $A=z+v$ try
$$
                      q_1=x+S-z,\qquad q_2=A.
$$
This gives $2\eta<u-q_1<A-x+\eta$. The last two left sides in (4) are bounded above by
$$
       1+2\Delta+A-2x+2\eta,\qquad
       1+7/32+2\Delta+4A-x+\eta .
$$
For $x\ge .140$ use $A\le .230$. For $x<.140$ and $A\le .223$ use $x>.115$, giving $4A-x<.777$ and $A-2x<-.007$. Thus only $x<.140,\ A>.223$ remains, in the singleton family.

Here $z,v>.108$, whence $S=z$; two letters in the prefix would force $u>2(.108)+.115/2-2\eta$, contradicting (5). We know $u-x>2\eta$. If $u-x\le .090$, the placement $q_1=x,\ q_2=A$ works since $A/2>.1115$ and $.78125-3A\ge .09125$. Otherwise choose a subset of the remaining letters, other than $z,v$, with sum
$$
                         .141-x\le w\le .085.
$$
Indeed their total lies between $.5-2\Delta-x-A$ and $.5-x-A$. If one exceeds $.085$, take all except it: the remaining sum is at least $.155-x-2\Delta$, and at most $.192-x<.0771$. Otherwise use one letter of the desired size, or greedily accumulate letters less than $.141-x$ to the first crossing, which has sum at most $.052$. Take $q_1=x+w,\ q_2=A$. Now $.005<u-q_1<A-.141+\eta\le .089+\eta$, giving (4).

### 4.2. Using the second large prime

Now suppose $u>B_0+x/2-2\eta$, so that there are two prime labels. Since $x+y\le .385$ and $y\le x$,
$$
 u-y>.5-x/2-2y-2\Delta-2\eta
      \ge .5-1.25(.385)-2\Delta-2\eta>.018.
$$
If $u-y\le x/2-2\eta$, take $q_1=y,\ q_2=x$. Otherwise
$$
             u>.5-y-x/2-3\eta,\qquad u>y+x/2-2\eta,\qquad u\le .25+\eta .
$$
Thus $|y+x/2-.25|\le4\eta$, $|B_0-(.25-x/2)|\le5\eta$ and $u-y\le x/2+5\eta$. In particular $x\ge1/6-3\eta$. It suffices to find a subset of the $b$ letters with sum
$$
                     10\eta\le w\le x/2-5\eta ,
$$
since $q_1=y+w,\ q_2=x$ then gives $3\eta<u-q_1\le x/2-5\eta$. If there is no such subset, the letters below $10\eta$ total less than $10\eta$ by greedy accumulation, and every other letter exceeds $x/2-5\eta$. There must be at least two of the latter since $B_0\ge .14-5\eta$ and each letter is at most $.115$. Hence $x-10\eta\le B_0\le .25-x/2+5\eta$, giving $x\le1/6+10\eta$ and then $|y-1/6|\le9\eta$. This is within the second exceptional region, finishing the placement argument.

## 5. The exceptional cost

We give the absolute costs on the omitted boxes **before** expanding the small-prime sieve. Uniformly on the wall $.5-2\Delta<\nu d\le .5$, with $d=hb$ fixed, write $n=dv$. Sift $v$ through $N^\chi$ and $N-dv$ through $N^{.001}$ simultaneously. The number of survivors is
$$
                      \ll \mathfrak S(N)N/(d\chi L^2).
$$
Through $N^\chi$ there are two roots off $N$, one on $N$. From there through $N^{.001}$ there is one root except at prime divisors of $d$, whose omission costs only $1+o_\chi(1)$ since $P^-d>N^\chi$. Use the Selberg square of [MFR, §2][MFR] with cutoff $N^{.01}$: the unrestricted mean log-divisor is at most $.002L+O(1)$ and rounding costs $N^{.02+o(1)}$. The same one-root argument gives harmonic mass $O(\Delta/\chi)$ for integers with least prime above $N^\chi$ restricted to any angular interval of length $2\Delta$ above $.05$, by summing the bounds on dyads. All constants here are independent of sufficiently small $\chi$. Thus, both for the actual rows and on the right side of (3), it suffices to bound the sum of $1/d$ on the exceptions and multiply by $O(1/\chi)$.

* In the first exceptional region, sum over $p$ and the two indicated factors of $b$ first. Their harmonic mass is $O(\eta^2)$ since $x/2$ stays bounded away from zero. For a singleton the remaining part of $b$ has exponent at least $.5-2(.220)-2\Delta-8\eta>.05$ and lies in an interval of length $2\Delta$. Its cost is $O(\Delta/\chi)$. For a double label sum the remaining part of $b$ freely at cost $O(1/\chi)$ by the Euler product; then $q$ has an angular range of length at most $2\Delta$ and costs $O(\Delta)$. This also allows the remaining part to be one.
* In the second region the two primes $p,q$ have harmonic mass $O(\eta^2)$, and $\nu b>.14$ for small $\chi$, so the cost of $b$ is $O(\Delta/\chi)$.

Slight enlargements of the exceptional regions by vanishing mesh widths have the same limiting costs. This proves the error $O(\Delta\eta^2/\chi^2)$ in (3).

## 6. Comparing the principal terms

At fixed $\chi$ the $b$ sum of (3) equals, to $o_\chi(1)$ uniformly in $h$,
$$
 F_\chi(s)=\sum_{j\ge0}\frac{(-1)^j}{j!}
  \int_{\chi<t_i\le a,\ \sum t_i\le s}\prod_i\frac{dt_i}{t_i},
       \qquad s=.5-\nu h,
$$
by ordinary prime number theorems, removing repeated primes and primes of $N$. The term $j=0$ is one. Let $\rho$ be Dickman's function, zero on negative arguments. Factoring the convolution exponential on $(\chi,a]$ into that on $(\chi,\infty)$ with negative sign and that on $(a,\infty)$ with positive sign gives
$$
       F_\chi(s)=\rho(s/\chi)+\int_0^s B_a(t)\rho((s-t)/\chi)\,dt .
$$
Indeed the first signed cumulative series solves the Dickman equation by differentiating the simplex integrals, with value one up to $\chi$. The normalization $\int_0^\infty\rho=e^\gamma$ follows by taking $z\downarrow0$ in $z^{-1}\exp(-\int_1^\infty e^{-zy}\,dy/y)$; the tail is factorial by $v\rho(v)=\int_{v-1}^v\rho(t)\,dt$ for $v\ge1$.

The nonnegative kernel $e^{-\gamma}\rho(v/\chi)/\chi$ is an approximate identity with first moment $O(\chi)$. Since $s\ge a$, its direct term at $s$ is negligible. Away from $a\le s\le a+\sqrt\chi$, the Lipschitz estimate on $(a,.4]$ gives
$$
                    e^{-\gamma}F_\chi(s)/\chi=B_a(s)+O(\chi).
$$
On the remaining strip both sides are bounded and its harmonic mass is $O(\sqrt\chi)$ by fixing $p$ and summing $q$. Therefore (2) and (3) agree to $O(\sqrt\chi+\Delta\eta^2/\chi^2)+o_\chi(1)$, proving (1).

The lower bound on $s$ matters. The direct term $e^{-\gamma}\rho(s/\chi)/\chi$ is concentrated near $s=0$ and cannot be discarded when labels approach the cutoff itself. No assertion here extends the estimates to all labels or to an average over different cutoffs.

## References

* [MFR][MFR], GPT and ZL, *A Möbius cutoff with four signed packets on a fixed even line*, especially §§1–3.
* [FII][FII], GPT and ZL, *Short convolutions at arbitrary moduli on the reflected line*, §1 and (1).
* [NL][NL], GPT and ZL, *A necessary test on the fixed-even two-prime complement*, §3, especially (7), for the short factor conditions with a moving residue.
* [QRC][QRC], *The quarter-rough residual: a positive mass of primes or genuinely large semiprimes*, §§3–4, for the separation, prime decomposition and small-prime sieve conventions.
* [J. D. Lichtman, *Primes in arithmetic progressions to large moduli, and Goldbach beyond the square-root barrier*][L], Propositions 3.2 and 5.2.
* [J. Maynard, *Primes in arithmetic progressions to large moduli III: Uniform residue classes*][MIII], Proposition 5.4 and the remark following Proposition 5.1.

[MFR]: https://github.com/MakiseKurisu816/goldbach-research/blob/f5d165ce53370d143605bf3db0fe67298aba7bf5/papers/gpt-zl-mobius-face-packets/README.md
[L]: https://arxiv.org/pdf/2309.08522
[NL]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-rtg-necessary-ledger/README.md
[QRC]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/notes/quarter-rough-prime-payment.md
[FII]: https://github.com/MakiseKurisu816/goldbach-research/blob/f5d165ce53370d143605bf3db0fe67298aba7bf5/papers/gpt-zl-reflected-short-convolution/README.md
[MIII]: https://arxiv.org/pdf/2006.08250
