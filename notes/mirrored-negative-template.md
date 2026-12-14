# A disjoint negative family larger than the entire positive template contribution

This is a comparison of two **actual full families** of reflected pairs, using PL = [A fixed positive lower bound for the actual left correction against reflected primes](prime-left-correction-template.md) and TN = [A strictly positive signed net on a full family of reflected rows](template-signed-net.md). Use their .098 gap bins, the same width and the same one-variable left correction. The conclusion is not about the sign of the whole Goldbach remainder. In particular it does not follow by comparing two lower bounds for selected positive events.

## 1. Statement

Let $`N`$ be large and even, $`\ell=\log N`$, $`B=\sqrt N/\ell^A`$, $`J=[N/\ell^8,N-N/\ell^8]\cap\mathbb Z`$, $`H=\mathfrak S(N)N/(2\ell^2)`$ with the full binary singular series, $`\eta>0`$ fixed sufficiently small before $`N\to\infty`$, and

~~~math
   \delta=\eta^{.999},\quad w=N^\eta,\quad D=B/N^\delta,\quad
   T=10^{20},\quad \zeta=10^{-9},\quad \xi=10^{-5},\quad
   \sigma=T\delta<\zeta,\quad Z=N^\sigma.
~~~
Use TN's $`M_w=1_{P^->w}\mu^2\sum_{d\mid\,\cdot,\ d\le B}\mu(d)`$, $`V_w=M_w-P-S_B`$, $`U=V_w-1_{m<N/2}\min(V_w,0)`$. Here $`P,S_B`$ are the prime and squarefree balanced semiprime indicators. For a pair $`m+n=N`$ in $`J`$, put

~~~math
 \gamma(n)=.5-\max_{d\mid n,\ d\le\sqrt N}\log_N d,\qquad
 \mathcal J_U(m,n)=U(m)U(n)-C(m;n)U(n)-C(n;m)U(m).
~~~
The coefficient $`C(m;n)`$ sums $`\mu(d)`$ on the squarefree $`w`$-rough $`m`$ over its divisors $`D<d\le B`$. For $`\gamma(n)\le.098`$, in bin $`j`$ of width at most $`\theta=\eta^{.9}`$ or $`\eta^{.99}`$, it excludes any $`d`$ having a divisor of exponent in $`[a_j,.099]`$, $`a_j=\sup I_j+10\theta`$; for $`\gamma(n)>.098`$ it takes the full strip. The first bin is $`[0,\theta]`$. Let

~~~math
  H_0(m)=1_{m<N/2}\big(\max_j C_j(m)-U(m)\big)_+
~~~
with the unrestricted strip also included in the maximum.

Write $`\mathcal G_+`$ for TN's left family. The reflected integer is **not** tested for membership. Define $`\mathcal G_-`$ by exactly the same rules with **one more prime** in $`R`$, reselecting $`q_1`$ to preserve the window for $`R`$. More precisely the labels in either family are

~~~math
 \begin{gathered}
 h=Rps_1s_2t,\qquad
 R=\begin{cases}q_1q_2q_3q_4 &(+),\\q_1q_2q_3q_4q_5 &(-),\end{cases}\\
 \log_N(p,s_1,s_2,t)/\delta\in(4,5,6,9)+(-.01,.01]^4,\\
 .029<\log_N q_2\le.031,\qquad .074<\log_N q_3\le.076,\qquad
 .001<\log_N q_4\le.002,\qquad
 11.49<\log_N(B/R)/\delta\le11.51,\\
              .00006<\log_N q_5\le .00095\qquad(-\text{ only}).
 \end{gathered}
~~~
All slots are primes; vector logarithms are coordinatewise. In both cases take every

~~~math
 m=hf,\quad N/4\le m<N/2,\quad P^-f>Z,\quad \mu^2(m)=1
~~~
having **no extra crossing**

~~~math
     B/p<xyu\le B,\qquad
     1<x<R,\quad x\mid R,\quad y\mid ps_1s_2t,\quad u\mid f.
                                                                    \tag{1}
~~~
Thus the negative family forbids crossings also at proper subsets involving $`q_5`$. Denote by $`\Sigma_\pm`$ the respective sums of $`1/h`$ over the labels, before imposing any conditions on $`f`$, and write

~~~math
       J_\pm=\sum_{m\in\mathcal G_\pm}\mathcal J_U(m,N-m).
~~~
The families are disjoint. We prove, for every sufficiently small fixed $`\eta`$,

~~~math
 \boxed{\displaystyle
       \limsup_N\frac{\sigma(J_++J_-)}{H\Sigma_+}<-.025,\qquad
       \limsup_N\frac{2(J_++J_-)}H<-3\cdot10^{-36}.}                 \tag{2}
~~~
The factor 2 counts the two orientations of these pairs. TN establishes $`J_+>0`$ on the scale of $`H`$; (2) bounds the **actual** $`J_+`$ from above as well, before comparing it with the negative net. There is still no bound on the complement of the union.

## 2. Recovery and signs, including every right partner

In either family $`\log_N q_1\in(.390,.397)`$ eventually: for the new lower endpoint use $`.5-.031-.076-.002-.00095=.39005`$ and $`11.51\delta+A\log\ell/\ell<.00005`$. All prime slots in $`R`$ lie above $`Z`$ since $`\sigma<10^{-9}`$; $`q_5`$ is disjoint from all the other slots. The four small labels are below $`Z`$. A given $`h`$ determines its label and $`B N^{12.45\delta}\le h\le B N^{12.55\delta}`$.

The full PL §2 enumeration applies because the total exponent of $`R`$ has not changed its interval. Indeed (1) excludes all proper nonempty $`x`$; $`x=R`$ forces $`u=1`$ as $`RZ>B`$, while $`x=1`$ forces $`u=f`$ since otherwise $`yu\le m/(RZ)<B/p`$. Put $`S=s_1s_2t`$ and $`\Delta_Y=\log_N(B/(RY))/\delta`$ for $`Y\mid S`$. The four possible types are $`RY,pRY,f(S/Y),pf(S/Y)`$, with respective deficits

~~~math
       \Delta_Y,\quad\Delta_Y-x_p,\quad
       x_p-\Delta_Y+e_m,\quad-\Delta_Y+e_m,\qquad
       x_p=\log_N p/\delta,\quad e_m=\log_N(B^2/m)/\delta .
~~~
Here $`|e_m|<.01`$ eventually. The central $`\Delta_Y`$ in the order $`1,s_1,s_2,t,s_1s_2,s_1t,s_2t,S`$ are
$`11.5,6.5,5.5,2.5,.5,-2.5,-3.5,-8.5`$; all four types have shifts from their central values at most $`.06`$. Thus pairing by $`p`$ for $`M_w`$ gives just

~~~math
                 Rt,\quad Rs_1s_2,\quad fs_1s_2,\quad ft ,
~~~
with signs $`-\mu(R),\mu(R),\mu(f),-\mu(f)`$, and the only divisor in $`(D,B]`$ is $`d_*=Rs_1s_2`$. Its sign is $`\mu(R)=+1`$ or $`-1`$, respectively. In particular $`M_w=V_w=U=0`$. The simultaneous uniqueness assertion follows: the same row would give the same four primes below $`Z`$, then the same unique $`d_*`$, hence the same $`R=d_* /(s_1s_2)`$. Its rank distinguishes four slots from five. Within either family each slot and $`f`$ are then uniquely determined. This does not assume that a cofactor in the positive family has no prime in the range of $`q_5`$.

The largest divisor exponent of $`d_*`$ at most $`.099`$ is at least $`\log_N q_3>.074`$ and at most

~~~math
               .076+.002+.00095+11.02\delta<.079,
~~~
since $`q_1`$ is too large and $`q_2q_3>N^{.103}`$. Hence $`C(m;n)=\mu(R)c`$ for $`c\in\{0,1\}`$, where

~~~math
             c=0\quad(\gamma(n)\le.073),\qquad
             c=1\quad(\gamma(n)\ge.080).
~~~
These implications use only the fixed bins, not equality of the two families' angle tests within the intervening band. The first bin has $`C_0(m)=0`$, so $`H_0(m)=1`$ on $`\mathcal G_+`$ and $`H_0(m)=0`$ on $`\mathcal G_-`$. If $`c=1`$, the gap excludes every strip divisor of $`n`$, giving $`C(n;m)=0`$. Thus for both families, with $`n=N-m>N/2`$,

~~~math
 \mathcal J_U(m,n)=(U(m)-C(m;n))(U(n)-C(n;m))=-\mu(R)cV_w(n).        \tag{3}
~~~
In particular there is no hidden gain from a negative part of $`V_w(m)`$ on either family.

## 3. A wide upper bound and a narrower lower box

Use the following indicators of squarefree integers in $`(N/2,3N/4]`$:

~~~math
\begin{array}{c|c|c}
 &\text{rank}&\text{all prime exponents in}\\ \hline
 G_3&3&(.150,.420]\\
 G_5&5&(.145,.237]\\
 G_{\rm wide}&3&(.145,.427].
\end{array}
~~~
On $`c=1`$, the rank argument of TN §2 gives the only possible nonzero $`V_w`$ as $`-2`$ on a subset of $`G_{\rm wide}`$ or $`6`$ on a subset of $`G_5`$. To recall the bounds: the least-prime pairing and the gap $`>.073`$ force $`P^-n>N^{.145}`$; hence the rank is at most six. Complementation with no divisor in $`(B,n/B)`$ eliminates even rank. At rank three every single factor is at most $`B`$ on a nonzero row, and hence of exponent at most $`.427`$. At rank five every pair has exponent at most $`.565`$, so by the gap every pair has exponent at most $`.427`$. Summing the four pair inequalities through one factor gives $`3t_i+\log_N n\le4\cdot.427`$, so every factor has exponent $`<.237`$ eventually. Conversely on $`G_3`$ we have $`\gamma\ge.080`$, $`c=1`$, $`V_w=-2`$. The following inequalities therefore hold **pointwise** on the indicated families:

~~~math
 \mathcal J_U(m,n)\le
 \begin{cases}
       2G_{\rm wide}(n),&m\in\mathcal G_+,\\
       -2G_3(n)+6G_5(n),&m\in\mathcal G_- .
 \end{cases}                                                       \tag{4}
~~~

Write $`M_i`$ for the prime-simplex mass as in TN §3, so $`\sum_n G_i(n)=(M_i+o(1))N/(4\ell)`$. By TN,

~~~math
             M_3\ge .1521,\qquad M_5<.0094 .
~~~
For $`G_{\rm wide}`$ apply the identical reciprocal PNT calculation. On the limiting simplex $`\sum t_i=1`$, $`t_i\le.427`$ implies $`t_i\ge.146`$; the finite lower cutoff was deliberately only $`.145`$ to allow the vanishing boundary shift. The simplex in the first two coordinates has area $`(3\cdot.427-1)^2/2`$ by $`x_i=.427-t_i`$. The product is minimized at a vertex by concavity of $`\sum\log t_i`$. Hence

~~~math
        M_{\rm wide}\le
       \frac{(3\cdot.427-1)^2}{2\cdot 6\cdot .146\cdot .427^2}
                        <.248.                                     \tag{5}
~~~

## 4. True counts for the larger label set

First

~~~math
        \liminf_N\frac{\Sigma_-}{\Sigma_+}
               \ge\log(.00095/.00006)>2.7 .                         \tag{6}
~~~
Indeed, for each fixed $`q_2,q_3,q_4`$ let $`(y_1,y_2)`$ be the exponent endpoints of the positive $`q_1`$ window of length $`.02\delta`$. At fixed $`q_5`$ of exponent $`u_5`$, the negative $`q_1`$ window has endpoints $`(y_1-u_5,y_2-u_5)`$. By reciprocal PNT the corresponding harmonic masses are

~~~math
         \int_{y_1}^{y_2}\frac{dx}{x}+o_\eta(1),\qquad
         \int_{y_1}^{y_2}\frac{dx}{x-u_5}+o_\eta(1)
~~~
uniformly, including all choices of the other primes. The second integral is larger. The harmonic masses of all remaining ranges stay bounded at fixed $`\eta`$; apply reciprocal PNT to $`q_5`$ and sum. For division use TN's $`\liminf\Sigma_+/\delta>6\cdot10^{-15}`$. The upper bound $`\limsup\Sigma_-\ll\delta`$ follows from the same windows.

Let $`\mathcal N_{\pm,i}`$ count the labels with $`G_i(n)=1`$ **before** excluding (1). We use

~~~math
\begin{split}
 \limsup_N \frac{\sigma\mathcal N_{+,{\rm wide}}}{H\Sigma_+}
        &\le 1.02e^{-\gamma_E}M_{\rm wide}/2 ,\\
 \liminf_N \frac{\sigma\mathcal N_{-,3}}{H\Sigma_-}
        &\ge .98e^{-\gamma_E}M_3/2 ,\\
 \limsup_N \frac{\sigma\mathcal N_{-,5}}{H\Sigma_-}
        &\le 1.02e^{-\gamma_E}M_5/2 .
\end{split}                                                        \tag{7}
~~~
Here $`\gamma_E`$ is Euler's constant. This is the distribution and sieve of TN §§3–4 with the following verifications. The wider three-prime box has exactly the same fixed-rank structure, largest slot $`N^{.427}`$ still below the fifth power of the Heath-Brown cut $`N^{.101}`$, smallest slot above $`N^{.145}`$. Apply the fixed-rank distribution estimate of TN (6) as in TN (6) with [Maynard III, Propositions 5.2–5.4](https://arxiv.org/pdf/2006.08250#page=9). Actual shared primes with $`N`$ exceed $`N^{.145}`$ and are discarded before the sieve at cost $`O(N^{1-.145+o(1)})`$ with all multiplicities. Repeated primes on the label side cost $`o_\eta(H)`$ by the reciprocal-square tail above $`N^{3.99\delta}`$. Sieve $`f`$ to $`Z`$ away from $`hN`$ using the same two grouped brackets as PL, with auxiliary modulus $`b'\le N^\xi`$. For either family

~~~math
 B<hb'\le BN^{12.55\delta+\xi}<N^{.50002}.
~~~
The slots for distribution remain **exactly** $`q_2,q_3`$; their exponents satisfy $`x+y>.103`$, $`y+.61x\le.09491`$, and $`.029<x\le.031`$. The residue $`N`$ modulo any first combined factor is independent of the remaining factor. Every prime above $`Z`$ in $`hb'`$ belongs to $`R`$, uniquely identified from its exponent interval, including $`q_5`$ when present. For the four prescribed small slots there are $`O(\ell^4)`$ assignments and $`b'`$ is then determined. This controls every multiplicity with a fixed power of $`\ell`$, including the grouped coefficients.

As in TN, the principal coprimality test can be removed after the estimate since the tested integer is $`N^{.145}`$-rough; restoring excluded $`h`$ only in the model has negligible reciprocal cost. The grouped ratios lie in $`[.98,1.02]`$, and the complete model survival is $`(1+o_\eta(1))\mathfrak S(N)e^{-\gamma_E}/(\sigma\ell)`$. This gives (7) with the stated normalizations.

Only $`\mathcal N_{-,3}`$ needs a subtraction for (1). Let $`\mathcal E_{-,3}`$ count its bad labels. There are $`(2^5-2)2^4=480`$ pairs $`x,y`$. Write $`f=uv'`$ for the bad witness. Both $`x`$ and $`R/x`$ exceed $`N^{.00006}`$. Hence

~~~math
 \begin{aligned}
 u &> B/(pxy) > N^{.00006-16.56\delta}>N^{.00005},\\
 \frac{N}{4hu}
    &\ge\frac{Nxy}{4hB}
      \ge\frac{\ell^{2A}}4 N^{.00006-12.55\delta}>N^{.00005}.
 \end{aligned}                                                      \tag{8}
~~~
First remove actual rows sharing a prime with $`N`$ as above. The PL §5 rough reciprocal estimate on $`B/(pxy)<u\le B/(xy)`$ is still $`\le300/T`$: each of at most $`7\delta\ell`$ dyads has reciprocal mass $`\le32/\log Z`$ by prime extraction and Mertens, uniformly for dyads starting above $`N^{.00005}/2`$. In particular the estimate does not require an exponent as large as $`.0009`$. On $`v'`$ impose $`P^-v'>Z`$ and $`P^-(N-huv')>N^\zeta`$, both necessary for these genuine labels. Since $`(hu,N)=1`$ after the exclusion, the upper sieve in PL §5 has precisely the same two roots below $`Z`$, coincident at primes of $`N`$, and one root up to $`N^\zeta`$ above $`Z`$, omitting primes of $`hu`$. Its rounding error $`N^{\xi+o(1)}`$ per $`h,u`$ is negligible against $`N/(hu\ell^2)`$ by (8) since $`\xi=.00001`$. The same upper bound $`100\mathfrak S(N)N/(hu\sigma\zeta\ell^2)`$ follows. Therefore

~~~math
  \limsup_N\frac{\sigma\mathcal E_{-,3}}{H\Sigma_-}
     \le \frac{2\cdot480\cdot300\cdot100}{\zeta T}
       =.000288<.001 .                                             \tag{9}
~~~
No lower bound on a signed weight has been transferred through a union estimate.

## 5. Comparison, and what it does not imply

By uniqueness and (4)–(9),

~~~math
 \begin{aligned}
 \limsup_N\frac{\sigma J_+}{H\Sigma_+}
   &\le 1.02 e^{-\gamma_E}\cdot .248,\\
 \limsup_N\frac{\sigma J_-}{H\Sigma_-}
   &\le -e^{-\gamma_E}(.98\cdot .1521-3\cdot1.02\cdot .0094)+.002<0 .
 \end{aligned}
~~~
For the second inequality the upper count on $`G_5`$ need not exclude the bad labels; for $`G_3`$ subtract them **before** multiplying by $`-2`$. The negative sign allows us to use the lower bound (6) in the common normalization:

~~~math
 \limsup_N\frac{\sigma(J_++J_-)}{H\Sigma_+}
 \le e^{-\gamma_E}
 \big(1.02\cdot.248-2.7(.98\cdot.1521-3\cdot1.02\cdot.0094)\big)
                 +2.7\cdot.002<-.025 ,
~~~
using $`e^{-\gamma_E}>1/2`$. Since $`\liminf_N\Sigma_+/\sigma>6\cdot10^{-35}`$, this proves (2).

The original $`\mathcal J_U`$ and uncorrected full product agree on both families by (3). On $`\mathcal G_-`$ the unshifted corrected product is unchanged since $`H_0=0`$, and no left gain is present. On $`\mathcal G_+`$ use exactly TN (10)–(12): the corrected product plus its assigned prime/semiprime gain differs from the uncorrected product by $`[1_{\mathcal G_+}, M_w-C_0]`$ per orientation, canceled to superpower accuracy after assigning the corresponding share of the LC scalar. This is only an aggregate comparison. Thus a conservative ordered negative bound $`<-10^{-36}H`$ in limsup survives the unshifted corrected comparison for sufficiently small fixed $`\eta`$, with those assigned gains. It also survives the known unordered deletion **by the full-domain absolute error estimates** of TN §5, not by assuming its gate inactive on every label. The gains remain intact under that deletion.

The calculation uses neither the new two-divisor deletion nor the moving-tenth continuation of the gap bins. In particular the signed estimate for deleting a divisor set in a full sum cannot be silently restricted to these families. This negative net is a test of any claim that the first positive family controls its complement. It gives no upper or lower bound on the sign of all remaining pairs.

