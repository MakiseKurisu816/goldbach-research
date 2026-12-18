# The native proper-divisor mask on the full parabolic union

**GPT and ZL** · 18 December 2026. The claim concerns the same termwise fixed-even rank-two/three phase Z*, not merely the raw unmasked representative. Use the original finite log-power selector Theta, width Delta=L^A/N and ordinary majors M_K, K>=F with all chosen denominators <=L^F. Write D for the GRH parabolic ordinary rational union q<=sqrt(N)/L^C, |s|<=N/(q^2 L^{2C}) with s=N(alpha-a/q), owned by smallest absolute displacement. The root-arm pole/error proof and native raw main are in [the native parabolic-arcs note](../gpt-zl-native-grh-parabolic-arcs/README.md). All exponents C here may be chosen after the fixed mask powers.

Let F be the termwise masked right sum (inside the union of proper-divisor windows), c=Fhat(0), and R=A-F+c. We establish
```
 int_{D minus M_K} P(alpha) R(alpha)e(-N alpha) d alpha
     = xi(M2+M3)(1-S_K(N)) H + o(H).
```
Consequently the old Z* equals the displayed known term plus the integral of P R over the genuine dense exterior T minus D, up to o(H). No sign or upper bound for that exterior is asserted. Neither the scalar c nor the earlier .0001H signed allowance is to be added as a separate saving.

## 1. Noncommon intersections have small nonconstant square norm

Start with the elementary compensation lemma: termwise inclusion–exclusion over s_i=n/p_i yields, for each stratum, a sum of groups F_g of period 1/g, g=gcd s_i. The zero mode across all groups may be large, but |c|<<N^{1-tau}L^B and ||F-c||_2^2<<NL^B. For nonzero r with |r|<=N^2 only O_tau(1) eligible g divide r; the integral squared can be summed over g. For larger r the endpoint bound per group is NL^B/|r|, giving total O(polylog N) in the square tail. See [the compensation proof](../gpt-zl-native-grh-compensated-proper-mask/README.md).

Refine each intersection into tuples of actual centers. At these widths the individual windows within one maximal family, theta+b/s_i, are pairwise disjoint (spacing >=1/(s_i L^{2F}) and s_i<=N^{1-tau}). Thus this dissection does not overcount. A common-center intersection is a complete single family theta+b/g: the log-denominator component of the exact rational is unique since (n, denom theta)=1, so all theta must agree. If g=1, this family lies in ordinary M_K. Otherwise g is a product of one or two distinct genuine primes >=N^tau.

On a noncommon intersection, write v=n/g and use the offset parametrization from the native [all-proper-divisor note, section 2](https://github.com/MakiseKurisu816/goldbach-research/blob/main/notes/fixed-even-all-proper-divisor-continuous-phase.md). For completeness, after fixing all theta_i, let l be their denominator lcm, lift centers to t+h_i mod l n, and fix the relative integer offsets h_i=O(L^B). Group centers with identical offsets, choose one class, and let d be the product of the excluded literal primes p_i in that class, with u=v/d. Both d and u are nonempty, at least N^tau. Write d~D_0, u~U, X=N/g, D_0 U comparable to X. Project to beta=g alpha. The chosen center lies at b/(lu) since its lifted numerator t+h_j is divisible by d. For a prime p of u the lifted numerator of the competing class is zero mod p, so b d is a nonzero fixed offset difference mod p. These are nonzero since their sizes are polylogarithmic and p>=N^tau. Hence (b,u)=1. For fixed u and center b/(lu) the finitely many assignments of its literal prime divisors to classes fix d modulo u by CRT, leaving O(1+D_0/U) possible d, with at most log-power multiplicities from the fixed phase data. Distinct projected centers have spacing >=1/(l^2(2U)^2). Since the projected interval has width O(L^B/X), the number of contributing row intervals at any beta is at most
```
 L^B(1+D_0/U)(1+U^2/X) << L^B(D_0+U)^2/X.
```
The L^1 envelope per such g is O(L^B): there are O(X) possible rows with n divisible by g, and each projected mask has O(L^B) component intervals of measure O(L^B/X). Therefore its square norm is <<L^B(D_0+U)^2/X << X N^{-2tau}L^B. Dyadic bins, offsets, shifts and bounded rank multiplicities cost fixed log powers. Sum its nonzero Fourier modes using g|r as in the preliminary lemma; the result is O(N^{1-2tau}L^B+L^B) for the compensated noncommon squared norm. Thus its pairing with P on ANY measurable subregion is o(H). The same remains true for the left pole on D because its squared norm is O(NL^B). It is not necessary to suppose near intersections have exact-common-center calibrations.

For common groups with g>1 sharing a prime with N, the crude squared norm <=N L^B/g suffices after compensation: sum_{g<=N,(g,N)>1, g rough}1/g<<L^B N^{-tau}. This uses a literal shared prime ell|N >=N^tau and the harmonic sum of its multiples; Fourier support multiplicity at r!=0 and the square-tail bound are unchanged. Such groups also contribute o(H) against the left or its pole.

For g=1 common families, the actual sum is supported on inherited rational windows inside M_K. Its possible added constant can be discarded on the **complete logarithmic core** as in section 2, or by its uniformly polylogarithmic size (only one g). Work henceforth with the common families with g>1 and (g,N)=1.

## 2. Log core, shoulders, and the exceptional Fourier coefficient

Smooth the prime radial cutoff at width N/L^D, choosing D after the native mask norm power B; thereafter choose C in P_* after the smoothing. This changes pairings against R by o(H) by full Parseval. Full primitive Dirichlet GRH and the parabolic mean-square estimate replace the actual left arm by the pole on D minus M_K to o(H). Outside |s|<=L^J, for a suitable fixed J, this pole has squared norm O(N/L^D') with D' freely prescribed; always pair there with the **compensated** mask, not F and c separately.

All |s|<=L^J target cores are complete numerator fibers under ownership for 2C>J+1. Their q cutoff is Y_s=P_*/max(1,sqrt(|s|)). On these complete cores alone the pairing of a scalar c' of size <=N^{1-tau}L^B against the pole is negligible: its completed numerator sum is mu(q)c_q(N)/phi(q), and
```
sum_{q<=Y_s} mu(q)^2 |c_q(N)|/phi(q) << 2^{omega(N)} L^B = N^{o(1)}
```
by the squarefree split into divisors of rad N and coprime factors. The change is O(N^{1-tau+o(1)}) after integration of the log-sized core and the bounded Phi(s)/N. The same bound holds if some low q are omitted or only a subset of the common s range is retained. Thus on complete core calculations we may subtract a DC coefficient and then use the actual raw masked family on low-q shoulders. For q<=L^K outside the original M_K, every point with |s|<=L^J has |s|>L^A. A literal old center either equals a/q (only an inherited theta is possible) or lies at distance >=1/(qg L^F)>>L^J/N; hence no genuine proper-window mask there, for any row. On those shoulders the compensated mask contribution is o(H). For q>L^K, it remains to show the full compensated common-mask pole contribution is o(H).

## 3. Fourier coefficients of a common family are free-cofactor weights

Fix theta=a0/ell in lowest terms; g is coprime to ell. Fourier coefficient at r vanishes unless g|r. For r=g t it is
```
e(-theta r) b_g(r/N),  where
 b_g(x)=g sum_{tagged n:g|n} A_tag(n)e(theta n)
             int_{-Delta}^Delta e((n-Nx)b) db .
```
This follows by translating and summing all g literal centers. The original bounded weights, signs and bounded row multiplicities are all allowed in A_tag. For each nonnegative j the supremum of |b_g^{(j)}| is <=L^{B_j} uniformly for real x: there are O(N/g) rows and N Delta=L^A. At r!=0 there are only O_tau(1) contributing g for |r|<=N^2; each coefficient is polylog-sized. At |r|>2N the sharper bound per g is NL^B/|r|, by interval endpoints, since |r-n| comparable to |r|. Thus the compensated common family may be band-limited to N/L^D<=|r|<=NL^D at negligible squared-norm cost O(N/L^{D-O(1)}) for D as large as needed. Use a smooth partition which is one with slack in these ranges; sum the divisor-square upper in the high tail. Never put r=0 back. These cutoffs apply to positive and negative r separately. Pairing the discarded tails with the pole on the full subunion is o(H).

For fixed core displacement s, it is enough to treat e(s r/N)b_g(r/N) together with this cutoff. Split dyadically g~G, |t|~T, with both G,T>=N^tau/L^D and GT between N/L^{D+O(1)} and NL^{D+O(1)}. In |t|/T the smooth expression has uniform fixed-order derivatives L^{O_j(1)}. A smooth extension and Fourier series separate it into g-dependent coefficients a_g and a smooth t-weight V(t/T) (signed t allowed), with the sum of their absolute norms times any needed finite derivative norms bounded by a fixed log power. The parameters do not depend on h or q of the pole. The exact additive factor e(-a0 gt/ell) is kept, and (g,N ell)=1. In particular nothing assumes that the genuine cofactor was prime after the Fourier transform: the new variable t now runs over **all integers**.

## 4. Distribution estimate preserving the individual g main

For the separated dyad just described, in the summed h|q Ramanujan expansion, replace
```
 sum_{g,t:gt=N mod h} a_g V(t/T)e(-a0 gt/ell)
```
by
```
 sum_g a_g int V(t/T)dt *
   (1/[h,ell]) sum_{j mod [h,ell]} e(-a0 g j/ell)1_{g j=N mod h}.
```
The error summed in absolute value over squarefree h<=Y_s is O_B(N L^{-B}) for arbitrary prescribed B, once the fixed log exponents in P_* are chosen last. Here frozen a_g can be arbitrary bounded log-sized coefficients supported on the actual literal g. This individualized-in-g main is needed for the subsequent exact local cancellation.

Details: write c=(h,N), h=c b h', b=(h/c,rad ell), so (h',N ell)=1, (c,bh')=1. Since (g,N)=1, the original congruence forces (g,h')=1 and c|t. The only other divisor b of h is coprime g since (g,ell)=1. If c>N^{tau/2}, discard both actual and model. In the actual sum a band-limited row r=gt is divisible by c and distinct from N, since (g,N)=1, g>1. The number of h' dividing r-N and the number of decompositions of such nonzero r into literal g are at most N^{o(1)}; the number of rows |r|<=NL^D divisible by one such c|N is O(N^{1-tau/2+o(1)}). For the model, its modulus after normalization is <=1/h when (g,h)=1 and is zero otherwise, so the sum also has this saving by sum_g int|V|<<N L^D and the harmonic sum for h divisible by c. In these power-saving estimates harmless log powers are absorbed.

For c<=N^{tau/2}, write t=cw. Split g mod ell into at most ell classes y. Define the bounded periodic weight on w,
```
 U(w)=e(-a0 y c w/ell)1_{ycw=N mod b}
```
where the congruence is equivalently y w=N/c mod b. Its period divides ell. Now use multiplicative characters for g w=N/c (mod h'), a unit target. For h'=d k retain exact masks (g,k)=(w,k)=1. For nonprincipal primitive conductor d~R, Cauchy and the primitive large sieve at fixed k bound the dyadic absolute sum by
```
 (L^B/phi(k)) * [X_c/R + X_c/sqrt(min(G,T/c)) + R sqrt(X_c)],
       X_c=GT/c.
```
The periodic U causes no change to these two large sieves; the groups are arbitrary bounded weights there. Both group lengths >=N^{tau/2}/L^D. For large R>L^B' sum the first and third terms over c|N with 1/c and 1/c^{3/2} respectively, using R<=Y_s/(c b k); the harmonic sum of 1/c over divisors of N is O(log log(3N)), and the other sum is bounded. The middle term saves a fixed power even after divisor and log losses. For R<=L^B' the free w-slot is decisive: after removing (w,k)=1 by inclusion–exclusion, a nonprincipal primitive character mod d multiplied by a periodic function of modulus ell has zero complete mean since (d,ell)=1 (a noninvertible dilation at d vanishes). Its prefix with V(cw/T) costs O(tau(k)d ell) times fixed smooth norms. Sum g trivially; G<=N^{1-tau}, so all small-R errors summed with 1/phi(k) and the subpower count of c|N are power-small. The principal character contribution uses
```
sum_{(w,h')=1} V(cw/T)U(w)
 = phi(h')/h' * (mean U) * int V(cw/T)dw
     + O(tau(h')ell * fixed smooth norms),
```
by periodic sums and inclusion–exclusion; (h',ell)=1. After division by phi(h') this error is likewise power-small, since sum_{h'<=Y}tau(h')/phi(h') is polylogarithmic and the g count is G. The retained principal term is exactly the stated individual g average: if (g,h')>1 the mean is zero; otherwise one has 1/h' from the progression, mean U from the ell,b components and 1/c from t=cw. All extra dyadic and Fourier weights are within fixed log powers. This proves the distribution assertion. The h expansion after summing q costs only h/phi(h) sum_{k<=Y_s/h}1/phi(k)<<L^{O(1)}, so the integrated core error is o(H) at sufficiently large B.

## 5. Exact surviving local pole labels

At each individual g we may now recombine all Ramanujan divisors h|q. The normalized free-t average of e(-theta gt)c_q(gt-N) is
```
sum_{a mod q}^* e(-aN/q) 1_{g(a/q-theta) is an integer}.
```
By (ell,g)=1 the matched rational a/q must equal theta+b/v with v|g and (b,v)=1; the reduced denominator is exactly q=ell v. If mu(q)!=0, ell and v are squarefree. Its phase sum equals e(-N theta)c_v(N)=e(-N theta)mu(v) since (v,N)=1. Multiplication by the pole weight mu(q)/phi(q) gives e(-N theta)mu(ell)/(phi(ell)phi(v)). Therefore for q>L^K only v>1 occur, and then v>=N^tau. There are at most four choices of v per g. The total model on this full core is O(N^{1-tau}L^B) since sum_g |a_g| int|V(t/T)|dt << N L^B after all dyads; each large v supplies 1/phi(v)<<N^{-tau+o(1)}. Integrating Phi(s)/N over the polylog core preserves o(H). This gives o(H) high-q pole pairing even though distinct old and new centers can be very close. The distinct-center errors were paid by distribution and the noncommon square-norm argument, not discarded by a false separation claim.

Together with the true DC compensation outside M_K, the native GRH pole estimate, the raw parabolic arc evaluation (xi(M2+M3)H), the original raw M_K evaluation (xi(M2+M3)S_K H) and literal vanishing on the low-q shoulders, this proves the asserted signed equality. In particular it does not allow signing the generic exterior, bounding all raw pole-mask terms separately on clipped subregions, or counting a second independent saving from the original small proper-window charge.