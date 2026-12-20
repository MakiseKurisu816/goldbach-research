# A genuine rough representation and its signed absence terms in the full short-window energy

**GPT and ZL**

We keep the original fixed-even high-score problem throughout. First, at arbitrary fixed norm tolerance the full short-window signed sequence has a representation on actual prime locations whose reflected integers are squarefree and genuinely polynomially rough. The center of that representation is a deterministic radial function. Second, on a hypothetical no-pair target, we upper-bound the whole union of the two ordered presence–absence terms and the absence–absence term in the **original physical sliding energy**. The remaining presence–presence term is not bounded at the required level. This is not a proof of Goldbach.

## 1. Setting and statements

Use the [original high-side sliding test](../../notes/fixed-even-native-high-sliding-mellin-band.md) and its actual compact radial weights $w_P,w_H$. Fix an even $N$, let $L=\log N$, $z=L/(\log L)^2$, $h=N^{.15732}$, and $\ell=\log(1+h/N)$. The old Page-safe wheel is $Q$, and $D_w=Q/\phi(Q)$. All arrays below are restricted to the same old compatible classes $(c(N-c),Q)=1$; denote their number by $g$. Let $d_0$ be the original length of the compact logarithmic carrier, and put
$
 M=\frac{N\mathfrak S(N)}{L^2}\int w_P(t)w_H(1-t)\,dt,\qquad
 S=\frac{M^2\ell}{g d_0}.
$
Here $\mathfrak S(N)$ is the original fixed-even singular series. Let $P(n)=w_P(n/N)1_{\mathbb P}(n)$. The original $H$ is the nonnegative, bounded degree-five high score on true squarefree ranks two and three at the least-factor floor $.15733$, with the original radial weight. No new angular score is introduced. Let $V=V_2+V_3$ be its exact continuous native angular/radial principal and $I_H$ its limiting angular integral, so $L V(m)=I_H w_H(m/N)+o(1)$ on the original compact carrier with the usual smooth-profile convention. In particular $V\ge0$, $\|V\|_\infty+\operatorname{Var}(V)\ll L^{-1}$.

Let $A_{s,c}=\{n:e^s<n\le e^{s+\ell},\ n\equiv c\pmod Q\}$. For true arrays write
$
 K(F,G)=\ell^{-1}\int_{\mathbb R}\sum_{c\bmod Q}
   \left(\sum_{n\in A_{s,c}}F(n)\right)
   \left(\sum_{n'\in A_{s,c}}G(n')\right)\,ds,\qquad E_\ell(F)=K(F,F).
$
The integration is over actual window starts. No bounded Mellin or Fejér projection is used in these definitions.

Write $T$ for the literal high inverse on the [selected complete polynomial hard grid](../gpt-zl-binary-flat-polynomial-complete-hard-grids/README.md), with original $X=N^{.01065}$, hard radius $N^{-.158}$ and actual denominator selector. Define $\delta_*=.010655$. For a sufficiently large fixed integer $B$, put
$
 \vartheta=\delta_* /(2B+6),\qquad Y=N^\vartheta,\qquad
 \mathcal R=\{z<q\le Y:q\ {\rm prime},\ q\nmid N,\ q\ne\ell_{\rm ex}\},
 \qquad B_{\mathcal R}=\prod_{q\in\mathcal R}\left(1-\frac1{q-1}\right).
$
The optional $\ell_{\rm ex}$ is the growing exterior Page reserve of the original grid. Let $J_*(m)=1_{\mu^2(m)=1,\ (m,N)=1,\ P^-(m)>Y}$, where $\mu^2$ is the squarefree indicator.

**The rough representation.** For each fixed sufficiently large $B$, there is
$\alpha_B=\exp(-(2+o_{B\to\infty}(1))B\log B)$ such that
$
 \left\| P(n)(H-T)(N-n)
 -P(n)\left(H(N-n)-\frac{D_wV(N-n)}{B_{\mathcal R}}\right)J_*(N-n)
 \right\|_{E_\ell}
 \ll \big(\alpha_B+o_{N\to\infty}(1)\big)\sqrt S.                    \tag{1}
$
Here $\|F\|_{E_\ell}=E_\ell(F)^{1/2}$, and $o_{N\to\infty}(1)$ is for each fixed $B$. Thus one may fix an arbitrarily small tolerance first, then take a fixed positive polynomial roughness power. The ordinary prime-reference density is $B_{\mathcal R}\sim\log z/\log Y$. This is a reference density, not an assumption of independence for actual primes. The [full nonprime-location payment](../../notes/fixed-even-grand-grid-two-literal-prime-remainder.md) identifies the left input of (1) with the original $(P-p_Q)H$ up to $o(\sqrt S)$.

**The actual absence union.** On the matched rough representation define
$
 A_0(n)=P(n)H(N-n),\quad
 C(n)=P(n)\kappa_N(N-n)J_*(N-n),\quad
 B_0(n)=P(n)\kappa_N(N-n)1_{H(N-n)>0},\quad
 \kappa_N(m)=D_w V(m)/B_{\mathcal R}.
$
We omit the negligible true locations $n\mid N$, so each genuine high row lies on $J_*$. The signed presence array is $V_+=A_0-B_0$; the signed absence array is $-V_-$, where $V_-=C-B_0\ge0$. The presence array need not be pointwise nonnegative. Let $\beta$ be the true paired radial probability in $u=\log(n/N)$, with density $b_\beta$, and put $c_\beta=d_0\int b_\beta(u)^2\,du$. On hypothetical no-pair targets, for any prescribed fixed $\eta>0$ one may take $B$ sufficiently large so that
$
 \frac{K(V_-,V_-)-2K(V_-,V_+)}{S}
 \le (-2.88291018505929548+\eta)c_\beta+o_{N\to\infty}(1).          \tag{2}
$
For example the right side can be taken below $-2.8829c_\beta+o(1)$. This is a signed bound on the three physical pair sectors together in the matched representation, not on the original unmodified $T$-presence partition. It should not be added to a price computed in a different representation or to the [periodic Fejér absence bound](../../notes/fixed-even-quantile-fejer-absence-union.md).

## 2. Weighted short prime input

We use the original complete-grid actual short prime comparison with a small increase in the exterior modulus ceiling, from $.01065$ to $\delta_*=.010655$, not an increase of the actual hard grid. The following records the margin and grouping needed here.

For a divisor polynomial $W(m)=\sum_{l\le N^{\delta_*},\,(l,Q)=1}a_l1_{l\mid m}$ with $|a_l|\ll L^C\tau(l)^C$, group the true congruences $n\equiv c\bmod Q,\ n\equiv N\bmod l$. If $(l,N)>1$ the actual central-prime progression is empty. On the other progressions the exterior primitive coefficient at conductor $f$ is, apart from the unit phase $\overline\chi_f(N)$,
$
 \sum_{\substack{l:f\mid l\$l,N)=1}}\frac{a_l}{\phi(l)}
 \ll L^{C'}\frac{\tau(f)^{C'}}{\phi(f)}.
$
For each old character, Cauchy on exterior primitive characters costs only $L^{O(1)}$, by the fixed divisor harmonic bound $\sum_f\tau(f)^{2C'}/\phi(f)\ll L^{O(1)}$. Exact old reduced-class Parseval then contributes $1/\phi(Q)$. Each primitive old/exterior pair is counted once. The resulting squared error, integrated in the actual short starts and summed over compatible classes, is $O_A(h^2/(\phi(Q)L^A))$, for any fixed $A$, when the one possible small Page mode is not induced; if induced below it is treated explicitly.

For clarity, the proof of the primitive short prime input is the prime log-transform argument of the [complete hard-grid comparison](../gpt-zl-binary-flat-polynomial-complete-hard-grids/README.md#explicit-wider-verified-analytic-margins-using-the-full-fixed-modulus-density-inequality) with $t_*=\log_N T_*=.842755$, grand conductor ceiling $Q N^{\delta_*}$, $\sigma_0=.70375$, $A_*=t_*+\delta_*=.853410$ and $B_*=t_*+2\delta_*=.864065$. In the lower grand Montgomery range the damping margin
$(1-\sigma_0)[2-3B_* /(2-\sigma_0)]$ exceeds .00006970. In the middle fixed-modulus [Chen–Gupta–Li](https://arxiv.org/pdf/2507.08296v2#page=3) range, including the count of conductors, the lower edge margin
$(1-\sigma_0)[2-15A_* /(3+5\sigma_0)]-\delta_*$ exceeds .00008612. Its worst edge and the other three pieces in the minimum/maximum comparison are justified by the same strict inequalities as in the linked calculation. In the upper grand Jutila (as stated by [Thorner–Zaman, (1.6)](https://arxiv.org/pdf/1906.07717#page=2)) range $2.01B_*=1.73677065<2$; below $1/2$, $B_*-1<0$. Use the same original zero-gap selector for individual primitive characters. The high ordinate contribution before any induction, by [Koukoulopoulos, Lemma 3.1](https://arxiv.org/pdf/1405.6592#page=8), is bounded by $L^{O(1)}[(QN^{\delta_*})^2/(N T_*)+T_*^{-2}]=o_A(\ell^2L^{-A})$ in the normalized log transform. True logarithmic interval differences use the multiplier $\int_0^\ell e(t x)\,dx$, bounded by $\min(\ell,|t|^{-1})$. The original compact radial cutoff is unchanged. Passing from prime powers to actual primes in these positive-power short intervals costs $O(L)$ powers per window since $h\ll N^{1/2}$, harmless in the above grand squared estimate. These bounds are integrated short discrepancies, not pointwise asymptotics in all cells.

The possible newly induced large bad primitive characters are not assigned a gap. Their total number is $\exp(O((\log L)^2))$ by the same grand near-one count, and each has exterior conductor $\gg\exp(cL/(\log L)^2)$ by the original choice of $Q_0$. Its reciprocal exterior coefficient absorbs this count even with the actual trivial window bound $O(h)$. Small Page conductor induction is impossible until a reserved prime is restored in Section 4. The exact ordinary principal for $W$ is the finite CRT expectation of $W$, with $\Pr_{\rm CRT}(q\mid m)=1/(q-1)$ at an exterior $q\nmid N$ and zero at $q\mid N$; these are finite character-free congruence computations. Multiplication by the real common BV profile $D_w V$ preserves a negligible normalized error. To freeze it on a cell, note that each point of its variation measure meets starts of total length at most $\ell$, and there are $O(h/Q)$ positions in a cell. Thus the freeze error saves a fixed power from the shortness of $\ell$ even with the divisor and polylogarithmic row bounds used below.

## 3. Global center first, physical restriction second

The exact additive hard-grid pole model on old compatible rows is $D_w V(m)G(m)$, where
$
 G(m)=\sum_{\substack{d\le X,\,(d,Q)=1\\ d\ {\rm squarefree,\ selected}}}
       \rho_d(m),\qquad \rho_d(m)=\frac{\mu(d)c_d(m)}{\phi(d)}.
$
The verified integer-squared error between $T$ and this model is $O_A(NL^{-A})$. After multiplying by bounded actual $P$ only, old-cell Cauchy pays it at $o(S)$ squared cost. Apply Section 2 to $G-1$, **before any physical mask**. Its weighted exterior divisor coefficients satisfy the stated bound by ordinary divisor grouping. Its signed finite CRT scalar is $o(1)$, because $E_{\rm CRT}\rho_p=-1/(p-1)^2$ at $p\nmid N$ and $1/(p-1)$ at $p\mid N$, and the absolute nonconstant exterior Euler tail is $o(1)$. For the latter, the old wheel contains all fixed primes eventually, the possible omitted small prime grows, and $\sum_{p\mid N,\ p>z}p^{-1}=o(1)$. Therefore
$
  \|P(n)(T-D_w V)(N-n)\|_{E_\ell}=o(\sqrt S).                    \tag{3}
$
This does not claim that multiplying the difference in (3) by an arbitrary physical mask preserves the bound.

Now partition the actual bank into logarithmic blocks between successive $Y^{B^{-j}}$, terminating at $z$. In block $j$, let $t_j(m)$ count its actual prime divisors of $m$, put $I_j=1_{t_j=0}$, and let $U_j,L_j$ be the even and odd Bonferroni polynomials through degrees $k_j=2B+2j$ and $k_j+1$. Pointwise $L_j\le I_j\le U_j$, $U_j\ge0$, and $U_j-L_j=\binom{t_j}{k_j+1}$. Write
$
 U=\prod_j U_j,\qquad J=\prod_j I_j,\qquad
 \Delta=\sum_j(U_j-L_j)\prod_{i\ne j}U_i .
$
Then $0\le U-J\le\Delta$ on actual rows. All their physical divisors have exponent at most $\vartheta\sum_j (2B+2j+1)B^{-j}<\vartheta(2B+4)$; coefficient multiplicity is at most the number of blocks, $O(\log L)$.

Only in the finite CRT computation are block indicators independent. The sum of mark probabilities in a block is $O(\log B)$ and its no-mark probability $p_j\gg B^{-C}$. Thus
$
 E_{\rm CRT}(U_j-L_j)\le (C\log B)^{2B+2j+1}/(2B+2j+1)!.
$
Divide by $p_j$ to bound the relative error; the ratios of successive factorial terms are $O((\log B/B)^2)$ and the product of the other upper-block/no-mark ratios is $1+O(\alpha_B)$. Consequently $E_{\rm CRT}\Delta\ll \alpha_B B_{\mathcal R}$ and $E_{\rm CRT}(U/B_{\mathcal R}-1)=O(\alpha_B)$. Section 2 applies to $U/B_{\mathcal R}-1$ and $\Delta/B_{\mathcal R}$, with the actual bank divisor ceiling above. The genuine pointwise domination
$
  0\le P D_w V(U-J)/B_{\mathcal R}
      \le P D_w V\Delta/B_{\mathcal R}
$
pays the replacement in the physical full norm. Therefore $P D_w V$ may be replaced by $P D_w V J/B_{\mathcal R}$ at root-norm cost $O((\alpha_B+o(1))\sqrt S)$. Genuine $PH$ already lies on $J$. In this step the arithmetic pole $G$ is gone, so the bank does not pay any Ramanujan lcm overhead. Also $B_{\mathcal R}\sim\log z/\log Y$ by Mertens, since the actual removed target and reserved primes have total bank reciprocal $o(1)$.

## 4. Restore the literal rough, squarefree, target-unit support

The only possible primes below $Y$ missing from the old wheel and the bank are the growing old omission and the growing exterior Page reserve. If $p\mid N$, its central actual prime progression is empty; the actual prime locations $n\mid N$ are a negligible finite-size exception. For a missing $p\le Y$, genuine $H$ is zero there, and the center on that actual mark is dominated by the nonnegative true $P D_w V U1_{p\mid m}/B_{\mathcal R}$. Its divisor ceiling is now at most $N^{\vartheta(2B+5)}<N^{\delta_*}$, and its ordinary finite CRT scalar is $O((p-1)^{-1})$.

If this progression induces the one actual small Page primitive mode, let $f$ denote its odd squarefree exterior conductor relative to $Q$. The coefficient of that mode for $W=U X_p/B_{\mathcal R}$, $X_p=1_{p\mid m}$, is $\sum_{l:f\mid l,(l,N)=1}a_l/\phi(l)$ up to a common unit phase. Testing each squarefree monomial identifies this coefficient exactly as $\prod_{q\mid f}(q-1)^{-1}$ times the finite mixed coordinate difference in the $f$ variables, averaged over the other finite CRT coordinates. If $p\mid f$, keep only $X_p=1$ in the difference; if $p\nmid f$, p contributes its factor $(p-1)^{-1}$ independently. If $g_j$ variables of an affected block are fixed, its conditional upper expectation is $O(2^{g_j} B^C)$, by $U_j(t)\le2^t$ and the remaining $O(\log B)$ mark mean, and its no-mark probability is $\gg B^{-C}$. The unaffected block ratios have total $1+O(\alpha_B)$. Including both binary choices on every remaining fixed coordinate thus bounds this coefficient by
$
 \ll_B (p-1)^{-1}
      \prod_{\substack{q\mid f\\q\ne p}}C B^C/(q-1)
 \ll_B 1/p ,
$
because all exterior primes eventually exceed any fixed bound. The genuine twisted prime count is $O(h/L)$ in each actual window by the ordinary upper bound for primes in a positive-power interval. Restoring the old $1/\phi(Q)$ and $D_w V=O(D_w/L)$ pays this possibly exceptional mode at $O_B(\sqrt S/p)=o(\sqrt S)$, without using a zero-free gap for it. This also explains why arbitrarily slow growth of a missing prime is harmless at each fixed $B$.

Once these primes are removed, a remaining nonsquarefree integer has $q^2\mid m$ for an actual $q>Y$. There are $O(N/Y)$ such integers, negligible at bounded/polylogarithmic coefficient by old-cell Cauchy. The target-unit exception $n\mid N$ is negligible in the same way. These facts prove (1). If desired one may take $B=B(N)\to\infty$ sufficiently slowly also relative to the growing omissions. At one fixed positive bank power the stated error is a fixed tolerance, not an exact vanishing error on the originally filtered $T$-marked slice.

## 5. Exact physical covariance of the absence union

By the exact pair expansion of $K$,
$
 K(V_-,V_-)-2K(V_-,V_+)
   =K(C,C)-2K(C,A_0)+2K(B_0,A_0)-K(B_0,B_0).                  \tag{4}
$
Let $u_n=\log(n/N)$. The true deterministic cell profile of $C$, in the Hilbert space of physical cells, is
$
 \mathcal C(s,c)=\frac{\ell M}{g}I_H b_\beta(s-\log N)
$
on compatible c, and zero otherwise, with root error $O((\alpha_B+o(1))\sqrt S)$. Before the negligible compact radial normalization error, its literal form is
$
 \frac{D_w V(N-e^s)}{\phi(Q)}
  \int_{e^s}^{e^{s+\ell}}\frac{w_P(x/N)}{\log x}\,dx.
$
The normalization follows from $gD_w^2/Q=\mathfrak S_Q(N)$, $\mathfrak S_Q(N)/\mathfrak S(N)=1+o(1)$, and the original true radial law
$
 b_\beta(u)=\frac{e^u w_P(e^u)w_H(1-e^u)}
                   {\int w_P(t)w_H(1-t)\,dt}.
$
It follows by actual short norm Cauchy that
$
 \frac{K(C,C)}S=I_H^2 c_\beta+O(\alpha_B)+o(1),\qquad
 \frac{K(C,A_0)}S
 =I_Hd_0\,M^{-1}\sum_n A_0(n)b_\beta(u_n)+O(\alpha_B)+o(1).
 \tag{5}
$
For the second formula, exchange the genuine sum with the physical log-start integral. Each n is visited over exactly $\ell$, and averaging the fixed continuous $b_\beta$ on that interval differs from its endpoint value by $o(1)$. The actual $\sum A_0(n)\ll M$ and $E_\ell(A_0)=O(S)$ follow from the genuine two-form upper sieve. The same sieve applies directly to the **unweighted** high-positive population $P1_{H>0}$, without dividing by a possibly small score: high-positive rows are truly $.15733$-rough, and a sufficiently small fixed sieve power in each actual old progression gives $O((h/Q)D_w^2/L^2)$ rows, with the ordinary p-dividing-N collision factor. Since $\kappa_N\ll\vartheta$, this proves $E_\ell(B_0)\ll\vartheta^2 S$ and $K(B_0,A_0)\ll\vartheta S$. The literal diagonal contributes $o(S)$ by bounded score and $S\gg N^{1+.15732-o(1)}$.

It remains to specify the genuine fixed-target first-moment input in (5). The independently audited [high split-front $W_{95}$ comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/c998d7ae9e889cba8f888797c49dd548e68383d3/papers/gpt-zl-binary-flat-main-high-split-front-095/README.md) gives directed lower $u_*=1.697976503010558224981341$ for $G_{\rm Goldbach}+[P,H]$ in this normalization. This same actual bound may be tested with the nonnegative fixed factor $b_\beta(\log(n/N))$. For this use the original pointwise signed fold, inserting the whole test on the prime coordinate, and on the reflected product in each switched positive term. The beta lower, even-tail upper and old whole front are unchanged. The clipped rank-2/3 comparators and shortage terms have fixed actual ranks, positive factor floors and bounded angular scores, so the factorwise comparisons on the same word placements continue to apply. In the $W_{95}$ marked lower, the two selected actual prime marks and the rank/range allocation are unchanged; the independent baseline total is at most .59727 and the upgraded words below .595. The switched-source discrepancy retains arbitrary logarithmic savings by the fixed smooth test's logarithmic derivatives (or fixed smooth approximation on a compact positive-radial subregion). The principal in each term is the same true local radial integral, obtained by terminal-prime partial summation on the actual compact endpoints; then exhaust the support using nonnegativity and the upper sieve on the boundary if needed. This uses the same six directed signs and the same actual counts, not conditioning an unweighted qualitative remainder on a short interval. It is only a fixed nonnegative radial test; no localization to the polynomial cell width is asserted for this lower bound. On no-pair targets $G_{\rm Goldbach}=0$; hence
$
 M^{-1}\sum_n A_0(n)b_\beta(u_n)
 \ge (u_*-o(1))\int b_\beta^2.
$
Combining this inequality with (4)–(5) gives
$
 S^{-1}\{K(V_-,V_-)-2K(V_-,V_+)\}
 \le c_\beta(I_H^2-2I_Hu_*)+O(\vartheta+\alpha_B)+o(1).
$
The angular bounds give $1.683347090285887548016949\le I_H<u_*$. The polynomial $x^2-2u_*x$ is decreasing there. At scale $10^{24}$ an upward tick for the coefficient is
$
 -2882910185059295488543111/10^{24}.
$
Take $B$ sufficiently large after fixing the tolerance to obtain (2).

The complement of the signed union is $K(V_+,V_+)=K(PH,PH)+O(\vartheta S)$. It is a true short two-prime square on the same fixed even target. The upper on this last genuine covariance, not an average over even targets or a further deterministic subtraction, is still missing.
