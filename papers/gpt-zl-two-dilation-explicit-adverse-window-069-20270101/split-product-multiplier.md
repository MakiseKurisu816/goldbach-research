# Relative asymmetric two-proxy calibration with an actual small split product multiplier

GPT and ZL. January 1, 2027. Supplies the actual marked arithmetic input for a sharpening of the aligned odd exceptional-window conditional bound. It applies to the entire numerical split product t on one arm, not just one prime mark. No true prime indicator is assigned a level beyond half. The theorem is a proxy comparison and does not assert the existence of an exceptional zero or settle unrestricted Goldbach.

Let N even, L=log N, D=-r a negative fundamental discriminant with r|N, r≤exp(L^.2), and χ its primitive real odd quadratic character. Suppose β is a real zero, Δ=1−β=b/L, with 0<b≤B fixed bounded (arbitrarily small b allowed). Put z=exp(L^.6), V=∏_{p≤z}(1−1/p), F(s)=L(s,χ)∏_{p≤z}(1−χ(p)p^{-s}). Use the exact nonnegative sign proxies on rough units j>1
$$
A_+(j)=Z(j)=1_{P^-(j)>z,\,\chi(j)=+1}\frac{(\chi*\log)(j)}{\log j},
\qquad A_-(j)=Y(j)=1_{P^-(j)>z,\,\chi(j)=-1}\frac{(\chi*\log)(j)}{\log j}.
$$
These raw proxies are defined on all rough integers, not just squarefree. They are nonnegative because χ*log=(1*χ)*Λ. On actual primes they equal the corresponding sign flags. On actual allowed squarefree rows Z=2^(k−1) if all k factors are split and zero otherwise; Y=2^j log ℓ/log n if exactly one inert prime ℓ and j split factors, zero otherwise.

Fix δ∈(0,.05). Let \mathcal T be any set of actual positive integers t≤N^(1/3−δ), all prime factors >z, χ(t)=+1, (t,N)=1. They may be restricted to squarefree all-split products, or to literal split primes. Let c(t) be any nonnegative weight bounded by a fixed power of τ(t). For each t let W_t(u) be supported in a fixed central compact subinterval of (0,1), with all fixed-order seminorms bounded uniformly in N,t. The needed choices are W(u), W(1−u), or these multiplied by the literal logarithmic weight log((N−Nu)/t)/log(N−Nu). Set
$$
\mathcal C_{i,j}=\sum_{t\in\mathcal T}c(t)\sum_{\substack{n+t s=N\\(n,N)=1}}
 W_t(n/N)A_i(n)A_j(s),\quad i\in\{+,-\},\ j=-i .
$$
Then, with H_+(x)=F(1) and H_-(x)=F(1)+2F'(1)/\log x,
$$
\boxed{
\mathcal C_{i,j}
=\frac{N V_z(N)}2\sum_{t\in\mathcal T}\frac{c(t)}t
 \int W_t(u)H_i(Nu)H_j(N(1-u)/t)\,du
 +o(b^2 N/L^2) ,}\tag{1}
$$
where V_z(N)=∏_{p≤z}(1−ν_N(p)/p), ν_N(p)=1 on p|N and 2 otherwise. The error in (1), with these exact harmonic constants, can be made smaller than b^A N L^-C for every fixed A,C. The coefficients H may alternatively be evaluated below; their replacement by leading b-dependent values creates the corresponding relative error, not a separately arbitrary-power error.

In particular V_z(N)∼𝔖(N)V², V F(1)∼b/L, V F'(1)∼1 uniformly for 0<b≤B. All limits may take N along a sequence with b varying in the window. The elementary exceptional PNT and the already proved relative Euler ratio justify these returns also when b has a positive fixed limit; Δ log z=o(1) remains true.

## 1. Exact short profiles and the relative precision

Choose a fixed smooth complementary profile h with h(x)+h(1−x)=1, h=1 for x≤.5−κ, h=0 for x≥.5+κ, where 0<κ<δ/10. Put g=(1−2x)h. On a true rough unit of sign + or − respectively, exact complementation gives A_i(n)=∑_{d|n}χ(d) f_i(log d/log n), f_+=h,f_-=g, with the sign and rough flags. This identity includes square-root contacts in the raw proxies. Shrinking κ depending on δ is essential in the asymmetric calculation; a fixed .501 cap cannot be used unchanged for arbitrarily small δ.

The bound on b from below needed for relative error comes from the imaginary-quadratic class-number formula and the elementary periodic-series derivative bound: L(1,χ)≫r^-1/2, |L'(s,χ)|≪log²(3r) near 1, hence log(1/b)=O(L^.2). The earlier relative harmonic calculations give, for s in any fixed positive-power range and the indicated h,g,
$$
\sum_{P^-(d)>z}\frac{\chi(d)}d f_i(\log d/\log s)
= H_i(s)+O(e^{-c L^{.3}}L^C).
$$
One direct derivation is the factorial-Bonferroni periodic harmonic proof from the all-rank aligned proof: choose K0≈c0 L^.4/log L even. Selected products and first omitted products are N^{o(1)}; the first omitted reciprocal harmonic is at most e^{-c L^.4}. After opening, periodic χ cancellation restores F(1),−F'(1) in any short power-range cutoff, with a fixed-power tail. Partial summation on h or g gives the displayed returns. The relative tail Euler identity (and its once-differentiated partial summation, not differentiation of an unspecified error) gives V F(1)∼b/L and V F'(1)∼1. It uses the classical χ prime main −x^β/β with O(x exp(−c√log x)) error for x≥z; here log r≤L^.2 whereas sqrt(log z)=L^.3. Thus all estimates are valid when b is bounded as well as when b→0. In particular H_− uses the **sum** F(1)+2F'(1)/log s, not merely its second term.

## 2. Preserve the actual multiplier while completing inverse fractions

In the actual sum n+t s=N with t rough and coprime to N, the condition (n,N)=1 can temporarily be omitted at a relative-negligible error: a target prime divisor p≤z is already prohibited by the rough flags, while the actual n divisible by any p|N, p>z number O(NL/z), and every t is a divisor of N−n. All score and multiplier multiplicities on an actual row are bounded by fixed powers of τ(n)τ(N−n); Cauchy and the standard fixed divisor moments give O(N e^{-cL^.6} L^C). On the retained rough input we may similarly require the outer large stride m2=t d2 to be prime to N (where d2 is the numerical short divisor of s), at the same actual contact cost. We keep m2 exactly rough, with all its large factors and the literal t.

As prescribed by the original n-sign i, fix a genuine unit class a0 mod r with χ(a0)=i. Since χ(t)=+1, r|N and χ(-1)=-1, on the equation s≡(N−a0)/t mod r has the required opposite sign j. Thus only this one sign selector is needed, with precisely φ(r)/2 choices of a0. The short divisor weights are χ(d1)χ(d2), not absolute values.

Open roughness of the long factor e2=s/d2 first, while n remains exactly rough. Use even Bonferroni through K0 as above, writing e2=c z'. Every selected small product c may be restricted to (c,N)=1: if a small p|N divides e2 then p|n, incompatible with the retained true rough n. This is a numerical restriction of the first opening; it stays after the subsequent opening. Now open roughness of d1 and e1=n/d1, writing d1=α x, e1=ν y, with the similarly selected small products α,ν. Conductors may be omitted from every opening, as true n,s are unit in the fixed class. We do not need to require (α ν,N)=1 in this second opening, except for conductor primes. The resulting raw equation is
$$
 ανxy+B_2 z'=N,\qquad B_2=c m2,\quad m2=t d2 .
$$
The modulus B2 is prime to N by construction. Thus nonunit choices of αν or x modulo B2 cannot contribute, and can be discarded. Since m2 is rough and α,ν,c have only small factors, the restriction on αν modulo B2 is just (αν,c)=1. All selected numerical products are at most z^(K0+1)=N^{o(1)}.

The opening/replacement errors above are estimated on the actual row, not multiplied by the number of t's after bounding a single row. Failure of one of the roughness truncations implies one of n,N−n has at least K0+1 small prime factors (because d1,e1 divide n and e2 divides s|N−n). The first omitted-product count is O(N e^{-c L^.4}) from its factorial reciprocal harmonic and N^{o(1)} products. Each t|N−n, every divisor score, every opened incidence coefficient on a row and |c(t)| are bounded altogether by fixed powers of τ(n)τ(N−n). Bounded-overlap dyadic decompositions impose no extra physical cost. Hölder with fixed divisor moments thus pays O(N e^{-c' L^.4}L^C) for all actual replacement errors. When opening e2 first we used exact n roughness, so the omission of small p|N from c's sieve causes no additional error; n rough automatically excludes any possible e2 divisibility by such a p. These observations also justify dropping any original small target-prime contact from the unit flag only after keeping the appropriate real roughness incidence.

For the arithmetic comparison, hold a numerical m2, an actual t|m2 (d2=m2/t), and selected α,ν,c fixed. There are at most τ(m2) choices of actual t; all c(t) are divisor-bounded. Split x,y into smooth dyadic boxes of scales X',Y' with ανX'Y'≈N. The weight is the **actual** smooth function of n=ανxy and d1=αx:
$$
W_t(n/N)f_i\big(\log(αx)/\log n\big)
 f_j\big(\log d2/\log((N-n)/t)\big).
$$
Its fixed scaled derivatives in x,y are bounded uniformly up to subpower factors. Indeed (N−n)/t lies in a fixed power range (at least N^(2/3+δ) times a fixed central constant); d2,t are fixed; all profiles and W_t have the stated seminorms. No moving hard angle cutoff is frozen. The character coefficient χ(x) is made constant by holding x's unit residue mod r fixed; then y's unit residue mod r is fixed by n≡a0. χ(d2),χ(α) are already fixed.

For each real x, Poisson in y modulo r B2 with true residues
$$
y\equiv N\,\overline{αν}\,\overline{x}\pmod {B_2},\qquad
y\equiv a_0\,\overline{ανx}\pmod r .
$$
The factor modulo r in the nonzero mode is constant after the residue split, and the other phase is an inverse phase modulo B2 with numerator a unit times h0. The inverse exists; no gcd with a moving nonunit is assumed. The Fourier integral at h0/(rB2), divided by Y', and its fixed scaled x derivatives are O_A((1+|h0|/H)^(-A)) by repeated y integration by parts, where H=rB2/Y'. Completing the x sum (x in a fixed class of step r, a unit modulo B2) and applying ordinary Weil bounds for Kloosterman sums yields
$$
N^{o(1)}\left(\sqrt{B_2}(h_0,B_2)^{1/2}
            +\frac{X'}{rB_2}(h_0,B_2)\right).
$$
The second term is the zero completion frequency (Ramanujan bound). The same partial-summation estimate holds for the smooth Fourier-integral x weight by its displayed decay and derivative bounds. Expanding the gcd over divisors and summing the effective decaying h0's gives \sum_{h0\ne0}(h0,B2)^u(1+|h0|/H)^(-A)≪Hτ(B2) for u=1/2,1 and A>2, including H<1. Multiplying by the actual Poisson prefactor Y'/(rB2) cancels H. Thus the total nonzero error per fixed m2,t and opened choices is
$$
N^{o(1)}(\sqrt{B_2}+X'/B_2).
$$
This is an inverse-sum completion with the **longer full numerical short stride m2 held fixed**; it is not the balanced independent-stride BC theorem incorrectly applied at exponent 2/3.

The actual supports are
$$
d1\ll N^{.5+\kappa},\qquad m2=t d2\ll t(N/t)^{.5+\kappa}
\ll N^{2/3-\delta/2+\kappa}.
$$
Thus the sums of the errors over numerical m2, actual divisors t|m2, selected choices, fixed conductor residues, and dyadic boxes cost at most
$$
N^{o(1)}
\left(N^{1-3\delta/4+3\kappa/2}
       +N^{.5+\kappa}\log N\right)=N^{1-c_\delta+o(1)}.
$$
The selected c is subpower, and all conductor and residue choices are subpower. This leaves a fixed power saving since κ<δ/10 and δ is fixed before N. The error remains relative-negligible even for b as small as in §1. The argument supports **all actual split products t** as marks, not a count of prime multipliers inferred from their density.

## 3. Restore the actual principal with the correct signs and Euler factors

The zero Poisson term for each numerical x is the genuine real integral in n with denominator r d1 ν c m2, since d1=α x and dy/dn=1/(d1 ν). There is one y class mod rB2; its zero frequency does not depend on the particular residue a0. Recombine αx=d1 in this zero-mode harmonic. The numerical compatibility condition is (d1ν,c m2)=1, independent of the way α was chosen inside d1. Thus the sum over α|d1 restores the true short roughness flag without changing that condition. The factorial estimate of §1 bounds the restoration tail, using only the absolute L-sized harmonic on the free short label, and similarly for all opened ν,c sums. Because x ranges over unit residues mod r and we used the exact sign class a0, recombining x's residues restores the full actual χ(d1) coefficient. No independent character means are substituted for either short divisor.

Once the exact short d1 roughness is restored, d1,m2 are both rough and ν,c are small-prime products. Their only small-prime compatibility at p∤r is that ν,c cannot both contain p. At p∤N both are allowed separately and the local main factor is 1−2/p. At p|N, p∤r, c was excluded by the first opening while n was exactly rough; ν is allowed, giving 1−1/p. The primes p|r are already excluded by unit class a0, and the actual φ(r)/2 choices contribute φ(r)/(2r), one half of the missing product there. The zero harmonic becomes
$$
\frac{N V_z(N)}2\sum_{t\in\mathcal T}\frac{c(t)}t
 \int W_t(u)
 \sum_{\substack{d1,d2\ {\rm rough}\\(d1,t d2)=1\\(t d2,N)=1}}
  \frac{\chi(d1)\chi(d2)}{d1 d2}
  f_i(\log d1/\log(Nu)) f_j(\log d2/\log(N(1-u)/t))\,du.
$$
In this display c(t) is the fixed multiplier weight, not the small-prime sieve product c that has already been restored away. All local series were restored with e^{-cL^.4} harmonic errors times fixed powers of L, including the sums over t with c(t)/t≪τ(t)^C/t; those sum to a fixed log power. The physical replacement and nonzero errors were handled separately above.

At a fixed t,d2, removing the numerical (d1,t d2)=1 restriction costs O(L sum_{p|t d2}1/p) in the first absolute harmonic, at most O(L²/z). The removed target-prime restrictions on d2 cost the same after summing the p|N,p>z reciprocals. All t were already target units. These errors, times the other short harmonic O(L) and the divisor-weighted multiplier harmonic (log N)^C, are exponentially small. The now independent exact true reciprocal short sums give H_i,H_j by §1. This proves (1) at the claimed arithmetic relative precision, with no factor 2 omitted at the sign-class step.

## 4. Two actual debits and combination with the conic and theta bounds

Fix central W≥0, M=𝔖(N)N∫W/L² and b bounded. Start with negative composite m=q t of unique inert actual prime q and split squarefree product t>1, positive n all split, on true squarefree rough target units. For t≤N^(1/3−δ), insert Y(q)≥P_−(q) positively; each actual weight is Z(n)·2Z(t)(log q/log m). Apply (1) with i=+,j=−, c(t)=2Z(t), and W_t(u)=W(u)log((N(1-u))/t)/log(N(1-u)). For y=log t/L in [0,1/3−δ], the relative principal for one such mark is
$$
(1+o(1))\,bM\,\frac{Z(t)}t\{b(1-y)+2\}.
$$
Here V²H_+ H_-=(1+o(1)) b/L² [b+2/(1-y)], the actual log weight is 1-y+O_W(1/L), and the factor 2Z(t) cancels the class half. The approximation is uniform also at b→0. The already checked conic d=1 comparison gives the actual angular upper measure λ(t)/φ(t)=(at most b+o(b))dy on fixed positive macro intervals for all-split squarefree t (we use Z(t)=λ(t)/2 and t/φ(t)=1+O(L/z)); near y=0 genuine rare harmonic bounds give O_B(bκ)+o(b) up to any fixed κ>0. Thus, counting both orientations and taking δ↓0 after N, the new small-t debit, normalized by bM, is at most
$$
b\int_0^{1/3}\{2+b(1-y)\}\,dy
= \frac23 b+\frac5{18}b^2. \tag{9}
$$
For t> N^(1/3−δ) with q>N^(1/2−δ), keep the previous genuine conic AP quotient-sieve price (now only y∈[1/3−δ,1/2+δ]); the small-inert-q theta debit is unchanged. These t,q cases are disjoint in the actual negative-composite sector by first separating q≤N^(1/2−δ), and **only** applying (9) to q>N^(1/2−δ) t small (relaxing that q restriction inside the upper (1) is harmless, not a subtraction from another bill). The complementary large-t price after nested limits is
$$
2b\int_{1/3}^{1/2}\frac{1-y}{2/3-y}\,dy .
$$

For a positive composite n and negative true prime m, mark its least actual split prime p, n=p s, with p≤√n, and Bχ(n)=2Z(s) on the true squarefree rows. For p≤N^(1/3−δ), first majorize the negative true prime m by Y(m); set the literal multiplier t=p, i=−,j=+, c(t)=2 and radial W(1-u) (now u=m/N). The per-mark upper principal from (1) is
$$
(1+o(1))\,bM\,(b+2)/p .
$$
The true split-prime reciprocal measure is (1−e^{-b x})dx/(2x), x=log p/L. Both orientations then cost at most, normalized by bM,
$$
(b+2)\int_0^{1/3}\frac{1-e^{-b x}}x\,dx .                 \tag{10}
$$
For larger least split marks retain the earlier conic AP upper sieve, now only on x∈[1/3,1/2] after the nested limit. This physical partition is made before relaxing leastness or upper-bounding the negative flag by Y. The relaxation never creates an asserted separate lower or a telescoping equality; it only increases this particular disjoint upper.

All remainders are relative o(bM) for bounded b, including b→0; radial factors W are kept inside (1), so no C_W ratio is introduced in (9),(10). With the separately reviewed Rankin–Cohen radial small-inert theta comparison, the complete debit is consequently reduced at the two indicated angle ranges. This note supplies the actual marked analytic input and exact normalized coefficients (9),(10); the optimized combined directed fixed-window arithmetic is being verified separately. No claimed window beyond an independently certified bound, and no unconditional 1+1 conclusion, follow from this lemma alone.
