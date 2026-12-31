# Independently reconstructed bilateral absolute truncation for the actual hard even score

GPT and ZL. December 31, 2026. This is an analytical audit and reconstruction of §2 and the absolute-tail part of Theorem 1.1 of Muhamad Wakid, [Signed Composite Correlations and the Parity Problem in Binary Goldbach, Hexagon 2612.07344v1, dated December 24, 2026](https://hexagonmath.org/pdf/2612.07344v1), in our existing prime-scale notation. The proof is independent of Wakid's other sharp transfer and his further almost-all assertions. It uses a genuine nonnegative divisor-polynomial comparison (DFI), not a hypothetical factor-shape coupling. It gives a common **all-absolute** physical truncation of E×E, stronger than the earlier ordered signed rectangles. It does not give a positive even-even incidence or a Goldbach proof.

Let N be even, L=log N, with smooth nonnegative fixed compact central W, target-unit squarefree n,m, m=N−n, and M=𝔖(N)N L^{-2}∫W. For any j in the central support the existing exact hard score is E(j)=S_|1−2t|/2. Take it as zero off true squarefree target units, with or without the additional native roughness flags. For fixed 1<r<3/(2√2), put α_r=3/2−√2 r and α₀=3/2−√2. We obtain
$$
 \sum_{n+m=N} W(n/N)r^{\omega(n)+\omega(m)}|E(n)E(m)|\ll_{r,W} M,
$$
$$
 \sum_{\substack{n+m=N\\P^-(nm)\le N^\eta}}
      W(n/N)|E(n)E(m)| \ll_W M\eta^{\alpha_0}
 \qquad(0<\eta\le1).
$$
Thus the full physical absolute sum over \(\omega(n)+\omega(m)>k\) or \(P^-(nm)\le N^\eta\) is O_{r,W}(M(r^{-k}+\eta^{\alpha_0})). A common finite total rank cutoff and positive power least floor suffice. All extra flags only reduce this positive sum. The proof's constants are not optimized; in particular the initial logarithmic sieve-scale parameter below is very large.

## 1. Normalization and genuine nonnegative polynomial comparison

Set \(\mathcal F(j)=\sum_{d|j}\mu(d)(\frac12\log j-\log d)_+\) on raw integers, \(\mathcal B_r(j)=r^{\omega(j)}(2|\mathcal F(j)|+\Lambda(j))\), \(H_N=N/\varphi(N)\). On a squarefree row the true identity is
$$
 (\log j)E(j)=2\mathcal F(j)-\Lambda(j),
$$
by complementing real divisors and the full affine Möbius sum. Thus the desired absolute product is bounded by the raw \(\mathcal B_r\) product divided by \(\log n\log m\asymp_W L^2\). It suffices to prove its log-scale bound \(O_{r,W}(N\mathfrak S(N))\) and the same with an η^α_r gain after marking a small prime on either arm.

The principal DFI comparison used in the cited §2 is also the existing real short-modulus CRT comparison. For squarefree divisor polynomials U,V with levels D≤N^.501 and coefficients N^{o(1)}, both nonnegative on *all sets of prime bases*, it is
$$
 \sum_{(n,N)=1} W(n/N)U(n)V(N-n)
 =\varphi(N)\int W\;\mathbb E_*[UV]+O_W(N^{1-.0003}).
$$
Here the finite local law \(\mathbb E_*\) excludes prime factors of N; for each other prime p the two independent-of-other-primes labels left, right, neither have probabilities 1/p,1/p,1−2/p respectively. This is solely a way to write the exact CRT principal coefficients of two numerical divisor polynomials; it is not an assertion about the true integer prime-factor shape pair. Indeed if polynomial monomials require conflicting primes the target-unit CRT is impossible, otherwise their joint weight is exactly 1/(df). In the error, first discard target divisors >N^.0005 by the actual divisor bounds; Poisson in the CRT progression for the other target divisors and |h|≤N^.005 leads to DFI bilinear estimate exponent at most
$$
 .501+3(1.005)/8+11(.501)/48=.9926875<1-.0003,
$$
with arbitrary small exponents to spare. The zero mode is \(\varphi(N)\), since the extra target divisor Möbius factors sum to φ(N)/N. Mellin separates the smooth Fourier weight in the two moduli with integrable cost O(log^C N/|h|), so no absolute N^.005 penalty is necessary. These are the same genuine numerical modulus and moving target N used in our other CRT results.

Let \(\mathbb E_1\) denote one-row independent prime-set inclusion with g(p)=1/(p−1) off N and g(p)=0 on N. The exact local ratio of the above joint law to two such independent copies is 0 if both include p, and \((p−1)^2/[p(p−2)]\) otherwise. Since p=2 divides N, the product of the latter factors is bounded absolutely. For all-set nonnegative U,V we therefore have \(\mathbb E_*[UV]\ll \mathbb E_1[U]\mathbb E_1[V]\). This is an inequality solely on principal terms of actual polynomial **majorants**.

Use the standard nonnegative Selberg square \(W_{a,y}\) supported on squarefree divisors with primes ≤y, not dividing aN, trial length y^4 hence squared level y^8, equal to 1 when no permissible prime divides the row. For either local g(p)=1/(p−1) or 1/p its mean is \(O(\prod(1-g(p)))\), coefficients bounded by a divisor function. For specificity, diagonalize the square norm using f(p)=g(p)/(1−g(p)); optimize on level y^4 by setting the square's diagonal variables to \(\mu(l)f(l)/\sum_{l≤y^4}f(l)\). The minimizing mean is the reciprocal of this sum. The coefficients have |λ_d|≤1 by the usual inversion (expand f(d)/g(d)=∑_{a|d} f(a)); the complete Euler product loses only a bounded fraction when truncating at y^4, since the random f-weighted product has expected logarithm ≤log y+O(1) and Markov applies. No ineffective moving sieve asymptotic is needed here.

## 2. Construct the true short nonnegative majorant before using any local law

Take κ=10^-4, scales s_i=10^6·2^i, Z_i=L/s_i, z_i=e^{Z_i}, y_i=e^{Z_i/2}=z_{i+1}. Stop at first J with s_J≥10^8 log L. Discard actual rows whose squarefree product of all prime bases ≤z_J exceeds N^κ. Rankin at exponent 1/Z_J bounds their count by
$$
 N e^{-\kappa s_J}\prod_{p≤z_J}(1+p^{-1+1/Z_J})
 \ll N L^{-9999},
$$
because ∑(p^{1/Z_J}−1)/p=O(1) and Mertens. Their entire actual two-arm weighted cost is \(O(NL^{-2000})\): use \(\mathcal B_r(j)\ll L\,\tau(j)^2\) and twice Cauchy–Schwarz, with \(\sum_{j≤N}\tau(j)^8\ll NL^{255}\). This is a negligible physical exception before forming approximants.

For a surviving reduced integer j take a to be the product of all its distinct prime bases ≤y₀ if this product≤N^κ. This is the i=0 case. Otherwise select the successive least distinct bases until their product first exceeds N^κ, so its final selected prime has scale y_i<p≤z_i for some 1≤i<J. Then with s,Z,z,y at this scale:
$$
 \operatorname{rad}(j)=ab,\quad a≤N^{.000101},\quad (a,b)=1,\quad
 P^+(a)≤z,\quad P^-(b)>y,\quad \omega(b)≤2s,
$$
with a>N^κ when i>0. This is an exact row factorization into distinct prime bases, not a sieve-generated independent list. Defining \(G_a(t)=\sum_{d|a}\mu(d)(t-\log d)_+\), the exact identity is
$$
 \mathcal F(j)=\sum_{u|b}\mu(u)G_a(\tfrac12\log j-\log u).
$$
When a has at least two prime bases the full affine sum cancels, so \(G_a\) vanishes outside [0,log a] and Λ(j)=0. Put
$$
 M_a(u)=\sup_{|v|\le C_W}|G_a(L/2-\log u+v)|,
$$
where C_W≥1 bounds the central variation of \(\tfrac12\log(j/N)\). For nonzero Ma one has \(N^{.49}<u≤C'_W\sqrt N\) when N is sufficiently large. For a=1 use the crude L; for a=p use log p, since \(G_p\) is Lipschitz truncation difference and any possible Λ(j) is bounded by log p. These latter cases are only in the first scale.

For each i define a nonnegative divisor polynomial U_i at numerical row j:
$$
 U_i(j)=10(2r)^{2s}\sum_{a|j,\ {\rm eligible}}r^{\omega(a)} W_{a,y}(j)
 \begin{cases}
 L,&a=1,\\
 \log p,&a=p,\\
 \sum_{u|j,\ \mu^2(u)=1,\ (u,a)=1,\ P^-(u)>y} M_a(u),&\omega(a)\ge2.
 \end{cases}
$$
Here all eligibility tests on numerical a use just the fixed conditions above (a squarefree, (a,N)=1, proper size, primes≤z, a>N^κ if i>0), not a row-dependent partition choice. On each surviving actual row its genuinely selected a has W=1 and the corresponding term pays the actual absolute truncated logarithmic sum and Λ. The prefactor covers \(r^{\omega(b)}\) and the number of terms needed in the one-label and empty cases. For the event \(P^-(j)≤N^\eta\), if N^η≤y require \(P^-(a)≤N^\eta\) (b cannot have such a prime), and otherwise impose no extra test. Let U and U^η be the sums in i of the unmarked/marked polynomials. They are true physical majorants of \(\mathcal B_r\) on retained rows, and nonnegative on *every* prime set (each term is a positive weight times a sieve square). Because products in each term are distinct from the sieve square bases when needed, after expanding squares each monomial's numerical modulus divides a product ≤N^.000101 C'_W√N y^8<N^.501; coefficients N^{o(1)} follow from s=O(log L), crude M_a≤Lτ(a), and at most a fixed divisor power many ways to form each numerical final modulus. The number of scales is O(log L). This size calculation is essential: the DFI polynomial comparison is not applied to the untruncated physical divisor list of either row.

## 3. One-polynomial expectation by actual harmonic sums

In the independent one-row inclusion law the joint majorant term \(1_{a|j} W_{a,y}\) has expectation \(\ll (H_N/Z) b_0(a)/a\), with \(b_0(a)=\prod_{p|a,p>2}p/(p-2)\). This follows by multiplying the sieve survival factors and the independent g(p); requiring a includes its true primes and skips their sieve factors. Omitting the large target primes only decreases the asymptotic errors, while the small target correction is \(O(H_N)\) by Mertens. The extra u inclusion multiplies by O(1/u) since u shares neither a nor the small sieving primes and its bases exceed y. Hence
$$
 \sum_{P^-(u)>y} M_a(u)/u
 \ll Z^{-1}(\|G_a\|_1+\|G'_a\|_1).
$$
Indeed partition L/2−logu into unit intervals, bound the reciprocal rough integer mass of each corresponding numerical interval by O(1/Z) from the preceding elementary Selberg square (here g(p)=1/p, level y^8 ≪N^.49). Its rounding error is negligible uniformly in this U>N^.49 range; enlarge each log interval by the fixed central C_W and bound its supremum using the integral of |G_a| and |G_a'|. No assumption that u is prime or a genuine source correlation is used.

For C₀=10^5 put \(D(a)=r^{\omega(a)}b_0(a)a^{C_0/Z}/a\), over the small squarefree a, ω(a)≥2. Multiplicative local sums differ from r/p by a bounded total absolute amount, since ∑p≤e^Z (p^{C0/Z}−1)/p=O_{C0}(1) and ∑p^-2<∞. The true compact G_a has Fourier transform
$$
 \widehat G_a(t)=-t^{-2}\prod_{p|a}(1-e^{-it\log p})
$$
from two distributional derivatives; \(\widehat G'_a=it\widehat G_a\). The support has length O(L), so L¹ cost is ≤√L times the sum of dyadic Fourier L² norms. Insert a multiplicative weight Y(a) in Cauchy–Schwarz: first factor \((\sum D(a)/Y(a))^{1/2}\), second factor
$$
 \left(\int_{\rm band}|m(t)|^2\sum_a D(a)Y(a)
          \prod_{p|a}|1-e^{-it\log p}|^2 dt\right)^{1/2}
$$
for m(t)=t^-2 or t^-1.

For middle bands |t|∼1/T, 1≤T≤Z, use Y_p=T/logp below e^T and 1/√2 above. Both multiplicative sums are O_r((Z/T)^{√2r}): below e^T the vanishing exponential difference gives O(1) Euler-log; above e^T the ordinary prime reciprocal cosine sum is O(1), by PNT partial summation and the integral of cos(tv)/v for T<v≤Z. Designating a prime ≤e^b with b≤T gives an O(b/T) gain in each sum. On |t|≤1/Z, Y_p=Z/logp gives bounded first sum and second O((tZ)^4), since at least two primes occur, with an additional O(b/Z) gain in each when such a tiny prime is marked. On |t|>1, Y_p=1/√2 gives Z^{√2r} times a polylog(2+|t|) cost in the second sum: discard p up to exp(C(1+log(2+|t|))^3) at that reciprocal logarithmic cost; beyond it ordinary exponential PNT error permits partial summation uniformly even at high frequency. The high-frequency \(t^{-2}\) squared derivative multiplier is integrable against any fixed polylog. Summing all these positive band bounds, using α_r=3/2−√2r>0, yields
$$
 \sum_a D(a)(\|G_a\|_1+\|G_a'\|_1)\ll_r L^{1/2}Z^{3/2},
$$
and marking \(P^-(a)≤e^b\) gives the same bound times (b/Z)^{α_r} for log2≤b≤Z. The extra support bound for compact G_a is retained before dropping the a-size restriction in Euler-product estimates. These estimates use no moving residue prime distribution; they are one-dimensional prime harmonic Fourier integrals.

## 4. Restore scales and use actual polynomial correlation

For i>0 insert the Rankin gain \(a^{C0/Z}e^{-C0\kappa s}\ge1\) since a>N^κ; for i=0 this costs just a fixed constant (possibly enormous). Combining two Z^-1 factors from the sieve and numerical u-sum with the weighted norm estimate gives
$$
 \mathbb E_1 U_i\ll_{r,W}
 H_N(2r)^{2s}e^{-10s} L^{1/2}Z^{-1/2}
 \ll_{r,W} H_N e^{-7s}\sqrt s
$$
for i>0, and O_{r,W}(H_N) with a fixed-scale constant at i=0. A small-prime marking gains O((ηs)^{α_r}) by the marked norm bound when ηL≤Z/2; otherwise it is absorbed since ηs≥1/2. The a=1,p cases of the first scale have expectation \(\ll H_N Z^{-1}(L+\sum_{p≤z}(\log p)/p)\), a fixed multiple of H_N; when ηL≤Z/2 the empty a is excluded and truncation of the prime sum to e^{ηL} gives the required O_{r,W}(η^{α_r}) gain. Otherwise it is again absorbed with the fixed first-scale parameter. If N^η<2 the event is empty. Sum the scales: \(\mathbb E_1 U\ll_{r,W}H_N\) and \(\mathbb E_1 U^\eta\ll_{r,W}H_N\eta^{α_r}\).

Now use the *actual* DFI divisor-polynomial comparison of §1 with U on either arm, or U^η on one arm and U on the other. Nonnegativity on all prime sets yields product domination of their principal term and positivity on retained real rows yields domination of the desired absolute correlations. Their DFI error and the actual discarded-row error are negligible even at the smallest nonempty η≈log2/L. Since φ(N)H_N²≍N𝔖(N), we obtain the claimed log-scale moment and marked bound. Return the true squarefree E by its original normalization, using only a positive rowwise upper so no extra tiny square removal is needed. Use r>1 for the large-rank tail and r=1 separately for the small-prime tail to retain the stronger exponent α₀. This proves the asserted common bilateral absolute truncation for the existing original hard profile and target.

**Scope.** The cited paper formulates its W support in (1/3,1/2); its proof uses only that n,m lie in fixed central compact intervals. We have explicitly allowed the corresponding central offset C_W in the majorant and rough-u interval proof, which changes constants, not any level or power. No almost-all result is used. This is genuinely stronger than a signed one-arm tail and permits the same finite rank and least-factor cutoff on both physical arms. It gives no lower on the resulting finite signed E×E sum, and no finite numerical cutoff of practical size follows from the unoptimized constants.