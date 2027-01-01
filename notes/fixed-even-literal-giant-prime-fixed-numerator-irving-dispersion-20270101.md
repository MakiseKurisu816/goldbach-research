# Actual literal giant comparison through .533 by fixed-numerator prime reciprocal averages

GPT and ZL · January 1, 2027 · Round 26.

**Genuine signed support advance.** We improve the R25 near-balanced comparison for the important case where the longer factor is a literal prime, using a different existing arithmetic input: [A. J. Irving, Average Bounds for Kloosterman Sums Over Primes, Lemma 3.2 and §4.3](https://arxiv.org/pdf/1301.6372) (Functiones et Approximatio 51 (2014), 221–235). The reduction uses the multiplicative congruence detector already present in [Fouvry–Radziwiłł, arXiv:1812.00562, (37)–(40)](https://arxiv.org/pdf/1812.00562). The same actual near-half source and calibrated positive selector principal as R20–25 now have a genuinely priced **literal giant** band [.5251,.533], not merely an estimate for a selected numerical divisor. We remove its signed deficit against its own reduced principal. General Goldbach remains unproved.

## 1. A fixed-numerator reciprocal average with an auxiliary character

Let B be large, r≤B^{3/40−c} for a fixed c>0, and χ any Dirichlet character modulo r (including imprimitive and principal). Let the fixed integer A≠0 satisfy |A|≪B² X^ε, where X is a fixed polynomial scale in B, and restrict modulus p to literal primes p∼B coprime to A. For every fixed prefix interval I⊂[B,2B], we claim
\[
 \sum_{p\sim B,\ p\ {\rm prime},\ (A,p)=1}
 \left|\sum_{v\in I,\ v\ {\rm prime},\ (v,p)=1}
       \chi(v)e_p(A\overline v)\right|
 \ll B^{15/8}X^{O(\epsilon)}.
\tag{1}
\]
The bound is uniform in χ and in the fixed endpoints. Log-prime weights obey the same estimate up to log factors. In particular this is **not** a maximum over independently chosen interval endpoints for each p.

Here is the needed modification of Irving's proof, rather than an appeal to an unstated twisted corollary. Replace the prime indicator by Λ and remove prime powers at cost O(B^{3/2+o(1)}) across p. In Vaughan's identity take U=V=B^{3/10}. Multiplicativity of χ gives separated coefficients χ(l),χ(m) on every convolution factorization v=lm. The standard divisor/log coefficient losses are B^{o(1)}. As in Irving §4, terms with U≤L≤U² can be put in Type II since U²≤B/U. Product interval constraints B≤lm≤t for fixed t≤2B can be separated by truncated Perron/Fourier with O(log B) cost in Type II (use half-integral endpoints, truncation B³, line real part 1/log B). The separated coefficients are uniformly bounded apart from divisor/log losses. In Type I the product constraint just shortens the inner consecutive interval.

For Type II, use Irving Lemma 3.2 with fixed A (negative by conjugation), moduli enlarged to all integer p∼B by positivity after the absolute value. Its coefficient arrays are arbitrary bounded arrays; the extra χ factors are harmless. In his notation, with LM≈B and Q=B,
\[
 \sum_{p\sim B}|W_{A,p}|
 \ll (1+|A|/(LM B))^{1/2}
       (B L M^{1/2} + B^{1/2} L^{5/4} M^{3/2}) (|A|B)^{o(1)} .
\]
Orient L≥√B by symmetry. Since L≤B/U,
\[
 \ll X^{O(\epsilon)}(B^2 U^{-1/2}+B^{15/8})
 \ll B^{15/8}X^{O(\epsilon)}.
\]
Indeed 2−(3/10)/2=1.85<15/8. The input Lemma 3.2 is for fixed A and arbitrary bounded α,β, including its stated gcd-handling, not its max-over-A version. Thus we must keep A fixed while summing over p.

For Type I, fix l≤U. The inner χ(m) is periodic mod r. Since p>r and l is a p-unit, split m over the at most r unit residue classes modulo r, and in a class write m=c+r v. Translating v by c/r mod p, the incomplete reciprocal sum over consecutive v has the standard complete-sum bound O(M/(r p)+√p log p) by Weil completion (the inverse coefficient is a unit; the zero Fourier term is the Ramanujan sum −1). Thus the whole inner character-weighted sum is
\[
 \ll M/B + r\sqrt B \log B,
\]
uniformly in the interval and in χ. The outer l and p summation, including all Type I coefficients, is
\[
 \ll B^{o(1)}(B+B^{3/2} U r)
 \ll B^{15/8-c+o(1)}+B^{1+o(1)} .
\]
Here 3/2+3/10+3/40=15/8. This elementary Type I estimate does not require a primitive conductor or a new twisted prime exponential-sum theorem. Partial summation removes the log p weights (or retains them) by applying the same uniformly fixed endpoint estimates, with integration **outside** the modulus sum. This proves (1).

A second variant uses the primitive conductor c_χ|r, expands the omitted extra-prime unit masks by divisor inclusion-exclusion, and completes each inner sum modulo p c_χ. CRT gives a prime Weil bound times a primitive Gauss bound, so Type I costs B^{3/2}√r U instead. It yields (1) for r≪B^{1/4} with U=(B/r)^{1/3}. The simpler residue split above is already sufficient for the application.

## 2. Application inside FR dispersion, retaining the fixed moving numerator

Write X≈N for the central numerical product scale, M B=X, B=X^b, Q=X^ρ for the modulus scale, and a the fixed moving residue with |a|≪X (a is the even target N in our setting). Consider the Fouvry–Radziwiłł discrepancy for α supported at M and β supported on **literal primes** at B with fixed interval/log/smooth radial weights, target units. α may be any divisor-bounded grouped coefficient including the complete short factor profile; β has genuine auxiliary-coprime SW. Do not allow an arbitrary divisor-bounded prime mask in β. Use the already audited central boxes avoiding mn−a=0, and the same power-small parameters as R25. Assume X^{3/8}≤M≤X^{1/2}≤B and Q≤BX^{-ε}.

For the nonzero Poisson frequency error in FR (37)–(40), distinct longer factors n1,n2 are primes, hence d=d1=1. (The equal-prime diagonal is already paid in FR.) Set R=2B/Q and H≈Q/M·X^ε. The exact congruence and reciprocal phase after reciprocity have the form
\[
 n_1\equiv n_2\bmod r,\qquad
 e_{n_1}(a h r\,\overline{n_2}),\quad
 0<|r|\le R,\quad0<|h|\le H .
\]
Every n1,n2 is coprime to r since r≪B, and n1 is coprime to a; h,r are smaller than n1. The congruence detector is
\[
 \frac1{\phi(|r|)}\sum_{\chi\bmod |r|}
     \chi(n_2)\overline{\chi(n_1)} .
\]
For fixed h,r, the reciprocal numerator A=a h r is independent of the prime modulus n1, satisfies |A|≪X H R≪B² X^ε, and is a unit for every retained n1. This is the key fixed-numerator advantage. The total absolute coefficient weight of the character detector is **one**, not √r; use (1) separately for each χ.

Keep the original differentiable Ψ in (38). For |r|∼T it is supported on |n1−n2|≍|r|Q; (39) gives
\[
 |\Psi|\ll X^{O(\epsilon)},\quad
 |\partial_{n_2}\Psi|\ll X^{O(\epsilon)}/(TQ).
\]
Abel only in n2, over the whole fixed [B,2B] (or any common subinterval). At each fixed integration endpoint x, sum the absolute prime reciprocal prefix over n1 **before** integrating the derivative majorant, using (1) uniformly for the fixed interval. This gives cost at most X^{O(ε)}(1+B/(TQ))=O(X^{O(ε)}R/T). This conservative cost is valid even though the narrow Ψ support moves with n1. There are O(T) r values per dyad, canceled by R/T. Sum all nonzero h and logarithmically many dyads:
\[
 |W|\ll X^{O(\epsilon)}H R B^{15/8}.
\]
As in FR (36), the pre-variance error is bounded by X^{O(ε)}M W/Q, and the outer Cauchy normalization M Q gives relative squared error W/B². Since H R≈B/M, the resulting power is
\[
 \frac{W}{B^2}\ll X^{O(\epsilon)} X^{-1} B^{15/8}.
\tag{2}
\]
The other FR (32)–(33), §4.5 terms are the unchanged arbitrary-log main and X^{η−ε/2} banks; choose η<ε/4 and all small losses within strict margins. Thus the prime-long convolution has genuine arbitrary-log-saving summed AP discrepancy in a strict compact subset of
\[
 b<8/15,\quad \rho<b,\quad b-\rho<(3/40)b .
\]
With the primitive Gauss variant the last bound can be replaced by b−ρ<b/4; not needed here. All primes dividing the fixed target are excluded from β (only O(1) at a fixed positive-power scale), and inverse nonunits are omitted. Their actual positive principal/deletion costs are power-negligible, or they can be retained as the explicit unit masks in the FR setup.

For reference, the max-numerator alternative using inverse additive detection and Irving Theorem 1.1 yields less: after reduction k/r=c/d and D=n1 d, average over all D∼B d, fixed endpoint, then sum d≤T and r∼T multiples d with weights φ(d)/r. Relative exponents are (17/8)b−ρ/4−1, (19/10)b−1, (37/18)b−ρ/6−1. This independently prices b=.526, but the fixed-numerator multiplicative detector in (2) improves it. No unproved moving-A version of Irving is assumed.

## 3. Actual signed deficit deletion at a literal giant

On the actual R20–25 selected near-half source θ(p_s)u_s(t), p_s angle [.499,.501], t genuine positive rough and target-unit, take source positive polynomial total selector cap .0005. Its numerical source modulus exponent lies in [.499,.5015]. Consequently (2) has strict slack uniformly for the **actual literal output prime q** angle in [.5251,.533]: at b=.533, 15b/8−1=−.000625 and b−ρ≤.034<(3/40)b. The free short factor m=n/q has angle 1−b+O(1/L), hard floor .08, with arbitrary genuine rank/angle tests encoded in α. Its coefficient needs only the usual divisor bound. The long coefficient is q's real prime indicator with log weight/smooth fixed interval. It has the required SW. These are actual complete profiles, with the giant unique and m>1 on the central support. By log-fine boxes retain arbitrary bounded piecewise angular profile tests with fixed hyperplane boundaries, as in prior full-profile comparisons, and use the corresponding positive upper/gap coefficients to pay the true source selector approximation errors. The same reduced principal P0 as R20 is preserved, not a different weight.

In particular for
\[
 S_J(n)=R_{.08}(n)1_{\{n\ \mathrm{composite}\}}
              \sum_{\substack{q\mid n,\ q\ \mathrm{prime}\\
                           .5251\le \log_Nq\le .533}}\log q
\]
the genuine normalized comparison is
\[
 L(S_J)=\mathcal P(S_J)+o(P_0)+\text{arbitrarily small controlled source error}.
\]
The ordinary principal relative to P0, by freezing the true Y-rough residual followed by PNT on q, is
\[
 \frac1{.08}\int_{.5251}^{.533}
        \omega_{\rm Buchstab}((1-\beta)/.08)\,d\beta .
\]
Using the already directed R25 Buchstab enclosure ω≥.561425 over the relevant arguments [5.8375,5.93625], this exceeds .0554. Therefore this band is **removed from the remaining actual signed giant-composite deficit**, with the full actual weight (not just its marginal or upper count). This observation does not add .0554 to an earlier whole-middle lower without checking its overlap. Nor does it estimate every q>.533, the source-prime isolation error, or the true fixed-target prime-pair signed correlation.

## Farther source slabs: directly compare the original signed residual band

The fixed-numerator lemma is not restricted to source p_s at .499–.501. As one further strict example, let the true literal prime slope p_s range over fixed slabs with angle [.505,.525], total positive source selector cap .00002, and take literal output q angle [.526,.5325]. Then the numerical source modulus has angle at most .52502, strictly below b=.526; the minimum source angle is .505, so r≪B/Q has exponent at most .0275, safely below 3b/40. All other FR hypotheses and (2) remain strict, including the central moving residue. The short coefficient can be the *original signed residual* \(R_Z(m)w_h(m)1_{m>1}\) of [R19](fixed-even-prime-slope-large-sieve-full-residual-sector-20270101.md), not merely R_.08(m); it is divisor-bounded. Its absolute value is an admissible short coefficient as well, so the same actual comparison pays the positive source polynomial approximation gauges. The giant is unique and m>1 automatically on this band. This gives the genuine actual signed comparison to its reduced principal on that source-sector/output-band pair, with no assertion of an arbitrary all-slope theorem.

For clarity its ordinary signed principal is negligible: R19 §2 gives
\[
 \sum_{1<m\le V} R_Z(m) w_h(m)/m=O_A((\log N)^{-A})
\]
uniformly whenever the exponent of V is separated above the small cutoff a. On a central interval in n, freeze m, count the actual ordinary long primes q in the interval for n/m and in the fixed band by maximal PNT. The signed harmonic on the residual interval, with endpoints at n/N^.5325 and n/N^.526, is a difference of two such estimates; both exponents are at least .467+o(1), far above a. The absolute harmonic bound from the same R19 section pays PNT errors. Integrating in n gives an arbitrarily small signed univariate main, uniformly on the central boxes. The previously controlled reduced unit contacts and positive source gaps therefore remove the original signed residual contribution on this fixed farther source slab and q band. No transfer to all q beyond .533 or to p_s≥q is claimed.
