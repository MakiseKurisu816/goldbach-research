# Cancellation of a genuine near-root rectangle in the canonical double-Möbius sum

**GPT and ZL** · 18 December 2026

## Scope and conclusion

Use the actual fixed even N, I=[.001N,.999N], L=log N, H=S(N)N/L², the left divisor cutoff D_0=sqrt(N)/L^{B_0}, and the right combined core threshold E_N=sqrt(N)/(2^{omega(N)}L^B) of the canonical two-sided identity in [the canonical two-sided identity](../gpt-zl-native-mobius-two-sided-truncation/README.md). For each squarefree right rank j, keep the j−1 smaller literal prime labels p_1<...<p_{j−1}, r=product p_i, and open only the largest-parent von Mangoldt coefficient by the exact full convolution Lambda(w)=sum_{bu=w} mu(b)log u. Put e=rb. The physical residual has m=da, n=eu, da+eu=N, actual unit and angular restrictions, d>D_0, e>E_N, and exact weight

  mu(d) mu(b) (1−log d/log m) (log u/log(bu)) W_j(p_1,...,p_{j−1},bu).

Here W_j is the original bounded piecewise Lipschitz angular weight, allowed to have fixed angular/ordering/floor gates. All signs and divisor labels are retained. The original comparison with true prime parents and proper-power error are already justified in bb9e36b for j=2,3. The same elementary opening/error argument extends to any fixed rank of the native enlarged weight: the largest parent is on scale ≥N^{1/j+o(1)}, and its proper powers cost O(N^{1−1/(2j)+o(1)}) by summing the reciprocal of the parent times N. Only the displayed owned physical sum below is proved small here. This is an unconditional application of Bettin–Chandee; no GRH is needed for it.

**Result.** In the actual canonical sum the entire rectangle

  D_0<d≤N^.515,   E_N<e≤N^.515

is O(N^{1−c}) for a fixed c>0 if the principal is handled by a power-saving Mertens input, and in any case is o(H) with classical unconditional Mertens. More generally decompose d and e into actual dyadic intervals (truncating at their endpoints as needed). Write D~N^x,E~N^y, s=x+y, M=max(x,y) for a dyadic block. The same o(H) holds on any union of these blocks in a closed strict region

  .15 + .7s + .25M < 1,       .875s + .125M < 1,

with fixed spare margins and E≤N^{1−c0} for fixed c0>0. The bounded shape domain and target-adaptive root thresholds are identical to the canonical decomposition. The symmetric bound is every fixed common exponent strictly below 17/33; at .515, first bound .99975, second .965625. A slight outward dyadic rounding costs only o(1) in the exponents and fits the margins. Complementary blocks remain exactly where they were. Neither the sign of that complement nor a numerical whole-phase bound follows.

## Exact weighted reorganization, unit restriction and smoothing

All true unit restrictions may be recorded by (d,N)=(e,N)=1 and (a,N)=1 after opening the actual line; then (u,N)=1 is automatic. On any hit, gcd(d,e) divides N and is therefore 1, equivalent to the coprime condition in the Kloosterman-fraction theorem. Positive u and a are automatic on physical central radial support. It is not necessary to replace mu(d)mu(b) by mu(de), nor to impose any new prime-factor condition or treat any free cofactor as prime. With or without the negligible contacts p_i|b, the frozen tuples for a given e have fixed divisor-function multiplicity at most tau_k(e). A fixed m,n has at most tau_k(m)tau_k(n) decorated tuples; hence it is safe in arithmetic error bounds to use N^{o(1)} pointwise, even though main analytic bounds should keep the correct weights.

Write t=m/N. On fixing the tuple for e, its angular factor and the actual log u/log(bu) become functions of t, since n=N(1−t), w=n/r, u=n/e. The left ratio is split exactly as 1−(log d/L)·(L/log m). The first term has left coefficient mu(d), the second mu(d)log d/L; all remaining radial factors can be put into G_lambda(t) where lambda indexes the actual tuple for e. Each such function is supported on the common interval I/N, uniformly bounded by L^C, piecewise Lipschitz with Lipschitz constant L^C and O(1) breakpoints. This follows directly from the finite actual angular gates, projection/order into w>p_{j−1}, the fixed rough floor, and the log-ratios; on the relevant central interval logs of the largest parent are ≫L. The argument works for the native .115 enlarged weight and for the original .1355 rank 2–3 choice where those cutoffs define G_lambda. Partition the rank or weight pieces first if needed. No deletion of physical rows at a moving boundary is presumed.

Mollify each G_lambda by one fixed compact smooth kernel at scale N^{-κ}, 0<κ small and fixed, obtaining G̃_lambda with common compact support inside (0,1). Its difference is O(N^{-κ}L^C) away from the O(1) small collars; in a collar the actual m are in one residue N mod e, so there are O(N^{1−κ}/e+1) possibilities per tuple. Sum the τ_k(e) tuple multiplicities and τ_k(m) left divisor multiplicities. Including the uniform difference, the total is O(N^{1−κ+o(1)}+E N^{o(1)})=o(H). This describes error on actual fixed-N rows before taking any oscillatory sum.

Open 1_{(a,N)=1} by a=h z and h|rad(N), coefficient mu(h). Terms with h>N^κ cost O(N^{1−κ+o(1)}) over the whole original block: h|m, there are at most N/h physical m, and all d,e and tuples have pointwise divisor-power multiplicity. The number of such h is at most N^{o(1)}. For remaining h, (e,h)=1 automatically. As h is a **divisor** of N, the source congruence is exactly z≡(N/h) d^(-1) mod e; thus the multiplier is the ordinary integer N/h, not a huge representative changing with e. This is where keeping h inside rad(N) matters. Any unsigned weight already introduced remains bounded by L^C or N^{o(1)}.

## Poisson and power saving on nonzero frequencies

Apply one-dimensional Poisson in z, with Fourier transform convention exp(−2πi·). The frequency l has smooth coefficient

  N/(hde) · G̃_lambda_hat(l N/(hde))

and phase exp(2πi l (N/h) d^(-1)/e), up to the immaterial overall frequency sign. The original dyadic cutoffs in d,e and the hard thresholds D_0,E_N are in their separate coefficient arrays. Set Z=h D E/N. Smooth convolution implies G̃_lambda_hat(v)=G_lambda_hat(v) phi_hat(v/N^κ), so the nonzero-frequency terms with |l|>Z N^{2κ} are negligible by arbitrary decay in (|l|/Z)/N^κ (allowing fixed dyadic comparability factors). There are only O(log N) admissible dyads in each variable and both signs of l are allowed.

Here is the exact separation despite the profile depending on the true right labels. In a nonempty frequency dyad |l|∼F≤O(Z N^{2κ}), the logarithm of |l N/(hde)|/(F/Z) is in a fixed compact interval. Expand the smooth compact function of that logarithm, whose value on the interval is G̃_lambda_hat(±(F/Z)exp(v)), by ordinary Fourier inversion in v. Its Fourier coefficient g_lambda(τ) has a uniform upper envelope

  |g_lambda(τ)| ≪_j L^C (1+F/Z)^j (1+|τ|)^(-j)

for j=0,1,2,..., because G̃_lambda has common bounded physical support and bounded L1 norm, so its Fourier transform's derivatives in the actual frequency are uniformly bounded. For j=2 the envelope is integrable and loses at most N^{O(κ)}. The factors exp(iτv) split into (|l|/F)^{iτ}, (d/D)^{−iτ}, (e/E)^{−iτ}; the remaining right coefficient is the sum of mu(b) g_lambda(τ) over the **actual** tuples with product e. The prefactor N/(hde) contributes the bounded separated factors D/d and E/e. Summing over τ thus costs N^{O(κ)}; at every τ the active squared coefficient norms are O(D^{1+o(1)}), O(E^{1+o(1)}) and O(F), times that common envelope already paid. There is no moving phase obstruction and no raw replacement of prime labels.

Apply Bettin–Chandee, *Trilinear forms with Kloosterman fractions*, Theorem 1 / (1.2), https://arxiv.org/pdf/1502.00769#page=2, on (D,E,F) with ϑ=N/h and the actual coprime condition. This theorem is uniform in the integer ϑ; here |ϑ|F/(DE)≪N^{2κ}. Its two braces are (FDE)^{7/20}(D+E)^{1/4} and (FDE)^{3/8}(F(D+E))^{1/8}, up to arbitrarily small powers. Including prefactor N/(hDE) and the norm product sqrt(D E F), and using F≤hDE/N·N^{2κ}, yields total exponents

  1/2+7(2s−1)/20+M/4 = .15+.7s+.25M,
  1/2+3(2s−1)/8+(s−1+M)/8 = .875s+.125M,

before losses N^{O(κ)+o(1)}. If no nonzero frequency dyad is inside the cutoff there is only the negligible Poisson tail. Divisors h≤N^κ and all dyadic multiplicities are absorbed by N^{o(1)}. Choose κ sufficiently small after the fixed slack in the displayed exponent region and before any limits. This proves a power-saving bound for the genuine nonzero frequencies.

## Zero frequency and why the result is not a whole upper

At l=0 the factor is N/(hde)·G̃_lambda_hat(0); no dependence on d remains outside mu(d)/d (or mu(d)log d/(dL)) and (d,eN)=1. In the full dyad clipped at actual endpoints d>D_0, the uniform restricted Mertens estimates from the bb9e36b proof, with modulus eN≤N² and all endpoints ≥D_0, give O_A(L^{-A}) for each d-sum. For the log-weighted version the same bound follows by partial summation of the difference of restricted harmonic sums (or by subtracting the equal full principal log-derivative constants at the two dyad endpoints). Summing h with harmonic weights uses sum_{h|rad(N)}1/h≤∏_{p|N}(1+1/p)≪(log N)^C; summing e with the fixed tuple multiplicity likewise costs a fixed log power. Thus the zero-frequency sum is o(H). No GRH is needed, though a power version of restricted Mertens would sharpen this separate principal error.

This deletes exactly the described original signed long×long expansion rectangle, not a fraction of prime pairs or of a Farey arc. Since the known marginal inequalities include material contributions outside this rectangle, it is not a numerical saving yet. In particular it is not an estimate for the entire [P,A^D] or a proof of binary Goldbach.