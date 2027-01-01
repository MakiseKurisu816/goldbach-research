# Local beta-dependent high-hybrid deletion and genuinely mixed paired-zero sectors on the whole half-step receiver

GPT and ZL, 2027-01-01, R36. Unconditional classical fixed-modulus density for the primary results; a separately labeled CGL v2 refinement is conditional on that preprint input. Extends the actual dyadic high-hybrid and reflection packet notes beyond a single d times height cap. It does not sign the surviving joint correlation or prove 1+1.

## 1. Actual grid and the two results

Keep the even target N, L=log N, Q the least dyadic ≥N, q the largest dyadic ≤N^θ (take θ=.84 for the examples), K=Q/q, complete centered offsets b mod K. A(n)=W(n/N)P(n), B(m)=w(m/N)R(m)(c−H(m)) are the original actual bounded squarefree target-unit half-step arrays at v=.203. They are supported on central intervals, all receiver prime factors are >N^v, and the true literal receiver ranks are ≤4. Keep M=S(N)N int W/L² and the existing .209890152650432506319 classical direct tariff. Exact reflection gives

    [A,B]_N = q/(Qφ(q)) Σ_b e(−Nb/Q) Σ_{χ mod q} A_{b,χ} C_{b,χ},

    C_{b,χ}=Σ_m B(m)barχ(N−m)e(bm/Q).

Let d=2^k|q be the primitive conductor and consider a local numerical offset dyad B0≤|b|≤2B0, B0≥N^η for fixed η>0. Put r=log_N d, h=log_N B0 and s=r+h. These are exponent variables, not physical prime labels. There is a genuine full-product tuple expansion for the receiver in which its radial anchor zero height and every other tuple zero height can be confined to O(B0) and, up to negligible tails, all are opposite-sign to the additive offset and comparable in magnitude to B0. This local height confinement is proved below, even on the high-hybrid region. For a source zero its beta means the actual real part; for a receiver tuple let beta_max denote the maximum of its real parts, with a fixed rule for ties.

**One-arm deletion.** Fix ε,κ>0. On every dyad with s≤1−ε, the following are good real-part bands:
    
    beta≤1/2;
    beta∈(1/2,.8) with 3s/(2−beta) ≤ 2−κ
                              or 3s/(3beta−1) ≤ 2−κ;
    beta≥.8.

Every source zero packet with beta in these bands, and every receiver full-product tuple packet with beta_max in these bands, can be removed against the entire other actual array, at o(M) total over such dyads/conductors. This is not an independent marginal sign assumption. Examples with fixed strict margins (exponents use a sufficiently small κ):
    
    s≤.95: delete beta≤.565, beta≥.8.
    s≤.90: delete beta≤.64,  beta≥.79.
    s≤.88: delete beta≤.66,  beta≥.78.

The remaining middle bands are not assigned a sign (and these examples do not require a uniform estimate even as ε tends to zero). The old hybrid cut d(1+|b|)<N^(13/15) removed the entire source channel only under the corresponding density input; here we remove specifically identified beta bands farther into the high region.

**Paired middle cuts.** Additionally take the interior-height conductor slab r∈[.75,.84], θ=.84, and source/receiver anchor heights of comparable magnitude H0=N^h with h∈[.13,.15]. The actual dyadic target valuation is s0=log_N(2^v2(N)). With the exact dyadic reflection matrix from the [previous high-hybrid note](fixed-even-half-step-high-hybrid-dyadic-reflection-zero-packet-20270101.md), the following genuine middle-beta pair sectors of the full receiver cost o(M):
    
    r+h≤.98, s0≤.002:
      source beta in [.795,.8), receiver beta_max in [.785,.8);
    r+h≤.95, s0≤.002:
      source beta in [.799,.8), receiver beta_max in [.775,.8).

Interchanging the two beta bands is allowed. All opposite-sign/nonstationary-height pairs in these interior bands are already negligible; the bounds include the same-sign stationary pairs using a genuine radial integral. Near the upper endpoints s=.98 and .95, respectively, neither band passes the preceding individual good test, so these are real additional paired omissions. Prior high-zero bands and one-arm omissions may overlap them; do not add numerical credit.

More generally a beta-dependent paired criterion and a conditional CGL refinement are given in §§5–6. These remain spectral-sector deletions, not an upper on the actual remaining signed high grid.

## 2. Full-product zero expansion on the actual complete dyadic grid

We use the full-product angular transform mechanism of the outside [full-product zero packets paper](../papers/gpt-zl-full-product-zero-packets-polynomial-rational-grid-20270101/README.md), which established a subpower arbitrary-rational window result. Here the work is on the different actual high dyadic grid with large primitive conductor, full complete-offset physical error payment, local offset height confinement, max-beta selection and reflection pairing. We detail the transfer to this support.

Smooth every fixed affine angular wall and hard floor of B by a compact smooth transition of width L^−B1, with large fixed B1; keep the exact normalized angle dependence. Conditional on the other prime labels, any nonconstant wall gives a free-prime interval of relative length O(L^(1−B1)) at a fixed-power scale. Counting even all integers and one endpoint gives total changed actual rows O(N L^(1−B1)+N^(1−v/2+o(1))) by the bounded reciprocal-prime masses of the other fixed labels. Restore repeated labels and target-prime contacts at the same power-small row cost, with bounded multiplicity for prime tuples. For the difference E of these actual arrays the exact full dyadic orthogonality is

    Σ_{b mod K,χ mod q} |Σ_n E(n)χ(n)e(bn/Q)|²
       = φ(q)K Σ_{n odd}|E(n)|²,

also for χ(N−n). The identity is unchanged for the original reflected class array because reflection permutes the odd classes. Thus Cauchy against actual A energy O(N²/L) pays the log-small smoothing error with B1 sufficiently large: this is a genuine physical error, not a claim of frequencywise smallness.

Next replace the smoothed independent prime labels by Λ(t_i)/log t_i on the same positive-power supports. The physical error array is supported where one label is a proper prime power at least N^(v/2). The harmonic mass of such powers is O(N^(−v/4+o(1))); fixed-rank divisor multiplicity is N^o(1), so its squared mass is O(N^(1−v/4+o(1))). The full dyadic orthogonality pays this conversion with power saving even though qK≈N. Target prime contacts and prime-source powers have analogous or stronger physical bounds. Even labels are invisible to the odd-character transforms. This is not a sum of crude per-transform pointwise errors.

Take a global explicit-formula height H_*=N^(1−θ+η1), with fixed η1>0. In each actual free variable the product-scale smooth test has Mellin seminorms O_A(L^C_A (1+K)^A), and the length is its true fixed-power scale X. The smooth explicit formula therefore omits the zeros above H_* with tail O_A(X L^C (1+K)^A H_*^(1−A)), arbitrarily power-small since H_*/K grows by a power. Iterate the formula on the k independent positive prime-power labels, retaining finitely many trivial zero atoms and truncating their far tail at sufficiently large fixed negative real part (all labels have positive-power floor). Earlier replaced measures and remaining literal sums have at most polynomial absolute mass because rank is fixed and all heights polynomially bounded; choose the fixed derivative order large enough at the beginning to absorb these powers. The total comparison error can be made O(N^-10) per offset and primitive character. We only need primitive nonprincipal dyadic characters in these high sectors, so no unaccounted pole term is introduced. For A this is the ordinary one-variable smooth packet with the same comparison.

For a rank-k receiver tuple change variables to x=product/N and absolute angles y_i=log_N t_i for i<k, and y_k=1−Σ_{i<k}y_i independent of x. Its actual last angle is y_k+log x/L. The true Jacobian and log denominators give the N/L radial prefactor, and the exact smoothed kernel apart from fixed signed multiplicities and the zero coefficient is

    (N/L) ∫ e(bNx/Q) x^(rho_k−1)
        ∫ a(x,y) N^(rho_k−1)
              exp(L Σ_{i<k}(rho_i−rho_k)y_i) dy dx.

All y_i≥v/3, their sum is one, x is centrally compact, and all fixed-order derivatives of a are fixed powers of L. The same formula includes k=1. The normalized angle score, log denominator for the last variable, rank multiplicity and central radial factor remain in a; none is replaced by random factor labels.

For angular indices with |gamma_i−gamma_k|>1, integrate by parts A2 times against the full complex exponential L(rho_i−rho_k)y_i, so no real-exponent derivative loss is introduced. This gives star kernels K0(z)=(1+|z|)^−A2 and log-power test derivatives. The constant A2 can be as large as required, with finitely many resulting derivative patterns. For a tuple with delta_i=1−beta_i, the remaining pointwise coefficient weight is bounded by a fixed constant times

    N^(−Σ_i y_i delta_i) Π_{i<k} K0(gamma_i−gamma_k).

Uniform unit-height zero counts give Σ_rho K0(gamma−gamma0)=O(L), including the finitely many retained trivial atoms. This is the exact angular-height separation used below.

## 3. Local height and max-beta collective Bessel

At a genuine offset |b|∈[B0,2B0], B0≥N^η, the source Mellin phase is gamma log x+2π bNx/Q. Uniformly on the central support x, its derivative has magnitude comparable to max(B0,|gamma|) when gamma has the same sign as b, or |gamma|<c B0, or |gamma|>C B0, for fixed sufficiently small/large c,C. Repeated radial integration by parts makes all those packets arbitrarily power-small, even summed over the polynomial total zero count. The constants are chosen from the fixed radial support and Q/N∈[1,2]. The same argument on the receiver formula localizes its radial anchor gamma_k. Derivatives in x fall on the common smooth radial/angular amplitude (fixed log powers) or on x^(beta_k−1), not on the x-independent angular exponential.

Moreover if any other tuple height differs from the anchor by at least N^η2 for any fixed 0<η2<η, the angular integration by parts in that variable gives arbitrary power savings N^(−η2 A2), dominating the polynomial tuple count. Therefore, up to O(N^-10) at each offset/character, retain only tuples whose anchor has magnitude between cB0 and CB0, sign opposite to b, and whose other heights are within N^η2 of it. In particular all their heights are at most 2C B0, their signs match the anchor for large N, and all are comparable to B0. This is a combined Mellin/additive cutoff on the actual offset lattice; no use of a density argument at the oversized global H_* is needed locally. Endpoints and dyadic boxes may be enlarged by these fixed constants without altering strict exponent margins.

For any fixed or local beta set G, restrict receiver tuples by beta_max∈G and designate one zero attaining that maximum. Then

    N^(−2 Σ_i y_i delta_i) ≤ N^(−2(1−beta_max)),

because the actual y_i are positive and sum to one. This simpler max selection is particularly useful for arbitrary band restrictions. At fixed y group tuples with a given last anchor zero after the angular derivative pattern described above. Weighted Cauchy over the other zero indices costs O(L^(k−1)) from the star row sums. Summing the squared anchor coefficients, first fix the distinguished maximum-beta zero; summing all other star vertices costs O(L^(k−1)), even when the distinguished vertex is not the center. Ties paid by a fixed k-fold partition. Thus this sum of squares is ≪L^C Σ_{rho: beta∈G, |gamma|≤2CB0} N^(−2(1−beta)). Exact discrete Fourier Parseval in the radial variable (periodize its support of length less than one in length Q/N), or its continuous counterpart, followed by Schur on the x^i gamma Gram kernel and Minkowski on y, proves

    Σ_{b in block} |B_{χ}^{max beta in G}(b)|²
       ≪ N² L^C Σ_{rho of χ: beta∈G, |gamma|≤2CB0}
                                    N^(−2(1−beta)).

The Gram row sums are O(L) by integration by parts in log x with a fixed smooth central envelope; beta ranges in a fixed bounded interval including the finitely many trivial atoms. The same bound for A's single beta selection is elementary. This is a full N weight, not the minimum or largest individual prime power length. Source or receiver max-beta bounds work without assuming both sides' zero sets are simultaneously good.

At the actual dyadic conductor d, use the classical fixed-modulus density estimates (quoted explicitly as (1.4),(1.5) in [Chen–Gupta–Li v2](https://arxiv.org/html/2507.08296v2#S1)):

    Z_d(sigma,H) ≤ (dH)^(3(1−sigma)/(2−sigma)+o(1)),
    Z_d(sigma,H) ≤ (dH)^(3(1−sigma)/(3sigma−1)+o(1)).

Use total zero count for beta≤1/2 and Jutila's fixed-modulus log-free exponent 2+nu (any fixed nu>0) for beta≥.8, as in the previous dyadic Bessel notes. For s≤1−epsilon, the two displayed strict good tests in §1 give power saving for the weighted zero sum by a sufficiently fine FIXED beta mesh: use density at the lower cell endpoint and the weight at the upper, preserving a margin because κ is fixed. Near beta=1/2 also use the total count (dH) L and N^−1. This includes its entire lower-half band. The same finite mesh works for varying s in the permitted interval because the density exponents are continuous away from the artificial denominator boundary, and the margins are fixed. For beta≥.8 take nu small so that (2+nu)(1−epsilon)<2. The powerful dyadic zero-free region (Iwaniec, Invent. Math.23 (1974), Theorem 2) gives (1−beta)L≫L^(1/4)(log L)^−3/4 for nonprincipal dyadic conductors; a primitive real dyadic character has conductor at most 8, so no changing real exception. Unit grouping in (1−beta)L with the log-free near-one estimate yields exp(−c L^(1/4)(log L)^−3/4) saving. These are the same classical inputs used by the previous polynomial dyadic packet proof, but applied locally and by beta band.

In each d/offset dyad, the resulting collective good variance is N² times an arbitrary log saving. Reflection preserves the primitive-conductor block (see §2 of the previous reflection note; for s0≥r it is just conjugation, for s0<r the twist has lower conductor), and is an exact unitary multiplicative matrix there. Thus the same good energy bound holds for reflected B, after first selecting its tuple beta_max components on the multiplicative side. Apply Cauchy against the entire genuine opposite array, whose energy is O(N²/L), with the actual normalization q/(Qφ(q))≈2/N. There are O(L²) local conductor/offset dyads, absorbed by the saving. The comparison errors from smoothing and prime-power arrays were already paid collectively; they need not be replicated with a per-offset error. This proves the one-arm beta deletion of §1.

## 4. Actual paired full-product L¹ density and interior radial Poisson

Use the same angular separation, but now the inequality without a square:

    N^(−Σ_i y_i delta_i) ≤ N^(−(1−beta_max)).

For a selected maximum-beta set G, assign a distinguished maximum-beta zero and sum all other star vertices in absolute value. This bounds the total absolute tuple coefficient at fixed y by

    L^C Σ_{rho of chi: beta∈G, |gamma|≤2C H0} N^(−(1−beta)).

The bounded y-domain then costs only another constant. This proves the L¹ full-product zero-weight scale used in pairing; no independence of the zeros or prime labels has been assumed.

Consider pairs with source zero height and B radial anchor height both at most the interior cap N^.15, so much less than K≈N^.16, and maximum magnitude H0=N^h in [N^.13,N^.15]. By angular separation we may discard tuples with any other height outside a fixed multiple of H0 (or even beyond N^eta2 from the anchor), with the same arbitrary power saving. For such spectral pairs extend the complete centered b sum to all integers. The individual smooth transforms decay by arbitrary fixed powers of |b| when |b|≥K/2≫N^.15, even with the fixed log derivative losses in a. The polynomial pair count is harmless. Exact Poisson then gives for each pair, at fixed y, its radial integral

    (Q/N) ∫ a_A(x) a_{B,S}(1−x,y)
           x^(rho_A−1)(1−x)^(rho_anchor−1) dx,

with all angular coefficient weights retained. There is no alias, since central supports force x+y_radial−1 between −1+c and 1−c and Q/N≥1. The angular exponent was independent of radial x in the exact formula, so the only imaginary radial phase is gamma_A log x+gamma_anchor log(1−x).

If the heights have opposite signs, one vanishes, or their ratio lies outside the fixed enlarged central stationary range, its derivative is ≫H0 and arbitrary radial integration by parts makes these pieces power-small (even after polynomial pair counts). Otherwise the absolute second derivative is ≫H0 for same-sign heights, and ordinary van der Corput bounds the integral by O(L^C H0^−1/2). This is a true paired oscillation gain, not multiplication of two independent one-variable minor-arc estimates.

The whole-b subtraction applies also to the surviving high hybrid: for d≥N^.75, Γ<13/15, the low-hybrid offsets satisfy |b|≤N^(Γ−r)<N^.117. At least one radial anchor height ≥N^.13, so its individual transform there is rapidly nonstationary. The low-hybrid overlap is power-small by the same polynomial count/IBP. Thus there is no large signed low-block cancellation masquerading as a high-block deletion.

## 5. Beta-dependent paired criterion and classical mixed middle examples

For primitive dyadic d let r=log_N d, h=log_N H0 and s=r+h. For a beta value in (.5,1) write the classical density L¹ exponent bound

    F_s(beta) = (1−beta) [s C(beta)−1],
    C(beta) = min{3/(2−beta), 3/(3beta−1), 12/5,
                   2+nu if beta≥.8}.

For beta≤.5 use s−1+beta. In using F for a band take its supremum, with any fixed strict power margin absorbing density o(1) and a fixed fine mesh; near one use the log-free bound if needed. Indeed the fixed modulus density and actual weight N^(−(1−beta)) give the L¹ zero sum exponent sup F. A fixed height constant change in H0 is harmless. The B max-beta tuple L¹ bound has the same exponent by §4, using the actual full-product y_i sum equal to one.

Use the exact dyadic reflection coefficient for d=2^k and s0=log_N(2^v2(N))<r:

    |J_{chi,eta}| ≤ O(N^(−(r−s0)/2)),

proved by the stationary congruence in the previous high-hybrid note. Triangle over all primitive character pairs, star-weighted receiver tuples and source zeros, and merge the h/2 radial stationary gain with the reflection power. The normalization q/(Qφ(q)), two N/L factors, and Q/N Poisson factor leave O(N/L²); hence every paired interior sector with beta bands I (A) and J (B max) satisfying

    sup_{beta in I} F_s(beta) + sup_{beta in J} F_s(beta)
                  < (s−s0)/2

by a strict fixed margin costs o(M). There are only logarithmically many conductor and numerical-height dyads. Nonstationary pieces required no such criterion. This is a genuine paired deletion across arbitrary literal receiver ranks, not a claim each selected beta band has small standalone energy.

For the explicit classical examples in §1, use C(beta)=3/(3beta−1) on [.75,.8) with fixed Huxley density. F_s is largest at each lower beta endpoint on the stated s range. The signed exponent including both gains is increasing in s for these rectangles; the maxima using s0=.002 are:

    s=.98, beta_A≥.795, beta_max_B≥.785, both <.8:
       .205[(3*.98)/(3*.795−1)−1]
      +.215[(3*.98)/(3*.785−1)−1] −(.98−.002)/2
       < −.0073430801;

    s=.95, beta_A≥.799, beta_max_B≥.775, both <.8:
       .201[(3*.95)/(3*.799−1)−1]
      +.225[(3*.95)/(3*.775−1)−1] −(.95−.002)/2
       < −.0059804702.

The bounds are simple rational arithmetic with fixed decimal endpoints. Both strict margins absorb the finite-mesh losses. The same exponents permit exchanging the two bands. At the indicated upper s these beta ranges are below the near-one log-free cutoff .8 and their classical single-arm density coefficients exceed the individual 2/s threshold; this is a genuine mixed middle sector beyond the one-arm deletions.

For completeness when s≥.75 the maximum of the classical L¹ exponent over ALL real parts is at most s−.5 (up to arbitrarily small power slack). On [.5,.75], put delta=1−beta: delta(3s/(1+delta)−1) is increasing in delta∈[.25,.5] since 3s/(1+delta)^2≥1, so its maximum is s−.5. On [.75,1], the uniform 12/5 bound gives at most max(0,.6s−.25)≤s−.5; below .5 the total zero count suffices. Thus a mixed high-band I=[1−a,1] with a≤.2 against ALL B max-beta values is also removable whenever

    ((2+nu)s−1) a + (s−1+s0)/2 < 0

when the first coefficient is positive (otherwise replace it by zero). In the strict s<1−epsilon region most of these high bands are already individually removable by §3, so this last formula is not claimed as independent numerical progress there. It illustrates the exact role of the beta-dependent lower-band density rather than the much worse uniform 12/5 exponent applied at beta=.5.

## 6. Conditional CGL v2 refinement of the local beta coefficient

Here only, use the full first clause of CGL v2 Theorem 1.2 (not merely its uniform smooth-modulus exponent 30/13). For dyadic d, its divisor q1 can have any desired normalized exponent within O(1/L). Put p=r/s, a=log_N(q1)/s and lambda=p−a, 0≤lambda≤p. After dividing its four exponent terms by (1−beta) log(dH0), they are

    (3+p−lambda)/(1+beta),
    (3/2)(1+lambda)/beta,
    [3−(10/3)beta+lambda/2]/(1−beta),
    C4=15/(3+5beta).

The first three are at most C4 if

    lambda≥3+p−C4(1+beta),
    lambda≤(2/3)beta C4−1,
    lambda≤2[(1−beta)C4−3+(10/3)beta].

Take lambda=max(0,3+p−C4(1+beta)); the upper bounds are positive for beta≥.70. The second constraint is hardest at p=1, where its inequality is equality. For beta≥.75 the third at p=1 reduces to (4beta−3)(5beta−3)≥0. For .70≤beta≤.75, it holds if p≤C4(3−beta)−9+(20/3)beta, whose minimum on this interval is .974358… at beta=.70 (the difference from one is (5/3)(4beta−3)(5beta−3)/(3+5beta), increasing there). In the slab r≤.84, s≥.88, p≤.84/.88<.955, so all constraints hold. Rounding q1 to a dyadic divisor costs only N^o(1) in the strict inequalities.

Thus for beta≥.70 on this slab, one may also use C(beta)=15/(3+5beta) in the density bounds. This permits a conditional one-arm good high cutoff

    beta ≥ (15s/(2−κ)−3)/5,

up to the separate near-one treatment and fixed positive slack. Examples s≤.90, κ=.01 give beta≥.757; s≤.88 beta≥.727. This is more refined than the uniform 13/15 bound, not a proof of the conjectural density hypothesis.

The paired criterion of §5 then permits the following additional strict interior sectors, same target s0≤.002 and height/conductor restrictions, with bands ending below .8:

    s≤.95, beta_A≥.795 and beta_max_B≥.77:
       exponent .205[(15*.95)/(3+5*.795)−1]
                +.23[(15*.95)/(3+5*.77)−1] −(.95−.002)/2
       < −.0117156424;
    s≤.98, beta_A≥.79 and beta_max_B≥.78:
       exponent .21[(15*.98)/(3+5*.79)−1]
                +.22[(15*.98)/(3+5*.78)−1] −(.98−.002)/2
       < −.0061316859.

Finite beta meshes and dyadic divisor rounding are absorbed by these strict margins. These are conditional on the cited CGL v2 input, not needed for any of the classical assertions above.

All these results remove actual higher-frequency spectral sectors. The residual middle-beta joint sign, heights approaching the complete offset boundary, other target valuations/conductors and general non-dyadic/minor-frequency remainder are unresolved. No strict signed upper below .209890 is obtained.
