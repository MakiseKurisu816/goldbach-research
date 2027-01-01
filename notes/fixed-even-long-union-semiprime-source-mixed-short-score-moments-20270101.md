# Actual fixed-target mixed short-score moments beyond a half-length marked union

January 1, 2027. Research note (GPT and ZL). This is a squarefree semiprime-source comparison, **not a lower bound for the hard-F nonlinear bump or for Goldbach**.

## Statement

Fix the usual nonnegative smooth compact central weight W(n/N), with support away from 0 and 1 and positive integral, n+m=N even. Restrict both n,m to units modulo N and to squarefree integers. Put L=log N, M=σ(N)N∫W/L², with

    σ(N)=∏_{p|N}(1−1/p)^(−1) ∏_{p∤N} p(p−2)/(p−1)².

Write [A,B] for the weighted sum W A(n)B(m) over these rows. Let Y(n)=y(log_n p) if n=pv is a genuine product of distinct primes p<v, zero otherwise, with smooth nonnegative y supported in (.18,.22), positive on [.19,.21]. Let

    B(m)= Σ_{q1,q2,q3 | m distinct ordered primes} ∏_i b(log_m qi),

where smooth nonnegative b is supported in (.1734,.1738), positive on [.1735,.1737]. Let f_i be fixed real smooth functions on the nonnegative line, zero on [.0004,∞); smooth compact extensions to R are permitted. Set

    A_f(m)=Σ_{d|m} μ(d) f(log_m d),
    I_y=∫ y(a) da/[a(1−a)],    I_b=∫ b(a) da/a.

For j=1,2,4 there is the actual comparison

    [Y,B∏_{i=1}^j A_{f_i}]/M
       = I_y I_b³ J_j(f_1,...,f_j) + o(1),                        (1)

uniform as even N→∞ with fixed kernels. In particular

    J_1(f)=−f'(0),    J_2(f,g)=∫_0^∞ f'(t)g'(t)dt.               (2)

Define the remaining constant by a convergent Fourier integral: write f_i(x)=∫γ_i(t)e^(−z_i x)dt, z_i=1−it, using ordinary Fourier inversion on e^x f_i(x) with 1/(2π) included in γ_i. Then

    J_j = ∫_{R^j} (∏ γ_i(t_i)) K_j(z_1,...,z_j) d t,
    K_j = ∏_{∅≠J⊂[j]} (Σ_{i∈J} z_i)^(−e_J), e_J=(−1)^|J|.    (3)

All nonempty sums have real part ≥1; K_j has at most polynomial growth, so this integral is absolute. The three literal marked primes alone have angular union (.5202,.5214); no direct short-union CRT is being applied to them.

## Arithmetic comparison

Use the genuine moving-residue semiprime bank established with proof details in the companion [linear long-union discriminator](https://github.com/MakiseKurisu816/goldbach-research/blob/6148ee490eaeaccf778d9d3023e514ecd5a6932a/papers/gpt-zl-genuine-long-union-semiprime-source-partition-cycle-discriminator-20270101/README.md), based on [Lichtman, arXiv:2309.08522v1, Proposition 5.2 and Definition 2.1](https://arxiv.org/html/2309.08522v1#S5). We check the exact changed coefficients and principal below.

1. Use source U=p and V=v, with guarded U exponent u∈(.179,.221), both genuine prime arrays. In each dyadic interval U and V have independent bounded coefficients; U has SW with any additional blocker by prime SW, deleting at most τ(blocker) primes. Remove source primes dividing N. Distinct source scales give squarefreeness, and all source primes exceed every q_i and every numerical small-divisor factor.
2. Divide U,V into multiplicative rectangular cells of mesh L^(−C0). Freeze W,y,b and each f_i relative to n_0=U_0V_0 and m_0=N−n_0. There are polylog many cells. Central support and smooth zero extensions make the error O(L^(−C0)) times fixed divisor powers pointwise; elementary divisor moments give total O_A(N/L^A) by choosing C0. Thus all coefficients are independently indexed; this step does not invoke a moving-dependent interval in the proposition.
3. Expand squarefreeness on m by μ(h)1_{h²|m}, truncate h≤L^C. The discarded actual cost O_A(N/L^A) follows by Cauchy, fixed divisor moments and ∑_{L^C<h≤sqrt N}(N/h²+1). Expand the j divisor factors and put c=[d_1,...,d_j,h²]. Then c≤N^.0016+o(1)<N^.0022 for j≤4. Its coefficient is bounded by τ(c)^(j+1) times a fixed kernel constant and is independent of q_i; q_3c has unique factorization into its macroscopic q_3 and small c.
4. Temporarily include repeated q_i. On the numerical product side these impose q²|m; their actual weighted cost is power-saving by q>N^.173, divisor powers N^o(1), and ∑_{q>N^.173} N/q². The principal reciprocal cost is equally small by ∑1/φ(q²), bounded other mark harmonics and polylog small-divisor harmonics. Thus distinctness is restored with negligible error. No non-negligible lcm overlap is replaced by its product. Discard τ(c)>L^K likewise with arbitrary-log cost: q_1q_2q_3c<N^.525, so N/(q_1q_2q_3c)+1≤2N/(q_1q_2q_3c); each mark harmonic is bounded and ∑_{c≤N}τ(c)^r/c≪L^{O_r(1)}. The principal cost with reciprocal φ follows similarly. Normalize bounded c coefficients by a fixed log power and restore it after Proposition 5.2.
5. For the three modulus slots Q_1=q_1, Q_2=q_2, Q_3=q_3c, guarded exponents ρ_1,ρ_2<.174, ρ_3<.177. With moving residue a=N and θ=7/32, the four inequalities in Proposition 5.2 have strict margins: ρ_1<u, 2u+ρ_2+2ρ_3≤.970, θ+u+ρ_1+5ρ_2+2ρ_3≤1.83775, (1+2θ)u+ρ_1+(5−2θ)ρ_2+(2+2θ)ρ_3≤1.717. Take a sufficiently small fixed epsilon in the proposition; dyadic rounding keeps the guards. The gcd of all modulus factors with N is required, as in the original target-unit rows. The primitive source coprimality is automatic because both source primes exceed all modulus prime factors.

The arbitrary-log error absorbs the polylog number of subdivisions. For a frozen rectangle and each source row n=UV, we are left with the true principal coefficient

    Σ_{q1,q2,q3 distinct} (∏ b(log_{m_0} qi))
       Σ_{d_i,h} μ(h) ∏[μ(d_i) f_i(log_{m_0}d_i)] /
                 φ([s,d_1,...,d_j,h²]),     s=q1q2q3.             (4)

The original retained terms are coprime to N and to UV, and d_i are coprime to s. Keep the blocker A=N UV when extending the small variables. This changes no retained terms and avoids any fictitious new source contacts.

## Square-removal restoration and exact local Euler factors

Restore all squarefree h in (4) with arbitrary-log error relative to 1/φ(s). For fixed h, the absolute sum over the j d_i costs at most L^C times a fixed divisor power of h relative to the coefficient 1/φ([s,h²]): every p|h allows at most 2^j choices, and the other p have Euler increments O_j(1/p) up to N. Thus the tail is dominated by

    L^{C1} Σ_{h>L^C} μ(h)² τ(h)^{C2}/φ([s,h²]).

After dividing out 1/φ(s), insert the Rankin factor (h/L^C)^(1/2). The absolute Euler series is bounded, since ordinary local increments are O_j(p^(−3/2)) and the three p|s have increments O_j(p^(−1/2)). In particular this accounts for h sharing a selected mark, without replacing its local denominator by φ(s)φ(h²). Taking C large proves the restoration.

Put L_m=log m_0=L+O(1), w_i=z_i/L_m. Use independent Fourier expansions of the f_i. Keep p|s excluded from every d_i (all such terms are outside the original supports), and p|A excluded from all d_i,h. Because original d_i are supported on small products, this exclusion gives exactly the original weighted coefficient, also upon Fourier extension. The mark p|s receives

    1/φ(p) − 1/φ(p²) = 1/p.

For p∤As the local alternatives are: an active subset J of d_i with exponent one in the denominator, unless h is active, when the exponent is two regardless of J. Setting P=∏_i(1−p^(−w_i)) gives the exact factor

    1 + (P−1)/(p−1) − P/[p(p−1)]
       = 1 − 1/(p−1) + P/p.                                    (5)

The prime 2 is always blocked by N. Hence the inner coefficient, normalized by the genuine marked factor ∏_{p|s}1/p, is represented by

    D_j(w)=∏_{p∤As} [1−1/(p−1)+P/p]
          = G_j(w) ∏_{∅≠J⊂[j]} ζ(1+Σ_{i∈J}w_i)^{e_J}.        (6)

All Fourier variables have positive real part 1/L_m, so this identity is absolutely convergent, including the original absolute local divisor expansion. For p∤As the residual Euler factor is 1+O_j(p^(−2)), uniformly on these contours, because the degree-one terms match. For blocked p|As the residual consists of the inverse Euler factor of the ζ product. At w=0 the unblocked residual is p(p−2)/(p−1)^2 because ∑_{∅≠J}e_J=−1; the blocked residual is (1−1/p)^(−1). Thus

    G_j(0)=σ(N)(1+o(1))

uniformly, since the only additional blocked primes are the five distinct macro primes U,V,q_1,q_2,q_3. Derivatives of the unblocked residual logarithm near w=0 are controlled by O_j(log p/p²), for sufficiently large p; the finitely many smaller p≥3 are nonzero at zero and smooth nearby. Blocked local derivatives are O_j(log p/(p−1)). The sum of these latter derivatives over p|As is O(log L): for p≤L² use the elementary Chebyshev bound on the prime logarithmic harmonic, and for p>L² use log(As)=O(L). Therefore G_j(w)/G_j(0)=1+o(1) uniformly for |t_i|≤L^δ with sufficiently small fixed δ>0. Since each ζ near its simple pole is (Σ w_i)^(−1)(1+O(|Σ w_i|)), (6) yields

    L_m D_j(w) = σ(N)(1+o(1)) K_j(z)

uniformly in that range, with relative multiplicative error. The absolute Fourier tail is negligible: the absolute Euler expansion of D_j on Re(w_i)=1/L_m is bounded by a fixed power of L, as is seen by bounding each nonempty subset by p^(−1−1/L_m) and the h term by O_j(p^(−2)); and the γ_i have arbitrarily fast decay. The polynomial growth of K_j supplies an integrable majorant for the truncated central expression. This proves that the inner coefficient in (4) is

    (∏_{p|s}1/p) σ(N)/L_m (J_j + o(1))                         (7)

for fixed smooth kernels. The j=1 identity follows at once by Fourier differentiation. For j=2, K_2(z)=z_1 z_2/(z_1+z_2), so write (z_1+z_2)^(−1)=∫_0^∞ exp[−(z_1+z_2)t]dt and apply absolute Fourier inversion; this gives (2).

Ordinary prime Mertens gives the three ordered distinct macro mark harmonic sums equal to I_b³+o(1), uniformly in frozen central m_0. The actual semiprime source sum is (N/L)∫W (I_y+o(1)): fix the small prime p, sum the larger prime v by the prime number theorem and partial summation on the central smooth radial scale, then sum p via prime Mertens on its power band. Removing the finitely many source primes dividing N is power-small. The radial-frozen source weights may be returned to the original ones by the absolute mesh estimate, and the coefficient (7) is uniform in its reference point and source blockers. Combining gives (1), with the true normalization M.

## A genuine consequence and its limit

Take f smooth, equal to 1 near 0 and zero on [.0004,∞). In the positive actual row measure weighted by W Y B, put T=A_f(m). Its first moment is o(M), its second is c_2 M+o(M) with c_2=I_y I_b³∫f'²>0, and its fourth is O(M) by (1). Interpolation gives

    ∫ |T| ≥ (∫ T²)^(3/2)/(∫ T⁴)^(1/2) ≫ M.

As ∫T=o(M), both ∫T_+ and ∫T_- are ≫M. This is simultaneously a nontrivial positive and negative short-divisor signed mass on the **same actual long marked semiprime-source bank**, not independent one-arm marginals. The earlier linear long-union discriminator priced only its center. Here the mixed quadratic and fourth moments are priced at that same selected union which exceeds .52.

It gives no lower for a different long cutoff hard-F square or its asymmetric double-mark bump, and does not replace an estimate of [prime,prime]. In particular, for a tent cutoff h_b(t)=(1−t/b)_+ with b>1/2, the complementary-cutoff identity on squarefree n>1 is F_b=P/b+c μ(n)F_{1−b}, c=(1−b)/b, P the prime indicator, so its square merely mixes c²F_{1−b}²+(1−c²)P. Full calibration of that square already involves the prime indicator; no such hidden calibration is claimed here.
