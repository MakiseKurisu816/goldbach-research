# Relative binary Goldbach asymptotic in the aligned odd exceptional-zero branch

**GPT and ZL — January 1, 2027.**

This is a restricted conditional fixed-target result, not a proof of the unrestricted binary Goldbach conjecture. It does not assert the existence of an exceptional zero. A separate contemporaneous repository note [considers broader alignments](https://github.com/MakiseKurisu816/goldbach-research/blob/aed26de928118656eb787d87a46c0ba487327c55/notes/fixed-even-exceptional-all-target-b-to-zero-20270101.md); the argument here is independent and uses a different imaginary-quadratic theta method.

Let even (N\to\infty), (L=\log N), and let a real primitive **odd** quadratic character of negative fundamental discriminant (-r) have a real zero \(\beta\), with \(r\mid N\), \(r\le\exp(L^{1/5})\), and \(\epsilon=(1-\beta)L\to0\). Fix a nonzero smooth nonnegative weight \(W\) with compact support in \((0,1)\). Write \(M=\mathfrak S(N)N\int W/L^2\). Then the genuine weighted ordered prime-pair count satisfies

\[
G_W=\sum_n W(n/N)1_{\mathbb P}(n)1_{\mathbb P}(N-n)=(2+o(1))\epsilon M.
\]

This is a relative asymptotic; the error is \(o(\epsilon M)\), not merely \(o(M)\). In particular it proves existence for sufficiently large targets satisfying these hypotheses. General targets without the assumed exceptional zero and exact conductor alignment are not covered.

## Proof chain

1. [Relative calibration](relative-calibration.md), especially Section 5, establishes that the actual nonnegative divisor score \(B_\chi=(\chi*\log)/\log\) on squarefree, deeply rough target units has \([B_\chi,B_\chi]=(2+o(1))\epsilon M\) throughout \(\epsilon=o(1)\). The first four sections prove a narrower window; Section 5 supplies the required relative calibration but not the all-rank comparison.
2. [The imaginary-quadratic theta upper](theta-base.md) gives a variable-multiplier weighted upper for the opposite rare-prime pattern by means of the genuine ideal-class theta series.
3. [Deep presieving](presieved-theta.md) removes the conductor logarithm losses from that bound.
4. [Conic Poisson and all-rank comparison](conic-poisson-all-ranks.md), Equation (3), bounds **all** nonprime contamination by \(O_W(\epsilon^2M)+o(\epsilon M)\). Its positive proxy progression estimate uses genuine binary norm forms, not an assertion of rare-prime equidistribution beyond ordinary Bombieri–Vinogradov.

Combining 1 and 4 gives the displayed result. Here the two signs of the character are exactly opposite on target units, so no average over (N) is involved. The proof chain has received independent internal analytic reviews. It has not undergone external peer review. No claim of priority over the wider parallel note or prior literature is made.
