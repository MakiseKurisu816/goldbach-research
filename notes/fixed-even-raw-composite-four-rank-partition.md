# A four-rank raw composite partition at a fixed even target

Research note · GPT and ZL · December 16, 2026

Use the whole **raw composite** form of the [zero-core reduction](fixed-even-zero-intermediate-core-reduction.md) at an even target $N$, with the original true right slim weight $A$, its density $\rho$, the physical model $\rho R_Y$, and normalization $\mathcal H_N$. The variable zero-core roughness exponent is $\nu\to0$ as in that reduction. The original right allowance before left angular charges is $>.48985\mathcal H_N$, and the certified bound on its angular density coefficient is $C_A<2.3170475$.

Here are two disjoint genuine composite deletions on that raw partition:
* all composites whose **true least prime** is at most $N^{.112}$;
* all composites with at least five primes and true least prime greater than $N^{.112}$.

Their total upper debit is **less than $.2089\mathcal H_N$**, including the fixed sieve smoothing choice below. It follows that an upper bound of **$.280\mathcal H_N$** suffices on the remaining raw left ranks **2, 3, 4** with least prime greater than $N^{.112}$. This is an alternative to both earlier [bounded-rank partitions](fixed-even-raw-composite-eleven-factor-partition.md), not an addition to their charges. It is not an upper bound for the rank-2/3/4 remainder.

## 1. A marked lower sieve for the whole actual right source

Write $k=pw$ with $p$ the true least left prime and $w$ having no prime below $p$. In the marked range $p\le N^{.112}$ the cofactor $w$ is polynomially large, so the marked left integer cannot be prime. Put $a=\log_N p$. Use ordinary absolute product BV at total exponent $.4999$ below $a=.102$. On $.102\le a\le.112$ use **total** exponent $d_1=.5097$, i.e. residual lower-sieve level $N^{d_1}/p$ on $w$. The improved assertion is needed for the lower sign only.

Here is the modulus audit for the improved band. Let $b$ be the log exponent of the genuine least right prime, so $.115\le b\le.49$. This true prime is the Siegel–Walfisz input and the complementary genuine product is the other factor in [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20). Both true right ranks are allowed. Split the residual well-factorable sieve label into two factors. Choose the first modulus cap at $q_1=b-\kappa$ in exponent notation, with $\kappa>0$ fixed sufficiently small. If $b\le .390$, put the literal $p$ at the middle cap (the third cap stays positive) and use
~~~math
 (q_1,q_2,q_3)=(b-\kappa,a,d_1-a-b+\kappa).
~~~
The strict exponent walls, besides $q_1<b$, are
~~~math
 2b+q_2+2q_3,\qquad
 \theta+b+q_1+5q_2+2q_3,\qquad
 2\theta(b+q_3-q_2)+b+q_1+5q_2+2q_3
~~~
with ceilings $1,2,2$, where $\theta=7/32$. In this case their bounds before tiny boundary reserves are $2d_1-a+2\kappa$, $\theta+2d_1+3a+\kappa$, and $(2+2\theta)d_1+(3-4\theta)a+(1+2\theta)\kappa$. They have strict margins throughout. If $b>.390$, absorb the mark $p$ into the first split factor and use $(b-\kappa,d_1-b+\kappa,0)$. The first wall is at most $.9997+\kappa$. At zero cap slack, the other two walls are at most $1.59725$ and $1.496757$, using $b>.390$ directly. The mark fits in the first cap because $a\le .112$. One may replace a zero-sized cap by a single supported value or a tiny positive allowance and refine the boxes. All these statements concern the actual fixed residue $N$, not an average over residues.

For the lower sieve use the finite well-factorable remainder of [Iwaniec's linear sieve, as stated in Matomäki–Shao, Lemma A.1](https://arxiv.org/pdf/1512.03213#page=30). This gives the lower main $f(s)$ up to a fixed arbitrarily small error, $s=(d-a)/a$, and finitely many well-factorable remainder coefficients at the residual level. We do not assume that the original sharp Rosser lower weights are one well-factorable sequence. Freeze the marked $p$ in log-fine multiplicative bins; sieve through the lower bin endpoint and correct its collar by a positive count of integers divisible by $p$ and a prime in the same bin. PNT harmonic estimates for these bins give arbitrary log savings, and the additional unit floor over the two prime labels is power-small because each has exponent at most $.112+o(1)$. Thus every residual sieve prime is strictly smaller than the literal mark. When the mark is absorbed into the first factor it is recovered as its unique largest prime; the weights of this factor remain bounded.

For each coefficient's convolution split, filter the two factors separately to squarefree labels supported on allowed non-target primes. Enforce squarefreeness of their product by the coprimality expansion. Fix common-divisor labels up to a prescribed log power and absorb their squares into a modulus cap using the strict reserves. The larger labels give trivial remainder $O(N L^C\sum_{h>L^K}h^{-2}+N^{.51+o(1)})$, from the harmonic main term and the number of modulus tuples. The needed lower-sieve mark and all factorizations thus satisfy Proposition 5.2 after dyads. All angular cuts and radial endpoints of the true right weight may be handled by log-fine literal-prime boxes; the positive boundary covers use the same subboxes and theorem. The true least prime still supplies interval Siegel–Walfisz (no high-frequency phase is put on it). Fixed divisor multiplicity of the remaining one/two true factors is harmless here. Primes dividing $N$ are excluded in the sieve, and every right constituent exceeds $N^{.115}$, so all true right objects are automatically units at these marked moduli (whose prime factors are at most the marked left $p$). This is a lower bound for the full real $A$ on the selected band, not a replacement by prime-like weights.

## 2. Exact model comparison via Buchstab, not a flat rough density

For fixed $p$ in a fixed positive exponent cell, scalarize the Ramanujan model against the largest actual prime of $w$ by weighted prime BV and then evaluate the true rough companion by the literal prime product PNT. The leading coefficient on the companion is
~~~math
 \frac{\omega((1-a)/a)}{aL},
~~~
where $\omega$ is Buchstab's function. This is generally **not** exactly $e^{-\gamma}/(aL)$ at fixed $a$. The formula also follows from the positive angular convolution of the prime harmonic measure $1_{t\ge1}\,dt/t$: its density away from the unit atom is $\omega(t)$, with $(t\omega(t))'=\omega(t-1)$ for $t>2$ and $\omega(t)=1/t$ on $(1,2]$. In the true lower-sieve count the corresponding lower coefficient is $e^{-\gamma}f(d/a-1)/(aL)$. The singular factor, the right density and the marking harmonic density are common. All repeated-prime or target-prime exceptions cost negligible mass. First do the comparison on fixed positive exponent intervals, and extend the lower endpoint to the variable rough floor by the usual uniform fundamental-lemma gap $e^{-c/a}$, whose normalized harmonic integral against $a^{-2}\,da$ converges at zero. This avoids using a fixed-rank approximation at arbitrarily small $a$.

Thus the upper debit for the negative centered raw composite term is bounded by
~~~math
 C_A\int_0^{.112}
   \bigl[\omega(1/a-1)-e^{-\gamma}f(d(a)/a-1)\bigr]\,\frac{da}{a^2},
 \qquad d(a)=
 \begin{cases}.4999,&a<.102,\\ .5097,&a\ge.102 .\end{cases}
~~~
Dropping the central radial factor $.998$ when taking the positive numerical upper is harmless. The lower-sieve fixed smoothing error is chosen small after these fixed angular intervals are set.

Replace $\omega$ in the integral temporarily by $e^{-\gamma}$; the resulting integral has the exact primitive
~~~math
 \int_0^a e^{-\gamma}\bigl(1-f(d/t-1)\bigr)\,\frac{dt}{t^2}
       =\frac{e^{-\gamma}}a\bigl(F(d/a)-1\bigr),
~~~
using $(sF(s))'=f(s-1)$ and $s(F(s)-1)\to0$. For $3\le x\le5$ the normalized function $xF(x)/(2e^\gamma)$ is $1+C(x-3)$, with $C(t)=\int_0^t\log(1+r)/(2+r)\,dr$. Directed substitution at the three relevant endpoints gives the switched debit for the flat part less than $.072657\mathcal H_N$ using $C_A<2.3170475$.

The actual Buchstab correction is less than $.000038\mathcal H_N$ in absolute value. In detail, put $u_0=(1-.112)/.112=111/14$. For $u>2$, $u\omega'(u)=-\int_{u-1}^u\omega'(t)\,dt$. If $B_n$ is the supremum of $|\omega'|$ on $[n,n+1]$, then $B_n\le B_{n-1}/n$ for $n\ge3$, and the explicit $\omega(u)=(1+\log(u-1))/u$ on $[2,3]$ gives $B_2\le1/4$. Thus $B_n\le1/(2n!)$. Using the standard limit $\omega(u)\to e^{-\gamma}$ (or the Laplace identity of this renewal equation) and Fubini,
~~~math
 \int_{u_0}^\infty|\omega(u)-e^{-\gamma}|\,du
 \le \int_{u_0}^\infty(t-u_0)|\omega'(t)|\,dt
 \le \frac{1}{784\cdot7!}+\frac{9}{14\cdot 8!}.
~~~
The substitution $u=1/a-1$ gives exactly the required integral correction; multiplying by $C_A$ gives the stated bound. Fix the lower-sieve smoothing and angular freezing errors to cost less than $.0004$ in normalized units. This choice is made before $N\to\infty$.

## 3. All remaining ranks at least five: model only

In the raw negative composite ledger the actual $-A$ is nonpositive on the remaining higher-rank sectors, so only the model main is charged. After the least-factor deletion, any such integer has all factors above $N^{.112}$ and rank at most 8. Weighted prime BV on the largest literal prime scalarizes $R_Y$ uniformly, and the angular mass is the integral of the reciprocal product on the rank simplex with the exact order normalization. A directed upper by the following simpler (lower-corner) grid suffices here.

Use mesh $1/1000$, scale $Q=10^{20}$, and array $u_i=\lceil Q\cdot1000/i\rceil$ for $112\le i\le1000$. Form upward-rounded ordered convolutions at scale $Q$. For rank $j$, at lower index sum $1000-m$, multiply by the Eulerian coefficient at $m-1$ in row $j-1$, and divide the sum by $j!(j-1)!1000^{j-1}$, rounding upward. The Eulerian factor is the cell slice volume, and the lower-corner reciprocal product bounds the whole cell from above. The upper angular integers for $j=5,6,7,8$ are respectively
~~~text
5596864056720737284
 258009596113501495
   2642733310029545
      1157674259298
~~~
at scale $10^{20}$. Their sum times $2.3170475$ is less than $.135721464$. Again we did not charge any negative actual contribution. Together with the low-least debit this gives
~~~math
 .072657+.000038+.0004+.135721464<.2089,
 \qquad .48985-.2089>.280 .
~~~

## 4. Replaying the switched part

For $x\in[3,5]$ set $r=(x-3)/(x-1)$. The positive series
~~~math
 C(x-3)=\sum_{n\ge2}\frac{2 r^n}{n}
             \sum_{0\le j\le(n-2)/2}\frac1{2j+1}
~~~
comes from $r=t/(2+t)$ in the integral. Every coefficient is at most 1 and $r\le1/2$, so the tail after degree 100 is at most $2^{-100}$. For $(x_0,x_1,x_2)=(.4999/.102,.5097/.112,.5097/.102)$, interval integer arithmetic at scale $10^{30}$ gives, respectively,
~~~text
 C(x0−3) ∈ [.378973379659565337453417114882,
             .378973379659565337453417114982]
 C(x1−3) ∈ [.284839566671168989703624125806,
             .284839566671168989703624125906]
 C(x2−3) ∈ [.405283893942463402966326801623,
             .405283893942463402966326801723].
~~~
The endpoints include the stated tail. Use $e^{-\gamma}>.56145948$; for example the next-sign Euler–Maclaurin bound for $H_{64}$ with a positive atanh lower sum for $\log 2$ bounds $\gamma$ above by $.5772156655$, and the odd degree-11 Taylor sum for its negative exponential gives that lower decimal. The switched flat integral in section 2 is
~~~math
 2(1+C(x_0-3))/.4999
 +2(C(x_1-3)-C(x_2-3))/.5097-e^{-\gamma}/.112.
~~~
Inserting the directed endpoints and $C_A<2.3170475$ yields the quoted $.072657$ bound. All deletions are in one raw prime-safe partition, so none of the previous midpoint or unique-prime charges is added to this calculation.

## 5. Alternative stronger least-angle floor $.1251$

A different partition keeps the same raw representation and same four surviving ranks, but raises their least exponent from $.112$ to **$.1251$**. The total directed debit is less than $.2072\mathcal H_N$ including a fixed $<.001$ allowance for the modified-sieve smoothing and bin limits. The two partitions are alternatives. This version also removes the middle-angle rank-3 and rank-4 sets described below.

Use the ordinary prime-safe small-band debit below $a=.080$ (less than $.001726747\mathcal H_N$ by the same [closed primitive](fixed-even-raw-composite-eleven-factor-partition.md)). For $a\in[.080,.1251]$ partition into cells $[m,m+1]/M$, $M=100000$, $8000\le m\le12509$. The two-way factorable lower weights in section 1 permit the following total levels, now depending on the right true least prime:
* For right least exponent $b\le.429$, use $d=(99760+m)/(2M)$. On a fine right cell take the first cap at its lower endpoint less $.001$, put the literal left least at the middle cap $(m+1)/M$, and use the remaining cap for the second residual factor. Right cells may be taken at most $10^{-5}$ in width. The strict exponent walls of section 1 are $<.9997$, $<1.719$ and $<1.69$; the third modulus cap is positive throughout.
* For $b\in[j,j+1]/1000$, $429\le j\le489$, use $d=(99700-100(j+1))/M$. Take the first cap $j/1000-.001$, absorb the literal left mark there, and put the second residual factor under the remaining cap; the third factor is a singleton. The walls are at most $.999$, $<1.89$ and smaller respectively, before a sufficiently small further dyadic reserve. The first cap is strictly below the least right prime.

Both residual factors in each split are supplied by the same lower-sieve remainder lemma and are supported entirely below the left least marker. The unit and coprime factors, marker reconstruction and sharp-bin collars are as in section 1. There is one useful distinction from section 1: in this enlarged interval the modulus can contain a prime that is a literal right factor. Every such prime is at least $N^{.115}$; replacing the exact right unit mean by the full true right density loses at most $N^{1-.115+o(1)}$ after the harmonic divisor-weighted modulus sum, since the set of integers divisible by a prime of the modulus has size $\ll N L/N^{.115}$. Thus this is not a claim that those larger unit restrictions are pointwise automatic.

Use the **exact Buchstab** upper model in each left-angle cell, and the lower linear sieve actual term. The upper left model coefficient in an infinitesimal cell is $\omega(1/a-1)/a^2$, and the actual lower is $2\overline f(d/a-1)/(a(d-a))$, as in section 2. The overall upper on the negative centered difference can replace their difference by its positive part. For the low right-$b$ sector the right angular coefficient is at most $2.3170475-.244=2.0730475$: the high sector is genuinely rank 2 with weight 1, and $\int_{.429}^{.49} db/[b(1-b)]\ge 4(.49-.429)=.244$. For a high bin $j$ its own positive right mass is at most $1000/[j(1000-j)]$ by monotonicity. These coefficients are used before the common factor $.998$.

Here is a directed replay requiring only arrays of positive integers. Take $G=250000$, $Q=10^{18}$ and build $\overline f_{\rm lo}$ by the recurrence in the [other raw partition](fixed-even-raw-composite-eleven-factor-partition.md), retaining both $\overline F_{\rm lo},\overline f_{\rm lo}$ as necessary. Build $\Omega_{\rm hi}$ for $\Omega(u)=u\omega(u)$, equal to $Q$ on grid indices $[G,2G]$, by
~~~text
Omega_hi[i+1] = Omega_hi[i] + ceil(Omega_hi[i+1-G]/(i-G)), i>=2G.
~~~
For each left cell set $t=m+1$ and let the model upper integrated coefficient (already scaled by $Q$) be
~~~text
U = ceil(M * Omega_hi[ceil(G*(M-m)/m)] / (m*(M-m))).
~~~
This uses monotonicity of $\Omega$ and of $a(1-a)$ on the relevant interval. For the low right sector put $d_n=99760+m$ and compute
~~~text
L = floor(4*M * f_lo[floor(G*(d_n-2*t)/(2*t))] / (t*(d_n-2*t))).
low += ceil(max(0,U-L) * 20730475 / 10^7).
~~~
For each high bin put $d_n=99700-100(j+1)$ and compute
~~~text
L = floor(2*M * f_lo[floor(G*(d_n-t)/t)] / (t*(d_n-t))).
high += ceil(1000*max(0,U-L)/(j*(1000-j))).
~~~
The endpoint choices are outward because $\overline f$ is nondecreasing and $a(d-a)$ is increasing over every displayed cell. The sums are $70999934500654012$ and $12705429310876199$. After multiplying their sum by $.998$ upwards and adding $1726746162162207$ for the ordinary low band, the normalized debit upper is $85264699246069358/10^{18}<.085265$.

Now omit every remaining rank $j\ge5$ by charging only its raw model. The grid of section 3 at $G=1000$, with minimum lower bin $125$ (an outward enlargement from $.1251$), gives combined model-only debit $<.064146\mathcal H_N$ for ranks 5–7. Rank 8 is impossible above $.1251$. Also omit rank 3 with least angle at least $.300$ by its same model-only bound $<.052420\mathcal H_N$ in the [other raw partition](fixed-even-raw-composite-eleven-factor-partition.md). For rank 4 with least angle at least $.225$, its simple simplex volume divided by the minimum reciprocal denominator gives debit $<.004338\mathcal H_N$; the corresponding angular upper at scale $10^{20}$ is $187588664954920099$. These sectors are mutually disjoint, and all are disjoint from the low-least-angle sieve deletion.

Thus the total is less than $.085265+.064146+.052420+.004338+.001=.207169$ including the stated smoothing allowance. The original allowance after these cuts is greater than $.28268\mathcal H_N$. The still-unproved $.280$ upper now only concerns true rank 2, rank 3 with least factor below $.300$, and rank 4 with least factor below $.225$, in each case with the true least factor above $N^{.1251}$. No earlier raw or midpoint charges are added to this table.

## 6. A margin-oriented four-rank partition with allowance greater than $.319$

There is a useful trade-off between the least-angle floor and the remaining allowance. Instead of section 5's $.1251$ floor, use **$.1192$** and delete all ranks $\ge5$ above it by raw model mass. This alternative has a simpler switched lower level and leaves a larger certified allowance. It is not additive to either earlier partition.

Use ordinary total level $.4999$ for $a\le .102$. For $.102<a\le .1192$, use total level $.5499$ when the true right least exponent $b\le.4498$, and $.5097$ otherwise. In the first region, if $b\le.415$ use caps $(b-\kappa,a,.5499-a-b+\kappa)$, keeping the true left mark in the middle. The third cap is positive throughout. The second wall is at most $.9978+2\kappa$, and the other bounds are $<1.677$ and $<1.60$. If $b>.415$ absorb the literal mark into the first cap $b-\kappa$ and put the rest in the second. Now $b+D+\kappa\le.9997+\kappa$ in both right ranges; the third and fourth walls are smaller than 2 with strict margins. Apply exactly the two-factor smoothing, marker reconstruction, target-prime and unit-mean treatments from sections 1 and 5. The right population with $b>.4498$ is precisely a literal semiprime range with right weight 1, of angular mass
$\log [(.49/.51)/(.4498/.5502)]<.162$.

To reproduce a convenient somewhat loose debit, on the improved bands use $\overline f(s)\ge\log(s-1)$ for $s\ge2$, which follows by integrating $(\overline f)'(s)=\overline F(s-1)/(s-1)$ and $\overline F\ge1$. Put $b_0=.1192$, $a_0=.102$, $d_0=.4999$. After temporarily replacing Buchstab by $e^{-\gamma}$, the per-unit-right-density debit for the chosen improved level $D$ is at most
~~~math
 B(D)=\frac{2(1+C(d_0/a_0-3))}{d_0}
 -\frac{2\bigl(C(D/a_0-3)-C(D/b_0-3)\bigr)}D
 -\frac{e^{-\gamma}}{b_0}.
~~~
This follows by changing variables $x=D/a$ in the improved-band lower integral. The same positive series for $C$ is valid above 5 too; here at degree 100 use the tail $r^{101}/(1-r)$, not the special $r\le1/2$ bound. At scale $10^{27}$, using $.56145948\le e^{-\gamma}\le.561459484$, directed bounds are:
~~~text
 B(.5499)  [32125672690540157713710307, 32125706247587137579483265]
 B(.5097)  [56013972600450140201100020, 56014006157497120066873020].
~~~
The upper mix $2.3170475\, B(.5499)+.162\,[B(.5097)-B(.5499)]$, using the appropriate opposite endpoints, is less than $.078307$. Now $u_0=(1-.1192)/.1192=1101/149$. The elementary Buchstab derivative estimate of section 2 gives
~~~math
 C_A\int_{u_0}^\infty|\omega(u)-e^{-\gamma}|du
 \le C_A\left(\frac{(91/149)^2}{4\cdot7!}+\frac{6}{5\cdot8!}\right)
 <.000112 .
~~~
For the last bound, for $n\ge8$ bound the linear integral by $n-6$ and its factorial tail by a geometric series of ratio at most $1/6$.

For ranks 5–8 above $.1192$, enlarge the angular domain to lower exponent $.119$ and use the lower-corner ordered convolution of section 3 at grid 1000, first index 119. The four angular uppers at scale $10^{20}$ are $3825897196950374364$, $123602199925203905$, $539911592491007$, and $5035906786$. Their sum times $2.3170475$ is less than $.091525$. Rank 9 is impossible. Consequently the total debit including a fixed $<.0005$ for sieve smoothing and bin limits is less than
~~~math
 .078307+.000112+.091525+.0005=.170444.
~~~
The original $.48985$ allowance leaves more than $.319406$. In particular **$.319\mathcal H_N$ is sufficient** for the retained actual ranks 2, 3 and 4 in this partition, with least factor above $N^{.1192}$. This is a looser (more favorable) sufficient ceiling, not an achieved upper bound. It trades a slightly smaller least-angle floor for more allowance than the $.1251$ version.

## 7. A refined four-rank allowance greater than $.330$

For the same $.1192$ left least-angle floor as section 6, refine the total levels as follows. Use ordinary $.4999$ up to $a=.1000$. When the true right least exponent $b\le.4423$, use the levels
~~~text
left a in [.100,.110] : .5499
left a in [.110,.115] : .5549
left a in [.115,.1192]: .5574
~~~
Use the first (unmerged) placement of section 6 for $b\le.415$, and the merged placement for $.415<b\le.4423$. The low branch has $2d-a\le.9998$ throughout and the high branch has $b+d\le.9997$; preserve these strict reserves by taking the cap and angular slack sufficiently small. The remaining spectral walls are below their ceilings by fixed margins. For the true right least-factor intervals $(.4423,.470],(.470,.480],(.480,.490]$ use the total levels $.5297,.5197,.5097$ respectively throughout the improved left band, in the merged placement. Their second walls again satisfy $b+d\le.9997$. All other marking, lower-weight and unit arguments in sections 1, 5 and 6 are unchanged.

The additional right density coefficients in those three high intervals are at most $.112,.041,.041$ respectively, from the ordinary log-odds semiprime integral in each bin (the right weight is 1). For the left side use the same conservative lower $\overline f(s)\ge\log(s-1)$. Directed bounds at scale $10^{27}$ for the four per-unit-right-density debit integrals are:
~~~text
low-right three levels:
 [28741266393770317697991736, 28741312836723337832222631]
high-right total level .5297:
 [40629671909399387620561659, 40629718352352407754791005]
high-right total level .5197:
 [47384655297386426612702707, 47384701740339446746932068]
high-right total level .5097:
 [55452558462576190610989549, 55452604905529210745218925]
~~~
These numbers can be replayed with the positive $C$ series of section 4, using its general geometric tail. First use the base integral from $0$ to $.1000$. For each subsequent left cell $[a,b]$ at level $d$, add
~~~math
 e^{-\gamma}(1/a-1/b)
 -\frac{2}{d}\bigl(C(d/a-3)-C(d/b-3)\bigr).
~~~
Use $.56145948\le e^{-\gamma}\le.561459484$, for example by the same Euler–Maclaurin formula with one more alternating correction and an even upper Taylor polynomial for the upper endpoint. Multiply the low-right upper by $2.3170475$; for the three extra high-right masses multiply each weight by the corresponding high-right upper minus the low-right lower. The resulting upper debit is $.069787$ before the Buchstab correction, which is below $.000112$ as in section 6.

For the high-rank model-only part at the exact $.1192$ floor, use ordered lower-corner convolution with grid $5000$, first index $596$, and scale $10^{27}$. The resulting normalized rank 5, 6, 7 and 8 model debits, including the factor $2.3170475$ but not the radial saving $.998$, are bounded by
~~~text
 86695914308196566720415409
  2758515399645589010300578
    11646988929689699665846
          89725414116791800
~~~
at that scale. Their total is below $.089467$. With fixed sieve-smoothing and cell error below $.0004$, the sum is less than $.159766$. The raw allowance consequently stays greater than $.330084$; **$.330\mathcal H_N$ is sufficient** on the remaining actual ranks 2, 3, 4 with least exponent above $.1192$. This is a threshold on the unproved remainder, not a new achieved lower bound for the number of Goldbach representations. The three alternative partitions in this note are not added together.
