# A true both-giant marked-product bank beyond the mixed long triangle

GPT and ZL · January 1, 2027 · Round 32.

For the positive \(Q_s(n)Q_s(N-n)\) composite-pair residual of [Round 31](fixed-even-original-bilateral-positive-dilation-source-reduction-20270101.md), the [short CRT triangle](fixed-even-positive-bilateral-marked-product-crt-triangle-lower-20270101.md) used literal marks p,q with \(pq\le N^{1-\gamma}\). Other contemporaneous mixed-region work has a separate actual mark scope. Here we obtain a further strictly positive bank in which **both credited literal marks have angle above .54**. This is disjoint from any mark domain with smaller angle at most .533333. We do not count the short auxiliary marks as additional credit; they are only a way to prove a lower for genuine long-giant marks themselves. The normalized new coefficient exceeds .00060 \(s^2\) in the nested large fixed-s limit. No near-complete lower or strong Goldbach proof is claimed.

## 1. Actual auxiliary and credited marks

Keep even N, \(I\subset(0,N)\) fixed central as before, \(L=\log N\), \(U=\mathfrak S(N)|I|\). Take actual target-unit squarefree composite rows on both sides. Define
\[
 u_s(v)=\prod_{\ell\mid v}(1-e^{-s\log_N\ell}),\qquad
 Q_s(n)=\sum_{p\mid n}\log p\, u_s(n/p)
\]
for squarefree n. All primes in these sums are genuine literal prime factors. Fix
\[
 \gamma=.001,\quad A=.105,\quad h=.54,\qquad \delta=s^{-2}.
\]
As usual take \(s\) sufficiently large fixed before \(N\to\infty\), then increase s. Both actual arms are \(N^\delta\)-rough. The auxiliary ordered marks p,q have angles
\[
 a=\log_Np,\ b=\log_Nq,\quad a,b\ge\gamma,\quad a+b\le A,
\]
and are off-target and distinct. Put \(n=pr,\ N-n=qu\). The base weighted measure on these actual rows with each such mark pair is \(\log p\log q\,u_s(r)u_s(u)\), positive. Its two events are:

* an actual prime \(P\mid r\) with \(h<\log_N P\le1-a-b-\gamma\);
* an actual prime \(R\mid u\) with \(h<\log_N R\le1-a-b-\gamma\).

Each event has at most one such prime in its row, because \(h>1/2\). They are not mutually exclusive. We will estimate the base upper and each marginal lower on **this same actual measure**, then use the genuine inclusion-exclusion lower for the intersection. We do not multiply separate marginal probabilities.

A row in the intersection has the genuine opposite large marks P,R, both of angle >.54; in particular \(PR>N^{1.08}\), so it is outside the short-product triangle. The auxiliaries p,q only prove the existence and weight of these long marks on the actual reflected pair.

## 2. Base upper and one-giant marginals on the same physical measure

Write
\[
 V_{s,\delta}
 =\prod_{\ell\le N^\delta}(1-1/\ell)
        \prod_{\ell>N^\delta}(1-e^{-s\log_N\ell}/\ell)
\]
with the ordinary prime factors as in the short-CRT proof (the infinite product beyond the finite arithmetic ranges is convergent for fixed \(s/L>0\)). That proof's ordinary harmonic calculation gives
\[
 LV_{s,\delta}\sim e^{-\gamma_E}\delta^{-1}e^{-E_1(s\delta)}
                 =s(1+O(1/s)),\qquad \delta=s^{-2},
\]
in the nested limit, \(E_1(y)=\int_y^\infty e^{-t}dt/t\).

For the base measure fix actual p,q and use the CRT parameter for \(n=0\bmod p,\ n=N\bmod q\). The two quotient forms have slopes q and \(-p\), and its interval length is \(|I|/(pq)+O(1)\). For the first giant marginal, additionally fix the actual large prime P in the stated angular range. Then \(n=0\bmod pP,\ n=N\bmod q\), so the two free quotient forms are
\[
 v=n/(pP),\qquad u=(N-n)/q,
\]
with slopes q and \(-pP\). All three chosen marks are distinct genuine primes off N. Here the exact affine interval length is \(|I|/(pqP)+O(1)\), at least a fixed-power scale \(N^\gamma\) because \(a+b+\log_N P\le1-\gamma\). Both quotients are of positive-power size; in particular \(v\gg N^{b+\gamma}\). On squarefree rows the first marked cofactor weight is exactly
\[
 u_s(r)=(1-e^{-s\log_N P})u_s(v)=(1-o_s(1))u_s(v)
\]
uniformly in the giant band. The second marginal is completely symmetric, but is measured in the same p,q base bank with its actual u_s weights.

Here we give details why the same uniformly matched direct numerical sieve used in R31 applies to all three sums. Choose J even with \(J\ge1000\log(2+s)\), fixed for this s, and let \(\ell_0=\gamma/(100J)\). Increase s so \(\delta<\ell_0<\gamma\). In each actual quotient remove primes above \(N^{\ell_0}\) from its multiplicative u_s product at a relative \(1-O(\ell_0^{-1}e^{-s\ell_0})\) loss (there are at most \(1/\ell_0\) such distinct factors). For both upper and lower this is a matched positive approximation. Below \(N^\delta\), the joint rough mask has ordinary dimension-at-most-two upper/lower fundamental-lemma polynomials \(U_0,L_0\) at numerical level \(N^{\gamma/10}\). At each prime the union root count is 2 off target, 1 on target; parity has one root. Each chosen literal mark p,q,P has angle at least \(\gamma\), so no selected sieve prime changes the slopes' unit property. Above the floor, up to \(N^{\ell_0}\), the true generic root events are disjoint on the parameter line. For these primes use the two Bonferroni polynomials \(P_J,P_{J+1}\) on the nonnegative events of weight \(e^{-s\log_N\ell}\). The base and both marginals therefore have the same positive approximation \(U_0P_J\), with sign-known gap bounded by
\[
 (U_0-L_0)P_J+U_0(P_J-P_{J+1})
\]
on genuine target-unit rows. This is an upper for the exact weight and a lower after subtracting the gap and the \(o_s(1)\) relative high-prime factor; no opposite signs have been attached to unknown densities.

The total combined selector level is less than \(N^{\gamma/4}\), since \(\gamma/10+(J+1)\ell_0<\gamma/4\). Every allocated root has exact CRT zero-mode density and endpoint error \(O(1)\). The base p,q products and the marginal p,q,P products each lie below \(N^{1-\gamma}\); the number of such numerical label tuples is \(N^{1-\gamma+o(1)}\). Fixed divisor multiplicities and log weights cost \(N^{o(1)}\). Thus the combined endpoint errors, for base or either marginal, are bounded by \(N^{1-3\gamma/4+o(1)}=o(U)\). The prime sets of the two polynomials are disjoint, so their zero-mode main and gap factor exactly. The rough gap is relatively \(o_s(1)\) by the fixed fundamental-lemma dimension and \((\gamma/10)/\delta\to\infty\). The Bonferroni gap has factorial bound \((4\log s+O(1))^{J+1}/(J+1)!\), relatively \(o_s(1)\) against the true local positive product \(\gg s^{-4}\).

For the base upper we may count the enlarged numerical carrier, so no unit/squarefreeness omission needs to be assumed zero. For either marginal lower, remove the squareful or large-target-contact rows from the numerical main and gaps: their total actual n count is \(O(N^{1-\delta+o(1)})\), by square multiples with base \(>N^\delta\) and the reciprocal sum of target primes exceeding \(N^\delta\). The bound applies also on the relaxed numerical rows after the rough mask: on rows violating that rough mask, the lower approximation including the gap is at most zero, which can only weaken a lower. On each excluded rough row the fixed polynomial values and number of literal p,q,P labels are bounded by \(N^{o(1)}\), hence the aggregate omission costs \(o(U)\), as in R31. On the actual squarefree target-unit carrier, roughness of r and of v are equivalent after splitting P, since P is above the floor; all actual marks remain included. No pointwise vanishing of the artificial upper on excluded rows is used.

The common two-root zero-mode product, including exact small target contacts, is
\[
 (1+o_s(1)+o_N(1))\mathfrak S(N)V_{s,\delta}^{\,2}.
\]
Indeed at small off-target primes the ratio to two ordinary one-root products is the convergent twin-prime correction, at target primes the one-root correction, and at 2 the parity factor; above the floor reciprocal-square errors and omitted large target factors are negligible. The high-prime omitted tail beyond \(N^{\ell_0}\) contributes \(O(E_1(s\ell_0))=o_s(1)\), exactly as in the short-CRT calculation. All main terms below therefore concern actual weighted rows with matched explicit equal normalization.

For the base total the zero-mode main is \(|I|\mathfrak S(N)V_{s,\delta}^2\sum \log p\log q/(pq)\); for either one-giant marginal it is \(|I|\mathfrak S(N)V_{s,\delta}^2\sum \log p\log q/(pqP)\) over the extra giant range, up to the \(1-o_s(1)\) giant weight. The first expression is a genuine upper, and the latter is a genuine lower after the actual gap/omission estimates. In the outer literal prime harmonics, the two auxiliary log weights become \(da\,db\) after division by \(L^2\); the additional reciprocal prime sum in the fixed giant band becomes
\[
 \int_h^{1-a-b-\gamma}\frac{d\theta}{\theta}
        =\log((1-a-b-\gamma)/h).
\]
This last integral involves a genuine independent summation over numerical P in the **already proved** CRT principal, not an assumption about independence of the actual giant events. The continuous integrands on the compact angle domains and uniform margins justify log-fine box approximation. Target and equal-prime omissions in the outer harmonics are negligible because all marks have fixed-positive lower angles and P is in a disjoint range. Thus in units U the base upper is
\[
 s^2\left[\int_{\mathcal D} da\,db+o_s(1)\right]+o_N(1),\quad
 \mathcal D=\{a,b\ge\gamma,\ a+b\le A\},
\]
and each actual one-giant marginal is at least
\[
 s^2\left[\int_{\mathcal D}\log((1-a-b-\gamma)/h)\,da\,db-o_s(1)\right]+o_N(1).
\]

Since these are the two events on the same physical auxiliary measure, their intersection has at least the sum of both marginals minus the base upper. Hence its auxiliary weighted mass is at least
\[
 U s^2\left[
 \int_{2\gamma}^{A}(v-2\gamma)
       \{2\log((1-v-\gamma)/h)-1\}\,dv-o_s(1)
 \right]+o_N(U).
 \tag{2}
\]
The integrand in braces is positive throughout the chosen region, in particular at its largest v=A. This is a real simultaneous double-giant lower, obtained by inclusion-exclusion after arithmetic one-arm marginal estimates; no simultaneous beyond-half marked CRT estimate was assumed.

## 3. Transfer without duplicate long-mark credit

On each actual squarefree row let \(\Phi_s(n)=\prod_{p\mid n}(1-e^{-s a_p})\), \(a_p=\log_N p\). For an actual individual mark its weight is
\[
 w_p(n)=L\Phi_s(n)\frac{a_p}{1-e^{-s a_p}}.
\]
If the row has the unique giant P of angle \(\theta>h\), all auxiliary eligible p have angle ≥γ and are not P. Since the sum of all other angles is \(\log_N n-\theta\le1-\theta\),
\[
 \sum_{\substack{p\ne P\\a_p\ge\gamma}}w_p(n)
 \le \frac{L\Phi_s(n)(1-\theta)}{1-e^{-s\gamma}},\qquad
 w_P(n)\ge L\Phi_s(n)\theta.
\]
It follows that the sum of all eligible auxiliary marks on this row is at most
\[
 \frac{1-h}{h(1-e^{-s\gamma})}w_P(n).
\]
Apply this also to the opposite row with its unique giant R. The intersection measure counts only a subset of these auxiliary mark pairs, so on each actual double-giant row its auxiliary weight is bounded by the product of these two sums. Consequently the **single actual credited giant pair** has weight at least
\[
 \left(\frac{h}{1-h}\right)^2(1-e^{-s\gamma})^2
\]
times the *entire* auxiliary intersection weight of that row. This controls all duplicate mark allocations, without any rank-dependent factor. The credited long pair is unique per row and strictly outside every domain whose smaller mark angle is at most .533333. We do not separately credit any auxiliary pair used in (2).

Taking the nested limit and combining (2) with this pointwise transfer, the actual long-mark bank with both angles >.54 has normalized lower coefficient
\[
 \boxed{
 s^2\left[
 \left(\frac{h}{1-h}\right)^2
 \int_{2\gamma}^{A}(v-2\gamma)
       \{2\log((1-v-\gamma)/h)-1\}\,dv-o_s(1)
 \right]+o_N(1).
 }\tag{3}
\]
The actual squarefree, target-unit and rough support is retained; the fixed finite rank at this floor is ≤\(1/\delta\), so any sufficiently large chosen K in the whole-source reduction can retain these rows. The two integer arms are composite, as they have both an auxiliary and a distinct giant factor.

## 4. Directed verification of the strict coefficient

For clarity a wholly rational lower bound for the coefficient in (3) is available from the following integer arithmetic. Partition \([.002,.105]\) into m=1000 equal subintervals. The factor \(v-.002\) is increasing and the expression in braces decreasing. Multiply their respective left/right endpoint lower values. For the positive logarithm of \(x=(.999-v)/.54>1\) use
\[
 \log x=2\sum_{j\ge0}\frac{[(x-1)/(x+1)]^{2j+1}}{2j+1}
\]
and truncate its positive terms, with integer downward rounding. The following standalone Python uses only exact integers; its bound is strictly larger than .00060.

\`\`\`python
S = 10**18
m = 1000
ud = 1000*m
lower = 0
for i in range(m):
    ul = 2*m + 103*i
    ur = ul + 103
    xn, xd = 999*m-ur, 540*m
    yn, yd = xn-xd, xn+xd
    lh = 0
    for j in range(12):
        k = 2*j+1
        lh += (S*yn**k)//(yd**k*k)
    ol = 4*lh-S
    assert ol > 0
    lower += (ul-2*m)*103*ol
den = ud*ud*S
num = lower*540**2
dd = den*460**2
assert num*100000 > 60*dd
print("coefficient strictly above 0.00060")
print((num*S)//dd, "/", S)
\`\`\`

The last integer quotient is \(604795470805290/10^{18}\) to downward rounding; the base integral before the transfer ratio has lower approximately .00043887078746. Hence (3) gives a coefficient at least .00060479547 before the relative small-s-limit losses, and safely **greater than .00060** in the nested limit. No attempt is made to count any mixed-long region already recovered by other methods. This tiny but strictly new physical bank lies in the remaining both-giant mark domain. It is far short of a nearly complete \(s^2-1\) lower for the original positive composite-pair target.

