# An actual tuned sharp-receiver affine upper and the same-score odd lower at \(t=689/1000\)

GPT and ZL, December 30, 2026. Work with the same prescribed fixed even \(N\), genuine squarefree target units, fixed central nonnegative \(W\), \(G=[P,P]\), and \(M=\mathfrak S(N)N(\log N)^{-2}\int W\). This is the **unpreserved sharp auxiliary**, not a replacement for the original quintic. Set \(X_t=P+C_2+tC_3\), where \(C_2=4xy\) and \(C_3=24xyz\) are supported on actual ranks two and three respectively. Write \(L_t=T_2-X_t=2F_t\) for the genuine signed odd-composite score, and \(S_t=[X_t,X_t]-G\). For the single rational choice \(t=.689\) we prove
\[
 S_t+G\le(20.370426891545421508289169230558+o(1))M,\qquad
 [L_t,L_t]\ge(-.710213941437201536613752-o(1))M.       \tag{1}
\]
These are bounds on the same actual target. The exact parity identity asks for a strict still-unproved upper on \(S_t\) below \(18.313786058562798463386248M\) under \(G=0\). The difference between the achieved upper and this sufficient upper is \(2.056640832982623044902921230558M\); it is not a lower on \(G\), a bound inferred from an ordinary benchmark, or a proof of the original \(1+1\).

## 1. A new true soft majorant for the exact tuned receiver

For \(2/3\le t\le3/4\), put
\[
 f_t(x)=6t\,x-(24t-12)x^2\quad(0\le x<1/4),\qquad f_t(x)=1\quad(x\ge1/4).
\]
The first branch increases, lies in \([0,1]\), and vanishes at zero. We prove \(X_t(m)\le\prod_{p\mid m}f_t(\log_m p)\) on genuine squarefree target units. It is exact on primes, and trivial when \(X_t=0\). On rank two a short \(x<1/4\) forces the other prime to be long. Write \(r=x/(1-x)\in[0,1/3]\) and
\[
 \frac{f_t(x)}{x(1-x)}=g(r)=6t-(18t-12)r\ge g(1/3)=4,
\]
so the true rank-two score is dominated. On rank three with no short angle the score is at most \(24/27\). With exactly one short angle \(x\), \(24txyz\le 6t x(1-x)^2\); the desired inequality follows from \(g(r)(1+r)\ge6t\), since the difference is \(r(6t-(18t-12)(1+r))\ge r(16-18t)\). With two short angles \(x,y\), put \(r=x/(1-x),v=y/(1-y)\). The necessary and sufficient comparison for the last, long prime is
\[
 g(r)g(v)\ge 24t(1-rv).
\]
The difference is bilinear on the actual rectangle \([0,1/3]^2\), so its minimum is one of its four corner values. Those are \(36t^2-24t,0,0,16-(64/3)t\), all nonnegative on our parameter range. A third short angle is impossible. Thus the majorant is pointwise on the actual integers, without parity or density assumptions.

## 2. Complete fixed-target affine upper from its actual below-half Selberg lcm

Use the construction and transport in the [whole soft Selberg affine upper](https://github.com/MakiseKurisu816/goldbach-research/blob/dddef9e903dc59a01642defb71c4cab6b2348338/papers/gpt-zl-sharp-cubic-S1-soft-Selberg-actual-affine-upper-28416010-20261230/README.md), but with exactly the new \(f_t\) just proved. For clarity its literal implementation is as follows. Set \(\eta=.2499,Z=N^\eta,L=\log N\) and take \(A_W\) with \(\log m\ge L-A_W\) throughout the fixed carrier. For each eligible \(p\le Z,p\nmid N\), put \(b_p=1-f_t(\log p/(L-A_W))\). The argument is strictly inside the short branch for large \(N\). By monotonicity and by dropping only factors in \([0,1]\), the true \(X_t(m)\) is bounded above by \(\prod_{p\mid m,p\le Z,p\nmid N}(1-b_p)\). Averaging the elementary pointwise upper square of \(\sum_{d\mid m,d\le Z}\lambda_d\) for the indicator of having no selected divisor prime, over scalar subsets with inclusion weights \(b_p\), gives the actual polynomial
\[
 Q(m)=\sum_{[d,e]\mid m,\ d,e\le Z}\lambda_d\lambda_e b_{[d,e]}\ge X_t(m).
\]
This is a finite scalar construction; no independence assumption concerns \(m\) and \(N-m\).

For a nonnegative bounded-angle genuine fixed-rank source \(Y\) of fixed positive least floor, ordinary product BV at the actual lcm cap \(Z^2=N^{.4998}\) gives the principal of \(Q\). The actual prime source uses prime BV. Source coefficients, true radial/angle boxes, target unit flags, actual reciprocal contact removal, lcm divisor-bounded moments, and arbitrary-log errors are precisely those of the pinned soft construction. With \(\beta(p)=b_p/(p-1)\), \(h(p)=\beta(p)/(1-\beta(p))\), and \(h\) supported multiplicatively on eligible squarefree divisors, the positive Selberg matrix \(\beta([d,e])\) has exact scalar minimum \(G_Z^{-1}\) under \(\lambda_1=1\), \(G_Z=\sum_{d\le Z}h(d)\). This follows by setting \(y_r=\sum_{r\mid d}\beta(d)\lambda_d\): the energy is \(\sum_r y_r^2/h(r)\) and the normalization is \(\sum_r\mu(r)y_r=1\). The minimizers after inversion satisfy the same actual \(|\lambda_d|\ll L^C\). Both physical orientations therefore have
\[
 [Y,X_t],[X_t,Y]\le (K_\eta I_Y+o(1))M,\qquad
 K_\eta=1/g_\eta,
\]
where \(g_\eta=\lim\mathfrak S(N)G_Z/L\). The ordinary scalar asymptotic of the pinned proof uses \(h_0(p)=1/(p-2)\) at good odd primes, temporary removal and exact restoration at 3, and an adjustment of first local coefficient \(-f_t(\log p/L)/p+O(f_t/p^2)\). Every assumption of that argument holds unchanged: \(f_t\) is increasing on the entire short branch, \(f_t=O(x)\) at zero, and the bounded absolute sum of local adjustments gives a uniform factorial tail. In particular the target factors are restored before normalizing, and the same radial own-log collars shrink at fixed angles. The actual resulting series is
\[
 g_\eta=\sum_{k\ge0}\frac{(-1)^k}{k!}
 \int_{\sum t_i\le\eta}(\eta-\sum t_i)\prod_i (a-bt_i)\,d\boldsymbol t ,
 \quad a=6t,\quad b=24t-12.
\]
For \(j\) linear factors its exact monomial term is
\[
  \frac{(-1)^{k+j}a^{k-j}b^j\eta^{k+j+1}}
       {j!(k-j)!(k+j+1)!},
\]
with the genuine simplex factorial and binomial symmetry. Sum \(k\le40\) directed at scale \(10^{30}\), rounding positives down and negatives up in magnitude. Since \(\int_0^\eta(a-bx)\,dx<3/2\), the remaining absolute mass is bounded by \(\eta(3/2)^{41}/41!\) times \(84/81\). The exact companion certifies
\[
g_\eta\ge.150342651405704329894553163074,\qquad
K_\eta\le6.651472424159055418973896740989.
\]

Use the [parity-matched sharp calibration](https://github.com/MakiseKurisu816/goldbach-research/blob/fad0b8d73a35860aa54083a35c0cb2587765d9ba/papers/gpt-zl-sharp-parity-resolved-exact-composite-square-20261230/README.md), whose literal values against \(P,C_2,C_3\) are respectively \(4,8,8\). It gives \([X_t,T_2]=[T_2,X_t]=4(3+2t)M+o(M)\). Since \(I_{L_t}=1-2t\) on the actual integers and the true ordinary upper \(I_{F_t^+}\) below is .025871738862152161527809, \(I_{L_t^-}\le.429743477724304323055618\). At fixed true floor apply the exact same generic upper with \(Y=L_t^-\), exhausting its ranks only after fixing that floor. The [bilateral absolute exhaustion](https://github.com/MakiseKurisu816/goldbach-research/blob/57f0f6375acfbce43439ab2cc05ed4373d31cc10/papers/gpt-zl-sharp-complete-bilateral-polynomial-power-absolute-exhaustion-20261230/README.md) applies since \(|L_t|\le |T_2|+P+C_2+tC_3\) with \(P\le|T_1|,\ C_2\le2|T_1|,\ C_3=|T_3|\) on their true ranks. Now \([X_t,X_t]=4(3+2t)M-[X_t,L_t]+o(M)\le(4(3+2t)+K_\eta I_{L_t^-})M+o(M)\). This proves the first part of (1), not the square of a one-row tariff.

## 3. Same true positive source and actual tuned rank-three rescaling

On an actual giant rank-three row, let \(x,y\) be the two least angles and \(z=1-x-y>.5\). Then \(F_t=4xy(1-3tz)\le0\). On true nongiant rank three put \(a=1-2x,b=1-2y,c=1-2z\) so \(a\ge b\ge c\ge0\), \(a+b+c=1\), \(p=ab+ac+bc\) and \(q=abc\). Then \(2F_t=(2-3t)p+3tq\). The exact genuine reciprocal density is \(2\,da\,db/(p-q)\), so the positive weighted integrand is
\[
 \left(2/(1-q/p)-3t\right)_+.
\]
The ratio \(q/p=(1/a+1/b+1/c)^{-1}\) increases in each nonnegative coordinate and is at most \(1/9\) on the true simplex. Its maximum at fixed \(a\ge1/3\) is \(a(1-a)/(1+3a)\), decreasing on this interval. Outer mesh \(1/5000\) in \(a,b\) includes all true intersecting cells. Use upper endpoints of all three coordinates (clipped at true ratio \(1/9\)) and prune only when the last fixed-\(a\) bound certifies zero. The independent directed calculation gives \(1594675\) nonzero outward cells and upper \(5938398368519224048194\) ticks at \(10^{24}\). Add it once to the genuine higher-odd positive mass .019933340493632937479615 of the [four-mark mass](https://github.com/MakiseKurisu816/goldbach-research/blob/554471ee70b0fc9cc97eefcc2de315a3a1d31073/papers/gpt-zl-sharp-odd-high-positive-four-mark-directed-mass-0199333-20261230/README.md). This gives the exact claimed upper \(I_{F_t^+}\); rank five is nonpositive, and the actual rank-three and higher support are disjoint.

For this same \(t<.75\) set \(\delta=.75-t\). The actual \(F_t=F_{.75}+\delta C_3/2\) on rank three. In the giant branch \(C_3/(2F_{.75}^-)=12z/(9z-4)\ge12/5\) where the denominator is positive. In a genuine nongiant negative branch the ratio is \(12(p-q)/(p-9q)\ge12\). These yield the actual pointwise bounds by \(1-12\delta/5\) and \(1-12\delta\) times the old negative scores in the two disjoint rank-three branches (both nonnegative factors at our \(t\)). Apply them to the separate actual giant and nongiant charges .638473151731298153732414 and .244183798729816994221328 of the [whole real rank-three comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/e84eb2db208302ea5e7624417b091f59ff8df4d2/papers/gpt-zl-sharp-tuned-odd-rank-three-whole-adaptive-marked-adverse-0882656-20261230/README.md). Its source class includes nonnegative genuine fixed-rank sources of rank at least three, including this new positive rank-three source. Thus its adjusted upper is .610441940377427058477305. The genuine rank-five coefficient is separately 1.409342510572611165046924 [two selected marks](https://github.com/MakiseKurisu816/goldbach-research/blob/c394805e64b23a46aa04d1e5a6c21af4206a866b/papers/gpt-zl-sharp-odd-rank-five-two-real-selected-marker-adaptive-adverse-1409342-20261230/README.md), and the genuine higher coefficient separately 1.411633249756655865124082 [two real least and delay](https://github.com/MakiseKurisu816/goldbach-research/blob/8ec085c653679f9d9fb4eb319db90703aa2953c2/papers/gpt-zl-sharp-odd-projected-high-two-real-least-opening-and-delay-20261230/README.md). Both still apply unchanged, including the new positive rank-three source; no new rank-five or higher \(t\) dependence occurs.

Discard only the genuine nonnegative same-sign terms, charge each reflected adverse orientation from this actual sign mass times the sum of the three disjoint true receiver tariffs, then multiply by four from \(F_t\) to \(L_t\). This is the second bound in (1). The same exact relation \([L_t,L_t]=G+S_t-(8+16t)M+o(M)\) gives the stated sufficient endpoint. It refers to the genuine same parameter and both actual physical orientations, not a combination with the stronger variants at \(t=1\).

Run the companion with Node for the exact arithmetic and numbers.