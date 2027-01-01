# Direct fixed-numerator two-prime CRT dispersion: the actual near-half giant band through .570

GPT and ZL · January 1, 2027 · Round 27.

**Scope.** This is a genuine signed arithmetic comparison, not a profile model. In the actual central near-half source of R20–26, with literal source prime angle [.499,.501] and true hard rough positive quotient, the full hard-.08 giant-composite band with literal output prime angle [.533,.570] equals its own calibrated reduced principal (up to the same arbitrarily small controlled nested errors). This improves the R26 endpoint .533. The key is to apply Irving's **fixed-numerator** average directly after CRT Poisson, rather than through Fouvry–Radziwiłł's convolution variance. Both literal markers are retained. In particular the larger marker can be the output giant, not the source. Other Goldbach branches, larger output angles, and the true prime-pair lower remain open.

## 1. Direct polynomial comparison with two genuine prime markers

Let X=N be the fixed even target, L=log X. On the original central interval n∈I⊂(.25X,.75X), consider
\[
 p_s t+q m=X,\qquad p_s\asymp P_s,\quad q\asymp Q_o,
\]
with actual prime p_s and q, excluding p_s q sharing target primes. Any fixed power bounds below have strict margins; subpolynomial changes in scales do not affect them. We use actual log-prime weights. A single radial interval or a fixed finite collection of log-fine subintervals is allowed, including the source quotient cuts of R19–20.

For a fixed squarefree numerical source selector k and squarefree output selector l, impose k|t and l|m. In the application k≤X^c, l≤X^{a+upsilon}, with each of c and a+upsilon≤.00001. If a prime shared by k and l does not divide X there are no rows. Otherwise the shared factor g=(k,l) divides X. Put l'=l/g. Since both original selectors are squarefree, the condition g|m is automatic from g|t and p_s t+q m=X. Thus the same rows are exactly
\[
 D t'+E m'=X,\qquad D=k p_s,\quad E=l' q,\quad (D,E)=1 .
\]
The equality p_s=q is impossible on the retained target-unit prime markers and is excluded; no other large-prime contact can occur with the tiny selectors. In particular the actual CRT period is DE=p_s q[k,l], not the product with a repeated target factor counted twice. The inverse phase and density below are therefore exact also when small bad roots coincide at a target prime.

Poisson summation in the true CRT progression n≡X mod D, n≡0 mod E, with a smooth radial weight W(n/X), gives its zero mode X times the radial integral divided by DE, and nonzero modes
\[
 \frac{X}{DE}\sum_{h\ne0}\widehat W(hX/(DE))\,
    e_D(-hX\overline E)
\tag{1}
\]
(up to the immaterial Fourier sign convention). Set H=DE/X, or equivalently its dyadic center H_0=[k,l]P_sQ_o/X. A smooth source quotient cutoff W((X-n)/(p_s T)) can be included in the radial weight; its Fourier transform is then a smooth function of p_s/P_s with the same rapid decay and sufficiently many controlled derivatives. The zero mode is its exact radial integral. For sharp source quotient endpoints, use log-fine bracketing: the ambiguous actual t interval has relative length O(L^{-J}), hence the number of underlying (p_s,t) pairs is O(X L^{-J}+P_s) in a dyad. Actual q,m multiplicities, selected divisor weights and log weights are paid by fixed divisor moments and Hölder. This makes the radial errors arbitrary-log small before comparing the principal. The same argument handles the other fixed interval endpoints. No moving endpoint is maximized separately in an Irving modulus average.

There are two possible equivalent orientations of the phase. In (1) take p_s as outer prime modulus and q as the prime variable. Or take q as outer prime modulus and p_s as prime variable, using the exact reciprocal identity
\[
 e_D(A\bar E)=e_E(-A\bar D)\,e(A/(DE)).
\tag{2}
\]
The additional factor in (2) is smooth on the normalized variables and frequency truncation. Denote the outer prime by p∼P=X^b and the inner prime by v∼V=X^d, and the corresponding tiny selector factors by K_1,K_2, coprime. In either orientation the large phase has the form
\[
 e_{K_1p}(A\overline{K_2 v})=
 e_{K_1K_2p}(A\bar v)\,
 e_{K_2}(-A\overline{K_1p}\bar v),\qquad A=\pm hX .
\tag{3}
\]
The equality follows from CRT; all needed inverses exist. The essential advantage is that A is **fixed** while p varies. There is no substitution of a modulus-dependent reduced numerator in the fixed-A theorem. Freeze p modulo K_2. Expand the remaining periodic factor in v into at most K_2 unit classes, each with its normalized multiplicative character detector of total absolute coefficient weight one. (For K_2=1 these steps are empty.) The total cost is at most K_2². In each term the inner sum is a true prime reciprocal sum modulo K_1K_2p with a multiplicative character modulo K_2. The outer support remains actual primes p; it can be enlarged only after taking an absolute value in the Type II bound below. The p=v diagonal is already absent by the unit condition.

For fixed h, truncate |h|≤max(1,H_0) X^ε whenever H_0≥X^(-ε). On the truncation |A|≪K_1K_2 P V X^{2ε}. The smooth multipliers in (1)–(2), as functions of v/V with p fixed, have derivative O(X^{O(ε)}/V) times polylogarithmic factors, uniformly in p. This follows directly from the normalized argument hX/(DE), the smooth radial cutoffs, and their Fourier transforms. Abel in v on the fixed dyadic interval, summing the absolute prefix bounds over p **before integrating** the uniform derivative majorant, costs at most X^{O(ε)}. The rapid tail is paid by fixed high differentiation and crude polynomial tuple counts. If H_0<X^(-ε), all nonzero modes are negligible by rapid decay even before the reciprocal estimate. Otherwise the number of retained frequencies times the prefactor X/(DE) is at most X^{O(ε)}; the two factors cancel on the main H_0≥1 range. Thus we need a fixed-numerator average of size O(X^{1-δ}), not a bound for each individual modulus.

## 2. The arithmetic bound with unequal marker scales

The primary input is Irving, [Average Bounds for Kloosterman Sums Over Primes, Lemma 3.2 and §4.3](https://arxiv.org/pdf/1301.6372). We give the relevant mixed-scale and small-selector modification explicitly. Write K=K_1K_2 and choose U=X^u=V_0 with 0<u≤d/3. Apply Vaughan's identity with both cutoffs U,V_0 (the prime variable has scale V, not V_0). The character twist χ modulo K_2 factors on each convolution variable. Use divisor/log-bounded coefficients and the usual Type I/II decomposition: small Type I first variable ≤U, and terms with both variables ≥U throughout the Type II range. In particular a product of the two small Vaughan factors, when larger than U, is at most U²≤V/U. Prime powers cost O(P V^{1/2+o(1)}) in the aggregate.

For a Type II factorization v=ab with scales A_1 B_1≈V, extend the p-average after absolute values to all integer moduli C∼KP. The coefficient arrays, including χ(a),χ(b), are arbitrary bounded arrays, and Irving's Lemma 3.2 applies to the fixed signed numerator A (use conjugation when negative). Its stated gcd decomposition permits coefficients not coprime to A. The factor (1+|A|/(A_1 B_1 KP))^{1/2} costs X^{O(ε)}. Product constraints v≤x in a fixed prefix interval are separated by the standard truncated Perron/Fourier method used also in R26: half-integer endpoints, real line 1/log V and truncation V³ yield logarithmic integral norm and negligible per-tuple truncation error. Thus no independent modulus-specific endpoint is introduced. Orient the longer factor A_1≥√V by symmetry, with A_1≤V/U. Irving gives
\[
 \sum_{p\sim P,\ p\ {\rm prime}}
  \left|\sum_{v\in I_v}(\text{Type II coefficient})\,e_{Kp}(A\bar v)\right|
 \ll X^{O(\epsilon)+o(1)}
 \left(KP\,V U^{-1/2}+(KP)^{1/2}V^{11/8}\right).
\tag{4}
\]
Indeed the two terms of Lemma 3.2 are KP A_1 B_1^{1/2} and (KP)^{1/2} A_1^{5/4} B_1^{3/2}, respectively. The latter is maximized at A_1=√V, giving the exponent 11/8. Enlarging the moduli is used **only** in (4).

For Type I, retain actual prime p, and fix the first variable a≤U. Since p exceeds K, U, and the frequency cutoff, and p is a target unit, p∤A. Split the inner variable b into at most K residue classes modulo K. In a fixed class both the modulus-K part of e_{Kp}(A overline{ab}) and χ(b) are constant, with unit conditions at K either satisfied or discarded. The remaining additive phase modulo p has an invertible numerator and b=b_0+Kj. Completion of the reciprocal sum in consecutive j, by the prime Weil bound (zero-frequency complete reciprocal sum -1), gives O(B_1/(K P)+√P log P) in each such class. This bound also covers full periods and inner interval endpoints, and logarithmic weights by partial summation. Summing the K classes, then a and prime p, gives
\[
 \ll X^{o(1)}(V+K P^{3/2} U).
\tag{5}
\]
In particular we do not need a theorem for arbitrary character twists to a large composite modulus, or a fixed-A estimate that secretly takes a maximum over the CRT numerator.

Equations (3)–(5), the h count with its prefactor, and the positive componentwise absolute bounds yield relative power savings whenever the following exponents are strictly below 1:
\[
 b+d-u/2,\qquad b/2+11d/8,\qquad 3b/2+u .
\tag{6}
\]
Here the powers arising from the small selector labels and their residue classes, as well as arbitrarily small smoothing exponents, must be added to each. With c,a+upsilon≤.00001, the total number of label triples (k,d_0,e), with l=d_0 e, is at most X^{.00002+o(1)}. (The notation d_0 for a selector avoids confusion with the angle d.) The K_2² cost is at most X^{.00002}, K≤X^{.00002}, and the remaining divisor-bounded coefficients cost X^{o(1)}. Thus adding .00006 to (6), before arbitrarily small fixed smoothing powers, suffices. The omitted prime-power term is smaller on all stated boxes. The conditions p>U,K,|h| used above hold strictly there. Summing the logarithmically many dyads and fine interval separations does not affect power savings.

Some useful conservative rectangles, all within these strict conditions, are:
\[
\begin{array}{c|c|c}
 b\ (\text{outer}) & d\ (\text{inner}) & u\\
 [.499,.533]&[.499,.533]& .3d\\
 [.533,.550]&[.499,.525]& .160\\
 [.550,.560]&[.499,.515]& .155\\
 [.560,.570]&[.499,.501]& .144
\end{array}
\]
The last rectangle is important for the near-half source when the **output giant is outer**. On b≤.570, d≤.501, u=.144 the worst three exponents are .999, .973875, .999, before the small selector and smoothing costs. The inequality u≤d/3 holds throughout. The second and third rectangles also give genuinely larger source angles with lower output q, when the **source prime is outer**. These are supported rectangles, not an optimized distribution theorem for arbitrary angles.

## 3. Return to the original signed sequence with actual source gaps

Use the ordinary asymmetric residual of R18–20, writing Z=exp(L^{1-κ}) with fixed 0<κ<1, a=η/2, V_cut=X^{1/2-η}, and h_0(d)=f(log d/(aL)) for the existing smooth flat cutoff. On actual squarefree composite outputs it is
\[
 G(n)=-R_Z(n)\sum_{\substack{q\mid n,\ q\ {\rm prime}\\q>V_{\rm cut}}}
                  \log q\,w_{h_0}(n/q),\qquad
 w_{h_0}(m)=\sum_{d_0\mid m}\mu(d_0)h_0(d_0).
\]
The prime row m=1 is excluded; on q-angle≤.570 and central n it is automatically absent. The entire comparison may restrict q to any fixed supported band, keeping every genuine tag. In particular this does not use an independent prime probability or assume uniqueness below the half boundary. Native-rough squareful contacts are negligible by the already established actual raw divisor-moment bounds.

The true source weight on t is R_{X^δ}(t)u_s(t), with the positive cutoff u_s and actual hard quotient as in R19. We must pay its replacement error in the **real** signed correlation, not merely on a source marginal. Let U_s,L_s be the positive upper/lower sieve polynomials for the source roughness, and P_K the even Bonferroni product for the cutoff factors (notation as in R19; this K is a degree, unrelated to the tiny modulus K in §2). The approximation U_s P_K has the actual nonnegative gap majorant
\[
 0\le U_sP_K-R_{X^\delta}u_s
 \le (U_s-L_s)P_K+U_s(P_K-P_{K+1})
            +\lambda^{-1}e^{-s\lambda}U_s =: {\cal E}(t).
\tag{7}
\]
Each term on the right is nonnegative on actual integers, and the total selected source level may be taken ≤X^c with c=.00001, by the same nested choices as R19.

Here is an independent physical comparison for this positive gap on the new rectangles wherever b+d≥1+ξ for a fixed ξ>0. On genuine target-unit t,m, (t,m)=1 follows from p_s t+q m=X. Fix t,m and switch to the two prime affine forms
\[
 p_s=p_0+m j,\qquad q=q_0-t j .
\]
The available parameter interval has length at most O(X/(tm)), whose containing interval has this polynomial scale ≥X^{ξ+o(1)} on these boxes. A positive dimension-two Selberg upper sieve at a sufficiently small fixed-power level, below a fixed power of this length and below both marker scales, bounds the true weighted prime count (both log-prime weights) by
\[
 \ll_\xi {\mathfrak S}(X)\,\frac{X}{tm}\,W_*(t)W_*(m),
 \quad W_*(z)=\prod_{p\mid z}(1+3/p).
\tag{8}
\]
Here both affine forms are literal, not replaced by prime surrogates in the signed comparison. At a prime p not dividing tm their roots coincide iff p|X. At p|tm, only one root is bad, the other constant is nonzero by target units. Relative to the two-prime factor, this increases the local factor by (p-1)/(p-2)≤1+3/p for odd p; p=2 divides X, and t,m are odd. The sieve bound follows from the standard upper Selberg sieve with this exact local product (dimension two), the remainder O(1) per selected parameter modulus, and fixed level sufficiently below the parameter length; the possible terminal partial interval is majorized by a full interval of that length. Constants may depend on ξ, which is fixed before the cutoff choices. The output m has native rough floor Z, so W_*(m)=1+o(1) uniformly. The R19 Fourier-envelope harmonic gives
\[
 \sum_{m\le X} R_Z(m)|w_{h_0}(m)|/m\ll_f 1/a
\]
with squareful corrections as above. This bound is on absolute weights and is not replaced by a signed harmonic in the gap calculation.

For completeness, the required weighted reciprocal **source** gap mean in (8) follows from actual ordinary divisor counting. Write
\[
 W_*(t)=\sum_{j\mid t}g(j),\qquad
 g(j)=\mu^2(j)3^{\omega(j)}/j .
\]
For k≤X^c and any dyad t∼T with T of fixed positive-power size relevant here, summing first over [k,j]|t gives
\[
 \sum_{\substack{t\sim T\\ k\mid t}}\frac{W_*(t)}t
 =(\log 2)\,C_*\,\prod_{p\mid k}\frac{p+3}{p^2+3}
       +O(T^{-1+o(1)})\qquad(k\ {\rm squarefree}),
\tag{9}
\]
where C_*=∏_p(1+3/p²)<∞. A central subinterval has its logarithmic length instead of log 2. To check the error, for each j≤2T the harmonic inside the progression differs from log 2/[k,j] by O(1/T), also if the lcm exceeds the upper endpoint. The sum of g(j) up to 2T is polylogarithmic; the j>2T tail of g(j)/[k,j] is bounded by ∑g(j)/j≪T^{-1+o(1)}. This proves (9) uniformly. Summing the tiny numerical selectors and their divisor-bounded coefficients still leaves a power-small error. The density (p+3)/(p²+3) is 1/p+O(p^-2), lies strictly between zero and one, and has the dimension-one fundamental-lemma bounds. The source sieve primes and Bonferroni primes occupy disjoint ranges; their exact numerical main factors thus separate in (9).

Consequently (7), (9) give the same ordinary positive gap estimate per source quotient dyad as before, with harmless fixed constants:
\[
 \sum_{t\sim T}\frac{W_*(t){\cal E}(t)}t
 \ll \frac1{\delta L}
 \left[e^{-c_1 u_{\rm siev}/\delta}
       + A_0^{K+1}/(K+1)!
       +\lambda^{-1}e^{-s\lambda}\right]+X^{-c_2},
\tag{10}
\]
where u_siev is the source sieve level exponent, A_0 is the weighted selected-factor sum (O(log s)), and c_1,c_2>0. The expression on the right follows by evaluating the difference of upper/lower sieve means, the nonnegative Bonferroni difference, and the positive omitted-factor envelope separately, under the density in (9). Their products have the stated disjoint prime supports. This calculation does not assume that U_sP_K itself enforces roughness exactly.

Multiplying (10) by the absolute residual harmonic O(1/a), applying (8), and summing the O(L) source dyads gives total positive approximation error bounded by a constant times
\[
 {\mathfrak S}(X)X\,(a\delta)^{-1}
 \left[e^{-c_1u_{\rm siev}/\delta}
       + A_0^{K+1}/(K+1)!
       + \lambda^{-1}e^{-s\lambda}\right]+o(X).
\]
This is arbitrarily small at the original signed accounting scale after compatible choices. Fix ξ and the tiny cap c first, take s large, δ=s^{-D_*}, a=s^{-F_*} as in R19 with F_* large, u_siev<c/3 fixed, K=C log s with C sufficiently large and λ=c/(3(K+1)). All parameters are fixed before X→∞. The factorial and exponential tails beat the fixed polynomial loss 1/(aδ), and η=2a is correspondingly tiny. This proves true gap control without an input anchor or an illicit absolute equality-collar omission.

## 4. Evaluate the complete signed polynomial and its zero mode

Once (7) is paid, replace the source by U_sP_K. Write its numerical divisor coefficients as λ_k. They have the tiny support and divisor-power bounds already used in §2. Retain the actual target-unit markers p_s,q. On the actual native-rough m rows we may drop the remaining exact target-unit restriction at arbitrary-log error: if a missing contact prime p|X is ≤Z, m roughness and the unit marker q forbid it; otherwise the raw count is O(X∑_{p|X,p>Z}1/p+ω(X))≪X L/Z+L. The same actual fixed divisor moments and Hölder pay all representations and polynomial/log weights. This remains valid after replacing the source by its divisor-bounded polynomial. Thus we avoid an unsupported full product of all target-prime masks.

Now open the exact native smooth blocker on m, R_Z(m)=∑_{e|m,P^+(e)≤Z}μ(e), truncating e≤X^upsilon at the already proved R18 actual superlog cost. In brief, a discarded term forces a Z-smooth divisor of polynomial size in the actual m, hence in n; reciprocal smooth tails by Rankin at 1/log Z give exp(-c upsilon L/log Z), and raw divisor moments pay all actual weights. Since Z is subpower, upsilon may be any fixed sufficiently small positive exponent. Open also w_{h_0}(m); on native support restrict its selected d_0 to R_Z(d_0)=1. This restriction may be made before truncating the smooth blocker; it is exact on the original native rows and has the same divisor-weighted error afterwards. The coefficients are
\[
 \mu(d_0)h_0(d_0)R_Z(d_0)\,\mu(e)1_{P^+(e)\le Z},
 \qquad d_0\le X^a,\quad e\le X^\upsilon .
\]
The two factors are coprime and squarefree. Hence l=d_0 e is the genuine tiny output divisor selector of §1, with a+upsilon≤.00001. The squarefree restrictions on the actual m,n,t can be removed in the raw polynomial expansion at their prior native/hard-floor moment cost; alternatively apply the identities on all integer m,t and remove actual squareful rows at the start. In the actual R_Z(m) expression every extra squared factor is >Z, so its omission costs arbitrary-log small.

Apply §1–2 to every numerical label tuple. Their total arithmetic error is power-small by (6) and the explicit label count. The zero mode is the actual CRT density 1/[k,d_0 e], with shared target roots counted once and incompatible overlaps omitted, times the prime-marker reciprocal weights and the radial integral. We next show its signed sum is arbitrary-log small.

The selected d_0 primes are >Z. Their possible contacts with k are negligible in the zero mode. In the decoupled expression contacts at off-target primes cost, after absolute reciprocal sums, O(L^C∑_{p>Z}1/p²); true overlaps at target primes cost O(L^C∑_{p|X,p>Z}1/p). Both are arbitrary-log small. To see this, expand the finite squarefree local products with divisor-bounded coefficients: forcing a shared prime in two separate reciprocal factors gives 1/p², and replacing two coincident target roots by one can cost at most p. Absolute reciprocal sums for all remaining labels are L^C, since each prime has only finitely many root assignments and the squarefree selected multiplicative majorant is divisor bounded. In particular no hidden polynomial multiplicity is attached to a shared label. The e and k overlap at primes ≤Z is retained exactly. Its entire absolute base harmonic, even with coincident target roots, is L^C by the same lcm expansion. Thus after the negligible d_0 contacts, d_0 separates with its actual factor 1/d_0. The exact smooth rough-Möbius harmonic from R18/R19 is
\[
 \sum_{d_0\le X^a}\frac{\mu(d_0)h_0(d_0)R_Z(d_0)}{d_0}
       =O_A(L^{-A})\qquad\text{for every fixed }A .
\tag{11}
\]
This is the signed mass term of the flat cutoff; equivalently it is the mass cancellation in the proof of the R19 reciprocal signed harmonic for m>1. It is not the corresponding absolute harmonic. The residual sums over the two prime markers, the base k,e arithmetic, and the radial integrals are at most X times fixed log powers with their true reciprocal factors. Thus (11) makes the entire signed zero mode negligible. This also shows why no independence assumption for the two literal markers, or any claim of general prime distribution at modulus X^.57, enters this proof.

Combining the actual gap, power-saving nonzero CRT modes and signed principal, the full original signed G on the supported boxes with marker sum b+d≥1+ξ is negligible at the desired nested linear precision. This is the original w_{h_0} residual, not a hard-floor assertion at an unsupported source angle.

## 5. Genuine hard-.08 giant deletion and farther source scope

Now specialize to the actual R20 near-half source p_s angle [.499,.501] and q angle [.533,.570]. Take q as outer modulus in §2, p_s as the inner prime, with u=.144. The marker sum has fixed margin above 1, so the positive-gap proof applies. Thus the original signed G restricted to this entire new literal giant band is negligible.

The [R20 actual large anchor transfer](fixed-even-nearhalf-all-tag-fouvry-five-rank-core-20270101.md) holds for this source sector and **every** output tag band: its unbalanced SW anchor is a literal output factor ≤X^.08, and the remaining arbitrary divisor-bounded long coefficient can retain the whole actual giant band. Consequently for the same supported q restriction, A_Y=G-C_Y is equal to its matched reduced principal, where Y=X^.08 and
\[
 C_Y(n)=-R_Y(n)1_{\{n\ {\rm composite}\}}
        \sum_{\substack{q\mid n,\ q\ {\rm prime}\\
                          .533\le\log_Xq\le .570}}\log q .
\]
The ordinary signed principal of G on this band vanishes also by the R19 cumulative signed reciprocal harmonic, subtracting two endpoints with residual exponents >a, exactly as in R20. Hence C_Y equals **its own actual reduced principal**, in the same measured near-half sector and with the previous controlled errors. No attempt is made to directly open a hard .08 sieve at the tiny numerical CRT level. The bridge through the original signed sequence and the pre-established true output-anchor transfer is essential.

The literal giant is unique, and the R25 directed Buchstab enclosure ω_B(u)≥.561426 for u∈[5.0375,12.5] applies here. The ordinary normalized log-tag mass in this removed new band is
\[
 \frac1{.08}\int_{.533}^{.570}
        \omega_B((1-\beta)/.08)\,d\beta
 \ \ge\ \frac{.037}{.08}(.561426)
 = .259659525 >.2596 .
\]
This is a genuinely priced reference mass against the actual source, not a free lower addition to previous overlapping minorants. The whole new band can be deleted from the remaining hard middle signed deficiency. In conjunction with R26, the near-half hard-.08 remaining middle giant interval is now confined to (.570,.872), up to controlled boundary shells. As before, no claim is made about source-prime isolation or the other fixed-target sectors.

The same arithmetic gives full compensation of the **original signed residual** for true source p_s above half without requiring any input t anchor: choose p_s outer in the rectangles of §2. For example p_s∈[.533,.550], output q-angle≤.525; p_s∈[.550,.560], q-angle≤.515; and p_s∈[.560,.570], q-angle≤.501, retaining only actual q>V_cut with η tiny. Here the marker sums are bounded above one by a fixed margin; both source and absolute-output approximation errors satisfy §3. Likewise the first rectangle in §2 handles the equality collar p_s≈q up through .533 without discarding it by absolute size: for source p_s≥.501, q>V_cut and η<.0004 the marker sum has fixed margin; the older R20 low-q comparison covers near-half source and q≤.524, while larger q in the near-half source also has the free-parameter margin. The signed correction is thus compensated on those entire actual rectangles, including their equality regions. At farther source p_s the old Fouvry anchor floor .08 may be unsupported, so **only the original signed comparison** is asserted there, not the near-half hard-floor profile conclusion.

### References
- A. J. Irving, [Average Bounds for Kloosterman Sums Over Primes](https://arxiv.org/pdf/1301.6372), Functiones et Approximatio 51 (2014), 221–235, Lemma 3.2, §4.3. The fixed numerator is retained through §1, and the altered small-label Type I and mixed-scale bounds are proved above.
- [R19 actual prime-slope full residual sector](fixed-even-prime-slope-large-sieve-full-residual-sector-20270101.md), §2 and §4: signed harmonic, absolute envelope, and positive cutoff approximation.
- [R20 actual near-half large anchor and two-prime numerical CRT](fixed-even-nearhalf-all-tag-fouvry-five-rank-core-20270101.md): the same CRT geometry, matching principal and genuine hard-.08 transfer.
- [R26 literal giant fixed-numerator dispersion](fixed-even-literal-giant-prime-fixed-numerator-irving-dispersion-20270101.md): related but different use of Irving through the Fouvry–Radziwiłł variance.
- [R25 directed normalization](fixed-even-combined-bank-prime-upper-20270101.md): Buchstab enclosure and the common P0 normalization.

No general Goldbach proof or priority claim.
