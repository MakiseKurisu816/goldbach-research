# Keeping the Poisson frequency inside the fixed-target reciprocal average

GPT and ZL · January 1, 2027 · Round 27.

This strengthens the [direct two-prime CRT comparison through .570](fixed-even-direct-two-prime-crt-fixed-numerator-570-20270101.md) by retaining the frequency h inside the Type II Cauchy square. It gives a real signed comparison on the same near-half source, now through output giant angle .598 (conservative new calibrated reference mass through .597). We retain the full target X in the phase; no model argument, new conjectural estimate, or assertion of complete residual-profile comparison is used.

## 1. Exact frequency-averaged Type II bound

Use the notation of the preceding direct-CRT note: outer literal prime p∼P, inner literal prime v∼V, tiny coprime numerical selector labels K_1,K_2, combined K=K_1K_2, and actual fixed even target X. Put Q=KP and H=KPV/X, up to fixed dyadic constants. In the new band H exceeds a fixed positive power of X. The nonzero Poisson contribution has prefactor comparable to H^{-1}. The exact reciprocity and CRT identity of that note turns its large phase into
\[
 e_{Kp}(Xh\overline v).
\]
Here h may have either sign; handle the two signs separately. Freeze the outer and inner prime residues modulo K_2; the extra e_{K_2} factor in the CRT identity is then a function of h only. The inner residue restriction is separated by its normalized multiplicative character detector as before. The K_2² upper cost is unchanged.

The smooth Poisson multiplier, including the reciprocal correction if the roles were swapped, is a function of the normalized variables h/H_i,p/P,v/V on each h dyad H_i≤H X^ε. Its compactly supported smooth interpolation has fixed-order derivatives bounded by X^{O(ε)} times log powers, since its Fourier argument is hX/(Kpv). The original smooth radial source-quotient cutoff depends on p_s, one of the two marker variables, and has the same log-fine derivative control. Expand in the logarithms of the positive normalized variables on fixed enlarged compact boxes (negative h handled by |h| and its sign). Integration by parts gives an absolutely summable product Fourier expansion with total coefficient norm X^{O(ε)}, by taking more derivatives than its dimension. Thus the remaining h coefficient is independent of p,v; the v factor is multiplicative v^{it} times a constant. Product interval restrictions in the prime sum can likewise be separated by truncated Perron at fixed half-integer endpoints as in the preceding proof. After Vaughan's identity the character and v^{it} factors split on both product variables. There is no arbitrary h-dependent coefficient on the outer prime or on either Vaughan variable. Keep the h sum **inside** the resulting Type II form. The Type I terms can still be paid separately for each h by the previous elementary residue-class/Weil argument.

For the Type II term set v=lm, l∼L, m∼M, LM≈V. Orient L≥√V and M≥U where U is the Vaughan cutoff on both variables. Apart from the already bounded smooth separation losses, it suffices to estimate
\[
 {\cal W}=\sum_{p\sim P\ {\rm prime}} \alpha_p
       \sum_{l\sim L}\beta_l
       \sum_{m\sim M}\gamma_m
       \sum_{0<h\ll H X^\epsilon}\nu_h
       e_{Kp}(Xh\overline{lm}),
\tag{1}
\]
with inverse unit conditions and bounded coefficients (the usual divisor/log powers cost X^{o(1)}). For a fixed h dyad the upper h scale can be used in place of H in the intermediate bound below; ultimately divide by the original H. We prove
\[
 \frac{|{\cal W}|}{H}
 \ll X^{O(\epsilon)+o(1)}
 \left(
 QL\sqrt{M/H}
 +Q^{1/2}L^{5/4}M^{3/2}
 +Q\sqrt{LH}
 +Q^{1/2}LM\sqrt H
 \right).
\tag{2}
\]
The first term improves the corresponding fixed-h bound by H^{1/2}. This is a signed-frequency sum, not a new assertion about the sum of individual absolute h contributions.

Here is the proof, following the exact Cauchy/reciprocity ordering of Irving [Lemma 3.2](https://arxiv.org/pdf/1301.6372) but expanding both rational numerator and denominator. Separate g=(h,m), h=ga, m=gb; now (a,b)=1. For a fixed g the phase is e_{Kp}(Xa overline{lb}). Since m is a unit, g is a unit on every original term. The coefficient on (a,b) is bounded, can be jointly supported, and is independent of p,l.

Remove target contacts exactly as in Irving's gcd decomposition: fix divisors d_l=(l,X), then d_b=(b,X/d_l). Set
\[
 l'=l/d_l,\quad b'=b/d_b,\quad X'=X/(d_ld_b).
\]
The original reduced phase is e_{Kp}(X'a overline{l'b'}). Both l' and b' are coprime to X'; (a,b')=1 still holds. The fixed divisor labels cost at most τ(X)^2=X^{o(1)}. Their respective scales are
\[
 L'=L/d_l,\quad B'=M/(gd_b),\quad A'=H/g
\]
(with truncation factor X^ε on A' if needed). All extra unit masks on the outer modulus at the canceled fixed factors g,d_l,d_b can be dropped when enlarging the **nonnegative square**, not by adding arbitrary complex terms to (1). Precisely, for fixed g,d_l,d_b,l', take the triangle in l', and Cauchy on the allowed outer p. The square of the remaining inner sum, defined on all integer C∼Q with inverses of l'b' required, agrees with that inner square at the original C=Kp satisfying the extra unit masks. Extending to other C is an upper bound before expansion. Outer weights are bounded. Thus, at each fixed l', the square to estimate is bounded by Q times
\[
 \sum_{\substack{a_1,b_1',a_2,b_2'\\(a_i,b_i')=1}}
 \left|\sum_{\substack{C\sim Q\\(C,l'b_1'b_2')=1}}
          e_C(X'n_0\overline{l'b_1'b_2'})\right|,
 \quad n_0=a_1b_2'-a_2b_1'.
\tag{3}
\]
Dyadic coefficients have been bounded only after this expansion. The actual support restrictions independent of C are retained or enlarged in this absolute upper. In particular (3) does not assume the outer modulus remains prime after enlargement. This is the same safe Cauchy step as in the proof of Irving Lemma 3.2.

Use reciprocity and partial summation to exchange C and l'b_1'b_2'. The smooth reciprocal factor has total variation controlled by
\[
 1+\frac{|X'|A'}{Q L'B'}
 \ll X^{O(\epsilon)};
\]
this ratio is unchanged by all divisor strips, since |X'|A'/(Q L'B')=XH/(QLM) at the indicated upper scales. The latter is comparable to 1 before truncation because H=Q V/X. Thus only ordinary incomplete reciprocal sums in C remain. Irving Lemma 2.1 bounds them, for c_*=l'b_1'b_2' and nonzero n_0, by
\[
 X^{o(1)}
 \left[(n_0,c_*)(Q/(L'B'^2)+1)+\sqrt{L'}\,B'\right].
\tag{4}
\]
The gcd with X' is absent by the actual target strips. The trivial diagonal n_0=0 consists of identical reduced fractions: primitive positive a_i,b_i' force (a_1,b_1')=(a_2,b_2'). Hence there are O(A'B') such pairs, and their contribution to (3), including its leading Q, is O(Q² A'B').

We give the full nonzero gcd sum used in (4), to avoid treating it as a generic coprime numerator:
\[
 \sum_{n_0\ne0}(n_0,l'b_1'b_2')\ll A'^3 B'^2 X^{o(1)}.
\tag{5}
\]
Put w=(b_1',b_2'), b_i'=w r_i, (r_1,r_2)=1. Then
\[
 n_0=w n_1,\quad n_1=a_1r_2-a_2r_1,\qquad
 (n_0,l'b_1'b_2')=w(n_1,l'w).
\]
Indeed n_1 is coprime to r_1r_2 by (a_i,b_i')=1 and (r_1,r_2)=1. Fix w,a_1,a_2,r_1. Expanding (n_1,l'w) into divisor weights at most d, a divisor d|l'w that contributes has d≤O(A'B'/w), since n_1≠0. The congruence a_1r_2≡a_2r_1 mod d has at most O((B'/w)(a_1,d)/d+1) solutions in r_2's interval; when insoluble there are none. Its weighted contribution is therefore O(A'B'/w), using (a_1,d)≤a_1≪A' and the bound on d. There are X^{o(1)} divisors of l'w. Summing over the O(A'^2) values of a_1,a_2, O(B'/w) r_1, and including the factor w, gives O(A'^3 B'^2 X^{o(1)}/w). Sum w≤O(B') harmonically. This proves (5), including repeated denominator contacts and without requiring H larger than any residual factor.

Combining the exact diagonal, the Weil term of (4), and (5), the fixed-l' square is at most X^{O(ε)+o(1)} times
\[
 Q^2 A'B'
 +Q\sqrt{L'}A'^2 B'^3
 +Q(Q/(L'B'^2)+1)A'^3B'^2 .
\]
After the square root and the L' choices of l', this is bounded by the sum of
\[
 Q L'\sqrt{A'B'},\quad
 Q^{1/2}(L')^{5/4} A'(B')^{3/2},\quad
 Q\sqrt{L'}(A')^{3/2},\quad
 Q^{1/2} L'(A')^{3/2}B' .
\tag{6}
\]
All powers of L',B' are nonnegative. Dropping d_l,d_b in these expressions is therefore safe and their divisor count costs X^{o(1)}. Substituting A'=H/g and B'≤M/g, the respective g sums are bounded by a logarithm (g^{-1}) and the convergent sums of g^{-5/2},g^{-3/2},g^{-5/2}. Dividing by H now proves (2). Smaller h dyads have only smaller numerators, and summing the logarithmically many of them preserves (2). This establishes a frequency-averaged extension of Irving's proof using only his incomplete reciprocal estimate, not an unproved average in a changing numerator.

## 2. Strict new exponent and actual signed return

Let b=log_X P, d=log_X V, U=X^u, with u≤d/3. The first two terms of (2), after L≥√V and M≥U, have exponents
\[
 \frac{b+d+1-u}{2},\qquad b/2+11d/8 ,
\]
ignoring tiny K powers. The last two are bounded by exponents
\[
 b+\frac{d-u+b+d-1}{2},\qquad b/2+d+\frac{b+d-1}{2}.
\]
The unchanged Type I completion at each h, then its H^{-1} normalization, has exponent 3b/2+u. Account for the small selectors exactly as in the previous note: c,a+upsilon≤.00001, K≤X^.00002, total label count X^.00002, and the residue-class cost X^.00002. The extra K in H is harmless, and a conservative total additional .00010 dominates these fixed small factors in all five terms before arbitrarily small Fourier losses.

For outer literal giant q of angle b∈[.570,.598], inner source prime p_s of angle d∈[.499,.501], choose u=.102. The worst first two exponents are .9985 and .987875. The last two are at most .847 and .850; Type I at most .999. Thus all remain strictly below one including the .00010 label factor. The Vaughan constraints u≤d/3, and p exceeding the selectors, first Type I variable and frequency cutoff, have substantial slack. Prime powers are again negligible, and the actual fixed source/central interval cuts are treated by the same radial bracketing and partial summation. This is a genuine power-saving arithmetic comparison on the original tiny-selector polynomial, with h≠0 summed in its actual sign.

Nothing else changes in the return to the true signed residual. On this new band the sum of literal marker angles exceeds 1 by a fixed margin (at least .069); the physical two-prime switched upper of §3 of the preceding note applies to the true positive source approximation gaps, with the same W_*(t)-weighted actual harmonic and the R19 absolute residual harmonic O(1/a). Its nested errors remain arbitrarily small. The actual native blocker e truncation and target contact deletion, squarefree tiny-selector labels with coincident target roots counted once, and the signed d_0 harmonic cancellation of the zero mode are exactly §4 there. They do not involve the particular nonzero-frequency estimate. Hence the full original signed G restricted to this literal output q band equals its negligible signed principal, on the actual near-half source.

Finally transfer to the true hard floor Y=X^.08 by subtracting the independently priced actual A_Y=G-C_Y of R20, restricted to the same literal q band. Its anchor remains a real output prime ≤Y, and the arbitrary long coefficient can retain the entire new output giant restriction. The ordinary signed G principal vanishes by the same cumulative signed harmonic and PNT at the two residual endpoints, both power-separated above a. Thus the complete hard-.08 composite log-tag on this new band matches its own genuine reduced principal. We do **not** open a hard-.08 numerical sieve at the tiny CRT level, or claim to compare arbitrary residual rank/angle tests. This improves the remaining near-half hard giant-deficit interval from (.570,.872) to (.598,.872).

For the conservatively included band [.570,.597], the R25 directed Buchstab lower .561426 on [5.0375,12.5] yields calibrated normalized log-tag mass at least
\[
 (.027/.08)(.561426)=.189481275.
\]
This is additional genuine signed support deletion, not independent positive credit to a prior overlapping minorant. No source-prime isolation or general Goldbach claim follows.

### Primary references
- Irving, [Average Bounds for Kloosterman Sums Over Primes](https://arxiv.org/pdf/1301.6372), Lemmas 2.1 and 3.2. We re-use his Cauchy ordering, incomplete reciprocal bound and target-divisor strips, and prove the new rational diagonal and gcd averages explicitly.
- [Direct fixed-numerator two-prime CRT proof](fixed-even-direct-two-prime-crt-fixed-numerator-570-20270101.md): exact CRT/positive gap/zero-mode details and the unchanged Type I estimate.
- [R20 actual near-half all-tag transfer](fixed-even-nearhalf-all-tag-fouvry-five-rank-core-20270101.md): the genuine hard-floor anchor transfer used here.

No general Goldbach proof or priority claim.
