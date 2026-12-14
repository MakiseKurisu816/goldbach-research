# Two-sided erasure by actual small products, with the exact left prime payment

This is a continuation of HP = [the high-gap profile sign law](high-gap-profile-sign.md), for precisely the transformed HG = [the transformed high-gap strip](../PROGRESS.md#a-two-divisor-deletion-on-the-actual-high-gap-strip). It includes the other gap cells, the reverse term, and the prime payment at the original cutoff. Absolute values below are **outside** the signed sum on each exact small-prime profile, not inside it. No sign assertion is made on an individual row or on the remaining double-rough product.

## 1. Statement and orientations

Use HP's even N, strict halves of $`J=[N/\ell^8,N-N/\ell^8]\cap\mathbb Z`$, $`\ell=\log N,\ l=\log\ell,\ H=\mathfrak S(N)N/(2\ell^2),\ B=\sqrt N/\ell^A`$ at the original fixed large A, and

~~~math
 \delta=\eta^{.999},\quad D=B/N^\delta,\quad
 \theta=\eta^{.9}\ {\rm or}\ \eta^{.99},\quad
 \sigma=\eta^{.9995},\quad w=N^\eta,\quad Y=N^\sigma .
~~~
The limit convention is always fixed sufficiently small $`\eta`$, then even $`N\to\infty`$, then $`\eta\downarrow0`$. Write $`O_{\rm ls}(\eta^cH)`$ for absolute normalized limsup $`O(\eta^c)`$; a superpower cost is $`O_{{\rm ls},j}(\eta^jH)`$ for every fixed j. Write $`\kappa=.0430356660\ldots`$ for the exponent of JR = *atg-fixed-B-joint-rough-negative-v1*. On J set

~~~math
 \begin{gathered}
 M=\mu^2 1_{P^->w}\sum_{d\mid\,\cdot,\ d\le B}\mu(d),\qquad
 V=M-P-S_B,\quad T=1_{J_-}\min(V,0),\quad U=V-T,\\
 \gamma(m)=.5-\max_{d\mid m,\ d\le\sqrt N}\log_N d,\qquad
 s(m)=\prod_{p\mid m,\ p\le Y}p,\qquad L_s(m)=1_{s(m)=s}.
 \end{gathered}
~~~
P and $`S_B`$ are the prime and balanced squarefree semiprime indicators, the latter requiring both factors above B. The profile uses primes, including the empty product 1. Brackets in this note are over the single orientation $`m\in J_-,\, n=N-m\in J_+`$.

Denote by $`\widehat C(m;n)`$ the actual first-argument coefficient in HG, including $`\mu^2(m)1_{P^-m>w}`$:
* For $`\gamma(n)\le.048`$, on each bin $`I_j`$ of width at most $`\theta`$, retain signed strip divisors $`D<d\le B,\ d\mid m`$ with **no** divisor of d in $`[N^{a_j},N^{.099}]`$, $`a_j=\sup I_j+10\theta`$. The first bin is $`[0,\theta]`$; write $`C_0(m)`$ for this univariate coefficient with $`a_0=11\theta`$.
* For $`.048<\gamma(n)\le.1-\eta^{.6}`$ use HP's same fixed and moving bin coefficients $`C_j^\#`$, including the two-divisor exclusion $`\Xi`$.
* For $`\gamma(n)>.1-\eta^{.6}`$ the strip is paired only with the true terminal right rank-three test, using HP's $`C_*^\#`$ there. Use zero coefficient when the terminal test is not present. Thus no terminal rank-five **strip** is reintroduced.

Set

~~~math
 \mathcal J(m,n)=U(m)U(n)-\widehat C(m;n)U(n)-\widehat C(n;m)U(m).
~~~
This is the symmetric product-minus-two-strip expression of HG, not a newly factored square. In particular it retains the terminal rank-five square. The underlying comparison in this orientation is

~~~math
                 g(N)/2=[|T|,P]+\sum_{m+n=N}\mathcal J(m,n)
                          +O_{\rm ls}(\eta^{\kappa-.001}H) .         \tag{1}
~~~
It follows from RC = *atg-fixed-B-rough-critical-strip-en* (1), MT = [the moving tenth-boundary strip](../PROGRESS.md#reaching-the-one-tenth-boundary-of-the-rough-strip) (1) and HG (3), since the added costs $`\eta^{.199},\eta^{.399}`$ are smaller and the midpoint is negligible. Here $`g(N)`$ is the full ordered prime count.

For any complete product $`s>1`$ define

~~~math
   \mathcal L_s=\sum_{m+n=N} L_s(m)\mathcal J(m,n),\qquad
   \mathcal R_{s,Z}=\sum_{m+n=N}L_s(n)1_{P^-m>Z}\mathcal J(m,n),
                 \qquad Z=w\ \text{or}\ Y .
~~~
We prove with the **same** $`D,\theta,\Xi`$, gaps, true signs and half endpoints

~~~math
 \boxed{\displaystyle
 \frac1H\sum_{s>1}
      \left(\big|\mathcal L_s+[L_s|T|,P]\big|
                   +|\mathcal R_{s,w}|+|\mathcal R_{s,Y}|\right)
         =O_{\rm ls}(\eta^{\kappa-.002}).}                          \tag{2}
~~~
The two right sums are alternatives, not additional counts in (1). In particular (2) permits any independently chosen subset of left profiles for the compensated left deletion. After removing all nonempty left profiles, use the right assertion with $`Z=Y`$ to avoid any overlap:

~~~math
 \boxed{\displaystyle
       g(N)/2=[L_1|T|,P]+
        \sum_{\substack{m+n=N\\P^-(mn)>Y}}\mathcal J(m,n)
                         +O_{\rm ls}(\eta^{\kappa-.002}H).}         \tag{3}
~~~
The gain on the nonempty profiles has been **spent**, not preserved for use again. Merely replacing the parameter of an old theorem would neither establish (2) nor retain this exact strip and its gates.

## 2. A forward profiled estimate across all gap bins

Here q and r temporarily denote the two reflected integers, in either of the two fixed orientations. The first is on the side being profiled. Use the opposite test $`G(r)=U(r)1_{P^-r>Z}`$ for $`Z=w`$ or Y, with the appropriate strict half. We have

~~~math
 \sum_s\left|
       \sum_{q+r=N} L_s(q)(M(q)-\widehat C(q;r))G(r)
                         \right|
                    =O_{\rm ls}(\eta^{\kappa-.002}H).                \tag{4}
~~~
The proof is at the level of sums of absolute values even after further splitting G by the disjoint bins and the two signs.

For the high bins this is HP (1), with optional terminal rank-five estimate there. On the high tests every contributing row has minimum $`>N^{.09}`$ by the gap estimate, so the two choices of Z agree. The HP proof also covers the opposite orientation: on the left U uses its positive part, a fixed-rank test in the same progressions, and the terminal three-prime test is then absent. The larger cutoff $`Y`$ is not a new shift in any of those inequalities.

Here are details for the missing low bins. Use $`G_j\ge0`$ for each of the two sign magnitudes of G on each $`\gamma\le.048`$ bin; write $`b_{G_j}=\ell\sum G_j/N`$. JR §2 gives $`\sum b_{G_j}\ll_{\rm ls}\eta^{-1+\kappa}`$. The tail $`s>N^{\delta/4}`$ has superpower absolute cost by HP §2: on rough pairs the divisor-square moment is $`O_{\rm ls}(\eta^{-8}H)`$, and greedy extraction of a witness of exponent between $`\delta/8`$ and $`\delta/4`$ gives normalized count $`O_{\rm ls}(\eta^{-3}e^{-\delta/(8\sigma)})`$. The same argument covers each later use of this tail, even with a prime on the other end, since all the row products used are dominated by a constant times $`\mu^2(m)\mu^2(n)\tau_2(m)\tau_2(n)`$ on w-rough support. The symbol $`\tau_2`$ denotes the number of divisors.

For $`s\le N^{\delta/4}`$, write q as $`s d f`$, where the tested divisor is $`x d,\ x\mid s,\ P^-(df)>Y`$. The two classes of tested divisors in $`M-\widehat C`$ are

~~~math
         xd\le D,\quad\text{or}\quad
          D<xd\le B,\quad xd\text{ has a divisor in }
                                      [N^{a_j},N^{.099}].
~~~
With $`\mathcal D_j(x)`$ denoting these d restrictions, each normalized profiled sum has the principal expression

~~~math
       \frac{2 b_{G_j}\ell V_0(Y)}s
           \sum_{x\mid s}\mu(x)
              \sum_{\substack{d\in\mathcal D_j(x)\\P^-d>Y}}
                        \frac{\mu(d)}d,\qquad
 V_0(y)=\prod_{p\le y}(1-1/p).                                     \tag{5}
~~~
The summed absolute discrepancies are superpower-small. Indeed apply HP §2's grouped brackets to f to level $`c\le N^{\delta/4}`$ away from $`Ns d`$, separately on both signs. The modulus is $`s d c`$. In the prefix it is at most $`DN^{\delta/2}`$, so ordinary BV applies by RC (3). In the strip it lies in $`(D,BN^{\delta/2}]`$ and **contains the slot of $`xd`$**. The RC single-slot estimate therefore applies with its original margins. A fixed true $`G_j`$ uses only the ordinary roughness, a possible additional minimum threshold Y, ordered prime slots, the sign, the half and its gap bin. The additional threshold does not affect the interval-tree or product-box estimates. A represented modulus determines the part above Y; its other primes are distributed between s and c and x is then a divisor of s, at cost bounded solely in terms of fixed $`\eta`$ times the grouped coefficient. Such multiplicity is used only in arbitrary-log-saving estimates at fixed $`\eta`$. The shared-prime and square costs are those of HP §2, since the opposite arm stays w-rough. The relative model error is bounded by

~~~math
 O\big(e^{-c_1\delta/\sigma}\sigma^{-2}(\sigma/\eta)^2
                     \sum_j b_{G_j}\big),
~~~
for an absolute $`c_1>0`$, hence still superpower-small.

For the scalar choose $`\omega=\log_N x\le\delta/4`$ and $`S=\log_N B`$. The full shifted prefix and the full shifted strip have signed reciprocal mass $`O_M(\sigma^M)`$ for every fixed M by PE (3). In the strip with **no slot**, factor $`d=tQ`$, $`P^-Q>N^{.099}`$, with t its entire smaller prime part. By RC §3 or its elementary greedy argument the absence criterion for $`xd`$ is exactly $`xt<N^{a_j}`$ since $`2a_j<.099`$ and x itself is below $`N^{a_j}`$. The shifted sum up to uniform $`o_\eta(1)`$ is

~~~math
 \sum_{\substack{t<N^{a_j-\omega}\\P^-t>Y}}
       \frac{\mu(t)}t
       \big(D_{.099}(S-\omega-\log_Nt)
           -D_{.099}(S-\delta-\omega-\log_Nt)\big),
~~~
where $`D_{.099}`$ is RC (6)'s signed large-prime cumulative. The difference has size and first derivative $`O(\delta)`$ on this interval including the fifth-prime threshold. All arguments lie in $`[.44,.51]`$ eventually. Partial summation using PE (3) at Y gives

~~~math
 \ll\delta\big((\sigma/\theta)^{200}+\sigma\big)
       \ll\delta\sigma
~~~
since $`a_j-\omega\ge9\theta`$ and even for $`\theta=\eta^{.99}`$ the power is $`\eta^{1.9}`$. Subtract from the full strip to handle the selected part in (5). Its cost after summation is at most

~~~math
 \ll_{\rm ls}\delta\left(\prod_{w<p\le Y}(1+2/p)\right)
                          \sum_j b_{G_j}
 \ll_{\rm ls}\delta(\sigma/\eta)^2\eta^{-1+\kappa}
                 =\eta^{\kappa-.002},
~~~
proving (4).

## 3. The reverse term on the genuine negative rows

If $`s(q)>1`$ and $`M(q)\ne0`$, write $`p=P^-q\le Y`$. Pair all divisors in its sum by multiplication by p. The nonzero result forces

~~~math
           d\mid q/p,\qquad B/p<d\le B .
~~~
Consequently $`\gamma(q)\le\sigma+A l/\ell<\theta`$, and the reverse coefficient is exactly $`C_0`$. On nonempty profiles P and $`S_B`$ vanish, so this also applies whenever U or T is nonzero. It does **not** assert that an arbitrary nonzero forward strip divisor forces the opposite test's gap to be small.

We claim

~~~math
           \sum_{s>1}|[L_s|T|,M-C_0]|
                    =O_{\rm ls}(\eta^{\kappa-.001}H).                 \tag{6}
~~~
The tail is as in §2. For the rest take arbitrary real $`|\nu_s|\le1`$, allowed to depend on N, and use the column

~~~math
        G_\nu(m)=|T(m)|\,\nu_{s(m)}1_{1<s(m)\le N^{\delta/4}} .
~~~
Use $`b_{|G_\nu|}\le b_{|T|}\ll_{\rm ls}\eta^{-1+\kappa}`$. The following two distribution steps are uniform in these phases. In particular the phases will **not** be evaluated at mesh representatives.

* For the full prefix, the ordinary BV argument of RC (3) works without changing the centered term. On support $`x=P^+(m)>Y`$, since otherwise $`m=s(m)\le N^{\delta/4}`$. Also $`x<N/B`$ since $`x\ge N/B`$ would leave a nonempty complement of product below B and the full sum on this complement would vanish. With $`y=m/x`$ fixed, $`s(m)=s(y)`$ for $`x>Y`$, so the phase is constant along the prime interval variable x, the order and squarefree tests being $`x>P^+(y)`$ and y squarefree. All ordinary sign and divisor tests with y fixed have $`O_\eta(1)`$ changes. The interval-tree large sieve and small-conductor prime Siegel–Walfisz steps of RC (3) are unchanged, including their treatment of the induced characters.
* For $`D<d'\le B`$ with a divisor in $`[N^{11\theta},N^{.099}]`$, use the single-slot estimate of RC (4). A choice of the near-half group on the **column** needs care. Choose a witness d as at the start of this section by any fixed deterministic order on subsets of the sorted prime slots. Take

~~~math
            d_{\rm large}=d/(d,s(m)).
~~~
Its exponent is in $`(.5-\theta,.5]`$, since its loss is at most $`\sigma+\delta/4+A l/\ell`$. This group uses no primes at or below Y; the other group contains **all** of them.

For clarity, in the prime-slot subdivision of the column, keep the ordinary roughness, half, sign, ordering, witness choice, indices below Y and threshold $`s(m)\le N^{\delta/4}`$. These all use a fixed finite number (at fixed $`\eta`$) of prime or subproduct comparisons. Freeze those decisions on the retained product boxes of relative side $`\ell^{-C}`$. The boundary boxes may be discarded with arbitrary logarithmic saving as in the single-slot proof: each decision that can change involves a nonempty product on the boundary, so fix all but one of its prime slots, of size $`>N^\eta`$, to bound the number of ordered tuples in that boundary by $`O_\eta(N\ell^{O_\eta(1)-C})`$ plus power-saving endpoint errors. For sorting or repeated primes the same one-slot bound applies. The actual progression cost follows by Cauchy against the divisor-square mean on $`N-m`$, since a given modulus has only logarithmic or fixed-$`\eta`$ multiplicity. For the centered cost use the reciprocal-totient sum. These costs use only $`|\nu_s|\le1`$, and $`C`$ may be taken as large as necessary before selecting the saving in the distribution theorem.

On each retained box the first convolution sequence $`\alpha`$ uses the unweighted prime slots of $`d_{\rm large}`$, hence satisfies Siegel–Walfisz as in RC: apply prime Siegel–Walfisz to one fixed-power slot with the other slots fixed, excluding prime factors of any extra coprimality modulus. The other sequence $`\beta`$ includes $`\nu_s`$ computed on the **actual** primes of its indicated small slots; it is divisor-bounded. A fixed scalar depending on the sign test and the rank may be taken outside the box. For a modulus $`d'c'`$ with $`c'\le N^{\delta/2}`$ and $`(d'c',N)=1`$, split off a qualifying divisor $`q_2\mid d'`$, writing $`q_1=d'c'/q_2`$. In [Maynard III, Proposition 5.3](https://arxiv.org/pdf/2006.08250#page=9) write $`X=N^{1+o(1)}`$ for the block product size, $`Q_1Q_2=X^{.5+\Delta}`$, $`r=\log_X Q_2`$. Here $`|\Delta|\le2\delta`$, $`11\theta-o(1)\le r\le.099+o(1)`$, and with any sufficiently small fixed $`\epsilon_M\le\theta`$,

~~~math
      3.5+7\Delta+5r<4-10\epsilon_M,\qquad
      .5+3\Delta-r+\epsilon_M<.5-\theta<.5<
                                      .5+r-\Delta-\epsilon_M .
~~~
The same inequalities have strict room for the block endpoint $`o(1)`$ changes. The residue $`N\bmod q_1`$ is independent of $`q_2`$. Thus the actual $`\beta`$ requires no Siegel–Walfisz assumption. For completeness one need not interpret a negative $`\Delta`$ in the source. If $`\Delta\le0`$, lift $`q_1`$ by an auxiliary prime $`p\asymp X^{3\delta}`$, $`p\nmid q_1q_2`$, and average over these primes. The new exponent $`\Delta'=\Delta+3\delta+o(1)>0`$ satisfies both strict inequalities above since $`\delta=o(\theta)`$ as $`\eta\downarrow0`$. The discrepancy at $`q_1q_2`$ restricted to column products coprime to p is the sum of discrepancies over the $`p-1`$ invertible lifts, with first residue fixed modulo $`q_1`$ and modulo p before the inner sum over $`q_2`$. For a given $`p q_1`$ only $`O_\eta(1)`$ primes of this size divide it, so taking the $`O(X^{3\delta})`$ cost of the lifts and dividing by the number of available primes loses only $`O_\eta(\ell)`$. The missing column products divisible by p are negligible after averaging: each has only $`O_\eta(1)`$ such prime factors, its progression sum over moduli costs at most a divisor power of $`N-m`$, and its centered sum costs a reciprocal-totient sum with divisor weights. Thus their total before averaging is $`N^{1+o(1)}`$. This also gives a lift for the analogous single-slot use of (5) where needed.

Apply the grouped inequalities separately to the two signs of the phase (equivalently use $`\nu_s^\pm`$ throughout) and of the divisor coefficient. Thus RC (4) applies with $`G_\nu`$ and its actual mass. The full prefix is superpower-small. As at the end of §2 with $`x=1`$, $`Y`$ replaced by w and $`a_0=11\theta`$, the selected strip has signed reciprocal sum $`O(\delta\eta)`$. Hence the comparison costs $`O_{\rm ls}(\delta b_{|G_\nu|}H)`$ plus superpower terms, uniformly in the phases. Taking each phase to be the sign of the corresponding pairing proves (6).

Finally $`\sum_{s>1}[L_s|T|,S_B]=o_\eta(H)`$. Indeed, a specified prime factor $`r>B`$ of a balanced semiprime satisfies $`r\le N/B`$, so their reciprocal sum is $`O_A(l/\ell)`$. For each such r, upper-sieve its cofactor and the opposite real row to w on an interval of length $`O(N/r)`$, with the usual two roots coinciding only at primes dividing N. This gives $`O_\eta(\mathfrak S(N)N/(r\ell^2))`$ plus negligible rounding, even on summing r, by taking the grouped level below $`N^{.01}`$; the column is bounded at fixed $`\eta`$. The prime count itself is **not** negligible and is kept.

## 4. The linear reverse strip by actual two-coordinate CRT

For either orientation of $`q+r=N`$ and $`Z=w,Y`$ we have

~~~math
         \sum_{s>1}
          \left|\sum_{q+r=N} L_s(q) M(q)\,1_{P^-r>Z}C_0(r)\right|
                                     = O_{{\rm ls},j}(\eta^jH)
                       \quad\text{for every fixed }j>0 .            \tag{7}
~~~
Here and in (4), fixing the orientation fixes which true half interval the summation variable lies in.

Use the small-product cap as in §2. For $`s\le N^{\delta/4}`$, $`x\mid s`$, write

~~~math
 \begin{array}{lll}
 q=s d f,& d\le B/x,& P^-(df)>Y,\\
 r=k e,& D<k\le B,\quad\neg\Psi_{11\theta}(k),& P^-(ke)>Z .
 \end{array}
~~~
The weight is $`\mu(x)\mu(d)\mu(k)`$ with the actual outer squarefree projection; $`s`$ is squarefree, all its prime factors in $`(w,Y]`$. Keep $`(sd,k)=1,\ (sdk,N)=1`$: removing a true common prime or prime dividing N costs only $`O(N\ell/w)`$ rows times a fixed divisor power. Retain d,k squarefree and drop the remaining squarefree tests at $`O(N/w)`$ rows times a fixed divisor power, because all primes of the unsieved factors will be $`>w`$. Omit tests at primes dividing sdk: the missing same-side test could only give a repeated prime square, and an opposite-side hit is impossible by coprimality with N.

Apply the two-root grouped brackets to f and e with thresholds Y and Z respectively. This is the CRT step of OC = [the opposite-sign cluster comparison](../PROGRESS.md#isolating-opposite-sign-clusters-in-the-true-strip-test) §2, now with a prefix against a restricted strip. In detail, use $`\xi=10^{-5}`$ and even orders $`k_i=2\lfloor\xi/(100\sigma)\rfloor+2i`$ on the successive log-halving groups from Y, splitting coefficient signs before these brackets. At primes $`p\le Z`$ not dividing sdk the two forbidden roots coalesce exactly for $`p\mid N`$; for $`Z<p\le Y`$ there is a single forbidden root. The relative truncation error is at most a constant times $`\sum_i C^{k_i+1}/(k_i+1)!`$ at an absolute C. The model survival is

~~~math
      \mathfrak S(N)V_0(Y)V_0(Z)(1+O(\ell/w)).
~~~
The omitted large primes of sdk, primes of N above Z, and the reciprocal-square tail of the other primes above Z are included in this error. The two auxiliary sieve moduli may be taken coprime, $`c_1c_2\le N^\xi`$: a coincident root need only be assigned once. For fixed $`s,x,c_1,c_2`$, restrictions at primes of $`c_1c_2`$ are separate restrictions on d and on k. The two integer coordinates

~~~math
                        s d c_1,\qquad k c_2
~~~
are separately injective in d,k. All remaining choices on them are separated except their being coprime; their weights are $`N^{o(1)}`$ at fixed $`\eta`$. In particular $`k`$'s slot exclusion does not involve d, and $`d`$'s upper bound is fixed after choosing x.

The joint discrepancy, not individual rounding on each pair, is therefore exactly of the type in OC §2: the sum of the dyadic length bounds is $`O(N^{.5+3\xi})`$, their product $`O(N^{1+5\xi})`$, and the outer choices cost at most $`N^{2\xi+o(1)}`$ since $`\delta\ll\xi`$. The split at product $`N^{.999}`$, Fejér cutoff $`N^{.004}`$, and [Bettin–Chandee, Theorem 1](https://arxiv.org/pdf/1502.00769#page=2) as in FA = *atg-fixed-B-small-factor-absolute-v1* §3 give aggregate $`O_\eta(N^{.999+2\xi+o(1)})=o_\eta(H)`$, taking absolute values after summing over the two coordinates for each fixed outer choice. Swapping the half endpoints does not change these estimates.

Only in the model, restore the mutual and N-coprimality exceptions, negligible at fixed $`\eta`$ by the reciprocal-square tail above w and the reciprocal sum over primes $`>w`$ dividing N. The resulting normalized principal expression at fixed s is

~~~math
     2\frac{|J_-|}{N}\ell^2 V_0(Y)V_0(Z)\frac1s
      \sum_{x\mid s}\mu(x) J_Y(B/x)
       \sum_{\substack{D<k\le B,\ P^-k>Z\\ \neg\Psi_{11\theta}(k)}}
                                      \frac{\mu(k)}k ,
 \qquad J_Y(a)=\sum_{\substack{d\le a\\P^-d>Y}}\frac{\mu(d)}d .
~~~
Before using cancellation the absolute condition number summed over all s is

~~~math
 \ll_{\rm ls}
     \frac1{\sigma\eta}\left(\frac{\sigma}{\eta}\right)^2
                     \frac1\sigma\frac1\eta=\eta^{-4}.
~~~
Here the profile cost is from $`\sum_s\tau_2(s)/s`$, and the unweighted reciprocal sums over d,k are $`O(1/\sigma),O(1/\eta)`$, respectively. Hence the relative bracket error is superpower-small even after the phase sum. Finally $`B/x\ge B/N^{\delta/4}`$ gives $`J_Y(B/x)\ll_M\sigma^M`$ for every fixed M by PE (3), uniformly in x. This proves (7).

## 5. Exact subtraction

For $`s>1`$ the true identities, prior to any comparison, are

~~~math
 \begin{split}
 \mathcal L_s={}&
      \sum L_s(m)(M(m)-\widehat C(m;n))U(n)\\
        &+[L_s|T|,M-C_0-P-S_B]-[L_s M,C_0],\\[2mm]
 \mathcal R_{s,Z}={}&
      \sum L_s(n)(M(n)-\widehat C(n;m))U(m)1_{P^-m>Z}
                 -\sum L_s(n)M(n)1_{P^-m>Z}C_0(m).
 \end{split}
~~~
Indeed on the profiled left $`U=M+|T|`$, and on the profiled right $`U=M`$; the reverse coefficient on any nonzero associated M or T row is $`C_0`$ by §3. The second entry of the first bracket is $`U(n)-C_0(n)`$ on the strict right. The remaining forward coefficients must keep their full opposite-gap dependence, as in (4). Now (4), (6), (7) and the absolute $`S_B`$ bound prove (2). The disjoint deletion in (3) follows from (1). No subtraction here estimates the surviving prime payment on the empty profile or establishes positivity of the double-rough sum.
