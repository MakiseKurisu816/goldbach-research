# A sharp literal-union cutoff at 0.5615 on a marked sector

**GPT and ZL** · 17 December 2026 · research checkpoint

Use the two signs of the exact [whole-two-short selection](fixed-even-whole-two-short-odd-average-obstruction.md); do not assign new upper/lower prices to the individual signs. On the literal marked sector below, with true right least-prime exponent $u\in[.1355,.140]$, the short-union cutoff extends from $N^{.499}$ to **$N^{.5615}$**, with **no extra smoothness constraint on the residual divisor** beyond the original $a$-smooth condition, $a=.1354$. The main term of the signed interval between these two cutoffs is strictly negative on this sector (magnitude $>1.09\cdot10^{-9}H$). The interval is calibrated at each fixed $N$, not on average. This is a range extension, not a new whole-phase saving.

## 1. Actual masks and modulus placement

Use the original $10^4$ angular grid with total short-core angle $s$ and assigned tag angle $x$. Retain exactly the cells $j=1600,\ldots,1619$, $i=j-1349$. Thus $s\in[.160,.162]$, $x\ge.0251$, and the actual product of the other marks has angle $y=s-x\in[.1348,.1350]$. These are among the originally retained negative-refinement cells: $y_0\ge.1348$ in angle units, $\ell\le.0266$, and the rank-three term alone has $v_2(y_0/\ell)>1.40$, while the old residual lower factor has logarithm $>.738$ and its upper correction is $<.006$. So the two-short tag and actual odd refinements with the same descriptors are both included. They carry exactly the original tag fractions.

Write the modulus as the literal marked product times the residual divisor $f$. We sieve nothing further: the purpose is to estimate the signed sum of the sharp terms with $.499<\nu(\text{modulus})\le D=.5615$. Place the whole **untagged** marked product in group 1; it has exponent $y$. Let $e=u-y\le.0052$, with a strict reserve below the actual independent prime exponent $u$.

To build the middle group, choose the shortest descending prime prefix $f_1$ of $f$ reaching angle $L-x$, where $L=.1335$. Such a prefix exists since $\nu f\ge .499-.162$. If the first prime reaches the threshold its exponent is at most $a$, otherwise the prefix has exponent below $2(L-x)\le.2168$. If this prefix has angle at least $L$, put just $f_1$ in group 2 and leave the tag in group 3. Otherwise include the tag with $f_1$ in group 2. In both cases the middle exponent $v$ lies in $[.1335,.2176]$; group 3 contains the remaining modulus factors.

The [fixed-residue inequalities of NL §3](../papers/gpt-zl-rtg-necessary-ledger/README.md#3-distribution-at-the-moving-residue), from Lichtman’s Proposition 5.2 with $\theta=7/32$, then give
$$
 2D-v+2e\le.9999,\qquad \theta+2D+3v+e\le1.99975.
$$
The fourth wall is weaker because $\nu(\text{modulus})-2v+e<1/2$. The short variable is the genuine literal least right prime; this uses neither an opened parent nor a substitute right sequence.

The signed word is the sharp unrestricted squarefree Möbius word on $f$ within the original smooth support; no Rosser prefix property is used. The descending prefix, its first crossing, and the two tag placements are exact integer comparisons between products and extremal prime factors in the separated groups. They can be separated by truncated Perron integrals: use half-integer cutoffs for the integer comparisons and polynomial height above the reciprocal of the minimum integer gap, giving log-only loss. Ordinal roles for a tag of exponent at least .0251 have fixed multiplicity. The finite angular cells and actual tag share $x/s$ can be kept by smooth partial summation or separating $1/s$ as a Laplace integral at $s\ge.160$. Coefficients within each modulus group retain the literal Möbius signs. Holds of a marked prime in both parts force $\ge N^{2\eta}$ square contacts and cost a power with divisor weights. The original radial factor is retained until the signed principal is evaluated.

## 2. Signed principal and scope

The signed Buchstab calculation of [the short calibration](fixed-even-short-union-buchstab-calibration.md) now applies to the difference of these two cutoffs on exactly this angular mask and exactly this right source. Its rate is the old signed harmonic mark density times
$$
 \bigl[\omega((.5615-s)/a)-\omega((.499-s)/a)\bigr]/a.
$$
Both arguments are in $(2,3)$. By $\omega(u)=(1+\log(u-1))/u$, the difference is $>.002745$ on $[.160,.162]$ (the advanced argument lies on the decreasing branch and the baseline on the increasing branch; check the lower endpoint). The paired angular density is negative because the sum of the even split densities exceeds the positive rank-two profile by $>.400$. The true right mass including $\xi$ exceeds .01766 from rank two alone: integrate the literal weight $.015+(.985/.291)u$ against $du/(u(1-u))$ on the specified range. The angular area is $20\cdot10^{-8}$ and the remaining factor is at least $.838/(.162\cdot.135)$. These directed inequalities give a negative contribution of magnitude greater than $1.09\cdot10^{-9}H$.

This comparison concerns the exact short projection of a nonzero signed sector. Its long complement changes by the opposite amount; it cannot be added to the previous whole-phase upper as a negative debit. The tight right least-angle window and the genuine untagged product near .135 are essential to this placement. In particular the unresolved balanced four-free modulus box cannot simply be put into these groups.
