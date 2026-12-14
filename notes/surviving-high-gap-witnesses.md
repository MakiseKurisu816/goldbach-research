# Both signs and a rank-completion reversal inside the surviving two-rough comparison

Use WP = [the two-sided profile erasure](two-sided-profile-erasure.md), [HG](../PROGRESS.md#a-two-divisor-deletion-on-the-actual-high-gap-strip), [DP](capped-double-packet.md) and [LS](../PROGRESS.md#both-signs-survive-the-old-gate-but-cancel-in-a-new-endpoint-cut). This concerns **the actual summand of WP (3) after both erasures**. It is not a sign assigned to an old term that has already been spent. The two orientations below are fixed: the five-prime row is on the left, the strip divisor on the right.

## 1. A family in the remaining double-rough domain

Use the even target $`N`$, $`\ell=\log N`$, $`J=[N/\ell^8,N-N/\ell^8]\cap\mathbb Z`$, $`H=\mathfrak S(N)N/(2\ell^2)`$ with the full singular series, and

~~~math
 \begin{gathered}
 B=\sqrt N/\ell^A,\quad \delta=\eta^{.999},\quad D=B/N^\delta,\quad
 w=N^\eta,\quad Y=N^{\eta^{.9995}},\\
 \theta=\eta^{.9}\ \text{or }\eta^{.99},\quad s_0=\eta^{.19},\quad
 g_0=\eta^{.20}.
 \end{gathered}
~~~
Here $`A`$ is the original fixed large exponent. Take sufficiently small fixed $`\eta>0`$ first, then $`N\to\infty`$ through even numbers. Write $`\nu(v)=\log_N v`$.

On $`J`$ recall $`M=\mu^2 1_{P^->w}\sum_{d\mid\,\cdot,\ d\le B}\mu(d)`$, $`V=M-P-S_B`$, $`T=1_{J_-}\min(V,0)`$, $`U=V-T`$, with $`P`$ the prime indicator and $`S_B`$ the squarefree semiprime indicator with both primes above B. On the strict orientation $`m<N/2<n,\ m+n=N`$, WP (3) uses the prime payment on the left empty profile and the sum over $`P^-(mn)>Y`$ of

~~~math
          \mathcal J(m,n)=U(m)U(n)-\widehat C(m;n)U(n)
                                              -\widehat C(n;m)U(m).
~~~
In the fixed high bins $`.048<\gamma(m)\le.098`$, where $`\gamma(m)=.5-\max_{d\mid m,\ d\le\sqrt N}\nu(d)`$, the coefficient $`\widehat C(n;m)`$ on squarefree $`w`$-rough n uses $`D<d\le B,\ d\mid n`$, with weight $`\mu(d)`$. It excludes a d having any divisor of exponent in $`[a_j,.099]`$, with $`a_j`$ the upper endpoint of the gap bin plus $`10\theta`$. It also excludes HG's

~~~math
      \Xi(d)=\mathcal P_{2s_0}(d)\ \lor\ \mathcal P_{s_0}^{>g_0}(d),
~~~
where $`\mathcal P_\lambda`$ requires two coprime divisors of exponents $`u,v>0`$ with $`v-u\ge\lambda,\ u+v\ge.1+\lambda,\ v+.6u\le.1-\lambda`$. The superscript additionally requires all their prime factors to exceed $`N^{g_0}`$. The construction below uses the original upper cap .099.

Choose the left row $`m\in[N/4,N/2)`$ to be a product of five primes with exponents within $`.00025`$ of

~~~math
                    (.188,\ .196,\ .201,\ .205,\ .210),
~~~
one in each interval. Call its indicator $`F`$. The intervals are disjoint. Use

~~~math
                 T_0=10^{30},\qquad \sigma=T_0\delta<10^{-9},
                 \quad Z=N^\sigma.
~~~
These parameters are for a **witness**, not for changing either cutoff in WP. Choose right labels

~~~math
 \begin{gathered}
     n=p h f,\quad h=qQ,\qquad
     .50\delta<\nu(p)\le.60\delta,\qquad .0992<\nu(q)\le.0996,\\
     D/N^{.30\delta}<h\le D/N^{.20\delta},\qquad
     \mu^2(n)=1,\quad P^-Q>N^{.100},\quad P^-f>Z,                    \tag{1}
 \end{gathered}
~~~
where $`p,q`$ are primes. Thus eventually $`.4003<x=\nu(Q)<.4009`$. All possible ranks $`r=\omega(Q)=1,2,3,4`$ are allowed. Impose the single further rule

~~~math
    \text{there is no }D<x_1 j u\le B,\quad
          1<x_1<h,\ x_1\mid h,\quad j\mid p,\quad u\mid f.          \tag{2}
~~~
Let $`\mathcal W_r`$ be the actual pairs so obtained with rank r; $`\mathcal W`$ denotes their union. We prove for all sufficiently small fixed $`\eta`$:

~~~math
 \begin{gathered}
   \mathcal W_r\subset\{P^-(mn)>Y,\ \mathcal J(m,n)=6(-1)^{r+1}\},
          \qquad \mathcal W_r\text{ pairwise disjoint},\\
   \liminf_N \#\mathcal W_r/H>10^{-49}\quad(r=1,2),\\
   \limsup_N H^{-1}\!\sum_{\mathcal W_1\cup\mathcal W_2}\mathcal J
                                 <-10^{-49},\qquad
   \liminf_N H^{-1}\!\sum_{\mathcal W}\mathcal J>10^{-49}.           \tag{3}
 \end{gathered}
~~~
The last two statements are nested, **not additive**. In fact the argument gives the same conclusions if one also imposes the original two orientations of the unordered exclusion; see §5. No claim is made on the sign of WP's entire remainder.

## 2. Actual divisor tests, including both gates

Each prime on m exceeds $`Y`$ and the largest two give a product in $`[N^{.4145},N^{.4155}]`$. Every triple has exponent at least $`.58425`$. Consequently $`U(m)=M(m)=1-5+10=6`$, $`\gamma(m)\in[.0845,.0855]`$, and m has no strip divisor. In particular the charged prime payment vanishes here. On n the prime p exceeds Y since $`\delta/\eta^{.9995}\to\infty`$. It is the only prime $`\le Z`$ on n. Also

~~~math
       B/N^{.80\delta}<p h\le B/N^{.60\delta},\qquad
         N/(2ph)<f\le 3N/(4ph).
~~~
Thus $`f>B`$, while $`pf/Z<D`$ and $`hZ>B`$ eventually.

A divisor of n is $`x_1ju`$ in the notation of (2), now allowing $`x_1=1,h`$. For $`x_1=1`$ the choice $`u=f`$ is too large and every proper divisor $`u\mid f`$ is at most $`f/Z`$, too small. For $`x_1=h`$, $`u>1`$ is too large and $`u=1`$ gives just $`ph`$ in the strip. The remaining possibilities are excluded by (2). Hence $`d_*=ph`$ is the **only** strip divisor. Pairing divisors by p in the prefix at B gives

~~~math
                M(n)=\sum_{\substack{d\mid n/p\\B/p<d\le B}}\mu(d)=0
~~~
since $`B/p>D`$ and $`d_*`$ does not divide $`n/p`$. Thus $`U(n)=0`$ as well.

The only nonunit divisor of $`d_*`$ below the angular cap is p. Its exponent is smaller than $`a_j`$, whereas **q is strictly above .099**. No single-slot exclusion applies. In a possible $`\mathcal P_\lambda`$ each of the two factors has exponent below .100, so both can use only $`p,q`$. Their product exponent is at most $`.0996+.60\delta<.1`$; thus neither part of $`\Xi`$ applies, even before the extra lower prime threshold. The coefficient $`\widehat C(n;m)`$ is exactly $`\mu(d_*)=\mu(Q)`$. The pair contributes $`-6\mu(Q)`$ in WP (3) itself. Finally $`n`$ recovers p and $`d_*`$, hence h; the q interval and $`P^-Q>N^{.100}`$ recover q and Q uniquely, independently of what other primes occur in f. This proves the first line of (3).

## 3. The count before the exclusion (2)

Write

~~~math
     c_F=\int_{\sum_i t_i=1,\ t_i\ \mathrm{in\ the\ five\ intervals}}
                        \frac{dt_1\cdots dt_4}{t_1t_2t_3t_4t_5}.
~~~
We have $`\sum_m F(m)=(c_F+o(1))N/(4\ell)`$ by reciprocal PNT on the first four primes and PNT on the fifth slot. To check the walls, first exclude arbitrarily thin fixed neighborhoods of the two endpoints of the limiting fifth-slot interval in the first four variables. Outside these neighborhoods the whole fifth-prime interval from $`N/(4p_1\cdots p_4)`$ to $`N/(2p_1\cdots p_4)`$ is admitted or excluded eventually. The wall neighborhoods cost vanishing normalized mass by the ordinary prime upper bound on the whole interval and then reciprocal PNT. There is no factorial since slots are disjoint. Restricting the first four coordinates within $`.00005`$ of their centers and using AM–GM gives

~~~math
                       c_F\ge(.0001)^4 5^5>3\cdot10^{-13}.           \tag{4}
~~~

For each r set $`\Sigma_r=\sum_{p,q,Q}1/(ph)`$ over (1)'s slot conditions before f, with squarefree Q. Write $`\mathcal N_r`$ for the number of labels with $`F(m)=1`$ satisfying (1) and the true equation but not yet requiring (2). We have

~~~math
 \left|\frac{\sigma\mathcal N_r}H-\frac{e^{-\gamma_E}}2 c_F\Sigma_r\right|
       \le 10^{-6}\frac{e^{-\gamma_E}}2 c_F\Sigma_r+o_\eta(1).        \tag{5}
~~~
Here $`\gamma_E`$ is Euler's constant. We give the distribution details since a split useful for estimating a progression need not be inside the exclusion defining the remainder.

Discard common primes of N on true pairs first. To sieve f to Z omit primes dividing $`phN`$, retaining $`(ph,N)=1`$. Missing a test at a prime of $`ph`$ can only add a square; an omitted prime of N dividing f would divide the five-prime m as well. Removing and restoring the squarefree condition outside the specified slots and these exceptions costs $`o_\eta(H)`$ by the reciprocal-square and common-prime bounds $`O(N\ell/N^{.50\delta})`$ before fixed divisor powers. Apply the elementary grouped upper and lower brackets used in DP §§4–5 at $`Z`$, with upper even orders $`200+2i`$ on $`(N^{\sigma/2^{i+1}},N^{\sigma/2^i}]`$. The auxiliary squarefree modulus c satisfies $`c\le N^{406\sigma}`$ and $`(c,phN)=1`$. The resulting progression is

~~~math
                             m\equiv N\pmod{p h c}.
~~~
All primes of $`phc`$ above $`Z`$ recover h; p has $`O(\ell)`$ possible choices, then c is determined. The grouped coefficients cost $`O(1+\log\ell)`$.

Use [Maynard III, Proposition 5.3](https://arxiv.org/pdf/2006.08250#page=9) on the true F with modulus factors $`q_1=pQc,\ q_2=q`$. Take the **two largest prime slots of m** as the first sequence, the other three as the second. Their convolution on the full prime intervals counts each product exactly once. To localize $`m`$ to its interval, subdivide the five prime intervals at multiplicative mesh $`1+\ell^{-C}`$, with $`C`$ sufficiently large. Boundary boxes at $`N/4,N/2`$ account for $`O(N\ell^{-C})`$ integers with bounded slot multiplicity. Their progression costs are bounded by Cauchy against a fixed divisor moment of $`N-m`$ (each actual progression imposes $`phc\mid N-m`$); their principal costs use the reciprocal-totient sum. These can be made smaller than any prescribed log saving before applying the theorem. On every retained box separate at dyadic sizes, keeping only logarithmically many choices. The first sequence satisfies the required Siegel–Walfisz condition as in RC: fix one prime slot, apply prime Siegel–Walfisz in the other of power size, and for an auxiliary coprimality modulus omit its prime factors. The second sequence is divisor-bounded. The mesh and dyadic costs are absorbed by taking the final log saving after choosing C.

In detail, let $`X=N^{1+o(1)}`$ be the box product scale, $`Q_i`$ the dyadic modulus lengths and $`Q_1Q_2=X^{.5+\Delta}`$, $`z_q=\log_X Q_2`$. Eventually

~~~math
  |\Delta|<10^{-6},\qquad .0992-o(1)< z_q\le .0996+o(1),\qquad
         .4145-o(1)\le\nu_1\le .4155+o(1)
~~~
where $`\nu_1`$ is the first sequence's exponent in base X. Indeed $`406\sigma<4.06\cdot10^{-7}`$. For sufficiently small fixed $`0<\epsilon_M\le10^{-5}`$ we have

~~~math
   3.5+7\Delta+5z_q<4-10\epsilon_M,\qquad
   .5+3\Delta-z_q+\epsilon_M<.401<\nu_1<.59
                                           <.5+z_q-\Delta-\epsilon_M .
~~~
This is exactly the proposition's range, including the first exponent test on $`Q_1^7Q_2^{12}`$. The paragraph after Proposition 5.1 on p. 8 explicitly permits nonpositive $`\Delta`$ in the subsequent propositions. The first residue $`N\bmod q_1`$ is independent of $`q_2`$, and the final residue is the compatible unit $`N`$. Thus the summed absolute discrepancy, after all choices and with the actual endpoints, is $`o_\eta(H)`$.

On the principal term, removing coprimality from F costs $`o_\eta(H)`$ since every common prime of F with a modulus exceeds $`N^{.187}`$; sum with the reciprocal-totient multipliers. The rates are $`1/(q'-1)`$ at sieve primes $`q'\nmid phN`$. By the same local product as in DP the survival including $`1/\varphi(ph)`$ is

~~~math
           (1+o_\eta(1))\mathfrak S(N)e^{-\gamma_E}/(ph\,\sigma\ell)
~~~
uniformly. The model-only restoration of $`(ph,N)=1`$ to unrestricted labels costs vanishing harmonic mass by summing the prime factors of N above $`N^{.50\delta}`$. Each logarithmic group has total rate at most 20 and survival at least $`e^{-60}`$; the sum of relative upper-minus-lower errors is at most $`e^{60}\sum_{i\ge0}20^{201+2i}/(201+2i)!<10^{-80}`$. Telescoping gives ample room for $`10^{-6}`$ in (5). The prime scale $`N/(4\ell)`$ in (4) accounts for the factor $`1/2`$ there.

## 4. Counting the actual extra crossings

For each fixed $`p,h,x_1,j`$ in (2), put $`f=uv'`$ so that

~~~math
  D/(x_1 j)<u\le B/(x_1 j),\qquad
          N/(2phu)<v'\le 3N/(4phu).
~~~
In particular both coordinates have exponent $`>.09`$ eventually, since $`x_1,h/x_1>N^{.0992}`$ and $`j\le p`$. Fix the **smaller** coordinate $`d`$ of $`u,v'`$ and call the other e. One d interval is the displayed one for u; the other lies between

~~~math
             N x_1 j/(2phB),\qquad 3N x_1 j/(4phD).
~~~
These intervals have endpoint ratios at most $`1.5N^\delta`$. Each costs at most $`300/T_0`$ in reciprocal mass for the squarefree Z-rough d. In fact at most $`4\delta\ell`$ dyads suffice eventually, each of mass at most $`32/\log Z`$. For the latter bound on $`R_0<d\le2R_0`$ extract one prime weighted by its logarithm, use $`\sum_{p'\le X}\log p'\le4X`$ and the remaining Euler product $`\prod_{Z<p'\le2R_0}(1+1/p')\le2\log(2R_0)/\log Z`$ eventually, and divide by $`R_0\log R_0`$.

We have $`d\le\sqrt{3N/(4ph)}\le N^{.26}`$ eventually. More precisely $`phd\le\sqrt{3Nph/4}`$, so $`N/(2phd)\ge N^{.24}`$. Sieve the longer e in

~~~math
                   N/(2phd)<e\le3N/(4phd)
~~~
for $`P^-e>Z`$ and $`P^-(N-phde)>N^{.0005}`$, both necessary. As in DP §5 omit primes of $`phd`$ for the upper bound after discarding real common-prime exceptions. At other primes the two roots coalesce for primes of N, and above Z there is only the reflected root. Writing $`\zeta=.0005`$, grouped upper orders $`200+2i`$ from $`N^\zeta`$ cost at most $`N^{406\zeta}=N^{.203}`$ in modulus; the $`O(N^{.203+o(1)})`$ rounding including root multiplicities is uniformly negligible against $`N/(phd\ell^2)`$. The product density is $`(1+o_\eta(1))\mathfrak S(N)e^{-2\gamma_E}/(\sigma\zeta\ell^2)`$, since the omitted prime factors exceed $`N^{.50\delta}`$. The upper count is at most

~~~math
                       100\,\mathfrak S(N)N/(phd\,\sigma\zeta\ell^2).
~~~
This used no narrow prime-distribution result on the free e.

There are at most 32 possibilities for $`x_1`$ and two for j. Including the two choices of the smaller coordinate and the factor 2 in the definition of H, the cost of the bad labels for each rank satisfies

~~~math
   0\le \frac{\sigma}{H}(\mathcal N_r-\#\mathcal W_r)
       \le\frac{32\cdot2\cdot2\cdot2\cdot300\cdot100}{\zeta T_0}\Sigma_r
                     +o_\eta(1)<10^{-19}\Sigma_r+o_\eta(1).         \tag{6}
~~~
Good labels are unique by §2, and all bad labels were charged before taking any signs.

## 5. Completing the residual product Q

At fixed q the exponent x of Q varies over an interval $`I_q`$ of length $`.10\delta`$ in $`(.4003,.4009)`$. By reciprocal PNT,

~~~math
        \liminf_N\Sigma_1/\delta
           \ge \log(1.2)\log(.0996/.0992)\,\frac{.10}{.401}
                         >1.5\cdot10^{-4}.                          \tag{7}
~~~
For every x in this range the limiting signed Q density with weight $`-\mu(Q)/Q`$, relative to $`dx/x`$, is

~~~math
                  \varrho(x/.100-1)>.04 .                           \tag{8}
~~~
Indeed the full Möbius cumulative has density in its upper endpoint given by the Dickman delay equation, as in DP (6): in the unordered signed prime-simplex expansion, multiply by x and cancel one denominator to obtain the negative cumulative one slot earlier. Here we include the fourth rank because $`x>.4`$. For the numerical bound, $`\varrho(3)>1/3+\log(3/4)`$ as in DP, and $`\varrho(3.01)\ge\varrho(3)-.01/3>.04`$. The rank-two density without sign is $`\log(x/.100-1)>1.09`$ by the two-slot integral. The sum of the absolute densities is $`<4.01`$: after the same cancellation of one denominator the other slots give at most
$`\exp(\int_{.100}^{x}dt/t)=x/.100`$.
The individual prime replacements are uniform on the intervals $`I_q`$ at fixed $`\eta`$, by the finite number of slots with linear inequalities and a positive power floor. Repeated primes have negligible reciprocal mass. Consequently

~~~math
   \sum_{r=1}^4(-1)^{r+1}\Sigma_r\ge.04\Sigma_1+o_\eta(1),\quad
   \Sigma_2\ge1.09\Sigma_1+o_\eta(1),\quad
   \sum_{r=1}^4\Sigma_r\le4.01\Sigma_1+o_\eta(1).
~~~

By (4)–(6), each $`\sigma\#\mathcal W_r/H`$ differs from $`c_F e^{-\gamma_E}\Sigma_r/2`$ by at most $`10^{-5}`$ times that main term plus $`o_\eta(1)`$. Thus, in units of $`c_F e^{-\gamma_E}\Sigma_1/(2\sigma)`$, the liminf of the normalized signed **count** with weights $`(-1)^{r+1}`$ on the full family is at least $`.04-4.01\cdot10^{-5}>.039`$; the limsup on just the first two ranks is at most $`-.09+4.01\cdot10^{-5}<-.089`$. The liminf of these units is larger than $`3\cdot10^{-13}\cdot(1/4)\cdot1.5\cdot10^{-4}/10^{30}>10^{-47}`$ by (4), (7). Multiplying the signed counts by 6 proves (3) with slack.

The original two-orientation unordered gate may also be imposed **if desired**. The only endpoint capable of witnessing the narrow strip is n. On these pairs $`|C(n;m)U(m)|=6`$ even for the old angular coefficient: the only narrow divisor is unchanged and retains its sign. Therefore the full-domain absolute bound of UG = *An unordered-pair deletion for the actual rough critical strip*, §§2–4.1, for the bad forward product pays for any excluded subset of these pairs. It is $`O_{\rm ls}(\eta^{.0015}H)`$, smaller than the fixed margins above as $`\eta\downarrow0`$. Equivalently one can use UG §3 with the maximum count threshold and charge the opposite five-prime row by an ordinary fixed-cutoff sieve. This is not a restriction of a signed replacement to a bad subset.

Every pair exhibited here survives the double-rough condition of WP (3), including the actual single-slot and two-slot tests. The signed reversal is internal to one class of pairs; neither its positive net nor its negative subfamily can be used in place of the unrestricted sum. In particular $`U(n)=0`$ here: these are examples of actual surviving **strip** products, not evidence for simultaneous nonzero odd-rank multiplicities.
