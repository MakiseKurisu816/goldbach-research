# Two assignments per small prime on the full giant-slot wall

This estimate concerns the **actual signed opening** of the restored discrepancy, not arbitrary absolute weights on every assignment. We keep the true residual cofactor in the wall count. The additional tool is an elementary tilted second moment in a positive reciprocal majorant. Its two exclusive-prime factors have signed parameter $-1$, not $-2$.

## 1. Statement and exact assignments before the wall

Use [ROG (2)](regular-outer-gate.md), so in particular
\[
 \sigma=\eta^{.9995},\quad \kappa=\eta^{.99949},\quad Y=N^\sigma,
 \quad a=\log^2(1/\eta),\quad g=\eta^{.20},\quad W=N^g,\quad \zeta=ga ,
 \quad K=2\lceil4\log(1/\eta)/\log\log(1/\eta)\rceil .
\]
The small-part gap $\zeta<\eta^{.19}/3$, $a\sigma=o(\kappa)$ and all comparisons below are in the order N even tending to infinity first for fixed sufficiently small $\eta$, and then $\eta\downarrow0$. The discrepancy has the **full** even upper polynomial on c, $P^+c\le Y$, $(c,N)=1$, and no size restriction on $q=rfc$ other than what follows from the individual masks
\[
      B/Y^a<rf\le B,\quad P^-f>Y,\quad \nu f\le C,\quad \neg\Xi(f),
             \qquad (rf,N)=1.                                        \tag{1}
\]
The two choices are $C=.168$ and $C=\eta^{.10}$. The original m is the terminal triple with arbitrary phases per bin, all three prime exponents in $(.22,.389)$ and total $1+O(1/L)$.

Use [TW](trimmed-switch-wall.md) with the **present** parameters, after taking out the m-only range. Thus insert $P^->Y$ at each actual prime, apply the order-24 Heath–Brown opening to the m blocks, use the signed ratio weights, and retain the elementary configurations with
\[
           t_2+t_3>.5+100\kappa ,
\]
where $t_1\ge t_2\ge t_3$ are the three largest free-slot exponents on m. Do not retain auxiliary prime-list masks from the complementary range. On this part apply the same opening to the original prime r. We estimate the portion with a slot v of exponent **above .277**. This condition gives a unique free position in each term, since $r\le B$ and every truncated Möbius slot has exponent at most .025. We obtain the following normalized bounds:
\[
 \boxed{\displaystyle
           O_{\rm ls}(\eta^{.19})\quad(C=.168),\qquad
           O_{\rm ls}(\eta^{.09})\quad(C=\eta^{.10}).}                \tag{2}
\]
An optional version allows an earlier exclusion on the original m blocks and f, provided it is a finite combination of prime-product and whole-block comparisons at fixed $\eta$ of the kind in AA §2, depends on neither r nor c, and every excluded f has
\[
             \prod_{\substack{p\mid f\\p\le N^{.001}}}p\le N^{C_0\kappa}
                                                                      \tag{3}
\]
with $C_0$ fixed. For comparisons with m we require only separate m and f tests, or a finite union of such rectangles at fixed parameters. No extra mask on the internal splitting of r is allowed.

Here are details on the enlarged opening. The replacement by prime powers has negligible error. In particular $r>N^{.33}$, so repeated powers on this slot cost a negative power in the reciprocal sum; the remaining reciprocal sums cost log powers. On a true m the number of possible splits of $q$ is bounded at fixed $\eta$ by the Y-rough factor count and the unique smooth part, including after the power replacement. The analogous bound on m uses the divisor count of $N-m$. No new $(r,f)=1$ restriction is imposed after opening. Write
\[
                 r=dv,\quad P=df,\quad \alpha=.5-\nu v.
\]
In the giant range $0\le\alpha<.223$, $d\le P\le N^\alpha$, and $\nu P=\alpha+o(\kappa)$ by (1). At fixed v,d, **combine all complementary positions** as in TW §2. The two terms before dividing by $\log(dv)$ are exactly $\mu(d)\log v$ and $\mu(d)\log d$. Indeed the remainders $(1-M*\mathbf1)^{*23}$ and the power 24 vanish on $d\le N^{.223}$ for $M=\mu 1_{[1,N^{.025}]}$. Every other slot has exponent below .277 automatically. The actual coefficient is therefore
\[
    -\mu(d)\mu(f)\mu(c),\qquad
    P^-d>Y,\ P^-f>Y,\ P^-v>Y,\ \nu f\le C,\ \neg\Xi(f),
    \quad B/Y^a<Pv\le B,\quad (Pvc,N)=1.                             \tag{4}
\]
In particular it is **not** $\mu(d)$ times a count of representations of d. The variable v is now an integer. In (4) the individual coefficient on d and f already enforces their squarefreeness; no cross-unit condition was added.

## 2. Disjoint reductions leaving only the wall

We spell out how to apply [MG](middle-giant-extension.md), [TG](tiny-giant-remainder.md) and TW to (4). Use $\alpha=.5-\nu v$ for **all decisions**, not a cutoff determined by the primes assigned to f. Neither (1) nor its product inequality is approximated in the final wall sum.

* For $\alpha\ge 1/6+10\kappa$ use MG §1 with modulus slots $(vc,P,1)$ in Lichtman's Proposition 5.2. The whole largest m block is the short sequence. The bounds there use only $\nu P=\alpha+o(\kappa)$, $\alpha\le.223$, and the maximum original exponent below $.5-\Gamma$. All f restrictions are contained in the weight on P.
* For $\alpha\le .01$ use TG: if $t_1+t_2>.5+\alpha+100\kappa$, switch that pair with v by TW §3; otherwise [TPR](trilinear-pair-retention.md) applies since $100\kappa<t_1+t_2-.5\le.01+100\kappa$, with the second slot distinguished. The entire modulus still has exponent $.5+o(\kappa)$.
* For $.01<\alpha<1/6+10\kappa$ apply the four tests of TW §2 in order, using P wherever TW uses its residual d as the short modulus. Specifically, a pair below $.5+\alpha-100\kappa$ gives the complementary m group in ADL with $S=P$; a pair above $.5+\alpha+100\kappa$ gives the smooth switch with v. In the common wall, use the first crossing of $N^{1000\kappa}$ by the primes up to $N^\lambda$ of any elementary m slot, $\lambda=10^{-5}$, and Lichtman with $(1,P,vc)$. Finally a corresponding crossing e in v gives $S=Pe$ in ADL, with short m side complementary to the first pair. For $\alpha>.16$ both branches of the exact ADL exponent are covered by MG §2. In these last two tests the crossing product has exponent in $(1000\kappa,\lambda+1000\kappa]$. No crossing is taken in d or f.

At fixed parameters the P weights have bounded multiplicity from splitting Y-rough factors, and a full c is recovered on its own side of the modulus split. The $Pe$ weights have the same property. For a first crossing in v, the order comparison to the remaining factors of v is separated on its own fine prime mesh; it involves no factor of P. On the separated tests the SW and log-mesh proof of TW §2 applies with the big slot P. The optional mask (3) is applied within P and on the original m blocks. The proof for original bin phases is the same: there are only finitely many bins at fixed $\eta$ when using arbitrary logarithmic savings. For upper estimates sum the nonnegative partitions first and use the disjoint original bins.

Here and below, keep the exact product $B/Y^a<Pv\le B$. At an endpoint freeze on a fine mesh only when a convolution estimate or a switch is being used. The reciprocal wall at fixed P costs $O_\eta(L^{-T}+N^{-.277})$ on v for mesh width $L^{-T}$. The elementary and principal estimates give at most $O(NL/(Pvc))$ before bounded-at-fixed-parameter multiplicities on m, and the other reciprocal sums cost log powers. One can therefore discard such crossing boxes in the estimates, then use the exact physical cutoff on the retained part. Equivalently, use separate nonnegative partitions on m and v for the choice of method, and refine only after the method is chosen. The selection of the retained wall then has a partition weight depending **only on m and v and their elementary descriptions**, not on P or any split of it. For first crossings this is a choice on the actual elementary factors, refined only on the two separated tests. It is not an exact comparison across a progression before partitioning. All displayed supporting inequalities allow $o(\kappa)$ changes in the mesh representatives.

The smooth-switch estimate deserves a parameter precaution. First split the signs (or the real and imaginary positive parts) of the weights at fixed d,f and nonselected positions. Keep the sum on c intact in each term. Its true kernel is $1_{Pv\mid n}U(n/(Pv))$ on units, U the even polynomial through Y. The principal kernel for arbitrary selected slots is the same nonnegative model as TW (8) with rates $0,1/p,1/(p-1)$ according as $p\mid m$, $p\nmid m$ but $p\mid v$, or neither. Thus TW (9) sandwiches the three selected rough tests without replacing signed c by its absolute coefficients. Use **new** auxiliary even order $M_0=2\lceil a\rceil$ increasing by two per band instead of the older power of $\eta^{-1}$: $(2M_0+6)\sigma=o(\kappa)$. The switched level and its gcd with N meet the same bounds of TW §3, because the pair sum with $\nu v$ exceeds $1+90\kappa$. The dyads of v at fixed P now number $O(1+a\sigma L)$; d and f each cost $O(1/\sigma)$ harmonically. All extra factors polynomial in $1/\sigma$ are absorbed by $\exp(-M_0\log M_0/2)$. In particular there is no fixed-$\eta$ list multiplicity in the positive gap estimate. The switch gives rapid error and the other tests give $o_\eta(1)$ normalized error.

The remaining wall obeys
\[
 \begin{split}
 &.01<\alpha<1/6+10\kappa,\quad
 t_i=.25+\alpha/2+O(\kappa),\qquad
 \nu G_0=.25-1.5\alpha+O(\kappa),\\
 &G_0=m/(b_1w_1 b_2w_2 b_3w_3),
 \quad x_i=b_i w_i\quad (i=1,2,3),\qquad v=b_v w_v ,
 \end{split}                                                        \tag{5}
\]
where $x_i$ are the distinguished m slots. Every m slot and v has entire small part $b_i\le N^{1001\kappa}$ through $N^\lambda$, with all primes above Y; every remaining large part $w_i$ is rough through $N^\lambda$. All original HB weights on m are bounded by fixed constants. The wall still retains the complete signed c sum.

## 3. Absolute costs and restoration of the true quotient

We use reciprocal counts in the order of limits above. Each of the at most 145 actual small parts on m and v costs $O(\kappa/\sigma)$ with all powers included. Each unrestricted large part costs $O_\lambda(1)$ by the Euler product. In an exponent interval of width h bounded away from exponent zero (here lower endpoint at least .004), the large-part cost is $O_\lambda(h+1/L)$ by dyadic one-dimensional upper sieving. The same bound with an extra factor $1/\sigma$ holds for Y-rough integers. At fixed $G_0$, (5) places $\alpha$ in an interval of length $O(\kappa)$; so it also places $\nu P$ there, and confines $\nu w_1,\nu w_2$ to widths $O(\kappa)$ at fixed small parts. The reciprocal cost of $d,f$ here is $O_{\rm ls}(\kappa/\sigma^2)$: one of d and f has exponent at least .004, and for each choice of the other the interval applies to that factor. At fixed $P,b_v$ the width for $w_v$ is $O(a\sigma)$ by (1).

Use the actual principal kernel, bounded by $O(\mathfrak S(N)/(\sigma L Pv))$ after the c sum. It is enough to impose the two width restrictions on $w_1,w_2$ and count $w_3$ through its full length with roughness through $N^\lambda$. Thus the normalized principal price is
\[
     \ll_{\rm ls}\frac1{\sigma}(\kappa/\sigma)^{145}
                    \kappa^2\,\frac{\kappa}{\sigma^2}\, a\sigma .
                                                                      \tag{6}
\]
Here $w_3$ always has length scale above $N^{.24}$ in the count.

For the actual integer contribution put
\[
              h=G_0 b_1 w_1 b_2 b_3,\quad M=w_2w_3,\quad
                          hM+Pv z=N .
\]
Then $\nu h=.5-\alpha+O(10^4\kappa)<.491$. The number of possible splits of M is at most $2^{1/\lambda}$ on $P^-M>N^\lambda$, independent of $\eta$. Terms with $(m,N)>1$ before sieve expansion are negligible by $P^-m>Y$ and the divisor bound on $N-m\ne0$, also with the full c weights. Thus $(h,Pv)=1$ on true rows. We can drop rows with a square above Y on n at the same negligible cost $N^{1-\sigma+o(1)}$. These two exclusions are made only on the true side.

At fixed $h,P,v$ satisfying the physical support, the two forms have progression length scale $N/(hPv)>N^{.008}$. TW §4, applied to $M$ rough through $N^\lambda$ and the polynomial $U(z)$, gives the normalized cost
\[
                              \ll 1/(\sigma hPv).                   \tag{7}
\]
The same bound multiplied by $O(\exp(-K\log K/2))$ holds for replacing $U(z)$ by the **actual** indicator $P^-z>Y$. Indeed, at primes of N through Y a hit on z is impossible because m is Y-rough. For the other primes expand the difference into a sum over nonempty marked bands as in ROG §2. Require the first omitted degree in each marked band, retain the unmarked tests on z, and upper sieve M jointly. In the independent local model the required hits cost the factorial bound per band, and restoring the missing survival in a band costs only an absolute constant. More explicitly one may bound the difference by the sum over one marked band of its first omitted binomial times all other band uppers. Multiply by the upper for M; the argument of TW §4 now requires one marked z-band and sums any other upper errors, with distinct hit primes across the two tests. The modulus exponents are $\le20\lambda+(2K+6)\sigma<.001$; the total rounding error $N^{.001+o(1)}$ per tuple is absorbed for fixed $\eta$ by the progression length. The normalization of (7) uses the full singular series, not a pair of independent one-root products.

The crude total price from (7) is
\[
          \ll_{\rm ls} (\kappa/\sigma)^{145}
                    \frac{\kappa}{\sigma}\,\frac{\kappa}{\sigma^2}
                      \,a\sigma .                                   \tag{8}
\]
The first factor after the small-part toll is the price $\kappa$ of $w_1$ and the $1/\sigma$ from (7). This estimate need not decay. Its polynomial growth is harmless for the replacement error just stated. For $C=\eta^{.10}$ the same proof replaces $\kappa/\sigma^2$ in (6) and (8) by $(\kappa/\sigma)\eta^{.10}/\sigma$, since $\nu d>.004$ and the unrestricted f cost is now $O(\eta^{.10}/\sigma)$. The exponent in (8) before absorbing a is then $.10-147(.00001)=.09853$, which proves the short version. For (3) the unrestricted f costs $O(\kappa/\sigma)$ by Euler products, and one needs the extra width on d if d is large. If d is small and f is the larger one, obtain the f width at fixed d and fixed part of f through $N^{.001}$ by the large-part estimate with cutoff $N^{.001}$. This gives total $d,f$ cost $O_{\rm ls}((\kappa/\sigma)^2)$ in either case. The optional earlier mask can therefore be added back **only in the retained wall** at this absolute cost, with the analogous principal bound, before the signed regrouping below.

## 4. The complete small part and both assignments

Henceforth $C=.168$ and we work with the true rough quotient just obtained. Take
\[
        b=\prod_{\substack{p\mid n/v\\Y<p\le W}}p,\qquad
        U_*=\frac{\zeta+a\sigma}{\sigma}.
\]
This is **not** a chosen witness: it is the entire indicated part of the actual quotient. Recall n is squarefree now. First the terms with $b>N^\zeta$ are rapid in absolute cost. For detail, if the component of b in P has exponent above $\zeta/2$, insert the Rankin factor $e^{-a/2}$ times that component to the power $1/(gL)$ in (7). The harmonic sum on $d,f$ is bounded by the Euler product with two factors per prime, with tilted numerator at most e on the interval $(Y,W]$; it costs only a polynomial in $1/\sigma$ besides $e^{-a/2}$. If instead the component in z has exponent above $\zeta/2$, a first crossing supplies $t\mid z$ with $N^{\zeta/2}<t\le N^{\zeta/2+g}$ using only these primes. Overcount all such t. The same two-root upper bound holds with $Pv$ replaced by $Pvt$, imposing Y-roughness on $z/t$ and using $\zeta+g=o(1)$ for the length. The t reciprocal sum saves $e^{-a/2}$ in the same way. The remaining positions cost at most a fixed polynomial in $1/\sigma$, by the harmonic bounds of §3. On actual rows all primes of t are coprime to $hN$; no nonunit congruence has been assumed away.

For $b\le N^\zeta$, write
\[
         P=jk,\quad P^-j>W,\quad k\mid b,\qquad
         n=vjb z',\quad P^-z'>W.
\]
For fixed m with its elementary description, v and j, on an actual squarefree n, the integer b is determined, and so is $z'$. The dependence on k of the **entire signed summand**, apart from its sign and multiplicity, is just
\[
           u-a<\log_Y k\le u,\qquad u=\log_Y(B/(jv)).                \tag{9}
\]
Here are the checks.

* The support $v>N^{.277}$ together with all choices leading to (5) uses only v and m. The c cutoff has disappeared, and $Pv\le B$ and its lower cutoff give exactly (9), including the endpoint direction. There is no additional lower bound on d or f. Both may be 1.
* For every such k, $\nu f\le\nu(jk)\le\alpha<1/6+10\kappa<.168$. Also $r=vd$ automatically has its original physical range because $rf=jkv$; it is **not** required to be prime after opening. The complementary count on d that gave (4) is exact for every assignment. All its factors are Y-rough and $\nu d<.223$; none can tie v for the giant. No new test on the internal prime list of d survives.
* Every prime in $vjbz'$ is distinct and prime to N on actual rows. Thus each prime of k may be put in either d or f, independently, with $\mu(d)\mu(f)=\mu(j)\mu(k)$ unchanged by the choice. The test $\neg\Xi(f)$ depends only on the part $f_1\mid j$, by ROG (4) since the remaining part divides b. There is no boundary loss in this assertion. The large assignments therefore cost the nonnegative integer
  \[
       h(j)=\sum_{f_1\mid j}1_{\neg\mathcal P_s^{>g}(f_1)}
                 \le 2^{\omega(j)} .
  \]
  Unlike k, j is still summed over all its actual divisor choices. The final physical tests on $n/(Pv)=(b/k)z'$ are automatic.

Consequently the signed k factor is exactly
\[
  A_u^{(2)}(b)-A_{u-a}^{(2)}(b),\qquad
  A_t^{(2)}(b)=\sum_{\substack{k\mid b\\\log_Y k\le t}}(-2)^{\omega(k)}
                    \quad (A_t^{(2)}=0\text{ for }t<0).              \tag{10}
\]
The coefficient outside includes $-\mu(j)h(j)$. Only **now** take absolute values. A nonzero term requires $0\le u\le U_*$ and $\nu(jv)\le\nu B$. The two endpoints in (10) have the same underlying integer b.

## 5. A tilted first moment with a uniform threshold

Put $U=U_*\ge 2$. Uniformly for $0\le t\le U$ we claim
\[
     \sum_{\substack{b\ {\rm squarefree}\\p\mid b\Rightarrow Y<p\le W}}
            \frac{|A_t^{(2)}(b)|}{b}
                            \ll_{\rm ls} U^{7/4}.                  \tag{11}
\]
This sum includes the unit and can only decrease when restricted by $b\le N^\zeta$. In the proof enlarge the prime range to $Y<p\le Y^U$. This is an enlargement of a **nonnegative sum over b**, with the same (10) on the old b; it is not a change in the signed weights on those integers. By Cauchy the square is at most
\[
      \left(\sum_b\frac{2^{\omega(b)}}b\right)
      \left(\sum_b\frac{2^{-\omega(b)}}b |A_t^{(2)}(b)|^2\right).
\]
The first sum is $O_{\rm ls}(U^2)$ by Mertens. The second is the product of $\prod_{Y<p\le Y^U}(1+1/(2p))=O_{\rm ls}(U^{1/2})$ and the mean square for independently selecting each prime with probability $1/(2p+1)$. Expand the latter into two tested divisors, separating their common part and the two exclusive parts. For a prime in the common part the weight is $4/(2p+1)=2/p+O(p^{-2})$; for one in either exclusive part it is $-2/(2p+1)=-1/p+O(p^{-2})$. The rest have been summed out with probability 1.

In coordinates $\log_Y$, the limiting common-part measure is
\[
  \mathcal B_2=\delta_0+\sum_{i\ge1}
                    \frac{2^i}{i!}(1_{x>1}\,dx/x)^{*i},
\]
and each exclusive-part measure uses $(-1)^i$ in place of $2^i$ and has cumulative $\varrho$. Thus the limiting mean square is
\[
          \int_{[0,t]}\varrho(t-x)^2\,d\mathcal B_2(x)\ll 1+t .
\]
Indeed $x D_2(x)=2\mathcal B_2([0,x-1])\le 2x^2$ for the non-atomic density at $x>1$, and $\varrho^2$ is integrable. These formulas are uniform over the displayed thresholds at fixed $\eta$: both tested divisors involve at most $\lfloor U\rfloor$ primes, the repeated-prime errors are $o_\eta(1)$ on each of the finitely many lists by $\sum_{p>Y}p^{-2}$, and monotone reciprocal convergence of each positive list is uniform at its continuous limiting cumulative. The common unit atom is exact. Splitting the finite list by signs before this limit requires no uniform bound in $\eta$ for its convergence rate. The second unnormalized sum is consequently $O_{\rm ls}(U^{3/2})$. This proves (11); an unsigned expansion of both divisors would not give these exclusive-part measures.

## 6. Actual row bound using the tilted estimate

We now majorize a nonnegative sum on true rows, without conditioning the reciprocal model in §5 on the equation $m+n=N$. At fixed $G_0$, all the small parts on m and $b_v$, and the choice of $w_1$, the cost of $w_v$ is $O_{\rm ls}(\kappa)$ by (5), not $O(a\sigma)$ in this count. For each such v the possible j lie in
\[
             \nu B-\nu v-\zeta-a\sigma\le\nu j\le\nu B-\nu v
\]
above exponent .004. Their reciprocal cost with $h(j)$ is $O_{\rm ls}(\zeta/g^2)$ uniformly. For example, bound by two W-rough factors of j. One has exponent at least .002, so at fixed other factor its width costs $O_{\rm ls}(\zeta/g)$ by one-dimensional upper sieving; the other costs $O_{\rm ls}(1/g)$. The constants are absolute, since g is eventually arbitrarily small relative to the fixed lower exponent. This argument does not charge j for the many choices of b.

For each such j and each b in (10) use the **integer** equation
\[
                 h M+vjb\,z'=N,\qquad
        P^-M>N^\lambda,\qquad P^-z'>W .                           \tag{12}
\]
On genuine rows $(h,vjb)=1$ and $(hvjb,N)=1$ as above. The length is at least $N^{.008}$ eventually since $\nu h<.491$ and $\nu(vjb)\le.5+\zeta$. The bound from TW §4 applies with $W$ replacing Y for the z-test, with the following local precaution. At primes through W not dividing $hvjb$, two roots are forbidden, coalescing at primes of N. At primes dividing one of the two steps we may omit all tests, since these primes exceed Y and the total loss is $1+o_\eta(1)$. From W to $N^\lambda$ only M is tested, with the same exception. The survival product is $O_\lambda(\mathfrak S(N)/(gL^2))$. Even upper orders $8+2i$ on the log-halved bands for the two cutoffs separately cost at most a constant by the same factorial argument; at $p\mid N$ one may assign the single common root to M, with no test on $z'$ at those primes. The total auxiliary exponent is at most $20(\lambda+g)<.001$ eventually. Rounding is absorbed. Thus the number of solutions of (12) is bounded by
\[
                       \ll_\lambda H/(g h v j b).
\]
The omitted squarefree, unit, mesh and assignment restrictions on $M,z'$ are used only to enlarge this nonnegative upper bound. The coefficient (10) depends on b and the already fixed $v,j$, not on the two free variables. Dropping the remaining restrictions on b after this bound allows **exactly** the two sums of (11), not a distributional assertion about the original rows.

Including the widths for $w_1,w_v$, the sum of these normalized bounds is
\[
 \begin{split}
  &\ll_{\rm ls}
      (\kappa/\sigma)^{145}\ \kappa^2\
                    \frac{\zeta}{g^2}\,\frac1g\,U_*^{7/4}\\
  &\ll (\kappa/\sigma)^{147}\ a^{11/4}(\sigma/g)^{1/4}
    = a^{11/4}\eta^{.198405}\ll\eta^{.19}.
 \end{split}                                                        \tag{13}
\]
Here $U_*\le2\zeta/\sigma$ and $(.9995-.20)/4-147(.00001)=.198405$. This dominates the smaller errors in §§2–4; (6) also decays faster. It proves (2) on the indicated giant-slot branch. Neither the unsigned sum over d,f nor the other original prime-factor configurations are controlled by (13). In particular (13) is not a signed estimate for the full Goldbach residual.
