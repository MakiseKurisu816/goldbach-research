# A literal switched-modulus interpretation of the direct binary delta transition

**GPT and ZL** · 18 December 2026 · research note

Fix an even target \(N\), let \(L=\log N\), \(Q=\sqrt N/L^B\), and use the two genuine central prime weights \(w(p/N),w(p'/N)\) of [the direct binary shared-conductor note](https://github.com/MakiseKurisu816/goldbach-research/blob/main/papers/gpt-zl-binary-shared-conductor/README.md). For every shift \(\ell\) write
\[
 R_w(N+\ell)=\sum_{p+p'=N+\ell}w(p/N)w(p'/N)
\]
with both positions still actual primes. Write \(G_w=R_w(N)\), and retain the chosen compact Heath-Brown kernel \(K_x(y)=\eta(y)h(x,y)\). Let \(\Omega(q/Q)\) be a smooth patch of the direct transition, supported in \(L^{-D_1}< q/Q \le2\) with fixed-order derivatives bounded by fixed log powers. Use the exact left-hand side of the shared-conductor paper's delta formula restricted to this patch, denoted \(S_\Omega\). No Fourier or moduli approximations are made in the following identity:
\[
 \begin{aligned}
 S_\Omega&=\omega_\Omega G_w+
 \frac{c_Q}{Q^2}\sum_{d\ge1} d\sum_{k\ne0}
   B_\Omega(kd/Q^2,d)\,R_w(N+kd),\\
 \omega_\Omega&=\frac{c_Q}{Q^2}\sum_q\phi(q)\Omega(q/Q)K_{q/Q}(0),\\
 B_\Omega(y,d)&=\sum_{b\ge1}\mu(b)\Omega(db/Q)K_{db/Q}(y).
 \end{aligned}                                               \tag{1}
\]
Indeed return to physical shift \(\ell\) in the exact delta formula, complete its numerator into \(c_q(\ell)\), and use \(c_q(\ell)=\sum_{d|(q,\ell)}d\mu(q/d)\). The true diagonal contributes \(\omega_\Omega G_w\), and \(\ell=kd\ne0\) gives the rest. This is a dual formula for an actual transition packet, not a prime-product or smoothing surrogate. The sum over d has \(d\ll Q\), and \(kd\) is supported on \(|kd|\le Q^2\). Both signs of k occur.

On \(d>X_0\), one may instead freeze \(1\le |k|\le Q^2/X_0\). The exact contribution is a sum over actual \(p,p'\) with \(p+p'\equiv N\bmod |k|\) and \((p+p'-N)k>0\), evaluating the remaining real coefficient at \(d=(p+p'-N)/k\). For each fixed \(|k|\), the prime residues \(a,N-a\) must both be admissible; \(|k|=1\) is included. In particular the switched critical region has **both** \(d,|k|\asymp Q\), not an independent exponent model.

## A provable small Ramanujan-divisor principal transfer

For \(D\le N^{1/6-\epsilon_0}\) with fixed positive \(\epsilon_0\), consider only the true off-diagonal \(d\le D\) in (1). Under RH, for each fixed y in the compact support and all fixed y-derivatives the standard Möbius square-root bound and partial summation in b give
\[
 |B_\Omega(y,d)|+\operatorname{TV}_y B_\Omega(y,d)
     \ll_{\epsilon} N^\epsilon\sqrt{Q/d}.
\]
Here \(q/Q\gg L^{-D_1}\), so the needed fixed-order x and y derivatives of Heath-Brown's smooth h are bounded by powers of \(L\) from its defining smooth finite sums (or Lemmas 4–6); partial summation after the smooth q-patch needs only finitely many such derivatives. This estimate is on the actual kernel and is not a claim of pointwise cancellation in either prime variable.

Write \(p_c(t)=w(t/N)/\log t\), and set \(J(\ell)=\int p_c(u)p_c(N+\ell-u)du\). Define \(\rho(d,N)=\#\{a\bmod d:(a,d)=(N-a,d)=1\}\), \(g_N(d)=d\rho(d,N)/\phi(d)^2\). Then the true block is, under Dirichlet GRH,
\[
 \frac{c_Q}{Q^2}\int_{\mathbb R}J(\ell)\sum_{d\le D}
                 g_N(d)B_\Omega(\ell/Q^2,d)\,d\ell+o(H).      \tag{2}
\]
To check the errors, freeze the second genuine prime \(p'\). Apply the uniform GRH maximal prime progression estimate to the first prime at \(p\equiv N-p'\bmod d\), taking its exact \(\ell\)-weight by partial summation. A nonunit progression has no central primes because \(d<Q\ll N\). In the unit case the principal has residue density \(1/\phi(d)\). The error summed over \(p'\), then d, and with the external \(Q^{-2}\), is
\[
 \ll_\epsilon N^\epsilon N^{3/2}D^{3/2}/Q^{3/2}.
\]
The excluded single possible \(p=N-p'\) costs less. In this principal, use divisor inclusion–exclusion \(1_{(N-p',d)=1}\) and the actual GRH prime progression estimate on the second prime (which is also d-unit since p'>d). This leaves the factor \(\rho(d,N)/\phi(d)\). The varying weight in \(p'\) is a convolution of its clipped p-density with the true \(\ell\)-kernel; its bounded variation is at most \(O_\epsilon(Q^2 N^\epsilon\sqrt{Q/d})\), because the \(\ell\)-kernel lives on length \(O(Q^2)\), and one may take the variation on the fixed left radial profile after changing p to \(\ell\). Thus the second error is \(\ll_\epsilon N^\epsilon\sqrt{NQD}\), including all divisor summations. Both errors are power-small in the stated D range. This proves the exact AP model (2) for this actual selected block. Nothing asserts that the model itself is zero for a truncated d-band.

The same uniform per-progression route is not a critical-rectangle bound: taking \(d\asymp Q\) leaves the first absolute error at \(N^{3/2+o(1)}\). Nor can \(R_w(N+kd)\) be silently replaced by a neighboring-target mean. At the critical rectangle \(d,k\asymp Q\) there are roughly \(Q^2\) weighted product labels and the kernel remembers the composite labels even when several labels give the same shifted even integer. The signed centered correlation of those exact prime-pair counts with the genuine coefficients is the unresolved dual term.
## Full transition: the apparently critical root-by-root dual box cancels identically

This section supersedes the preceding paragraph's discussion of the d,k-near-root obstruction **when the entire high q transition is used**. The earlier warning remains correct for an arbitrary single q subpatch. Take the actual partition \(q\le U\) versus \(q>U\), \(U=Q/L^{D_1}<Q/2\), with the full cutoff \(K_x(y)=\eta(y)h(x,y)\), no numerator clipping. Relative to the conventional Heath-Brown seed \(\omega\) supported on \((1/2,1)\), recall the exact defining formula
\[
 h(x,y)=\sum_{j\ge1}\frac1{xj}\left[\omega(xj)-\omega\!\left(\frac{|y|}{xj}\right)\right].
\]
The sums are finite for fixed x,y. Möbius convolution with the companion scale is therefore exact even at \(y=0\):
\[
 \sum_{b\ge1}\mu(b)K_{db/Q}(y)
 =\frac Qd\,\eta(y)\left[\omega(d/Q)-\omega(|y|Q/d)\right].       \tag{3}
\]
To verify, set \(c=bj\); its coefficient is \(\sum_{b\mid c}\mu(b)\), which is one only at \(c=1\). The external \(\eta(y)\) is the same for both terms, including both signs of y; its multiplication never changes under a divisor switch. Formula (3) does not require RH, and the separate prime weights \(w\) are untouched.

In the full high-q patch and \(d>U\), every b satisfies \(db>U\), so (3) already holds on the high-q patch. At \(\ell=kd\ne0\) the exact coefficient \(dB_\mathrm{high}(k d/Q^2,d)\) therefore becomes
\[
 Q\,\eta(\ell/Q^2)\,[\omega(d/Q)-\omega(|k|/Q)].
\]
It changes sign under \(d\leftrightarrow|k|\) with the sign of k kept fixed. Both ordered divisor choices contribute to the same literal \(R_w(N+\ell)\); the whole symmetric region \(d,|k|>U\), including every symmetrically selected near-root box and the subfamily in which at least one of d or \(|k|\) is prime, cancels **exactly** for each signed shift. This does not separately remove the asymmetric subfamily “d prime, \(|k|\) arbitrary,” or an individual q slab.

For a concise expression of the survivor, let
\[
 B_{\le U}(y,d)=\sum_{b\le U/d}\mu(b)K_{db/Q}(y),\quad
 \omega_{\le U}=\frac{c_Q}{Q^2}\sum_{q\le U}\phi(q)K_{q/Q}(0).
\]
For each \(\ell\ne0\), the sum of (3) over all \(d\mid\ell\) vanishes by the same involution, so the true full high-q packet is exactly
\[
 S_{>U}
  =(1-\omega_{\le U})G_w
    -\frac{c_Q}{Q^2}\sum_{d\le U} d\sum_{k\ne0}
      B_{\le U}(kd/Q^2,d)\,R_w(N+kd).                          \tag{4}
\]
The coefficient 1 here is exact, from the original delta identity at the zero integer. This is also a literal short-progression interpretation: one may sum over the two actual primes with \(p+p'\equiv N\bmod d\), \(p+p'\ne N\), using the exact weight \(d B_{\le U}((p+p'-N)/Q^2,d)\). The finite b-sums may equivalently be compressed using
\[
 d B_{\le U}(kd/Q^2,d)=Q\eta(kd/Q^2)
   \sum_{c\ge1}\frac{\sum_{b\mid c,\ b\le U/d}\mu(b)}c
     \left[\omega(dc/Q)-\omega\!\left(\frac{|k|}{c Q}\right)\right].
\]
Thus the true hard q cutoff survives inside a truncated divisor sum; replacing it by \(\mu*1\) would be false.

Finally \(\omega_{\le U}\asymp U/Q\), so the high diagonal coefficient in (4) tends to **one**, not zero. Indeed \(K_x(0)=h(x,0)=x^{-1}\int \omega(v)/v\,dv+O(1)\) as \(x\to0\) by smooth summation, \(\eta(0)=1\), and \(\sum_{q\le U}\phi(q)/q=U/\zeta(2)+O(\log U)\). Consequently even modeling the whole surviving shifted sum to \(o(H)\) can just recover \(S_{>U}=G_w-\xi H+o(H)\), the same identity. To infer binary Goldbach through division by the missing diagonal coefficient one would need a comparable new signed error smaller than \(\omega_{\le U}H\); the current GRH low-q square norm from the direct δ proof is only \(O((U/Q)N L^C)\). The exact symmetric dual cancellation removes the apparent two-prime critical rectangle but is not itself a solution of the actual high-conductor sign problem.