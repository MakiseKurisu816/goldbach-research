# Rarity of a literal near-half divisor pays the entire prime-facing small-factor branch

GPT and ZL · 1 January 2027. Continue [the real arithmetic inverse-largest quadratic upper](fixed-even-native-prime-facing-quadratic-boundary-20261231.md), [the exact angular \(H^1\) quadratic identity](fixed-even-angular-quadratic-energy-boundary-mark-20261231.md), and the [previous singleton macro budgets](fixed-even-giant-macro-finite-floor-positive-budget-20270101.md). There is a simpler and stronger route than estimating every macro shape: the genuine support of the remaining smooth half collar is itself sparse in the appropriate angular carrier. The short interior can also be bounded absolutely by a small derivative energy, so the proof does not require importing a signed short-bank credit.

Let \(N\) be even, \(L=\log N\), \(z=e^{\sqrt L}\), \(W\) a fixed nonnegative smooth weight supported in a compact central interval, \(M=\mathfrak S(N)N\int W/L^2\). Keep true squarefree target-unit native rough rows \(n,N-n\), with least primes \(>z\). Write
\[
 A(n)=\sum_{d\mid n}\mu(d)(1-2\log_n d)_+,\qquad E(n)=A(n)-P(n),
\]
where \(P\) is the actual prime indicator. All relevant brackets below are genuine fixed-target counts, not a distribution assumption for the divisors or primes.

**Theorem 1 (absolute full small-factor deletion).** There is an absolute \(d_0>0\), for example \(d_0=1/100\), such that for every sufficiently small fixed \(\delta>0\),
\[
 \sum_{\substack{n,\;z<P^-(n)\le N^\delta}}
      W(n/N)P(N-n)|E(n)|
    \ll_W M\delta^{d_0}+o_W(M).
\]
The native squarefree, unit and central restrictions above remain in force. In particular for any moving \(\delta=\delta(N)\downarrow0\) with \(\delta\ge L^{-1/2}\), the left side is \(o(M)\). The proof controls all physical ranks and permits more than one prime below \(N^\delta\). It only uses uniqueness of the **actual least prime** on a squarefree row; it does not require the other primes to exceed the same upper tag threshold. By reflection the result also holds with the prime-facing arm reversed and the weight reflected.

This improves the previously unpaid prime-facing part of the [bilateral signed fixed-floor deletion](fixed-even-hard-score-exponential-signed-floor-20261231.md). The older literal giant macro debit bounds remain valid as alternative selected bounds; they are unnecessary for the entire small-factor arm in the present asymptotic parameter regime. They are not additional credits on top of this estimate.

## 1. Pure positive angular rarity, no arithmetic sign assumption

For total \(v\) in a fixed compact subinterval of \((0,\infty)\) use the finite-floor angular intensity \(I_{v,\eta}\), the restriction to shapes \(x_i\ge\eta,\ \sum x_i=v\) of the symmetric reciprocal measure in the earlier exact model identity. Let \(k\) be rank and \(m=\max_i x_i\). For any fixed \(z_1>0\), the rank-weighted positive reciprocal convolution measure is
\[
 P_{\eta,z_1}=\exp_*(z_1\,1_{t\ge\eta}dt/t)
                =\delta_0+J_{\eta,z_1}(t)\,dt
\]
(on bounded total angles, all convolutions are finite in rank). Its density at \(v>0\) is \(I_{v,\eta}(z_1^k)\). Assigning the total angle to a marked label cancels that label's reciprocal weight, giving the exact positive size-bias equation
\[
 vJ_{\eta,z_1}(v)=z_1 P_{\eta,z_1}([0,v-\eta])
 \le z_1\exp\!\left(z_1\int_\eta^v dt/t\right).
\]
Hence uniformly on \(v>0\) with \(v\ge\eta\),
\[
 J_{\eta,z_1}(v)\le z_1 v^{z_1-1}\eta^{-z_1}.
\]
This elementary estimate also holds when \(\eta\) moves. In particular \(I_{v,\eta}(1)=O(1/\eta)\) and its only possible atom in total angle is at zero.

Let \(v\in[.9,1.1]\) and consider the event \(\mathcal H\) that at least one literal subset of the labels has total in an interval \(\mathcal I\) of length \(O(\eta^\nu)\), with both its total and the complementary total at least .3. Take \(\nu=.97\), \(x=7/5\), \(K=\lfloor x\log(1/\eta)\rfloor\). For \(k>K\), use the positive rank tilt \(z_1=x\) to bound
\[
 I_{v,\eta}(1_{k>K})\le x^{-K}J_{\eta,x}(v)
     \ll \eta^{-1+\gamma_1},\qquad
 \gamma_1=1-x+x\log x>.07.
\]
For \(k\le K\), take \(z_1=x/2=.7<1\) and upper-bound existence by the number of actual subsets in \(\mathcal I\). The rank-weighted count of these subsets has the exact two-color integral
\[
 \int_{\mathcal I}J_{\eta,z_1}(t)J_{\eta,z_1}(v-t)\,dt.
\]
This follows by opening selected and complementary sets with their respective reciprocal factorials; neither is empty on this interval, so there is no zero-angle atom. The density bound makes the integral \(O(\eta^\nu\eta^{-2z_1})\). Unweight the truncated rank by at most \(z_1^{-K}\). The result, relative to \(\eta^{-1}\), gains exponent
\(\gamma_2=1+\nu-2z_1+x\log z_1>.07\) (here \(\gamma_1>.071,\ \gamma_2>.070\), and one can safely take the common exponent \(\gamma_0=.06\)). Thus
\[
 I_{v,\eta}(1_{\mathcal H})\ll \eta^{-1+\gamma_0}.
\]
This is a positive count of subset-support shapes. No signed moment of a prime distribution is used. The same argument for a narrower interval of length \(O(\eta\log^2(1/\eta))\) has even more slack.

We also need the inverse-largest moments introduced by the genuine arithmetic upper. For a fixed integer \(r\ge2\), on \(m\le b_0\le v/(2r)\) the total of all products of \(r\) distinct ordered size marks obeys
\[
 \sum_{i_1,\ldots,i_r\ {\rm distinct}}x_{i_1}\cdots x_{i_r}
    \ge v(v-b_0)\cdots(v-(r-1)b_0)\ge(v/2)^r .
\]
Extract these actual marks: their sizes cancel their reciprocal-intensity factors, and the remaining total is \(\ge v/2\), so its positive density is \(O(1/\eta)\). Enlarging the extracted independent integration region to \([0,b_0]^r\) yields \(I_{v,\eta}(1_{m\le b_0})\ll_r b_0^r/\eta\). Integrating the layer formula for \(m^{-j}\), with \(r>j\), gives
\[
 I_{v,\eta}(m^{-2})+I_{v,\eta}(m^{-4})\ll 1/\eta .
\]
Cauchy therefore implies \(I_{v,\eta}(1_{\mathcal H}m^{-2})\ll \eta^{-1+\gamma_0/2}\).

Finally, for any real \(F\in H^1[0,v]\), its score \(S_F=\sum_{U}(-1)^{|U|}F(\sum_{i\in U}x_i)\) satisfies the exact unrestricted identity \(I_v(S_F^2)=\int_0^v|F'|^2\) of the prior note. The finite roughness floor is a restriction of a positive square, so \(I_{v,\eta}(S_F^2)\le\|F'\|_2^2\). If \(F\) is supported on \(\mathcal I\), then \(S_F=0\) unless \(\mathcal H\) holds. We conclude
\[
 I_{v,\eta}(|S_F|/m)
   \le \sqrt{I_{v,\eta}(S_F^2)I_{v,\eta}(1_{\mathcal H}m^{-2})}
   \ll \|F'\|_2\,\eta^{-1/2+\gamma_0/4}.
\]
Without a support restriction the same Cauchy bound with \(I(m^{-2})\) gives \(\ll\|F'\|_2\eta^{-1/2}\). These are purely angular inequalities; Section 3 is needed to invoke them on the real prime-facing counts.

## 2. Split the entire score of a row with a true least-prime tag

Use numerical dyadic exponent bands \((N^\eta,N^{2\eta}]\), cutting the final band at \(N^\delta\); the bottom endpoint is \(z\), so \(L^{-1/2}\le\eta\le\delta\) up to endpoint conventions. In each retained row let \(p\) be its true least prime in this band and write \(n=pb\). This representation is unique. All prime factors of \(b\) exceed \(p>N^\eta\); some of them may still be in the same exponent band, which causes no problem. Because \(n\asymp N\), \(p\) is strictly smaller than \(n\), so \(b>1\), and \(E(n)=A(n)\). Put \(a=\log_n p=O(\eta)\), \(v=\log_n b=1-a\). The exact score is the finite difference
\[
 E(n)=S_{g_a}(b),\qquad
 g_a(t)=f(t)-f(t+a),\qquad f(t)=(1-2t)_+,
 \quad g_a(t)=2\min(a,(1/2-t)_+).
\]
This is valid regardless of how many other small primes occur in the band.

Choose a smooth monotone gate \(C_\eta(t)\) identically zero up to \(1/2-2\ell\) and one from \(1/2-\ell\) onwards, where \(\ell=\eta^{.97}\), with \(0\le C\le1,\ |C'|\ll1/\ell\). For sufficiently small \(\eta\) the transition lies strictly below \(1/2-a\). Split **the same exact full score** into two terms \(S_{F_s}(b)+S_{F_c}(b)\) with
\[
 F_s=g_a(1-C_\eta)=2a(1-C_\eta),\qquad F_c=g_a C_\eta .
\]
This is not an invocation of a prior short-divisor signed comparison. The derivative norms are
\[
 \|F_s'\|_2^2\ll a^2/\ell,\qquad
 \|F_c'\|_2^2\ll a+a^2/\ell\ll a.
\]
The short score has no support restriction but the first Cauchy bound from Section 1 gives \(I_{v,\eta}(|S_{F_s}|/m)\ll a/\sqrt{\ell\eta}\ll \eta^{.015}\). For the collar, its kernel is supported in \([.5-2\ell,.5]\) (width \(O(\eta^{.97})\)), so the stricter support inequality gives
\[
 I_{v,\eta}(|S_{F_c}|/m)\ll\sqrt a\,\eta^{-1/2+\gamma_0/4}\ll\eta^{.015}.
\]
This treats the **absolute assembled full row** score. In particular no positive part of an individual large-label occurrence is assumed small, and no matching short-bank credit is needed. The width \(\ell\) is a proof parameter for this decomposition; it is not a change to the true hard kernel \(g_a\).

## 3. Transfer the positive upper to the genuine fixed-target prime-facing rows

Here we give explicitly the required uniform arithmetic comparison. Fix the true tag \(p\) (or omit a tag in the later untagged application). In the actual residual \(b\) choose its unique largest prime \(q\), \(m=\log_n q\); write \(n=p D q\) with \(D\) the product of the other residual primes. Since \(q\) is an actual prime and \(N-pDq\) is the actual opposite prime, the elementary two-linear-form upper sieve bounds their weighted count on a radial bin by
\[
 \ll_W \mathfrak S(N)\frac{h N}{pD(mL)^2}
\]
for radial bin width \(h\) a chosen fixed inverse log power. This is exactly the genuine arithmetic upper of [the native quadratic boundary comparison](fixed-even-native-prime-facing-quadratic-boundary-20261231.md); it has a uniform absolute constant because \(q\) has scale at least the native floor \(z=e^{\sqrt L}\), and the correction factor \(\prod_{\ell'\mid pD}(\ell'-1)/(\ell'-2)=1+o(1)\) on the native squarefree rough units. Sieve level and radial subdivision can be chosen as in that proof. Neither primality constraint is modeled by a reciprocal probability. 

For any of the smooth scores here use the positive upper count multiplied by the nonnegative absolute score, then sum the other residual prime labels in ordered arrays with their factorial weights. Freeze the radial bin and all angles on an inverse-log fine mesh. To spell out uniformity, the bottom possible prime logarithm is \(\sqrt L\); on full logarithmic-angle mesh cells above \(e^{.9\sqrt L}\) the reciprocal PNT errors are smaller than any desired inverse power of \(L\) relative to the cell mass. The absolute rough harmonic budget \(H_0\) of all available residual labels is at most \(.5\log L+O(1)\). The original rank tail beyond \(K_B=C_B\log L\) is arbitrary inverse-log-small by the upper sieve and \(\sum_{k>K_B} k^C 4^k H_0^{k-1}/(k-1)!\), choosing \(C_B\) large; the same estimate covers any raw squared or absolute score needed here, since \(|S_F|\le2^k\|F\|_\infty\). When the largest variable is determined by the other labels, its angle is \(\ge v/k\), so perturbations to its denominator cost only polynomial log factors on retained ranks. The ordering-wall collar is controlled as in the earlier arithmetic comparison by fixing all but one of its participating angles.

For the retained ranks the functions \(F_s,F_c\) are uniformly Lipschitz with derivatives \(O(1)\); their dependence on the actual tag angle \(a\) is bounded in Lipschitz norm for values (and the gate is fixed in each band). Thus freezing the finitely many subset-sum arguments costs at most \(O(k2^k\Delta)\) on mesh width \(\Delta=L^{-D_0}\). Summing these errors with the reciprocal harmonic factorial budgets costs an arbitrary inverse log power. If one explicitly compares the subset-support indicator instead, enlarge the support interval by \(O(k\Delta)\) on every mesh box meeting it; we can avoid any such discontinuity by comparing the actual Lipschitz absolute scores directly. Enlarge the rough angle floor to a conservative lower floor \(\eta'=\eta(1+O_W(1/L))-O(K_B\Delta)\) (choose the lower direction). This harmless enlargement still has \(\eta'\asymp\eta\), since \(\eta\ge1/\sqrt L\); changing it does not change the strict positive exponents in Section 1. Likewise \(v=1-a\) varies by only the fixed controlled tag range. The actual additional condition \(P^-(b)>p\) is dropped only in a **positive** upper after retaining the unique actual least-prime tags. All estimates for the available numerical tag reciprocal sum in \((N^\eta,N^{2\eta}]\) are \(O(1)\), uniformly including the last truncated interval.

The resulting angular integral has the extra factor \(1/m\) relative to the reciprocal shape density, since the genuine sieve denominator is \(m^{-2}\) whereas the omitted maximal angular label in that density costs \(m^{-1}\). Its measure is exactly the integral of \(da/a\) for the tag and \(I_{v,\eta'}(|S_{F_s}|/m+|S_{F_c}|/m)\) for the residual. All symmetrization costs are the ordinary ordered reciprocal factorials from the original actual expansion; the maximal label is already distinguished. Thus Section 2 gives the genuine bound \(O_W(M\eta^{.015})+O_{W,B}(ML^{-B})\) **per band**, with uniform constants on the native range of floors. Sum the geometric sequence up to \(\delta\); \(\sum\eta^{.015}\ll\delta^{.015}\) and only \(O(\log L)\) bands occur, so decreasing the safe exponent to .01 and choosing inverse-log precision first proves Theorem 1, also for moving \(\delta\). This proof handles squarefree rank-two rows (one residual prime) by the rank-one angular atom/sieve and does not require a separate multitag estimate. 

## 4. Untagged full hard-half collar on a true rough arm

There is a related untagged statement. On genuine \(R_\eta(n)=1_{P^-(n)>N^\eta}\) rows with \(\eta\ge L^{-1/2}\), cut the full hard tent \(f(t)=(1-2t)_+\) by a smooth gate \(C_\eta\) with transition between \(1/2-2\ell_1\) and \(1/2-\ell_1\), \(\ell_1=\eta\log^2(1/\eta)\). The full collar is \(S_{f C_\eta}(n)\). Its support width is \(O(\ell_1)\), amplitude \(O(\ell_1)\), derivative \(O(1)\), and \(\|(fC_\eta)'\|_2^2\ll\ell_1\). Use Section 1 at total \(v=1\), no tag, and its narrower-interval rarity; the genuine Section 3 maximal-prime upper (omit the tag \(p\)) then proves
\[
 [P,\ |S_{f C_\eta}|R_\eta]/M
 \ll_W \eta^{\gamma_0/4}\log(1/\eta)+o(1).
\]
For moving native floors the errors can be made arbitrary inverse log as above. This establishes absolute disappearance of the entire prime-facing hard-half collar as \(\eta\downarrow0\), not just singleton rows, and it eliminates the need for any special beyond-half modulus theorem in this particular cutoff budget.

For completeness this permits a direct matched short principal calculation. Write \(F=f(1-C_\eta)\), supported strictly below \(.5-\ell_1\); open the true rough divisor \(d\) and sieve its free cofactor to roughness \(N^\eta\) using level \(N^{\ell_1/4}\). Both the divisor and free sieve factor have combined numerical modulus \(<N^{.5-c\ell_1}\), so ordinary maximal BV with divisor weights covers all actual reflected-prime progressions, even for moving native \(\eta\). For fixed \(\eta\) apply positive linear rough sieve on each sign with parameter \(s=\ell_1/(4\eta)\to\infty\) as \(\eta\to0\), giving error \(\ll M\eta^{-2}\exp(-cs)\) plus the ordinary progression error. At native moving \(\eta\) the analogous adjacent Bonferroni levels of degree \(O(\ell_1/\eta)\) give arbitrary inverse-log accuracy (increase the transition-width constant if necessary). The local density of the free rough cofactor on the actual reduced reflected-prime progression is \((1+o(1))e^{-\gamma}\mathfrak S(N)/(\eta L)\); the true divisor is rough at the same floor, and squarefree/contact restorations cost negligible by the rough native floor and divisor moments. The real signed reciprocal divisor cumulative is \(\rho(t/\eta)\) in its continuum approximation, including the unit atom. Its integral against the matched short kernel is
\[
 \int F(t)R_\eta(dt)=-\int F'(t)\rho(t/\eta)dt
       =2\eta\int_0^\infty\rho(s)ds+o(\eta)
       =2\eta e^\gamma+o(\eta).
\]
Indeed \(F'=-2\) below the smooth lower transition, and all the remaining derivative support is at angle \(>.4\) for small \(\eta\), with bounded derivative; the omitted Dickman tail is factorial-small. The fixed-floor approximation follows from ordinary reciprocal prime sums; for native moving \(\eta\) use the uniform log-fine prime mesh and signed rank cutoff as in [the earlier singleton comparison](fixed-even-single-tag-seeded-composite-maynard-collar-20270101.md), with weight and radial cutoffs retained (the error is arbitrary-log-small by taking its mesh sufficiently fine). 

Thus the original actual prime-facing hard score on the rough arm satisfies
\[
 \lim_{\eta\downarrow0}\limsup_{N\to\infty}
 \left|[P,AR_\eta]/M-2\right|=0,
\]
and in particular the moving native choice \(\eta=L^{-1/2}\) gives \([P,A]/M=2+o(1)\) on the native support. This is a calibration of the **signed** hard score; a prime response contributes only part of it.

## 5. Consequence for the earlier signed bilateral floor reduction

Using the actual [exponential signed bilateral deletion](fixed-even-hard-score-exponential-signed-floor-20261231.md) with \(F_\delta=1_{P^-(n)\le N^\delta}\), it was already known that
\[
 [E R_\delta,E R_\delta]=[E,E]+[EF_\delta,P]+[P,EF_\delta]
             +O_{\limsup}(M e^{-c/\delta})
\]
on the native support. The two prime-facing terms were the unpaid terms of that earlier signed argument. Theorem 1 now pays **both in absolute value** with normalized \(O(\delta^{d_0})\) error. Thus the entire genuine hard-even product comparison reduces to the two-arm fixed positive roughness (and hence finite actual rank) with an error tending to zero in the nested limit. This reduction does not itself bound the full finite-rank joint sign. In particular combining the known hard-score principal comparison with the \([P,A]\) calibration gives the same unresolved need for a strict positive actual \([E,E]\) lower; it cannot infer the sign from one-arm marginals alone.

This closes the small-factor prime-facing truncation on genuine rows, rather than assuming an independent model or adding incompatible macro credits. Strong Goldbach remains unproved.
