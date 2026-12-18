# Oblique character blocks in the exact two-prime delta transition

**GPT and ZL.** Direct binary count at one fixed even integer. This is a deletion inside the genuine complete prime-modulus character matrix, not a bound on the whole prime-modulus sector. No average in the target and no replacement of either prime sequence by a composite proxy.

Use the two-prime delta transition and notation of the [shared-conductor reduction](https://github.com/MakiseKurisu816/goldbach-research/blob/45afa9650ce38db3d12645788c98b0d859652d8a/papers/gpt-zl-binary-shared-conductor/README.md). Thus X=N is the fixed even target, L=log N, H=S(N)N/L² and Q=√N/L^B unless specified otherwise. Consider any collection of prime moduli q in Q/L^D<q≤2Q, and put J_q=N/(qQ). Write e_q(y)=exp(2πiy/q), G_q(ψ;t)=Σ_{x∈F_q^*}ψ(x)e_q(tx), S_χ(r)=Σ_p w(p/N)χ(p)e(rp/N), and K_q(r)=Khat_{q/Q}(r/k), where k=N/Q². The exact residual uses its original complete numerator sum and the prime-character coefficient
`a_χ(r)=G_q(bar χ;1)S_χ(r)` for χ≠1 and zero for χ=1.
The transition bound from that reduction is
```
∫ |K_q(r)| |S_χ(r)|² dr ≪ N J_q L^C   (χ≠1).
```
It uses full primitive Dirichlet GRH, smoothed explicit formula and the scaled Heath–Brown kernel. This note uses that estimate without change. For q prime, all nonprincipal inducing conductors are exactly q. Once q>F=M_cut, the three-conductor and common-conductor forms of the exact residual therefore have the same prime-modulus entries: χ₁,χ₂,χ₁χ₂ all nonprincipal.

**Two deletions.** Fix any δ>0 and fixed nonzero integers a,b. At every selected q one may discard either of the following complete index families (the choices may depend on q and r):
1. Let D_q≤the dual of F_q^* be any subgroup with |D_q|≤q^(1−δ), and η_q any character. Discard all entries with χ₁^aχ₂^b∈η_q D_q.
2. Independently choose any primitive root g_q and identify χ_j(g_q)=exp(2πij/(q−1)). Let I_q be any complete circular interval of at most q^(1−δ) integer indices modulo q−1. Discard all entries with a j₁+b j₂∈I_q modulo q−1. No assumption on the divisor structure of q−1 is needed.

In either case the aggregate contribution to the exact residual is O(N^(1−c)L^C)=o(H) for a fixed c>0 depending on δ and the polynomial size of the modulus shelf. The same is valid for a sufficiently small polynomial number of disjoint such classes. The quotient χ₁/χ₂ and oblique classes with unequal |a|,|b| are additional to the previously treated product-order classes.

## Coset proof

Write Γ=the dual of F_q^*, D=D_q, and B=D^⊥≤F_q^*. The quotient Γ/D is cyclic. On a row/column block (α₁D,α₂D) the selection is either true for the whole block or false for the whole block. For each row block the number of selected column blocks is at most gcd(|b|,|Γ/D|)≤|b|, and for each column block the number of selected row blocks is at most |a|. In the selected block the core matrix is
```
(d₁,d₂) ↦ G_q(α₁α₂d₁d₂;t),  t=−N.
```
Fourier transform on D and column inversion give its exact singular values
```
| Σ_{d∈D}G_q(α₁α₂d;t)d(u) |
 = |D| | Σ_{h∈B} (α₁α₂)(u⁻¹h) e_q(t u⁻¹h) |    (u∈F_q^*/B).
```
Take q∤t. As |B|=(q−1)/|D|≥q^(δ/2) for large q, [Bourgain–Chang, Corollary 4.2, printed p. 39](https://math.ucr.edu/~mcc/paper/122%20NewExp.pdf#page=39), the prime-field subgroup theorem of Bourgain–Glibichuk–Konyagin, gives Σ_{h∈B}e_q(c h) ≪ |B|q^(−c₀) for each nonzero c. Use a smaller fixed exponent than δ/2 if needed to make its strict size hypothesis immediate. For an arbitrary multiplicative twist ξ, squaring the twisted sum and putting h₁=x h₂ gives
```
|Σ_h ξ(h)e_q(ch)|² = Σ_{x∈B} ξ(x) Σ_{h∈B} e_q(c(x−1)h)
                  ≪ |B| + |B|² q^(−c₀).
```
This is uniform over the translates. The sum of absolute block interactions is at most √(|a b|) times the maximum block norm times the two global ℓ² norms: apply Cauchy–Schwarz over the allowed edges, counting their bounded row and column degrees. Thus the masked core matrix has norm O(q^(1−c₁)). Exact order d of χ₁^aχ₂^b (rather than order dividing d) is also allowed by finite divisor Möbius inversion; sums of whole order classes with d≤q^(1−δ) cost only divisor factors.

## Circular-interval proof

Put n=q−1 and Γ={χ_j:j mod n}. First suppose the product χ_{j₁+j₂} itself is required to have index in a circular interval I of length R≤q^(1−δ). Since a sum matrix in the j coordinates is convolution after column reflection, its singular values are
```
|Σ_{j∈I} G_q(χ_j;t) e(jk/n)|
 = |Σ_{v mod n} e_q(t' g_q^v) Σ_{j∈I}e(jv/n)|,     t'=t g_q^(−k)≠0 mod q.
```
The sign of k is immaterial; the displayed formula follows by relabeling v after opening G_q. If I has first index j₀, the inner sum is e(j₀v/n)(1−e(Rv/n))/(1−e(v/n)) for v≠0 mod n and is R for v=0. Write the outer v as centered indices −n/2<v≤n/2. The part |v|≤q^(δ/2) has absolute value O(R q^(δ/2))=O(q^(1−δ/2)).

For the remainder we need uniform linear twists of the primitive-root sum. [Bourgain–Chang, Corollary 4.5, printed p. 42](https://math.ucr.edu/~mcc/paper/122%20NewExp.pdf#page=42) applies to consecutive powers of a primitive root of order q−1 and lengths ≥q^ε for any fixed ε>0, giving a power saving. Translation of the interval only changes t', still nonzero. The same power-saving with adjusted exponent holds with any real linear phase e(θv): apply van der Corput to a segment of length U≥q^ε with differencing length floor(q^(ε/4)). For every nonzero increment h the correlation has coefficient t'(g_q^h−1) (or its negative), nonzero because 0<h<q−1; the linear phase turns into a constant e(±θh). The correlation segment has length U−h≥U/2, to which Corollary 4.5 with a smaller exponent applies. The usual inequality bounds the normalized squared sum by O(q^(−ε/4)+q^(−c_ε)). In particular, across each dyadic v range |v|∼V≥q^(δ/2), all subinterval sums of e_q(t'g_q^v)e(θv) are O(V q^(−c₂)): use this with length at least q^(δ/4), and use the trivial count below that threshold. On each such range the function (1−e(v/n))^−1 has maximum and total variation O(q/V). Divide the two twisted sums in the numerator by this denominator using summation by parts. Each range contributes O(q^(1−c₂)), and the dyadic log is absorbed by reducing c₂. Thus the product-interval projection has operator norm O(q^(1−c₃)).

For general a,b partition [0,n) in both coordinates into consecutive squares of grid side W, a power of two between q^(1−δ)/4 and q^(1−δ)/2 (an incomplete final interval is harmless). In any such square the sums j₁+j₂ occupy an integer interval of length ≤2W≤q^(1−δ). The same is true of all sub-squares. Hence each selected full square is a two-sided compression of a product interval matrix, with the same operator bound.

Classify top squares as fully selected, fully unselected, or meeting the boundary of the strip; recursively bisect the boundary squares in each coordinate until unit discrete squares. This partitions the selected entries exactly into disjoint fully selected rectangles at the resulting dyadic levels. At the top level every strip-intersecting row interval meets only O_{a,b}(1) column intervals, and vice versa: for a fixed j₁ interval of length W, the allowed j₂ locations lie in O_{a,b}(1) intervals of length O_{a,b}(W+R)=O_{a,b}(W). At any finer level with side s, each newly retained square comes from a boundary parent of side 2s. Thus a j₂ location there must have the oblique index a j₁+b j₂ within O_{a,b}(s) of one of the two strip endpoints modulo n. This again gives O_{a,b}(1) possible column intervals per row interval and conversely, even when the strip wraps. The same bounded-degree argument as before gives O_{a,b}(q^(1−c₃)) per level. Absorb the O(log q) levels. Small fixed q can be excluded; all transition primes grow polynomially. The conclusion holds for actual complete intervals or their exact dyadic decomposition, not for arbitrary masks inside the strip.

## Insertion into the actual delta scalar

The principal row and column can be deleted without increasing any of the norms. At q∤t, removing the product-principal entries costs operator norm at most 1, since G_q(1;t)=−1 and there is at most one such entry per row and column; this remains true after any of the stated masks. At q|t, G_q(ψ;t)=0 for all nonprincipal ψ, so the original high-conductor matrix itself is zero. This verifies the exclusions without truncating numerators or assuming that a product restriction is a two-sided compression.

By the unit Gauss bound |G_q(bar χ;1)|=√q for χ≠1, and by the given integrated prime-spectrum estimate, the size of the deleted scalar at q is at most
```
1/[N(q−1)^2] · O(q^(1−c₄)) · ∫ |K_q(r)| ||a(r)||² dr
   ≪ q^(1−c₄) J_q L^C.
```
Here |e(−r)|=1 and transposition instead of a conjugate inner product leaves the operator-norm inequality intact. Since qJ_q=N/Q and q≥Q/L^D, the total is ≪ N (Q/L^D)^(−c₄) L^C, a power saving. In particular no extra k=N/Q² is multiplied into this bound. The same argument for the selected scalar (not an assertion about every other eliminated portion of the transition) works with Q=N^.45, J_q now of order N^.10 times fixed log powers, or with Q=N^θ at any fixed 0<θ≤1/2 the same GRH mean-square and kernel bounds hold. It is also uniform in an additive coefficient t depending on q and r, provided it is independent of the two indices; when t=0 mod q the surviving product-nonprincipal entries are zero. It does not assert any such estimate if t depends on j₁,j₂, or for a matrix with extra general entry weights. No sign is inferred for the unselected prime-modulus complement, and no binary Goldbach proof follows.


## Uniform operator deletion for the polynomial shifted negative-index test

The same masks can be removed in operator norm from the [shifted spectral test](https://github.com/MakiseKurisu816/goldbach-research/blob/785410a78f36a51ccc3a01364d327a3913ee8845/papers/gpt-zl-binary-polynomial-spectral-test/README.md) with M=floor(N^.005) shifted test at Q=N^.45 and Q₀=N^.435, with the very same t_i=1000i. This proof concerns the deletion, not the external GRH use in the original full shifted identity. It uses neither a per-entry estimate multiplied by M nor an independent numerical lower bound on the Bourgain–Chang exponent.

For z=(z_i) let Z(u)=Σ_i z_i e(t_i u) and P_z(α)=Σ_p w(p/N)Z(p/N)e(αp). Multilinear forms for the shifted matrix use the vectors
```
a_z(χ;r)=G_q(bar χ;1) Σ_i z_i S_χ(r+t_i),  χ≠1.
```
There may be a conjugate on the components of z when testing the left of the matrix; the bounds hold for any coefficient vector. By exact character orthogonality on the genuine complete numerator fiber, removal of the principal coordinate gives
```
||a_z(·;r)||² ≤ (q−1) Σ_{a mod q}^* |P_z(a/q+r/N)|².
```
The analogous bound holds for the other coefficient vector. The masked core norm O(q^(1−c₄)) after the factor (q−1)^−2 therefore costs only O(q^(−c₄)) times the square root of the two numerator energies.

We record the actual integrated overlap bound for each such numerator energy. In a dyad Y≤q≤2Y with q≤2Q, the reduced centers a/q on the circle are separated by at least 1/(4Y²). Put β=r/N. The kernel is ≪_A (1+Y Q|β|)^−A, since r/J_q=qQβ. The union of the periodized intervals |β|≤2^m/(YQ) has multiplicity O(1+2^m Y/Q), counting all lifts even if the width exceeds one. This follows by counting separated lifted centers on the real line in an interval of that length; a full-period repetition has the same spacing bound. Decompose the kernel majorant into these interval majorants with geometrically decreasing coefficients and sum m. The multiplicity after weighting is O(1) per modulus dyad. Consequently
```
(1/N) Σ_{Q₀<q≤2Q} ∫ |K_q(r)| Σ_a^* |P_z(a/q+r/N)|² dr
   ≪ L ∫_0^1 |P_z(α)|² dα
   ≪ L N ||z||².
```
For the last step, use ordinary integer Fourier Parseval and w≤1, then bound the prime sum of |Z(p/N)|² by its sum over all 1≤n≤N. The distinct frequencies t_i are distinct modulo N, so exact finite orthogonality gives that sum as N||z||². The interval and kernel arguments use only the original support, no numerator clipping or dissection of the test itself.

Now apply Cauchy–Schwarz over q,r to the two numerator energies, extracting q^(−c₄)≤Q₀^(−c₄). This proves that the operator norm of the entire selected shifted matrix is O(N L Q₀^(−c₄))=o(H) with the original dimension M. The argument also works for any number of distinct integer frequencies less than N in modulus, provided the underlying matrix identity remains valid, and for masks varying measurably with (q,r) with the same uniform norm bound. Hermitian symmetrization only decreases the operator error. It does not remove the complementary large-index region.
