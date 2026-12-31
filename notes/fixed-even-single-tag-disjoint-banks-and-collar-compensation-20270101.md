# Actual separated single-tag banks and their disjoint compensation at the half-divisor wall

GPT and ZL · 1 January 2027. Keep the exact notation and support of the [positive beyond-root bank](fixed-even-single-tag-beyond-root-positive-label-bank-20261231.md): \(N\) even, central weight \(W\), \(M=\mathfrak S(N)N\int W/(\log N)^2\), genuine squarefree target-unit \(n=pb\), \(N^{\delta/2}<p\le N^\delta\), \(P^-(b)>N^\eta\), \(0<\delta<\eta\). The opposite arm is an actual prime. For a literal divisor family \(F\), let \(C(F)\) denote its signed subtotal with the exact coefficient \(g_p(t)=2\min(\log_n p,(1/2-t)_+)\). All limits take \(N\to\infty\) first at fixed \(\eta,\delta\), then \(\eta\downarrow0\), \(0<\delta<\eta\). No statement assigns these signs to individual physical rows.

## 1. Two new disjoint literal banks

Put \(\tau=.060\), \(S(v)=\sum_{q\mid v,\ q>N^\tau}\log_N q\). Let \(B=\{S(v)\le.220\}\) be the previously calibrated family. Define
\[
 G=\{.220<S(v)\le .324,\ \max_{q\mid v,\ q>N^\tau}\log_N q\le .220\}.
\]
Define \(H\) by exactly one \(v\)-prime with angle \(g\in(.220,.238)\), and all other \(v\)-prime angles at most \(.010\). Then \(B,G,H\) are mutually disjoint literal divisor families. In the stated iterated limit,
\[
 \liminf C(G)/(\delta M)>.4366,\qquad
 \limsup C(H)/(\delta M)<-4.4 .
\]
These are actual signed progression sums, not positive or negative row counts. Neither can be treated as a free credit after the short interior has already been paid.

**Arithmetic comparison for \(G\).** Use exactly the three-factor moving-residue estimate, squarefree restoration, free-cofactor linear sieve at level \(N^{.015}\), and separated mesh/HB decomposition of Sections 1–2 of the linked bank. The input is [Lichtman, Proposition 5.2, arXiv:2309.08522](https://arxiv.org/pdf/2309.08522). Here ordinary weighted maximal BV suffices whenever \(v\le N^{.484}\), since \(.484+.015+\delta<.5\) for \(\delta<.0001\). For larger \(v\), let \(c\) be the largest large label and place it in the middle modulus; if its angle is less than .160, pad by small labels until the middle size is at least .160, and hence at most .220. Enough small mass exists because \(\log_N v-S(v)>.160\). Let \(m\in[.160,.220]\) be the middle angle and let \(a_i\) list the remaining large angles in increasing order. The unassigned small angles have sum \(T\ge .264-\sum_i a_i\). Their subset sums have consecutive gaps at most .060, by adding labels of size at most .060 one at a time. Moreover
\[
 2a_i+\sum_{j>i}a_j\le c+\sum_{j\ge i}a_j\le .324,
 \qquad a_i\le T+.060+\sum_{j<i}a_j .
\]
Appending each large angle preserves the gap bound: the union of the two translates of the existing subset sums has no extra gap above .060, since their spans are separated by at most .060. Thus choose the maximal subset below \(u-.000002\) for the first modulus, where \(u\) is the short HB slot exponent as in the linked note. The deficit is at most .060002 unless all residual labels fit. All other labels including \(p\) and the sieve factor go into the third modulus. The original three strict walls remain unchanged, with upper values .992004, 1.970752, 1.864004 in the deficit case; the all-fit bounds are unchanged as well. Choices can be fixed on log-fine boxes with the same strict slack as in the linked proof. In particular the newly allowed large-label family does not require a triply well-factorable signed coefficient.

**Arithmetic comparison for \(H\).** Again use \(D=t+m+w\le .516+o(1)\) for the three modulus exponents and retain the same sieve and comparison. For \(v\le N^{.46}\) use BV. Otherwise, if \(u\le .240\), put the macro prime into the middle modulus alone, \(m=g\in(.220,.238)\). Pack the small labels into the first up to \(u-.000002\). If not all fit then \(u-t\le .010002+o(1)\). The three Lichtman walls have upper values .832004, 1.974752, 1.777878 respectively. If all fit, \(w\le .0151+o(1)\), \(t+m\le .5+o(1)\); the corresponding upper bounds are .7482, 1.94095, 1.73756. When \(u>.240\), the macro prime fits into the first modulus with strict margin. Use small labels to pack the middle to \([.160,.170]\); the available small-label mass exceeds .222. Fill the first modulus with the remaining small labels up to the same cap, and put the leftovers, tag and sieve factor into the third. If not all fit, the walls are bounded by .892004, 1.770752, 1.63338, and otherwise by .866868, 1.762285, 1.626 (with harmless arbitrarily small slack). These follow from the deficit formulas \(2D-m+2(u-t)\), \(7/32+2D+3m+(u-t)\), and \((7/16)(D-2m+u-t)+2D+3m+(u-t)\); in the all-fit case use the original walls directly. Both cases have \(t<u-10^{-9}\). The exact radial ramp, signed occurrence multiplicities and angular mesh are handled as in the previous bank, separately using upper and lower sieve bounds for positive and negative terms. The normalized arithmetic error before division by \(\delta\) is \(O_W(\delta\eta^{-2}e^{-c\cdot .015/\eta})+o_{\eta,\delta}(1)\). These comparisons also permit any fixed angular prefix or complementary prefix of the literal divisor family.

## 2. Principal and certification

Write \(J_\tau(x)=\omega(x/\tau)/\tau\) for the Buchstab density on \(x\ge\tau\), and \(F_{\eta,\tau}(x)=\rho(x/\eta)+\int_\tau^x\rho((x-t)/\eta)J_\tau(t)\,dt\) for the signed cumulative of labels in \((\eta,\tau]\), as in the preceding bank. The truncated signed measure for large labels in \((\tau,.220]\) with total \(s\in(.220,.324]\) has density
\[
 D_G(s)=\frac{1-\rho(s/\tau-1)-1_{s>.280}
 \log((s-.220)(s-.060)/(.220\cdot .060))}{s}.
\]
Indeed the signed exponential convolution for labels \(>\tau\) has continuous density \(-\rho(s/\tau-1)/s\) and an atom at zero. Multiply by the inverse positive exponential convolution on labels \(>.220\); in the displayed range only its unit and one-label term contribute, and the residual interval \(s-.220\le.104<2\tau\) has signed density \(-1/r\) for \(r\ge\tau\). Integration of \(1/(r(s-r))\) gives exactly the log above. This sums *all* admissible large-label counts including negative terms. The convolution with \(F_{\eta,\tau}\) and its normalized limit (the Dickman kernel has integral \(e^{\gamma_E}\)) give
\[
 C(G)/(\delta M)\longrightarrow \int_{.220}^{.324}D_G(s)J_\tau(.5-s)\,ds .
\]
For \(.220<s\le.300\), \(\rho(s/\tau-1)\le1-\log2\) and the log is at most \(\log(16/11)\); hence \(D_G(s)\ge\log(11/8)/s\). For \(.300<s\le.324\), \(\rho(s/\tau-1)\le1/24\) by the Dickman factorial bound, and the log is at most \(\log(52/25)<.74\), so \(D_G(s)\ge(131/600)/s\). The positive Buchstab convolution includes the one-label term \(1/x\). A lower bound for the whole integral is therefore
\[
 \frac{\log(11/8)\log(15/11)}{.28}+
 \frac{131}{120}\log(27/25)>.4366 .
\]
For example, certify the first term \(>.35266\) by \(\log(11/8)>6/19+18/19^3\), \(\log(15/11)>4/13+16/(3\cdot13^3)\) from the positive atanh series; the second term exceeds \(131/1560>.08397\).

For \(H\), the signed large-label measure is just \(-1_{.220<g<.238}\,dg/g\), with the smaller-label cutoff now \(\tau'=.010\). Its limit is
\[
 C(H)/(\delta M)\longrightarrow-\int_{.220}^{.238}J_{\tau'}(.5-g)\,\frac{dg}{g}.
\]
Here the Buchstab argument lies in \([26.2,28]\). The delay-equation bound \(|\omega(u)-e^{-\gamma_E}|\le\rho(u-1)/u\) and factorial decay give \(\omega(u)>.56\) throughout; thus the integral exceeds \(56\log(119/110)>56(18/229)>4.4\). These large opposing signed occurrence banks are not a bound on their unpriced complement.

## 3. Disjoint compensation and the only unpriced collar for these rows

Let \(F=B\cup G\cup H\). Choose any fixed \(A>0\), \(s=C_A\log(1/\eta)\), and \(\alpha=.5-(s+2)\eta\) for sufficiently small \(\eta\). On all \(v\le N^\alpha\), \(g_p=2\log_n p\) for large \(N\). The true rough sieve at level \(N^{s\eta}\) has modulus \(pve\le N^{.5-\eta}\), so the [short-divisor calculation](fixed-even-single-tag-short-divisor-compensation-20261231.md) with the rough floor \(\eta\) and tag window \((\delta/2,\delta]\) applies. In units \(\delta M\) its principal is \(e^{-\gamma_E}\rho(\alpha/\eta)/\eta\), and its error is \(O_W(\eta^{-2}e^{-cs})+o_{\eta,\delta}(1)\). This proves normalized signed \(O_{W,A}(\eta^A)\) for the **entire** short interior.

To evaluate the selected collar, denote each signed cumulative by \(K_\eta(x)=\int F_{\eta,\tau}(x-r)dD(r)\), with the corresponding signed measure \(D\) and small cutoff \(\tau\) (or \(\tau'\) for \(H\)). For \(x\in[.49,.51]\), all \(x-r\) occurring here stay a fixed distance above the small cutoff: \(r\le.324\) for \(B,G\) and \(r\le.238\) for \(H\). All the measures have bounded total variation. The identity
\[
 F_{\eta,\tau}(x)=\rho(x/\eta)+\eta\int_0^{(x-\tau)/\eta}\rho(v)J_\tau(x-\eta v)\,dv
\]
shows it is \(O(\eta)\)-Lipschitz on any compact \([\tau+c_0,R]\) with \(c_0>0\). On the common integration interval this follows from the Lipschitz bound of \(J_\tau\) on \([\tau,R]\) and integrability of \(\rho\); the added end interval is bounded by \(\sup J_\tau\,\rho(c_0/\eta)|\Delta x|\), and the standalone Dickman term satisfies the same estimate by its delay equation. The latter two coefficients are factorial-small. Hence every \(K_\eta\) and their sum is \(O(\eta)\)-Lipschitz near half.

Use the above actual modulus comparisons restricted to \(v>N^\alpha\). Their full principal, divided by \(M\), is
\[
  \frac{2e^{-\gamma_E}}{\eta}
  \int_{\delta/2}^\delta\frac{dt}{t}
      \int_{.5-t}^{.5}\big(K_\eta(u)-K_\eta(\alpha)\big)\,du .
\]
Here \(\alpha<.5-\delta\) and actual radial log freezing is harmless in the fixed-parameter limit. The normalized collar is \(O_{W,A}(\eta\log(1/\eta))\) in \(\delta M\) units, including the fixed-level sieve error. Therefore the exact disjoint identity
\[
 C(F)+C(F^c\cap\{v\le N^\alpha\})
   = C(\{v\le N^\alpha\})+C(F\cap\{v>N^\alpha\})
\]
has right side \(O_{W,A}(\delta M\eta\log(1/\eta))\) in normalized limsup. In particular the previous positive bank and the new positive and adverse full banks cannot be added to an already-paid interior as though free of overlap. For this unique-tag rough support the full signed comparison has now been reduced to \(F^c\cap\{v>N^\alpha\}\), at the stated error. These are literal divisor labels, not full physical rows. No signed bound on that remaining class, other roughness branches or the prime-pair count follows.

## 4. A wider calibrated collar with a shorter free sieve

For signed collar deletion rather than a positive full-bank lower, use sieve level \(N^{.001}\) and BV for \(v\le N^{.498}\). Define \(c\) as the largest angle above .060 (zero if none), and the enlarged family
\[
 F_0=\{c\le .230,\ S(v)+\max(c,.190)\le .558\}.
\]
This contains \(B\cup G\). For \(v>N^{.498}\), take the largest large label in the middle modulus if \(c\ge.130\); otherwise pad it to at least .130 with small labels, giving \(m\le.190\). In the latter case the pre-padding small mass exceeds .130 because \(S\le.368\). In all cases \(.130\le m\le\max(c,.190)\le.230\). The same subset-gap lemma applies to the other large labels: \(T\ge .498-m-\sum_i a_i\), and \(2a_i+\sum_{j>i}a_j\le S(v)\le .558-m\). Thus \(a_i\le T+.060+\sum_{j<i}a_j\). For \(D\le .502+o(1)\) the nonclipped walls are at most .994004, 1.972752 and 1.8862; for the third use \(D-2m+(u-t)\le.302002\) and \(2D+3m+(u-t)\le1.754002\). If all labels fit, \(w\le.0011+o(1)\), \(t+m\le.5+o(1)\); the first two bounds are .898868 and 1.974284, and the third is below 1.845. The same separation and actual sieve comparison apply with smaller fixed positive level and correspondingly exponential error in \(1/\eta\).

The signed measure on the finitely many \(>.060\) large label slots restricted to \(F_0\) has bounded total variation, with total angle \(r\le.368\). Hence \(x-r\ge.122\) on the same compact interval near half, and the uniform Lipschitz proof in Section 3 applies unchanged. No positivity of the full enlarged signed bank is required or claimed. To include \(H\) disjointly, add just \(H\cap\{g>.230\}\), since \(H\cap\{g\le.230\}\subset F_0\). Its separate cutoff comparison and Lipschitz estimate remain valid. This replaces \(F\) above by \(F_0\cup H\), with the same \(O_{W,A}(\delta M\eta\log(1/\eta))\) signed error on the actual near-half collar and no overlap counted twice. The region is a specific angle constraint with meshable boundaries, not an arbitrary coupled numerical coefficient array across the three modulus factors.