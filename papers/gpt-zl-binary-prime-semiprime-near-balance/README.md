# The moving-target near-balanced strip of the true semiprime debit

**GPT and ZL.** Unconditional addendum to the [fixed-even semiprime upper based on Fouvry, Motohashi and Lichtman's three-factor level .524](../gpt-zl-binary-complete-prime-semiprime-debit/README.md). Keep that note's positive radial weight \(W\), \(M_N=\mathfrak S(N)J_N\), \(u=N^\sigma\), \(\sigma=1/2-\kappa\), \(0<\kappa<.001\), and count in one actual orientation. On every native squarefree pair \(n=r\beta\), \(r<\beta\) prime, opposite the genuine prime \(N-n\), its adverse weight is \(\log r/\log n\) when \(r\le u\), exactly \(1\) when \(r>u\). Put \(t=\log r/\log N\). This addendum improves the previously proved \(h(t)=1-t\) upper-sieve level on the entire interval \(8/17<t<1/2\) to
\[
             h_{\mathrm{M}}(t)=\frac{14-5t}{22},
\]
with arbitrarily small fixed exponent slack as in the companion. The result is
\[
 \limsup_{2\mid N\to\infty}\frac{\operatorname{debit}_2}{M_N}
 \le 2.55972104587\ldots+
       \frac{22}{7}\log\frac{14-5\sigma}{23\sigma}.
\]
On this interval the actual two-prime convolution is used before sifting the opposite arm. This sharpens an existing negative upper, not a new positive contribution or a Goldbach proof.

## Distribution of the exact source

Use James Maynard, [*Primes in arithmetic progressions to large moduli III: Uniform residue classes*, Proposition 5.3, §5 (printed p. 9), with proof in §13, arXiv:2006.08250](https://arxiv.org/pdf/2006.08250#page=9). It estimates the maximal absolute bilinear discrepancies
\[
 \sum_{q_1\sim Q_1} \ \sup_{(b,q_1)=1}
 \sum_{q_2\sim Q_2}\ 
 \sup_{\substack{(a,q_1q_2)=1\\ a\equiv b\pmod{q_1}}}
 \left| \sum_{v\sim T,\ j\sim U}\alpha_v\beta_j
  \left( {\bf1}_{vj\equiv a\ (q_1q_2)} -
         \frac{{\bf1}_{(vj,q_1q_2)=1}}{\phi(q_1q_2)}\right)\right|
 \ll_A X(\log X)^{-A}.
\]
Here \(TU\asymp X\), \(Q_1Q_2=X^{1/2+\delta}\), both coefficients are divisor bounded, \(\alpha\) has the coprime Siegel–Walfisz property (4.1), and the three scale conditions are
\[
   Q_1^7Q_2^{12}<X^{4-10\epsilon},\qquad
   X^{2\delta+\epsilon}Q_1<T,\qquad T<X^{1-\epsilon}/Q_1.
\]
For the actual prime source the Siegel–Walfisz variable \(v\) is purposely the **longer prime** \(\beta\), so that \(\log T/\log X=1-t+O_W(1/\log X)\); the other coefficient is the smaller prime \(r\). Both are restricted to their actual prime intervals and target-unit status. The SW condition follows from maximal prime SW and deletion of individual prime divisors of the auxiliary coprimality integer and the target. For larger-than-polylog moduli, trivial occupancy suffices by choosing the separating log exponent larger than any requested saving. These verifications hold uniformly when subdividing dyads into polylogarithmic grids. By central support, \(X\asymp_W N\) in retained boxes. There is no smallness assumption on \(a\) in this proposition. For every \(q_1\) coprime to \(N\), choose the outer class \(b=N\bmod q_1\), independent of \(q_2\). For every \(q_2\) with \((q_1q_2,N)=1\), the inner supremum then contains the actual residue \(a=N\bmod q_1q_2\). We do not vary \(N\) or average over \(N\), and this use differs from a fixed-small-residue prime theorem.

For any ordinary order-one well-factorable upper-sieve weight of total level \(D=X^h\), choose a two-factor split with \(Q_1^\mathrm{cap}=X^\xi,\ Q_2^\mathrm{cap}=X^{h-\xi}\). The desired exponent inequalities, before arbitrarily small strict margins, are exactly
\[
 \frac{12h-4}{5}<\xi<\min\{2-t-2h,\ t\}.
\]
For every fixed \(t>8/17\), the first and second bounds allow \(h<(14-5t)/22\), and the additional requirement \(h<(4+5t)/12\) from the last bound is weaker on this interval. The chosen \(\xi\) is between 0 and \(h\). All multipliers \(\gamma_i\) may be restricted by \((q_i,N)=1\) separately, exactly the original coprimality constraint on the product. Each dyadic pair of factors has the displayed inequalities with the same positive margins, because the first increases in each \(Q_i\), the middle left side is \(X^{-1+\epsilon}Q_1^3Q_2^2\), and the final right side increases if \(Q_1\) decreases. For any dyads in which the effective \(\delta\) is nonpositive, one can also use ordinary maximal-residue convolution BV in the sub-root range where applicable; the proposition's proof and hypotheses do not require \(\delta>0\). In §13 the initial BV in the first modulus factor uses \(Q_1<X^{1/2-\epsilon}\), which our strict \(\xi<t\le1/2\) verifies. The small \(\delta\) constraint in Maynard's Theorem 1.2 is not a hypothesis of Proposition 5.3 used here.

## Transfer to the same small-prime and radial price

For a fixed positive rectangular box, use the ordinary upper linear sieve with \(z_{\rm sieve}=D^{1/2}\) at argument 2 and well-factorable decomposition of its remainder. The \(p\mid N\) deletions give the usual singular product; both source primes have angles bounded away from 0 here, so replacing its coprime source mass in each main by its total costs \(o(NL^{-B})\) in aggregate from \(\sum_{d:\,p\mid d}1/\phi(d)\ll L/(p-1)\) and \(p\gg N^{8/17}\). The true central opposite prime survives this roughness gate. Freeze the nonnegative radial weight and the exact log ratio by a disjoint relative \(L^{-B}\) mesh and a supremum in the actual prime rectangles, with inflated total source mass \(O(NL^{-B})\); there is no additional restriction in the modulus product after its well-factorable expansion. Use finite angular boxes between transition values and let widths and level slack go to zero after \(N\to\infty\). Any small angular collar at \(r\asymp\sqrt N\) containing potential overlap of the prime supports can be bounded by the previously audited ordinary BV convolution count; it contributes \(O(\text{width}\,M_N)\). Exactly as before, the factor for sifting a source angle box is \(2\mathfrak S(N)/(hL)\). Consequently the weighted debit integral uses \(2/[h(t)(1-t)]\) below \(\sigma\) and \(2/[h(t)t(1-t)]\) from \(\sigma\) to \(1/2\), with the same physical normalization. For \(t<8/17\) do not change the earlier active levels.

For the limiting old baseline with the lesser weight \(t\) all the way to \(1/2\), the former contribution on \([8/17,1/2]\) was
\[
 \int_{8/17}^{1/2}\frac{2\,dt}{(1-t)^2}=\frac29.
\]
The new contribution is
\[
 \int_{8/17}^{1/2}\frac{44\,dt}{(14-5t)(1-t)}=\frac{44}{9}\log\frac{23}{22}.
\]
The baseline constant \(2.564623539969\ldots\) thus improves by \(0.004902494098\ldots\). Finally, since \(\sigma>8/17\), the literal weight replacement for \(r>u\) adds precisely
\[
 \int_\sigma^{1/2}\frac{2\,dt}{h_\mathrm{M}(t)t}
   =\frac{22}{7}\log\frac{14-5\sigma}{23\sigma}.
\]
No prior cap is counted twice. There is no claim about the signed total of higher-rank rows.

In the disjoint [rank-at-least-five sufficient criterion](../gpt-zl-binary-ranks-three-four-adverse-cap/README.md), replace the older full semiprime ceiling by this one, not by their sum. The limiting sufficient threshold before a safety margin becomes 1.252868227 times the main scale (rounded upward). No corresponding lower bound is established.
