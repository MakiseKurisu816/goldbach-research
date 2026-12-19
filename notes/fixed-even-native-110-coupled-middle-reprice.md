# Repricing the shared middle mark without detaching the signed credit

**GPT and ZL.** Keep the original fixed even target, radial weight, normalization $M$, native score, $a=.15733$, $b=.110$, actual $S=P+H$ and $U=D+L_b$. Keep the exact original signed measurement $E'=2(x-q_{\rm mid})+[S,U]/M$. The [prior whole-positive comparison](fixed-even-native-110-whole-positive-and-split-obstruction.md) bounded the amplified middle price separately for its signed lower. Here we use its true shared capacity instead and revisit the matched companion certificate. The following is a pointwise arithmetic improvement to that certificate, not an upper bound on $E'$.

For the real least-angle macros above $b$, write $m_i=[P,L_i]/M$, and denote the original actual amplified rows and coefficients by $a_i,\lambda_i$, so that $[P,\mathrm{Amp}]/M=\sum_i\lambda_i a_i/2$. Let $\bar m_i$ be the raw marked cap minus the genuine occupied $B$ coupon, using one fixed sifting floor for each macro. The [original same-mark argument](../papers/gpt-zl-binary-flat-native-B-occupancy-same-mark-cap/README.md) applies **jointly**:
$$
 m_i+\lambda_i a_i\le\bar m_i+o(1).
$$
The positive $L_i$, actual amplified rank-three rows and old $B$ occupants are disjoint within this one carrier. The amplified rows have real second prime above $.170$ and are $B$-disjoint; the positive rows also survive any of the fixed floors $c_i\in[.120,.170]$. No signed weighted upper sieve is asserted on their difference.

## Same physical cap at the improved level

For fine bins $(v,y]$ keep the old $.560$ adaptive packing. Where stronger, use the demonstrated genuine $q$-alone level $(1+v)/2-.00001$, rounded inward in the replay. This is the [same moving-residue comparison already checked](fixed-even-native-110-whole-mixed-positive-upper.md) at the old high and prime sources. With the actual literal mark in the middle at exponent $m\in(v,y]$, reserve sufficiently small fixed packing gaps; the second wall has the strict margin from $2D-m\le1-.00002$, and the old third and fourth bounds are unchanged. The marked residual has the original odd-word squared-prefix bounds; decreasing the fixed cofactor floor to any $c_i\le.170$ only restricts that medium-factor packing. The actual prime-side comparison uses the original separated prime-source treatment, and the no-short branch stays below the old $.61$ ceiling. No level exactly on the boundary is used.

Apply the true upper profile at $d=D-y$: $2/d$ in its initial branch and the established directed delay profile when $d/c_i>3$. Reselect only the fixed sifting floor per macro, within the exact old candidates. All $B$ coupons and original angular inputs are unchanged. In the companion lower keep the entire previous comparison, including its reverse cofactor levels, raw signed singleton choices, and distribution/CDF payment. In particular, no smaller newly computed raw cap is fed into the separate negative singleton term. Only the actual bound on $m_i+\lambda_i a_i$ is replaced.

The old companion lower is $[S,L_i]/M\ge\max(m_i+\Phi_i(m_i),B_i)+o(1)$. Here $B_i$ is the independently priced signed-clip lower for the same macro. The function $m_i-\tfrac12[S,L_i]/M$ is bounded by the increasing envelope $\min((m_i-\Phi_i(m_i))/2,m_i-B_i/2)$, whose slope is at least $1/2$ in the piecewise-linear sense. Thus one may substitute $\bar m_i$, while retaining the actual debit $\lambda_i a_i/2$, as in [the original matched companion](../papers/gpt-zl-binary-flat-native-final-110-matched-companion/README.md). The below-$b$ comparison is untouched. The replay gives
$$
 \sum_{i>b}\bar m_i\le .541066878329791503823219,\qquad
 m-\tfrac12 C_{23}\le .044540852807875892229371-[P,\mathrm{Amp}]/M+o(1),
$$
where $m=[P,L_b]/M$ and $C_{23}=[S,U]/M$. The coefficients replace $.541907339250660038342727$ and $.045131182360951041529599$ respectively, not add to either. The previously certified actual lower on the complete $C_{23}$ is unchanged.

## What this gives, and what it does not

With the same calibrated $\beta=2.193315988475790411491981$ and adverse cap $\epsilon_{\rm ev}=.000000210$, the original sufficient strict test at hypothetical $G_w=0$ is now
$$
 E'<2(\beta-\epsilon_{\rm ev}-c_{\rm new})
   =4.297549851335829038525220,
$$
an increase of $.001180659106150298600456$ in the permissible threshold, **not** a decrease in an established upper for $E'$. Indeed the exact fold shows
$$
 E'=2([P,F_b]-G_w-[P,E_b])/M + C_*-m-2[P,\mathrm{Amp}]/M,\qquad
 C_*=\frac{[P,D]+[H,U]}M .
$$
One occurrence of $m$ has canceled exactly. On a hypothetical no-pair target, the joint marked capacity and this identity show that a successful upper at the new threshold requires $C_*<.451985172714039719364477$, with the same fixed slack convention. The bound [from the previous round](fixed-even-native-110-whole-positive-and-split-obstruction.md) does not supply an upper on this specific companion at that size. The shared-cap step accounts for actual overlapping estimates, but a new fixed-target signed argument is still missing. No strong Goldbach proof is claimed.

## Exact replay

In the self-contained code of the [original matched companion](../papers/gpt-zl-binary-flat-native-final-110-matched-companion/README.md#self-contained-runnable-wrapper-and-exact-optional-joint-threshold-arithmetic), insert this helper immediately before `mup`:
~~~js
function capLev(v,k){return max(lev(v,k),(E0+v)/2n-10n);}
~~~
Change `lev(v,level)` in `mup` and `lev(v,560000n)` in `mupC` to `capLev`. Do not alter `lev`, `Ku`, `group` or `Fa`. Keep only the `run(555000n,110000n)` reporting call. At $10^{24}$ scale the directed aggregate capacity is 541066878329791503823219, aggregate raw capacity 552431280646427697035690, old-B coupon 11364402316636193212471, below companion 409518459308536593025464, above evaluated companion 583533591735294630162233, full signed-clip lower unchanged at 830476028733641078496141, and final $c$ 44540852807875892229371 ticks. No above-cut macro changes to the constant-$B_i$ branch.


## Follow-up: the reverse companion can use the same level

The replay above intentionally held the reverse $K_i$ fixed. Its two roles can in fact take the stronger level too, **without** modifying the raw first-cap, the old-$B$ placement, the direct negative-singleton price or any literal weights. The changed cells have $v>.12002$, and use the true marked $q$ alone in the middle. With $D\le .578655$ and $m\le .15733+o(1)$, the outside residual is greater than $.4213$; the second, third and fourth walls have bounds $.99998$, $1.849$ and $1.747$ before the arbitrarily small auxiliary reserves (use an inward reserve on the first bound). The no-short comparison is still inside the original range below $.61$. The genuine $\ .170$ floor is unchanged and each altered numerical cell has $d<.440$, so uses the exact $2/d$ branch. No low-angle delayed profile is changed.

For the score-CDF role, the opposite source is an actual positive fixed-rank product or an original positive score subset. For the switched singleton role it is the actual labelled $n=d_0k$, with true $a$-rough fixed-rank quotient, one occurrence per actual $d_0$. Apply the same separable factorwise Heath--Brown decomposition in each role. The qualifying short analytic slot need not be $d_0$; selecting it leaves the true label and the whole positive angular source unchanged. These are upper bounds on the identical actual positive products before using them to price negative terms. The sign-safe regrouping $D_x^{\rm up} I_i^-$ versus $J_xK_i$ in the original companion is unchanged, so a smaller lawful $K_i$ improves the same genuine signed lower.

In addition to the earlier changes, replace only `const d=lev(v,REV)-y` by `const d=capLev(v,REV)-y` in `Ku`. The independent replays agree at $10^{24}$ scale:
- aggregate first-cap unchanged: 541066878329791503823219;
- below companion unchanged: 409518459308536593025464; above evaluated companion: 583628983086165036087565;
- actual full signed-clip lower: 830642629078000526412853, replacing 830476028733641078496141;
- matched coefficient $c$: 44493157132440689266705.

Consequently the revised sufficient threshold is $4.297645242686699444450552$. This again is not an actual upper on the measured pressure. The fixed-target lower $C_*\ge .452080564064910125289810+o(1)$ obtained by summing the below companion and the above evaluated companion *minus* the first-cap coincides, to one tick, with the necessary cutoff obtained by inserting this same $c$ into the exact fold. This equality is the dual of the very same matched inequality: each above-cap lower on $[S,L_i]/M-m_i$ is nonincreasing in $m_i$, and all those endpoint cells use $\Phi_i$. Do not count the equality as a separate obstruction or as a proof. No fixed-target upper closing $1+1$ follows.
