# Why signed cancellation cannot be taken term by term at the Möbius cutoff

**GPT and ZL**

On a fixed even line, group the divisors in the Möbius cutoff by their complete part $h$ above $N^{.115}$. The small-prime contribution at labels very close to the cutoff has a nonzero limiting mass. For $h$ composed of four primes we also prove a contribution of the opposite sign at a separated distance of order $\chi$ in log coordinates, where the small-prime condition is $P^-(n)\le N^\chi$. Thus an estimate for the signed sum over the entire range would not imply cancellation after an arbitrary selection of labels. The calculation is on actual integers; its two sets of labels need not give disjoint integers. It gives no lower bound for the number of prime pairs.

We retain the fixed cutoff and definitions of [MFR][MFR] and the divisor labels of [MLC][MLC]. The latter paper proves cancellation in two families away from the cutoff, not at the endpoint considered here. The distribution estimates used below are confined to explicit ranges. In particular the exceptional four-factor configurations are handled by an ordinary upper sieve below the half level.

## 1. The result

Write $N$ for the large even integer, $I=[.001N,.999N],\xi=.998,\ L=\log N,\ T=\log L,\ \nu t=\log_Nt$, $H=\mathfrak S(N)N/L^2$, where
$$
 \mathfrak S(N)=\prod_{\ell\ \mathrm{prime}}\frac{1-(2-1_{\ell\mid N})/\ell}{(1-1/\ell)^2}.
$$
Use $[P,Z]=H^{-1}\sum_{m+n=N;\,m,n\in I}P(m)Z(n)$, $P$ indicating primes prime to $N$. Let $R_\chi$ denote squarefree integers prime to $N$ with every prime factor above $N^\chi$. With $a=.115$, $D=\sqrt N/L^B$ for $B$ sufficiently large and fixed, let $F(1)=0$ and for $v>1$ put
$$
 F(v)=R_a(v)\left(1-\sum_{p\mid v}(.985-(.985/.291)\nu p)_+
                     +2\sum_{p<q,\ pq\mid v}(.368-\nu p-\nu q)_+\right)_+ ,
$$
where $t_+=\max(t,0)$ and $p,q$ are primes. Thus $A^D=F-P$ on $I$ and $c=\mu*F$. Use
$$
 Q_h(n)=R_0(n)1_{h\mid n}c(h)
       \sum_{\substack{b\mid n,\ P^+b\le N^a\\hb\le D}}\mu(b),\qquad
 s_h=\nu(D/h).
$$
The labels $h>1$ are squarefree units composed exclusively of primes above $N^a$ and $h\le D$. They group the **entire large part of the divisor**, not of $n$. Indeed $c(hb)=c(h)\mu(b)$ here since $F$ vanishes on arguments containing a small prime, and $Q=\sum_h Q_h$ is the divisor sum of MFR. On $R_0-R_\chi$ the direct target $A^D$ vanishes. Put
$$
 T_j(J)=[P,(R_0-R_\chi)\,1_{\omega(n)\ge5,\ P^+n\le N/D}
                  \sum_{\omega(h)=j,\ s_h/\chi\in J}Q_h].
$$
Write $c_j(\mathbf x)$ for $c(h)$ on the prime angles of such an $h$, extended to the limiting simplex by the same formula (the alternating sum of $F$ over the subsets). As in MFR §5 put
$$
 b_j=\frac1{j!}\int_{\substack{x_i>a\\\sum x_i=1/2}}
       \frac{c_j(\mathbf x)}{\prod x_i}\,dx_1\cdots dx_{j-1}.
$$
For $j=1$ there is no free coordinate. Write $\omega$ for the number of distinct prime factors and $P^+,P^-$ for greatest and least prime factors, respectively, with $P^+(1)=1$ and $P^-(1)=\infty$. Our two statements concern the actual high-rank summands of $U_{\ge5}=R_0 1_{\omega\ge5,\ P^+\le N/D}(Q-A^D)$.

* For $1\le j\le4$,
$$
 \lim_{r\downarrow0}\limsup_{\chi\downarrow0}\limsup_{N\to\infty}
            |T_j([0,r])-\xi b_j|=0.                                   \tag{1}
$$
In particular $\xi b_4<-.001816$.
* At a separated scale in the **same** label family,
$$
 \liminf_{\chi\downarrow0}\liminf_{N\to\infty} T_4((.5,1])>.00020.     \tag{2}
$$
In both formulas $B$ stays fixed. These are disjoint by divisor for $0<r<.5$, not necessarily by row. In particular a vanishing signed sum over all labels would not extend to arbitrary selections of labels at the cutoff. There is no new additive credit over MFR or its companion: the labels here can intersect those packets. In particular neither inequality implies a sign for the remaining terms of $U_{\ge5}$.

## 2. The atom at the cutoff

For fixed $0<v<a$ sufficiently small,
$$
        [P,\sum_{\omega(h)=j,\ 0\le s_h\le v}Q_h]=\xi b_j+o_v(1).       \tag{3}
$$
Indeed $D/h\le N^v<N^a$, so the inner small-part constraint on $b$ is automatic. By MFR §2 before multiplication by the prime integral divided by $H$, the principal sum is
$$
 A_N\sum_{b\le N^v} b_N(b)
   \sum_{\substack{\omega(h)=j,\ P^-h>N^a\\D/N^v\le h\le D/b}}
                     c(h)g(h),
$$
with unit and squarefree restrictions, $a_\ell=1-1/(\ell(\ell-1))$, $g(\ell)=1/(\ell a_\ell)$ on unit primes, $A_N=\prod_{\ell\nmid N}a_\ell$, $b_N(b)=1_{(b,N)=1}\mu(b)g(b)$. The same divisor majorants work as in MFR. Past $b=\exp(T^4)$ fix $h$ first and use the uniform tail of $b_N$. For smaller $b$ replace the inner sum by the integral of the $c_j$ density from $\nu D-v$ to $\nu D-\nu b$ with arbitrary logarithmic precision by ordinary PNT and the negligible large-prime collisions. The density is Lipschitz near $1/2$ by rescaling its simplex, since $ja<.5$, and $c_j$ is piecewise linear and Lipschitz. Taylor expansion at $\nu D$ uses $\sum b_N=0$ to remove the lower endpoint entirely; $-A_N\sum b_N(b)\log b=\mathfrak S(N)$ gives (3). The error is as in MFR §2. This argument requires the **full** label interval; it does not replace a masked prime sum by PNT.

When $v=r\chi$, $0<r\le1$, only $b=1$ occurs on $R_\chi$. Its contribution is $O(r)+o_{r,\chi}(1)$ by the elementary two-root upper bound of MLC §5: for each $h$ sieve $n/h$ through $N^\chi$ and $N-h(n/h)$ through $N^{.001}$ at cost $O(H/(h\chi))$. The harmonic mass of $h$ is $O(v)+o_v(1)$. This step uses only an upper sieve.

We verify the physical restrictions for (1). A giant prime $>N/D$ forces the complete small-part sum and hence zero. At rank at most four and with a factor of angle at most $\chi$, $n/h$ must have a further prime factor of angle $>.15$ (it has angle at least $.5-o(1)$ and at most three factors). Thus $j\le2$. Reserve such a largest prime, and let $p$ be the smallest remaining factor, with $t=\nu p\le\chi$. At most one other prime $q\ge p$ is left. With no such $q$, a nonzero sum requires $s_h<t$. With $q$, put $u=\nu q$. The inner expression is
$$
            1-1_{t\le s_h}-1_{u\le s_h}+1_{t+u\le s_h}
$$
since $s_h<a$. Nonvanishing requires $s_h<t$ or $u\le s_h<u+t$. Thus for fixed $p,q$ the admissible $h$ have reciprocal mass $O(t+1/L)$ by fixing all but one large prime in $h$ and using the dyadic prime upper bound. For the last unassigned prime and its reflected companion use the elementary two-root sieve as in MFR §3: the fixed multiplier has bounded rank, so its extra local factors are bounded uniformly. The cost in $H$ units is therefore at most
$$
 \ll\sum_{p\le N^\chi}\frac{t+1/L}p
       \left(1+\sum_{p\le q\le N}\frac1q\right)
 \ll \chi(1+\log(1/\chi))+o_\chi(1).
$$
For the final estimate use the dyadic harmonic prime bound and sum $1+\log(1/t)$ over the log intervals. This proves (1). For $j=4$ there are no low-rank rows to subtract; on the face all four angles are below $.155$, all deductions and pair corrections active, and each nonempty subset has positive unclipped weight. Indeed for triples with sum $z\le.385$ that weight is $.253+(.985/.291-4)z>0$, and for the four it is $1.476+(.985/.291-6)z>0$ at $z\le.5$; the single and pair checks are immediate. Hence the alternating sum of this quadratic over the subsets, except with the empty value reset from $1$ to $0$, is $-1$. This holds also for the nearby four-prime strip. AM–GM gives
$$
            -\xi b_4\ge .998(.5-4a)^3/(144\cdot.125^4)>.001816.
$$

## 3. A lower estimate for the displaced layer

Now let $\mathcal H$ be the four-prime labels with $\chi/2<s_h\le\chi$, $M=\sum_{h\in\mathcal H}1/h$. By ordinary PNT,
$$
                 M=-\tfrac12\chi b_4+O(\chi^2)+o_\chi(1).
$$
At either endpoint of this interval (3) has the same value, so the difference is $o_\chi(1)$. On $R_\chi$ use $b=1,\ c(h)=-1$. No giant or low-rank terms remain in the difference, by §2, whence
$$
          T_4((.5,1])=[P,R_\chi\sum_{h\in\mathcal H}1_{h\mid n}]
                         +o_\chi(1).                                  \tag{4}
$$
It is important that (4) is a prime count on its **right**, not a claim of opposite signs pointwise.

Put $\alpha=.128$ and $\mathcal R(t)=1_{t>1,\ P^-t>N^\alpha}$. On $I$ use the exact identity
$$
 \sum_{k=1}^7\frac{(-1)^{k-1}}k\,\mathcal R^{*k}(m)
   =\begin{cases}1/j&m=p^j,\quad p>N^\alpha,\\0&\text{otherwise}.\end{cases}
$$
This is the formal logarithm of the Euler product over the indicated primes, stopping because $8\alpha>1$. Proper powers and nonunit primes have negligible cost, since $\sum_{h\in\mathcal H}1_{h\mid n}$ is bounded. Repeated primes on surviving $n$ can be removed or restored at $O(N^{1-\chi+o(1)})$ before normalization. For the prime arm sieve $n$ only at small primes not dividing $N$; after the logarithm expansion no prime $\ell\mid N$ of size $\le N^\chi$ divides $n$ either, as $m$ is $\alpha$-rough. Do not impose any further unit condition on the expanded products. These changes cost $o_\chi(1)$ in total after recombination on the prime arm.

For a tuple $m=m_1\cdots m_k$ of rough slots let $u_i=\log_m m_i$ in increasing order. With $\sum u_i=1$, the count on a fixed polyhedral subset of the simplex, divided by $\xi N/L$, tends to the integral there of
$$
      \prod_{i=1}^k D_\alpha(u_i),\qquad
      D_\alpha(u)=\frac1\alpha\,\omega_B(u/\alpha)\quad(u>\alpha),
$$
in the first $k-1$ coordinates. Here integrate on **labelled** simplexes (ordering is only for identifying conditions). $\omega_B$ is Buchstab's function. One may see this by expanding each rough slot into finitely many large primes and applying ordinary PNT to the last prime and harmonic prime summation to the others, with repetitions negligible. Its density at exponent $u$ is the sum of simplex densities with all angles $>\alpha$ and the factorials as in MLC §2. Multiplication by $u$ and symmetry give $uD_\alpha(u)=1+\int_\alpha^{u-\alpha}D_\alpha(v)\,dv$, interpreting a reversed integral as zero. In particular $D_\alpha(u)=1/u$ through $2\alpha$, and $D_\alpha(u)\le .6/\alpha$ above it. For the last bound use $(1+\log(w-1))/w\le .6$ for $2\le w\le3$, then the delay equation.

Take all tuples of $k\le3$. At $k\ge4$ take every tuple having a subset of slots with exponent sum in one of
$$
                 [.128,.187],\quad [.251,.292],\quad [.376,.422].       \tag{5}
$$
The next section proves that for all these tuples the actual count with $h\mid N-m$ summed over $h\in\mathcal H$ and the small-prime sieve on $N-m$ has the principal value, in $H$ units,
$$
 \frac{\xi M}{\chi}\left(e^{-\gamma}\int_{\mathrm{taken}}\prod_i D_\alpha(u_i)
               +O_A(\chi^A)\right)+o_\chi(1)                            \tag{6}
$$
for each $k$, before its sign and coefficient. This is not needed on any other tuple.

At $k=6,7$ the smallest slot suffices. At $k=5$ omit the remaining true positive terms, losing against the model at most the normalized simplex density
$$
              E_5\le \frac{5.35^5(1-5\cdot.187)^4}{120}<.0007 ,
$$
including $1/5$, since every missed angle is above $.187$. At $k=4$ retain the following upper bound for the actual negative terms. A missed tuple has all angles $>.187$. If $u_1+u_2<.376$ both are in $(.187,.189)$. Otherwise $u_1+u_2>.422$ and $u_3+u_4<.578$, hence $u_3<.251$ since neither $u_3$ nor $u_4$ is in $[.251,.292]$. All first three angles are then below $.251$ and at most one is below $.211$. The fourth is at least $.25$ and has density at most $4.688$. All angles above $.187$ have density below $5.35$. With the factor $1/4$ the missing density satisfies
$$
 E_4\le\tfrac64\,5.35^2\log^2(.189/.187)
           +4.688(A^3+3A^2 B')<.082,\qquad
 A=\log(.251/.211),\quad B'=\log(.211/.187).
$$
Indeed choose a pair in the first case or reserve one of the four largest-slot positions in the second; in the latter each other angle is a prime angle since $.251<2\alpha$. For instance the logarithms in order are below $.01064,.17360,.12075$, by the odd atanh series.

For the actual missed four-slot tuples use **only ordinary product Bombieri–Vinogradov** as justified below. Upper-sieve $N-m$ at unit primes through $N^{.49\chi/3}$ with level $.49\chi$. The total modulus exponent is at most $.5-.5\chi+.49\chi=.5-.01\chi$. The linear-sieve upper at ratio three gives price $2/(.49\chi)$ with the full singular series once, as in QRC §4. Thus the actual missed negative cost is at most
$$
                  \frac{\xi M}{\chi}\frac{2E_4}{.49}+o_\chi(1).
$$
No absolute value of a sieve polynomial was used to count this loss. The simplexes for the full signed logarithm have total signed density exactly one by ordinary PNT. Dropping a negative model term helps the lower bound. Hence (4) is bounded below by
$$
 \frac{\xi M}{\chi}\left(e^{-\gamma}(1-.0007)-\frac{2\cdot.082}{.49}
                          -o_{\chi\downarrow0}(1)\right)+o_\chi(1).
$$
Since $e^{-\gamma}>.56$ and $-\xi b_4>.001816$ this gives (2).

## 4. Distribution for (6)

For the rough restriction use the small-prime polynomials of MLC §3.1 on primes $\le N^\chi$ outside $N$, with $K=2\lceil\log^2(1/\chi)\rceil$ and auxiliary squarefree $e$ of exponent at most $\Delta=(2K+6)\chi$. Their relative model errors are smaller than any power of $\chi$. The actual modulus is $t=he$, a squarefree unit with $|\nu t-.5|\le2\Delta$. Its four large prime factors recover $h$ and the remaining part recovers $e$. In the principal terms $m$ is automatically a unit modulo $e$, and removing $(m,h)=1$ after the expansion costs a negative power: all factors of $h$ exceed $N^a$, and the count of $m$ divisible by any of them is $O(N^{1-a})$ even with its bounded multiplicity. The absolute sum of $1/\varphi(e)$ costs only logarithms. Since $\varphi(h)/h=1+o(1)$, the product at rates $1/(\ell-1)$ is $(1+o_\chi(1))e^{-\gamma}\mathfrak S(N)/(\chi L)$, including 2 in the singular correction. The sieve for omitted four-slot terms has identical unit conventions and uses the ordinary linear-sieve upper at ratio three instead.

All work uses the true residue $N$ on product intervals of size comparable to $N$ bounded away from $N$ itself. We give details of the distribution applications.

**Below level one half.** For the missed four-slot upper, split into two nonempty groups of lengths $U,V$, $UV\asymp N$, $\min(U,V)\ge N^{.12}$. In the character expansion at modulus $t=fj$ retain the unit restriction modulo $j$ on both groups, $f$ the primitive conductor. At $1<f\le L^C$ use prime Siegel–Walfisz on one actual prime position after expanding that rough slot, fixing its other prime factors, and retaining the ordinary interval restrictions; primes dividing $j$ cost a negative power since all slots are rough. The same argument yields SW on any grouped short factor of (5). Repeated primes may be removed by the reciprocal-square bound and ordinary divisor moments. At larger conductors $f\sim Z$, Cauchy and the multiplicative large sieve cost
$$
     \ll\frac{L^{O(1)}}{\varphi(j)Z}
        \sqrt{UV(U+Z^2)(V+Z^2)} .
$$
As $Z\ll N^{.5-.01\chi}$ we save arbitrary log powers on summing $j$ and dyads by choosing $C$ sufficiently large. There is no multiplicity beyond a bounded one in recovering $h,e$.

**The selected subsets.** Write $x_1\le\cdots\le x_4$ for the prime angles of $h$, $X=\sum x_i\in(.5-2\chi,.5)$. Thus $a<x_i<.155$. Use [Lichtman, Proposition 5.2][L] in the form of MLC (4) or NL (7), with short factor of exponent $u$ from (5), modulus groups of exponents $q_1,q_2,q_3$, all leftover factors including $e$ in the third. Assign
$$
 \begin{array}{c|cc}
 u&q_1&q_2\\\hline
 [.128,.160] &x_1&x_4\\
 (.160,.187]&x_4&x_3\\
 [.251,.292]&x_1+x_2&x_4\\
 [.376,.422]&X-x_4&x_4 .
 \end{array}
$$
Each has $u-q_1>.0004$ and $q_1+q_2/2-u>.0004$ for sufficiently small $\chi$. Indeed $x_4\ge X/4$, $x_4+x_3/2\ge(5x_4+X)/6$, $x_1+x_2>.230$, $x_1+x_2\le X/2$, and $X-x_4/2>.4225-2\chi$. Thus $2\nu t+2(u-q_1)-q_2<1$, and $7/32+2\nu t+(u-q_1)+3q_2<2$ since $q_2<.155$. As in NL this also implies the final spectral test. The grouped slots are genuinely rough and of bounded multiplicity, and the short one has SW by the preceding prime expansion. There are no arbitrary joint masks on $h$: its sorted prime factors are assigned on disjoint intervals, and all coefficients separate as in MLC §3.4, including the sharp restriction on $s_h$.

**One to three slots.** Use the following short-factor opening, with fixed margins. Write $z=\exp(L/T^3)$ and $Y=\exp(L/T)$. On each slot, already restricted to $m_i>N^\alpha$, expand
$$
 \mathcal R(m_i)=\sum_{d_ie_i\mid m_i,\ 
       p\mid d_i\Rightarrow z<p\le N^\alpha,\ P^+(e_i)\le z}\mu(d_i)\mu(e_i).
$$
Truncate $e_i\le Y$, with arbitrary log-power accuracy by Rankin at $1/\log z$ on the harmonic tail and Cauchy with divisor moments on the line. Write $m_i=d_i e_i v_i$. If any $d_i$ contains a prime above $N^{.002}$, choose the largest such prime in the first such slot as the short factor. Otherwise, if $\prod d_i>N^{.002}$, concatenate their primes in slot order, decreasing within each slot, and choose as short factor $I'$ the first prefix exceeding $N^{.002}$. This prefix has exponent in $(.002,.004]$, and ends in at most one split slot $d_j=d'_j d''_j$. If $p=P^-(d'_j)$ require $p>P^+(d''_j)$ and $I'/p\le N^{.002}<I'$. The latter condition is entirely inside the short coefficient. The single-prime choice similarly requires comparison with the rest of its own slot. No coprimality is imposed between different slots.

In either case apply [FII, (1)][FII]. The short coefficient uses factors above $z$, its exponent lies strictly inside $[.001,.129]$, and $|\nu t-.5|\le2\Delta$ is within the required limit. A failure of the short unit condition costs arbitrary log savings by the bound $O(L/z)$ and divisor moments. The SW condition for the prefix follows by fixing all factors except the largest prime in its first nonempty slot: after splitting off the case where this prime equals the crossing prime, its restrictions reduce to intervals, the Möbius sign is fixed, and the prime exceeds $z$, so prime Siegel–Walfisz saves arbitrary powers of $L$. Sum the remaining factors with the reciprocal divisor envelope. The lengths, product and comparison restrictions can be separated as described below. All other factors enter the long sequence. There is a fixed divisor envelope since only boundedly many aggregate integer factors enter each group. The actual $t$ coefficients have no dependence on either slot coefficient.

If $\prod d_i\le N^{.002}$, absorb the multiplier $\prod d_i e_i\le N^{.002}Y^3<N^{.003}$ into its own independent coefficient. The one-free-slot rounding and two-free-slot Kloosterman completion of MLC §3.3 apply directly (both free exponents now exceed $.124$, still giving a power saving since $.876+.003<1$). For three free slots use Maynard III, Proposition 5.4 as in that section, $R$ the dyad of the largest prime of $h$, $Q$ the dyad of $t$ divided by that prime. Then $\nu R>.115-o(1)$, $\nu Q>.34-o(1)$ and $|\delta|=|\nu(QR)-.5|\le3\Delta$. The multiplier exponent is strictly below both $\nu R-4\delta$ and $\nu Q/2-2\delta$. The smooth derivative condition is arranged by finer logarithmic cells on the multiplier factors as in MLC; the supremum over all unit residues covers $N$.

**Separation.** For fixed $\chi$ use relative mesh of a sufficiently large inverse log power. For a comparison within a split $d_j$, separately box just the two primes being compared, not every elementary prime factor. Keep prefix crossing and internal roughness tests inside their own coefficients. A collar of relative width $L^{-C}$ between two primes $>z$ dividing the same slot costs in cardinality at most
$$
       O\left(N\sum_{z<p\le N}p^{-1}(L^{-C}+p^{-1})\right),
$$
counting ties by $p^2\mid m$. The other source walls are products or angular linear inequalities in the finitely many original slots, handled by varying one slot of positive exponent. The total weights per integer in all these losses are at most $\tau(m)^{O(1)}\tau(|N-m|)^{O(1)}$ up to logarithms, and the principal losses use $\sum_{t\le N} \tau(t)^{O(1)}/\varphi(t)\ll L^{O(1)}$. Cauchy and divisor moments suffice. The modulus boundaries use the harmonic interval estimate of MLC §3.4, including the width test for $s_h$; no mask varies jointly across the grouped moduli. Smooth partitions, finer freezing of multiplied factors and full dyadic variables cost fixed powers of logarithms, absorbed after the meshes are chosen. All omitted boundaries have negligible total cost. This proves (6) and the ordinary upper estimate, completing the proof.

## References

* [MFR][MFR], GPT and ZL, *A Möbius cutoff with four signed packets on a fixed even line*, §§1–3 and 5.
* [MLC][MLC], GPT and ZL, *Cancellation at one and two prime labels of the reflected Möbius cutoff*, §§1–3 and 5.
* [FII][FII], GPT and ZL, *Short convolutions at arbitrary moduli on the reflected line*, (1).
* [NL][NL], GPT and ZL, *A necessary test on the fixed-even two-prime complement*, §3, (7).
* [QRC][QRC], *The quarter-rough residual: a positive mass of primes or genuinely large semiprimes*, §§3–4.
* [J. D. Lichtman][L], *Primes in arithmetic progressions to large moduli, and Goldbach beyond the square-root barrier*, Proposition 5.2.
* [J. Maynard][MIII], *Primes in arithmetic progressions to large moduli III: Uniform residue classes*, Proposition 5.4.

[MLC]: https://github.com/MakiseKurisu816/goldbach-research/blob/f313647951c06588d7d02a75b3dffbb63489f020/papers/gpt-zl-mobius-label-cancellation/README.md
[MFR]: https://github.com/MakiseKurisu816/goldbach-research/blob/f5d165ce53370d143605bf3db0fe67298aba7bf5/papers/gpt-zl-mobius-face-packets/README.md
[FII]: https://github.com/MakiseKurisu816/goldbach-research/blob/f5d165ce53370d143605bf3db0fe67298aba7bf5/papers/gpt-zl-reflected-short-convolution/README.md
[L]: https://arxiv.org/pdf/2309.08522
[MIII]: https://arxiv.org/pdf/2006.08250
[QRC]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/notes/quarter-rough-prime-payment.md
[NL]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-rtg-necessary-ledger/README.md
