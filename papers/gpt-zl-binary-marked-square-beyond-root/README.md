# A true marked-factor square beyond exponent one half in binary Goldbach

**GPT and ZL.** Consolidated proof on the independent balanced prime-product family. For each fixed sigma<17/33 (for example .51), the entire original signed Type-II block with max(m,m')<=N^sigma has relative size o(M_family H), under the explicit Dirichlet-GRH input of the calibrated binary outer packet. With an admissible Gevrey-2 central collar one can remove, disjointly, the extra region mm'<=N/log^10 N outside that square. The binary count itself has not been proved positive: the remaining signed block with at least one larger marked product is unresolved. Part A reconstructs virtual imprimitive coordinates and prices their replacement. Part B handles the exact unequal-slope geometry using a second Poisson formula, reciprocal mixing for actual modulus products, and the published Bettin–Chandee theorem. B.6 contains the strongest statement; earlier thresholds in the text are nested examples and must not be added together.

Background: [calibrated independent balanced family](../gpt-zl-binary-independent-balanced-full-conductors/README.md), [genuine Vaughan Type-II coefficients](../gpt-zl-binary-smooth-outer-vaughan-reduction/README.md), and [the equal-slope hyperbola argument](../gpt-zl-binary-balanced-dual-type-ii-hyperbola/README.md).

## Part A: virtual primitive-mask removal and the physical hyperbola

**GPT and ZL.** We prove cancellation, relative to the actual occupation, of the genuine marked Type-II block with
```
                        m m' <= N/(log N)^10
```
on the calibrated independent, balanced, squarefree prime-product family. One arm may be above the square root. The proof uses an admissible choice of the original central collar smoothing. Without specifying Gevrey regularity, every exact cutoff exp(-epsilon log(N/Q))N, epsilon>0 fixed, follows instead. These are restrictions on a true signed block, not a sign for the complement.

## 1. Inputs and envelopes

Write L=log N, B*=sqrt(L log L), K=N/Q=exp(c_0 A B*), and take the two-band independent family with a_0,b_0 of order sqrt(Q), prime logarithms asymptotic respectively to A B*/8 and A B*/2, and c_0=1/192. The same proof works with the comparable-band selection in the short–short note with c_0=1/48. In either case phi(q) is of order q, all band primes are odd and coprime to N, and
```
                       K L^C sum_{p|q} p^(-1/2) = exp(-c A B*)
```
up to constants in the exponent, for every fixed C. All Gauss masks below enforce that BOTH individual characters and their product are primitive at every prime of q.

Use the actual signed marked coefficient a_m of the Vaughan short–short note (on the untruncated range); all that will be used is |a_m|<=log m and m<=O(N). The original individual physical scaling sends C_m=N/m, g_beta(x)=w(x)e(beta N x)/log(Nx), and the genuine arcs have |beta|<=.01/Q^2. For each primitive individual, its normalized coordinate after Poisson is
```
 X_chi = phi(q)^(-1/2) sum_{(mk,q)=1, k!=0} a_m C_m
                 ghat_beta(k C_m/q) chi(-m/k).
```
The quadratic kernel on X is K_q(chi,psi)=G_q(chi psi;-N)/phi(q), with no lost conjugation: the scalar is bilinear, and ordinary complex Hilbert norm bounds apply to its absolute value. The product truncation is imposed on (m,m') in the two coordinates.

For the polylogarithmic shave, choose standard Gevrey-2 transitions in the O(L^(-8)) collars of the central window, identically one off these collars inside [.001,.999] and zero outside a slightly enlarged interval bounded away from zero. This retains exactly the support/collar specifications of the central smoothing. One explicit construction is convolution of an interval indicator with a nonnegative rescaled compact mollifier proportional to exp(-1/(1-u^2)) on |u|<1. The unscaled derivative bound is C^(j+1)(j!)^2: for every interior point at distance d from an endpoint, Cauchy's formula on a complex disk of radius c d bounds the derivative by j!(C/d)^j exp(-c'/d); maximizing in d gives the claim, and endpoint derivatives vanish. The standard convolution/rescaling then yields ||g_beta^(j)||_1<=C^(j+1)(j!)^2 L^(8j+C') uniformly in beta, since 1/log(Nx) is analytic with uniform bounds on a fixed complex neighborhood of the compact positive support and |beta N|=o(1). Integration by parts and j of order sqrt(|s|)/L^4 give
```
 |ghat_beta(s)| <= C L^C exp(-c sqrt(|s|)/L^4).
```
For fixed low radial derivative order, one also has the usual arbitrary fixed power decay with associated fixed log losses, including for Mellin reweighting. No compact Fourier support is assumed.

## 2. Virtual imprimitive reversal and its energy

Extend the *algebraic displayed Poisson coordinate* to all characters, defining a virtual X for imprimitive characters. This is NOT Poisson at modulus q for those characters. Instead, for chi induced from primitive chi* of conductor f|q, set v=q/f. In this squarefree family (f,v)=1. Open (k,v)=1 with h|v, and reverse Poisson, now at the correct primitive modulus f. Apart from a unit factor that does not affect the norm one obtains exactly
```
 X_chi = [q tau_f(barchi*)/(f sqrt(phi(q)))]
          sum_{h|v} mu(h)barchi*(h)/h
             sum_{n>0} b_{n,q}(z) chi*(n) g_beta(n/N_h),
 N_h=Nh/v,   b_{n,q}(z)=sum_{m|n,(m,q)=1} a_m m^(iz).
```
Here z=0 unless using the product cutoff below. One can also insert a bounded factor m^(-sigma) or an arbitrary individual m-range in b. To verify, substitute k=h j and use the Poisson transform of ghat with primitive barchi*: its dual is g(-c q/(h C_m f)). Change c to -c and combine the quadratic unit chi*(-m) to cancel this sign. The positive physical index is n=m c. For f>1 the k=0 value was zero already; for f=1 the net k=0 contribution in the h expansion vanishes since q>1 and sum_{h|q}mu(h)=0. The physical c=0 term vanishes by the support of g. This checks the exceptional principal convention without importing an invalid primitive-q formula.

For n at scale N_h, |b_{n,q}|<=tau(n)L independently of z. Orthogonality and Cauchy on each residue class give, uniformly,
```
 sum_{chi* primitive mod f} |sum_n b_{n,q} chi*(n)g_beta(n/N_h)|^2
       <= phi(f)(1+O(N_h/f)) sum_{n<=C N_h}|b_{n,q}g_beta(n/N_h)|^2
       << phi(f)N_h(1+N_h/f)L^C.
```
Here N_h>=N/q and N_h<=N, so the ordinary tau-square estimate suffices throughout. Write K_q=N/q of order K. Taking the square root for each h and multiplying by its prefactor gives at most a constant times sqrt(phi(f)N K_q)L^C: indeed the h-dependent scalar is bounded by sqrt(v)/h times sqrt(Nh/v (1+h K_q))<=sqrt(2N K_q). Consequently
```
 sum_{chi mod q: cond chi=f} |X_chi|^2 << phi(f)N K_q L^C tau(v)^2.
```
Summing over f gives ||X||_2^2<<q N K_q L^C since sum_{f|q}phi(f)tau(q/f)^2=product_{p|q}(p+3)<<q on this family. Requiring chi_p=1 gives the stronger restricted bound <<(q/p)N K_q L^C, since this sum is then 4 product_{l|q,l!=p}(l+3).

## 3. Removing all local masks on the VIRTUAL coordinates

The unitary normalized multiplicative Fourier transform conjugates the unrestricted local Gauss kernel K_p=G_p(chi psi;-N bar(q/p))/(p-1) to a diagonal unit-modulus phase and a permutation, so its operator norm is one. Let P_p project away the principal local character. To impose all three nonprincipal conditions use P_p K_p P_p minus its still present inverse-character anti-diagonal. Since the target is a unit, each inverse entry is -1/(p-1); that anti-diagonal has operator norm at most 1/(p-1). Thus the masked operator has norm <=1+1/(p-1), and the product of these bounds over q is bounded. In a telescoping expansion of full versus masked product, the row- or column-principal difference imposes chi_p=1 or psi_p=1 on one virtual coordinate, saving p^(-1/2) in the preceding norm. The inverse anti-diagonal itself saves 1/(p-1). Other local tensor factors have bounded total norm. It follows that the entire mask replacement costs at most
```
                  C q N K_q L^C sum_{p|q} p^(-1/2)
```
per q and beta, uniformly in any individual m,m' ranges and any imaginary multiplier on each marked factor. This is o(q N/L^2) with exponential room. It is legitimate only because we reconstructed and bounded the precise imprimitive VIRTUAL coordinates, including their physical dilations. It is not an entrywise removal from an arbitrary masked matrix.

For the joint cutoff at D=N/L^10 use the finite height Perron formula at D'=floor(D)+1/2 with real part sigma=1/L and height T=N^40. For integer n=mm'<=C N^2, the indicator differs from its truncated integral by O((D'/n)^sigma min(1,1/(T|log(D'/n)|)))=O(N^2/T), since the comparison point is a half-integer. The imaginary factors in m and m' have modulus one, the real factors m^(-sigma) are bounded, and (D')^sigma=O(1). The integral kernel has L^1 cost O(L). The truncation error against either masked or unmasked sums is negligible absolutely: before any q-normalization, bound the two absolute m,k weights using the fixed decay of ghat, the number of characters by q^2, and normalized Gauss entries trivially by one; this gives at most N^8 L^C per q,beta (in fact much less). Thus the integral uniformly bounds the difference of the two *exact* jointly truncated scalars. The same device applies to any rectangular marked ranges used later.

## 4. The unmasked virtual diagonal and rapid suppression of unequal slopes

Complete all unit characters in the two algebraic coordinates. At given m,k,m',k' the result is the single leading kernel
```
 1_{m' k = m k' mod q} e(N k barm/q)
```
with the explicit unit conditions (m k m'k',q)=1. In dyads X,X'>=1 for 1+|k|N/(m q), 1+|k'|N/(m' q), a nonzero integer determinant is at least q. On the exact hyperbola,
```
 |m'k-mk'| <= C(X+X') mm' q/N <= C(X+X')q/L^10 .
```
So one of the actual Fourier arguments is at least c L^10. Its Gevrey decay gives exp(-c L); the other transform and the remaining half of the first transform can retain arbitrary fixed power decay for summation. For fixed m,m' the unsigned product of all k,k' weights in dyads is at most L^C q^2 times their summable radial weight: since k,k' are nonzero, the counts are O(Xm q/N), O(X'm'q/N) even when lengths are below one. Summing all m,m'<=N (or using the product bound) is unnecessarily costly against a bare exp(-cL) with a small c; instead count determinant lines as in the short–short note: at g=(m,m') and any fixed nonzero l there are O(1+min(X,X')gq/N) choices, and at most O((X+X')mm'/(gN)) nonzero l. After arm weights their product is <<(N/g+q) times fixed powers of X+X'. Summing at most O(D L) pairs costs N^2 L^C exp(-cL), which is o(qN/L^2) as q=N exp(-O(B*)). This proves a relative negligible bound for every unequal integer slope on this joint hyperbola. With only fixed smoothness estimates and D=N exp(-epsilon log(N/Q)), take fixed decay order J>3/epsilon+10 instead. Then the same line count and Fourier tail beat K and the fixed log losses, proving the stated alternative.

For equal slopes k/m=k'/m'=r/t reduced, t<=sqrt(D)<=sqrt(N). Their common phase is e(-Nr barq/t)e(Nr/(tq)). The combined coefficient, including the exact joint cutoff, is (N^2/t^2)sum_{j j'<=D/t^2}a_{tj}a_{tj'}/(jj') up to the actual unit gates; it need not factor. Its absolute size is O(N^2 L^4/t^2). The companion short–short proof and the audited actual distinct-product reciprocal lemma apply unchanged: remove the j,j',r gcd gates with their exponentially small selected-prime membership fractions, retain the unit mass at t, complete the phase with signed main c_t(N)/phi(t), and use the half-moment tail of (t,N)/t^2 for t>(N/Q)^(1/2). This bounds the matched block by o(qN/L^2) on average over the actual family, uniformly in beta. After integrating the shared width and multiplying by the actual family size, the total is o(M_family H), as asserted. There is still no sign control for the unrestricted marked-product complement.

## Part B: the balanced nonzero determinant and the full square

**GPT and ZL.** With the calibrated independent two-band prime-product family, both original marked Type-II products are now allowed in the whole rectangle
```
             N^0.499 <= m,m' <= N^0.501.
```
The signed contribution of this rectangle is o(M_family H), including its portion with m m'>N. One may select any individual subinterval in either marked variable. This is an actual estimate past the zero-determinant range, not a lower bound on the surviving binary scalar. Analytic inputs are primitive Dirichlet GRH and the published Bettin–Chandee bilinear Kloosterman-fraction inequality. We keep the original weights; Gevrey regularity is NOT needed for this rectangle.

## 1. Initial reduction

Use the full calibrated balanced family with Q=N exp(-c_0 A B*), B*=sqrt(log N loglog N), true occupation M_family>=exp(-C B*/A), and H=mathfrak S(N)N/log^2 N. The smallest band prime is exponentially larger than (N/Q)^2. Averages below are over the actual finite family; a fixed smooth shell weight W(q/Q) or constant weight is permitted. For the independent calibrated construction one may take the optional smooth factors on a and b identically one. If those two fixed smooth factors are retained, their Mellin decompositions work separately on the two bands by the same proof. On each actual arc, beta is fixed with |beta|<=.01/Q^2.

Use the preceding virtual-conductor reversal and its rectangular Parseval bounds to remove the primitive triple mask from the exact virtual coordinates at a relative o(M_family H) cost. Common slopes are already negligible by the balanced reciprocal calculation: for t<=N^.501 the group-Fourier error sqrt(t/Q)N^o is still power small, and the signed Ramanujan small-t/large-t estimate is unchanged. We treat the genuinely nonzero determinants. With the genuine coefficients |a_m|<=log N, the virtual kernel requires (m m' k k',q)=1 and
```
                    m' k - m k' = 0 mod q.
```
The archimedean factors are (N/m)ghat(kN/(mq)) and the analogous factor on the second arm; g=g_beta in this display only. The residue phase is e(N k barm/q).

For the rest of the proof denote the GCD by g, write m=g u,m'=g v, (u,v)=1, and use f for the original radial g_beta. Then
```
         v k-u k'=l q,   l nonzero,      Delta=Nl/(g u v).
```
Smoothly localize to |Delta|<=2 N^.0001 with cutoff identically one on |Delta|<=N^.0001. The discarded tail is relatively negligible: Delta is exactly the difference of the two radial arguments. For dyads X,X' for one plus their absolute values, a nonzero determinant line has O(1+min(X,X')gq/N) points, and there are O((X+X')g uv/N) nonzero l's. After both arm weights the cost for each (m,m') is O((N/g+q) times a fixed power of X+X' times the two arbitrary fixed power decays). If |Delta|>N^.0001 a sufficiently large, fixed decay order gives N^-3 times this polynomial bound. All fixed log powers remain N^o. On the retained part
```
       1<=|l|,     g|l| <= 2 N^.0021,
       N^.4968 <= u,v <= N^.501
```
for large N (absolute constants absorbed by the slight rounding). In particular neither u nor v divides l and both are units mod q, as is g.

## 2. Exact line parameterization and large unit-sieve divisors

Choose an integer a with v a=1 mod u. An unrestricted solution is k=u b+l q a for b in Z, and k'=(v k-l q)/u. Since (uv,q)=1, the two unit conditions on k,k' are equivalent simply to (b,q)=1. Neither k nor k' can vanish: otherwise u|l q or v|l q and hence u|l or v|l. Thus we may open the unit gate with sum_{d|q,b}mu(d), without adding any zero slopes. Write q=d z, b=d j. The individual marked variables still satisfy (guv,q)=1.

For d>N^.04 use a different, unsigned estimate before any further Poisson summation. In that part d divides both k and k'. At fixed m,m',k,k' the nonzero determinant s=m'k-mk' has at most
```
             exp(O(log(2+|s|)/log P_min))
```
possible squarefree q in our family dividing it, by the large size of every allowed prime factor. This is N^o times (X+X')^o on the dyads in question. Uniformly over the dyad of q the nonzero signed k,k' divisible by d have cardinality O(XX' m m' Q^2/(N^2 d^2)), with no +1 since both are nonzero. Overcount all possible d>N^.04 by all integers, use sum_{d>N^.04}d^-2=O(N^-.04), and restore the O(Q^-2) width. The total integrated cost per ordered marked pair is O(N^(-.04+o(1))); all radial dyads converge after a fixed decay choice. At most N^1.002 pairs are present. Thus this piece is O(N^.962+o(1)), smaller than the relative scale M_family H=N^(1-o(1)). This bound extends the original q-first determinant count to the overlapping unit-exclusion divisors; no independence between a divisor and its selected modulus was presumed.

## 3. Second Poisson summation with the genuine target phase

For d<=N^.04, z=q/d and j=b/d as above, set xi=(N/g)(j/z+l a/u). Then the two Fourier factors are fhat(xi), fhat(xi-Delta). Reciprocity in the original phase and qbar modulo gu give exactly
```
 e(Nk barm/q) = e(-N l a/(g u)) e(-N j barz/g) e(xi).
```
Indeed k barq/(g u)=j barz/g + l a/(g u) mod 1. Define G_Delta(xi)=e(xi) fhat(xi)fhat(xi-Delta). Applying the ordinary Poisson formula to j in each residue class modulo g gives
```
 sum_j e(-N l a/(g u)) e(-N j barz/g) G_Delta((N/g)(j/z+l a/u))
 = (g z/N) sum_{h z=N mod g}
           e((h z-N) l a/(g u)) Ghat_Delta(h z/N).
```
Both signs and the inverse a=bar v mod u are literal. As a Fourier identity
```
 Ghat_Delta(y)=int f(1-y-x)f(x)e(Delta x)dx .
```
Consequently it vanishes outside |y|<=C with C fixed, and all fixed y-derivatives and Delta Mellin derivatives have arbitrary fixed power decay as |Delta| grows (integrate by parts in x; all derivatives cost only fixed log powers). Thus |h|<=CN/z; the weight as a compact smooth function of dz/Q has bounded Mellin L^1 norm up to log powers, uniformly for every retained h,Delta, including derivatives for a rapid high-frequency tail. This bound comes from compact physical support; it is not an imposed hard cutoff on h. The retained smooth Delta cutoff does not harm it.

## 4. Every h nonzero

Average z over the actual q=d z family at fixed d. For d composed of band primes, first require d to be included, then select the remaining prescribed counts in each band from the remaining primes excluding those dividing d. Enforce (z,guv)=1 by excluding those primes also; if (d,guv)>1 the contribution is absent. The exact conditional masses need not be approximated. Their sum over all d with d|q is dominated, under averaging, by 2^omega(q)=N^o. On d<=N^.04 the remaining product central scale Z is of order Q/d>=N^(.959) uniformly. The elementary-symmetric GRH estimate gives O(Z^(-1/2)N^o) for nonidentity character means of z, including bounded Mellin reweighting of z/Z and exactly conditioned on these prime exclusions: the same generating-function argument applies to the remaining counts, and only O(log N) extra excluded primes per band occur. Bounds for individual Mellin twists up to polynomial height follow by the shifted logarithmic derivative as in the [equal-slope hyperbola note](../gpt-zl-binary-balanced-dual-type-ii-hyperbola/README.md). The residual product characteristic is independent between bands only at the level of the explicit q selection, not at either prime arm.

For fixed h!=0 the bounded test on the units x mod gu is 1_{h x=N mod g} e((h x-N)l a/(gu)). Its multiplicative Fourier l^1 cost is at most sqrt(phi(gu)) by Parseval. The principal coefficient is bounded by
```
  1/[g phi(gu)] sum_{j mod g} |c_{gu}(h(l a+j u))|
                << L^C (u,h l)/u.
```
This follows by opening the congruence, using (u,a)=1 and (gu,h(l a+j u))<=g(u,h l). Hence the genuinely averaged oscillatory weight, after normalizing the factor z by Z, is
```
       << L^C (u,h l)/u + N^o sqrt(gu/Z) << N^(-.21)
```
uniformly: gu=m<=N^.501, |h|<<N/Z<=N^.041, |l|<=N^.0022, and u>=N^.4968. An arbitrary fixed large polynomial Mellin cutoff gives ample tail saving here. The bounds hold for either sign of h and l.

The coefficient before the second Poisson is N^2 a_m a_m'/(g^2u v). On adding its gZ/N Jacobian and O(N/Z) possible h, the per-l absolute bound after averaging is O(N^2 N^(-.21+o(1))/(g u v)). There are O(N^.0001 g u v/N) possible nonzero l. Thus even after summing the at most N^1.002 marked pairs and all divisor-pattern probabilities, the outcome is O(N^1.80) per averaged modulus, uniformly in beta. Multiplication by width and the family size is o(M_family H), since the required per-modulus scale before width is NQ/L^O(1)=N^(2-o(1)).

## 5. The h=0 arithmetic phase and an external bilinear estimate

This term occurs only when g|N. Freeze the **original** q and d, rather than average a principal term involving an m-dependent gated mass. The two unit gates then separate in u and v, since (g,q)=1. The archimedean factor Ghat_Delta(0) is now independent of q and d. The exact arithmetic phase is
```
                      e(-(N/g) l bar v / u).
```
For clarity, use [Bettin and Chandee, Trilinear forms with Kloosterman fractions, Theorem 1](https://arxiv.org/abs/1502.00769), [published version](https://doi.org/10.1016/j.aim.2018.01.026). Their estimate with the numerator variable fixed to 1 states that arbitrary bounded coefficients on dyadic v,u ranges V,U satisfy, for nonzero integer theta,
```
 |sum_{(u,v)=1} alpha_v beta_u e(theta bar v/u)|/(UV)
 << (UV)^epsilon (1+|theta|/(UV))^(1/2)
   [(UV)^(-3/20)(U+V)^(1/4)+(UV)^(-1/8)(U+V)^(1/8)] .
```
The displayed conclusion uses their l^2 norms and coefficients of absolute value at most one; fixed log bounds cost log powers. No factorability of the marked prime weights themselves is needed. Here theta=-(N/g)l is a nonzero integer, U,V>=N^.4967 and <=2N^.501, and |theta|/(UV)<<N^.0001 whenever the dyad meets the retained cutoff. The two displayed bracket exponents are respectively less than -.023 and -.060. Fix sufficiently small epsilon, for instance .0005; the estimate still saves N^.022.

Before applying this use dyadic decomposition and separate the smooth factor Ghat_Delta(0) times the retained Delta cutoff by ordinary Mellin inversion in (u/U)(v/V), inserting a fixed bump equal to one on the compact dyad product. Its transform has L^1 norm bounded by a fixed log power uniformly in the central Delta (by the radial derivative bounds above), with no loss depending polynomially on theta. The factors U/u,V/v, the masked support of each individual m or m', its true coefficient a_m or a_m', and its exact unit condition modulo q, are now bounded independent coefficient sequences in u and v. The remaining prefactor is Nz/(gUV). Restore at most N^.0022 choices of l and N^o divisor choices g|N, then sum d|q using z=q/d and sum_{d|q}1/d<<1. The h=0 contribution is O(Nq N^(-.018+o(1))) per modulus, again negligible at the required relative scale.

Combining the equal slopes, large-divisor unit corrections, all nonzero h and the h=0 reciprocal estimate proves the stated balanced crossing. It only treats the displayed marked-factor rectangle of the true two-prime Type-II scalar; the complement, and a lower bound for its signed sum, are not supplied.
## 6. Full square below the open 17/33 exponent

There is a stronger whole-square conclusion using the full, published trilinear form of the same Bettin–Chandee theorem. Fix 1/2<sigma<17/33 and choose a small constant epsilon_0>0 depending on its distance from 17/33. Then the whole true Type-II square m,m'<=N^sigma contributes o(M_family H). This is a fixed-exponent assertion; an endpoint sigma=17/33, a uniform rate as sigma approaches the endpoint, and the disappearance of all larger marked products are not claimed.

First take both marked exponents between 1-sigma-epsilon_0 and sigma, and smoothly retain |Delta|<=2N^epsilon_0. The rapid tail proof holds with a sufficiently large order fixed after epsilon_0. Necessarily g|l|<=2N^(2sigma-1+epsilon_0) so u,v>=N^(2-3sigma-2epsilon_0); for epsilon_0 chosen very small these exceed N^.453 and g|l|<=N^.032. The coprimality exclusion of zero k,k' in the line formula remains exact. Increase the threshold for d to N^.08. Large d now costs N^(2sigma-.08+o(1))=o(M_family H), since 2sigma<34/33. For small d, Z>=N^.919, |h|<=N^.081, sqrt(gu/Z)<N^(-.20+o(1)) and (u,hl)/u<=N^(-.33) on h!=0. The O(N^(1+epsilon_0)) unsigned cost per marked pair before this saving absorbs the N^(2sigma) possible pairs, still leaving o(NQ/L^C) before width on the modulus average.

At h=0 keep g|N and q,d fixed as before. Let a dyadic marked box have m≈N^alpha, m'≈N^beta, where alpha>=beta, after exchanging the roles of the arm parameters if needed in these SIZE bounds (the theorem is symmetric in U+V; one does not need to invert the phase to use the larger range in the estimate). Put gamma=log g/log N. Then U≈N^(alpha-gamma), V≈N^(beta-gamma). Split positive and negative l, and use a positive dyadic l-range of size A_l. Every nonzero retained dyad has
```
 A_l << N^(alpha+beta-1-gamma+epsilon_0),
 (N/g) A_l/(UV) << N^epsilon_0.
```
The smooth multiplier Ghat_Delta(0) times the Delta cutoff separates by Mellin in (|l|/A_l)/[(u/U)(v/V)], using a fixed bump on the range of this ratio. Its Fourier-in-log L^1 norm costs only a fixed power of log N, uniformly in the central value of Delta, by the compact smooth Fourier integral in Section 3. The l coefficient in each term is consequently a bounded multiplicative phase, independent of u,v; the two signed l-ranges merely change the sign of theta. The true marked coefficients and exact q unit gates remain in the two independent u,v sequences.

With theta=+/−N/g, the published trilinear estimate bounds the relative h=0 expression, after dividing by Nq and restoring z=q/d, by the sum over these dyads of
```
 L^C (A_l U V)^epsilon (1 + |theta| A_l/(UV))^(1/2)/(d g)
 × [A_l^(17/20) (UV)^(-3/20)(U+V)^(1/4)
       + A_l (UV)^(-1/8)(U+V)^(1/8)] .
```
This is the exact positive power of A_l from the l^2 size of the third bounded coefficient sequence; no extra l-count may be added afterwards. After 1/g, the first power exponent is at most
```
 .95 alpha + .70 beta - .85 - 1.80 gamma + O(epsilon_0+epsilon),
```
and the second is at most
```
 1.00 alpha + .875 beta - 1 - 1.875 gamma + O(epsilon_0+epsilon).
```
Indeed their worst possible gamma is zero. Since alpha,beta<=sigma, the first upper bound is 1.65 sigma-.85, strictly negative precisely below 17/33, and the second is 1.875 sigma-1, still negative there. Choose epsilon_0 and the theorem's epsilon sufficiently small in terms of this strict margin. Summing the logarithmically many dyads, the N^o possible g|N, and sum_{d|q}1/d=O(1) preserves a fixed power saving for h=0. This proves the balanced-rectangle claim with exponents from 1-sigma-epsilon_0 to sigma.

Inside the whole square m,m'<=N^sigma, its leftover part is a disjoint union of two rectangles: allow m below N^(1-sigma-epsilon_0), or take m above that cut and m' below it. Each has mm'<=N^(1-epsilon_0), so the earlier virtual-reversal/unmatched-determinant and equal-slope routine applies to each separately (without any Perron loss). Thus the entire square is removed as claimed. A concrete consequence is sigma=.51, a genuine threshold strictly above the square root on BOTH marked coordinates simultaneously.

Lastly one can combine this with the separate N/L^10 hyperbola for an admissible Gevrey smoothing if desired: after removing the square, apply the polylogarithmic-hyperbola proof only with the additional separable rectangle conditions m>N^sigma, or m<=N^sigma and m'>N^sigma, respectively. This avoids double charging an overlapping signed region. On the remaining contribution one must have BOTH mm'>N/L^10 and max(m,m')>N^sigma. At least one marked product is large, not necessarily both. There is no sign bound for the remaining contribution, so this is not a binary Goldbach proof.
