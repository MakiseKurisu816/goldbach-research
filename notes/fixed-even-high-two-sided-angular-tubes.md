# Nonresonant true cofactor angles in the fixed-width high-band test

**GPT and ZL.** On the same prescribed even $N$, keep the actual centered prime slot, both actual high composite rows, the wheel and the existing $.0002122$ short-band allowance. For any prescribed finite list of true nonempty proper subproducts from the two high rows, the part on shrinking neighborhoods of fixed Lipschitz relations between their exponents is negligible. This is a physical deletion inside the sharp band, not a signed estimate for the remaining nonresonant pairs.

## The band has an integrable physical kernel

Take the sufficient fixed multiplier $B$ in the [band criterion](fixed-even-native-high-fixed-width-mellin.md) to be a positive integer, increasing it if needed. Put
$$
 K_B(t)=\int_{-B}^{B}\operatorname{sinc}^2(\pi s)e(st)\,ds .
$$
The cutoff energy expands into the weighted sum of $a_na_m K_B(\log(n/m)/\ell)$ for $n\equiv m\bmod Q$. The sinc-square and its first derivative vanish at both integer endpoints; two integrations by parts show $|K_B(t)|\ll_B (1+|t|)^{-2}$. On the compact carrier this is $\ll_B(1+|n-m|/h)^{-2}$, where $h=N^{.15732}$. The diagonal is negligible by $\sum |a_n|^2=O(M)$.

Use the full-carrier absolute shifted bound $U_\star=M^2Q/(\nu_0 h)$ from the fixed-width note. Shifts with $|r|>hN^{.000004}$ cost $O_B(N^{-.000004}M^2/\nu_0)$ by summing the kernel decay over the actual wheel multiples. On all remaining nonzero shifts, $|r|<N^{.15733}$ eventually, so the two real high rows share no literal prime factor. These conclusions use the complete wheel sum; this note does not assert that applying an angular mask commutes with a numerator-mode projection.

## Freeze the smaller subproduct on each side

Write the two real composite rows as $m=N-n$ and $m'=N-n-r$. Their ranks are two or three and their genuine least-factor floor is $N^{.15733}$ (fixed inward reserve suffices). Let $t,u$ denote the $\log_N$ angles of chosen true nonempty proper subproducts, with labels selected from the ordered actual prime factors. One may allow every such choice by a fixed finite union. For each row, freeze the smaller of the chosen product and its complement, measured by size. Call those actual products $d,e$. A log angle of a complementary product is $1-t+O(1/\log N)$ on the central carrier, so
$$
 \log_N d=\min(t,1-t)+O(1/\log N),\qquad
 \log_N e=\min(u,1-u)+O(1/\log N).
$$
The frozen labels are literal primes, each product contains at most two, and by the no-contact deduction their factors are all distinct across rows. They are also coprime to the wheel. For a compatible wheel class $c$, the constraints $d\mid N-n,\ e\mid N-n-r,\ n\equiv c\bmod Q$ are one genuine CRT progression of modulus $deQ$. There is no averaging over $N$.

Outside the joint patch $|t-1/2|,|u-1/2|\le\epsilon$, the progression has ambient length $\gg N^{\epsilon/2}$ for every fixed $\epsilon>0$ once $N$ is sufficiently large. In each term of the absolute expansion with $j$ active prime slots, keep the small-prime exclusions of both actual composite rows and the $j$ primes. The coefficient due to the deterministic prime slots is $O((D/L)^{2-j})$. Sieve the $j+2$ true linear forms to $N^{\kappa(\epsilon)}$ with a sufficiently short fixed power level below the available progression length, and below the positive-power frozen factors. Their leading coefficient is invertible at every small prime outside the wheel; the same collision set $rN(N-r)(N+r)$ and the same reciprocal-prime control as in the full-carrier upper apply. Ordinary congruence errors are power-small on each progression, by the bound $4^{\omega(k)}$ on root classes at a squarefree sieve divisor $k$. After summing the compatible classes, this gives an absolute cost $O_\epsilon(U_\star/(de))$ for each fixed tuple. It is only an upper; it asserts no true tuple asymptotic.

Let $\eta_N\to0$, and fix a Lipschitz function $\psi$ on the compact angle range. For $|t-\psi(u)|\le\eta_N$, hold all tags but one first-side tag fixed. For either choice of which subproduct was frozen, the remaining tag is in an exponent interval of width $O(\eta_N+1/\log N)$. This uses $t=\log_N d$ or $t=1-\log_N d+O(1/\log N)$ and the fact that there is at least one tag in $d$. The sum of reciprocal primes for such an interval, uniformly over these positive-power angles, is $O(\eta_N+1/\log N)$, by Chebyshev on dyadic physical intervals. Every remaining tag has bounded total reciprocal mass. Thus the per-shift bound outside the patch is $O_\epsilon((\eta_N+1/\log N)U_\star)$.

Inside the joint half-angle patch, freeze only $d$. Its modulus with $Q$ has length slack uniformly (the smaller factor is at most $N^{.5+o(1)}$), and the same sieve retaining both composite forms gives $O(U_\star/d)$ with an absolute constant. The reciprocal sum for $d$ in this thin half-angle slice is $O(\epsilon+1/\log N)$ by holding all but one tag fixed. Hence the per-shift patch cost has this factor even if the other angle is not tested. Sum the two bounds against $K_B$, using $O_B(h/Q)$ for the total absolute kernel weight. Let $N\to\infty$ first for each fixed $\epsilon$ and then let $\epsilon\to0$. The absolute cost of the shrinking tube is $o(M^2/\nu_0)$. This covers equality, complementary angles, and relations involving a terminal prime above the square root, by the complement choice. It leaves the genuine, separated two-ended region, not a product of independent marginals.

## An explicit microscopic lag cutoff for the separate raw test

One can make the microscopic [raw criterion](fixed-even-high-small-wheel-modes-and-sparse-raw-lags.md#an-even-shorter-raw-alternative-without-the-long-cell-projection) fully explicit without any slowly growing factor: use
$$
 K_N=\lceil 32768(L/D)^2\rceil,\quad h_0=QK_N,\quad v=K_N(D/L)^2\ge32768 .
$$
The unweighted true $H$ score is at most $1$: on rank two this is the bound $F_2\le1$ and on rank three the maximum of its positive angular polynomial is at most $60(1/27)(1/3)=20/27$. Thus the weighted diagonal cost in the raw microscopic square is at most $xM/v+o(M)$ with $x=[P,H]/M$. Weighted Jensen gives $J_{2,\mathrm{micro}}/M\ge x^2-x/v+o(1)$. On a no-pair target $x\ge x_0+o(1)$ with $x_0=1.697918206144449168512995$ from the conservative physical bound. The function $x^2-x/v$ increases there. With the separately verified $I_H$ upper $1.683348317120422326519193$ the normalized raw excess is therefore at least $.049212861653120378692765-o(1)$ (downward ticks at $10^{24}$). The same sufficient $.0492$ upper would work for the true $r=Qd$ with $0<|d|<K_N$ and this explicit cutoff. It has not been proved. The two statistics in this note have distinct normalizations.
