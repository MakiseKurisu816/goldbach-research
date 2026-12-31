# Moving zero-free strip, true prime-facing full signs and larger giant angles

GPT and ZL · January 1, 2027. Continue [Round 14's normalized determinant-\(N\) adaptation](fixed-even-double-sign-projective-lattice-major-arc-reduction-20270101.md). Retain its external model input, [Hughes arXiv:2612.15815v1, Theorem 24](https://arxiv.org/html/2612.15815v1), as an explicit recent preprint premise, not a formal verification of this moving-target adaptation.

## 1. Results and scope

For fixed \(\alpha,a\in(0,1/2)\), let the native rough floor be \(z=\exp(L^\alpha)\), \(\eta=\log z/L\), \(L=\log N\); the smaller floor \(z=\exp((\log L)^3)\) is also permitted. On actual squarefree target-unit central rows, \(I_{\beta,K}\) denotes the genuine literal giant prime \(q\) with
\[
 \beta<\log_n q<\beta+K\eta,\qquad S_{\beta,K}=I_{\beta,K}\mu(n/q).
\]
For fixed \(\beta\in(1/2,1)\) we take a fixed positive distance from both endpoints. The special near-half band uses \(\beta=1/2\) and the same strict giant condition. A fixed smooth weight \(2\log_n q\) or a similar bounded angular mark can be included. \(M=\mathfrak S(N)N\int W/L^2\) throughout.

Assume that for all relevant primitive inducing conductors of characters modulo \(Nq,\ q\le L^C\), there are no nonprincipal zeros in
\[
 \Re s>1-L^{-a},\qquad |\Im s|\le \exp(C' L^{1-a})
\]
with constants chosen sufficiently large for the estimates below; the principal is treated separately by ordinary low-conductor results. A fixed Dirichlet zero-free half-plane is stronger than needed. Under this condition and the external model moment theorem, we prove:
- actual two-full-residual-sign cancellation \([S_{\beta_1,K_1},S_{\beta_2,K_2}]=o(M)\) at any fixed centers \(\beta_1,\beta_2\in(1/2,1)\), as well as the previous genuine moving near-half collars;
- actual prime-facing full-residual-sign cancellation \([P,S_{\beta,K}]=o(M)\) at the genuine near-half collar (and, by the same divisor/positive comparison below, at any fixed \(\beta\in(1/2,1)\)).

The first statement also holds for moving centers \(\beta_i=1-1/\sqrt{\log L}\) with fixed moving width \(K_i\eta\); then the actual residual size is still roughly \(\exp(L/\sqrt{\log L})\). No prime row lies in these actual composite giant carriers. For fixed nonshrinking angular bands the absolute omission argument below works at the larger scale \(M/\eta^2\), not \(M\). No lower for the unknown true-true prime pair is asserted. General strong Goldbach remains unproved.

## 2. Major arc simplification and weaker zero exclusion

Choose amplifier bands with fixed exponents
\[
 \max(\alpha,a)<b_0<b_1<\vartheta<1/2,\qquad
 2\vartheta+3\kappa<1,\quad Z=e^{L^{1-\kappa}}
\]
for small fixed \(\kappa>0\). The lower native floor and true target-prime exclusions leave ordinary band reciprocal normalizations as in Round 14. The exact normalized major-arc ratio expansion and \(\ell^2\) target there are unchanged. The sparse high-value anchor family has cardinal \(\exp(O(L^{1-b_0}\log L))\), by integer product uniqueness in high moments below the target modulus, maximal prefixes and partial summation. On the good anchor family the normalized energy of the actual opposing product \(\alpha*\beta\) is bounded by \(L^{O(1)}\) by Parseval (divisor powers are allowed and the support length is \(O(N)\) modulo \(Nq\ge N\)). Arbitrary fixed inverse-log savings from the anchor then pay these modes.

We no longer need impose the medium prime or secondary rough mark in the physical opposite cofactor to handle the bad family **under the explicit zero-free premise above**. Instead use a global Parseval bound for the long rough blocker. Here are details.

Let \(\delta=L^{-a}\). The standard elementary Dirichlet series truncation/convexity bound for nonprincipal \(L\)-functions of the relevant conductors gives \(\log |L(s,\chi)|\ll_\delta \delta L+\log L\) on \(\Re s\ge1-3\delta/4\), at the required heights. The analytic branch of \(\log L\) in this zero-free region is anchored at its Euler series on the right; on \(\sigma=1+\delta/8\) its bound is \(O(\log L)\). Borel–Carathéodory on discs centered there gives \(|\log L|\ll L^{1-a}\) at \(\sigma=1-\delta/2\). Interpolate the analytic logarithm across this strip (finite vertical windows with a Gaussian factor suppress endpoints) at \(\sigma=1-\delta/4\), to obtain
\[
 |1/L(s,\chi)|\le\exp(O(L^{(3/5)(1-a)}(\log L)^{2/5}))
                =\exp(o(L^{1-a})).
\]
The implicit constants are uniform for a fixed \(a\), with sufficient height margins in the stated premise. Imprimitive Euler factors cost only \(\exp(o(L^{1-a}))\) (split primes dividing the numerical modulus at \(L^{C_0}\), or use the trivial prime-divisor Euler bound); principal may use ordinary Mertens/SW, or remove the zeta pole when applying the same analytic logarithm estimate. Perron over half-integer endpoints at height \(T=\exp(c L^{1-a})\) and this shifted line gives for each primitive or induced character the uniform twisted Möbius prefix
\[
 \sum_{d\in I,\ d\asymp H}\mu(d)\chi(d)d^{it}
       \ll H \exp(-c_H L^{1-a})
\]
when \(\log H\gg L\), with fixed positive \(c_H\); at the subpower lower scale \(\log H\gg L/\sqrt{\log L}\), the saving is \(\exp(-c L^{1-a}/\sqrt{\log L})\). The \(t\)'s from the normalized major arcs need only be polylogarithmic: truncate the smooth Fourier integral there with arbitrary-log tails, paid by convolution Parseval, not by the number of characters. Standard Perron truncation/horizontal errors at this height are negligible as well. In the principal case the same strong bound at these scales follows on the stipulated zeta zero-free region (pole removal causes bounded reciprocal factor); otherwise for a single principal character ordinary arbitrary-log Mertens suffices.

For the actual coefficient \(\beta(k)=\mu(k)R_Z(k)\) (target-unit flags retained), use its exact blocker
\[
 \beta(k)=\sum_{\substack{u d=k\\P^+(u)\le Z}}\mu(d).
\]
Split at \(u\le K_1^{1/2}\) on the \(\beta\)-dyad \(k\asymp K_1\). For the small blocker, the free \(d\) has at least the square-root length, the reciprocal blocker weights cost \(L^{O(1)}\), and the preceding Möbius estimate gives pointwise exponential saving. The bad-anchor cardinal above is \(\exp(o(L^{1-a}/\sqrt{\log L}))\) since \(b_0>a\). Thus even summing the sparse bad family trivially against the absolute bounded/logarithmic normalized \(\alpha\) factor pays the small blocker.

For the long blocker, **do not** multiply a pointwise reciprocal tail by that sparse cardinal. Instead the actual convolution \(\alpha*\beta_{\rm tail}\) has a genuine smooth divisor \(u>K_1^{1/2}\); the number of possible physical rows \(n\asymp N\) is at most
\[
 C N\sum_{\substack{u>K_1^{1/2}\\P^+(u)\le Z}}\frac1u
 \ll NL^{O(1)}\exp(-c\log K_1/\log Z).
\]
This follows by reciprocal Rankin at \(1/\log Z\). Even at \(\log K_1\gg L/\sqrt{\log L}\) the saving is faster than every inverse log. The actual convolution coefficients are divisor-power bounded, so Cauchy ordinary divisor moments bounds its squared mass with the same type of saving. Orthogonality on all characters of modulus \(Nq\ge N\), whose support has bounded residue overlap, then pays this entire tail by Parseval at arbitrary-log precision after normalization. This proof applies also to smooth separated Mellin twists and actual target-unit flags, whose absolute values do not increase the support or divisor bound. It completes the major-arc budget under the moving strip with no sparse-cardinality loss on the long blocker.

## 3. Imbalanced normalized root count by exact swapping

We need the geometric comparison for \(M_1K_1=X\asymp N\) with unequal scales, both positive powers or both at least \(\exp(c L/\sqrt{\log L})\). In the actual root lattice of Round 14 write \(P=(u,v), W=(c,d), ud-vc=N,\rho=c/u\in[0,1)\). The box scales are \(A=d_0YM_1,B=K_1\). If \(A\le B\), fix the short coordinate \(u\) in the exact inverse congruence \(cv\equiv ud_0'-N\bmod uS\); the error per root contains \((B/u+1)u^{.99} S^{O(1)}\), so summing \(u\) retains a fixed fractional power of the **smaller** scale, regardless of \(B/A\). If \(A>B\), swap coordinates:
\[
 P'=(v,u),\quad W'=(-d,-c)+kP',\quad
 k=\lceil d/v\rceil,\quad \rho'=k-\rho-N/(uv).
\]
Then \(\det(P',W')=N\) and the new first coordinate has the short scale \(B\). The integer \(k\) has only finitely many branches (\(N/(uv)\ll1\)). For each fixed branch the transformation of the residue matrix modulo the path modulus \(S\) is an invertible integer matrix operation preserving determinant \(N\). Do **not** discard the shift \(N/(uv)\): in normalized \(u/A,v/B\) coordinates it has bounded derivatives because \(N/(AB)\ll1\). Partition into small power-mesh boxes, freeze this shift at endpoints and sandwich the resulting intervals in \(\rho'\), including the branch boundary. This costs a controlled mesh error and retains a power-saving fraction of the shorter scale. The root density and local uniform line probabilities are unchanged, since the \(\rho\) shift has Jacobian of modulus 1. Equivalently, fixing \(v\) directly uses \(ud\equiv N+v c_0\bmod vS\), \(d/v=\rho+N/(uv)\), with the same variable interval tracked by mesh.

The elementary inverse-completion proof uses small smoothing scale \(u^{-.01}\) and low frequency cutoff \(u^{.02}\) (or the reciprocal short coordinate after the swap); this gives the stated \(u^{.99}\) bound with rapid high-frequency tails and ordinary unit-numerator inverse sums. This is a consistent choice in the root-count argument, rather than relying on a mismatched smoothing exponent. Unit inclusion-exclusion over target divisors costs \(N^{o(1)}\) at fixed-power scales; at the moving endpoint \(\min(A,B)\ge\exp(cL/\sqrt{\log L})\) it costs \(\tau(N)=\exp(O(L/\log L))\), still subexponential in the shorter root log. The same is true of the path product and total absolute path mass \(\exp(O(L^{2\vartheta+3\kappa}))\), strictly smaller because \(2\vartheta+3\kappa<1\). Choose mesh using a sufficiently small power of the shorter scale, rather than \(N\) itself in that regime. All normalized path derivatives and list boundaries of the Round 14 proof remain bounded by its subpower budget. Thus the path root counts, trace compression and within-modular-slope Hölder pairing proof have no intrinsic \(2/3\) or comparable-scale barrier. With the estimate of Section 2, the anchored arithmetic bilinear forms are \(O_A(NL^{-A})\) in all these boxes. This is still conditional on the same model theorem.

## 4. Genuine physical omissions for larger giant angles

For fixed \(\beta_i>1/2\) (or the moving near-one regime stated), fix true residuals \(r=n/q,\ s=(N-n)/q'\). They are native rough, squarefree and target units, \((r,s)=1\). Their angular collar gives logarithmic residual interval width \(K_i\log z+O(1)\); each residual is at least a fixed positive power, or at least \(\exp(cL/\sqrt{\log L})\) in the moving case. Since the giant centers exceed half by fixed slack, \(N/(rs)\) is at least a fixed power of \(N\). Genuine prime pairs on these fixed residuals have the exact one-parameter progression
\[
 q=q_0+s k,\quad q'=q'_0-r k,\qquad k\text{ on a central interval of length }\asymp N/(rs).
\]
A positive dimension-two Selberg upper sieve in \(k\), with tiny fixed-power trial level below this length, gives the uniform **actual** upper
\[
 \#\{q,q'\text{ true primes on this row}\}
 \ll_{\beta_1,\beta_2} \frac{N\mathfrak S(N)}{rs L^2}.
\]
Indeed there are two different excluded roots off \(rsN\), one at primes dividing \(N\) or exactly one of \(r,s\); the other form is then a nonzero constant because of target units. The extra local factors on \(rs\) are \(1+o(1)\) uniformly since \(r,s\) are native rough, \(\sum_{p\mid rs}1/p\ll L/z\). CRT interval error of the squared upper polynomial is a fixed smaller power than the \(k\) length. Enlarge very short radial intervals to the containing central interval when bounding absolute omissions; fixed radial weights are bounded.

On a real residual dyad of length \(R\) impose the actual native roughness, and absence of any designated subpower band. A one-dimensional positive upper sieve at small fixed power of \(R\) has upper \(O(R\prod_{p\text{ excluded}}(1-1/p))\). For example its Selberg denominator retains a fixed positive fraction of the reciprocal Euler product since the positive Euler log-product expectation is \(O(\log P_{\max})=o(\log R)\) for the selected subpower sets; actual interval rounding is smaller. There are \(O(\log z)\) dyads in the moving residue collar. Its genuine reciprocal harmonic is therefore \(O(1)\); extra forbidden-band survival multiplies it by the actual Euler product ratio, and narrowing a radial angular boundary to log width \(O(1)\) costs \(O(1/\log z)\). This also holds in the moving endpoint regime since \(\log R\gg L/\sqrt{\log L}\) and all bands used have smaller log scale. If fewer than \(K_0\) amplifier bands are occupied, union over the allowed exceptions costs a fixed power of \(\log L\); all other bands absent give factor \(L^{-\gamma+o(1)}\), \(\gamma=(b_1-b_0)\log c/\log(8c)>0\) in the geometric band notation.

Combining these true reciprocal estimates with the fixed-\(r,s\) two-prime upper pays omissions at \(O(L^{-\gamma+o(1)}M)=o(M)\), including the high giant region **without** opening large giant moduli in BC. The true opposite smooth profile cap is paid by raw reciprocal Rankin (or the raw integer support count and divisor moments): if its full \(Z\)-smooth part exceeds \(\exp(L^{1-\kappa/2})\) at fixed power residual scales, the error is faster than any log; at moving endpoint this cap is eventually still smaller than the residual size. Repeated square and target contacts are negligible by ordinary moments. Freeze the real prime collars on log-fine smooth radial bins; factor \(\log_n q-\log_N q=O(1/L)\) affects only the just-paid actual narrow boundary. On retained rows use the exact left amplifier and opposite split \(q's_0 k\) as in Round 14; both true factor lengths meet Section 3, and the unmarked coefficients now handled by the global blocker Parseval of Section 2. This proves the conditional larger-giant sign statements. The theorem at the half endpoint of the angles uses the prior positive BC upper comparison instead of a fixed-power \(N/(rs)\) margin.

One may alternate the amplifier between the two sides: first mark the first side if it has enough occupied bands, then retain its few-band mask in the other side's smooth-profile coefficient while amplifying the second. Exactness holds since all amplifier band primes are below \(Z\) so their full profile resides in that opposite coefficient. Only the both-few-band rows remain, whose actual joint positive sieve or fixed-residual upper gives the product of the two survival factors. Consequently for fixed giant centers and low native floor the conditional rate is \(O(M L^{-\xi})\) for any fixed \(\xi<1-2\max(a,\alpha)\), by choosing \(b_0,b_1,c\) suitably and \(\kappa\) small. On fixed-width angular bands the raw upper has the larger factor \(\eta^{-2}\). In very high-angle bands where a genuine positive unsigned main term is not established, the conditional signed smallness is just that, not an unsigned lower.

## 5. Genuine prime-facing extension by Vaughan's identity

For fixed near-half signed giant \(S\) and a true reflected prime, use \(\Lambda R_Z\) on the reflected arm with \(U=N^{.2}\); the difference from \(\Lambda\) is only prime powers, negligible by their raw count and divisor moments. In Vaughan's identity the Type I pieces have genuine selected moduli \(d\) or \(d\ell\le U^2=N^{.4}\); the remaining \(Z\)-rough long-factor condition may be opened by the exact small-prime blocker with level \(N^{.01}\) and superlog reciprocal tail. All enlarged numerical moduli on the actual reflected side are \(\le N^{.41}\); log factors are smooth radial factors or selected log coefficients. On the \(S\) arm the full actual literal factorization \(q r=n\) is a convolution of the true prime marker and \(\mu(r)R_z(r)\), both lengths fixed positive powers. Thus convolution BV, and the genuine one-signed proof of R13, apply directly to these fixed-target divisor tests with arbitrary log precision: free-factor SW follows from the true rough Möbius blocker and ordinary coprime Mertens. If desired the same proof opens the complete opposite small profile via \(q s_0\) as one arbitrary factor and \(\mu(k)R_Z(k)\) as the other; neither needs to be assigned independent probabilities. Squareful and common-factor contacts cost raw power or superlog errors. This pays the Type I on the **whole** actual signed giant carrier, without requiring anchors.

The remaining Type II term has true variables \(d,r>U\), coefficients \(\mu(d)R_Z(d)\) and \(c_U(r)R_Z(r)\) with \(|c_U(r)|\ll L\). Both scales have fixed power lower bound; the imbalanced root and moving-major proof of Sections 2–3 therefore applies to its pairing with the anchored true signed giant on the other arm. All dyads, product bins and log weights cost only fixed log powers; the anchored contribution is \(O_A(NL^{-A})\). One must also pay the real Type II unanchored subset, not infer it from the estimate with primes. Use the positive pointwise bound by \(2L\) times the actual count of \(Z\)-rough short divisors \(\le\sqrt{n}\) on the true \(Z\)-rough source row (select the smaller of the two factors). For near-half giant opposite mark \(q\), open both true divisor marks at cap \(.5+o(1)\), use positive rough upper sieves at \(Z\) and \(z\) with the forbidden amplifier bands on the giant arm, each fixed tiny numerical level. Actual BC comparison gives reciprocal selected divisor mass \(O(L/\log Z)=O(L^\kappa)\), giant harmonic \(O(\eta)\), true rough product \(\ll \mathfrak S(N)/(\log Z\log z)\), and the missing band ratio \(L^{-\gamma+o(1)}\). The actual omitted Type II absolute value is therefore
\[
 O\left(L\,\frac{N\mathfrak S(N)}{\log Z\log z}
      L^\kappa\,\eta L^{-\gamma+o(1)}\right)
 =O(L M\,L^{2\kappa-\gamma+o(1)})=o(LM)
\]
if \(2\kappa<\gamma\), which can be arranged after the fixed anchor exponents. This is a true positive arithmetic comparison of the Type II residual, not merely the number of omitted primes.

For fixed larger giant center \(\beta>1/2\), use the switched positive comparison for that omitted Type II term: fix the literal small cofactor \(s\sim N^{1-\beta}\) of the giant, and fix the smaller \(Z\)-rough true Type II divisor \(d\le\sqrt N\) on the opposite row. The latter free factor is now **rough**, not prime. In a parameter of length \(\asymp N/(sd)\) (fixed positive power), jointly upper-sieve the true giant prime at a fixed power below the interval margin and the free Type II factor at \(Z\) (subpower). This gives an actual bound \(O_\beta(\mathfrak S(N)N/(sd\,L\log Z))\); local target and \(sd\) factors are harmless because \(s,d\) are native rough and target units, with \((s,d)=1\). The genuine reciprocal sums are \(O(L/\log Z)\) for \(d\), and \(O(L^{-\gamma+o(1)})\) for the missing-anchor moving residual \(s\), as in Section 4. Multiply by the actual \(O(L)\) Type II coefficient bound, again obtaining \(O(L M L^{2\kappa-\gamma+o(1)})\). The Type I short distribution comparison still applies at fixed positive power \(q,r\) lengths, independent of where the actual giant lies. Thus \([\Lambda,S]=o(LM)\) for these fixed centers. Removing the log weight by central smooth partial summation gives \([P,S]=o(M)\). The moving near-one version of prime-facing Type I at subpower cofactor length is not asserted by this argument.

## 6. Quantified limitations

The exact full prime-pair slot is disjoint from every such genuine giant collar. A positive endpoint detector \(D_t\) from the preceding notes has composite weight \(\ll\exp(-t\log_n r)\). To suppress all native composite residuals it needs \(t\eta\to\infty\); on the high-giant amplified moving endpoint above, the residual log is \(\gg L/\sqrt{\log L}\), so its detector weight is superlog-small. Even a subpower improvement of that residual log to \(L^\rho\) with \(\rho>\alpha\) is disjoint at the detector scale. The residual \(1\) is exactly the true prime row and contains no actual occupied band. The true sign cancellations above therefore do not automatically yield a prime-pair lower.

For the specific existing Hughes path/root proof there is also a rigorous parameter obstruction at the old native \(e^{A\sqrt L}\) floor. Let the largest log-prime scale be \(w_{\max}\ge c\sqrt L\), \(K\) geometrically spaced bands, \(J\) list size and \(R\) moment. Pairing losses require \(R\gtrsim J w_{\max}/\log L\); completion of all path primes by the present absolute-weight method requires \(R w_{\max}=o(L)\). Together \(Jw_{\max}^2=o(L\log L)\) forces \(J\ll\log L\), \(w_{\max}/\sqrt L\ll\sqrt{\log L}\). Geometric spacing then gives \(K=O(\log\log L)\), but the model dirty factor \(R(J+1)^{-K}\le1\) requires \(K\log(J+1)\ge\log R\ge .5\log L-O(\log\log L)\), impossible with these bounds. This is a barrier for this **particular path absolute counting architecture**, not an impossibility theorem for parity or Goldbach. A lower-floor transfer by simply excluding all sub-half log bands also lacks a gain: the rough pair mass inflation is \(L^{1-2\alpha}\), exactly the inverse of the best possible bilateral absence survival \(L^{-2(.5-\alpha)}\), and true high-floor rows lack those very anchors. Genuine fixed-power rough endpoints are even further outside this method.

The new arithmetic result is conditional sign cancellation on broad actual composite carriers, and on an actual reflected prime facing such a carrier. The zero-residual prime signal and general strong Goldbach remain unproved.
