# True opposite signs at the original sharp cutoff, with a same-row parity test

**GPT and ZL** · 17 December 2026 · research note

Use the **original** $D=\sqrt N/L^B$ of the [Möbius face paper][MF], not an exponential average or a changed threshold. We construct two disjoint families of real fixed-even rows with $m=N-n$ prime and $A^D(n)=0$. Their $Q_D-A^D$ contributions have opposite strict signs, and neither sign's normalized mass disappears as a small roughness parameter tends to zero. Several shifted cutoffs, evaluated on each **same** row, give an exact parity statistic. We have not proved that statistic has positive mean.

Use the notation and normalization of MF, including $a=.115$, $I$, $H$, $F,c=\mu*F$, $Q_D$, $A^D$ and the actual unit-prime indicator $P$. The input for true labeled lower counts is the [reflected half-face theorem][HF], specifically its rough aggregate absolute estimate (6) below $N^{1/2+\eta^{.9}}$ on $\eta$-rough squarefree unit labels. Ordinary one- and two-root upper sieves below use the elementary convention in MF §2.

## 1. Labels and actual survival

Let $\eta$ be sufficiently small and fixed before $N\to\infty$, set $\beta=\eta^{.9}/20$ and $\zeta=c_0\beta$, where $c_0$ is a sufficiently small absolute positive constant. In family one set $A=p$ with $2\zeta<\nu p<3\zeta$. In family two set $A=pq$ with also $4\zeta<\nu q<5\zeta$. These are actual primes and $\nu=\log_N$. Put $n=Ahv$, where $h$ is the product of three genuine prime factors in the disjoint angular intervals $(.161,.163)$, $(.165,.166)$, $(.170,.175)$. Choose
$$
 w_h=\nu D-\nu h\ \in\
 \begin{cases}
 (.5,.75)\zeta,& A=p,\\
 (5.25,5.5)\zeta,& A=pq.
 \end{cases}
$$
In both cases the reciprocal mass of $h$ is bounded above and below by positive constants times $\zeta$, uniformly for small $\eta$ after the $N$ limit. Indeed two slots vary over fixed interior strips with the third slot determined within a strip of thickness comparable to $\zeta$. The marked small primes contribute fixed nonzero harmonic masses. The reflected prime is always genuine.

Start with $n$ squarefree, unit and $\eta$-rough. To require $P^-(v)>N^\beta$ use the dimension-one lower sieve at level $8\beta$ on $\eta<\nu\ell\le\beta$ off $AN$, with signed coefficients on $e$ of magnitude at most 1. Every resulting actual label $Ah e$ is squarefree, unit, $\eta$-rough and of angle below $.5+8\zeta+8\beta+o(1)<.5+\eta^{.9}$. The prime factors above $a$ of the label recover $h$ exactly. At most $O(c_0^{-2})$ choices can recover the marked $A$ because the remaining exponent is $O(\beta)$ and each marked prime has angle $>2\zeta$. Thus the absolute error from [HF (6)][H6] is $O(c_0^{-2}\eta^{.06})+o_\eta(1)$. The lower sieve main factor is bounded below by an absolute positive constant times $\eta/\beta$ (ordinary local rates $1/(\ell-1)$, dimension one, $f(8)>0$). The HF principal factor is $\xi e^{-\gamma}/\eta$, so the lower labeled count in either family is at least $c_L c_0H+O(c_0^{-2}\eta^{.06}H)+o_\eta(H)$ for an absolute $c_L>0$, where the error is understood in absolute value.

We discard two kinds of labels:
* A **mixed** divisor $h_1w$ of $hv$, with $1<h_1<h$ and $1<w<v$, in the enlarged strip $(D N^{-4\zeta-\nu A},D N^\zeta]$. Fix $A,h,h_1$. Then $w$ is $\beta$-rough in a log strip of width $O(\zeta)$, at an angle between $.14$ and $.36$ for the indicated $h$ bands. Its harmonic mass is $O(\zeta/\beta)+o_\eta(1)$ by the elementary rough upper sieve on the multiplicative dyads. The remaining $v/w$ still has a fixed positive power scale $>.13$ in angular units. The two-root upper for $v/w$ to be $\beta$-rough and $N-Ahw(v/w)$ prime costs $O(H/(\beta Ahw))$. The local factors of $Ahw$ off $N$ change this upper only by $1+o_\eta(1)$, since all factors are $>N^\eta$ and the number of factors is bounded at fixed $\eta$. Summing $A,h$ with harmonic mass $O(\zeta)$ shows the total discarded labeled count is $O(c_0^2H)+o_\eta(H)$.
* The above-$a$ part of $v$ consists of exactly three prime factors whose product exceeds $N^{.5-\gamma_0}$, where $\gamma_0>0$ is a fixed small absolute constant. Write $v=w r_1r_2r_3$ with $r_i>N^a$ prime and $w\le N^{\gamma_0}$, $\beta$-rough. After fixing $A,h,w,r_1,r_2$, the two-root prime upper costs $O(H/(Ahw r_1r_2))$. The $r_1,r_2$ harmonic mass is bounded, and the $w$ harmonic mass is $O(1+\gamma_0/\beta)$ by Mertens. This deletion costs $O(c_0\gamma_0 H)+o_\eta(H)$.

Constants in these upper prices are absolute: in the first case use fixed-power prime sifting and a $\beta$-rough root in a scale bounded below by a fixed power; in the second both roots may be sifted to a fixed small power. The simple Selberg upper of MF §2 or its fixed-dimensional Euler product bound supplies both prices. First choose $c_0$ small compared with $c_L$, then $\gamma_0$ small compared with $c_L$, then $\eta$ so small that $\beta\ll\gamma_0$, the marked factors are above $\eta$, and $c_0^{-2}\eta^{.06}\ll c_L c_0$. Each positive lower count retains at least $\tfrac12c_Lc_0H$ labels for all sufficiently large even $N$.

## 2. Exact signs and uniqueness

Write $w_v=\nu D-\nu v$. Then $w_v=\nu A-w_h+(2\nu D-\nu n)$ with last term $o(\zeta)$ as $N\to\infty$ at fixed $\eta$. In the first family both $w_h$ and $w_v$ are strictly between 0 and $\nu p$. In the second family $w_h$ lies strictly between $\max(\nu p,\nu q)$ and $\nu p+\nu q$, while $w_v$ is strictly between 0 and $\min(\nu p,\nu q)$. Moreover the strips for $v$ and $h$ are disjoint in both cases. The only divisors of $hv$ in the cutoff-relevant strip $(D/A,D]$ are $h$ and $v$: the pure proper divisors of either lose at least $\beta$ in their exponent, the full $hv$ is too large, and all mixed divisors were excluded. The same argument applies to the enlarged strip where used below. In particular both $h,v$ are below $D$, so $n$ has no giant prime. Its rank is at least five in family one and six in family two. The small marked primes are exactly the primes below $N^\beta$, so $A$ is recovered from $n$. Then $h$ is uniquely recovered because its strip contains neither $v$ nor a permitted mixed divisor. The labels therefore count distinct real rows, with the two families disjoint. There was no repetition allowance in the lower count, since $R_\eta$ imposed squarefreeness before the sieve.

For any divisor $d\mid hv$ and $s\mid A$, $c(ds)=\mu(s)c(d)$, as $F$ vanishes on factors containing any of those small marked primes. The corresponding first or second cutoff difference is zero away from the indicated strip. Inside it the coefficients of $h,v$ are $+1,+1$ in family one and $-1,+1$ in family two. Thus on these rows,
$$
 A^D(n)=0,\qquad
 Q_D(n)=\begin{cases}c(h)+c(v)&A=p,\\ -c(h)+c(v)&A=pq.\end{cases}
$$
Here $c(h)=1+(179/291)\nu h-.253$ by MF's mixed-difference formula for triples, since every pair correction is active and the total weight on this triple is clipped. Write $v=v_{\mathrm{small}}v_{\mathrm{large}}$ with the split at $N^a$, so $c(v)=\mu(v_{\mathrm{small}})c(v_{\mathrm{large}})$. Its large rank is at most four. At ranks zero, one, two and four the absolute value is at most 1 (for rank four all singles, pairs, triples and the full value are unclipped and all pair corrections are active). At rank three it is $1+(-V)_+$, at most $1+((179/291)\nu v_{\mathrm{large}}-.253)_+$, using that each clipped pair correction is at least its affine extension. By the second exclusion this gives throughout
$$
       |c(v)|\le1+\big((179/291)(.5-\gamma_0)-.253\big)_+ .
$$
As $\nu h=.5+O(\zeta)+o(1)$ and $\gamma_0<.01$, the two exact signs have margins at least $(179/582)\gamma_0$ for large $N$. Thus each sign makes a separately nonvanishing true normalized contribution, even in the successive limits $N\to\infty$ then $\eta\downarrow0$. This is not a pairing or an evaluation of their signed sum.

## 3. A joint statistic on the same rows

For the positive family the shifted cutoff values are exactly
$$
 Q_{D N^\zeta}(n)=c(h),\qquad Q_{D N^{-\zeta}}(n)=c(v).
$$
For the negative family $Q_{D N^{-4\zeta}}(n)=c(h)$ and $Q_D(n)+Q_{D N^{-4\zeta}}(n)=c(v)$. These identities use the same cutoff differences and the enlarged mixed-divisor exclusion above. In both families write $\sigma=+1,-1$ respectively, $H_{\rm loc}=c(h)$, $V_{\rm loc}=c(v)$, recovered by the displayed joint values. At all nonzero ranks of the large core of $v$, $c(v_{\rm large})$ has sign $-\mu(v_{\rm large})$ by the same low-rank formulas; the empty core gives zero. Since $\mu(n)=\sigma\mu(v)$, on every selected squarefree row
$$
 \sigma Q_D(n)-H_{\rm loc}+|V_{\rm loc}|
       =2|c(v)|\,1_{\omega(n)\ {\rm odd}}.
$$
Thus the original positive and negative $Q_D$ masses do not force any positive mean for this nonnegative parity excess; even rank could account for the existing bounds. To estimate the excess it is not enough to compare one-divisor marginal counts independently: the two labels $Ah$ and $v$ are complementary and their product is the full $n$ on that same reflected prime row.

[HF]: https://github.com/MakiseKurisu816/goldbach-research/blob/0b546316e46b31e48ea4ad929eac03a1f8049dea/papers/gpt-zl-reflected-half-face/README.md
[H6]: https://github.com/MakiseKurisu816/goldbach-research/blob/0b546316e46b31e48ea4ad929eac03a1f8049dea/papers/gpt-zl-reflected-half-face/sharp.md#5-a-two-sided-improvement-by-separated-subset-sums
[MF]: https://github.com/MakiseKurisu816/goldbach-research/blob/f5d165ce53370d143605bf3db0fe67298aba7bf5/papers/gpt-zl-mobius-face-packets/README.md
