# The singly labelled strips against an actual prime and a bounded negative part

We continue SB ([The two singly nonempty parts reduce to bounded-rank opposite endpoints](single-label-bounded-rank.md)), JD ([Joint erasure beyond the physical strip width, on both nonempty small parts](joint-double-profile-erasure.md)) and JS ([Two simultaneous integer labels: the true complement and the entire opposite small part](joint-small-part-transfer.md)). WP denotes [Two-sided erasure by actual small products, with the exact left prime payment](two-sided-profile-erasure.md). The cutoffs **are not changed**. Absolute values are outside each complete integer label's signed sum. This distinction matters: loss of the labels can turn the statement into a much weaker algebraic identity. The auxiliary angular distribution, translated density estimates and joint rounding are proved in the appendices; apart from the external theorems cited, the labelled inputs needed are SB, JD and JS.

## 1. Scope and signs

Use SB's even $`N`$, strict halves $`m<N/2<n`$ of $`J=[N/L^8,N-N/L^8]`$, $`m+n=N`$, $`L=\log N`$, $`H=\mathfrak S(N)N/(2L^2)`$, $`B=\sqrt N/L^A`$ for the same large A, $`D=B/N^\delta`$, $`\nu=\log_N`$, and

~~~math
 \sigma=\eta^{.9995},\quad \delta=\eta^{.999},\quad
 \rho=\eta^{.9988},\quad \epsilon=\eta^{.9987},\quad
 \beta=32\epsilon,\quad \chi=\eta^{.995},\quad
 \theta=\eta^{.9}\ \text{or}\ \eta^{.99},\quad
 Y=N^\sigma,\quad Z=N^\rho .
~~~
In particular $`\delta=o(\rho),\ \epsilon=o(\chi),\ \chi=o(\theta)`$. Use WP's iterated limit: sufficiently small fixed $`\eta>0`$, then even $`N\to\infty`$, then $`\eta\downarrow0`$; $`O_{\rm ls}`$ denotes a bound on the limsup in N. “Superpower” below means $`O_{{\rm ls},j}(\eta^j)`$ for every fixed $`j>0`$ after normalization.

For $`c>0,\ R>0`$ write

~~~math
 M_{c,R}(q)=\mu^2(q)1_{P^-q>N^c}
                  \sum_{d\mid q,\ d\le R}\mu(d),\qquad
 W_s(q)=1_{s(q)=s}M_{\sigma,D}(q),\qquad
 s(q)=\prod_{p\mid q,\ p\le Z}p .
~~~
Here and below p in a prime product is prime. Let $`P`$ indicate primes, $`S_B`$ two distinct primes both above B, and put

~~~math
 V_h=M_{h,B}-P-S_B,\qquad T_h=(-V_h)_+ \text{ on the left},
 \qquad h=.012 .
~~~
The subscript h denotes a **hard endpoint**: on the support of $`T_h`$ all prime factors exceed $`N^h`$ and their number is at most 83. For brackets in the original orientation write $`[F,G]=\sum_{m+n=N}F(m)G(n)`$. Use precisely SB's $`L_s^\circ,R_s^\circ,L_s,R_s`$: $`L_s`$ includes the actual left payment, and $`R_s`$ does not. Explicitly, writing $`\mathcal C_q=\widehat C(q;r)`$ for the unselected strip part described in §2, the hard-end sums are

~~~math
 \begin{split}
 L_s^\circ&=\sum_{s(m)=s}(M_{\sigma,B}(m)-\mathcal C_m)V_h(n),\\
 R_s^\circ&=\sum_{s(n)=s}(V_h(m)+T_h(m))(M_{\sigma,B}(n)-\mathcal C_n).
 \end{split}
~~~
All soft columns, including the strips, carry the squarefree Y-rough projection. Then

~~~math
 \boxed{\quad \frac1H\sum_{s>1}
  \left(\left|L_s^\circ+[W_s,P]\right|
       +\left|R_s^\circ+[P,W_s]-[T_h,W_s]\right|\right)
                 \ll_{\rm ls}\eta^{.199}. \quad}                      \tag{1}
~~~
For the original $`L_s,R_s`$ of SB, (1) holds with exponent $`\lambda=.0414141481\ldots`$ in place of .199 by SB (1). Thus the two linear prime terms have **negative** signs, and the single hard negative-part term has a **positive** sign, in the approximations of the original sums. The signed $`W_s`$ is not a nonnegative weight. Neither a sign nor a positive total is asserted.

In particular this is a statement on every choice of phases of modulus at most one on the entire true product s. The phase need not split over primes. It cannot depend on the other endpoint beyond the explicit tests used below.

## 2. Removing just the selected part above D

We prove, separately for both directions $`q+r=N`$, for $`G(r)=V_h(r)`$ on the right or $`G(r)=V_h(r)+T_h(r)`$ on the left, that

~~~math
 \frac1H\sum_{s>1}\left|\sum_{s(q)=s}
   \big(M_{\sigma,B}(q)-\widehat C(q;r)-M_{\sigma,D}(q)\big)G(r)
                        \right|\ll_{\rm ls}\eta^{.199}.               \tag{2}
~~~
The same bound holds before combining the disjoint hard-end gap and sign tests. The strip $`\widehat C`$ uses exactly WP §1 on the Y-rough support. Importantly, we do **not** apply WP's ordinary BV argument to all $`xd\le D`$ after fixing s; $`s`$ can be larger than $`N^\delta`$.

Here are the contributing upper-strip pieces on a squarefree q with primes above Y. Write $`q=s d v,\ P^-(dv)>Z,\ x\mid s`$, tested divisor $`xd\in(D,B]`$, weight $`\mu(x)\mu(d)`$. Let $`\gamma(r)=.5-\max_{k\mid r,\ k\le\sqrt N}\nu k`$, $`e_*=\eta^{.6},\ s_0=\eta^{.19},\ g_0=\eta^{.20}`$.

* Up to gap .048, require a single divisor of $`xd`$ of exponent in $`[a,b]`$ with $`a=\sup I_i+10\theta,\ b=.099`$, for the original gap cell of width at most $`\theta`$.
* Above .048 through .098 use the same slot, or **in its absence** the pair $`\Xi(xd)`$ below. For $`.098<\gamma\le .1-e_*`$, replace $`[a,b]`$ by $`[.1-t+10\theta,.1-t/2]`$ on the original clipped dyads $`t\le .1-\gamma<2t,\ t=2^i e_*`$, keeping the same disjoint alternatives.
* Above $`.1-e_*`$ the right rank-three term requires only $`\Xi(xd)`$; it has value $`-2`$ on its actual support and is absent on the left. At rank five on either side there was no strip subtracted at all, so use the whole upper strip in (2). These are all the high signs by Appendix A.

The pair predicate is $`\Xi=\mathcal P_{2s_0}\lor\mathcal P_{s_0}^{>g_0}`$, where $`\mathcal P_z`$ requires coprime nontrivial divisors with exponents $`u,v'`$ satisfying $`v'-u\ge z,\ u+v'\ge.1+z,\ v'+.6u\le.1-z`$; the superscript requires their primes above $`N^{g_0}`$.

**Terminal five.** For this cell Appendix A bounds the **sum of absolute divisor witnesses** by $`O_{\rm ls}(H\delta e_*^2/\eta^2)=O_{\rm ls}(H\eta^{.199})`$. Indeed all five primes lie in $`[N^{.2-3e_*},N^{.2+12e_*}]`$; retaining two of them gives reciprocal price $`O(e_*^2)`$. For each strip divisor and the two primes, the two-root CRT upper sieve through $`N^\eta,N^{.001}`$ costs $`O(H/\eta)`$ times the reciprocal product, with total rounding $`O(N^{.922+24e_*+o(1)})`$; the strip costs $`O(\delta/\eta)`$. A Y-rough q is $`N^\eta`$-rough. Thus restriction and partition by true s and either half are permitted here. We do not eliminate the five-prime row with the entire prefix.

**Truth and distribution for the other cells.** Discard $`\nu s>\epsilon`$ at superpower absolute cost by JS (5) with JD §3's parameters, applied to the rough pair divisor majorant. Exclude common primes of N on actual rows at cost $`O(NL/Y)`$ before fixed divisor powers. For the remaining squarefree s with primes in $`(Y,Z]`$, keep d squarefree, $`(sd,N)=1`$, and sieve v through Z away from primes of $`Nsd`$. Omitting the primes of s introduces at most a repeated prime above Y, and an omitted prime of N on q also divides the genuine hard endpoint, hence exceeds Y. Dropping the other squarefree conditions after this actual rough test similarly costs $`O(NL/Y)`$ rows times fixed divisor powers. Equivalently one can keep the primes of s with the local correction in JS (7), but the omission makes the modulus squarefree here. In particular this is not a mere test $`s\mid q`$: no new prime through Z off s is allowed in v.

For each hard gap and sign use the nonnegative magnitude $`G_i`$; $`b_i=(L/N)\sum G_i`$, with $`\sum_i b_i=O(1)`$ since $`P^-r>N^h`$, the rank is at most 83 and $`h`$ is fixed. Also $`b_i\ll t+o_\eta(1)`$ on moving bins by Appendix A. Split the divisor signs before applying the grouped brackets in Appendix B with orders $`2\lfloor\chi/(500\rho)\rfloor+2j`$ on the successive halved exponent intervals from Z. Auxiliary $`c\le N^{.008\chi+6\rho}\le N^{\chi/4}`$ is squarefree and coprime to sd. The true progressions for r have residue N modulo

~~~math
             k=sdc,\qquad D<k\le BN^{\epsilon+\chi/4}.
~~~
For each k, d is recovered as the part above Z; splitting the remaining factors between s and c, then choosing x, costs $`O_\eta(1)`$ possibilities, apart from the grouped coefficient $`O(1+\log L)`$. This cost is used **only** in the arbitrary log-saving errors at fixed $`\eta`$. Each selected slot or pair of $`xd`$ is still present in k, since $`x\mid s`$. One factorization per modulus suffices to bound the absolute discrepancy.

For clarity the modulus bounds now use $`|\Delta|=|\log_{\mathcal X} k-.5|=o_{\eta\to0}(\theta)+o_{N\to\infty,\eta}(1)`$ on box scales $`\mathcal X=N^{1+o(1)}`$, not $`2\delta`$. Use Appendix B:

* For a single slot with exponent $`v'\in[a,b]`$, the opposite actual factor nearest to half in the cell has exponent at least $`.5-(a-10\theta)`$ and at most .5. The [Maynard III, Proposition 5.3](https://arxiv.org/pdf/2006.08250#page=9) lower and upper restrictions are $`.5-v'+3\Delta+\varepsilon_M,\ .5+v'-\Delta-\varepsilon_M`$; also $`3.5+7\Delta+5v'<4-10\varepsilon_M`$, by $`b=.099`$ or $`b=.1-t/2,\ t\gg\theta`$. Take the paper's sufficiently small $`\varepsilon_M\le\theta`$. The first residue is N independently of the selected divisor. All sign, squarefree, gap and half conditions on the two groups and the extra minimum $`N^h`$ are the fixed-rank product comparisons explained in Appendix B, with the same prime Siegel–Walfisz input.
* For the pair, use Appendix B with $`|\Delta|=o(s_0)`$ after vanishing box errors. Specifically its slot inequalities in 5.2 have margin $`s_0`$, its switch between 5.2 and 5.3 has margin at least $`s_0/3`$, and in its no-balanced-subproduct case the remaining exponent below .1 fits 5.4 since $`u+v'\ge.1+s_0`$, $`u+v'\le.125-1.5s_0`$. The genuine opposite test is unchanged, since every contributing high-gap endpoint has minimum $`>N^{.09}`$. In particular the terminal rank-three case uses the Heath-Brown split in that appendix, not a presumed balanced prime product.

Consequently the normalized principal expression at each s and i on the selected sets is

~~~math
 \frac{2 b_i L V_0(Z)}s
    \sum_{x\mid s}\mu(x)
       \sum_{\substack{P^-d>Z\\D<xd\le B\\\text{selected}}}
                       \frac{\mu(d)}d,\qquad
 V_0(z)=\prod_{p\le z}(1-1/p).                                      \tag{3}
~~~
The summed absolute errors are superpower: as in Appendix B, removing principal nonunits and restoring coprimality in the model costs $`o_\eta(1)`$ by roughness; the survival times $`1/\varphi(sd)`$ equals $`(1+o_\eta(1))\mathfrak S(N)V_0(Z)/(sd)`$. The relative bracket error $`O(\exp(-c_0\chi/\rho))`$ for an absolute $`c_0>0`$ multiplies at most $`O(\rho^{-2}(\rho/\sigma)^2\sum_i b_i)`$, using $`\sum_s\tau(s)/s\ll(\rho/\sigma)^2`$. There is no count of boxes or labels multiplying this main-term cost.

**The signed price of (3).** Here $`\omega=\nu x\le\epsilon`$, not $`\delta/4`$. The all-divisor shifted strip has superpower signed reciprocal sum by the Dickman limit of JS §4, applied at both $`\nu B-\omega`$ and $`\nu D-\omega`$, each above .48. On low gaps subtract the no-slot sum. Write d as its full part t through $`N^{.099}`$ times its complementary product. Absence means precisely $`xt<N^a`$ since $`2a<.099`$. The large-factor signed cumulative difference between the two shifted walls, as a function of $`\omega+\nu t`$, is $`O(\delta)`$ with first derivative $`O(\delta)`$ by Appendix C, including the fifth-prime threshold. Since $`a-\omega\ge9\theta`$, the signed t sum is $`O(\delta\rho)`$ in limsup by partial summation from the unit atom; the Dickman endpoint $`\varrho((a-\omega)/\rho)`$ is smaller than every power of $`\eta`$. Thus the low-gap contribution to (2) is $`O_{\rm ls}(\delta(\rho/\sigma)^2)`$.

For high gaps use the translated estimates proved in Appendix C. Only in the model replace $`\Xi(xd)`$ by $`\mathcal P_{s_0}^{>g_0}(d)`$, as $`\omega\le\epsilon=o(s_0)`$ and all primes of x lie below $`N^{g_0}`$. Removing the entire part through $`N^{g_0}`$ from a margin-$`2s_0`$ witness preserves margin $`s_0`$ when that part has exponent at most $`s_0/3`$. The exceptional reciprocal mass is $`O(\rho^{-1}e^{-s_0/(4g_0)})`$ by Rankin on d, superpower after all outer weights. Set $`h_0=g_0`$ in fixed or terminal cells, $`h_0=\min(g_0,t/4)`$ in a moving cell. For the part $`f_0`$ of d through $`N^{h_0}`$ put $`z=\omega+\nu f_0`$. Single-slot absence is $`z<a`$ and no nonempty subproduct of the remaining primes in $`[a-z,b]`$ in exponent, because $`h_0\le b-a`$. In the terminal cell use only $`z<.05`$ in the model, with superpower Rankin tail. Throughout, $`0\le\omega\le\epsilon`$. For the one-slot contribution use the complement as above; for the pair contribution use absence and the pair together.

In Appendix C, integrating the large-slot density on the translated width-$`\delta`$ interval and removing the upper prime cutoff of $`f_0`$ by the same Euler convolution gives a function of z bounded, together with its Lipschitz norm, by $`O(\delta(h_0^{-2}+h_0^{-1}g_0^{-2}))`$. The arguments range within $`[.39,.51]`$ since they depend on the **total z**, not on a second translation of z by $`\omega`$. The remaining Möbius cumulative starts with the atom at 1 and has integrated absolute mass $`O(\rho)`$, endpoint smaller than every power since $`a-\omega>.04`$ (terminal truncation .05 likewise). Thus partial summation gives $`O_{\rm ls}(\rho\delta(h_0^{-2}+h_0^{-1}g_0^{-2}))`$ for the signed reciprocal sum at each x. Multiplying by (3)'s factors and using the disjoint $`b_i`$'s gives

~~~math
 \ll_{\rm ls}(\rho/\sigma)^2\delta
   \big(g_0^{-3}+e_*^{-1}+g_0^{-2}(1+\log(1/\eta))\big)
     \ll \eta^{.3976}.
~~~
Here we used the $`O(t)`$ mass on each remaining moving dyad. This proves (2), including the separate terminal five estimate.

## 3. A hard linear factor really can be removed

In either orientation we have

~~~math
     \frac1H\sum_{s>1}
       \left|\sum_{q+r=N}W_s(q) M_{h,B}(r)\right|
                             \ll_{{\rm ls},j}\eta^j                 \tag{4}
~~~
for every fixed $`j>0`$. This is independent of the upper-strip distribution in §2 and does **not** assert (4) with an extra gap or sign mask.

First replace $`M_{h,B}(r)`$ by $`M_{\beta,B}(r)`$. Their difference, up to sign, is exactly $`M_{\sigma,B}(r)`$ with $`N^\beta<P^-r\le N^h`$. This is a free prime test of JS with JD's parameters, using the least prime of r. Its sign magnitudes coincide with those of $`V_\sigma`$ on this range because primes and balanced semiprimes are absent. The first estimate of JD (7) holds also with $`M_{\sigma,D}`$ as the opposite weight: in JS (6) one now uses $`xd\le D`$, so the progression modulus only decreases, and in JS §4 the leading signed reciprocal sum becomes

~~~math
      \sum_{d\le D/x,\ P^-d>Z}\frac{\mu(d)}d
         =\varrho((\nu D-\nu x)/\rho)+o_\eta(1)
~~~
uniformly for $`\nu s\le\epsilon,\ x\mid s`$. The argument still exceeds $`.48/\rho`$; the same physical tail estimate applies before truncation. This proves the replacement in the norm of (4).

For the resulting two linear factors use the real CRT argument with the following **two prefixes**:

~~~math
 \begin{array}{lll}
 q=s d v,& xd\le D,\quad x\mid s,& P^-(dv)>Z,\\
 r=k e,& k\le B,& P^-(ke)>N^\beta .
 \end{array}
~~~
The coefficient is $`\mu(x)\mu(d)\mu(k)`$. As before one may truncate $`\nu s\le\epsilon`$ at superpower absolute cost, remove common primes of N and square repetitions on the actual rows, and retain $`(sd,k)=(sdk,N)=1`$. Sieve v and e through the displayed cutoffs, omitting primes of sdk: any same-side omission could only insert a square, and on the opposite side there is no possible hit by coprimality with N. Use the grouped two-root brackets as in Appendix B, now with auxiliary exponent $`\xi=10^{-5}`$, on groups from $`N^\beta`$ downward, even orders $`2\lfloor\xi/(100\beta)\rfloor+2i`$, and with coalesced roots at primes of N counted only once. Thus the auxiliary factors $`c_1,c_2`$ are coprime, $`c_1c_2\le N^\xi`$. When $`Z<p\le N^\beta`$ there is only the r-root. Both $`\beta`$ and $`\epsilon`$ are $`o(\xi)`$ in the parameter limit.

At fixed $`s,x,c_1,c_2`$ the coordinates $`sdc_1,kc_2`$ are each injective in their free index; all remaining cuts are separate except coprimality. Each coordinate is at most $`N^{.5+2\xi}`$, their product at most $`N^{1+3\xi}`$. The number of outer choices is at most $`N^{2\xi+o(1)}`$, including the profile phases. Thus the joint discrepancy bound proved in Appendix D (product split $`N^{.999}`$, Fejér height $`N^{.004}`$, [Bettin–Chandee, Theorem 1](https://arxiv.org/pdf/1502.00769#page=2)) applies without alteration: the total discrepancy is $`O_\eta(N^{.999+2\xi+o(1)})`$, not the sum of individual floor losses over d and k. Neither half endpoint affects these bounds.

In the model restore the coprimality exceptions at $`o_\eta(1)`$ normalized cost by the reciprocal-square tail and the reciprocal sum over primes of N above Y. The principal term for each s divided by H is

~~~math
 2\frac{|J_-|}{N} L^2 V_0(Z)V_0(N^\beta)
      \frac1s\sum_{x\mid s}\mu(x)J_Z(D/x)\,J_{N^\beta}(B),
 \qquad
 J_a(T)=\sum_{d\le T,\ P^-d>a}\frac{\mu(d)}d .
~~~
The omitted relative bracket error is superpower by the factorial tails in $`\xi/\beta`$ against an absolute total condition number $`O((\rho/\sigma)^2\rho^{-2}\beta^{-2})`$. The same signed Dickman estimate on $`J_Z(D/x)`$ proves (4). No relation between s and k is dropped on the actual rows.

## 4. Recombination and the exact remaining collision

The balanced contribution $`\sum_{s>1}|[W_s,S_B]|`$, and its reverse, are $`o_\eta(H)`$. For fixed $`\eta`$ each Y-rough row has bounded divisor count, and a balanced row has a prime in $`(B,N/B]`$ of reciprocal cost $`O_A(\log L/L)`$; fix that prime and apply the ordinary two-root upper sieve as in Appendix A on the other prime and the reflected rough integer. Combine (2), (4) and $`V_h=M_{h,B}-P-S_B`$ on the right and $`V_h+T_h=M_{h,B}-P-S_B+T_h`$ on the left. This proves (1).

For a squarefree $`s>1`$ with primes in $`(Y,Z]`$ put $`p=P^-s`$. On the **actual** rows the remaining coefficient has the exact form

~~~math
 W_s(q)=
  1_{\{s(q)=s,\ P^-q>Y\}}\mu^2(q)
    \sum_{x\mid s/p}\mu(x)
       \sum_{\substack{d\mid q/s\\ D/(px)<d\le D/x}}\mu(d),           \tag{5}
~~~
with the right side understood as zero off the specified rows. This follows by pairing the tested divisors with and without p. Neither wall is an approximation to B, and the factor $`q/(sd)`$ still has to be Z-rough. The term of (5) against a genuine prime or against $`T_h`$ need not have either sign. In particular for a modulus $`sd`$ near $`D s/x`$, ordinary below-half distribution need not suffice since $`\rho>\delta`$; no unrestricted use of it has been made.

Finally, summing away s gives only $`M_{\sigma,D}-M_{\rho,D}`$. Manipulating that difference together with all empty-profile terms can collapse to an already known two-linear-factor identity. The content of (1) is the **profile-resolved** comparison against actual endpoints, not a new unconditioned positive main term.

### Appendix A. Actual high signs, moving-cell prices and five-prime sieve

For a nonzero $`V_h(r)`$, r is squarefree with at least three primes: semiprimes with just one factor below B have zero prefix and the other semiprimes in J are removed. A prime factor at least $`r/B`$ would exceed B and leave the complete divisor sum of a nontrivial complementary factor at most B; hence every prime is $`<r/B\le N/B`$. Pairing divisors at the least prime p gives some $`k\mid r/p`$ with $`B/p<k\le B`$. The larger of $`k,r/(pk)`$ lies between $`\sqrt{r/p}`$ and $`N/B`$. If above $`\sqrt N`$ use its complement in r, at least $`B/L^8`$. Therefore

~~~math
        2\gamma(r)\le\nu p+O_A(\log L/L).
~~~
For gap above .098, all primes exceed $`N^{.195}`$, so the rank is at most five. No divisor is strictly between B and $`r/B`$; the smaller member of such a complementary pair would contradict the gap. Thus exactly one of each pair is $`\le B`$, since $`r>B^2`$. At even rank the signs in a pair are equal, giving zero in total. At rank three every prime is at most B and each pair product exceeds B, giving $`1-3=-2`$; the positive part on the left removes it. At rank five each pair product is below B and each triple above, giving $`1-5+10=6`$.

In a moving cell of parameter t, rank three has largest prime exponent $`.5-\gamma(r)\in[.4+t,.4+2t)`$. Indeed a pair product below $`\sqrt N`$ would have complementary prime above B, impossible. Summing over the largest prime costs $`O(t)+o_\eta(1)`$ in harmonic weight; use one other prime with bounded harmonic sum and Chebyshev for the last slot to obtain $`b_i\ll t+o_\eta(1)`$. At rank five the least exponent is at least $`.2-4t-o_\eta(1)`$, so all are in $`[.2-5t,.2+20t]`$; four harmonic sums and the last prime cost $`O(t^4)+o_\eta(1)`$. The same least-prime estimate on the terminal five cell gives the narrower interval of §2.

Here are details for the terminal absolute bound. Enlarge the q test to $`P^-q>N^\eta`$, retain one strip divisor $`d'`$ with $`P^-d'>N^\eta`$, and impose $`p_1p_2\mid r`$ for two distinct primes in the stated terminal interval. Discard common primes of N on true rows at $`o_\eta(H)`$ cost as before. The two congruences give one class modulo $`d'p_1p_2`$. At remaining primes remove the q-root through $`N^\eta`$ and r-root through $`N^{.001}`$, with coalescence at divisors of N. Use even inclusion-exclusion orders $`8+2j`$ on successive exponent-halving bands below .001. The sum of the group rates is bounded **on each band** by an absolute constant C, and each survival is bounded below because $`2\mid N`$. Hence the product of upper ratios is bounded by $`\exp(O(\sum_j C^{9+2j}/(9+2j)!))`$, an absolute constant. The auxiliary product is at most $`N^{.001\sum_j(9+2j)2^{-j}}=N^{.022}`$ with divisor-sized root multiplicity. The model survival is $`O(\mathfrak S(N)/(\eta L^2))`$ by Mertens, also after omitting primes of $`d'p_1p_2`$ since all exceed $`N^\eta`$. The strip harmonic sum is $`O_{\rm ls}(\delta/\eta)`$, using the elementary upper sieve $`O(X/\log(N^\eta))`$ on dyads of size X near the strip (or the same even groups for one root). The two selected primes have harmonic product $`O_{\rm ls}(e_*^2)`$. This proves the five-prime bound and the rounding claimed in §2.

### Appendix B. The hard-column distribution for the selected moduli

Here we justify exactly the arbitrary-log-saving discrepancy used in (3). On the single-slot part choose the first subset of the ordered true primes of r whose product lies in $`[N^{.5-(a-10\theta)},\sqrt N]`$; it exists by the cell definition, also for moving bins. Separate this product from its complement. On the pair part a different separation is needed. Replace each hard prime indicator in its original block by $`\Lambda/\log`$. Powers cost $`O(N^{1-h/2}L^{O(1)})`$ before divisor moments, by summing their reciprocals above $`N^h`$. On each block use the identity

~~~math
 \Lambda=\sum_{j=1}^{5}(-1)^{j-1}\binom5j
       M_0^{*j}*\mathbf1^{*(j-1)}*\log,\qquad
          M_0=\mu 1_{[1,\lceil N^{.101}\rceil]},
~~~
valid below $`N/B`$ since $`(1_{\{1\}}-M_0*\mathbf1)^{*5}`$ vanishes there. A slightly enlarged box range still lies below $`N^{.505}`$. In particular every elementary variable with exponent $`>.2`$ is a smooth free variable before endpoint cuts.

For either separation use product cells of multiplicative mesh $`1+L^{-T}`$ with T arbitrarily large at fixed parameters, keeping the three types of true restrictions: the order, squarefree and roughness tests; all divisor-product comparisons for the sign and gap; and the actual half endpoints. For the opened identity take a smooth log-axis partition on free variables with compactly supported Gevrey-2 translates rescaled by $`L^T`$; the jth derivatives in dyadic coordinates satisfy $`((j+1)L)^{O_T(j)}`$, up to an absolute constant depending on T. Freeze denominators and comparisons on the **original** blocks, not on fictitious new primes. The number of elementary variables is absolutely bounded. Each changing comparison confines a participating original prime-sized block, after fixing the others, to relative width $`O(L^{-T})`$ (ties included). Thus the total affected tuples before divisor weights are $`O_\eta(N(L^{-T}+N^{-h})L^{O(1)})`$ by summing reciprocal lengths; the true and model multiplicities over moduli are bounded by $`\tau(N-r)+O(L^2)`$ since $`r<N`$, retaining the original inset of J. The enlarged cells also stay below N for $`T>10`$. Cauchy and fixed divisor moments for r and $`N-r`$ absorb all these errors, including the powers and logarithmic denominator variation, **before** charging the number of boxes. Smooth partitions have bounded absolute overlap per factor. The remaining boxes and dyads cost fixed log powers, paid by choosing the saving exponent in Maynard after T.

Grouped weights are divisor bounded, after removing a fixed log power. For each side to which Maynard's Siegel–Walfisz condition (4.1) applies there is a constituent of fixed positive exponent. Fix the others. The prime-interval weights use ordinary prime Siegel–Walfisz at both endpoints, losing at most $`\omega(d_0)`$ entries to an auxiliary coprimality test with $`d_0`$. Free variables use elementary progression counts with inclusion-exclusion over $`d_0`$. For Möbius variables use ordinary Möbius Siegel–Walfisz and

~~~math
 \mu(n)1_{(n,d_0)=1}
      =\sum_{j\mid n,\ j\mid d_0^\infty}\mu(n/j).
~~~
At constituent length X the reciprocal tail $`j>\sqrt X`$ is $`O(X^{-1/4}\tau(d_0))`$ by the Euler product at $`1/2`$, absorbing finitely many small primes. Partial summation covers mesh weights; summing the fixed variables costs fixed log powers. For progression moduli above a sufficiently large log power, Cauchy against the number of entries of one class and ordinary divisor-square moments suffice. These checks hold also after dyadic grouping since the remaining length constraint is an interval. Choose one admissible modulus factorization per represented modulus; all statements below concern the absolute sum of discrepancies before arbitrary label weights.

For the single slot, apply the Proposition 5.3 calculation in §2. For the pair, choose the two witnesses of exponents $`u,v'`$ at margin $`s_0`$ and put their remaining cofactor first. Suppress vanishing dyadic errors. Then

~~~math
  u\ge5s_0,\quad v'\le .1-4s_0,\quad
  u\le.0625-1.25s_0,\quad u+v'\le.125-1.5s_0 .
~~~
Use $`\varepsilon_M\le\min(\theta,s_0/1000)`$ sufficiently small and $`|\Delta|=o(s_0)`$ as in §2. If the opened variables have a subproduct in $`[.4,.6]`$ in exponent, use the smaller side of exponent $`\alpha\in[.4,.5]`$. In this and the following comparisons the cutoffs can tolerate $`o_\eta(1)`$ errors in the two side exponents.
* When $`\alpha\le .5-(u+v')/2`$, Proposition 5.2 on the three modulus groups requires $`v'-u\ge6\Delta+5\varepsilon_M,\ v'+.6u\le .1-3\Delta-5\varepsilon_M`$ and

~~~math
 \max(.5+3\Delta-u-v'+5\varepsilon_M,\ 
       .25+u+v'+6.5\Delta+5\varepsilon_M)
 <\alpha<.5-u-3\Delta-5\varepsilon_M .
~~~
The first lower term is below $`.4-s_0/2`$, the second below .39, and the upper term exceeds the switch by at least $`s_0/3`$.
* Otherwise merge the first two groups, retaining $`v'`$ as the second factor in Proposition 5.3. The lower limit $`.5-v'+3\Delta+\varepsilon_M`$ is below the switch by $`s_0/3`$, the upper limit exceeds .5 and $`3.5+7\Delta+5v'<4-10\varepsilon_M`$. Again use N at both levels.
* Without such a subproduct, every variable has exponent below .4 since each belongs to an original prime block of size $`<N/B`$. There are exactly three variables above .2. With at most two, start with one such variable (or the empty product) and add small ones until crossing .4, omitting at most one other large variable; this would reach at most .6. Four give two disjoint pairs exceeding .6, impossible. For the three variables every pair exceeds .6, thus their total exceeds .9. They are free smooth slots. Use Proposition 5.4 with its R of exponent $`u+v'`$, Q of exponent $`.5+\Delta-u-v'`$, and M containing all remaining variables, including the possible unit. Its exponent below .1 lies below both $`u+v'-4\Delta`$ and $`(.5+\Delta-u-v')/2-2\Delta`$ with power slack, more than the required log margins. This proves the distribution assertion.

For completeness, the grouped brackets used with that assertion multiply nonnegative even-order upper polynomials and subtract one upper-minus-adjacent-odd difference times the other uppers for each group to obtain the lower inequality. This follows by telescoping the product against the true indicators. At the model rates $`1/(p-1)`$ for $`p\nmid Nsd`$, each band has bounded sum and positive lower survival, so the sum of relative errors is $`O(\sum_j C^{k_j+1}/(k_j+1)!)`$ for orders $`k_j`$ from §2. The model principal omission of $`(r,k)>1`$ costs $`O(NL/N^h)`$ per modulus before its reciprocal totient; these multipliers sum to a fixed log power at fixed $`\eta`$. Restoring $`(sd,N)=1`$ exceptions in the model costs a relative polynomial in L times $`1/Y`$. This supplies the stated error in (3).

### Appendix C. The translated scalar, including the endpoints

Here are the density details used in §2. At a fixed lower prime exponent b, the signed reciprocal measure of squarefree products up to exponent y has limiting cumulative $`\varrho(y/b)`$ including the unit atom: expand by rank, divide the ordered prime integrals by factorials and use the prime reciprocal measure $`1_{t\ge b}dt/t`$ with a minus sign. Multiplying its density by y and using symmetry gives $`y\,d\varrho(y/b)/dy=-\varrho((y-b)/b)`$ for $`y>b`$, with initial value 1 through b. This is Dickman's function; the identity $`u\varrho(u)=\int_{u-1}^u\varrho(t)\,dt`$ for $`u\ge1`$ gives $`\varrho(u)\le1/\lfloor u\rfloor!`$. Thus for the low-gap large-factor cumulative at $`b=.099`$, its derivative is Lipschitz on $`[.44,.51]`$, by the delay identity, **including** the fifth-prime threshold. The shift difference and its first derivative are both $`O(\delta)`$. At $`b=\rho`$ the integral of the absolute cumulative up to any fixed exponent is $`O(\rho)`$. The endpoint value at $`a-\omega`$ on low cells is superpower since $`\theta/\rho`$ grows as a power of $`1/\eta`$. The initial no-slot assertion follows because a product all of whose primes have exponent at most .099 and total exponent at least a either contains a prime in the interval or first crosses a by a factor of exponent below a, reaching at most $`2a<.099`$.

For high gaps set $`h'=h_0`$, and define the absolute density

~~~math
 R_{h'}(y)=\sum_{j\ge1}\frac1{j!}
   \int_{\substack{x_i\ge h'\\\sum x_i=y}}
       \frac{dx_1\cdots dx_{j-1}}{x_1\cdots x_j},
       \qquad x_j=y-\sum_{i<j}x_i .
~~~
Extend by zero below $`h'`$. Multiplying by y and symmetrizing gives $`yR_{h'}(y)=1+\int_0^{y-h'}R_{h'}(t)\,dt`$ above $`h'`$. Consequently $`f(t)=h'R_{h'}(h't)`$ equals $`1/t`$ on $`[1,2]`$ and satisfies $`tf'(t)=f(t-1)-f(t)`$ above 2. With $`V_j=\int_j^{j+1}|f'|`$ for integers $`j\ge1`$, one has $`jV_j\le V_{j-1}+V_j`$ for $`j\ge2`$ by integrating over a unit difference. This yields

~~~math
      \|R_{h'}\|_\infty+\operatorname{TV}R_{h'}\ll1/h',
~~~
including the jump at $`h'`$.

Define $`K(y,z)`$ by the same simplex sum with signs $`(-1)^j`$, excluding all nonempty subset sums in $`[a-z,b]`$ when there is a single-slot absence test, and requiring the disjoint pair at margin $`s_0`$ on coordinates above $`g_0`$ when the pair is imposed. We use $`.39\le y\le.51,\ 0\le z\le a`$, with the terminal prescription in §2. Then

~~~math
   \|K\|_\infty\ll1/h',\qquad
   \operatorname{Lip}K\ll(h')^{-2}+(h')^{-1}g_0^{-2}.
~~~
For the second assertion multiply by y and cancel the last denominator by symmetry; the factorial is now $`1/(j-1)!`$. A displacement of size r in either argument moves the boundaries $`x_j=h',g_0`$ by $`O(r)`$, costing $`O(r/h')`$ by the absolute density (the singleton has no such boundary). A proper nonempty subset or its complement among the first $`j-1`$ variables has sum in a slab of width $`O(r)`$ if its test changes; the full subset is too large. Summing the choices using the two reciprocal factorials costs $`O(r/h')`$ for that nonempty group and at most $`\exp(\int_{h'}^1dx/x)=1/h'`$ for the others. For a changing pair the last variable must belong to a selected group, and the complement is nonempty because the pair total is at most .125. With complementary sum c, write one selected sum as y minus the other minus c. The slopes in c of the three pair inequalities have magnitudes at least .6. The same changed-test argument using three factorials gives $`O(r/h')`$ for the complement and at most $`1/g_0`$ for each selected group after removing the last variable. This proves the Lipschitz assertion also at one-sided endpoints.

Write $`S=\nu B`$. The large-factor strip contributes

~~~math
 F(z)=\int_{S-\delta}^S K(y-z,z)\,dy,\qquad
 \|F\|_\infty\ll\delta/h',\qquad
 \operatorname{Lip}F\ll\delta((h')^{-2}+(h')^{-1}g_0^{-2}).
~~~
The exact greedy criterion in §2 uses $`h'\le b-a`$: if a subproduct at exponent below a could reach a after adjoining all the small primes, the first crossing is in the required interval. At fixed parameters the large-prime reciprocal integrals are uniform in the remaining exponent sums by one-variable prime replacement: each section of the finitely many linear comparisons is a bounded union of intervals, and repeated primes have vanishing reciprocal mass. The exceptional small-part estimate for the pair follows by Rankin at $`1/(g_0L)`$ using $`\sum_{p\le N^{g_0}}(p^{1/(g_0L)}-1)/p=O(1)`$; the terminal truncation uses the same argument.

It remains to sum

~~~math
 \sum_{\substack{f_0<N^{a-\omega}\\P^-f_0>Z,\ P^+f_0\le N^{h'}}}
          \frac{\mu(f_0)}{f_0}F(\omega+\nu f_0).
~~~
Use the exact convolution

~~~math
 \mu\,1_{P^->Z,\,P^+\le N^{h'}}
       =(\mu\,1_{P^->Z})*1_{P^->N^{h'}} .
~~~
The second factor includes the unit, and its prime powers have vanishing reciprocal mass in the limiting integrals. Thus the remaining signed sum has no upper prime cutoff and uses

~~~math
 \Phi(z)=F(z)+\int_0^a R_{h'}(w-z)F(w)\,dw
~~~
in place of F, up to uniform $`o_\eta(1)`$. The convolution has Lipschitz cost at most $`\|F\|_\infty\operatorname{TV}R_{h'}`$ by integrating the variation measure over translated intervals; no extra factor $`1/h'`$ is paid. This proves the bound on $`\Phi`$ in §2. Partial summation from before the atom against the cumulative $`\varrho(t/\rho)`$ completes the assertion since $`a-\omega>.04`$ on these cells.

### Appendix D. Joint rounding in §3

Use dyadic sizes $`A_1,A_2`$ for the two coordinates $`D_1=sdc_1,D_2=kc_2`$ at fixed outer choices. Their coefficients are separately bounded by $`N^{o(1)}`$. At $`A_1A_2\le N^{.999}`$ use unit rounding per pair. Otherwise the sawtooth at each integer endpoint y (lower endpoint decreased by one) has argument

~~~math
                y/(D_1D_2)-N\overline D_1/D_2
                   \qquad ((D_1,D_2)=1).
~~~
With $`F=\lfloor N^{.004}\rfloor`$ convolve the sawtooth with the Fejér kernel of order F. Outside a distance $`F^{-1/2}`$ of an integer the error is $`O(F^{-1/2})`$, by integrating the kernel tail and its first absolute moment. The exceptional indicator, including exact integers, is bounded by a constant times the same kernel convolved with the indicator at twice that distance. Thus the constant loss is $`O(N^{o(1)}A_1A_2/\sqrt F)`$; nonzero frequencies $`1\le |j|\le F`$ carry coefficients $`O(1/|j|)`$, using absolute weights for the exceptional majorant. Theorem 1 of Bettin–Chandee as cited above, third variable 1 and parameter $`-jN`$, gives after two-variable partial summation

~~~math
 \ll N^{o(1)}(1+|j|N/(A_1A_2))^{5/2}
 \big((A_1A_2)^{.8501}(A_1+A_2)^{1/4}
          +(A_1A_2)^{.8751}(A_1+A_2)^{1/8}\big)
       \ll N^{.988+o(1)} .
~~~
Here the mixed derivative and the two first derivatives in the endpoint phase cost at most the power 2, and $`1/2`$ comes from the theorem; rectangular partial sums use truncated coefficients. With $`A_1+A_2\ll N^{.5+2\xi}`$, $`A_1A_2\ll N^{1+3\xi}`$ the constant loss is at most $`N^{.998+3\xi+o(1)}`$. Summing the harmonic weights, dyads and outer choices proves the claim in §3.
