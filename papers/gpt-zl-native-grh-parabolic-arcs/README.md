# Complete noncoprime parabolic arcs for the physical rank-two/three pairing

**GPT and ZL.** This note evaluates integrated arcs of the original prime times genuine weighted-composite convolution. It neither upper-bounds the complementary integral nor proves Goldbach. The raw ordinary-arcs representative and the older rowwise proper-divisor representative are not interchangeable without their intersection term.

## Input, masks and conclusion

Let N be fixed, even and tending to infinity, L=log N, H=S(N)N/L^2, xi=.998 and tau=.1355. Use the central prime indicator P and A=A_2+A_3 of the signed-marked ledger, where the right squarefree integer is a product of j=2 or 3 primes each >=N^tau, with its original bounded nonnegative angular weight. These weights are bounded Lipschitz functions of the distinct factor angles once the literal floor and rank are fixed. They are not coefficients of the local five-prime packet. Write A(alpha)=sum_n A(n)e(alpha n) and similarly for P. The archived arcs in the global shared-conductor note were deliberately complete reduced numerator fibers. We treat **all** denominators, including those with nontrivial gcd against N.

Use full primitive Dirichlet GRH: [OpenAI formal scope for result 384](https://github.com/openai/math/blob/main/lean/docs/384.md), [independent formalization](https://github.com/lsernau/grh-lean). This is stronger than the 7/8 zero-free half-plane. The prime-pole mean-square argument is the one in the repository [PROGRESS, checkpoint 93, “On full primitive Dirichlet GRH: parabolic arcs and localization of the complement”](https://github.com/MakiseKurisu816/goldbach-research/blob/main/PROGRESS.md). The work needed here is the **unequal, actual native** right coefficient and its principal projection, including noncoprime denominators and imprimitive masks.

Take P_*=sqrt(N)/L^C with C a sufficiently large fixed constant chosen last. Form the union D of all reduced a/q, q<=P_*, with |s|=|N(alpha-a/q)|<=(P_*/q)^2 on the circle. Assign each covered point to the center with smallest |s|, with arbitrary ties. Then the integrated true convolution on this union satisfies
```
int_D P(alpha) A(alpha) e(-N alpha) d alpha
      = xi(M_2+M_3) H + o(H)
```
uniformly through fixed even targets. The same conclusion holds on the simpler disjoint **rectangle** q<=N^.4998, |s|<=N^.0001. This includes the entire high shelf, including q sharing factors with N; it does not sign the dense exterior.

First replace both radial cutoffs by smooth approximations which coincide outside O(N/L^12) near their endpoints, have fixed-order derivatives in the normalized variable bounded by L^{O(j)}, and remain bounded. The unweighted count of integer endpoints in those collars is O(N/L^12+1). The original physical sequences have uniformly bounded coefficients (at most j! orderings); by ordinary full-circle Parseval the change of their integral on any single common measurable union is O(N/L^6)=o(H). This assertion concerns ordinary arcs, not arbitrary row-dependent projectors. Diagonal prime collisions may be restored in the separated products and then dropped at squared-norm cost O(N^{1-tau+o(1)}), since a repeated polynomial-size prime square divides the row. On the true A coefficients the literal floor is not softened.

## The individual twists and the mean-square pole

For a denominator q<=sqrt N the central prime has no nonunit contact. Original expansion on reduced numerator a has principal coefficient mu(q)/phi(q), and for each imprimitive character modulo q coming from chi* of primitive conductor d|q the Gauss coefficient has modulus <=sqrt(d)/phi(q) (it vanishes unless q/d is squarefree and (q/d,d)=1). Its prime twist is **exactly** the chi* prime twist without a q-dependent mask, since all central primes exceed q. Summing the squared discrepancy over all reduced a by orthogonality multiplies its primitive coefficient squared by phi(q). Thus the weight is at most d/phi(q), not d/phi(q)^2. Summing over the multiples q of each d costs L^{O(1)}, by phi(dk)>=phi(d)phi(k). The principal discrepancy P_0−Phi is included with d=1 and the same bound; Phi(s)=N int w_P(x)e(sx)/log(Nx) dx. Write the pole as mu(q)Phi(s)/phi(q).

Here are two forms of the needed bound. For individual nonprincipal twists, or the prime principal twist after pole subtraction,
```
|P_chi(s/N)-1_{d=1}Phi(s)| << sqrt(N)(1+|s|)^{1/2} L^B .
```
The central prime indicator may be obtained from -L'/L with smooth weight w_P(x)/log(Nx); prime powers cost O(sqrt(N)L^B). Shift to 1/2+1/L, taking the pole at 1 for the principal term. The local partial-fraction estimate and GRH bound the logarithmic derivative there by L^B at the polynomial heights in use; Mellin tails are negligible. For the Mellin transform of w_P(x)e(sx), Plancherel in log x bounds the L^2 norm by L^B on this line. Cauchy on frequencies |t|<=C_0(1+|s|) gives L^1 norm O((1+|s|)^{1/2}L^B), whereas outside this range repeated nonstationary integration against the full phase in log x gives O_j(L^{B_j}(1+|t|)^{-j}), with no factor |s|^j since the logarithmic phase derivative is bounded below by c|t| there. Choose a fixed sufficiently large j. This explains the square root; plain summation by parts would give the wrong full |s| loss.

For the rectangle Q=N^.4998, S=N^.0001, numerator orthogonality, the preceding bound and the ordinary additive large sieve on the entire unsplit A(a/q+s/N), including every contact, cost
```
O(sqrt(N) Q S^{3/2} L^B) = O(N^.99995 L^B)
```
after integrating ds/N; sum_{q<=Q,a} |A|^2 << (N+Q^2)sum_n|A(n)|^2 << N^2. Distinct arcs are disjoint since Q^2 S/N=N^(-.0003).

For the bigger parabolic union use the integrated form
```
int_{-J}^J |P_chi(s/N)-1_{d=1}Phi(s)|^2 ds << N J L^B
```
for each primitive character d<=sqrt N and any 1<=J<=N. One proof: shift the smooth explicit formula past the critical line. Retain the GRH zeros |gamma|<=T=C_0 J L^{B_1} in the sum of N^{1/2+i gamma} W_s(1/2+i gamma). For larger gamma the same nonstationary estimate gives L^{O(j)}(1+|gamma|)^{-j}, and local zero count is O(log(d(2+|gamma|))); choose B_1 and then j to bound the tail in the desired squared norm. The trivial-zero/left-line term is harmless by the functional equation and smooth decay; alternatively use the standard smoothed explicit formula on the full real line of zeros. Prime powers have the stated integrated bound as well. Extending the retained squared integral to the full s line, physical Plancherel gives its Gram entries before the N^{1/2} factors: int |w_P(x)/log(Nx)|^2 x^{-1+i(gamma-gamma')} dx, of magnitude <<L^B(1+|gamma-gamma'|)^{-2}. Local zero counts bound every row sum by L^B and the number of retained zeros by TL^B. This proves the displayed estimate, absorbing the fixed log power in T. Bounds B here depend only on the fixed original radial smoothing, not on C in P_*.

Counting arcs with multiplicity only for this positive error estimate, enlarge the shift on each inducing d to J_d=(P_*/d)^2, and sum d/phi(q) over multiples as above. After ds/N the integrated pole-error squared is O(P_*^2 L^B), because sum_{d<=P_*}d J_d<<P_*^2 L and there are at most d primitive characters at d. Passing to the owned union cannot increase the integral of the squared discrepancy measured against its own pole. Pair with the unrestricted A by Cauchy and full Parseval: error O(P_* sqrt(N) L^B)=o(H) once C is large. This step uses no disjunction or checking of individual conductors on the right.

## Principal projection with the actual reflected residue

Fix logarithmic core |s|<=L^J with J chosen large after radial smoothing. Outside it the assigned pole pairs negligibly by its full squared bound: summing all arcs gives N^{-1}sum_{q<=P_*}phi(q)^{-1} int_{|s|>L^J}|Phi(s)|^2 ds=o(N/L^{10}) by smooth additive decay. The same argument works on the rectangle. All core points belong to their designated center: two core centers cannot tie or collide since their separation is >=1/P_*^2=L^{2C}/N with 2C>J+1, and ownership chooses smallest displacement. At fixed s the denominator cutoff is Y_s=P_*/max(1,sqrt(|s|)) in the parabolic case and Q on the rectangle. Both are at least sqrt(N)/L^{C+J/2} or N^.4998 on the whole logarithmic core, respectively. Complete all their numerators before any row reduction.

The right expression multiplying Phi(s)e(-s) is
```
sum_{q<=Y_s} mu(q)/phi(q) sum_{h|q} h mu(q/h)
       sum_{n=N (h)} A(n)e(sn/N).
```
For an error E_h at fixed h, its absolute coefficient after summing q is <=(h/phi(h)) sum_{k<=Y_s/h}1/phi(k) << L^B for an absolute B. This is why progression errors may be summed over h without an extra h or Q.

If (h,N)>1, an actual n=N mod h has a prime ell|(h,N) dividing n. Thus ell>=N^tau. The restricted contribution before the harmless log weights is
```
  <= C sum_{ell|N, ell>=N^tau} sum_{k<=Y_s/ell} (N/(k ell)+1)
  << N^{1-tau+o(1)} .
```
If (h,N)=1, replace the true inner sum by the sum over n coprime to h divided by phi(h), using product Bombieri–Vinogradov as explained below. Removing this last unit mask costs
```
sum_{h<=Y_s} (1/phi(h)) sum_{ell|h,ell>=N^tau} (N/ell+1)
 << L^B sum_{N^tau<=ell<=Y_s} (N/ell+1)/(ell-1)
 << N^{1-tau+o(1)} .
```
These nonunit estimates are for A(n) on the right, after the prime left pole expansion; they are not bounds on pointwise primitive-character products.

For clarity, at |s|<=L^J the needed BV statement is the max-unit-residue error, summed through Y_s<=sqrt(N)/L^C, with arbitrary prescribed log saving once C is chosen. Write each rank as unordered distinct prime tuples (or all orderings divided by j!) and keep the literal floor in each individual prime interval. Smooth A's radial cutoff as above. On boxes in physical slot lengths with ratio 1+L^-D, all actual bounded Lipschitz angular factors, the smooth radial weight and e(sn/N) may be frozen with total pointwise error O(L^{-E}) for any desired E by choosing D after E,J and the cutoff derivatives. There are only L^{O(D)} boxes. Summing a uniform error O(L^{-E}) over true n=N mod h and over the normalized principal sequence costs O(N L^{O(1)-E}) by trivial integer progression counting. The repeated-prime tuples that may arise on bringing the remaining boxes into separable form are also harmless in this **summed progression** operation: for a repeated ell>=N^tau, if ell not dividing N, h coprime N and ell|n, then (ell,h)=1; count n=ell^2 v with n=N mod h. For the aggregate bound without a loss +Y_s per prime, sum first over exceptional rows n: for n!=N, number of divisors h of |N-n| is N^{o(1)}, hence total O(N^{1-tau+o(1)}); the unit-model sum costs at most L^B times the same row count. Here n is central and strictly <N. More generally the same divisor argument handles all repeated rows including ell|N.

For one remaining box, group one or more actual slots into U,V of lengths with UV comparable to N and both at least N^{tau-o(1)}. Rank 2 and 3 always allow this; coefficients are bounded by fixed divisor powers. For h=dk and an inducing primitive nonprincipal chi of conductor d, keep the exact masks (u,k)=(v,k)=1 on the two groups. On a dyadic conductor R, Cauchy and the primitive large sieve on each masked group give an upper for the sum over d~R with weights 1/phi(dk) of
```
 (L^B/phi(k)) (N/R + N/sqrt(min(U,V)) + R sqrt(N)).
```
For example, this follows by expanding R^{-1}sqrt(NU+NR^2)sqrt(V+R^2) in the equivalent factored expression R^{-1}sqrt(N) sqrt((U+R^2)(V+R^2)). Both large sieves are at fixed k, before summation of 1/phi(k). For R above a large log power and R<=sqrt(N)/L^C this saves any prescribed logarithm after all boxes if C is large. For d below that log power apply ordinary Siegel–Walfisz to a largest polynomial-length prime slot, with its other multiplicative factors fixed. The small mask removes only O(log N) possible prime values dividing k in that slot; summing the frozen factors, k with harmonic weight, and polylog d costs a power-small amount on the N scale. The principal character is excluded here. This proves the stated cumulative BV estimate for the actual unequal arms and all s in the logarithmic core.

On squarefree q the remaining coefficient after replacing each progression is the Euler identity
```
 (mu(q)/phi(q)) sum_{h|q,(h,N)=1} h mu(q/h)/phi(h)
          = mu(q)^2 c_q(N)/phi(q)^2 .
```
The tail beyond Y_s, in absolute value, is O(Y_s^{-1/2}N^{o(1)}): tilt by sqrt(q), using at ell|N the factor 1+O(1/sqrt(ell)) and elsewhere factors 1+O(ell^{-3/2}). Thus the complete S(N) appears, not only the coprime part. The log core integral may then be extended in s with negligible error by the smooth pole. In fact its archimedean evaluation requires no independence of two primes: Fourier inversion gives sum_n A(n)w_P(1-n/N)/log(N-n) directly. Ordinary PNT in the bounded number of genuine right factors, or their previously normalized unary angular masses, evaluates this as xi(M2+M3) N/L^2+o(N/L^2); the fixed negligible radial collars have already been paid. Choose L^{-E} errors above to absorb the log length of the entire core. This proves the raw assertion.

## The precise boundary for the older Z*

The independently defined raw representative Z_new has no proper-factor angular windows, so the preceding calculation is directly applicable to its underlying physical pairing. On replacing the ordinary polylog core by the evaluated raw parabolic union, the charge relative to the original ordinary major term is xi(M2+M3)(1-S_K(N))H+o(H). This term is not a negative saving; it may be positive. The centered raw exterior now has a generic fixed-target integral with no signed bound supplied.

For the old rowwise Z*, consider **only** Q_x=N^{tau-delta}, fixed delta>0, and add all reduced q<=Q_x with |s|<=Q_x/q. Their widths fit inside the parabolic union. The same left-pole argument (or the rectangle supremum with dyadic R J^{3/2} maximizing safely below N^{1/2}) evaluates the complete new union, and the core cutoff Y_s=Q_x/max(1,|s|) grows polynomially. Except at the old inherited ordinary centers, it is literally disjoint from the old rowwise masks for every admissible rank-two/three integer. Indeed any proper denominator s0|n is <=N^{1-tau}; each old center is theta+b/s0 with denom(theta)<=L^F. A distinct a/q is separated by >=1/(q s0 L^F), whereas the old half-width is L^A/N and a new half-width is <=N^{tau-delta}/(qN); their sum is smaller by a positive power. Equality of centers requires the reduced denominator to contain a literal prime >=N^tau or to divide denom(theta), hence for these q only inherited theta can occur. At inherited theta the proper window has ordinary width L^A/N, already out of Z*. At q<=L^K the old ordinary windows are contained in the new union for all large N. It follows that the literal-disjoint added integral ON THE ORIGINAL Z* is exactly xi(M2+M3)(1-S_K(N))H+o(H). No old calibrated window charge has been spent twice. For larger q the literal-row intersections need their own analysis; calibrating all proper windows as a group is not an estimate for an arbitrary clipped intersection. Neither this shrinking of frequency support nor the raw parabolic evaluation is an actual upper on the unresolved signed phase.