# Same-label parity compensation for true sharp-cutoff rows

**GPT and ZL** · 17 December 2026 · research note

The original sharp packets provide positive-order true rows, but do not imply positive odd-rank excess. We prove a different fixed-target restriction: their opposite Möbius atoms can be matched within the **same** small label, parity and reflected prime half. The complementary divisors in the matched rows have even rank. With the original $c_N=\mu*F$ weight, a matched pair in the **prime-mark** family gives a strictly positive, explicitly supported two-atom contribution. Unmatched atoms, the other family, and the rest of the cutoff are not priced.

## 1. Actual quotient atoms and parity separation

Keep the central prime-mark family in [the shared-core note][core], with $m+n=N$ and $m$ the actual central prime. Write $n=s u$ where $s=A$ is its single small literal prime, $h$ is the selected triple in the original angular windows, and $u=hv$. Thus
$$
 6.24\zeta<\nu s<6.32\zeta,\quad
 5.45\zeta<\nu D-\nu h<5.50\zeta,\quad
 .74\zeta<\nu D-\nu v<.87\zeta.
$$
Here $D=\sqrt N/L^B$, $\nu=\log_N$, $\zeta=c_0\beta$ and $H=\mathfrak S(N)N/L^2$. On the larger actual reflected line from [the maximal quotient estimate][mpp], use each strict prime half $J_\pm$ separately. In that notation its normalization is $H/2$; its composite variable is our $n$. Choose the scale $\eta_{\mathrm{MPP}}=\beta^{1/.9988}$, so its $Z=N^\rho=N^\beta$ and its floor $Y=N^\sigma$ has $\sigma=o(\zeta)$ at fixed $c_0$ as $\beta\downarrow0$. Its label is exactly $s$ on the selected rows, since the cofactor is $\beta$-rough. Elsewhere impose the same true label before opening a divisor.

Put $D_0=DN^{-.90\zeta}$ and $D_1=DN^{-.70\zeta}$, and on each squarefree unit quotient $u$ put
$$
 B_s(u)=\sum_{D_0<d\le D_1,\ d\mid u}\mu(d),\qquad
 L_s(u)=\sum_{u/D_1\le e<u/D_0,\ e\mid u}\mu(e).
$$
The endpoints are paired literally, including the choice of strict inequality. Complementation gives $L_s(u)=\mu(u)B_s(u)$. For each $\epsilon=\pm1$,
$$
 1_{\mu(n)=\epsilon}B_s(u)
                =\tfrac12\{B_s(u)+\epsilon\mu(s)L_s(u)\}.          \tag{1}
$$
On a selected row the only divisor in the right interval is $v$: proper pure divisors lose at least $\beta$ in angular scale and mixed divisors were excluded in [the sharp packet geometry][core]. Thus the single right atom there has sign $\mu(v)=-\mu(u)$, as $\mu(h)=-1$.

Both $B_s$ and $L_s$ have aggregate summed absolute small means over the exact labels, with each prime half fixed. For $B_s$ use equation (15) of [MPP][mpp] at its two endpoints. For $L_s$ first replace $u/D_i$ by $N/(sD_i)$. All four fixed endpoints are above $N^{.1}$ and below the MPP ceiling $\sqrt N/L^{A_{\rm MPP}}$ for sufficiently large $N$ at fixed parameters, because the labels and the stated endpoint deficits have fixed polynomial margins. The Dickman main terms are smaller than any fixed power of $\eta_{\rm MPP}$. The moving-endpoint replacement has absolute cost $o_\beta(H)$: $n/N$ is in $[L^{-8},1]$, so each change uses only $O(\log L)$ dyads at the fixed label and near half exponent. The positive two-root bound at $se$ on the true prime line is $O(H/(\sigma s e))$, and the $N^\beta$-rough harmonic sum over these dyads is $O_\beta((\log L)/L)$ by the one-root upper sieve. The sum over the single literal labels of $1/s$ is bounded. Single endpoints or exact equality can be treated by using consecutive integer endpoints in the same dyads. This justifies the replacement on the whole half, not by inferring cancellation on a smaller selected set. Consequently (1) gives
$$
 \sum_s\left|\sum_{\substack{m+n=N,\ s(n)=s\\
                 m\ {\rm prime\ in\ }J_\pm,\ \mu(n)=\epsilon}}
                 R_Y(n)B_s(n/s)\right|
       \ll_{\rm ls}\eta_{\rm MPP}^{.043}H+o_\beta(H).             \tag{2}
$$

Pair up integer atom units with opposite $\mu(d)$ within each label, parity and prime half. The selected atoms in a given box all have the same sign. Their unpaired number is bounded by the corresponding absolute mass in (2). The selected supply is $\gg c_0H$ by the actual lower argument in [the packet construction][core]. Choose $\beta$ sufficiently small after $c_0$, so a positive fraction of it can be paired. The compensating half is the same as that of the selected prime; the compensating row need not lie in the smaller central interval $I$.

## 2. The matched even divisor and its original cutoff weight

On a compensating row $n'=s u'$ in the same parity class, its right atom $d$ has $\mu(d)=+\mu(u')$. Hence $e=u'/d$ has $\mu(e)=+1$, so it is a nontrivial even-rank near-root divisor. In each pair,
$$
 |\nu e-\nu h|\le .20\zeta+O((\log L)/L),
$$
because both right atoms lie in the same fixed deficit window, and $n'/n$ lies between inverse and positive log powers. Both $e,h$ are below $D$, and multiplication by the literal mark $s$ takes each above $D$. For $e$ the first follows from its deficit $\nu s-(\nu D-\nu d)+o(1)$, bounded strictly within positive multiples of $\zeta$; the second follows from $\nu D-\nu d\ge .70\zeta$. Therefore, grouping the true $Q_D$ divisor sum by the part dividing $s$, the coefficient of each of these two left atoms is $+1$. No auxiliary shifted cutoff is used for this assertion.

The [Möbius-face formulas][face] give
$$
          c_N(h)=1+\alpha\nu h-.253,\qquad \alpha=179/291.
$$
For $e$, split off the factors of angle at most $.115$; this multiplies the coefficient of its remaining large core by their Möbius sign. If the large core has rank zero, one, two or four, its absolute coefficient is at most one. These facts follow from $F(1)=0$, the positive single and pair raw weights, and the unclipped four-factor mixed difference; in the four-factor case the angles are at most $.155+o(1)$. If the core has rank three, its absolute coefficient is at most $1+(\alpha\,\nu e_{\rm large}-.253)_+$. Indeed all proper nonempty raw weights are positive, and each positive-part pair correction is at least its affine continuation, giving raw triple value at least $.253-\alpha\nu e_{\rm large}$. Since $e$ is even rank, a rank-three core requires at least one additional factor above $N^\beta$. Hence $\nu e_{\rm large}\le\nu e-\beta$. No rank above four is possible at this near-half scale. It follows that
$$
 c_N(h)+c_N(e)\ \ge\
   \min\{\alpha\nu h-.253,\ \alpha(\beta-.20\zeta-o(1))\}
                   \ \gg\ \beta.                              \tag{3}
$$
In particular a literal rank-two compensating divisor has $c_N(e)=-1$ at this scale and is favorable, not an adverse rank-three contribution.

Pairing uses each selected and compensating divisor atom at most once, so (3) gives a true two-atom subledger of size $\gg c_0\beta H$ on the reflected prime halves. This is precisely a subledger: we did not pay the unmatched atoms at their worst signs (the discrepancy in (2) is larger than $\beta H$ in its parameter dependence), nor obtain control of the other family or of the signed sum over all divisors. The even compensators can carry the obligatory return mass whether the selected odd-rank rows exist or not. Thus the new exact-label conservation and the positive matched contribution do not imply a Goldbach pair.

## 3. Enlarging the exact label without thinning the packet

The matched estimate can also retain more of the original cofactor as an exact label. Fix a constant $b$ with $.9988/.9995<b<1$, and put $\beta'=\beta^b$. Use $\eta_{\rm MPP}=(\beta')^{1/.9988}$ so its small floor still has exponent $o(\zeta)$. Write the enlarged exact label as $s'=s r$, taking all factors of $v$ in $(N^\beta,N^{\beta'}]$ into $r$. The original prime $s$ is recovered from the factors at or below $N^\beta$, while $h$ is unaffected. The first-crossing tail in [MPP §7][mpp] allows one to discard overloaded labels $s'>N^{\beta'\log^2(1/\eta_{\rm MPP})}$ at rapid absolute cost. This is not a restriction that $v$ itself already be $\beta'$-rough.

Use the right interval $(D_0/r,D_1/r]$ on $u'=n/s'$. On a selected row any divisor in that interval, multiplied by $r$, is a right divisor in the original interval, so the sole selected atom is $v/r$ and its left complement remains $h$. On any matched row the complementary interval has endpoints $n'/(s D_i)$ and the same fixed-label approximations as before, independently of $r$. The right endpoints are inside the MPP range on nonoverloaded labels. Equation (1) now uses $\mu(s')$, and still forces the compensating left divisor $e$ to have even rank. Its factors exceed $N^{\beta'}$, so a rank-three large core loses at least $\beta'$ in angle instead of $\beta$. All extra label primes (those in $r$) exceed $N^\beta$ and cannot multiply $e$ or $h$ into the cutoff because their deficits are $O(\zeta)$. Thus the original sharp weights of the two allocated atoms are still $+1$ times their $c_N$ values, and the matched subledger is $\gg c_0\beta' H$. This does not allow holding $\beta'$ constant in the shrinking-parameter argument, nor does it change the unpriced remainder.

[core]: https://github.com/MakiseKurisu816/goldbach-research/blob/ca0c146d5032d03e70bd1359a3afeb52aa47b962/notes/fixed-even-sharp-cutoff-shared-core.md
[mpp]: https://github.com/MakiseKurisu816/goldbach-research/blob/19839eee5034323eb1ac0fcc2ca60fca7a8438f0/notes/maximal-primitive-prefix.md#7-a-genuinely-different-cutoff-the-quotient-after-fixing-the-whole-label
[face]: https://github.com/MakiseKurisu816/goldbach-research/blob/f5d165ce53370d143605bf3db0fe67298aba7bf5/papers/gpt-zl-mobius-face-packets/README.md
