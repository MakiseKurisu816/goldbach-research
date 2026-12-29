# Exact nonunit complementary-divisor repair for the actual FR progression amplifier

GPT and ZL, December 29, 2026. This is a correction of §1–2 of the original \(.531130\) progression-amplifier FR proof, [immutable copy](https://github.com/MakiseKurisu816/goldbach-research/blob/ddade904293e367b4e798c9513d72dbef02eb2dc/papers/gpt-zl-original-p5-048-whole-Z-FR-actual-progression-amplifier-retained-determinant-complete-053113-20261229/README.md). Its printed assertion that \(gd\equiv\ell_1-\ell_2\bmod r_0\) alone is equivalent to the actual switched \(m\)-class is false when \((d,r_0)>1\). The replacement below keeps the missing congruence exactly through the second positive Cauchy and Poisson completion. It uses the **same** fixed-level whole-determinant product-Hecke estimate, [immutable §2–4](https://github.com/MakiseKurisu816/goldbach-research/blob/7f507cb17d2b79c99062f51cce09efdb088c7f42/papers/gpt-zl-Pascadi-retained-whole-determinant-array-product-Hecke-unfactored-053110-20261229/README.md). After this correction the twelve exponent walls are unchanged. No new whole signed correlation is claimed. This corrected argument supersedes the suspension recorded in [ERRATUM.md](ERRATUM.md); the erroneous equivalence itself remains withdrawn. The correction and the unchanged exact exponent certificate have been independently checked internally.

## 1. Exact actual class replacement, including shared factors

Use the primary [Pascadi arXiv:2611.34917v1](https://arxiv.org/pdf/2611.34917v1) §§3.2–3.6, with the actual FR exterior switched variable \(r_{\rm FR}\ne0\), \(r_0=|r_{\rm FR}|\), and the same actual unit classes of the localized FR proof. Write the actual first-Cauchy variable \(m\equiv j_m\bmod r_0\), both denominator variables \(n_i\equiv j_n\bmod r_0\), with \(j_m,j_n\) units. In the original genuinely \(b\)-rough application \(j_m=j_n\). More generally, if keeping the primary FR small \(d_1^{\rm FR}\), then \(j_m=d_1^{\rm FR}j_n\); set \(a_*=j_m\overline{j_n}\bmod r_0\), so \(a_*=1\) or \(a_*=d_1^{\rm FR}\) modulo \(r_0\). These are fixed numerical data, not artificial independent residues.

Keep the actual \(m\)-class throughout the first positive Cauchy as in the original argument. All original first-amplifier diagonal estimates are therefore exactly as printed. In the true offdiagonal after primary Prop. 3.2/3.3, write
\[
 n_1=g u_1,\quad n_2=g g_2u_2,\quad
 d=(u_1\ell_1-g_2u_2\ell_2)/m .
\]
Here \(d\ne0\) is the actual signed complementary divisor, not the other small FR index, and \((g,r_0)=1\) because \(g\) is coprime to the actual multiplier \(\vartheta\), which contains \(r_{\rm FR}\); also \(g_2\mid g^\infty\). The original two true denominator classes give
\(g u_1\equiv gg_2u_2\equiv j_n\bmod r_0\). In particular \(u_2\) is an \(r_0\)-unit on the original support, and
\[
 j_m\overline{u_2}\equiv a_*gg_2\bmod r_0 .
\]
Let \(r_d=(r_0,|d|^\infty)\), i.e. the whole prime-power part of \(r_0\) supported on the primes dividing \(d\). This is fixed by the actual \(d,r_0\); \((r_d,r_0/r_d)=1\) and \((d,r_0/r_d)=1\). On the original actual \(n_i\)-classes and all original integer/divisibility flags, the exact equivalent replacement for \(m\equiv j_m\bmod r_0\) is the conjunction
\[
 \begin{split}
 G_d:\quad & a_*gd\equiv\ell_1-\ell_2\bmod r_0,\\
 C_d:\quad &u_1\ell_1-g_2u_2\ell_2
           \equiv d\,a_*gg_2 u_2\bmod |d|r_d .
 \end{split}                                                     \tag{1}
\]
Indeed \(gdm=n_1\ell_1-n_2\ell_2\). The \(m\)-class implies \(G_d\) by canceling \(j_n\), which is a unit. Conversely \(G_d\) cancels \(g,d\) modulo \(r_0/r_d\) in this literal relation to give \(m\equiv j_m\) there. Modulo \(r_d\), the actual expression \(m=(u_1\ell_1-g_2u_2\ell_2)/d\) gives \(C_d\) if and only if \(m\equiv a_*gg_2u_2\equiv j_m\). This does not cancel a nonunit \(d\) modulo \(r_0\); the modulus on the numerator in \(C_d\) is genuinely \(|d|r_d\).

Insert \(G_d\) into the fixed coefficient support \(\gamma_{\ell_1,\ell_2,d,g}\), retaining the original divisor \(e\in\mathcal E,\ e\mid dg\), exactly as in the earlier FR improvement. Retain \(C_d\) as an actual arithmetic condition in the inner sum of primary (3.12), then (3.18) and (3.26). The genuine smooth separations (3.20)–(3.24) and the earlier retained reciprocal phase do not change this flag or make it a coefficient depending on a spectral form. No new Fourier transform is required for \(C_d\).

At the positive second Cauchy (3.27), **only now** one can enlarge \(u_1,u_2\) to their ordinary dyads and forget the original outer \(n_i\)-classes, keeping \(G_d,C_d\) inside the actual squared inner sum. This is an enlargement of a nonnegative squared norm with the original inner function unchanged on the original \(u_i\)-support. The same original unit and divisibility flags are kept. Every original \(u_i\) has already met (1) exactly, so no signed sum is enlarged before taking its square.

The actual primary rational determinant \(\Delta_1=0\) in (3.28)–(3.29) can be bounded by the same positive absolute count as the earlier FR gain: drop \(C_d,C_{d'}\) only in that positive count, keeping \(G_d,G_{d'}\). The exact rational \(d\mid v\) allows its divisor Cauchy, then the primary \(h=0\) in that rational equality since \(A\ll\mathcal L\) with a strict power, and one original \(d\) remains. At fixed original \(g,g_2,d,u_2\) the real amp pair count is \(O(\mathcal L^2/r_0)\) from \(G_d\), and each \(u_1\) is in the genuine invertible progression modulo \(|d|\). Thus the earlier \(r_0^{-1}\) improvement in this positive second-determinant square is unchanged. This argument is not the subsequent Poisson zero-frequency estimate.

## 2. Nonzero determinant, new exact congruence modulus, and same coefficient norm

At \(\Delta_1\ne0\) follow primary (3.25)–(3.31), keeping the two new \(C_d,C_{d'}\) in the \(u\)-sum. The original arithmetic derivation of the determinant congruence from the two phases modulo \(gg_2\) is unchanged; no step needed \(m\) to range unrestrictedly. Use the same actual notation
\[
 d_0=(|d|,|d'|),\quad \delta=d/d_0,\quad\delta'=d'/d_0,\quad
 g=g_0g_1,\quad b_0=d_0|\delta\delta'|g ,
\]
and the original \(\Delta_1,\Delta_2\) of (3.25). Write
\[
 T_r=(r_0,|dd'|^\infty),\qquad b_1=b_0T_r .
\]
All primes of \(T_r\) already divide \(d_0\delta\delta'\); they are coprime to the actual \(g\) and to all amplifier primes since \(\mathcal L\gg r_0\). In the primary inner \(u\)-sum \(u_2\) is a unit to \(d_0\delta\delta' g\). Thus it is automatically a unit to \(b_1\), **without keeping any additional AP or unit mask on the enlarged \(u_2\)**. Introduce \(z=u_1\overline{u_2}\bmod b_1\). Along with all original primary quotient, exact-gcd, and determinant flags, the two new congruences become
\[
 \begin{split}
 z\ell_1&\equiv g_2\ell_2+d\,a_*gg_2\bmod |d|r_d,\\
 z\ell'_1&\equiv g_2\ell'_2+d'\,a_*gg_2\bmod |d'|r_{d'} .
 \end{split}                                                     \tag{2}
\]
Each is one actual residue, because the amplifier prime in that equation is coprime to both modulus factors. Their compatible intersection fixes \(z\) modulo the genuine lcm
\[
 \operatorname{lcm}(|d|r_d,|d'|r_{d'})
       =d_0|\delta\delta'|T_r .
\]
For a direct verification, at \(p\mid r_0\) shared with at least one of \(d,d'\), their maximum exponent is \(\max(v_p(d),v_p(d'))+v_p(r_0)\); otherwise it is the old maximum. Thus there are at most \(g\) possible numerical \(z\bmod b_1\) at each actual fixed structure. The original determinant condition is still
\(z\Delta_1\equiv\Delta_2\bmod d_0\delta\delta' g_0\).
For any given actual frequency tuple, write \(z=z_0+d_0|\delta\delta'|T_r k\) modulo \(b_1\). As in primary Lemma 3.6, the determinant condition either is impossible or gives one residue of \(k\bmod g_0\), since \((T_r\Delta_1,g_0)=1\). Consequently **at most \(g_1\)** such \(z\)'s per real frequency tuple. The old exact-gcd flags on \(z\) from (3.35), using a divisor of \(b_0\), are retained; they only decrease counts.

The actual determinant array in the linked whole-array proof §1 is now formed with its enlarged genuine \(z\bmod b_1\), sign, real \(v=d_0|\Delta_1|\), and the same four absolute \(\nu\) factors. The inner Poisson sum below depends on the frequency tuple only through \(v\) after the true \(z\) is fixed. All weighted norm deductions (3)–(5) of that proof use only the two just-established counts \(g,g_1\), and the unchanged actual frequency multiplicity \(B_p\). Hence they hold verbatim, including all real repetitions. The two \(G\)-flags in the fixed structures still give exactly the earlier \(r_0^{-2}\) amp count saving in the total weighted norm (6): separate pairs cost \(O(\mathcal L^2/r_0)^2\), one repeat \(O(\mathcal L^3/r_0^2)\), two repeats \(O(\mathcal L^2/r_0)\) and its true frequency-norm loss \(\sqrt{B_2}\ll\mathcal L\), absorbed since \(r_0\ll\mathcal L\). No count for an enlarged independent \(z\)-universe or an extra progression modulus is used.
 
## 3. Literal Poisson with the extended residue modulus and old cusp level

Fix the actual structural tuple from (2), \(z\), and the sign of the determinant. Put
\[
 s=\ell_2\ell'_2,\quad C=u_2s,\quad R=\ell_1\ell'_1\,b_0g_0,\quad Q=Rs .
\]
Here \(C\) is the literal modulus in primary (3.33)–(3.35). (Use the old physical \(C\)-dyad for its \(u_2\) coordinate when referring to the linked whole-array proof.) The original coprimality flags give \((b_1,C)=1\) and \((\ell_1\ell'_1g_0,C)=1\), because the new prime bases in \(b_1\) were already in \(b_0\). In the actual \(u_1\)-sum of (3.32), the residue is \(u_1\equiv z u_2\bmod b_1\), and the oscillating inverse is exactly
\[
 e\left(\frac{\vartheta d_0\Delta_1
                    \overline{u_1\ell_1\ell'_1g_0}}{C}\right).
\]
Poisson over the true modulus \(b_1C\) gives the prefactor \(Y/(G b_1 C)\), the real smooth test \(\widehat\Phi(hY/(G b_1 C))\), and the complete factor
\[
 e\left(\frac{hz\overline s}{b_1}\right)
 S\left(\vartheta d_0\Delta_1
              \overline{\ell_1\ell'_1g_0 b_1},h;C\right).       \tag{3}
\]
This is just CRT on \(b_1,C\): the residue phase is \(h z u_2\overline C/b_1=h z\overline s/b_1\), and the \(C\)-part has additive frequency \(h\overline{b_1}\) before the elementary change of Kloosterman variable. The dependence on \(u_2\) is no longer in the additive twist. Since \(T_r\mid r_0\mid |\vartheta|\), write the genuine integer \(\vartheta'=\vartheta/T_r\). Then the first argument in (3) equals \(\vartheta' d_0\Delta_1\overline R\bmod C\). **Use the old level \(Q=Rs\)**, with target index \(\vartheta' d_0\Delta_1\), not an enlarged level and a separately reduced target. The fixed additive \(h\)-twist in (3) need not have denominator \(Q\); the fixed-level whole-array product-Hecke bound uses an arbitrary bounded numerical \(h\)-array, so this exact unit phase is admissible.

Let \(H_*\) denote the old true Fourier envelope of linked (8). The new envelope is \(T_r H_*\) by the real Poisson test. Its prefactor in the return to \(S_5\) is \(1/T_r\) times the old one. At each actual structure the weighted determinant array and level are as above. Apply the exact linked fixed-level estimate (10), with target \(\vartheta'\), actual amplitude \(H'\le T_r H_*\), and the unchanged \(v,V\). It is monotone in its actual \(H'\) after expanding the two positive factors, because \(1/2-\theta>0\). Substitute \(H'=T_r H_*\) and keep the new \(1/T_r\):
\[
 \frac1{T_r}
 S\sqrt{R\,T_rH_*}\,\|c_v\|_2\,
 \sqrt{(Q,\vartheta/T_r)}
 \left(1+\frac{\sqrt{|\vartheta|/T_r}}Q\right)^{1/2}
 \left(1+\frac{T_rH_*V}Q\right)^{1/2}
 \left(1+\left(\frac{RS^2 C_{\rm phys}^2}
                          {(|\vartheta|/T_r)V\,T_rH_*}\right)^\theta\right).
                                                               \tag{4}
\]
The genuine \(C_{\rm phys}=Y/(GG_2)\) is the old \(u_2\)-dyad. The target gcd and target mean factors are no larger than their old counterparts, since \(\vartheta/T_r\) is an actual divisor. The last (regular/exceptional) Bessel ratio is exactly the old one. Finally
\[
 T_r^{-1}\sqrt{T_r}\sqrt{1+T_rH_*V/Q}
       \le \sqrt{1+H_*V/Q}.
\]
Thus (4) is bounded by the old fixed-structure expression before (11), with no new power in \(r_0\) or in \(T_r\). This is a uniform bound even for the full case \(T_r=r_0\), not a truncation to coprime \(d,r_0\). If actual \(H'<T_r\), the scaled \(H'/T_r<1\) is harmless because we only substituted the true increasing real envelope, not required a numerical frequency at that scaled height. The smooth Bessel separation and high spectral height tail of the linked proof use the same original test at its actual scaled \(h/(T_rH_*)\), and its upper argument is unchanged since \(\vartheta' T_rH_*=\vartheta H_*\). The actual level is unchanged, so neither an extra nebentypus nor a ramified level assumption is needed; all old/target norm factors remain the same or improve.

The literal Poisson \(h=0\) term of (3) is also no worse. Its new Ramanujan factor has size at most \((\vartheta'd_0\Delta_1,C)\le(\vartheta d_0\Delta_1,C)\); use the same original genuine divisor constraints and cancellation of \(d_0\) (unit to \(C\)) as in (3.36). It is multiplied by the additional \(1/T_r\le1\), and the new actual \(z\)-count is still \(\le g_1\) per frequency tuple. The exact upper for \(F_5\) following primary (3.37) therefore applies unchanged. This does not discard a principal term by assuming \(d,r_0\) coprime.

## 4. Consequence for the earlier physical FR theorem

In the return from \(S_5\) to the original nonzero S6 part one may use (4) separately at every actual fixed structure, or dyad \(T_r\) at logarithmic cost; one must not pretend \(T_r\) is independent of \(d,d'\). The summed bound (6) of the linked whole-array note has the same \(r_0^{-2}\) amplifier saving because of §2, and all eight terms of its (14)–(15) are no larger than those used by the earlier FR director. The first positive Cauchy diagonal, the rational second determinant, and the true Poisson zero-frequency bound have already been checked separately. Hence the same twelve inward walls and genuine \(r_0\)-harmonic sums of the earlier FR result apply, with the same fixed power reserve after the small soft losses. Its arithmetic certificate needs no change.

The original first statement's selected complete arbitrary-modulus prefix through \(.531130\) on the actual source long band \([.531180,.531200]\) is recovered **by this corrected argument**, with its original hypotheses and true source comparison, not by the false equivalence alone. The generic FR small \(d,d_1\) transfer can use the \(a_*=d_1^{\rm FR}\) version in (1) if its separately proved remaining source hypotheses hold. No larger source band or fixed-even global signed \(P,Z\) upper is asserted.