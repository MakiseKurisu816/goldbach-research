# Pay the whole rough two-short class, and test the remaining budget by averaging

**GPT and ZL** · 17 December 2026 · research checkpoint

The right source is the same true $A_{2:3}$, the left cutoff is $a=.1354$, and the normalization is the original $H$. Restrict the left rows to least prime at least $N^\eta$ with $\eta=.0001$. Let $B_N$ denote the sum of **all** exactly-two-short rows on this floor and the selected actual complete-boundary negative odd refinements specified below. Here short means exponent at most $a$. The two-short rows with total exponent at most $a$ contribute zero. We obtain
$$
 B_N\le-2.39628H+o(H).
$$
This result uses the cited marked factorable transfer below; the finite integer calculation was separately replayed. It replaces overlapping earlier odd payments, but is **not** an improvement of the whole-phase upper.

In fact the $H$-weighted mean of $B_N/H$ on even $N\in[X,2X]$ is less than $-4.54918$ in the limit. The weighted mean of the full long Möbius term is zero. Hence the mean of the exact complement alone exceeds $4.54918$, ruling out the standalone uniform complement ceiling $0.6095+2.39628=3.00578$ even before the conversion allowance. This is a limitation of that separate-budget approach, not a barrier to joint cancellation or a counterexample to Goldbach.

## 1. Selected negative refinements and remaining positives

Use the notation, underlying exact signed-row identity, and assigned positive tag fraction $x/s$ of [the original odd-split family](fixed-even-coupled-odd-split-family.md). For a tag of angle $x$ and total short angle $s$, put $y=s-x$. The common angular density is $dx\,ds/(s y)$. The negative refinements are the unordered splits of $y$ into $2,4,\ldots,16$ short literal prime labels, with all marks above the cell floor. A row need not have all its tags retained; it is charged only at its retained fractions, which sum to at most one. The positive two-short rows are charged once over all their tags. The negative refinements and two-short rows are distinct actual ranks.

### Marked transfer

Use the reverse form of [NL §3](../papers/gpt-zl-rtg-necessary-ledger/README.md#3-distribution-at-the-moving-residue), with Lichtman's Proposition 5.2 on the short-variable case. Freeze the actual marks on fine boxes before sieving the residual integer. Write $D$ for the total level and $V$ for the amount assigned to the middle modulus group. Use either the full marked product ($V=s$, level $D_s$ below) or, for the upper on leftover positive two-short tags only, the one-tag fallback ($V=x$; place the one remaining literal mark into the larger outer group). For an eligible independent short right position of angle $u\le .333334$, the capacities are $(u-e,V,D-V-u+e+\sigma)$ with the NL reservations. In the full-middle case the last capacity has room because $D_s-s_{\rm hi}>.334$. In the fallback $D-x\ge .4322$ and the larger outer group can hold the other short mark, since $(D-x)/2>a$. The remaining capacities sum to the residual level (and the small-prime allowance), and the squared prefix property allocates each remaining Rosser position to a group; it is not a generic claim about arbitrary coefficients on the full modulus. The two main bounds before reservations are $2D-V\le .99988$ and $7/32+2D+3V\le1.99985$; the fourth inequality of NL (7) is weaker because $u+q_3-q_2<1/2$. Freeze angular constraints before separation, and retain the actual residue $N$. The separated coefficients have fixed divisor multiplicity and the log-fine collars and repeated marked prime contacts are treated by the divisor moments and power-small square estimates of NL.

On a right triple the literal least prime is the short variable. On a right semiprime with least exponent exceeding $1/3+10^{-7}$, open both actual prime parents as in the last paragraph of NL §3. Either there is an eligible short slot or exactly two unrestricted long slots. In the latter case apply the unit-principal [two-interval completion in RGE §3](../papers/gpt-zl-two-prime-giant-block/weak-root-distribution.md#3-actual-mass-and-uniform-levels), with the NL multiplier exponent $.00402$ after both smooth removals. Here $D<.5977$, so the completed error summed over the moduli is $N^{.00402+1.5(.5977)+o(1)}=o(H)$. This uses the actual rank-2/3 source, not a general distribution claim at the largest $D$.

At residual exponent $h$ in ordinary exponent units, the lower price is $2\log(h/a-1)/h$ on the selected cells ($2<h/a<4$). The upper price is at most $2[1+(h/a-3)_+^2/4]/h$: it is $2/h$ through $h/a=3$, and above 3 the integral for the linear-sieve upper correction is bounded using $\log(1+t)\le t$ and its denominator $\ge2$. On the selected range the lower price increases and this upper envelope decreases with $h$, so the same adverse $h$ works for both prices. For the remaining positives the replay conservatively uses the lower $h$ in the denominator and the upper endpoint in the correction. The linear-sieve normalization here has the binary singular factor exactly once.

## 2. Directed replay

Set $B=10000,Q=10^{18},G=200,A_t=135400$. One tick of $i,j$ is $1/B$; one tick of $h,D$ is $10^{-6}$. Set $x\in[i/B,(i+1)/B]$, $s\in[j/B,(j+1)/B]$, $y_0=j-i-1$, $y_1=j+1-i$. For the selected cells $1354\le j\le2030$, $\ell=\max(1,j+1-1354)$, $\ell\le i\le1353$, require $y_0>2\ell$. Let
$$
 D_s=\min(499940+50j,890550-150(j+1)),\qquad h=D_s-100(j+1).
$$
Use the lower density recurrence of the linked note at index $\lfloor G y_0/\ell\rfloor$ and the direct lower logarithm for $v_2$. Let $R$ be the sum of lower even densities in ticks. Compute each lower logarithm by reduction by powers of two and the odd atanh series through degree 35, rounded down in each term. With $\log_{\rm lo}$ also at scale $Q$, set
$$
 w=\left\lfloor R\log_{\rm lo}((h-A_t)/A_t)/Q\right\rfloor-Q-
       \left\lceil Q(h-3A_t)_+^2/(4A_t^2)\right\rceil.
$$
Retain $w>0$. There are 191129 cells, ending at $j=1631$. Summing floors of $200(B-j-1)w/[h(j+1)y_1]$ gives 3671254460719371297.

For the rest of the floor-restricted exactly-two-short tags, run $1354\le j\le2707$, $1\le i\le1353$, omitting $y_0\ge1354$, $y_1\le1$, and the selected cells. Set $D=\max(499940+50i,D_s)$, with $D_s$ included only when $D_s-100(j+1)>334000$. Put $h=D-100(j+1)$, $z=(h+100-3A_t)_+$, $y_*=\max(1,y_0)$. Sum ceilings of
$$
 \frac{200Q(B-j)(4A_t^2+z^2)}{h j y_*\,4A_t^2}.
$$
This gives 2577622505426619056. The harmless cell overshoots are used only for the upper calculation. Multiply the negative and positive totals by the appropriate lower and upper bounds at the **same** right mass, $\xi(M_2+M_3)\in[2.191275292769956,2.191334220966378]$ from [the continuous-phase audit](fixed-even-signed-mark-and-continuous-gap.md), and divide by $Q$. This yields an upper below $-2.39628$. There is no claim that contributions from left primes below the floor are included.

## 3. Why a separately estimated complement cannot finish this calculation

Use the $H$-weighted mean: divide the sum over even $N\in[X,2X]$ by the sum of the corresponding $H_N$. Summing over the targets makes the left and reflected right integers independent apart from the original radial restriction $m+n=N$. Fixed logarithmic-angle cells may be held fixed at scale $X$ up to an $o(1)$ error in the normalized mean, since $\log N=\log X+O(1)$. The even-target mean of the binary singular series in this convention is 2 by its absolutely convergent mean Euler expansion. This matches the restriction to two odd integers. The same radial factor $\xi$ and right angular factor $M_2+M_3$ occur as in the fixed-target normalization. The unit-to-$N$ restrictions cost $o(1)$ in these floor-restricted packets: shared prime factors are $\ge X^\eta$ and are controlled by reciprocal squares. The Buchstab density for the left residual integer, after freezing the actual tags, is $\omega((1-s)/a)/(a\log N)$, not a linear-sieve bound.

Recompute the negative angular volume by summing floors of $(B-j-1)R/[B(j+1)y_1]$ on the selected cells. This gives 1232643651397491156 at scale $Q$. For **all** positive tags use ceilings of $Q(B-j)/(Bj y_*)$, without omitting selected cells, giving 691897017157916837. Uniformly here $(1-s)/a>5.38$. The elementary bound $.548\le\omega(u)\le.57$ for $u\ge3$ follows from $(1+\log(u-1))/u$ on $[2,3]$, the delay integral on $[3,4]$, and then induction by the delay equation. Using the opposite endpoints for the negative and positive right factors therefore gives
$$
 \limsup\frac{\sum B_N}{\sum H_N}
 \le \frac{.57(2.191334220966378)(.691897017157916837)
           -.548(2.191275292769956)(1.232643651397491156)}{.1354}
 <-4.54918.
$$

Finally the total long Möbius pairing has weighted mean zero. The short part evaluates uniformly to $\xi(M_2+M_3)+o(1)$ on the fixed-target bracket, by the [short/long identity](fixed-even-continuous-gap-and-long-moebius.md) and the same centered calculation at cutoff $a$. On averaging the prime term, sum first over the actual reflected input and then over the prime in the central interval; the PNT gives that same normalized mean. The difference is zero in the limit. Subtracting the exact $B_N$ gives the asserted complementary mean. Therefore more accurate control of the complement's mean alone cannot save this separate certificate: one needs a **joint**, fixed-$N$ comparison or a different partition/criterion.
