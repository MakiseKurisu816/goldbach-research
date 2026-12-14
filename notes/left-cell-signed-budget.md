# A signed budget for every union of the original left gap cells

This note separates three matters: the centered **unpurified** residual, the **clipped** product after the profile transfer, and the prime comparison still required. They are not interchangeable at the level of selected rows. In the clipped product there is a one-sided obstruction: after the mixed estimates, the entire product on any union of original left gap cells has a nonpositive upper bound up to a vanishing error. This is not a lower bound for the prime-pair count.

## 1. Two different anchors

Let $N$ tend to infinity through even integers, let $L=\log N$, $J=[N/L^8,N-N/L^8]$ on integers, and let $J_-,J_+$ be its strict halves at $N/2$. Use $B=\sqrt N/L^A$ at the original fixed sufficiently large $A\ge10^6$,
\[
 \mathfrak S(N)=\prod_{p\mid N}(1-1/p)^{-1}
                 \prod_{p\nmid N}(1-1/(p-1)^2),\qquad
 H=\mathfrak S(N)N/(2L^2).
\]
The symbol g is the **ordered** count of prime pairs summing to N in J. Write
\[
 [F,G]=\sum_{m\in J_-}F(m)G(N-m),\qquad
                 \langle F,G\rangle=\sum_{m\in J}F(m)G(N-m).
\]
In particular $[P,P]=g/2+O(1)$ for the prime indicator P. Let $S_B$ indicate products of two distinct primes both above B. Put
\[
 M_B(m)=\mu^2(m)\sum_{d\mid m,\ d\le B}\mu(d),\qquad
 R=M_B-P-S_B-C,
\]
where C is the **whole**, unpurified, original marker at $c_2(a_*)=2$ of [RD §1](raw-double-small.md). In this anchor, [the centered identity](../PROGRESS.md#the-marked-union-is-evaluated-and-the-residual-is-centered) gives
\[
       \frac{g}{2H}=1+\frac{\langle R,R\rangle}{2H}+o(1)
                     =1+\frac{[R,R]}H+o(1).                         \tag{1}
\]
The possible midpoint costs $N^{o(1)}$ before division. We use no assertion that R is nonnegative, and do not apply (1) after restricting either factor to a gap cell.

For the second anchor use exactly [WP §§1–2](two-sided-profile-erasure.md) and [HP §1](high-gap-profile-sign.md). At fixed sufficiently small $\eta>0$ first take $N\to\infty$, then $\eta\downarrow0$; $\ll_{\rm ls}$ bounds the first absolute limsup uniformly for small $\eta$. Put
\[
 \begin{gathered}
 \sigma=\eta^{.9995},\quad Y=N^\sigma,\quad w=N^\eta,\quad
 \delta=\eta^{.999},\quad D=B/N^\delta,\quad
 \theta=\eta^{.9}\ \text{or}\ \eta^{.99},\quad \epsilon=\eta^{.6},\\
 L_1(m)=1_{P^-m>Y},\quad M_w=1_{P^->w}M_B,\quad M_Y=L_1M_B,\\
 V_w=M_w-P-S_B,\qquad T=1_{J_-}\min(V_w,0),\quad U=V_w-T .
 \end{gathered}
\]
The compressed left columns and the right column will be denoted by
\[
    A_-=1_{J_-}L_1 U,\qquad D_-=L_1|T|,\qquad V_+=1_{J_+}L_1 U.
\]
Both $A_-,D_-$ are nonnegative. Write $V_+=V_+^{\rm pos}-V_+^{\rm neg}$ with both magnitudes nonnegative. With $\bar P=P+S_B$, the two identities on their indicated halves are
\[
      M_Y=A_--D_-+\bar P\quad\text{on }J_-,\qquad
      M_Y=V_++\bar P\quad\text{on }J_+.                              \tag{2}
\]
Indeed the columns P and $S_B$ automatically have minimum prime above Y. The indicator $L_1$ is the empty **complete** profile in WP.

Keep WP's exact first-argument strip $\widehat C(q;r)$: the squarefree w-rough signed divisor sum on $D<d\le B$, with the original absence tests determined by the opposite gap
$\gamma(r)=.5-\max_{h\mid r,\ h\le\sqrt N}\log_N h$.
For $\gamma\le.048$ the absence is of a divisor of d in $[N^{a_i},N^{.099}]$, $a_i=\sup I_i+10\theta$. Up to .098 above .048 use the same absence and the HP pair exclusion $\neg\Xi(d)$. For $.098<\gamma\le.1-\epsilon$ use the HP moving absence interval $[.1-t+10\theta,.1-t/2]$ in exponent, $t\le .1-\gamma<2t$ on the clipped dyadic cells, and the same pair exclusion. Beyond this use only HP's genuine right triple as opposite test, with no one-divisor absence and still with the pair exclusion; elsewhere that terminal strip is zero. Use each original boundary once. In particular the terminal coefficient for an **opposite left** row is zero. The two mixed terms in units H are
\[
 X_-=\frac1H\sum_{m\in J_-} L_1(m)\widehat C(m;n)V_+(n),\qquad
 X_+=\frac1H\sum_{m\in J_-} A_-(m)L_1(n)\widehat C(n;m),
                   \qquad n=N-m.
\]
The subscripts specify the side carrying the strip, not its sign. With
\[
 p=[D_-,P]/H,\qquad l=[A_-,P]/H,\qquad Q=[A_-,V_+]/H,
 \qquad \epsilon_0=.0430356660\ldots-.002>.041,
\]
the second anchor [WP (3)](two-sided-profile-erasure.md) is
\[
              \frac g{2H}=p+Q-X_--X_+
                                  +O_{\rm ls}(\eta^{\epsilon_0}).    \tag{3}
\]
For clarity, one can replace $\epsilon_0$ everywhere here by .041. The left prime payment in (3) is on the empty profile only. The nonempty payments were spent in the proof of WP (3).

In the formulas below either bracket with one $S_B$ arm and an opposite $Y$-rough column bounded by a fixed divisor power is $o_\eta(H)$. Indeed write the balanced semiprime as $p_1p_2$ with $B<p_1\le\sqrt N$ the smaller prime. For each such $p_1$ sieve $p_2$ and $N-p_1p_2$ through Y. There are two forbidden roots off N and one on N; $p_1>Y$. The ordinary upper bound is $\ll \mathfrak S N/(p_1\sigma^2L^2)$, for example by even bands of orders $8+2j$ as in WP. The reciprocal sum of the $p_1$ is $O_A(\log L/L)$. On the opposite support the divisor bound is $O_\eta(1)$, by the bound on the number of prime factors with multiplicity. This last dependence is used only before the first limit, not to multiply any later power of $\eta$.

## 2. Directional identities before removing either mixed term

Use WP (4) with **its own** $Z=Y$ and profile $s=1$. These are explicit options in the result: WP §2 takes the two reflected integers in either orientation, allows the opposite test $U(r)1_{P^-r>Z}$ for $Z=w$ or Y, sums over all profiles and permits the disjoint bins and the two signs separately. The upper-threshold letter Z here is not the separate higher cutoff of RD. In HP the unit label is included, and the terminal rank-five extension has strip zero and error $O_{\rm ls}(\eta^{.199})$ by HP §4. No coincidence limit of two distinct profile exponents is being taken.

First take the profiled integer q on the right, the opposite integer r on the left. The left test is exactly $A_-$, since WP uses the positive part there. The true right summand on the empty profile is $M_Y(n)-L_1(n)\widehat C(n;m)$. Thus by (2), WP (4) and the $S_B$ bound,
\[
       Q-X_+=-l+O_{\rm ls}(\eta^{\epsilon_0}).                      \tag{4}
\]
In the reverse orientation the opposite test is $V_+$, retaining both signs. This gives
\[
       Q-X_-=\frac{[D_-,V_+]-[P,V_+]}H
                           +O_{\rm ls}(\eta^{\epsilon_0}).           \tag{5}
\]
No term in (4) or (5) is assumed small individually.

Two useful checks on the normalization follow. Define
$\Phi_-=[M_Y,P]/H,\ \Phi_+=[P,M_Y]/H$. From (2),
$p-l=[P,P]/H-\Phi_-+o_\eta(1)$, and substitution in (3)–(4) yields
\[
                  X_-=-\Phi_-+O_{\rm ls}(\eta^{\epsilon_0}).         \tag{6}
\]
Likewise (3) and (5) give
\[
          X_+=\frac{[D_-,M_Y]}H-\Phi_+
                                  +O_{\rm ls}(\eta^{\epsilon_0}).   \tag{7}
\]
These equalities concern **signed totals**, not the sum of the absolute values over bins. In deriving (6) and (7) the original count $g/2$ cancels. They provide comparisons to independently estimated mixed terms, not new positive main terms. In particular no estimate for either $\Phi_\pm$ is used in (4)–(7).

## 3. A nonpositive upper bound on every union of left gap cells

Here the only extra analytic inputs are [the fixed-bin walls (2)](fixed-gap-wall.md), denoted FW, and [the moving completion (1)](moving-completion.md), denoted MVC. The assertion is relative to these mixed estimates, not just to (1). Use the original left gap cells of WP, including the terminal part as one cell, and put
\[
 A_i=A_-1_{\{\gamma\in I_i\}},\qquad
 Q_i=[A_i,V_+]/H,\qquad l_i=[A_i,P]/H,\qquad
 X_{+,i}=\frac1H\sum_{m\in J_-} A_i(m)L_1(n)\widehat C(n;m).
\]
Then
\[
 \boxed{\displaystyle
              \sum_i |Q_i+l_i|\ll_{\rm ls}\eta^{.041}.}             \tag{8}
\]
In particular $\sum_i(Q_i)_+\ll_{\rm ls}\eta^{.041}$, and for every subset of these cells, even varying with N,
\[
       \frac1H\left[\sum_{i\in\mathcal I}A_i,V_+\right]
              =-\sum_{i\in\mathcal I}l_i+O_{\rm ls}(\eta^{.041})
              \le O_{\rm ls}(\eta^{.041}).                           \tag{9}
\]
The quantitative upper bound means a bound on the limsup of the positive part, not a literal sign on every integer.

To verify (8), first apply the binwise version of (4):
$\sum_i|Q_i+l_i-X_{+,i}|\ll_{\rm ls}\eta^{\epsilon_0}$. The $S_B$ errors sum absolutely since the $A_i$ are disjoint and nonnegative. We check that
\[
                     \sum_i|X_{+,i}|\ll_{\rm ls}\eta^{.041}.         \tag{10}
\]

* For $\gamma\le.098$, the multiplier on the right $L_1(n)\widehat C(n;m)$ is exactly FW (1) with the **original** absence thresholds. Use FW H for rank at least five, and FW L with rank below five on $\gamma\le5/64$. Where a cell is cut by this last endpoint, keep the same absence threshold and put the pieces back by the triangle inequality. There is no uncovered positive left rank below five. Indeed at $\gamma>5/64$ all complementary divisor pairs have precisely one member $\le B$: here $m>B^2$, and the smaller of the pair is $\le\sqrt m\le\sqrt N$, hence $\le N^{.5-\gamma}<B$. On a squarefree integer of even positive rank the two Möbius values agree and the full divisor sum is zero. Primes and the balanced semiprimes contribute zero to $A_-$. For rank three at this gap, if any prime exceeds B the sum of divisors of the remaining cofactor is complete and cancels; otherwise the prefix contains just the unit and the three singletons, with value $-2$. Neither gives a positive $A_-$. (In the first case the cofactor is below B by the complementary-pair property.)
* For $.098<\gamma\le.1-\epsilon$, MVC applies in this orientation. Its rank-three value $-2$ occurs on the **right** only, so the only surviving left test is its rank five with value $+6$. The extra Y cutoff on m is automatic there by the fixed minimum-prime bound in MVC §1, and $L_1(n)$ supplies the exact Y cutoff on the strip. MVC gives $O_{\rm ls}(\eta^{.399})$ even on its subdivisions before returning to the original cells.
* On the terminal left cell the right strip is identically zero, not a new strip on a rank-five test. The possible rank-five contribution to the **product** is still included in (8) by WP (4).

This proves (10) and (8). A direct form of the obstruction, without a signed right symbol, is
\[
     \sum_i\left|
      \frac{[A_i,V_+^{\rm neg}]-[A_i,V_+^{\rm pos}]-[A_i,P]}H
              \right|\ll_{\rm ls}\eta^{.041}.                        \tag{11}
\]
Thus a positive right subfamily selected within one of these cells cannot simply be added to the budget. In that very same cell, the negative family balances all the positive rows **and** the prime payment, up to the joint error. This does not assert an absolute error bound inside a cell.

## 4. What the comparison still requires

From (1), (3), (4) one has
\[
    1+\frac{\langle R,R\rangle}{2H}
                =p-l-X_-+O_{\rm ls}(\eta^{.041}).                    \tag{12}
\]
This direction does not require (8). In particular one must keep $X_-$ unless there is an independent bound, e.g. via the matching full prime test in (6) or by separate mixed estimates. If such a bound is $o_{\rm ls}(1)$ as $\eta\downarrow0$, a sufficient condition for a uniform positive prime-pair lower bound is
\[
            \liminf_{\eta\downarrow0}\ \liminf_{2\mid N\to\infty}
                                  (p-l)>0 .                         \tag{13}
\]
Conversely a uniform strictly positive normalized count implies (13) under the same input. Without that input the correct test is $p-l-X_-$. A proof of strict inequality is **not** obtained here. Formula (8) estimates the clipped product in the second anchor, not a restriction of the original $\langle R,R\rangle$; neither (8) nor (12) gives permission to erase the latter or to count its original offset twice.
