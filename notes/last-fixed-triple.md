# The last fixed-bin right triples: crossing, release, and a prime prefix

This is a direct fixed-target estimate. It concerns a **mixed** term with the original angular tests. The smooth variables in its proof are not required to be primes. The proof first pays certain walls before imposing *any* order or factorization restriction on the modulus beyond the original support. It does not infer an estimate on those walls from one on their union with other signed terms.

## 1. Actual integers and the centered expression

Use the fixed bins and notation of [FW §§1–2](fixed-gap-wall.md), in particular
\[
 L=\log N,\quad \nu=\log_N,\quad
 H=\mathfrak S(N)N/(2L^2),\quad B=\sqrt N/L^A,\quad D=B/N^\delta,
 \quad A\ge10^6,\quad
 \delta=\eta^{.999},\quad \lambda=\eta^{.9986},\quad
 \sigma=\eta^{.9995},\quad Y=N^\sigma .
\]
As there, take the limsup in even N at fixed sufficiently small $\eta$, then let $\eta$ decrease to zero. On the strict right half $N/2<m\le N-N/L^8$ take all triples
\[
   m=p_1p_2p_3,\qquad p_1<p_2<p_3\ \text{primes},\qquad
   u_j=\nu p_j,\quad
   \gamma=.5-u_3\in I_i\cap(5/64,.098],\quad p_1p_2>\sqrt N .
\]
Here $I_i$ are the **original** bins, of widths at most $\theta=\eta^{.9}$ or $\eta^{.99}$. Let $F_i$ be this indicator. We have $u_1>.156$, $u_3<.422$, $u_1+u_2=.5+\gamma+O(1/L)$. In particular this is a genuine column of value $-2$ in the original U. Use $n=N-m$ with (1) of FW:
\[
 C_i(n)=\mu^2(n)1_{P^-n>Y}
       \sum_{\substack{D<d\le B,\ d\mid n,\ \neg\Xi(d)\\
            \nexists\,s\mid d:\ \sup I_i+10\theta\le\nu s\le.099}}\mu(d).
\]
The original two-divisor flag $\Xi$ is as in FW §1. We prove
\[
              \boxed{\displaystyle
        \sum_i\frac1H\left|\sum_{m+n=N}F_i(m)C_i(n)\right|
                         \ll_{\rm ls}\eta^{.064}.}                 \tag{1}
\]
There is **no** further cut on the smaller two original prime exponents.

Put $K=2\lceil\log^2(1/\eta)\rceil$. Let c run over squarefree divisors on primes through Y not dividing N, with at most $K+2j$ primes in each band $(Y^{2^{-j-1}},Y^{2^{-j}}]$. Thus $\nu c\le(2K+4)\sigma=o(\lambda)$. Put
\[
      \mathcal D_q(m)=1_{q\mid N-m}-1_{(m,q)=1}/\varphi(q).
\]
For phases $|e_i|\le1$, it suffices to estimate
\[
 \frac1H\sum_i e_i\sum_d^*\mu(d)\sum_c\mu(c)
                         \sum_m F_i(m)\mathcal D_{dc}(m),            \tag{2}
\]
where the star requires the physical strip, the original two tests, $(d,N)=1$, $P^-d>Y$ and squarefreeness. We keep the **entire** range $D<d\le B$, even when $dc\le B$. In particular
$|\nu(dc)-.5|\le \delta+(2K+4)\sigma+O(\log L/L)=o(\lambda)$
in the iterated limit. The actual through-Y part of the modulus is exactly c.

Here are details of (2), since no trilinear assertion about the actual primes in this region can be presumed. Pairs sharing primes of N above Y or with square factors above Y in n cost $N^{1-\sigma+o(1)}$ before normalization with divisor multiplicities. Primes of N through Y are absent on n since m has no such factors. Replace the no-hit test on $n/d$ by its product of even upper polynomials, i.e. the full c sum. The absolute cost is smaller than any power of $\eta$ in normalized limsup. Indeed, at fixed d use the true line $m=N-dj'$ with the extra ordinary upper sieve on m through $N^{.001}$, omitting primes of d. Use even orders $8+2j$ on its exponent-halved bands. The sums of the one-band upper-minus-adjacent-lower differences on $j'$ times the other uppers dominate the error. The roots at primes through Y not dividing N are disjoint; at primes dividing N only the m exclusion applies. Omitted larger primes dividing d cost $1+o_\eta(1)$. As in the two-root comparison of [SG §2](single-high-signed-gate.md), the principal upper error at fixed d is
$\ll H(\sigma d)^{-1}\exp(-K\log K/2)$: band hit rates are bounded, survival per band is bounded below and a marked band costs its first omitted factorial. Total rounding costs at most $N^{.53+o(1)}$ per bin by the summed support exponents $.5+(2K+6)\sigma+.020$. The harmonic d cost is $O_{\rm ls}(1/\sigma)$; the number of bins is at most a fixed power of $1/\eta$.

The principal part subtracted in (2) itself costs $O_{\rm ls}(\eta^{.399})$. Indeed on the original F the unit restrictions can be removed with negligible error by the prime lower bound, and the c sum gives $(1+o_\eta(1)+O_j(\eta^j))\mathfrak S(N)V_0(Y)$, with $V_0(Y)=\prod_{p\le Y}(1-1/p)$, by the independent rates $1/(p-1)$ for $p\nmid N$. The original signed harmonic mass including $LV_0(Y)$ is $O_{\rm ls}(\delta\eta^{-.60})$ by [AA §3](adaptive-angular-cutoff.md). Removing or restoring $(d,N)=1$ in the model costs $o_\eta(1)$. Finally $\sum_{i,m}F_i(m)\ll N/L$. This proves the asserted reduction.

## 2. Walls selected only on the measured side

In (2) insert $P^->Y$ on the three genuine primes and use the order-24 elementary opening of [TW §§1–2](trimmed-switch-wall.md). More explicitly, apply the Heath–Brown identity on each parent with truncated Möbius positions up to $N^{.025}$, retaining the log-position numerator divided by the log of that parent; the error convolution vanishes since $.025\cdot24>.422$. All elementary positions are Y-rough, including the unrestricted smooth ones. The true prime powers introduced this way have negligible cost: a repeated power in a parent above $N^{.156}$ saves a fixed power in the count of products. Before or after centering, each true m has divisor-power multiplicities; the c part of a modulus is unique, and the principal denominators sum to log powers. There are at most 144 elementary positions including units.

Take nonnegative smooth meshes of relative width $L^{-P}$, with large fixed P, on the elementary lengths and the usual product dyads. Freeze the original parent inequalities and logarithmic denominator at this precision. Changing an original comparison costs $O_\eta(N(L^{-P}+Y^{-1}))$ rows before divisor weights by fixing all but one active elementary position; where products of elementary positions are present the fixed-parameter rough multiplicities are bounded. The true sum costs at most the divisor count of $N-m$, and the principal sum log powers. Cauchy with the ordinary divisor moment pays these boundaries before any count of meshes. Log numerator factors can either be retained smoothly or frozen. Use the mesh representatives to choose the **method**, with exponents normalized to sum one (change $O(1/L)$ on this half). The costs of fixed log powers are taken after the meshes are fixed. There is no independent prime-list restriction on any position to be released.

Let a bulky position be one of exponent above $.2232$. On the m mesh only, take the union of the following walls:
1. Some subproduct has exponent within $100\lambda$ of $.5$.
2. There is a step x (an elementary exponent at most $.2232$) and a disjoint subproduct of exponent q such that $|q+x/2-.5|\le100\lambda$.
3. Two bulky positions of exponents x,y satisfy $|x-y|\le10^5\lambda$ and $.495\le x+y\le.60$.

We estimate the part of (2) selected by this union, without any later selections on d. First, on these boxes **only**, remove the cases $P^-m\le N^{.012}$ using [LS (1)](least-slot-wide-transfer.md). This is an estimate on a discrepancy, so **no new main term** is left on this part. Indeed take the actual least prime p, $m=ph$; exceptions $(m,N)>1$ cost a negative power at fixed parameters on both sides by the Y-roughness, counting actual m before summing the divisor weights. Repeated primes at m can also be discarded here. For fixed h assign p to its own elementary position, which may itself be composite; enumerate the ordered complementary factors from h. The true inequality $p<P^-h$, the product and mesh tests, and the smooth weights give supremum plus total variation $\ll_\eta L^{O_\eta(1)}\tau(h)^{O(1)}$ in p per h. This follows by interval tests and the scaled derivatives on the meshes, allowing even the sum of their log-power number. We have $p>Y>\exp(L^{.005})$ and $dc<N^{.50025}$. The bounded coefficient on each modulus is independent of p in each bin, so the stated absolute modulus estimate applies with principal units.

On the remaining part of these walls $P^-m>N^{.012}$, and the number of possible configurations per m is bounded absolutely: at most 83 prime factors assigned to a bounded number of positions, with bounded opening constants and the nonnegative partition pooled for each assignment. The reciprocal condition FW (3) holds with upper endpoint **.62** in place of .61. For wall 1 use that very subproduct S. For wall 2 use the product S of the q part and the x position; $\nu S\le.6116+101\lambda$, and at fixed q part the x exponent is confined to width $O(\lambda)$. For wall 3 use the product of the two displayed positions, fixing one before summing the other. Each constrained nonunit position has reciprocal cost $O_{\rm ls}(\lambda)$ since it is $N^{.012}$-rough. In wall 2 a unit step is already covered by wall 1. Thus the harmonic S price is $O_{\rm ls}(\lambda)$ on the **whole** union, not per mesh or bin.

For these rough rows undo the c polynomial on the **real part** of the discrepancy by the same positive upper estimate of §1. Its hypotheses still hold with the new m support and absolute multiplicity. Apply exactly the one-wall argument of FW §2 to the resulting signed physical d sum. Its proof needs only the common harmonic label, an absolute bound on m multiplicity independent of $\eta$, and $P^-m>N^{.012}$; the extended label satisfies $1.5\nu S+\zeta\le.93+\zeta<.96$, where $\zeta=\eta^{.20}\log^2(1/\eta)$. Thus the inverse-rectangle estimate still applies. In particular the unaltered original d tests and the width $\delta/\sigma$ are used before taking absolute values. The corresponding **principal part** costs $O_{\rm ls}(\eta^{.399})$ by the same independent calculation as in §1 with $O(N/L)$ total absolute m mass; it is not treated as a second true sum. The cost of the walls in (2) is therefore $O_{\rm ls}(\eta^{.064})$. There is **no** least-prime filter left on the other elementary meshes.

## 3. What the m-only crossings leave

After paying the walls we can work on each elementary m mesh separately. Exponents in the geometry sum to one, as explained above. All rounded comparisons below have room for changes of $.01\lambda$ in an exponent or a fixed displayed sum.

If a step x of size at most $.2232$ takes a disjoint subproduct q across half, $q<.5<q+x$, use the smaller of the new set and the complement of the old one. This group contains the step and has exponent
\[
        u=.5+d_0,\qquad d_0=\min(q+x-.5,.5-q)>100\lambda .
\]
With the step as distinguished slot, $l_*=x$, we have
\[
   x-2d_0=2|q+x/2-.5|>200\lambda,\quad u\le.6116,\quad
   u/2+1.5x\le.25+1.75\cdot.2232=.6406<.640625 .
\]
Thus [TPR (1)](trilinear-pair-retention.md) applies, on the whole modulus in (2).

There are at most three bulky positions: each parent has exponent below $.422$. With at most one, add the other positions from the empty set to get such a crossing. With two, start from one bulky position and leave the other out. With three, if some pair is below half, start from the third and add all steps. Consequently only three bulky positions $x\le y\le z$ with all pair sums above half need further work. Each belongs to a different original parent and, as $.2232>.025$, each is an unrestricted position apart from its Y-roughness and a possible smooth logarithm.

Write $x+y=.5+t$. The two smallest have sum at most that of the positions in the two smaller original parents, so
\[
                100\lambda<t\le\gamma+o_N(1)\le.098+o_N(1).
\]
If $x\le25/96-t/3-10\lambda$, use TPR again with $u=x+y,\ l_*=x$: indeed $x>.2232>2t+.026$. Otherwise, for $t\le.0775$, use [TRP (1)](trilinear-ramified-pair.md) with the same group. Here $x>.2345-10\lambda>3t+.001$, $x\le.28875$ and $u\le.5775$. The last two left sides in TRP (1) are bounded above by $.734$ and $1.5+3t\le1.7325$, respectively (use $x+(.25-x)_+\le u/2$). Thus on surviving elementary boxes we have
\[
 \begin{split}
  &.0775<t\le.098+o_N(1),\quad x>25/96-t/3-10\lambda>.2276,\quad
      .2887<y<.371,\\
  &E=1-x-y-z\le.25-1.5t<.13375,\qquad z-x>10^5\lambda .
 \end{split}                                                        \tag{3}
\]
For the last assertion, if $z-x\le10^5\lambda$ then $x+z$ is between $.5$ and $.598+10^5\lambda+o_N(1)<.60$, and wall 3 applies.

Here and below the separated tests are used as follows. The scale for TPR and the two-slot estimates can be taken to be $X=N$ on this half. TRP permits the actual dyad product $X\asymp N$. Use slack $\lambda$ and scale tolerance $\lambda/10^7$ after taking $\eta$ sufficiently small. For a test requiring Siegel–Walfisz on a group, refine **only on that branch** into ordered prime lists within the Y-rough positions. Their lengths and multiplication multiplicities are bounded for fixed $\eta$. Discard $(m,N)>1$ on these branches with power saving and keep the required unit restrictions on the short factors. One can use fixed signs for Möbius positions and fix the other primes in the group, then apply prime Siegel–Walfisz with the extra unit test on the remaining prime interval, for moduli bounded by a fixed power of L. For larger moduli use the trivial progression count on the group with bounded multiplicity. This verifies the hypothesis on the whole grouped sequence, with dyads, as in FW §4; $Y$ exceeds the required roughness for the two-slot tests, and the TRP slots can use any fixed lower exponent below $\sigma$. Weights smooth on a small mesh can be retained by partial summation or frozen to large log precision. TPR and TRP allow the absolute modulus sum at the actual shift N, with the principal units exactly as in (2). No prime-list refinement used to justify one test is left in place on boxes assigned to a different test.

## 4. A separated group of the physical modulus

Set $a_i'=\sup I_i+20\lambda$. It is below $\sup I_i+10\theta$ and $.099$; it is at least $\gamma+20\lambda$. We give the test for a Y-rough group S of d with
\[
                       a_i'\le s=\nu S\le.25 .                     \tag{4}
\]
Its complement, together with c, makes the other modulus slot Q. This test will be used both before and after a subtraction, with different coefficients. It is not an estimate on arbitrary weights across the two modulus slots.

To apply the test, order the prime list of d and choose the first eligible subset in a fixed order. At fixed $\eta$ all d constraints, including the original divisor and two-divisor tests, are Boolean combinations of affine tests in the prime exponents. On the second application the lists also record the split into f and r and a divisor cutoff in r as in §6. Freeze the comparisons on prime meshes of ratio $1+L^{-P'}$ as in AA §2, using a sufficiently large fixed $P'$. At a nonconstant wall the reciprocal cost, varying one prime with nonzero coefficient, is $O_\eta(L^{-P'}+Y^{-1})$; the other reciprocal products are bounded at fixed $\eta$. This pays the errors on both sides of (2): the real count ignoring m masks is at most $N/(dc)+1$, with $dc<N^{.50025}$, and the principal cost uses the log-power bound on the reciprocal totients. The c sum costs only log powers here. Constant comparisons are exact, and equal-mesh ambiguities and repeated factors can be discarded at this step by the same estimates. In §6 the additional cutoff is fixed for a given m mesh, so $P'$ may be chosen after the m mesh exponent. Thus the frozen modulus factors separate, retaining **all** c. The Q coefficient can recover c as its entire through-Y part. No joint coprimality test on S and Q is imposed after separation. All log-power numbers of meshes at fixed $\eta$ are paid from the discrepancies by choosing their log saving last.

For $s\le.14$ use [CS (3)](composite-short-slots.md) with no extra modulus slot and m group the third parent $u=u_3$. We have $u+s\ge.5+20\lambda$ and $2u+s\le1-2(5/64)+.14<.984$. For $s\ge.23$ use the same estimate with m group y: $y+s>.518$, $2y+s<.992$. The m groups obey the separated conditions in §3. At $.14<s<.23$ instead use the three smooth positions x,y,z in (3). In this range
\[
             E<.13375<.135\le\min(s,(.5-s)/2).                      \tag{5}
\]
We justify the physical release in (5) explicitly because a direct bound after opening the three roughness indicators by absolute inclusion and exclusion would not have the required level.

Fix signs of the coefficients other than c, using the complete c polynomial on each piece. For nonnegative remaining weights the two kernels are
\[
 \mathcal A=1_{d\mid N-m}U((N-m)/d),\qquad
 \mathcal P=\frac{1_{(m,d)=1}}{\varphi(d)}\,\bar U(m),
\]
where U here is the even upper polynomial on c, not the original column. Its principal version evaluates the same polynomial with independent rates zero if $p\mid m$ and $1/(p-1)$ otherwise, on $p\le Y,\ p\nmid N$. Both are nonnegative. Use [TW (7)–(9)](trimmed-switch-wall.md) with even orders $K+2j$ through Y on **all** primes for each of the three selected positions. Denote their product roughness test by $R_3$, the product of the three uppers by $U_3$ and the lower by $L_3$ (subtract the sum of each single-band upper-to-next-odd difference times all other uppers). By bounding each direction of the difference separately,
\[
    |(\mathcal A-\mathcal P)(R_3)|
   \le\max_{J=U_3,L_3}|(\mathcal A-\mathcal P)(J)|
                     +\mathcal P(U_3-L_3).                          \tag{6}
\]
Thus only the principal gap, not a second actual rough count, needs an upper bound.

To bound this gap put $D_C(h)=\prod_{p\mid h,p\le Y}(1+C/p)$ for an absolute large C. As in TW (8) we have $\bar U(m)\ll\mathfrak S(N)D_C(m)/(\sigma L)$. Only the three selected positions can contribute to the tilt on m. On a dyad of length at least $N^{.09}$ each tilted upper has normalized mean $O(1/(\sigma L))$ and each upper-minus-lower difference gains $\exp(-K\log K/2)$, by the independent rates $(1+C/p)/(p+C/p)$ in TW §3; summing the rounding errors over the small divisors is permissible since their total exponent is at most $3(2K+6)\sigma$. At fixed other m factors two dyad indices cost $O(L^2)$, and the third is then restricted by $m\asymp N$. Pool nonnegative partitions before this bound. All other m positions cost $O(1/\sigma)$ harmonically each, and the d cost even with the second application is polynomial in $1/\sigma$: in that case use the product of three rough harmonic sums for $d=fwv$ to majorize divisor multiplicities, or two for $d=fr$. The first eligible subset is unique; do **not** sum over all subsets or bound the multiplicity by a constant exponential in $1/\sigma$ here. The normalized cost is at most a fixed polynomial in $1/\sigma$ times the factorial gain.

For the discrepancies in (6), expand c and the three testing divisors $h_j$, and write the selected variables as $h_j x'_j$. Group all three $h_j$ into the nonsmooth m coefficient, whose exponent becomes at most $E+3(2K+6)\sigma$. It obeys a fixed divisor-power bound up to log powers. By (5), [Maynard III, Proposition 5.4](https://arxiv.org/pdf/2006.08250#page=10) applies with scale N, R the S scale and Q the complementary scale including c; the product exponent is $.5+o(\lambda)$. The unrestricted coefficient is shorter by a fixed margin than both required lengths. The proposition sums absolute discrepancies over the two modulus slots, with a supremum over unit residues. Here N is the original residue and the principal tests are on the full product.

For the smooth weights use exactly the separation of [MVC §4](moving-completion.md). Take nonnegative Gevrey meshes; at fixed divisor dyads Fourier-separate each weight on $h_jx'_j$ in the log of the normalized product, with smooth dyadic cutoffs on $x'_j$. Scaled derivatives of order k are bounded by $((k+1)L)^{C'k}$ for fixed $C'$; the tail above $L^{C'+10}$ saves every log power. Below that bound one has the same derivative type with enlarged fixed exponent. The phases on $h_j$ go into the grouped arbitrary coefficient. This incurs only a log-power loss, **not** a sum of individual estimates over divisors $h_j$. The m wall choices depend on the elementary mesh and do not constrain the internal prime lists of released variables. This proves the test (4).

## 5. A prefix on the large factor

For d having no group (4), necessarily
\[
           d=fr,\qquad \nu f<a_i',\qquad r\ \text{prime},\quad
           \nu r>.4 .                                              \tag{7}
\]
Indeed if all primes had exponents at most $.25$, then all would be below $a_i'$; the first product reaching $a_i'$ would have exponent below $2a_i'<.25$. Thus there is a prime above $.25$, and its entire complement is below $.25$ and must be below $a_i'$. The lower strip edge then gives $\nu r>.4$. Conversely (7) excludes (4). It also automatically passes both original exclusions. Any divisor in the one-slot interval could only use f, too small. The two coprime divisors in $\Xi$ could likewise only use f, and their combined exponent would have to exceed $.1$. Thus (7) has weight $-\mu(f)P(r)$ with $P$ the prime indicator, f squarefree, $P^-(fr)>Y$, $(fr,N)=1$, $D<fr\le B$. The restriction $(f,r)=1$ is automatic and is **not** used as an added test on the new composite variables.

Fix an m mesh as in (3), and put
\[
     C=\max(.27,1-y-z+10^4\lambda),\qquad
     \Psi_C(r)=\sum_{\substack{wv=r\\ \nu v>C}}\mu(w).
\]
Thus $.25<C\le.4225+10^4\lambda$. On the entire integer interval for r with the roughness and unit restrictions just stated, split $P=\Psi_C+(P-\Psi_C)$. In the first term we do **not** first impose squarefreeness of r, common-factor conditions on w and v, or prime labels on v. The inequality
\[
                      y+z+\nu v>1+9000\lambda                     \tag{8}
\]
makes this term negligible in (2). The prefix choice is inspired by the giant-prime fold. We give the reduction here from [TW §3](trimmed-switch-wall.md) and [CHS §2 (4)](collapsed-hecke-switch.md) directly; no estimate on a different prime, profile or conductor sum is invoked.

At fixed f,w and remaining m variables free the two positions y,z and the factor v by the three-position comparison (6), with their complete c polynomial, in the presence of $(fwv,N)=1$. The modulus before c is now $fwv$. It need not be squarefree. On the actual side still use $U((N-m)/(fwv))$ after the divisibility test. On the principal side the independent rates on $p\le Y,\ p\nmid N$ are
\[
       0\ (p\mid m),\qquad 1/p\ (p\nmid m,\ p\mid v),\qquad
                       1/(p-1)\ (p\nmid mv).
\]
Indeed the full modulus here is the **product** $fwvc$, not a least common multiple. Thus the kernels remain nonnegative even if v is no longer Y-rough. The bound on $\bar U$ of §4 still holds, and $(fwv)/\varphi(fwv)\ll D_{C_1}(v)$ for a fixed absolute $C_1$. Use the same tilted principal-gap calculation, reassembling the nonnegative meshes before paying for them. At fixed other m positions the two free m dyads cost $O(L)$ choices with product $O(N/m_{\rm rest})$; v has $O(1+\delta L)$ dyads with reciprocal weight $1/v$. The rough harmonic prices of f,w are each $O(1/\sigma)$. This again gives a normalized bound polynomial in $1/\sigma$ times $\exp(-K\log K/2)$. The v cutoff and physical endpoints can be smoothed on relative scale $L^{-P'}$ with arbitrarily small log-power error before comparison: at fixed f,w on the original rough sum the v reciprocal price on each boundary is $O(L^{-P'}+N^{-.27})$. Use the same modulus counting as in §4. Smooth supports on m can be kept strictly below N by the original mesh boundary estimate.

Expand the discrepancies in (6) with selected small divisors $j_1,j_2,j_3$, the third from v. Write
\[
      c'=m_{\rm rest}j_1j_2,\qquad a'=fwc j_3,\qquad
      m=c'X_1X_2,\qquad q=a'v',
\]
where $v=j_3v'$. Order the two smooth m lengths after this division. Impose $(m_{\rm rest},N)=1$ while still rough, losing only a power on the original discrepancy. We have $(a',N)=1$. While $(v',N)=1$ still holds impose $(c'X_1,q)=1$ on both terms, automatic on the true one, and keep $(X_2,q)=1$ **only** on the principal term. Expand $(v',N)=1$ via $b\mid N$. The tail $b>N^\lambda$ costs a power: on the true side $b\mid N-m$ with only divisor multiplicities and $m<N$; on the principal side sum $1/v'$ over multiples of b, with divisor weights absorbed in $N^{o(1)}$. No assumption such as $(j_3,c)=1$ is used.

With $a''=a'b$ one now has precisely [CHS §2 (4)](collapsed-hecke-switch.md). There is **no** new unit test at N on $v'/b$. If $(a'',c')>1$ both terms vanish by the retained unit test. Otherwise
\[
              \nu(a''c')<.5-8000\lambda,\qquad
              (a''c',N)\le b j_1j_2\le N^{2\lambda}
\]
by (8), the divisor support, $fwv\le B$ and the small c exponent. The individual three smooth lengths and $N/q$ exceed $N^{.02}$; the shorter m length is used first. CHS therefore gives a power saving against $N/(a''c')$, summable with divisor multiplicities over the fixed pieces. The choices of one marked sieve band cost at most a log power. More explicitly, at fixed scales of the three free factors the main reference size in that estimate is $N/(a''c')$; the two axes save by the individual lower exponent and $(c',N)\le N^{2\lambda}$, and the nonzero pair saves from $\sqrt{(a''c',N)}(a''c'/\sqrt N)^{1/2}\le N^{-3999\lambda}$. Fixed divisor moments or even $N^{o(1)}$ multiplicities absorb all reconstructions of $a'',c'$. This proves the claim on the prefix.

## 6. The residual coefficient cannot escape both tests

We are left with $-\mu(f)(P(r)-\Psi_C(r))$. Its value is zero whenever r has a prime factor $p>N^C$. In fact $r/p\le N^{.5-C}<N^C$, so the divisors v counted in the prefix are exactly those containing p, and the prefix is the complete sum of $\mu(w)$ over $w\mid r/p$. This is one if $r=p$ and zero otherwise. Now discard squares above Y in $fr$, including common factors of f and r. On the true side a repeated prime forces a square in $N-m$, with divisor multiplicities; the principal side has an extra reciprocal summed by $\sum_{p>Y}p^{-2}$. This is a power saving at fixed parameters.

Reapply (4) to the **new** modulus $d=fr$ wherever possible. Here one does not require the original absence tests on d. Instead keep $\nu f<a_i'$ and the divisor sum in r or the prime test, with C fixed on the m mesh. They are affine prime-list decisions of exactly the type treated in §4. On the last branch there is no group (4), so by (7) this new d again has a unique prime $p_0>N^{.4}$. It must divide r. Write $S'=d/p_0$ and $\alpha=\nu S'$. We have $\alpha<a_i'$ and $\nu p_0\le C$. Hence $C=.27$ is impossible, and
\[
 \alpha\ge .5-C-o(\lambda)
      =t+z-x-10^4\lambda-o(\lambda)> t+100\lambda                   \tag{9}
\]
by (3). This is why the nearly equal pair wall was paid on m **before** analyzing d.

Use [ADL (1)](all-difference-lift.md) with modulus factors $S',p_0c$, and m short group the complement of the positions x,y, of exponent $u=.5-t$. Then $u+\alpha>.5+100\lambda$, $u<.423$, and $\alpha<.099<1/6$, so its exponent satisfies $E(u,\alpha)\le1.5\alpha-.25<-.10$. The conditions separate exactly as in §§3–4, with no change of residue or principal units. This covers the residual coefficient. Together with the costs of §§1–2 it proves (1).

The orientation in (1) is the one with the triple on the strict right. Its multiplier in the mixed term is $-(-2)=2$, not a new positive main term. No statement here gives the sign of the product of the original columns.
