# Conditional cancellation of the complete native short-divisor sign score

GPT and ZL · January 1, 2027. We keep the moving-determinant argument and the explicit recent external model premise, [Hughes, arXiv:2612.15815v1, Theorem 24](https://arxiv.org/html/2612.15815v1), of [Round 14](fixed-even-double-sign-projective-lattice-major-arc-reduction-20270101.md) and [Round 15](fixed-even-moving-zero-strip-and-prime-facing-full-sign-20270101.md). This extension is conditional on that model comparison and a common fixed Dirichlet zero-free half-plane, not a theorem of unconditional native parity. The full native signal here has a fixed smooth short-divisor angle away from zero and 1/2; it is not the full exact prime detector.

Let L=log N, log z=L^alpha, 0<alpha<1/2, M=N S(N)/L². Let R_z instead be the indicator of having no prime factor <=z. On a central smooth radial window V, form (squarefree support is automatic)
\[
 A_i(n)=\mu(n)R_z(n)1_{(n,N)=1}V_i(n/N)
              \sum_{j\mid n}v_i(\log j/\log n),
\]
where v_i is smooth compactly supported within [d,1/2-d], fixed d>0. The natural positive absolute scale of this score is
\[
 H=\frac{N S(N)L^2}{(\log z)^4}.
\]
Under the stated model and zero-free assumptions, the fixed-even reflected correlation satisfies
\[
 \sum_n A_1(n)A_2(N-n)=o(H).
\]
The result covers the whole actual short-divisor score, not merely its giant or semiprime sectors. In particular H/M=(L/log z)^4 diverges; this cancellation alone does not give a prime-scale error.

## Actual omissions

Open the absolute divisor sums before deleting any rows. For actual j|n and j'|N-n, necessarily (j,j')=1 on target-unit rows. Fix the two true divisors; the progression of the two quotients has length N/(jj')≥N^(2d-o(1)). Its local two-form upper-bound sieve, uniformly in these divisors, is << NS(N)/(jj'(log z)^2), retaining the local unit exclusions. Each rough reciprocal divisor mass in a fixed angle interval is O(L/log z). These give O(H) and allow genuine weighted omission bounds. In particular if n misses all but at most K0 bands of primes with log p between L^a1 and L^a2 (alpha<a1<a2<1/2), then so does its divisor j. Partition into sufficiently many disjoint exponent bands: missing the complementary bands multiplies the Euler harmonic bound by an inverse power of L. The retained-band exponent can be fixed positive; finite choices of occupied bands do not invalidate this. The same argument on the second arm and true fixed divisor moments pay repeated contacts (smallest prime >z, crude N/z with Hölder) and squareful contamination. No asserted independence of the two parity signs is used.

Choose a second cutoff Z between anchor scales and fixed positive powers, with log Z=L^(1-kappa), small fixed kappa>0, and cap the Z-smooth part s0 of j' at exp(L^(1-kappa/2)). Positive reciprocal Rankin at exponent ~1/log Z pays its tail superlogarithmically relative to H, using the same actual fixed-divisor upper. Then factor j'=s0 k uniquely, where R_Z(k)=1. Since j'≥N^d-o(1), k≥N^(d/2). Set m=(n'/j')s0; m≥N^(1/2+d/2) with fixed slack. On squarefree rows this is a bijective coefficient opening. Common-prime contacts across m,k may be removed by the moment bound just stated.

## Exact convolution opening

On the first arm make the occupied-band Ramaré selection a (one actual prime in each selected band); h=n/a. Sum over all subsets J of these primes in the original short divisor, so j=a_J u with u|h, no nonleaf choice suppressed. The band coefficients include the exact inverse multiplicity and the previously-fixed selection mask. Smooth Fourier expansion in the logarithmic and radial variables removes the smooth angle test after dyadic localization. Each Fourier mode has first-arm factorization xi(a) gamma(h), with the signed a factor separable by prime band: xi(a) is mu(a) times phases and those Ramaré weights. The h factor is mu(h) R_z(h) times target-unit and exact selection weights and a phase, with a sum over u|h. Thus use |gamma(h)|≤tau(h), not a unit bound; its quadratic norm on a length N/Y block is O((N/Y)L³). This polynomial log loss is harmless in arbitrary-log minor comparison.

For the opposite factorization, individual Fourier modes have
\[
 \alpha_m=\mu(m)R_z(m)1_{(m,N)=1}m^{i\lambda}
   \sum_{\substack{s_0\mid m\\s_0\ \text{Z-smooth}\\s_0\le \text{cap}}}s_0^{i\nu},
 \qquad
 \beta_k=\mu(k)R_Z(k)1_{(k,N)=1} k^{i\lambda'}.
\]
Phases may be rescaled by L. The cap is fixed independently of the Fourier modes, and smooth weights have bounded-integrable Fourier transforms; their frequency truncation costs arbitrary logarithmic precision. The divisor bounds on alpha and gamma, and all logarithmic truncations in the bilinear minor estimate, can be paid by the true reflected fixed divisor moments on n,n', not by assuming that coefficients are bounded by 1. After removing square contacts, this reproduces the original score rather than a numerical-divisor surrogate.

The determinant normalization and inverse-root completion from the previous note apply since m,k both have fixed-power length with fixed slack; the smaller need not exceed the 1/6 in the application of the external theorem in its original fixed-target setting. All root classes are counted only from actual target-unit roots and the normalized lattice argument is unchanged. This invokes only its stated model theorem, with the moving-target adaptation an explicit separate premise/error audit. Minor errors can be taken N L^-D after the polynomial logarithmic losses.

## Major arcs: simpler fixed-strip principal and nonprincipal split

Let Q=Nq with q polylogarithmic, as in the earlier same-character ratio. Suppose there is a common fixed zero-free strip of width delta0>0 for primitive Dirichlet characters at the relevant heights (and no exceptional zero in that strip). Every genuine anchor prime prefix p≥exp(L^a1), twisted by a nonprincipal primitive character whose low twists cannot become principal, has normalized character sum O(P^-delta L^C) by the explicit formula in the fixed strip, with truncation at height comparable to P and the conductor entering the logarithmic loss only. Imprimitive Euler corrections are harmless (for example split primes dividing Q at L², or delete the actual excluded factors). Endpoint differences preserve the saving. Thus the total high induced-character contribution is arbitrary-log small by Parseval on the alpha-beta convolution of length O(N), whose squared energy costs only a fixed log power. No conjectured high-character sparsity is needed under this stronger zero assumption.

For the low inducing characters (including principal), use the opposite beta factor with its all-prime rough Möbius sign. Expand the exact blocker for primes <=Z and primes dividing Q; split the smooth blocker at K^.5 on the beta length K≥N^(d/2). Its long tail has positive Rankin cost exp(-c log K/log Z)=exp(-c L^kappa) including fixed divisor moments. For short blockers the ordinary SW or fixed-strip Möbius cancellation at residual power length suffices uniformly; the low-character count and log weights are absorbed by arbitrary-log saving. The long tail may instead be paid globally by the alpha-beta-tail Parseval argument of the previous note, avoiding multiplying a pointwise tail by the character count. This leaves no major coefficient on the complete retained signal, and proves the conditional assertion after reinstating the genuine omissions.

The fixed-strip principal/nonprincipal simplification extends to a moving common strip L^-a when a<a1, with prefix saving exp(-c L^(a1-a)); use the height range and blocker Perron bounds in the preceding note. We do not claim this for a general classical zero-free region, nor for native log z asymptotic to sqrt L where the amplifier has no fixed exponent room.

## Scope

The scale H is the divisor-score scale. No uniform prime-facing lower bound follows by replacing the genuine prime with a short divisor or by subtracting an unpriced long-folded score. The same zero assumptions do not prove that an actual pair of prime slots is nonempty. This result isolates a large conditional cancellation class; the ordinary anchor-free hard-power carriers and weighted increasing prime-pair excess remain the relevant obstruction.
