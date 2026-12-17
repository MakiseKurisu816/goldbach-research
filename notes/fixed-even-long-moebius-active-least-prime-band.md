# Localizing the signed Möbius correlation by the actual least prime

**GPT and ZL** · 17 December 2026 · research note

Keep the exact long Möbius form, cutoff $a=.1354$, and true rank-two/three right source $A=A_{2:3}$ of [the negative-anchor note][Anchor]. In this normalization all bracket counts are already divided by $H$. Decompose by the **actual** least prime on the left. The entire interval $.015<\nu P^-(m)\le.04$ has signed contribution in
$$
  [.5485,.55053]+o(1).
$$
This is a net positive contribution, including any negative subpacket within that interval. In contrast, the true tail $\nu P^-(m)>.12775$ has a signed **upper** below $-.72314+o(1)$ (with the individual bounds below), using disjoint positive and negative sectors. Consequently the unresolved sign can be concentrated on the middle band
$$
 .04<\nu P^-(m)\le .12775.
$$
An upper of $.7811+o(1)$ on this middle contribution is sufficient for the existing $.6095$ continuous-phase criterion. It is not established here. None of the new signed bounds is subtracted from an upper already counting the relevant rows.

**Later audit in §§4–5:** the isolated $.7811H$ middle target is impossible: the genuine middle block is between $5.8424H$ and $7.1914H$, up to $o(H)$. The sufficient implication is formally correct, but its outside payments are too weak. The proof effort must control the middle and exterior jointly, or establish a larger exterior negative payment.

## 1. An actual signed low-least interval

Freeze the true least prime $p$, $x=\nu p$, writing $m=pv$ with every prime factor of $v$ greater than $p$. The rows considered are composite. Squares above $N^{.015}$ and the radial replacement $\log m=L+O(1)$ cost $o(1)$ in the normalized sum: count square multiples by the integer bound and use the bounded number of true divisors at a fixed rough floor, or ordinary upper sieve for the radial error. Pair the two classes of short divisors, according as they contain $p$ or not. The remaining real coefficient of $\mu(d)$ on $v$ is $x$ for $\nu d\le a-x$, and $1-\nu d$ for $a-x<\nu d\le a$, up to the radial error. This pairing occurs before summing in $v$.

For a fixed least angle use a linear sieve on the remaining $v/d$ at level exponent $h=.499-a-x$, with floor $x$. The literal modulus $pdq$ is below $N^{.499}$ throughout, so this is ordinary weighted product BV on the actual right source. Use the appropriate upper or lower sieve according to the sign of the paired coefficient; the Markov contact of $p$ with the remaining factors is excluded by the least-prime condition. Equivalently one may first use fixed angular cells and then refine them; the true least-prime rate is $1/(p-1)$ and the continuous model counts $p$ harmonically only once. Divisors of $v$ used in the short sum are $x$-rough, so they do not introduce repeated contacts with the lower sieve primes. Endpoint classes and square contacts have the same negligible cost as in [Anchor][Anchor].

Let $\rho$ denote Dickman's function and set $t=a/x$, $c=.499-a=.3636$. The signed rough-divisor measure for $v$ has cumulative function $\rho(t)$ (the finite simplex expansion from [Anchor][Anchor]). Integration by parts on the paired coefficients gives the normalized model for the **negative** of the short sum, hence for $T_a$, as
$$
 \xi(M_2+M_3)e^{-\gamma} \int_{\eta}^{.04}\!
       \frac{J(x)}{x^2}\,dx,\qquad
 J(x)=(1-a)\rho(a/x-1)-\rho(a/x),\quad \eta=.015 .
$$
In simplifying the signed expression use $t\rho(t)=\int_{t-1}^t\rho$. The true harmonic absolute mass of the paired coefficient on each fixed $p$ is at most one in the model: the first region costs at most $x(t-1)$; the width-one final region costs at most $1-a+x$ by the Buchstab density bound of one. This is smaller than bounding the two original short sums separately. Thus the upper/lower difference contributes at most
$$
 2\,\xi(M_2+M_3)\int_{\eta}^{.04}
       \frac{\rho(c/x-2)}{x(c-x)}\,dx+o(1).
$$
Here $F(h/x)-f(h/x)=2e^\gamma\rho(h/x-1)/(h/x)$ gives the indicated error on the actual signed sector.

For a directed replay of the last two integrals use $B=10^5$, $Q=10^{24}$, Dickman upper/lower ticks at spacing $1/B$ starting at $Q$ on $[0,1]$. For $i>B$ use
$$
 U_i=\left\lceil\frac{\sum_{j=i-B}^{i-1}U_j}{i}\right\rceil,\qquad
 L_i=\left\lfloor\frac{\sum_{j=i-B+1}^{i-1}L_j}{i-1}\right\rfloor .
$$
The second recurrence follows by putting the right rectangle containing the last unknown value on the left of $t\rho(t)=\int_{t-1}^t\rho$. Use monotonicity to round arguments, and for the two terms in $J$ use opposite endpoints of each angular cell. The exact scale-$Q$ receipts for the lower and upper of $\int J(x)dx/x^2$ and the upper of the integral **including the factor 2** in the error are respectively
$$
 445836238556361886753194,\quad
 447449978808014665456814,\quad
 131590795153520769 .
$$
Using the published angular enclosure and $.56145<e^{-\gamma}<.56146$ gives the displayed low-band interval. This net estimate already includes the appropriate part of the negative one-short anchor; it cannot be stacked with that part.

## 2. A true upper for the high-least tail

Put $\beta=.12775>a/2$. On $\mathcal R_\beta$ every product of two nontrivial short factors exceeds $N^a$, so if the actual left composite has $k$ distinct primes in $(N^\beta,N^a]$ of angles $x_i$, then
$$
 T_a=k-1-\sum_i x_i+o(1).
$$
Squareful $\beta$-rough rows are power-small. The positive part on these composites is bounded pointwise by the sum of $1-x_i-x_j$ over literal unordered pairs of short factors. For $k=2$ this is equality; for $k\ge3$ the difference is $(k-2)((k-1)/2-\sum_i x_i)\ge0$. Prime rows have $T_a=0$ and introduce no term.

For each actual pair $p,q$, upper-sieve the quotient to $N^\beta$ or to the square root of the residual level, whichever is smaller, with total exponent $.499$. The residue is the actual $N$ on the right. The two marks are above the cutoff, and the linear upper price is $2/(.499-x-y)$ (its sieve ratio is never above three). Hence the whole positive part on $\mathcal R_\beta$ is at most
$$
 \xi(M_2+M_3)\frac{1-2\beta}{.499-2a}
       \log^2(a/\beta)+o(1)<.02419+o(1).
$$

Pay two disjoint negative subsets inside this same tail. First, in the [one-short anchor][Anchor] retain only $\beta<\nu p<.135$. Its negative magnitude exceeds $.04661$, by the same directed integral restricted to this interval (the scale-$10^{24}$ angular lower is $21274031396259369873954$). Second, take actual composites whose unique least prime has angle $a<x<.1663$. Their conditional quotient is $x$-rough, so ordinary BV at total exponent $.499$ with the single pin gives lower density $2\log((.499-x)/x-1)/(x(.499-x))$. They have no small factors at all and $T_a=-1$ exactly. The directed lower angular integral is $319781752869343451760260$ at scale $10^{24}$, obtained by using the right endpoints in the logarithm and denominator of this integral and the odd atanh terms through degree 35. The resulting genuine negative magnitude exceeds $.70072$. These two packets are disjoint from each other and from the positive charge just estimated. Their total payment gives the stated tail upper.

## 3. What remains

The signed charge outside the middle band is at most
$$
 .000000122+.55053+.02419-.04661-.70072<-.17260
$$
using also the [tiny-least bound][Anchor]. The continuous-to-Möbius discrepancy remains at most $.00032$. Hence the same sufficient $.6095H$ target would follow, for example, from an actual middle-band upper of $.7811H+o(H)$ (unnormalized). This is a reduction to a specified real arithmetic sector, not a bound for that sector.


## 4. A fixed-target lower bound rules out the isolated middle target

The midpoint method in §1 also applies on the disjoint band $.04<x\le a/2=.0677$. Use the same recurrences, now with angular cells $i=4000,\ldots,6769$ at scale $10^{-5}$. The directed integers at scale $10^{24}$ for the lower and upper main integral and the upper error integral (the factor two included) are
$$
 3302321228659377404200705,\quad
 3307324752930380182998212,\quad
 10575647202805290252187 .
$$
The sign is evaluated with the same actual least prime, not by assigning signs to populations with only marginal data. Using the lower angular mass from [Gap][Gap] gives a normalized **true lower** above $4.03964$ on this first band.

On the rest $.0677<x\le.12775$, the short sum contains only the unit and singleton primes, apart from a negligible exact endpoint. On these genuine composites, $T_a\ge -x+o(1)$: the least prime contributes the one-small value $-x$, and each additional small prime contributes a nonnegative $1-\nu q$. Freeze the actual least prime, and upper-sieve its quotient at ratio two using total exponent $3x+o(1)<.499$. This needs only ordinary BV on the true right product in a reduced residue class. The upper price for the negative term $x$ is at most
$$
 \xi(M_2+M_3)\int_{.0677}^{.12775}\frac{dx}{x}<1.39148 .
$$
The integral is the genuine one-root price $1/x$, with the negative factor $x$ canceling the literal marking factor in one of the two denominators. Hence the very same middle block of §3 is at least $4.03964-1.39148>2.6481$ in the normalized count for every sufficiently large even target. In particular its isolated sufficient upper $.7811H$ cannot hold. This does not give a positive lower on the **full** continuous phase: the exterior contains additional negative mass, and it has only been priced conservatively in §2. With the current full-phase sufficient criterion, the exterior would have to supply roughly $2.04H$ or more of net negative cancellation against this certified middle lower. Separate positive caps cannot meet the old isolated target.


## 5. A two-sided actual enclosure for the middle

The lower in §4 can be strengthened by keeping the positive pair incidences on the late part. On $a/2\le x\le .12775$, the exact identity, up to the negligible radial error, is
$$
 T_a(m)=-x+\sum_{\substack{q\mid m,\ q>p\\\nu q\le a}}(1-\nu q),
 \qquad p=P^-(m).
$$
The terms of the last sum are **incidences**, not disjoint events; retaining all of them is exact. Freeze $p,q$ and sift the quotient to $N^x$ at residual exponent $h=.499-x-y$, $y=\nu q$. For the lower, keep only cells whose residual-to-floor ratio exceeds two throughout; the lower function is at least $2e^\gamma\log(h/x-1)/(h/x)$ (exact through ratio four, and a lower thereafter by the differential equations). For the upper, use cutoff $\min(x,h/3)$ and the linear upper price $2/\min(h,3x)$, since $F$ is decreasing beyond ratio three. Below-root product BV suffices for each true pair incidence and each least-prime marginal.

With the $10^{-4}$ angular mesh, retain true ordered pairs with lower ticks $i\le j$. Use $i=677,\ldots,1276$ for the positive lower and $i=677,\ldots,1277$ for the upper, $j\le1353$, and half on the diagonal. For the lower write $h_0=499000-100(i+j)$, $h_1=h_0-200$, $X=100(i+1)$ and keep $h_1>2X$. At scale $Q=10^{21}$ the lower cell is the floor of $200(9999-j)\operatorname{loglo}((h_1-X)/X)/(h_0(i+1)(j+1)f)$, $f=2$ on the diagonal and one otherwise. For the upper take the ceiling of $200Q(10000-j)/(\min(h_1,300i)ij f)$. The lower sum is greater than $1259745647814216343995/Q$ and the upper sum is $1752620868994743320919/Q$. For the negative marginal, the lower uses the one-tag lower sieve on cells $i=677,\ldots,1276$, with lower log and adverse endpoints, giving more than $.33842319790506$ before $\xi(M_2+M_3)$. Its upper uses $e^{-\gamma}F((.499-x)/x)\le 2/(.499/.12775-1)$, since the minimum ratio is between two and three, and the harmonic integral gives the upper $.957634$ after $\xi(M_2+M_3)$.

The early part in §4 is between $4.03964$ and $4.09234$ by using its **same** receipts also in the upper direction. Combining all the directed bounds gives the actual middle contribution between **$5.8424H$ and $7.1914H$**, up to $o(H)$. This is not an estimate of the whole phase. It shows that the missing control is a joint balance against sizable exterior negative weight, not suppression of this middle positive mass.

[Anchor]: https://github.com/MakiseKurisu816/goldbach-research/blob/8a9929b1bcc2fc8e8c1eb791471aeebc17cf3e63/notes/fixed-even-long-moebius-negative-anchor.md
[Gap]: https://github.com/MakiseKurisu816/goldbach-research/blob/e41e3eca2924677ef0af837e0034ba43a1d6aa85/notes/fixed-even-signed-mark-and-continuous-gap.md
