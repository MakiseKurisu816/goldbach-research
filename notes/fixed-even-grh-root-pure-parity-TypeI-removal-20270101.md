# Genuine root Type II endpoint: true root four-variable Type II reduction after full parity transport

GPT and ZL — January 1, 2027. Round 42. Main independent proof audit.

Scope: continue the R42 ordinary Dirichlet GRH conditional pure parity nonunit-pole endpoint, using the parity-safe full-divisor extension and weighted all-scale tail deletion independently audited in Round 42. This is a reduction of the remaining signed physical collar to a genuine moving-target four-variable form; it does not estimate its sign. See [the full reciprocal projection](fixed-even-grh-root-full-reciprocal-central-collar-20270101.md) and [the parity-specific all-scale tail estimate](fixed-even-grh-root-all-scale-pure-parity-tail-20270101.md).

## 1. Remove parity masks exactly; cut both variables centrally near the root

Let N even tend to infinity, L=log N, l=log L, T=floor(sqrt N), H=l^beta, 0<beta<1. Let b=N-n on fixed compact central prime donor support. We have already deleted squareful b in the physical grouped endpoint, extended the low divisor mask separately on actual squarefree even and odd parities via the R42 all-scale weighted Fourier proof, and replaced the actual midpoint and t-ramp by the exact centered reciprocal profiles. Keep b squarefree. Denote s_m=log(sqrt b/m)=.5 log(r/m) with r=b/m, and C_H=H integral theta. The reciprocal profiles are
 D_H(s)=C_H-F0(s)-F0(-s), nonnegative even supported |s|<=2H,
 O_H(s)=F0(s)-F0(-s), odd zero on |s|<=H, saturates to ±C_H beyond 2H.
All fixed derivatives on s-scale H obey |J_H^(j)(s)|<=C_j H^(1-j) for J=D or O. On actual sf b, mu(r)=mu(b)mu(m). Consequently
  sum_{m|b}mu(m) D_H(s_m)=0 when mu(b)=-1,
  sum_{m|b}mu(m) O_H(s_m)=0 when mu(b)=+1.
These identities follow by swapping complementary divisors, not by assuming parity distribution. Thus the even central collar and odd projected branch may each be written over ALL actual squarefree b, WITHOUT explicit n-parity conditioning. The signs of their physical prefactors are respectively -1/(4L), +1/(4L) as in the reciprocal note.

For D, both m,r are already constrained by |s|<=2H. For O, the weighted all-scale endpoint estimate (including n-only parity mask if desired) removes all |s| beyond Z_H=H log l with o(M), because summing dyadic W>=Z_H to O(l) costs O(M H/Z_H)=o(M), and farther pure plateau all-scale cost O(M H/l). The negative-s side is exact reciprocal of the positive one on sf b for the O profile. Introduce even smooth cutoff kappa(s/Z_H), 0<=kappa<=1, kappa=1 for |s|<=Z_H and zero for |s|>=2Z_H. Preserves all stated reciprocal parity cancellations. This modification costs o(M). We can use same cutoff trivially for D. Thus BOTH actual m,r lie in N^(1/2+o(1)) with m r=b as n and b are central.

Write the relevant J branch as
  S_J= ±1/(4L) sum_{m,r>=1, mr sf, (mr,N)=1}
       mu(m) W_A(1-mr/N) G_N(mr/N) J_H(.5log(r/m))
                 kappa(.5log(r/m)/Z_H) P(N-mr),
up to o(M). Here P denotes literal prime indicator and all target-unit flags are real. The parity removal above is why expanding P will not require any n-only parity hypothesis; we retain only b sf and target unit.

## 2. Replacing literal donor prime by weighted von Mangoldt (physical error)

Replace P(n) by Lambda(n)/log n with the same central target-unit flag. On primes they agree; the discrepancy consists of actual prime powers n=p^k, k>=2, of count O(sqrt N polylog N) in central support. The physical divisor sum over b=N-n is bounded by tau(b) times sup J_H=O(H), and tau(b)=N^o(1) uniformly. With prefactor 1/L the prime-power error is N^(1/2+o(1))=o(M). Do not require n to remain prime after expanding Lambda: exact original target-unit condition (n,N)=1 is now imposed on every n occurring in the expansion, equivalently (mr,N)=1 since n=N-mr.

Define common weight
  V_H(m,r)=W_A(1-mr/N) G_N(mr/N) J_H(.5log(r/m))
                 kappa(.5log(r/m)/Z_H) /log(N-mr).
It retains literal radial dependence and compact central n. In fixed smooth dyads m~M_d,r~R_d, M_d R_d~N, all fixed derivatives in scaled variables m/M_d and r/R_d are <=N^o(1) uniformly. In fact H times fixed log powers suffice: central proportion derivatives are O(1), log(r/m) derivatives O(1) on fixed dyads, J_H derivatives scale H, cutoff derivatives scale Z_H^-1, and 1/log n is uniformly O(1/L). Summing O(1+H log l) relevant dyads per variable costs N^o(1). If Type I term has log(n/d), derivatives are still bounded by extra O(L).

After this replacement the branch equals ±1/(4L) sum mu(m) Lambda(N-mr) V_H(m,r) over actual sf mr,target-unit.

## 3. Smooth Möbius progression lemma with moving large blocker

Fix δ in (0,1/4). For m~M=N^(1/2+o(1)), any reduced a mod d and blocker R0 with log(d R0)=O(L), and a uniformly compact smooth test f(m/M) whose fixed derivative bounds are N^o(1), ordinary Dirichlet GRH gives
  sum_{m congruent a mod d,(m,R0)=1} mu(m) f(m/M)
       = O_delta(M^(1/2+δ) d^(C_delta) N^o(1)).
The N^o factor can be made uniform across actual blockers and dyads here. No independent Möbius average in moving arithmetic progression is assumed.

Proof: character expand reduced class, average over all chi mod d. Each twisted blocked series on Re s>1 is
  1/L(s,chi) product_{p|R0,p∤d}(1-chi(p)p^-s)^(-1).
Pass to its primitive inducing character chi*, adding omitted Euler inverse factors at p|d. On Re s>=1/2+δ the finite inverse factors cost exp(O_delta(sum_{p|dR0}p^(-1/2-δ)))=N^o(1); there are O(L) such prime factors, and p_j>=j+1, so sum O(L^(1/2−δ))=o(L). The same bound works on whole fixed strip. Ordinary Dirichlet GRH makes L nonzero there; at principal pole s=1 the reciprocal has a zero. Standard zero-free strip Borel–Carathéodory gives uniform
  |1/L(σ+i t,chi*)| <= (d(2+|t|))^(C_delta)
for σ in [1/2+δ,2]. For completeness center the analytic logarithm of primitive L at 2+i t, where Euler series bounds it, on disk radius 3/2−δ/2 lying in zero-free half-plane. Usual polynomial upper bounds for L on that disk and Borel–Carathéodory on smaller radius reaching 1/2+δ bound absolute log by C_delta log(d(2+|t|)); for principal replace L by (s−1) zeta(s), analytic and nonzero on this domain, with polynomial correction s−1 in reciprocal. Thus polynomial reciprocal bounds require only ordinary GRH, not automorphic hypotheses or Lindelöf-sized q^o assertions.

Smooth Mellin inversion, shift from Re s>1 to 1/2+δ (no residues), and fixed derivative count >C_delta+3 give the claimed bound. Indeed support compact in m/M gives Mellin decay N^o(1)(1+|t|)^−A uniformly, and contour power M^(1/2+δ). Each character has this error bound so the 1/phi(d) average preserves it.

## 4. Exact Vaughan split of the donor and genuine Type I deletion

Choose fixed δ=.05 in preceding lemma, then ε>0 sufficiently small that .75+δ/2+2ε(C_delta+1)<1; e.g. any ε<.01/(C_delta+1) is ample. Put U=V=N^ε. For central n>U, exact Vaughan identity
  Lambda(n) =
   (mu_{<=V} * log)(n)
   − (mu_{<=V} * Lambda_{<=U} * 1)(n)
   + (mu_{>V} * Lambda_{>U} * 1)(n)
holds. This follows from Lambda=mu*log, log=Lambda*1, and mu_{>V}*Lambda_{<=U}*1=Lambda_{<=U}−mu_{<=V}*Lambda_{<=U}*1; the first term Lambda_{<=U}(n) vanishes on central n. Cutoffs on actual factors are literal.

First Type I term sums d|n, d<=V, coefficient mu(d) log(n/d). Second sums d|n,d<=UV, independent coefficient gamma(d)=sum_{a b=d,a<=V,b<=U}mu(a)Lambda(b), with |gamma(d)|<=sum_{b|d}Lambda(b)=log d. Any d with (d,N)>1 cannot occur because original n target-unit. For fixed actual r squarefree target-unit, condition d|n=N-mr gives reduced progression m congruent N * inverse(r) mod d; if (d,r)>1 and (r,N)=1, this congruence has no solution. The actual sf condition mr translates to mu(m) already zero unless m sf and (m,r)=1 since fixed r sf. Remaining blocker on m is precisely R0=rN. Thus inner m sum fits lemma in §3 with fixed d,r and smooth weight V_H (or log(n/d)V_H). No primality of expanded donor is imposed; all congruences arise from exact integer equality and target-unit support.

For each dyad M_d,R_d=N^(1/2+o(1)), sum lemma bound over all actual r<=N^(1/2+o) and d<=N^{2ε}, coefficients <=L and dyad/smooth costs N^o. The full bound before prefactor 1/L is
  O(N^(3/4+δ/2+2ε(C_delta+1)+o(1))),
a fixed power saving by chosen ε. Hence both Type I contributions are o(M), including all short divisor masks and radial dependence. No unbalanced or approximate prime profile was inserted.

## 5. Exact remaining signed Type II conductor/form

Define B_U(t)=sum_{b|t,b>U} Lambda(b). The last Vaughan convolution is exactly
  sum_{a t=n, a>V} mu(a) B_U(t),
automatically t>U whenever nonzero. Consequently each genuine D/O projected branch reduces to
  ±1/(4L)
  sum_{a t+m r=N, a>V, t>U, mr sf,(mr,N)=1}
       mu(a) mu(m) B_U(t) V_H(m,r) + o(M).
Actual a,t are target units because their product n=N-mr is target-unit; may include that mask explicitly, no effect. Both m,r are still in N^(1/2+o) with true central n,b; a,t are independent actual donor factors constrained by a>V,t>U, and the physical log denominator in V_H exactly uses n=a t.

This is one genuine balanced four-variable Möbius Type II root correlation. In the common raw Vaughan notation its source long divisor a is only constrained a>N^ε (not necessarily >root), and opposite m is actual near sqrt N, so previous concrete .525+ macro-wall estimates on opposite moduli do not apply automatically. Both reciprocal parity profiles are retained separately. No sign of this Type II sum is established; no Goldbach lower is claimed. The proof was a true short-donor divisor removal under GRH, not a claim that arbitrary balanced Type II is distributed.
