# The complete regular strip on the terminal three-prime column

The assertion is about a signed sum of **actual divisor occurrences** at fixed even N. It concerns one mixed orientation, not the sign of the entire reflected sum. Here is the common order of the cuts, including exactly which portions of the two earlier angular exclusions can be filled back in.

## 1. Original quantity

Write $L=\log N,\ \nu=\log_N,\ H=\mathfrak S(N)N/(2L^2)$ with the full binary singular series,
\[
 B=\sqrt N/L^A,\quad A\ge10^6,\quad D=B/N^\delta,\quad
 \delta=\eta^{.999},\quad \sigma=\eta^{.9995},\quad Y=N^\sigma .
\]
Take $N\to\infty$ through even integers for fixed sufficiently small $\eta$, then $\eta\downarrow0$. A bound for the first absolute limsup uniform in the second parameter is denoted by $\ll_{\rm ls}$.

On $N/2<m\le N-N/L^8$ write $m=p_1p_2p_3$ for **primes** $p_1<p_2<p_3$, $u_j=\nu p_j$, and $\gamma=.5-u_3>\Gamma=25/224$. Use [AA §1](adaptive-angular-cutoff.md) bins $I_i$ of width at most $\theta=\eta^{.9}$ or $\eta^{.99}$, cut at $\Gamma$ with shared endpoints assigned once. Let $F_i$ be this triple indicator in bin i. The coefficient on m is $G_i=-2F_i$. Put
\[
 a_i=\sup I_i+10\theta,\qquad b_i=(25/32+\inf I_i)/4-10\theta .
\]
In particular $.223<b_i<.238$ and $a_i<.168$ on nonempty bins eventually. The pair exclusion is $\neg\Xi$ for
$\Xi=\mathcal P_{2s}\lor\mathcal P_s^{>g}$, $s=\eta^{.19},\,g=\eta^{.20}$. Here $\mathcal P_h$ requires two coprime divisors of positive exponents $u,v$ satisfying $v-u\ge h,\ u+v\ge.1+h,\ v+.6u\le.1-h$, and the superscript requires all their prime exponents above g.

For $n=N-m$, let $\mathcal R(n)=\mu^2(n)1_{P^-n>Y}$ and $f_i(d)=\prod_{p\mid d,\ \nu p\le b_i}p$ on the squarefree support. We prove
\[
 E_i(n)=\mathcal R(n)\!
    \sum_{\substack{d\mid n,\ D<d\le B\\
                    \nu f_i(d)<a_i,\ \neg\Xi(d)}}\mu(d),
 \qquad
 \boxed{\displaystyle
    \sum_i\frac1H\left|\sum_{m+n=N}G_i(m)E_i(n)\right|
        \ll_{\rm ls}\eta^{.064}.}                                    \tag{1}
\]
The condition $\nu f_i(d)<a_i$ is the **regular** condition. It implies the AA one-slot absence on $[a_i,b_i]$ but is not substituted for that absence on arbitrary d. The absolute values in (1) are outside the reflected sums. In particular taking absolute values separately over the divisors of the same n is not justified.

Indeed a regular d has either one or two prime factors above $N^{b_i}$: none would force $\nu d<a_i$, while three would give $\nu d>3b_i>.5$. The two-factor portion is exactly [complete regular two-high (1)](complete-regular-two-high.md), of price $O_{\rm ls}(\eta^{.8})$: here $\nu f_i(d)<.5-2b_i<.054$, so both exclusions hold automatically. The increasing order on the two high primes counts each divisor once. If its statement uses further subdivisions, merge them by the triangle inequality. All subsequent steps concern only **one** high prime.

## 2. The one low-modulus operation and the early masks

Write $f=f_i(d),\ d=fr$. The prime r is unique for that divisor, $\nu r>.33$, and $\Xi(d)=\Xi(f)$. For arbitrary $|\epsilon_i|\le1$ put $G=\sum_i\epsilon_iF_i$. Up to the factor $-2$ dictated by $G_i$, the original weighted one-high sum is precisely the full version of [ROG (1)](regular-outer-gate.md). Use
\[
 a=\log^2(1/\eta),\quad
 K=2\lceil4\log(1/\eta)/\log\log(1/\eta)\rceil,\qquad
 \kappa=\eta^{.99949},\quad \lambda=1000\kappa .
\]
In every step below $\kappa$ has this value, **not** the larger $\eta^{.99895}$ in some earlier lemmas. We have $(a+K)\sigma=o(\kappa)$ and $a\sigma<\delta$, not $\delta=o(\kappa)$. Let c run over the squarefree Y-smooth products with at most $K+2j$ factors in $(Y^{2^{-j-1}},Y^{2^{-j}}]$ for each $j\ge0$. Write
\[
 \Delta_G(q)=\sum_m G(m)\left(1_{q\mid N-m}
                       -1_{(m,q)=1}/\varphi(q)\right).
\]
ROG (2) leaves, at cost $O_{\rm ls}(\eta^{.59})$, just
\[
  -\frac1H\sum_{\substack{B/Y^a<rf\le B,\ r\ {\rm prime},\
                    P^-f>Y,\ \nu f\le.168,\ \neg\Xi(f)\\
                    c\ {\rm as\ above},\ (rfc,N)=1}}
                   \mu(f)\mu(c)\Delta_G(rfc).                         \tag{2}
\]
The enlarged endpoint .168 applies only in the discrepancy. The rough sieve and scalar evaluation used the original $a_i$ and full $D<fr\le B$. For the discrepancy the added outer f interval is paid on the true triple by ROG §3. In the enlarged expression $rf\le B/Y^a$ implies $q=rfc\le B$, since $c\le Y^{2K+4}$; c is the entire small part of q, r its largest prime and f the remainder. Thus the low-modulus estimate on the original column applies **once**. Equivalently keep $q>B$ and restore $q\le B$ on the upper $rf$ strip just once. Formula (2) has **no** cutoff $q>B$, and no low-modulus estimate on any selected part of its openings is used.

Only if $\nu f\le\lambda$ remove the following union on the actual original triples, still with r prime:
\[
 \begin{array}{ll}
 A_0:&\min(|\gamma-1/6|,|\gamma-1/8|)\le1000\kappa,\\
 B_0:&u_1\le.26,\quad |u_2-u_3|\le1000\kappa .
 \end{array}                                                         \tag{3}
\]
Take $A_0$ first and $B_0\setminus A_0$ second. The pair exclusion is vacuous here. By [WNG §2](wider-no-giant.md) and [NG §2](complete-short-single-high.md), their price is $\ll_{\rm ls} a\kappa\lambda/\sigma$. Indeed the marked reciprocal price is $O(\kappa)$, the true and principal sieve prices use $1/\sigma$, the r width at fixed f is $a\sigma$, and the f reciprocal sum costs $\lambda/\sigma$. No opened multiplicities enter this price. **Do not** remove either mask when $\nu f>\lambda$.

## 3. Disjoint signed openings

Insert $P^->Y$ on each actual prime block and use the order-24 Heath–Brown opening of [TW §1](trimmed-switch-wall.md) on the three m blocks. Keep the whole-block products in all original m tests, including (3) where present. Retain the indexed coefficients and log ratios. Let $t_1\ge t_2\ge t_3$ be the largest free exponents on m, padded by zero. The following alternatives partition the signed opening; they are not three sets of disjoint true-prime rows.

* **$t_2+t_3\le.5+100\kappa$.** Keep r prime. Use [TIR (3)](tilted-short-marker.md) on the entire branch, not the additional m-only estimates in WNG. The original exclusions (3) are retained in the separated tests, using the two f intervals above. Only on the surviving short-marker sum can their omitted portion be added back: TIR §3 bounds that correction on both true and principal lines by $\ll_{\rm ls}a\kappa(\kappa/\sigma)^{145}$. This allows the complete small-part sum on f; the correction is not another removal on the original column. TIR (14) gives the normalized $O_{\rm ls}(\eta^{.064})$.
* **$t_2+t_3>.5+100\kappa$.** Do not place any auxiliary marker from the preceding branch here. Open r by the same Y-rough order-24 identity, keeping (3) only on $\nu f\le\lambda$. In particular impose no new $(r,f)=1$ condition on the opened integer r.
  1. **Some r slot exceeds .277.** This is a unique free v. Apply [TGW (2)](tilted-giant-wall.md), with $C=.168$, to the whole giant part across both f intervals. All complementary positions of r at fixed $r=d'v$ are summed before splitting $d'f$, giving exactly $-\mu(d')\mu(f)\mu(c)$. The earlier removal (3) satisfies TGW (3) since even all of f has exponent at most $1000\kappa$ there. Retain the removal in the separated tests. Only on the retained giant wall does TGW §3 bound the correction for adding back the omitted part, using $O((\kappa/\sigma)^2)$ instead of $O(\kappa/\sigma^2)$ for the reciprocal $d',f$ cost in TGW (8). This reopens the two assignments for each small prime. It does not extend a mask-specific cancellation to an arbitrary subfamily. The giant price is $O_{\rm ls}(\eta^{.19})$.
  2. **Every r slot is at most .277.** For $\nu f\le\lambda$ use [WNG §3](wider-no-giant.md) with $\lambda=1000\kappa$ on the complement of (3), without any add-back. Its signed bound here is rapid in $\eta$. Its earlier m-only estimates are not counted again: the remaining mask $t_2+t_3>.5+100\kappa$ and the whole-block complement of (3) are the same. For $\lambda<\nu f\le.168$, with **neither** removal, use [CPT §1 (3)](cofactor-perturbation.md), specifically its $1000\kappa$ alternative and the enlarged f interval with $\neg\Xi(f)$. Its price is $\ll_{\rm ls}a\kappa^2(\kappa/\sigma)^{192}/\sigma\ll\eta^{.89}$.

Throughout the switch comparisons use the auxiliary rough-test order $M_0=2\lceil a\rceil$ with increments $2j$, as specified in WNG §3, TGW and CPT, so $(2M_0+6)\sigma=o(\kappa)$ and the auxiliary gap is rapid. This is not a change to the original c caps. Separated tests and prime-list meshes use only fixed-$\eta$ multiplicities against arbitrary log savings. The absolute prices use common nonnegative bounds after summing the disjoint angular bins, not a factor for their count. Where c must be summed before taking signs or replacing its polynomial by actual roughness, TIR and TGW pay the corresponding gap on their own branch.

## 4. Margins and scope

The two tilted prices before absorbing log powers are
\[
 \begin{split}
 \text{TIR:}\quad &(\kappa/\sigma)^{145} a^{23/12}(\sigma/g)^{1/12}
                        = a^{23/12}\eta^{.065175},\\
 \text{TGW:}\quad &(\kappa/\sigma)^{147} a^{11/4}(\sigma/g)^{1/4}
                        = a^{11/4}\eta^{.198405}.
 \end{split}
\]
Here $(.9995-.20)/12-145(.00001)=.065175$. The early price is $O(a\eta^{.99948})$, and the exponent in CPT before absorbing a is $.99756$. Thus (2) is $O_{\rm ls}(\eta^{.064})$ uniformly in the phases. Choosing the phases to align the original signed bin sums proves (1) after the two-high estimate, with no loss for the number of bins.

In the negative mixed term with multiplier $-G_i$, the one-high contribution is **plus** twice the signed ROG (1), not an extra prime payment. The estimate is unchanged in magnitude. It covers only the regular divisors defined in (1), not overshooting divisors, not a mixed term at lower gap, and not the product of the two remaining columns. In particular it is not a positive lower bound for the full fixed-N remainder.