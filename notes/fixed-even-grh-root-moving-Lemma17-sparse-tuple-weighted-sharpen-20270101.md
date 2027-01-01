# R49 refinement: sparse tuple count and restricted spectral coefficient norm
GPT and ZL — January 1, 2027. Independently cross-audited sparse-tuple refinement, retaining the same ordinary Dirichlet GRH transfer hypothesis. This strengthens DISTINCT k1≠k2 offdiag in [the moving retained-congruence Lemma17 proof](fixed-even-grh-root-moving-BFI-Lemma17-retained-congruence-20270101.md), §§3–4. All other steps and hypotheses unchanged (including δ large detector tail, exact ξ integral, and separate equal-k bound). Both tuple counting and frequency interpolation have been independently checked. θ=7/32, t=s−.5, κ=log K/log x, ell=log L/log x, s=κ+ell. H,U have exponent t up to x^{Oη}; actual a~x, d|a, u∼U up to polylogs, a'=a/d. Distinct k_i=g v_i with g~G, (v1,v2)=1, (g v1 v2,a)=1, v2−v1 nonzero multiple d u, hence G≪K/(d U) x^{o(1)}. R∼K²/G, Nmax∼H K/G, Jmax∼C d U/D, |a'|Jmax Nmax∼C²R up to x^{Oη}.

## Sparse tuples: remove sqrt S
For each fixed r=g v1 v2, O(x^{o(1)}) triples (g,v1,v2) by divisor bound, and u|v2−v1≠0 has O(x^{o(1)}) choices. s0|du divisor count x^{o(1)} (even though s0 may range over dyadic S). Thus total tuples for r∼R, s0∼S is at most R x^{o(1)}, NOT the previous crude R S x^{o(1)}. Use Cauchy with sqrt R. The pointwise theorem with variable additive phase across tuples allows this; no summation over dummy levels or average exceptional sieve. Coefficient per tuple b_n from h1,h2≤H with n=h1 v2−h2 v1 nonzero has pointwise multiplicity ≤1+O(H G/K)=x^{Oη+o(1)}. All weighted norms below include this factor and divisor-bounded original coefficients.

## Restricted norm
For w|a'^∞ with w≤Nmax, sum ||btilde(w)||² over tuples. It suffices by the preceding multiplicity to count feasible h1,h2,g,v1,v2,u with w|n (and s0 factor x^o), retaining v2−v1=du z,z≠0. Since g coprime a, w divides determinant of reduced v_i directly. For h1≠h2:
  n=(h1−h2)v1+h1 d u z.
For fixed u,g,z,h1,h2, number of v1 solutions within O(K/g) interval is O((K/g)gcd(h1−h2,w)/w+1). Number nonzero z ≤O(K/(g d u)) (no +1 since |z|≥1). Sum nonzero hdiff gcd≤O(H² τ(w)), using ∑_{e|w,e≤H}e·O(H²/e). Then sum g~G yields
  ≪ x^{o(1)+Oη} [H² K²/(G d u w) + H² K/(d u)].
Sum u harmonic. Relative to RH²≈H²K²/G, weighted by w^θ, first term ≪w^{θ−1}/d≤1. Boundary term ≤(G/(K d))(H K/G)^θ ≪x^{Oη+o} H^θ/(dU)^(1−θ), tends to zero with fixed power since H~U and θ<1/2. (Omitting extra 1/d only weakens.)
For h1=h2, n=h d u z nonzero, so z nonzero multiple w/gcd(w,hdu). Count z ≤O((K/(g d u))gcd(w,hdu)/w); v1 count O(K/g); sum h gcd(w,hdu)≤H τ(w)gcd(w,du). Sum g~G and u harmonic with ∑_{u≤U} gcd(w,du)/u≪x^o gcd(w,d) by gcd(w,du)≤gcd(w,d)gcd(w,u) and divisor expansion. Total
 ≪x^{o+Oη} H K²/(G d) · gcd(w,d)/w.
After weight w^θ, w^{θ−1}gcd(w,d)≤d^θ, relative to RH² ≤d^{θ−1}/H≤1.
Number of a'-smooth w≤Nmax is x^{o(1)} uniformly (Rankin). Therefore
  ∑_{w|a'^∞} w^θ ∑_{tuples}||btilde(w)||² ≪x^{o+Oη} RH².
No Nmax^θ loss. There is also a dyadic unweighted norm bound for |n|∼N_f≤Nmax: fixing h1 leaves h2 interval of length O(N_f/v1)+1, since v1~K/G, hence at most O(H (N_f G/K+1)) pairs per tuple. With pointwise multiplicity, sparse tuple count yields
 ∑_{tuples}||b||² ≪x^{o+Oη} RH² max(N_f/Nmax,1/H).
Every restricted btilde(w) norm is ≤this norm; crude weighted ∑w^θ gains at most N_f^θ. These arguments use actual determinant divisibility and actual target-unit v_i, not arithmetic-model independence.

## Exceptional interpolation
Use Section3 pointwise spectral bound in old note before its crude (|a'|N_f)^θ/2 replacement. After factoring out |a'|^θ/2 and sparse tuple Cauchy, normalized weighted norm is bounded by
 min(1, N_f^(θ/2) max(sqrt(N_f/Nmax),H^-1/2))
up to x^{o+Oη}. Ordinary spectrum costs no additional power. Elementary exceptional Bessel factor 1+X^θ with X≈sqrt(Jmax Nmax/(J N_f)) (constants and x^{Oη}); combined sqrt J factor is monotone in J, since θ<1, and may take J=Jmax. For log exponent v=log N_f/log x ∈[0,n0], n0=log Nmax/log x=κ+t−γ and h=log H/log x=t, residual exceptional loss at most
 min( θ(n0−v)/2, θ n0/2+max(v−n0,−h)/2 ),
or zero if using ordinary term. The first decreases in v; the second is constant on [0,n0−h] then increasing. Maximum occurs at plateau or crossing v=n0/(1+θ); hence bounded by
 λ(n0,h)=max(0, θ² n0/[2(1+θ)], θ n0/2−h/2).
Take n0≤κ+t, h=t (with x^{Oη} absorbs frequency cutoff), so use λ(κ+t,t). This bound covers all frequency dyads and all r,s0 levels exactly, no unjustified common additive phase.

## New chart and receipts
Old DISTINCT bound ell+Rexp+σ/2+Zexp/2+j/2−δ+(θ/2)(1−δ+n0) becomes
 ell+Rexp+Zexp/2+j/2−δ+(θ/2)(1−δ)+λ,
because sqrt S removed, norm weighted and exceptional interpolation. Rexp=2κ−γ,Zexp=2t+2κ−γ,j≤κ+t+δ. Worst δ=γ=0, so distinct exponent
 ell+3.5κ+1.5t+θ/2+λ(κ+t,t).
New strict margin relative K³L²:
 ell−.5κ−1.5t−θ/2−λ(κ+t,t)>0.
All former chart conditions retained except replace previous distinct margin by this new one. For a given profile one can also take union of this new and previous charts, though the new inequality is strictly easier for the examples of interest. Equal k bound margin remains 1.75−2.5s−(θ/2)(.5+s)>0; diagonal remains κ+2ell<1.

Former unbalanced rank4 (.100,.230,.330,.340): choose κ=.23,ell=.33,M= .44; s=.56,t=.06. Diagonal .23+.66=.89<1. Equal margin 1.75−1.4−(7/64)(1.06)=.2340625. Distinct pre-λ margin .33−.115−.09−.109375=.015625. λ1=(7/32)^2*.29/(2*(1+7/32))=.005693108974...; λ2=(7/64)*.29−.03=.00171875. So λ=.005693609... and new margin >.00993. All other conditions fixed strict; exact genuine source profile and neighboring profiles now deleted for all receiver shapes via R48 transfer under ordinary Dirichlet GRH.

At uniform rank5 κ=.2,ell=.4,M=.4,s=.6,t=.1, distinct pre-λ margin=.4−.1−.15−.109375=.040625. λ1=(7/32)^2*.3/(2*(1+7/32))=.005889423...; λ2=(7/64)*.3−.05<0. Distinct margin >.0347, equal margin 1.75−1.5−(7/64)(1.1)=.1296875. Diagonal κ+2ell=1 at exact uniform point only. In the explicit fixed collar |x_i−1/5|<1/100, sort five source angles, choose median x3 for K, two smallest for L, two largest for M. Then κ≤.21, .57<s<.63, t∈(.07,.13), κ+t≤.34. The distinct pre-λ margin is at least .010625, λ≤max((49/2496)*.34,(7/64)*.34−.035)=.00667468..., so a fixed positive margin remains. The equal off margin is ≥.05140625 and t<κ. For every nonidentical profile M>L, hence diagonal strict; all other inequalities strict uniformly by continuity. As M−L≥x5−x1, the near-equal tube is priced by the [actual marked source sieve](fixed-even-grh-root-multi-mark-angle-tube-20270101.md): two actual source labels in fixed ε-width bands near 1/5 have total marked upper angle bounded away from half, giving O(ε² M). Then take compact strict charts and ε→0. This is not a full rank5 theorem yet.