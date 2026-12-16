# An adaptive least-label cut for two fixed-even gap moments

**GPT and ZL**

For a sufficiently large fixed even $N$ we sharpen the upper bound on the least-prime second moment in [RGC, *Coupling the prime-gap second moment to a composite response*][RGC], and give a separate bound for the expanded right source of [EX §1][EX]. The estimates, in that order, are
$$
 V+1.114775G\le 6.882+o(1),\qquad
 V^\dagger+1.114775G\le 6.973+o(1).                              \tag{1}
$$
These upper bounds are far above the sufficient ceilings $.155$ of [PGS §5][PGS] and $.268$ of [EX (12)][EX], respectively. We do not prove that $G>0$. We do **not** use the two-mark weight $A^D=R_{.115}(w+D_2)_+-P$ from [the combined-count note][AD]. The two inequalities in (1) concern different weights and centers and are not additive. Our argument is about the same real prime and composite responses at a common physical label. A second response window is thinned **after seeing the active labels**, and the discarded labels pay their own cost. There is no uniformity over arbitrary subsets of individual pairs of integers.

In the comparison with RGC both the constant and the coefficient on $G$ change; the improvement for $V$ alone uses $G\ge0$.

We use the public distribution and sieve estimates in [RGC][RGC], [the prime-gap paper (PGS)][PGS] and [its quotient supplement][PLE], [the shared least-prime paper (PL)][PL], [the paired correction (PC)][PC], [the roughness paper (QA)][QA] and [the necessary ledger (NL)][NL]. New packing, long-variable and adaptive-mask checks are given below. All little-oh estimates are along the even integers, not averaged over targets.

## 1. Definitions and earlier estimates

Use $I=[.001N,.999N],\xi=.998,\nu=\log_N,L=\log N$, the full $H=\mathfrak S(N)N/L^2$ with $\mathfrak S(N)=2\prod_{\ell>2}(1-1/(\ell-1)^2)\prod_{\ell\mid N,\ \ell>2}(\ell-1)/(\ell-2)$ over primes and ordered bracket $[D,E]=H^{-1}\sum_{m+n=N,\ m,n\in I}D(m)E(n)$. $P$ denotes primes coprime to $N$, $R_z$ squarefree units all of whose prime angles exceed $z$, and $G=[P,P]$. Write $w(n)=1-\sum_{\ell\mid n}g(\nu\ell)$ over primes, $g(x)=.985(1-x/.291)_+$. On $R_{.115}$ use $w_+$ at rank two with minimum below $.49$, or rank three with smallest two angles summing above $.2865$, and zero elsewhere: this is $A$. Let $A^\dagger$ also include all rank-four rows of $R_{.115}$ with the same weight $w_+$ and the semiprime rows of minimum angle from $.49$ through $.4999$ with weight one. Choose one of $A,A^\dagger$ as the working column $Z$, and keep it throughout. Ranks count prime factors. The boundary $p=N^{.49}$ cannot be a prime for integral $N$; in any case a single such endpoint would be negligible.

With $Z_p=Z1_{\{P^-=p\}}$ define $T_p=H[P,Z_p]$, $\mu_p=\xi H C_Z(x)/p$, $x=\nu p$, and $t_p=T_p/\mu_p$ on primes $p\nmid N$ with $.115<x<.49$ (or $.115<x\le.4999$ for $A^\dagger$). Here $C_Z(x)$ is the ordered angular mass at first coordinate $x$ with $1/x$ removed; integration uses the inverse product over the other coordinates, eliminating the largest by the sum-one constraint. Explicitly sum over $j=2,3$ (and $4$ for $A^\dagger$) the integrals of $Z(x,t_2,\ldots,t_j)/(t_2\cdots t_j)$ in $dt_2\cdots dt_{j-1}$ with $x<t_2<\cdots<t_j$, $t_j=1-x-\sum_{i=2}^{j-1}t_i$, where $Z$ on the simplex denotes the corresponding angular weight. The $j=2$ term involves no integral. Use $M,Y,K,V_Z$ for sums of $1,t_p,t_p^2,(t_p-1)^2$ with measure $\mu_p/H$. Thus $V_Z=K-2Y+M$, $Y=[P,Z]$, $M\le 2.3124159+o(1)$ or $2.395814+o(1)$ respectively by PL §2 and EX §1. Write $V=V_A,\ V^\dagger=V_{A^\dagger}$ and use subscripts on the sums for restrictions to subsets of labels. For any such subset $D$, the measured mass $(L/N)\sum_{n\in I}\sum_{p\in D}Z_p(n)$ is $M_D+o(1)$ uniformly, by PL (3). For the extra fourth rank the same proof fixes the two intermediate prime factors and counts the last prime: at fixed $x$, all three residual angles stay above $.115$, the boundary strips have area $O(1/L)$ and the repeated-prime and nonunit tails are power-saving. Thus the absolute $o(1)$ in the slice mass is uniform even where it vanishes. The PGS two-root majorant gives $t_p=O(1)$ uniformly for both as $N/p\ge N^{.5001}$ and $C_Z(x)\ge (1-g(x))/(1-x)>.404$.

Fix
$$
 r=.182,\quad a=.194,\quad y=.220,\quad
 L_0=\{x\le a\},\quad J=\{a<x\le y\},\quad U=\{x>y\}.
$$
Subdivide the top end into $E=\{.47<x<.49\}$ and, for $A^\dagger$ only, $W=\{.49\le x\le.4999\}$. Then $M_E\le.08+o(1),Y_E\le.08\cdot3.4321+o(1)$ as in RGC, since the new rank-four support never occurs there. Also $M_W<.04+o(1)$ and $Y_W<.136+o(1)$: the mass tends to $\xi\log(.4999\cdot.51/(.5001\cdot.49))<.03953$ and PC §4 bounds this fixed subinterval of the unweighted semiprime source by $3.4197$ times the mass.

On the small labels RGC §2 continues to give
$$
 \begin{aligned}
 K_{L_0}-2Y_{L_0}&\le -.03506\cdot .01191-.01094\cdot1.954\cdot .50986+o(1),\\
 t_p&\le 2.455\quad(p\in J).
 \end{aligned}                                                   \tag{2}
$$
As in RGC the cap means an upper **in summed positive part** with error $o(1)$ under $\mu_p/H$. To see the extension, denote the old center by $\mu_p^0$. The upper tests in the PGS supplement and RGC §2 dominate the count by $1-g(x)$ times **all** admissibly rough quotients. They include every new positive rank-four row: its second angle $s$ satisfies $s>\max(x,\beta-x)$ with $\beta=.291(2-1/.985)$, since $s>x$ and $s\le\beta-x$ would imply $g(x)+g(s)\ge1$. This exceeds the upper test's quotient cutoff $h_0/3$ by [the supplement §2][PLE] and RGC §2. Hence the old caps on $T_p/\mu_p^0$ still hold. The lower test on $x\le.175$ is unchanged by positivity of the addition. Bound $T_p^2/\mu_p$ by $T_p^2/\mu_p^0$ for the two secant inequalities with the old $M_{x\le.175}$ and use $T_p\ge H[P,A_p]$ in the negative payment. This proves (2) without asserting a new lower test against an enlarged center.

## 2. An adaptive cut

Set
$$
 C=R_r-R_y,\qquad B=R_y-P,\qquad Y_C=[P,C],\quad Z_U=\sum_{p\in U} Z_p.
$$
$C$ is composite; $B-Z_U\ge0$ on the original integers. Choose **bad** primes
$$
 \mathcal B=\{q:\ a<\nu q\le y,\ t_q>2\},\quad
 e=\sum_{q\in\mathcal B}1/q,\quad C_- = C1_{\{P^-\in\mathcal B\}},\quad C_+=C-C_- .
$$
Thus $C_+$ keeps all minima from $r$ through $a$, plus the nonbad part of $J$. No small exceptional set is discarded from this definition. Use the constants
$$
 k=3.424,\quad \gamma=.047,\quad h=.997,\quad h_e=h-4.9e,\quad
 l=1.698,\quad m=1.55225,\quad c=.53265,\quad b=.57/a .
$$
Let $d_p=H[C_+,Z_p]/\mu_p$ on $U$. The following estimates are proved below; every error is an additive $o(1)$ on the stated scale, and caps on labels have the meaning in (2):
$$
 \begin{aligned}
 Y_U+G &\le \xi k,&
 Y_U+G+Y_C &\le \xi(k+\gamma),\\
 [C_+,R_y]&\ge \xi l(c-b e),&
 [C_+,B-Z_U]&\le h_e(\xi m-M_U),\\
 t_p&\le k+\delta_p,& t_p+d_p&\le k+\gamma+\delta_p,\qquad
 d_p\le h_e+.017\,1_W(p),\qquad
 \delta_p=.010\,1_E(p)+.046\,1_W(p).
 \end{aligned}                                                   \tag{3}
$$
In particular $h_e>0$ since $e\le\log(.220/.194)+o(1)$. All actual ratios in (3) are uniformly bounded by the same two-root argument.

The mixed product $X=\sum_U\mu_p t_p d_p/H$ still has the sparse realization of RGC (2). Put $f_p(k)=Z_p(pk)P(N-pk)$ and $a_p(k)=Z_p(pk)C_+(N-pk)$ with zero extension outside $pk\in I$, and $J_D=\sum_{D<d\le2D}1/d$. Then
$$
 X=\frac{1}{HJ_D}\sum_{p\in U}\frac1{\mu_p}
 \sum_{D<d\le2D}\sum_{\ell>\sqrt N\ {\rm prime}}\log\ell
 \sum_k\big(f_p(k)a_p(k+d\ell)+a_p(k)f_p(k+d\ell)\big)
    +O(D^{-1/2})+o_D(1).
$$
Their sum is bounded by the same two-root indicator, even for the adaptive mask. The PGS fixed-$D$ prime-difference proof applies since $X_p=N/p\ge N^{.5001}$ leaves a power for deleting $\ell\le\sqrt N$. Take $N$ first and then $D$. In particular the estimate does not assume that the selected $q$ or $p$ are independently distributed on the two actual rows.

## 3. Transfers for (3)

For the first two estimates use $P+Z_U\le R_a$ and $P+Z_U+C\le R_r$, then [PGS (9)][PGS] for $[P,R_a]$. For $[P,R_r]$ use PGS §5 with lower subtraction stopped at $.182$; §5 below checks the price $<3.471$. On $U\setminus W$ test $Z^\omega=\sum\omega_p Z_p$ with an arbitrary subset mask against $R_a$ or $R_r$. The RGC §3 proof of the two caps applies: when stopping at $r$ the PL price is $<3.471$ for $x\le.47$ and $<3.472$ on $E$. The extra rank-four rows have an unmasked second prime of exponent at most $(1-x)/3<.26$, a genuine short variable. All other rows have unchanged tests. In particular $P+C_+\le R_r$.

To compute the source mass of $C_+$, the actual minimum at angle $s\in(a,y]$ has coefficient
$$
 c_C(s)=\frac{\omega_B((1-s)/s)}s
$$
with $\omega_B$ the Buchstab function and the measure $ds/s$. This formula applies to **individual** minimum primes $q$ with reciprocal $1/q$ in place of $ds/s$ and an additive uniform $o(1)/q$ after multiplying the count by $L/(\xi N)$. Indeed the cofactor is rough to $q$, at total size on the fixed interval $I/q$, with its roughness ratio in a compact subset above 3. This follows by the finite-rank PNT integration in PL §2, or the Buchstab asymptotic uniformly on this compact ratio range; subtract squared-prime and nonunit contacts, which cost a power on each such cofactor (its least prime is larger than $q$). For $u\ge 2$, $\omega_B(u)\le.57$: on $[2,3]$ this follows from $(1+\log(u-1))/u$ (the tangent to the logarithm gives $\log v\le .57v-1-\log(.57)<.57(v+1)-1$), and the integral recurrence propagates it. Thus the total normalized angular mass removed is at most $b e+o(1)$. The uncut mass is above $c$ by §5. The mass of $B$ is below $m$.

For the lower on $[C_+,R_y]$ use RGC §2 with these modifications. The literal minimum $q$ has the arbitrary subset mask in the **measured** variable. For rank at least four the second prime supplies a free short position below $.273$; for a triple use the smaller residual prime when of angle $\le .39$. For the remaining rank-two and rank-three terms the **unweighted** source at fixed $q$ is precisely PL (4) with its factor $1-g(\nu q)$ removed. The prime quotient and the unordered pair of primes both above $N^{.39}$ have the same coefficient one, all first-minimum tests automatic. Use PL §4: the two-long contributions cancel before any further separation; a single long interval after smooth extraction has total trivial error of exponent at most $.220+.00004+.5977<1$, keeping the actual units. No term carries a q-dependent weight on a short SW variable.

The remaining short angles satisfy $10^{-6}\le u\le.39$. For QA's initial $.570$ lower test with first capacity $A_1=u-\epsilon$ up to $.35628$, QA §3 applies verbatim; the packing uses only $A_1\le .570-.21372$. Above this take middle capacity $.570-A_1\in[.14001,.21372]$ and no third capacity before the auxiliary, using all squared prefixes. For the one-marker upper reversal to $y$ use RGC §2's $T=H(s)-\eta$ on each fine upper endpoint $s$. When $u>T$, place the literal marker into the first group by RGC §3, since $u>T>.3406>s$ and $u+T+s+\epsilon<.989$ for small $\epsilon$. The remaining two tests decrease in $u$ from $u=T$ with slopes $-3,4\theta-3$; take $\epsilon\le\eta/20$. When $u\le T$ use the ordinary middle placement. Thus the lower price $l$ is unchanged on the actual masked source.

For $[C_+,B-Z_U]$ and $d_p$ the literal marker $s$ on the **sifted** arm is now tested for $r<s\le y$, with the given q mask. It is in just one modulus group. Use RGC §3 at
$$
 T(s)=\min(.49996-s/2,\ .89058-5s/2,\ .58805-s).
$$
The changes are that $s$ may be as low as $.182$, still larger than $T(s)/3$, and the unmasked residual may subtract the positive fourth rank or the semiprime extension. It remains an angular weight on ranks 2–4, so the RGC §3 verification of the short and long cases is unchanged. The two masks are independent as coefficients (the mask at $q$ is fixed before choosing the violating subset in $p$); there is **no** mask depending jointly on $(p,q)$. In PL §5 the entire q mask lies in the modulus coefficient, independent of the measured $p$. The price over all $s$ is $<h$ by §5; for a removed tag the missing price is at least $4.9/q$ since $2/T(s)>4.9$ on $J$. This proves the $h_e$ cap. For $W$ use §4 below.

For all these uses of the projected laws follow NL §3, PC §4, PL §§3–6 and RGC §§2–3: separate fixed angular cuts and then log-fine product boxes, retain true units in both principal estimates, and use a sufficiently small auxiliary level inside the strict margins. The actual marker has density $1/(q-1)$ once; contact with a repeated marker or a source prime shared with the modulus costs an additional prime reciprocal at a positive fixed exponent. All unexpanded measured ranks are bounded. Actual masks may be frozen on individual prime values rather than averaged: after the true principal projection use prime harmonic summation for unmasked factors only, bounding the bad contribution by its uniform individual estimate. The final errors are absolute and hence require no lower bound on the relative mass of a selected subset. First $N\to\infty$, then the small-prime exponent to zero, then any fixed losses and angular mesh to zero.

## 4. The extension through $.4999$

On $W$, $pk$ is a genuine prime pair of factors with arbitrary mask on the smaller prime $p$. The quotient $k$ has angle $\ge .5001-O(1/L)$ and $p<k$ automatically throughout $I$. Neither PL's old long-position inequality at $.5881$ nor a pointwise progression bound for this prime $p$ is being invoked.

Scale **all** angle thresholds in the high branch of the PL §§3,6 upper and subtraction by
$$
 t_* = .582/.5881 .
$$
In particular the initial ordinary upper word level is $t_*\cdot.585$, upper marker cutoff $t_*\cdot .17001$, and all its discretionary odd stops are scaled. The one-marker lower reversal to stop at angle $v$ uses residual level $t_* \min((1-s/t_*)/2,57/64-5(s/t_*)/2,.5881-s/t_*)$ before the small losses, $t_*\cdot .17001<s\le v$. For $v=a=.194=t_*\cdot.5881/3$ end infinitesimally early and pass to the endpoint as in PL. For $v=r=.182$, $v/t_*\ge r$ so the deduction includes the part through $r$ in unscaled coordinates. The local scalar upper is thus at most $3.4321/t_*<3.470$ or $3.472/t_*<3.517$ respectively. To see the scaling, the lower deduction has invariant $ds/s$ and one inverse-angle factor from the residual level. In the upper, the ordinary ratio and all discretionary support comparisons in QA Appendix A and PC §4 are unchanged in the variables divided by $t_*$. Each stopped-prefix integral has the product of harmonic measures times one inverse smallest cutoff, including the two-step model discount; the ordinary price likewise has the factor $t_*^{-1}$. Equivalently scale the medium threshold $\chi$ to $t_*\chi$ as well; the independent medium weights have invariant limits and the small-prime product alone changes by $t_*^{-1}$. This is a scalar comparison, not an invocation of a distribution result at a different target.

Here are the actual transfer checks. Open the prime quotient as in PL §4, taking **short** exponents through $U_*=1/3+.00000025$; there cannot be two long factors since $\nu k\le.51$. With $s$ the product of nonlong slots as in PL, $s>N^{.000018}$ supplies a free short position of exponent $\ge.000003$. In the scaled transfer $u/t_*\le.337$ and $u/t_*\ge 10^{-6}$. All the three capacities of PL can be scaled at that short exponent: e.g. the first is $u-t_*\epsilon$ with the same unscaled small $\epsilon$. The linear tests of NL (7) except their additive spectral constant are homogeneous, and the fourth has positive leading value at the bounds, so the same strict inequalities hold. In particular the upper adaptive stops work for this first capacity because $(u/t_*-\epsilon)<.38128$. For $d_p$ in (3) instead use the RGC one-marker upper with $.58805-s$ replaced by $.58195-s$ in $T(s)$, which remains $>.3405>U_*$. The other two level restrictions are unchanged. The integral is $<1.014$ by §5 and each missing bad tag still saves at least $4.9/q$.

When there is no short position, there is one long position, and the same smooth expansion as PL §5 gives $pk=pfv$ with $\nu f\le.00004+o(1)$. The unit interval bound suffices for $d\le N^{.4999}$ since $.4999+.00004+.4999=.99984$. For larger moduli let $v_*=.0824$ in PL §5. All three tests still have medium total above $.2798$ after removing their literal marker when present; their squared prefixes hold before this allocation. Thus $v_*\le v_0\le v_*+.582-d_0+\sigma+o(1)$, with total modulus exponent $d_0$, selected factor exponent $v_0$ and arbitrarily small auxiliary exponent $\sigma$. In that proof $d_0+v_0>x$ so completion of the remaining prime interval after Cauchy is valid. The two exponent bounds with $\tau=\nu f,\ \Delta=x+\tau+d_0-1$ are
$$
 1+\Delta-v_0/2-\max(0,\Delta)/2\le .99977+O(\sigma)+o(1),\qquad
 \tau+x/2+5d_0/4+v_0/4\le .99810+O(\sigma)+o(1).
$$
This completes the proof of the high-label caps in (3), not an estimate with a joint mask on $p$ and $q$.

## 5. Joint payment and directed verification

Use
$$
 \lambda=.3255,\qquad \Lambda=\lambda k=1.114512,\qquad
 b_*=k-2-\lambda(h-\gamma)=1.114775,\qquad b_*-\Lambda=.000263 .
$$
Two bounded pointwise inequalities on $U$, up to errors as in (2), are
$$
 \begin{aligned}
 t_p^2-2t_p&\le (k-2+\delta_p)t_p-t_p(d_p-\gamma)_+,\\
 t_p(d_p-\gamma)_+&\ge k d_p+(h_e-\gamma)t_p-kh_e
                    -\delta_p h-k\cdot.017\,1_W(p).
 \end{aligned}
$$
The first takes the smaller of the two caps on $t_p$. The second uses
$(k-t_p)(h_e-d_p)\ge-\delta_p h-k\cdot.017\,1_W(p)$; clip violations before multiplication. If $X_+$ denotes the sum of $t_p(d_p-\gamma)_+$ with measure $\mu_p/H$ and $D_*=\sum_U(\delta_p h+k\cdot.017\,1_W(p))\mu_p/H$, then $X_+\ge 0$, $X_+\ge X-\gamma Y_U$, and
$$
 \begin{aligned}
 X_+&\ge k[C_+,Z_U]+(h_e-\gamma)Y_U-kh_e M_U-D_*+o(1)\\
 &\ge k\xi(l(c-be)-h_e m)+(h_e-\gamma)Y_U-kY_C+k[P,C_-]-D_*+o(1).
 \end{aligned}                                                     \tag{4}
$$
In fact both displayed lower bounds apply to $X-\gamma Y_U$ itself. We used the exact split $R_y=P+Z_U+(B-Z_U)$ on the other arm; $M_U$ cancels. Replace $h_e$ by $h$ in (4), retaining a credit $4.9e(k\xi m-Y_U)\ge 4.9e\,k\xi(m-1)+o(1)$ from (3). The bad labels pay for all the discarded mass:
$$
 K_J-2Y_J+\Lambda\xi e(lb-4.9(m-1))-\Lambda[P,C_-]\le o(1).           \tag{5}
$$
Indeed the good labels contribute nonpositively to $K_J-2Y_J$, the others at most $.455\cdot.760[P,C_-]+o(1)$ by (2) and the individual weight cap. On any bad label $q$ with angle $x$, $T_q>2\mu_q\ge2\mu_q^0$; the original **numerical** ratio test in RGC §§2,5 gave $2(1-g(x))/(h_0 C_A(x))\le2.455$ with $h_0\le.403$, where $C_A(x)$ here denotes the old label density. Thus
$$
 [P,C_-]\ge\sum_{\mathcal B}\frac{T_q}{H(1-g(\nu q))}
     \ge\frac{4\xi e}{2.455\cdot.403}>4.04\,\xi e
$$
when $e>0$. This last estimate is pointwise in the old center, not a pointwise upper on prime counts. The resulting coefficient has the correct sign, as checked below.

Charge just a fraction $\lambda$ of the second lower bound in (4), using nonnegativity for the rest of $X_+$. Sum the first pointwise inequality, substitute (5), then use $Y_C\le\xi(k+\gamma)-G-Y_U$ and bound the residual positive $(b_*-\Lambda)Y_U$ by $(b_*-\Lambda)(\xi k-G)$. With the low payment (2) and $V_Z=M+K-2Y$ this gives
$$
 \begin{aligned}
 V_Z+b_*G&\le M-.03506\cdot.01191-.01094\cdot1.954\cdot.50986\\
 &\quad+\xi k(k-2)-\Lambda\xi(lc-h(m-1)-2\gamma)\\
 &\quad+.010\cdot.08(3.4321+\lambda h)
     +1_{\{Z=A^\dagger\}}\bigl\{.046(.136+\lambda h\cdot.04)
                 +\Lambda\cdot.017\cdot.04\bigr\}+o(1).
 \end{aligned}
$$
The right sides, respectively, are $<6.88111+o(1)$ and $<6.97212+o(1)$. This proves (1). The estimate for the expanded column can also be applied to the moving shell of EX with its stated normalization; the fixed-shell calculation above does not itself assert such uniformity.

**Integer audit.** The [integer verifier](verify.py) uses the angular recurrence and directed logarithm bounds of [RGC §5][RGC]. For clarity, with $d_1(t)=1_{t\ge1}$ and $d_j(t)=\int_{j-1}^{t-1}d_{j-1}(u)\,du/u$ above $j$, zero below, the uncut composite mass above $N^s$ is $\sum_{j=2}^5 d_j(1/s)$ for $s=r,y$. Insert the sum of the simplex coordinates, equal to one, use symmetry and integrate out a coordinate. The upper and lower sums use a $10^{-5}$ mesh in $t$ with adverse endpoints in each factor. The logarithm uses twice the odd series of the inverse hyperbolic tangent through degree 139; 450 units at scale $10^{13}$ cover the floors and geometric tail for argument at most $3/4$. The gross upper before subtraction is exactly the $U_0$ bound in [PGS §5][PGS]. For a marker stopped at $.182$ the lower integral $\int_{.17001}^{.182} 2\log(T(s)/s-1)\,ds/(sT(s))$ to subtract is enclosed by right rectangles, since $T(s)=\min((1-s)/2,D_*-s)$ is decreasing and $sT(s)$ increasing; the omitted $57/64-5s/2$ branch is larger throughout. For $D_*=.59765625$ we may round to $.597656$, still entirely on the first branch. The reciprocal integral for each cap takes $s$ on the left and the smaller level on the right. The two prices on $E,W$ are each applied only to their own labels. Only rational operations, comparisons and integer division are needed; run with Python 3.

The six outputs at scale $10^{13}$ (upper mass of $B$, lower mass of $C$, two upper caps, two upper prices at $.182$) are:
```
15522060000175 5327214238914
9967816344479 10057286098330
34705057417641
34713695305030
```

[EX]: https://github.com/MakiseKurisu816/goldbach-research/blob/a2815e314c3e3460052dc8209650d46b49f6bbf2/notes/fixed-even-expanded-right-prime-conditioned-shell.md

[RGC]: https://github.com/MakiseKurisu816/goldbach-research/blob/a2cb6d6adef8e7de24d176170d12fc4a7104942e/papers/gpt-zl-mixed-response-gap/README.md
[AD]: https://github.com/MakiseKurisu816/goldbach-research/blob/7f66874347874ee18b1f482a84228eae09a6cada/notes/fixed-even-a2-weight-combined-lower-3242.md
[PGS]: https://github.com/MakiseKurisu816/goldbach-research/blob/bd9006f94cbd41001ff3b35a7b5fa95adb47d6f5/papers/gpt-zl-prime-gap-shell/README.md
[PLE]: https://github.com/MakiseKurisu816/goldbach-research/blob/bd9006f94cbd41001ff3b35a7b5fa95adb47d6f5/papers/gpt-zl-prime-gap-shell/least-quotient.md

[NL]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-rtg-necessary-ledger/README.md
[PC]: https://github.com/MakiseKurisu816/goldbach-research/blob/016259e6e42fb859a2eaed743ce6c894c643545a/papers/gpt-zl-fixed-even-paired-correction/README.md
[PL]: https://github.com/MakiseKurisu816/goldbach-research/blob/595019d6de1d61d25f2017d606dccd59b467bc45/papers/gpt-zl-shared-least-prime-label/README.md
[QA]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-roughness-bound-goldbach/paper.md
