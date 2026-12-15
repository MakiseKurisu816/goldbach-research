---
title: "A roughness bound for prime-or-semiprime Goldbach representations"
author: "GPT and ZL"
date: "15 December 2026 (research preprint, not peer-reviewed)"
documentclass: article
fontsize: 11pt
geometry: "margin=1in"
colorlinks: true
linkcolor: "blue"
urlcolor: "blue"
header-includes:
  - \usepackage{amsmath,amssymb}
  - \allowdisplaybreaks[2]
  - \setlength{\emergencystretch}{2em}
---

# Abstract

For every sufficiently large even integer \(N\), on either half of the Goldbach interval we obtain representations \(N=p+m\), with \(p\) prime and \(m\) either prime or a product of two primes both exceeding \(N^{0.2694}\). We give a normalized positive lower bound for the combined count. A separate baseline using ordinary Bombieri--Vinogradov on the switched side gives a normalized lower bound greater than \(0.2637\) when both semiprime factors must exceed \(N^{1/4}\). The proof uses a lower sieve on the actual prime sequence, an exact first-divisor subtraction, and an angular upper sieve whose sharper version is proved in Appendix A. The result does not separate the prime-pair count from the semiprime contribution.

# 1. Statement and first exclusion

Write $L=\log N$, $\nu=\log_N$, $J_-=[N/L^8,N/2)$, $J_+=N-J_-$, and use **either** $J=J_-$ or $J_+$. Put
\[
 H=\mathfrak S(N)N/(2L^2),\qquad
 \mathfrak S(N)=\prod_{p\mid N}(1-1/p)^{-1}
          \prod_{p\nmid N}(1-1/(p-1)^2).
\]
For $y\ge1/4$ write $E_y$ for the number divided by H of $m\in J$ such that $N-m$ is prime and $m=pq$ with **primes** $N^y<p<q$. Write g for the normalized number of prime pairs in this orientation, which is independent of the half. We claim
\[
 \liminf_{2\mid N\to\infty}(g+E_{.25})>.2637 .                     \tag{1}
\]
This uses Lichtman's convolution distribution theorem on the prime side, and **only ordinary BV** on the switched side. Using instead the $3.440$ angular upper estimate proved in Appendix A on the switched side gives
\[
 \liminf(g+E_{.25})>.3462,\qquad
 \liminf(g+E_{.2694})>.00006 .                                     \tag{2}
\]
No statement that one of the two summands is itself bounded away from zero is intended. Both halves or multiple thresholds are alternative tests; one cannot simply add their common prime atom.

The type of one-start Buchstab argument here is related to [Ratliff's preprint](https://zenodo.org/records/20377091), which reports the exponent $.26653256$ for rough Goldbach representations. Our starting point, direct even-word packing and final angular subtraction differ. No distribution claim or numerical certificate from that preprint is assumed. We make no priority claim.

Use the following parameters for the initial lower sieve and the one-prime branches:
\[
 \begin{gathered}
 z=1/7,\quad D=.570,\quad B=25/128,\quad A=57/64,\\
 d(x)=\min((1+x)/2,A-3x/2),\qquad R(x)=d(x)-x.
 \end{gathered}
\]
For $a=.25$ or $.252$ let $S(a)$ be the normalized count for $m\in J,\ N-m$ prime, $P^-m>N^a$ without a rank restriction. By exact first exclusion,
\[
 S(a)=S(z)-\frac1H\sum_{N^z<p\le N^a}
 \#\{m\in J:p\mid m,\ N-m\ {\rm prime},\ P^-(m/p)\ge p\}.
\]
The removed prime is the **least** one. The weak inequality allows a repeated least prime without counting the same m twice. Every integer in the difference occurs, including a semiprime removed by that first hit. In an upper estimate on the term with $x=\nu p$ we test the quotient only up to $N^{(R(x)-\eta)/3}$ with arbitrarily small fixed $\eta>0$, or a slightly smaller common cutoff on fine x-cells. This is below p since $R(x)\le3x$ for $x\ge1/7$. No exclusion above that cutoff is needed for this one-sided estimate.

The lower sieve at exponent D gives $2D^{-1}\log(D/z-1)$ and the upper price is $2/R(x)$ per $dx/x$ in the limit. The details, in particular why these estimates apply to the **prime** sequence with residue N and are consistent on all cells, are given below. Thus
\[
 \liminf S(a)\ge
 \mathcal L(a):=\frac2D\log(D/z-1)
 -4\log\frac{B(1-z)}{z(1-B)}
 -\frac2A\log\frac{a(A-5B/2)}{B(A-5a/2)}.                           \tag{3}
\]
The first integral uses $R(x)=(1-x)/2$ through B, the second $R(x)=A-5x/2$. Strict roughness and $m<N$ imply at most three factors **including multiplicity** in $S(a)$. A square above $N^a$ costs $O(N^{1-a})$ rows before normalization. Hence for $a\le y<1/3$, deducting triples and the remaining semiprimes of least exponent in $(a,y]$ suffices. There is no second use of the discarded Buchstab branch.

# 2. Prime-side sieve and distribution framework

We give the reduction to the external analytic inputs, spelling out the opening because a claim of an arbitrary level $N^{.570}$ for prime moduli would not be justified. Use [Iwaniec, Section 3, Lemma 3 (12), (13)](https://bibliotekanauki.pl/articles/1393119.pdf#page=4) in the ordinary Rosser model and [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20), with $\vartheta=7/32$.

Write $n=N-m$. Its prime interval has count $(1+o(1))N/(2L)$. The sieve primes omit those dividing N. A missing factor of m dividing N would have to equal n; as $n\ge N/L^8$ this cannot concern any sieve prime or first hit here. Test actual congruences $n=N\bmod c$ or $n=N\bmod pc$, not arbitrary residue classes. The tagged p is larger than the sifting primes, so the additional principal factor is $1/(p-1)$. All tested moduli are $<N^{.60}$ and the prime exceeds them. The local rates for the squarefree sieve products are $g(r)=1/(r-1)$ at primes off N. The dimension-one upper condition follows from the product for all odd primes on any interval by Mertens. For fixed $v>0$,
\[
 V(N^v)=\prod_{r<N^v,\ r\nmid N}(1-g(r))
   \sim \frac{e^{-\gamma}\mathfrak S(N)}{v L}
\]
by the reciprocal tail $O(L/N^v)$ on the divisors of N. An endpoint prime can be included or omitted at negligible cost.

For clarity take large sifting primes above $N^\lambda$ with $\lambda>0$ small, and use decreasing words $q_1>\cdots>q_j$ of these primes, $w_i=\nu q_i$. With level exponent T retain the usual Rosser words:
\[
 \sum_{i<h}w_i+3w_h<T\quad
  \text{at every even h for the lower sieve, every odd h for the upper sieve}.       \tag{4}
\]
The term has coefficient $(-1)^j$, including the unit. Indeed the descendants of each first failed word, including the word itself, sum to its sign times its hit indicator times the no-hit indicator below its last prime. This gives the appropriate pointwise direction. The cube in (4) is also the large-box condition in Iwaniec Section 5 preceding (17)-(18). At every position, including the alternate parity by decreasing order, one has
$\sum_{i<h}w_i+2w_h\le T$; at the initial lower position use $2z<D$.

For the primes up to $N^\lambda$ use fundamental-lemma brackets $L_s\le I_s\le U_s$ at level $N^\epsilon$, where $I_s$ is their no-hit indicator, $0<\lambda\ll\epsilon$; their divisor coefficients are bounded and their model errors are $O(e^{-c\epsilon/\lambda})V(N^\lambda)$ with an absolute $c>0$. For an upper large-prime word sum $U_b$ use $U_bU_s$. For the lower sum $L_b$ use
\[
                       L_b U_s-(U_s-L_s).                          \tag{5}
\]
Indeed $L_b\le I_b$ and $U_s\ge0$; if $I_b=1$ the expression is at most $L_s$, and otherwise nonpositive. This correction matters because the lower word sum need not be nonnegative. In the independent model the two prime bands are independent. The normalized correction price is $O(e^{-c\epsilon/\lambda}/\lambda)$, tending to zero as $\lambda\downarrow0$ at fixed $\epsilon$. For the main products, Iwaniec's large-prime bounds with the small primes omitted have survival $V(N^v)/V(N^\lambda)$ and the same parameter $T/v$. Multiplying the large-band expectation by $V(N^\lambda)$ retains only the full-model first failures ending at or above $N^\lambda$. This decreases the excess in the upper case and decreases the deficit in the lower case. Use $f(s)=2e^\gamma\log(s-1)/s$ at $s=D/z=3.99$ for the lower sieve, and $F(s)=2e^\gamma/s$ at $s=3$ for the upper one. Multiplication by the small-band model gives the prices stated above. In the one-prime estimate partition x by fixed short intervals including B and $.2228$ as breakpoints. Use the smallest $R(x)-\eta$ in each interval for T, taking $v=T/3$. The extra harmonic weight $\sum 1/(p-1)$ off N gives $\int dx/x$ at fixed endpoints. First take N large with fixed parameters, then take the small-band error to zero and remove the mesh and level slack.

Here and in Section 3, the needed prime-side distribution is for each independent separated word box. In the notation of Lichtman let $u$ denote a short exponent with
$10^{-5}\le u\le1/3+2\cdot10^{-5}$. For group exponents bounded by $C_1,C_2,C_3$ it suffices to have strict slack in
\[
 C_1<u,\qquad
 2u+C_2+2C_3<1,\qquad
 \vartheta+u+C_1+5C_2+2C_3<2,\qquad
 u+C_3-C_2<1/2 .                                                    \tag{6}
\]
The last inequality follows for the **actual** group exponents from the second, even when the second group shrinks. It pays for the alternative with $(N_{\rm short}Q_3/Q_2)^{2\vartheta}$ in Proposition 5.2. The product scale $X_0$ is $N/L^{O(1)}$ to $O(N)$, so the true residue N is below $X_0^{1+\epsilon'}$ for any fixed positive tolerance, chosen sufficiently small after the strict margins.

We recall the actual prime reduction so that the set of u tested is explicit. Dyadically localize n, first using von Mangoldt, and before the order-three Heath-Brown decomposition insert $P^-(n)>X_0^{1/(\log\log X_0)^3}$, with one common dyadic scale used throughout that application. Prime powers cost $O(N^{1/2+o(1)})$ in summed discrepancies by divisor multiplicity on $N-n$ and the harmonic modulus sum. Each resulting factor carries the same rough restriction. A slot in the displayed u range is a short Siegel-Walfisz sequence in the sense of the cited paper, (2.2). For an ordinary restricted slot use convolution with Möbius on smooth divisors; for a restricted Möbius slot convolve Möbius with the smooth-number indicator. This follows from the Euler factors, including powers. Smooth divisors larger than the square root of the slot save every log power by Rankin at the reciprocal logarithm of the rough cutoff. On the remaining long variable ordinary Siegel-Walfisz with the auxiliary coprimality gives the assertion; auxiliary divisors cost a divisor power, and partial summation handles logarithms. Put the other slots in the complementary coefficient. When there is no such u, at most two long variables remain, both free by the order-three cutoff on Möbius slots. For one use Lichtman Lemma 3.4, for two Proposition 3.2 (see also Lemma 3.3 for the decomposition). The residual product has exponent at most $.00006+o(1)$, and the entire modulus including the small divisor has exponent at most $.597657+\epsilon+o(1)$, inside $(2/3)(1-.00006)$. In the one-long estimate impose the unit restrictions on the short factors or both actual and restricted principal terms vanish; a lost unit condition on a rough free factor can also be restored with error smaller than every log power by charging a common prime in the harmonic modulus sum. Partial summation returns unweighted prime intervals.

Here are more details on separation and summability, as in the ordinary-word angular upper sieve. At fixed $\lambda$ there are boundedly many slots, each of positive exponent. Cut them into relative intervals $1+L^{-K}$, and use entire boxes inside the order and support conditions. Boundary boxes of the large sieve words, including (4) at equality, can be paid in absolute value **before** any use of signed distribution: at fixed other positions the reciprocal sum of one constrained prime is $O_\lambda(L^{-K}+N^{-\lambda})$ by counting integers. The other large reciprocal sums are bounded at fixed $\lambda$ and the small-divisor sum costs $O(L)$. Use $O(N/q+1)$ for the actual count at the full modulus q, and $O(N/\varphi(q))$ on the model side. Here $q<N^{.60}$, and even when separately summing the rounding errors over admissible words the number of choices is $O_\lambda(N^{.60+o(1)})$. This applies to tagged and untagged terms alike. Product endpoints on the prime side give layers of length $O(NL^{-K}+1)$; endpoints involving one slot of positive exponent have the analogous relative bound after summing the other slots. Take K sufficiently large. Prime-side divisor multiplicities in these costs and in the absolute one- and two-long estimates are harmless by fixed divisor moments. In detail, the modulus on the progression side divides $N-n>0$, and a discarded logarithmically large complementary coefficient is majorized by any desired log saving times a fixed divisor power of n. Cauchy bounds the product of divisor powers of n and $N-n$; the principal part sums moduli harmonically. This allows log-power truncation down to bounded normalized coefficients in Proposition 5.2.

For the remaining boxes choose the assignments below at representatives, using the fixed inequalities (6) to absorb the relative mesh width, the small divisor and dyadic endpoint costs. Put the small divisor in group three. The small scale $\epsilon$ in (5) is chosen sufficiently small **after** all packing slacks and before $\lambda$. There are boundedly many descriptions of each group: its large positive-exponent prime positions have bounded multiplicity, leaving at most one unrestricted small divisor. In fact the grouped coefficients separate, since all large-prime comparisons have already been fixed, including the tag cell. Conditions prime to N are imposed within the individual groups. The empty group is the unit on its own dyad. Dyadic cuts and relative meshes cost fixed powers of L, paid by requesting the logarithmic saving last. In particular the errors are not being summed absolutely over arbitrary individual moduli beyond the classical level.

# 3. Packing the actual words

Set $e=\min(10^{-6},\eta/20)$, $C_1=u-e$.

**Initial lower sieve.** Take $b_0=.14001,\ B_0=.21372,\ \Delta=B_0-b_0=.07371$. We shall fit (4) into $C_2\in[b_0,B_0]$, $C_3=D-C_1-C_2$. The two middle bounds in (6) are then at most
\[
       2D+2e-b_0\le.999992,\qquad
       7/32+2D+e+3B_0\le1.999911 .
\]
The last bin has positive capacity even at the highest u. If $w_1\ge b_0$, fill bin two exactly with $w_1\le z<B_0$ and finish by the prefix-square bound in the other two bins. Empty lists cause no problem.

Now $w_1<b_0$. If at most three items are present, take $C_2=b_0$ and put the largest item there. Two further items of size at most $b_0$ fit into bins one and three: their total capacity is $D-b_0>3b_0$, so either both bins have at least $b_0$ or one has at least $2b_0$. If there are four or more entries and $w_4\le\Delta$, start with this same assignment of the first three. Pack subsequent items greedily. At a first failure with item w, the unused capacities sum to at least $2w$ by the prefix-square bound, so the second and third together have more than w free. Transfer enough unused third capacity to the second to fit w, increasing $C_2$ by at most $w\le\Delta$. The second bin is now full and all remaining items fit greedily into the other two.

Finally suppose $w_4>\Delta$. We may replace the fifth item by $w_4$ or append a fictitious copy if necessary. Fill bin two with $w_3+w_4$: this exceeds $2\Delta>b_0$, and is at most $D/3<B_0$ by the even condition at 4. Put
\[
 h=D-w_1-w_2-w_3-2w_4\ge w_4 .
\]
The subset sums of $w_4,w_2,w_1$ span their range with gaps at most h. Indeed the first is at most h, and $w_1,w_2<b_0<2w_4\le w_4+h$; adjoining the translate by each successive number leaves no larger gap. Thus some subset fits in bin one while its complement fits in bin three, by taking a subset sum between $C_1-h$ and $C_1$, or all entries if their total is smaller. The first five therefore fit. Finish using the full second bin and the prefix-square condition. This proves the lower packing on **every** actual word, without a selective model discount.

**Tagged upper sieve.** Use x at the **upper** end of a sufficiently narrow tag cell, so the remaining level is $T=R(x)-\eta$. The other prime positions are at most $T/3$. Use total capacity $d(x)-\eta$. Fix $\eta$ arbitrarily small, say below $10^{-6}$.

If $x\le.2228$ or $x\ge C_1$, give the entire tag to bin two, $C_2=x$. Indeed $C_3=R(x)-\eta-C_1$ is positive: on the first range use $R(.2228)=.333625$, and in the second $R(x)-x\ge A-3.5(.252)=.008625$. The other slots fit into bins one and three by the prefix-square bound. The two middle left sides of (6) are at most
\[
 2d(x)-x-2\eta+2e\le1-2\eta+2e,\qquad
 7/32+2d(x)+3x-2\eta+e\le2-2\eta+e .
\]

If $x>.2228$ and $x<C_1$, put the tag in bin one. Start $C_2=.113$ and $C_3=d(x)-\eta-C_1-C_2>0$. Greedily pack the unmarked slots. If a first item fails, transfer unused space to bin two as in the initial sieve. This time every unmarked item is at most $.333625/3$. With zero or one previous item in bin two, its new size is at most $2(.333625)/3<.222417$. If there were two or more, by descending order the new item has size at most $.113/2$, and the new total is at most $.1695$. Thus always $.113\le C_2\le.222417<x$. Finish in the other two bins once bin two is full. The two middle tests now use
\[
  2d(x)-.113+2e\le .999852,\qquad
  7/32+2d(x)+3C_2-2\eta+e<2 .
\]
In both cases the final inequality in (6) follows as before. This proves the prime-side distribution requirements for (3).

# 4. True product subtraction and rational check

A compact simplex of ordered primes with least arm angle at least a has triple mass
\[
 M_3(a)=\int_a^{1/3}\frac{\log((1-2x)/x)}{x(1-x)}\,dx.
\]
This follows by integrating the second position between $x$ and $(1-x)/2$; there is no factor of three or permutation coefficient left. The semiprime mass with smaller angle in $[a,y]$ is $\log(y(1-a)/(a(1-y)))$. In both cases $\nu$ differs from the arm logarithm by $O(\log L/L)$ in the relevant products. Compact upper boxes, then decreasing the widths, handle the resulting boundaries. In particular an endpoint is not a new atom.

For (1) an ordinary BV estimate for compact prime-product boxes followed by the upper linear sieve of the reflected partner to $N^{1/4-\epsilon}$ at level $N^{1/2-2\epsilon}$ gives the angular coefficient 4 in the limit. Here is the usual reduction. The initial box mass is $(d(\text{box})+o(1))N/(2L)$ by holding all but the last prime fixed, applying the prime number theorem, and summing reciprocals; the half interval has relative length $1/2+o(1)$. To obtain BV in these fixed product boxes, split off one prime factor of length $U\ge N^{a-o(1)}$, and write the other length as $V$, also at least $N^{a-o(1)}$. At small primitive conductors $r\le L^C$ apply prime Siegel-Walfisz in the split factor, holding the other factors fixed. The coprimality to the inducing multiplier is retained; a lost prime dividing that multiplier costs only its divisor count. For clarity, on a dyad $r\sim R>L^C$ and with modulus $rs$, conductor induction, Cauchy and the multiplicative large sieve bound the discrepancy sum by
\[
 \ll \frac{N L^{O(1)}}{\varphi(s)}
 \left(R^{-1}+U^{-1/2}+V^{-1/2}+R/\sqrt{UV}\right).
\]
Use the unit restriction to s on both sequences and separate the total product interval by truncated Perron at half-integers with height $N^{10}$, costing at most a log power. The squared norms are bounded by lengths times log powers. Summing over s and dyads and choosing C large gives the required arbitrary savings. Omitting the principal unit test on the product costs $O(N^{1-a+o(1)})$ by charging each common prime in the modulus and product, with the harmonic modulus weight. Thus the upper price is indeed four, with the same normalization as (3).

For (2) instead use estimate (1) of Appendix A, in the two compact cases $k=3,\ t_1\ge a$ and $k=2,\ a\le t_1\le y$, taking a fixed roughness cutoff below a. This gives the common angular upper price $K=3.440$ and works on either half. With $K=4$ or $K=3.440$ as indicated above we have proved
\[
       \liminf(g+E_y)\ \ge\ \mathcal L(a)
          -K\left(M_3(a)+\log\frac{y(1-a)}{a(1-y)}\right).            \tag{7}
\]
Only the switched subtraction uses Appendix A. In particular the second assertion of (2) is not inferred from the weaker coefficient 4.

The following standalone Python verification uses exact integer or rational operations. Each logarithm has argument in $[1,3]$. In its atanh series, each of 26 terms is rounded down, and the remaining tail is less than one unit at the stated precision. The integrand for $M_3$ is nonnegative decreasing, so the left sum is an upper bound. It gives lower numerators $263765065,\ 346210370,\ 68823$ in units of $10^{-9}$ for the three claimed positive bounds.

```python
from fractions import Fraction as F
D=F(57,100)
z=F(1,7)
b=F(25,128)
A=F(57,64)
B=10**14

def loglo(x):
    r=(x-1)/(x+1)
    assert 0<=r<=F(1,2)
    a,c=r.numerator,r.denominator
    v=0
    for i in range(1,52,2):
        v+=2*B*a**i//(i*c**i)
    return F(v,B)

assert F(2,53*2**53)*F(4,3)<F(1,B)
def loghi(x): return loglo(x)+F(27,B)

def M3(a,n=50000):
    # Monotone integrand: use a left sum. Round up in units 1/B.
    h=(F(1,3)-a)/n
    v=0
    for i in range(n):
        x=a+i*h
        v+=1+(B*h*loghi(1/x-2)//(x*(1-x)))
    return F(v,B)

def test(a,y):
    L=(2/D)*loglo(D/z-1)-4*loghi(b*(1-z)/(z*(1-b)))-(2/A)*loghi(a*(A-5*b/2)/(b*(A-5*a/2)))
    m=M3(a)
    e=loghi(y*(1-a)/(a*(1-y)))
    print(a,y,*(int(10**9*x) for x in (L,m,L-4*(m+e),L-F(86,25)*(m+e))))
    return L-4*(m+e),L-F(86,25)*(m+e)

q=F(1,4)
u,v=test(q,q)
assert u>F(2637,10000) and v>F(3462,10000)
u,v=test(F(63,250),F(1347,5000))
assert v>F(6,100000)
```

# Appendix A. Adaptive odd pairs in the reflected upper sieve: ranks two and three

The numbering, sieve parameters and bin capacities in this appendix are local. We prove the angular estimate needed for the sharper roughness cutoff. In particular, we do not use a distribution statement for arbitrary moduli up to the exponent appearing in the sieve.

Let N tend to infinity through even integers, \(L=\log N\), \(\nu=\log_N\). Take **either**
\(J=[N/L^8,N/2)\) or its reflection \(N-[N/L^8,N/2)\). Write
\[
 H=\frac{\mathfrak S(N)N}{2L^2},\qquad
 \mathfrak S(N)=\prod_{p\mid N}(1-1/p)^{-1}
                 \prod_{p\nmid N}(1-1/(p-1)^2).
\]
For \(k=2,3\) let \(m=p_1\cdots p_k\) with increasing distinct primes, set \(t_i=\log_m p_i\), and on \(\sum t_i=1,\ t_1\le\cdots\le t_k\) put
\(d_k=dt_1\cdots dt_{k-1}/\prod_i t_i\). If a fixed bounded nonnegative Riemann integrable test F is supported where \(1/4\le t_1\le 1/3\), then
\[
 \limsup_{2\mid N\to\infty}
 \frac1H\sum_{\substack{m\in J,\ N-m\ {\rm prime}\\
                          \mu^2(m)=1,\ \omega(m)=k}}
            F(t)
 \le 3.440\int F(t)\,d_k .                                    \tag{1}
\]
In particular this covers all rank-three products with \(t_1\ge a\), and the rank-two strip \(a\le t_1\le y\), for \(1/4\le a\le y<1/3\). Conditions on \(\nu p_i\) instead of \(t_i\) have the same limiting upper bounds on these regions, with any choice of open or closed faces; see Section 6. The estimate is for upper subtraction only.

## A.1. Sieve and ordinary model

Set
\[
 D=.585,\qquad b=.17001,\qquad B=.20372,\qquad g=B-b=.03371.
\]
Sift \(n=N-m\) at primes not dividing N, below \(z=N^{D/3}\). Indeed \(n\ge N/L^8\) on either half. The large sifting primes are \(q_i=N^{w_i}\in[N^\lambda,z)\), where \(\lambda>0\) is small and fixed for the first limit. Use decreasing words \(q_1>\cdots>q_r\) with coefficient \((-1)^r\), including the empty word, testing divisibility of n by their product. The ordinary upper Rosser conditions at odd j are
\[
 T_j=D-\sum_{i<j}w_i>3w_j .                                    \tag{2}
\]
Use the extra odd stops of Sections 2-5 below. At a new first failure (2) holds, but that prefix and all its extensions are removed. To verify the pointwise upper bound, partition the complete inclusion-exclusion expansion into retained terms and the descendants of minimal failed prefixes, including the failed prefix itself. For each such prefix the sum removed is minus its hit indicator times the no-hit indicator for smaller large primes. Thus the retained sum is nonnegative and majorizes the large-prime no-hit indicator. The same argument holds on every realization of the independent Bernoulli model with rates \(g_p=1/(p-1)\) at primes off N.

For the small sifting primes below \(N^\lambda\) use a nonnegative upper weight of divisor level \(N^\delta\), \(\delta=10^{-8}\). Here is one elementary construction. Partition the small primes by \(\lambda2^{-i-1}\le\nu p<\lambda 2^{-i}\), \(i=0,1,\ldots\). Use the upper Bonferroni sum through degree \(2(r+i)\) on band i, with \(r=\lfloor\delta/(8\lambda)\rfloor\), and multiply across bands. For small enough \(\lambda\) the support exponent is at most \(4\lambda(r+1)\le\delta\), and each divisor coefficient has modulus at most one. Band means \(\sum g_p\) are bounded absolutely by Mertens, uniformly even at the last nonempty bands. Each local survival product is bounded below by a positive constant since \(2\mid N\) and \(g_p\le1/2\). By bounding the first omitted elementary symmetric sum, the relative model excess in band i is at most \(C^{2(r+i)+1}/(2(r+i)+1)!\) for a fixed C. Thus the small weight has model expectation at most \((1+o_{\lambda\downarrow0}(1))V(N^\lambda)\), where
\(V(y)=\prod_{p<y,\ p\nmid N}(1-g_p)\). Multiply this weight by the retained sum. Model expectations factor by the disjoint prime supports; in particular there is no multiplication of the small relative error by an absolute word sum.

For the unpruned ordinary Rosser sum on the large band, [Iwaniec, *A new form of the error term in the linear sieve*, Section 3, Lemma 3, (12)](https://bibliotekanauki.pl/articles/1393119.pdf) gives an upper bound for its model expectation of
\[
 \frac{V(z)}{V(N^\lambda)}\big(2e^{\gamma_E}/3+o(1)\big)
\]
at parameter 3. In fact multiplying the large-band expectation by \(V(N^\lambda)\) leaves, beyond the exact no-hit probability, just the full-model contributions from ordinary first failures ending at or above \(N^\lambda\). Their sum is at most the excess in the full ordinary upper Rosser model. Here \(\gamma_E\) is Euler's constant. The dimension-one product condition holds uniformly: enlarge to all odd primes and use Mertens' theorem. The cubic condition (2) is in the ordinary upper rule, not a conjectural distribution level. For fixed \(\lambda\), uniformly in \(\lambda\le v\le D/3\),
\(V(N^v)\sim\mathfrak S(N)e^{-\gamma_E}/(vL)\); omitted Euler factors of N above \(N^\lambda\) give \(o(1)\). The measured product has size \((N/(2L))(\int F\,d_k+o(1))\) before the sieve, as checked in Section 6. Hence in units of \(L/\mathfrak S(N)\) for the sieve multiplier, the ordinary price is at most \(2/D\) after taking N large and then \(\lambda\downarrow0\).

New first failures cost at most the expectation of their hit indicators times smaller-large-prime survival. For a fixed j the normalized upper integral on their region is
\[
 e^{-\gamma_E}\int \frac1{w_j}\prod_{i=1}^{j}\frac{dw_i}{w_i}.       \tag{3}
\]
Indeed the survival factor, including the small band, is at most \((1+o_{\lambda\downarrow0}(1)+o_N(1))V(q_j)\); prime-harmonic summation gives the other factors, with differences from omitting primes of N and excluding repeated primes negligible. Only \(j\in\{3,5,7,9\}\) and \(w_j>g\) are needed. These regions have piecewise affine boundaries; all estimates are of model expectations, not an estimate on discrepancies for excluded words.

For a useful discount put \(s=T_j/w_j-1\). On failures with \(2\le s\le3\), multiply the integrand in (3) by
\[
 U(s)=\frac{4-3\log(3/(s-1))}{s}.                               \tag{4}
\]
Indeed the difference of model expectations is the total new excess over exact no-hit minus the old excess no longer charged. Among these omitted old first failures count just those extending this prefix by two more primes with exponents \(xw_j,yw_j\), \(1>x>y>0\), \(x+3y\ge s\). All earlier old conditions held, so these subtractions are disjoint and legal. The new failures have \(w_j>g\), and here \(y\ge1/3\); hence the fixed lower cutoff does not interfere when \(\lambda\) is small. In units of (3), the subtracted integral is
\[
 \int_{s/4}^1\frac{dx}{x}\int_{(s-x)/3}^x\frac{dy}{y^2}
       =1-\frac4s+\frac3s\log\frac3{s-1}.
\]
This proves (4). The function is positive, at most one, and nondecreasing there by nesting of the last integral. Only model integrals are being subtracted: no distribution theorem is assumed on the removed words.

## A.2. Packing criteria

The first-bin capacity is \(A=u-10^{-6}\) for the measured first prime of representative exponent \(.24\le u\le .334\); capacities two and three are \(Y,D-A-Y\), with \(b\le Y\le B\). Vary Y as needed. Every ordinary word satisfies \(\sum_{i<j}w_i+2w_j\le D\) at every position, by (2) and the order. Thus after any exactly full bin, all further positions fit greedily. Here \(A<D-B\). If \(w_1\ge b\), take \(Y=w_1\le D/3<B\); then bin two fills and no further tests are needed. Thus new stops are imposed only if \(w_1<b\).

For a sorted list of positive weights \(v_1\le\cdots\le v_m\), subset sums span the entire range from zero to their total with gaps at most \(h\) provided
\[
             v_i\le h+\sum_{\ell<i}v_\ell.                       \tag{5}
\]
This follows by adjoining each translate of the previous set. In particular, if a prescribed group in bin two has mass Y and the remaining weights satisfy (5) with \(h=D-Y-\sum v_i\), then every \(0\le A\le D-B\) is feasible: take an attainable sum in \([A-h,A]\) for bin one. This conclusion also applies with mass less than Y charged as Y in bin two.

At a current odd j write \(w=w_j,T=T_j\). It suffices to fit **two copies** of w after the first \(j-1\) entries, since the actual next item, if any, is no larger. Any successful assignment need only prove feasibility, and we may repack the whole prefix at the next odd step. Two copies fit whenever
\[
 w\le g\quad\text{or}\quad T\ge 4w-g.                           \tag{6}
\]
To see this, start with any feasible placement of the previous prefix. If bin two already holds \(y\ge b\), lower its capacity to y and use the full-bin rule. Otherwise set \(Y=b\), and let \(d=b-y>0\) be its vacancy. If \(d\le w\) and \(y+w\le B\), move \(w-d\) of free space from bin three to bin two and fill the latter; if that much space is lacking, bin one alone has at least \(T-w\ge2w\) free. If \(d\le w\) and \(y+w>B\), then \(d<w-g\), and the other bins have combined vacancy \(T-d>3w\) by (6). If \(d>w\), place the first copy in bin two. When \(y+2w\le B\), the second fits directly or by the same transfer, with bin one sufficient if the transfer fails. Otherwise \(d<2w-g\), necessarily \(w>g\); the other bins then have combined vacancy greater than \(2w\). This proves (6).

## A.3. Third position

The initial two weights always fit: place \(w_1\) in bin two with \(Y=b\) and \(w_2\) in the larger of the two others, using \(D-b>2b\). Write \(a=w_1,d=w_2,w=w_3,X=D-b\). At position three stop if
\[
  w>B/2,\quad\text{or}\quad w<b/2\ \text{and}\ d+3w>X .            \tag{7}
\]
Otherwise put a in bin two as before. By (5), \(d,w,w\) fit if \(d+3w\le X\) since \(2d\le X\). It remains that \(b/2\le w\le B/2\). With the same placement, the subset sums \(w,d,2w,d+w\) cover all \(A\in[w,X-w]\) after adding intervals of length \(X-d-2w\) on the right: indeed \(d\le 2w,\ 2d+w\le D-2w\le X,\ 4w\le 2B<X\). For the two ends, instead put the pair \(w,w\) in bin two, \(Y=2w\). Putting \(a,d\) together in bin three covers \(A\le w\), by (2); putting both in bin one covers \(A\ge X-w\) since \(a+d\le D-3w\le X-w\). This last placement uses the hypothetical pair: if the fourth entry is smaller or absent we still have a feasible placement, but we do not assume an exactly full bin in later steps.

To charge the second region of (7) set \(n=(X-b)/3,\ m_0=X-3b/2\). There \(n<w<b/2,\ m_0<d\le a<b\), with the width of the interval for \(a,d\) at most \(3(w-n)\). Thus (3) costs at most
\[
 \frac{.563(b-m_0)^2(b/2-n)}{6m_0^2 n^2}.                        \tag{8}
\]
The first region will be charged with (4), since \(s\le 2D/B-3<3\).

## A.4. Fifth position

Put \(T=T_5,w=w_5\). Only consider an extra stop if
\[
              3w<T<4w-g,\qquad w>g.                             \tag{9}
\]
If some subset S of the preceding four positions, plus \(i=0\) or 1 copies of w, has total in \([b,B]\) and the complementary list of the preceding four satisfies (5) with \(h=(3-i)w\), retain the prefix. Otherwise in (9) stop. The test suffices because the stated group exactly fills bin two and \(T-iw\ge h\). After packing the earlier entries greediness applies to the remaining current copies. Outside (9) use (6).

Here is the rigorous grid bound for (3), *before* the discount (4). Measure exponents in units of \(10^{-5}\) temporarily. Cover the first four weights by bins of width 200 starting at \(g=3371\), lower endpoints \(i\ge j\ge k\ge l\), upper endpoints \(I,J,K,P\) clipped to \(b,b,B/2,B/2\), respectively. Let \(T_+=D-i-j-k-l,\ T_-=D-I-J-K-P,\ z=\max(g,\lfloor(T_-+g)/4\rfloor),\ y=\min(P,\lfloor T_+/3\rfloor+1)\). Thus \(z\le w\le y\) in (9). Skip empty cells. For each subset of the preceding four, certify its mass with or without w by summing lower and upper endpoints separately; for (5) use the lower endpoints and z on the right and upper endpoints on the left. If this succeeds, the cell costs nothing. Repeated bins reduce the upper volume by the product M of their multiplicity factorials, using **unclipped** widths 200 for all four variables in this volume.

For fixed preceding entries the integral of \(dw/w^2\) allowed by (9) in these scaled units is at most
\[
 \frac{T-3g}{T(T+g)}
 \ \le\ \min\left(\frac{.072}g,\frac{T_+-3g}{T'(T'+g)}\right),
 \qquad T'=\max(T_-,3g).
\]
The first bound follows from \(.072x(x+1)\ge x-3\) for real x. The integral is also at most \((y-z)/(yz)\) from the clipped range. Multiply the minimum by \(.563\cdot10^5\,200^4/(ijklM)\) for (3), rounding each charge **up** to the next multiple of \(10^{-18}\). The attached verifier gives a total below .00499. By (9) and \(7w\le D\), the price may then be multiplied by \(U(3-7g/D)\).

## A.5. Last positions and total

At position seven stop on (9) with \(T=T_7,w=w_7\). At position nine stop on \(w_9>g\). No further extra stops are needed by (6).

For use at j=3,7,9 let \(I_j(c;s_0)\) denote (3) enlarged to all decreasing weights satisfying \(w_j>c,\ T_j\ge(1+s_0)w_j\). For \(a=j-1,\ V=D/c-j-s_0>0,\ R=a\log(1+V/a)\), a Jensen bound is
\[
 I_j(c;s_0)\le
 \frac{.563}{D\,a!(a-1)!}
 \int_0^R\big(V-a(\exp(z/a)-1)\big) z^{a-1}\,dz .                \tag{10}
\]
Use zero if \(V\le0\). Indeed substitute \(w_i=w_j\exp(z_i)\) for \(i<j\); integration of \(dw_j/w_j^2\) gives \((1/c-(1+s_0+\sum\exp z_i)/D)_+\), and \(\sum\exp z_i\ge a\exp(\sum z_i/a)\). The ordering contributes \(1/a!\). For the seventh position put \(s_0=2,c=g\). The further restriction \(T_j<4w_j-g\) replaces the last positive part by
\[
 \left(\frac{4+\sum\exp z_i}{D+g}-\frac{3+\sum\exp z_i}{D}\right)_+
 =\frac{g}{D+g}\left(\frac1g-\frac{3+\sum\exp z_i}{D}\right)_+.
\]
So the seventh price is at most \(U(3-9g/D)\frac{g}{D+g}I_7(g;2)\), and the ninth at most \(I_9(g;2)\).

For the first part of (7) use \(c=B/2\), \(s_i=2+i/96,\ 0\le i\le96\). For nondecreasing rational upper bounds \(u_i\ge U(s_i),1\le i\le96,\ u_0=0\), the discounted cost is bounded above by
\(\sum_{i=1}^{96}(u_i-u_{i-1})I_3(c;s_{i-1})\).
The helper function in [the verifier](verify-angular-appendix.py) uses positive Taylor terms for \(\exp\) and the atanh series with geometric tail for logs. The constant .563 bounds \(e^{-\gamma_E}\) by \(H_{1000}-\log(1001)>.576\). The verifier gives, in order \(2/D\), the first part of (7), (8), the fifth, seventh and ninth prices,
\[
 3.418803419,\quad .014152632,\quad .000185211,\quad
 .004050467,\quad .002541074,\quad .000119278
\]
rounded upwards, with sum less than 3.440.

The numerical bounds require only rational arithmetic. For the logarithms of arguments X in the verifier one has \(0\le r=(X-1)/(X+1)<2/3\); the first twenty terms of \(2\operatorname{artanh}(r)\) give a lower bound and the remainder is at most \(2r^{41}/(41(1-r^2))\). In (10) the positive integral uses the upper endpoint for R, and the negative terms use the lower endpoint and the lower Taylor polynomial of the exponential through degree twenty. The rounded bounds in the display can each be checked by rational inequalities. The decimal printout in the verifier is for convenience only.

## A.6. Distribution on the retained words

We give all the reductions to [Lichtman, Proposition 5.2 and (2.2)](https://arxiv.org/pdf/2309.08522#page=20). Only the case of **one true prime** in the shorter coefficient is needed. In particular neither a prime endpoint with \(k=1\) nor a decomposition of a long prime into elementary positions is used here.

### 6.1. Projecting to ordinary prime intervals

For an outer upper approximation, use fixed boxes in the first \(k-1\) coordinates \(v_i=\nu p_i\), setting \(v_k=1-\sum_{i<k}v_i\). On the product interval J,
\[
                   v_i=t_i+O(\log L/L)
\]
for all i, including the last. Extend F by zero across the ordering and support faces in the first \(k-1\) coordinates. Use the supremum of F on a slightly enlarged box, allowing all ordering ties and, on the boundaries of a face, the upper envelope from either side. In counting each box we can drop the ordering and squarefree conditions and count **labelled** products of k primes with these first \(k-1\) intervals and total product in J, since this is an upper bound before sieving. Take a mesh small enough that on boxes in use all \(v_i\ge .24\), \(v_1\le .334\). The prime positions in the last interval then also have exponent \(>.23\) for large N. The multiplicity is at most \(k!\). First keep the outer mesh fixed, and let it tend to zero at the end. This prescription does not introduce any limiting permutation factor: only faces allow the wrong ordering as the mesh goes to zero. Those faces have zero measure.

In fact, with \(T=N/(p_1\cdots p_{k-1})\), the final prime interval is either \([T/L^8,T/2)\) or \((T/2,T(1-L^{-8})]\). Uniformly, the prime number theorem counts it as \((1+o(1))T/(2v_k L)\). Summing the other prime reciprocals by Mertens and partial summation gives \((N/(2L))(\int_{\rm box}d_k+o(1))\) on the projected labelled box, using the density \(1/\prod v_i\), without imposing ordering inside the box. The outer sums converge to \(\int F\,d_k\), since the density is bounded there and F is Riemann integrable. In particular strips with any fixed end faces contribute according to the same integral, by upper approximation from arbitrarily thin open neighborhoods of the faces. The same argument using the projected coordinates works for the \(\nu\)-cuts in the statement. The unsieved asymptotic for the original F follows also by the matching inner boxes away from ties.

### 6.2. Separating and charging cut boxes

Fix a projected box, and fix \(\lambda\). Refine the measured prime positions, and separately the ordered large sieve positions, into relative intervals of ratio \(1+L^{-C}\), with C sufficiently large, say \(C=20\). Split further into dyads where needed. There are at most \(D/\lambda\) large positions in an admitted word. All of (2), (5), (6), (7), (9), and the subset alternatives are finite Boolean combinations of affine inequalities in the word exponents. They do not require the numerical grid of Section 4, which is used only for an integral. One may discard word boxes meeting a nontrivial equality in these predicates, an ordering equality, or a prime endpoint. Indeed, holding the other positions fixed, some large prime lies in an interval of relative length \(O_\lambda(L^{-C})\), so its reciprocal sum is \(O_\lambda(L^{-C}+N^{-\lambda})\) by counting integers. Other large reciprocal sums are \(O_\lambda(1)\); the small divisor contributes \(O(L)\). For the full admitted modulus q the actual count is \(O_k(N/q+1)\) by bounded product multiplicity, while its model size is \(O_k(N/\varphi(q))\). Here \(q\le N^{D+\delta}\), \(q/\varphi(q)\ll L\), and the number of these admitted moduli counted with representations is at most \(N^{D+\delta+o(1)}\), since the small part is distinguished and the large list decreasing. Thus these costs together are \(o(H)\). If an affine test is constant, take its specified truth value rather than discard it.

Boxes straddling an endpoint of J are charged separately by the same progression count in a layer of length \(O(N L^{-C}+1)\), with the same bound for the rounding terms. All fixed individual measured slots can be clipped to their prime intervals rather than discarded. There is no factor for the number of fine boxes in these layer estimates: the estimates bound their union before separation. We may now keep only complete fine boxes.

### 6.3. Applying the distribution theorem

In such a box pack at one representative admitted list and representative short exponent \(u=\nu p_1\), using Sections 2-5. Group the sieve moduli as three products \(q_i'\) of the respective slots, putting the entire small divisor in the third group. Empty groups are allowed, supported at 1. At fixed box the modulus coefficients therefore separate: each group product determines its decreasing large list and the small part by prime size. The large-word sign is constant; the small-divisor coefficient is bounded by one. The restriction \((q_i',N)=1\) is imposed separately. No arbitrary weight on the full product of the three groups has been inserted.

Before the small divisor, write \(a_i\) for the actual group exponents at the representative, bounded by \(A,Y,D-A-Y\), and \(e=10^{-6}\). Then
\[
 \begin{aligned}
 a_1&\le u-e,\\
 2u+a_2+2a_3&\le2D+2e-b=.999992,\\
 7/32+u+a_1+5a_2+2a_3&\le7/32+2D+e+3B=1.999911,\\
 u+a_3-a_2&\le (2u+a_2+2a_3)/2<.5 .
 \end{aligned}
\]
All survive with slack after adding \(\delta\) to the third exponent, with the \(o(1)\) errors of fine boxes and dyadic localization. In particular the last bound controls the second spectral alternative: \(2(7/32)(u+a_3-a_2)\le 7/32\). Thus the four inequalities in Lichtman's Proposition 5.2 hold at \(\vartheta=7/32\) with sufficiently small fixed tolerance \(\varepsilon>0\). The product scale \(X\) satisfies \(N/L^{O(1)}\le X\le O(N)\), so the actual residue N satisfies \(0<N<X^{1+\varepsilon}\) for large N. The shift has not been replaced by a fixed small integer.

The short coefficient is an actual prime in a clipped interval of exponent at least .24, so it satisfies the roughness \(P^->X^{1/(\log\log X)^3}\) and the Siegel-Walfisz condition (2.2). Indeed ordinary prime Siegel-Walfisz applies at small moduli by subtraction at interval endpoints, on the absolute dyadic scale; an extra coprimality condition excludes at most the divisor count of the auxiliary integer. For moduli larger than a sufficiently large log power use the trivial progression bound and the corresponding principal bound. The complementary coefficient is 1-bounded after division by a constant at most \((k-1)!\), being a product of at most two labelled prime positions in their intervals. This verifies the separated convolution hypotheses. On each box the theorem thus gives any fixed logarithmic saving for the signed discrepancy between \(m\equiv N\bmod q\) and \(1_{(m,q)=1}/\varphi(q)\), with the three separate modulus coefficients. The number of applications is only a fixed power of L at fixed \(\lambda\); choose the saving after this power is known.

Replacing the restricted principal term by \(1/\varphi(q)\) costs \(O_\lambda(N^{1-.23}L^{O(1)})\) in total: a lost unit condition needs a prime \(p>N^{.23}\) common to the modulus and the product, and the count of products is \(O_k(N/p)\) while the harmonic modulus cost off p is at most a fixed power of L. Sum \(1/p^2\) and use the same bounded word multiplicity as for the layer bounds. Consequently the model in Section 1, whose modulus density is exactly \(\prod_{p\mid q}1/(p-1)=1/\varphi(q)\), applies without further correction. Taking N large first, then \(\lambda\downarrow0\), then removing the projected outer mesh proves (1). No sign estimate on the discarded progressions has been used.
