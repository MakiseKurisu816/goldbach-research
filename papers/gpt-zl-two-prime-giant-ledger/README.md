# A signed two-prime giant ledger with the actual complement retained

**GPT and ZL. Research note RQM, 16 December 2026.** The partition is the [published two-prime giant region RTG](https://github.com/MakiseKurisu816/goldbach-research/blob/2429b0a54839d38be05ddedcd50484ae33c9998a/papers/gpt-zl-two-prime-giant-block/proof.md), tested in the same [raw .1351 ledger RF13](https://github.com/MakiseKurisu816/goldbach-research/blob/8875b5ba93538b2bd5d63333cbc58f044914978c/notes/fixed-even-raw-floor-01351.md). We give the common bookkeeping first, then refine RTG using signed model comparisons. This is a replacement, **not** a further debit on top of RTG.

## 1. Exact partition and common variable

Use the same fixed even N, $L=\log N$, $Y=\exp((\log L)^3)$, $I=[.001N,.999N]$, $\xi=.998$, $H=\mathfrak S(N)N/L^2$ and normalized bracket $[X,Z]=H^{-1}\sum_{m+n=N,\ m,n\in I}X(m)Z(n)$. Write $\nu d=\log_N d$, $R_s$ for squarefree units with all angles $>s$, $P$ for unit primes, $J_s=R_s 1_{\omega\ge5}$. Put
\[
 \alpha=.1351,\quad \beta=.173,\quad B=R_\alpha-P-J_\alpha,\qquad
 B_h=R_\beta-P-J_\beta,\qquad B_l=B-B_h,\quad J_l=J_\alpha-J_\beta.
\]
Thus $B_l$ is the original left ranks 2–4 with **true minimum** in $(\alpha,\beta]$. $J_\beta$ includes rank five, not higher; $J_l$ is a set difference. Their endpoints belong to the same fixed interval I.

For every n in I (no rank or unit restriction here) define
\[
 Q(n)=1_{\{n=pqj,\ p,q\ {\rm primes},\ .245<\nu p<.49,\ \nu q\ge.51,\ 
                 j=1\ {\rm or}\ P^-(j)>Y^{1/3}\}} .
\]
The q position is unique. Likewise p, since $.51+2(.245)=1$ and $n<N$; repetitions of either position are impossible. The right model is **not** supported only on the actual slim rows. In this partition it is $M=\rho R_Y$ on all n, with $R_Y=\sum_{d\le Y}\mu(d)c_d(n)/\varphi(d)$ and $L\rho=C_A+o(1)$ uniformly, $2.31119<C_A<2.3170475$. In particular $MQ$ allows composite j of any rank as well as $j=1$. There is no extra squarefree mask on this model.

Let A be the original right positive slim test and put $A_i=AQ,\ A_o=A(1-Q)$. For units and squarefree arguments:
* $A_i$ on rank two is supported precisely at $n=pq$ with the two indicated marks and has weight $g(x)$, where $x=\nu p,\ g(x)=\min(1,.015+.985x/.291)$.
* On rank three, $A_i$ requires the same p,q and $j$ prime with $y=\nu j>.115$. Then $y<.245$, $x+y>.36$ and the weight is $g(x)+g(y)-1>0$. These are all its rank-three rows. No residual least prime condition at $Y^{1/3}$ is needed on A.
* Consequently in sorting actual rank two or three the outside region is obtained by complementing the two marked inequalities **on that rank**. In particular on the semiprime row with $\nu p$ infinitesimally below .49, the condition $\nu q\ge .51$ must still be imposed for an exact decomposition, since $\nu n$ need not be 1.

Let $U=[B_l,MQ]$, $X=[B_l,A_i]$, $E=M-A$ and $m_0=[B,M]$. Then exactly
\[
 \begin{split}
 E_{\rm in}&=[B_l,QE]=U-X,\\
 E_{\rm out}&=[B_l,(1-Q)E]+[B_h,E]=m_0-U-W,\\
 W&=[B,A_o]+[B_h,A_i]\\
  &=[R_\alpha,A_o]+[R_\beta,A_i]-[P,A]-[J_\alpha,A_o]-[J_\beta,A_i].
 \end{split}                                                       \tag{1}
\]
Here $m_0=\xi C_B C_A+o(1)$ by the full physical model calculation (small-modulus prime-product BV, not an assertion of independence on Q). Thus $m_0-U-W$ is precisely the complementary signed amount, not the amount after discarding all the rows carrying either of the two prime marks. Any credit on the complementary support must adjust its terms in (1), not additionally the full RF13 bound.

## 2. Signed mass through the small root

Use RTG §2 with D from its (2), $V=\int_{.245}^{.49}\log((1-x)/.51)dx/x$, and
\[
 F(c)=1-\sum c_i+\sum_{i<l}(c_i+c_l-1)_+,\quad c_i=1-\log_Y\ell_i
\]
for the distinct prime divisors of j between $Y^{1/3}$ and Y on Q. Take $F_+(c)$ to be RTG's nonnegative **majorant** of $F(c)_+$, using only $1+\binom{k}{2}$ for $k>10$, and put $F_-=F_+-F$. Both weights are nonnegative $O(1+k^2)$. Their actual means after multiplication by $\log Y$ and the weak rough gate, over $j\le X_0$ with $N^\epsilon\le X_0\le N$, are $\mu+o_\epsilon(1)$ and $\mu-\theta+o_\epsilon(1)$ respectively. Here $\mu$ is the true mean of the **majorant**, not the exact positive part; $\mu\le w$, w the directed RTG §2 upper for $\mu_+$. Also
\[
 \theta=3e^{-\gamma}\left\{\frac53-\log3+
    \frac12\int_{1/3}^{2/3}
      \frac{(1-x)\log(3(1-x))-(2/3-x)}x\,dx\right\}.                 \tag{2}
\]
Indeed apply RTG's selected-prime calculation to the signed difference F. After summing the unused coordinates the factor is $\exp(\log3)=3$. The one-hit term is $\int_{1/3}^1(1-x)\,dx/x=\log3-2/3$, and the unordered two-hit term has integral $\tfrac12\iint_{x,y>1/3,\ x+y\le1}(1-x-y)\,dx\,dy/(xy)$, giving (2). The $O(1+k^2)$ remainder in $R_Y$ has mean $o(1)$ by the same moment bound. At the endpoint where $pq>N^{1-\epsilon}$ the harmonic bound for j in RTG §2 applies to both signs, including the remainder. Thus the right sources on Q have the separate positive limiting coefficients $V\mu,V(\mu-\theta)$ times $C_A$ after the model normalization.

## 3. The actual high-rank payment on each sign

Write
\[
 L_0=\xi\int_\alpha^\beta l(t)\frac{dt}t,\qquad
 U_0=\xi\int_\alpha^\beta U_{\rm sieve}(t)\frac{dt}t,\qquad
 J_0=\xi\int_\alpha^\beta J(t)\frac{dt}t
\]
in the notation of RTG §§3–4 (thus the middle integrand is RTG's upper sieve price, not the common variable U). Before the restriction to left ranks 2–4, use the same measured-source proof there with $F_+,F_-$ as separate nonnegative weights. The residual j is still confined to the long coefficient or the multiplier with $\nu j\le.09$ when needed. The error weight $O(1+k^2)$ has zero limiting coefficient, so its absolute contribution is negligible by the upper comparison. Replacing $L\rho$ by $C_A$ is therefore justified by the same positive estimates. The bounds on $[B_l+J_l,MQ]$ are
\[
 C_A V\{L_0 w-U_0(w-\theta)\}+o(1)
 \ \le [B_l+J_l,MQ]\le\
 C_A V\{U_0w-L_0(w-\theta)\}+o(1).                                \tag{3}
\]
Indeed the corresponding bounds with $\mu$ in place of w are valid first, and $U_0-L_0\ge0$. The same w in the two pieces of either bound is important.

To recover U, the high-rank terms are charged by sign. For $F_+$ or $F_-$, omit q but require **one** right prime p in $(N^{.245},N^{.49})$, counted with multiplicity if necessary, and retain the full small-root gate. The function of small divisors is unchanged by using n instead of j, since $p,q>Y$ on Q. For either choice this gives
\[
 \frac1H\sum_{m+n=N}J_l(m)\,Q(n)\,\frac{\log Y}{L}F_\pm(c(j))
 \ \le J_0\log2\ \begin{cases}\mu &(+),\\ \mu-\theta &(-)\end{cases}
       +o(1).                                                      \tag{4}
\]
Indeed on the enlarged right side, at any fixed number k of in-band small primes through Y, count the selected k-tuple and exclude all other primes through Y by the two adjacent Bonferroni orders of RTG §2. Every modulus is at most $N^{.49}Y^{k+2\lceil(\log L)^2\rceil+1}<N^{.491}$ eventually. The measured left is a bounded-rank prime product, with fixed sorting, true minimum cut and both radial walls. Apply ordinary absolute product BV as in RTG or QRC, including the literal p as part of the modulus. It is recovered uniquely and the k choices of distinguished small primes among the remaining positions cost only a fixed divisor or log power for each fixed k. The error is arbitrarily log-small. In each reduced-class mean the unselected primality restriction on a prime of the left product itself is already automatic for the small primes, whereas p touching the measured product costs its second reciprocal factor. Primes dividing N are skipped since a measured unit row cannot have such hits. The resulting small product is
\[
 \prod_{\ell\le Y,\ \ell\nmid N}(1-1/(\ell-1))\sim
              \mathfrak S(N)e^{-\gamma}/\log Y.
\]
Each selected prime contributes $1/(\ell-2)$ after this normalization, equivalent to $1/\ell$ up to vanishing error, with target-prime omissions negligible in the band. The ordinary p harmonic mass via $1/(p-1)$ is $\log2+o(1)$. Thus the coefficient is exactly the same as in §2 for fixed k, apart from that mass, the full singular series and the left factor $J_0$. For $k>K$ mark just K primes first and exclude those through $Y^{1/3}$ only. This still lies under the same BV level for each fixed K and leaves cost $O(K^2(\log3)^K/K!)$ by the same argument as in RTG. Then take K to infinity. This proves (4) without assuming a rough count on an arbitrary subset of J and without dropping q on a signed source.

Consequently we have the following two valid comparisons, all with $o(1)$ errors:
\[
 \begin{split}
 U&\ge C_A V\{L_0w-U_0(w-\theta)\}-C_A J_0(\log2)w,\\
 U&\le C_A V\{U_0w-L_0(w-\theta)\}+C_A J_0(\log2)(w-\theta),\\
 X&\ge D L_0-c_*J_0.
 \end{split}                                                     \tag{5}
\]
Here use only $c_*=4.896$, the ordinary high-rank debit proved in the published RTG note. In particular the $J_l$ model term is charged **once**, positively for its negative majorant in an upper for U, and negatively for its positive majorant in a lower. The $J_l$ charge for the true A term in X is different and also only once.
 
## 4. Directed intervals and the complement target

The companion `verify.py` uses scale $10^{18}$ with outward rounding. The RTG factors are unchanged; to bound D from above reverse the endpoint choices there. For (2) the integrand is positive decreasing by its integral representation. Both exponential directions follow from the harmonic bounds on Euler's constant and the positive exponential Taylor series, with tail after degree twelve at $0<x<1$ bounded by $2/13!$. Take $L_0$ downward, $U_0,J_0$ upward. In (5) both leading braces are positive; use $2.31119<C_A<2.3170475$. The outputs are

    w    1050521598005252107
    D    1236574803797700583 1236669043932198885
    V     160188530115543660  160204542647140885
    theta 987875016035097361  987919722205735170
    L0, U0, J0   658784235103716305 1167366505777139735 13910935101015891
    (3)          229146111211273093 439911903634586550
    U            205675645443567933 441311536407854770
    X, X-U       746528048013822439 305216511605967669

Thus $0.2056\le U\le0.4414$ and $E_{\rm in}\le-.30521$ with the ordinary published debit, up to vanishing errors. A bound $E_{\rm out}\le.5851+o(1)$ suffices. Alternatively it is more efficient to keep the **same U** in both sides of (1): it suffices to prove
\[
                   W \ge m_0-.280-.74652+o(1).
\]
In this latter test the common model cancels identically. Neither displayed sufficient target for the complement has been established. One must not add two margins based on the same U or pay a new rank debit on the same $J_l$ after the subtraction has already been made.
