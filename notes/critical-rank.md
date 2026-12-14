# A critical factor count for actual prime payments and retained products

This note uses the original comparison of [US](unit-prime-shoulder.md) and a new choice of labels in [IP](isolated-subset-payments.md) and [JP](joint-packet-pruning.md). It gives two-sided estimates on the **same** fixed-target quantities, not just on a Poisson model. The estimates concern gross mass. The exact remainder outside the concentration interval is retained in the signed formula.

## 1. Statement

Keep US §1, including its orientation $`m=N-n>N/2`$, its order of limits (fixed small $`\eta`$, then $`N\to\infty`$ through even numbers, then $`\eta\downarrow0`$), and the original unordered deletion in **both directions**. Thus $`w=N^\eta,\ \ell=\log N,\ L=\log(1/\eta),\ \delta=\eta^{.999},\ \epsilon=\eta^{.9995},\ B=\sqrt N/\ell^A,\ D=B/N^\delta,\ \tau=10^{-8}/((K+1)(1+L))`$. The left endpoint n is in $`J_-=[N/\ell^8,N/2)`$. Use

~~~math
 M_Y(n)=\mu^2(n)1_{P^-n>w}\sum_{d\mid n,\ d\le Y}\mu(d),
 \quad Q=P+S_B,\quad U=(M_B-Q)_+,\quad T^-=(Q-M_B)_+,
~~~

~~~math
 C_L=M_B-M_D,\quad H_0=(C_L-U)_+,\quad
 A_0=(U-C_L)_+,\quad B_0=T^-+H_0.
~~~
As usual P denotes actual primes and $`S_B`$ the product of two distinct primes above B. Write $`b_G=(\ell/N)\sum_{n\in J_-}G(n)`$, $`[P,G]=\sum_{n\in J_-}P(N-n)G(n)`$, $`H=\mathfrak S(N)N/(2\ell^2)`$. The two nonnegative products $`\mathscr P(G),\mathscr N(G)`$ are defined exactly as in JP §1: right columns $`J_0,\Theta`$ of US on the same retained set. In particular $`b_G`$ has no right conditioning.

Put

~~~math
   \beta=\frac1{\log2},\quad f=\beta(1-\log\beta)=.913928667944\ldots,
   \qquad X_\eta=\eta^{-f}.
~~~
The following nonnegative quantities all obey the same bounds:

~~~math
 \begin{gathered}
  b_G,\quad [P,G]/H\quad(G=A_0,B_0,H_0),\qquad
  \tau\mathscr P(A_0)/H,\quad\tau\mathscr N(A_0)/H;\\
 \boxed{\qquad
 X_\eta L^{-11}\ll\liminf_N \mathcal C\le\limsup_N\mathcal C
                           \ll X_\eta L^{-1/2}.\qquad}              \tag{1}
 \end{gathered}
~~~
Here and below constants are independent of small $`\eta`$ and may depend on the fixed K. Both N-limits thus have exact logarithmic exponent f in $`1/\eta`$. No effective size for N is asserted. For each quantity in (1), restrict its left column to a set of ranks by a subscript. For $`h\ge0`$,

~~~math
 \begin{split}
 \limsup_N\mathcal C_{\omega(n)\le\beta L-h}
       &\ll X_\eta L^{-1/2}e^{-.32h},\\
 \limsup_N\mathcal C_{\omega(n)\ge\beta L+h}
       &\ll X_\eta L^{-1/2}e^{-.019h}.                            \tag{2}
 \end{split}
~~~
These are **total factor counts on the integer n**, not counts of a selected subproduct. Thus outside the interval

~~~math
         \mathcal I_L=[\beta L-40\log L,\ \beta L+640\log L]
                                                                    \tag{3}
~~~
the relative mass of every quantity in (1) is $`O_{\rm ls}(L^{-1})`$. The smaller exponent margin is $`.019\cdot640-10.5=1.66`$.

The lower bound is simultaneous with a signed removal of the same order in the sense of JP. The removed portion itself need not be a fixed fraction of each cost. Equations (1)–(3) do not authorize ignoring an $`o(1)`$ **relative** error in a difference of divergent costs.

## 2. A rank-weighted first moment for literal Möbius steps

Take $`r\in(\beta/2,\beta/\sqrt2)`$ fixed, including $`1,e^{-.32},e^{.019}`$. For $`\eta\le s\le .01`$, let $`R=s/\eta`$. Let b range over squarefree products of primes in $`(w,N^s]`$, and put $`u_p=\log_N p`$. Use

~~~math
 E_s(b)=\exp\left(\sum_{p\mid b}u_p/(2s)\right),\qquad
 F_b(x)=\sum_{d\mid b,\ \log_N d\le x}\mu(d)\quad(b>1).
~~~
Then

~~~math
 \limsup_N\sum_{b>1}\frac{r^{\omega(b)}E_s(b)}b
          \int_{\mathbb R}|F_b(x)|\,dx
       \ll_r s\frac{R^{f+\beta\log r}}{\sqrt{1+\log R}} .           \tag{4}
~~~
These are the exact step functions of the short-factor Möbius-step argument. Here is a proof keeping the rank. At each fixed $`k=\omega(b)`$ the reciprocal measure tends to the unordered product $`k!^{-1}\prod e^{u_i/(2s)}du_i/u_i`$ on $`(\eta,s]^k`$. Repetitions have vanishing mass; integration of the step gives a continuous function of the jumps. Rank tails may be taken after this limit, or uniformly truncated by $`2^k ks`$ times the k-th exponential series term at fixed $`\eta,s`$. All estimates below are for the limiting integrals. Write $`I_k`$ for the first moment at rank k **without** the factor $`r^k`$, with the displayed exponential weight retained.

For $`k\le\beta\log R,\ k\ge1`$, pair subsets differing by the least coordinate u. The triangle inequality gives $`\int |F_b|\le2^{k-1}u`$, even when the intervals overlap. Integrating first at the minimum,

~~~math
 I_k\le 2^{k-1}\int_\eta^s e^{u/(2s)}
        \frac{(\int_u^s e^{v/(2s)}\,dv/v)^{k-1}}{(k-1)!}\,du
 \ll \frac{(2/\beta)^k}{\sqrt k}\,s R^{\beta-1}.
~~~
Indeed $`x^j/j!\ll e^x/\sqrt{j+1}`$ for $`x\ge0`$ by maximizing the Poisson probability, and the inner integral is $`\log(s/u)+O(1)`$; integrate $`(s/u)^\beta`$ using $`\beta>1`$.

For $`k>\beta\log R`$, the integral of the support length $`\sum_i u_i`$ against the rank-k measure is

~~~math
 \ll s R^\beta\beta^{-k}/\sqrt k,
~~~
by distinguishing one coordinate and applying the same probability bound on the rest. For the squared moment the jump formula and Plancherel give exactly

~~~math
 \frac1{2\pi}\int_{\mathbb R}
       \frac{\big(2\int_\eta^s(1-\cos(tu))e^{u/(2s)}du/u\big)^k}
                    {k!\,t^2}\,dt.
~~~
This is an identity on the limiting product integrals by Tonelli, not a pointwise estimate for prime exponential sums. Put $`c=\beta/2`$. For $`x\ge0,\ k\ge1`$, $`x^k/k!\ll c^{-k}(e^{cx}-1)/\sqrt k`$, by the probability bound when $`cx\ge1`$ and the series when $`cx<1`$. With $`x`$ equal to the parenthesized expression, $`e^{cx}-1\ll t^2s^2`$ for $`|t|\le1/s`$ and

~~~math
               e^{cx}-1\ll\min(|t|s,R)^{2c}\quad(|t|>1/s).
~~~
The exponential weight changes the cosine integral by $`O(1)`$ there, and $`\int_a^b\cos v\,dv/v=O(1)`$ for $`1\le a\le b`$. Integrating with $`dt/t^2`$ gives $`O(sR^{\beta-1})`$. Cauchy with the support length proves

~~~math
         I_k\ll s R^{\beta-1/2}(\sqrt2/\beta)^k/\sqrt k .
~~~
Multiply the two bounds by $`r^k`$ and sum: the first geometric ratio $`2r/\beta>1`$ and the second $`\sqrt2 r/\beta<1`$ put both maxima at $`k=\beta\log R+O(1)`$. Each exponent there is $`f+\beta\log r`$, since $`\beta\log2=1`$. This proves (4), also when R is bounded.

## 3. From the product measure to the true N and the two actual products

For $`Y=B,D`$ we claim

~~~math
   \limsup_N b_{r^{\omega}|M_Y|}
       \ll_r \frac{\eta^{-f-\beta\log r}}{\sqrt L}.                 \tag{5}
~~~
Use a cap $`\xi=10^{-5}`$ and begin with $`s_0=\xi/10`$. Halve repeatedly, with a final step to exactly $`\eta`$. On a squarefree w-rough row choose the **first** s for which the product b of primes up to $`N^s`$ is at most $`N^\xi`$. Such a step exists. Outside the first layer the preceding threshold is at most $`2s`$, so we may drop the layer condition and pay

~~~math
        e^{-\xi/(2s)}
              \prod_{\substack{p\mid n\\u_p\le2s}} e^{u_p/(2s)}.
                                                                    \tag{6}
~~~
This is at least 1 on the assigned layer. In the first layer use the product alone. Retain $`b\le N^\xi`$, and that it is the full s-part. On $`n=bdt`$ expand

~~~math
 |M_Y(n)|\le\sum_{\substack{d\mid n/b\\d\le Y}}
       |F_b(\log_N(Y/d))|,\qquad F_1(x)=1_{x\ge0}.
~~~
Both d and t are squarefree with all primes above $`N^s`$. The weight in (6) and $`r^{\omega(n)}`$ split exactly among b,d,t; after that split one may drop the pairwise coprimalities for this upper bound.

On each free factor j equal to d or t put
$`W(j)=r^{\omega(j)}\prod_{p\mid j,\ u_p\le2s}e^{u_p/(2s)}`$
with this rough squarefree support. Then

~~~math
    \sum_{j\le N}W(j)/j\ll_r s^{-r},\qquad
    \sum_{X/3<j\le X}W(j)\ll_r Xs^{-r}/\ell
               \quad(N^{.4}\le X\le N).
~~~
The first follows by Euler products: only a bounded reciprocal prime mass has the additional factor. For the second multiply by $`\log j`$, extract a prime with its logarithm, use its weight at most $`er`$ and Chebyshev, then the first bound on the remaining product. These constants are uniform in s after fixing the parameters and taking N large. For t, sum this estimate over geometric intervals up to $`N/(bd)`$ meeting the actual J condition; $`bd\le N^{.5+\xi}`$ leaves $`t>N^{.4}`$. Thus the normalized cost of the layer before the exponential saving in (6) is bounded by a constant times

~~~math
 s^{-r}\sum_{b\le N^\xi}\frac{r^{\omega(b)}E_s(b)}b
      \sum_{d\le Y}\frac{W(d)}d
                          |F_b(\log_N(Y/d))|.
~~~
The term $`b=1`$ is $`O_r(s^{-2r})`$. Otherwise the d support has $`d>Y/b>N^{.49}`$. Use mesh $`1/\ell`$ in $`\log_N(Y/d)`$. The mass per mesh interval is $`O_r(s^{-r}/\ell)`$, and the upper rectangle sum for the step function differs from its integral by at most $`2^{\omega(b)}/\ell`$. This includes exact equalities at the walls. The summed rectangle error tends to 0 at fixed $`\eta`$ by the reciprocal Euler product. By (4) this gives at most

~~~math
        O_r\left(s^{-2r}
            \left[1+s R^{f+\beta\log r}/\sqrt{1+\log R}\right]\right).
~~~
Put back (6). The geometric layers after the first are summable even with any fixed additional polynomial in $`1/s`$, and $`\sqrt{L/(1+\log R)}\le(1+\log(1/s))^{1/2}`$. Since $`f+\beta\log r>0`$, this proves (5) without a factor counting the layers.

All three left columns in (1) are $`O(|M_B|+|M_D|+Q)`$; Q has bounded rank and bounded b. Therefore (5) holds for them. For $`[P,G]`$ apply the fixed small upper sieve of US §7 to the **nonnegative** $`r^{\omega(n)}G(n)`$. In US §3's ordinary convolution distribution the extra rank weight is constant on each fixed cofactor with a free prime, and bounded at fixed $`\eta`$; the resulting constant multiplies only the $`o_\eta(1)`$ discrepancy, not the main upper sieve. Nonzero rows are still squarefree w-rough composites, with largest prime at most $`N/D`$. Similarly

~~~math
  \tau\mathscr P(r^\omega A_0)\le \tau[\rho_\tau,r^\omega A_0],
   \qquad
  \tau\mathscr N(r^\omega A_0)\le \tau[\Theta_\#,r^\omega A_0],
~~~
using the unsuppressed multiplicity on the right. US (6) on these nonnegative columns gives the same upper estimate after division by H. More explicitly, the ordinary discrepancy still has a fixed-$`\eta`$ power margin for the second modulus $`pc\le N^{.5-\delta/4}`$, and the relative group errors multiply the actual one-variable b bounded by (5). No factor exponential in $`1/\eta`$ multiplies a relative error. Thus (5) extends to each cost in (1) with the indicated extra left weight. Choosing $`r=1,e^{-.32},e^{.019}`$ proves the upper half of (1) and (2) by positive majorization.

## 4. True lower labels at the critical factor count

Use the JP labels with the following changes. Set

~~~math
 a=L^{-3},\qquad \sigma=L^{-2},\qquad Z=N^\sigma,\qquad
 M=10^8L^2,\qquad R_0=\log\frac{a}{100LM\eta}
       = L-6\log L-\log(10^{10}),\qquad k=\lfloor\beta R_0\rfloor .
~~~
No relation between s in §§2–3 and this $`\sigma`$ is needed. Take two primes in $`b_0`$ with exponents in $`(1.1,1.2]\eta,(2.1,2.2]\eta`$. The other k in $`b_1`$ have exponents $`u_i\in(M\eta,a/(100L)]`$. All products are squarefree. Then $`b=b_0b_1`$ has exponent $`d_b\le a`$ since $`k<2L`$ eventually. For $`I\subseteq[k]`$ put $`s_I=\sum_{i\in I}u_i`$. Use the five-wall separation

~~~math
 |s_I-s_J-j\delta|>10\eta
       \quad (J\ne I,\ j=0,\pm1,\pm2).                            \tag{7}
~~~
Complementing I and J preserves this property. Keep the four prime slots of IP §2, with $`u_{q_2}\in(.029,.031]`$, $`u_{q_3}\in(.074,.076]`$, $`u_{q_4}\in(.001,.002]`$ and $`Q_4=q_1q_2q_3q_4`$. For $`q_1`$ choose

~~~math
       x=\log_N(D/Q_4)=s_I+t,\qquad
        t\in(.2,.4]\eta \quad\text{or}\quad (2.5,2.7]\eta .         \tag{8}
~~~
Keep $`h=bQ_4,\ n=hf'\in[N/4,N/2)`$ squarefree with $`P^-f'>Z`$; here $`f'`$ denotes the remaining integer, not the exponent f of §1. Mark the label with sign $`(-1)^{|I|}`$ on the first window and its opposite on the second. Let $`Z_\pm(n)`$ count all such labels **before** the extra-crossing test. Reject a label if some proper nonempty $`q\mid Q_4`$, $`j\mid f'`$ has $`Y/b<qj\le Y`$ for $`Y=B`$ or D.

### 4.1. Actual divisors and uniqueness

The function $`F_{b_0}`$ is supported on $`[0,d_0)`$ with $`3.2\eta<d_0\le3.4\eta`$; it equals $`+1,-1`$ on the two windows. Write $`F_b(y)=\sum_J(-1)^{|J|}F_{b_0}(y-s_J)`$. For a surviving label expand $`M_Y(n)`$ over $`q\mid Q_4,j\mid f'`$ with coefficient $`\mu(qj)F_b(\log_N(Y/(qj)))`$. Proper nonempty q were excluded. At $`q=Q_4`$, every $`j>1`$ puts $`qj>B`$ by $`\sigma>x+\delta`$, while $`j=1`$ gives $`F_b(x)`$ at D and zero at B by (7). At $`q=1,\ j<f'`$ we have $`bj\le n/(Q_4 Z)<D`$ because $`\sigma>x+2\delta`$ with room. For $`j=f'`$ the arguments at D and B are

~~~math
       s_{I^c}+d_0-t-i\delta+\log_N(B^2/n),\qquad i=2,1 .
~~~
They lie strictly below $`s_{I^c}`$ and within $`4\eta`$ of $`s_{I^c}-i\delta`$ for sufficiently large N **at fixed** $`\eta`$. Since $`\delta/\eta\to\infty`$, neither these nor $`x+\delta`$ can lie in a competing translated support by (7); the own translate is also missed. Thus $`M_B=0,\ M_D=\pm1`$ as marked. In particular $`(A_0,B_0,H_0)`$ on the two signs are respectively $`(1,0,0),(0,1,1)`$. All its small primes through Z recover b; any other admissible $`Q_4'\mid n/b`$ would also give a nonzero $`F_b`$ at D, so the enumeration just made forces $`Q_4'=Q_4`$, even if the proposed other label would fail rejection. Disjoint prime slots and (7) fix the rest. This is uniqueness on the actual n, not a division by its number of divisors.

### 4.2. Enough separated labels without assuming random prime subsets

Put

~~~math
   \mathcal S=\frac1{k!}\int_{(M\eta,a/(100L)]^k}
           \#\{I\text{ satisfying (7)}\}\prod_i du_i/u_i,\quad
   s_*=\beta(1+\log(2/\beta))=1+f .
~~~
We have

~~~math
   \frac{e^{s_*R_0}}{R_0^{3/2}}\ll\mathcal S
                          \ll \frac{e^{s_*R_0}}{\sqrt{R_0}} .        \tag{9}
~~~
Indeed draw k independent variables of density $`1/(R_0u)`$ on this interval, marking each in or out of I with equal probabilities. Partition the logarithmic interval into k equal bins. The event that each prefix of i bins has at most i atoms has probability at least $`1/k`$: cyclically shift the bin counts after any maximum of their partial sums minus the indices, using exchangeability under rotation and total count k.

Set $`b_j=2^j M\eta`$ for $`j\ge0`$. On this event there are at most $`j+2`$ atoms up to $`2b_j`$, by rounding the bin endpoint up and using $`k\log 2\le R_0`$. If (7) fails, distinguish the largest coordinate on which I and a competitor differ. For a fixed index, all other coordinates and their marks, and the distinguished mark, suppose its value is in $`(b_j,2b_j]`$. In a possible successful prefix event there are at most $`j+2`$ other coordinates up to $`2b_j`$. Each of their signs in the difference is fixed by its mark if used at all, so at most $`2^{j+2}`$ possible other sums occur. There are five shifts, each excluding length $`20\eta`$ in the distinguished coordinate. Integrating that coordinate with its actual density, and summing over the k indices and at most $`2L`$ dyads, gives joint probability of the prefix event and failure of (7) at most

~~~math
           k(2L)\cdot\frac{400}{R_0M}<\frac1{2k}.
~~~
Here $`k\le 2L,\ k/R_0<2,\ M=10^8 L^2`$. Thus the good probability is at least $`1/(2k)`$. Multiplying by $`(2R_0)^k/k!`$ and using Stirling gives (9). This calculation concerns the integral alone. In particular no independence statement about the subset sums of the actual primes is needed.

### 4.3. Fixed-target distribution and the numerical losses

At fixed $`\eta`$ the true reciprocal weights of the labels h of each sign have limits $`\Sigma_\pm^\infty`$ exactly as in IP (9): all cuts have finitely many zero-measure walls, and h already determines its label by (7) and the slots. The two $`q_1`$ windows have equal width $`.2\eta`$, separated by $`2.3\eta`$, with reciprocal-exponent density bounded above and below and of bounded derivative there. The two base-prime ranges have fixed positive reciprocal masses. Hence

~~~math
 W_\eta:=\frac{\Sigma_+^\infty+\Sigma_-^\infty}{2\sigma}
    \asymp\eta\mathcal S/\sigma,\qquad
 |\Sigma_+^\infty-\Sigma_-^\infty|/\sigma\ll \eta W_\eta,
~~~

~~~math
 X_\eta L^{-11}\ll W_\eta\ll X_\eta L^{-9},
 \qquad \eta W_\eta=O(\eta^{.086}).                               \tag{10}
~~~
Indeed the lower log loss in (9) after substitution is $`6(1+f)-1/2=10.98357\ldots`$; the upper loss is $`6(1+f)-3/2=9.98357\ldots`$.

The estimates on actual progressions in IP §§4–5 and JP §2 give

~~~math
 \begin{split}
   [P,Z_\pm]/H &\simeq e^{-\gamma_E}\Sigma_\pm^\infty/(2\sigma),
       & b_{Z_\pm}&\simeq e^{-\gamma_E}\Sigma_\pm^\infty/(4\sigma),\\
   [P,Y_{\rm bad}]/H+b_{Y_{\rm bad}}&\ll_{\rm ls} W_\eta/L .
 \end{split}                                                       \tag{11}
~~~
Here $`Y_{\rm bad}`$ counts rejected labels, and $`\simeq`$ has error $`O_{\rm ls}(\eta^j)`$ for every fixed positive j. To check the applicability, $`D/b<Q_4<D,\ h\le BN^a,\ u_{q_1}\in(.390,.397)`$; the residue is still N on the three slots $`bq_1q_4c,q_2,q_3`$ of IP with the auxiliary sieve $`c\le N^\xi`$. The new walls involve only the label and do not vary the residue or the actual prime interval. At fixed $`\eta`$ decompositions of the first slot cost only a bounded multiplicity on the discrepancy. The grouped error at $`\sigma=L^{-2}`$ is superpower-small even after (10). A rejection still uses one of 28 windows of ratio b for $`j\mid f'`$; both j and the length of the remaining quotient interval exceed $`N^{.0009}`$. The same one-root and two-root upper sieves give $`O(a/\sigma)=O(1/L)`$ relative cost without an additional factor counting subsets of b. The pointwise gate check also holds: $`k\sim\beta L`$ chosen primes are below $`N^\tau`$, so n cannot be the low-count witness, and the opposite prime has no strip divisor. These estimates prove the lower bounds for all three b and prime quantities in (1) on good labels alone. The two retained-product lower bounds now follow from US (2), using $`[P,A_0]/H\ll b_{A_0}+o_\eta(1)`$ there and $`\tau\to0`$.

## 5. A simultaneous removal, and the ranks that are still present afterwards

Use the deterministic JP change

~~~math
 A_1=(A_0-Z_+)_++(Z_--B_0)_+,\qquad
 B_1=(B_0-Z_-)_++(Z_+-A_0)_+,
\quad \Delta A=A_0-A_1,\quad\Delta B=B_0-B_1 .
~~~
Precisely as there, $`\Delta A=Z_+-E,\ \Delta B=Z_--E`$, where $`0\le E\le Y_{\rm bad}`$ by §4.1. Thus each of $`[P,\Delta A]/H,[P,\Delta B]/H`$ is $`e^{-\gamma_E}W_\eta/2+O_{\rm ls}(W_\eta/L)`$; their difference is $`O_{\rm ls}(\eta^{.086})`$ by (10)–(11) and **exact** cancellation of E. Each b decrease is $`e^{-\gamma_E}W_\eta/4+O_{\rm ls}(W_\eta/L)`$.

JP (11) still applies to $`Z_+,Z_-,E`$. Indeed all tests are finite comparisons of factor products at fixed $`\eta`$, and on label support $`h>D,\ P^+n\le N/D`$. For the cap and pair errors $`E\le Z_++Z_-`$ suffices. The harmonic cost of h with its sieve is $`O(W_\eta)`$, h determines the full label, and $`h\le BN^a`$ leaves the same two-coordinate discrepancy allowance as there. The right double-hit cost is

~~~math
    O_{\rm ls}(\epsilon W_\eta/\tau^3)=O_{\rm ls}(\eta^{.085}).
~~~
The low-count rejection with n as witness is impossible. In the other order the true minimum on n lies in $`(1.1,1.2]\eta`$, so JP §4 with upper endpoint $`1.3\eta`$ gives cost

~~~math
   O_{\rm ls}((1+L)^2\eta^{.002-.0004\log2+.956986}W_\eta)
                     =O_{\rm ls}(\eta^{.044}).
~~~
These estimates use the actual cap and both original gate directions; all the powers exceed .0015. Thus

~~~math
  \frac{g(N)}{2H}=
  \frac{[P,B_1]+\mathscr P(A_1)-\mathscr N(A_1)}{H}
                           +O_{\rm ls}(\eta^{.0015}).               \tag{12}
~~~
Each of the two retained products decreased, after normalization by H, by $`e^{-2\gamma_E} W_\eta/(2\tau)`$ up to relative $`O_{\rm ls}(1/L)`$. This uses the matched b coefficient twice and the actual prime correction on only the positive product, exactly as in JP §5. These are not separate net gains.

**The same bounds (1)–(3) hold after the removal for $`A_1,B_1`$ and the two retained products with $`A_1`$.** For the upper bound the new columns are dominated by the old ones plus $`Z_++Z_-`$. For the latter, at each h the integer quotient is Z-rough, so the prime-extraction argument of §3 with $`s=\sigma`$ gives

~~~math
 \limsup_N b_{r^\omega(Z_++Z_-)}
   \ll_r r^{k+6}\sigma^{1-r} W_\eta
   \ll_r \eta^{-f-\beta\log r}/\sqrt L
~~~
for the three required r. Here $`k+6=\beta L-6\beta\log L+O(1)`$ and $`-9+2(r-1)-6\beta\log r<-6`$ at each r. The same ordinary actual-column transfer as in §3 applies to the weighted label counts. For the lower bounds run the good-label construction again with the **first prime range** $`(1.25,1.35]\eta`$ instead of $`(1.1,1.2]\eta`$, without adding these new labels to the removal. The new $`d_0`$ is in $`(3.35,3.55]\eta`$, so both signs in (8) and all five separations still work. The true minimum distinguishes the two families even before checking extra crossings. Therefore the new good rows have $`A_1=A_0,\ B_1=B_0`$ there. This gives both b and both prime lower bounds. The product formulas for $`A_1`$ follow by subtracting JP (11) for $`\Delta A`$ from US (2) for $`A_0`$; the prime upper comparison with $`b_{A_1}`$ follows by the fixed small upper sieve on the actual nonnegative column as in §3. This proves the two further lower bounds. In particular the simultaneous removal has not shifted the critical factor count of the remaining problem.

To specify the precision still needed, for any left rank set I put

~~~math
  D_I=\frac{[P,B_1 1_{\omega\in I}]
           +\mathscr P(A_1 1_{\omega\in I})
           -\mathscr N(A_1 1_{\omega\in I})}{H}.
~~~
For $`I=\mathcal I_L`$ one retains $`g/(2H)=D_I+D_{I^c}+O_{\rm ls}(\eta^{.0015})`$. Estimate (2) gives only an absolute upper bound $`O_{\rm ls}(\tau^{-1}X_\eta L^{-1/2-12.16})`$ for the omitted signed expression. This bound still diverges. In particular the concentration identifies where the **large absolute amounts** persist, not a sign of their difference; a smaller family can still decide the net result.
