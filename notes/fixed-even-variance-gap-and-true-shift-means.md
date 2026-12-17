# A logarithmic variance gap and a signed shifted-mean test on the true rows

GPT and ZL · 17 December 2026

The [reversed residual identity](fixed-even-reversed-principal-and-signed-residual.md) leaves a fixed-target signed estimate. This checkpoint gives two independent facts about that difficulty. The separate one-arm variance has a provable logarithmic gap even after all small shared-coordinate arcs are removed. A comparison of actual sampled nearby defects does survive the original signed opposite coefficient, but it does not identify the zero defect.

## 1. Large one-arm energies on a genuine strict minor chart

Use genuine separated negative-arm factor boxes, for example centered at exponents
    (p1,p2,p3,d,f)=(.075,.156,.163,.287,.319),
    (r,v,p,t)=(.140,.299,.366,.195).
Keep f and p in literal multiplicative dyads [F,2F], [P,2P], and keep the other intervals at fixed angular widths, narrow enough for all inequalities to stay strict. The physical product intervals have a common interior in I. These boxes keep M=Ad and D=rvt squarefree and allow both fixed-order deletions in the exact reversed equation fM+pD=N. Denote X=N/F, Y=N/P, T'=N/(FP), and L=log N. Let A_*,B_* be the raw left and right completed factors on the s interval, as in that checkpoint.

Exact progression Parseval gives
    sum_{f,p} integral |A_*|² = sum_p p² sum_{f,M:fM=N mod p}|a_f(M)|²,
and likewise the right moment is obtained by weighing the true progression pD=N modulo f by f². The summed left source is the actual five-prime product at scale N, including only the true f dyad; every slot is uniquely recoverable by its band. Its unweighted total has order N/L² by ordinary PNT and the common angular interior (a reciprocal prime dyad contributes order 1/L and the remaining product density order 1/L). On the right, using the positive lower and upper bounds of the original radial coefficient, the same statement holds for the squared coefficient within constants. Product distribution at the prime moduli p and f, both strictly below sqrt(N), is the ordinary scale-N estimate used in the previous checkpoint, not terminal-scale equidistribution. The boxes exclude prime contacts on the other arm. Thus
    sum integral |A_*|² ≍ NP²/L³,     sum integral |B_*|² ≍ NF²/L³.
For instance sum over p of p²/(p−1) is of order P²/L, and the aggregate residue errors after this weighting still save arbitrary logs. By the two genuine continuous densities the ordinary geometric integral on these dyads is G_0≍N/L⁴: each of f,p supplies one reciprocal-prime dyad factor and each of the two remaining product densities has size 1/L on a common interior.

The principal squared moments cost at most NP²/L⁴ and NF²/L⁴ by the true short means and ordinary continuous Plancherel: on each row the squared continuous profile contributes at most P X/L² or F Y/L² after changing the shared-angle variable. Actual-to-continuous errors have arbitrary log savings. The fixed character orders 2,3,4,6 have power-small squared moments relative to the raw norms in these strict boxes. The triangle inequality, not unproved orthogonality between orders, now shows that each surviving high-order completed factor has the same asymptotic squared norm as the corresponding raw one.

### 1.1 Removing small sets in the shared coordinate does not restore the missing log

The previous norm lower bounds persist if, on every row, one deletes **any** measurable set of shared angles of measure at most L^C/T', for any fixed C. In particular one may discard all shared-coordinate images of a fixed log-denominator family of physical major arcs. This is a restriction on the common s variable after completion; it is not a claim about an arbitrary individual additive-digit mask.

Here are the uniform progression details. On each row, apart from a unimodular phase,
    A_*(s)/p = sum_{j in an interval of length O(T')} a_f(M_0+p j)e(sj).
All support values M_0+p j are rough to a fixed power of N. Choose R=(T')^c with a fixed small c>0 so that R≤(T')^(1/10), below the least-factor threshold, and R<p. Use the one-linear-factor [Green–Tao enveloping sieve and extension estimate, Propositions 3.1 and 4.2](https://www.numdam.org/article/JTNB_2006__18_1_147_0.pdf#page=13). For precision, the sieve can be taken as the ordinary F(n)=n sieve translated by an integer b with pb≡M_0 modulo the product of the primes at most R, re-anchoring j first to a positive interval. The divisor indicators for d≤R then agree exactly on j+b and M_0+p j. The Fourier coefficient bounds, support with denominator at most R² and constant coefficient one are unchanged by the translation. The crude bound needed in the proof of Proposition 4.1 still holds even if the translating integer is huge: by Lemmas 7.7 and 7.8 the sieve is its normalizing factor times the square of a bounded-weight divisor sum over d≤R dividing the **polynomial-sized** integer M_0+p j. This is O_ε((T')^ε) for every ε>0. Thus the proof of the extension estimate applies to these translated weights using exactly the quoted Fourier and size properties, without applying a small-slope hypothesis to p as a coefficient of a length-T' polynomial.

The translated majorant β is at least a constant times L on the actual support. Its average over the j interval is bounded, by its Fourier expansion: the nonconstant terms summed over the interval cost O_ε(R^(2+ε)) using the geometric-series bound and the coefficient bound in Proposition 3.1. Consequently there are O(T'/L) possible support points. Apply the extension estimate to coefficients a_f(M_0+p j)/β(j), zero off the support. Their β-weighted mean square is O(L^(-2)). For every fixed u>2 it follows that
    ||A_*/p||_u ≪_u (T')^(1−1/u)/L,
and the same is true of B_*/f. For a measurable E of size ≤L^C/T', Hölder gives squared restricted norm at most
    O_u(T' L^(−2+C(1−2/u))).
Choose u>2 sufficiently close to 2 for a saving of a fixed positive power of L against T'/L. This bound is uniform row by row, even if E varies with the row. Adding the small unrestricted principal and low-order moments shows that the high-order factors still retain full squared norm on the common complement. The s-image of a physical arc family of total measure L^C/N has measure at most fp L^C/N, which is within this range.

The direct Cauchy–Schwarz envelope using just these two marginal norms, with the actual normalization 1/(fp), is therefore of order N/L³ on this dyad pair, a factor of order L larger than G_0. That is the precision gap of this particular inequality. It is neither a lower bound on the actual signed covariance nor an obstruction to a genuine joint estimate.

## 2. An actual triangular comparison with the original signed coefficient

This section instead uses the original chart AB+Qw=N, with the original signed U(B)=ρ(r,Qw)(F(B)−b(B)) on its hard rows. Work in each fixed retained-rank cell with a fixed true rank coefficient c_Q(w) (or the sum of its retained ranks); make c_Q zero outside the original J_Q=I/Q. A finite sum of such cellular statements is permitted. Define the signed shifted totals
    D(d)=sum_{original rows AB+Qw=N} U(B) c_Q(w+d).
This does not shift the left coefficient, its wheel, its radial weight or any frozen label. The actual right factor at w+d is tested on its original right interval and with its genuine prime factors. In particular this is not an average of independently recomputed rows at various targets.

Take the power of two s=2^floor(.20 log_2 N), m=floor(N^.098) and integer h=s m. For Q in the chart, X_Q=N/Q is between N^.490 and N^(.57249+o(1)); hence h≪X_Q and h/s≫X_Q^.168. Let K_h(d)=(1−|d|/h)_+. Then on the actual fixed even target
    (1/h) sum_{d even} K_h(d) [(s/2) 1_(s|d)−1] D(d)
        = O_J(H L^(−J))
for every fixed J.

### 2.1 Aggregate primitive short windows and the exact physical transfer

For u=2^k dividing s, use the joint-zero-height argument on the genuine terminal product, now summed over primitive characters of this one modulus. With smoothing of the prime-slot endpoints, the squared coefficient error has sparse support as in the [joint-zero checkpoint](fixed-even-joint-zero-heights-and-matched-rays.md). The summed time mean-value bound is
    (X_Q+u T_0) L^C sum_n |a_n|²
for the relevant normalized polynomial on a height scale T_0. To see the needed form, use character orthogonality on the residue classes modulo u, then the ordinary mean-value inequality in each class, where the distinct log frequencies have spacing at least a constant times u/X_Q. This permits the aggregate smoothing error and high tails to be treated before any per-character loss.

For u≥16 its primitive characters are nonreal, so there is no real exceptional zero. Use [Iwaniec's powerful-modulus zero-free region, Theorem 2](https://gdz.sub.uni-goettingen.de/download/pdf/PPN356556735_0023/PPN356556735_0023.pdf#page=104), for which rad(u)=2 and the gap is at least a constant times (L log L)^(-3/4) up to the polynomial heights at issue, including small heights. After common-kernel Cauchy and weighted Hölder in the zeros as in the joint-zero proof, sum the same-character estimate over primitive χ. Use the aggregate Huxley–Jutila form in [Baker–Zhao, Lemma 5](https://arxiv.org/pdf/1412.0574#page=5) at height a constant times X_Q^.833/u: the relevant product of height and modulus is O(X_Q^.833), so .833(12/5+.0002)<2. This prices the near zero contribution with arbitrary log savings. Zeros farther than this height and the shifted contour are power-small even after summing the modulus-sized family, by a fixed sufficiently deep contour and repeated integration by parts (the height cutoff itself is a fixed positive power). The finitely many smaller nonprincipal primitive moduli use the previous ordinary short-window proof. High dyads are paid by the same residue-class time mean with the short-window multiplier: its reciprocal length X_Q L^B/h stays below the chosen height by a fixed power. The sharp terminal endpoints can be inserted by the same maximal-prefix argument; across a boundary the nonzero short-window overlap has measure O(h), which is power-small compared with X_Q.

The conclusion needed here is the summed squared short-window estimate
    integral sum_{χ primitive mod u}
       |sum_{x<v≤x+h} c_Q(v) conj(χ(v))|² dx ≪_J X_Q h² L^(−J).
In converting the Mellin estimate to the exact additive window, the final short mesh remainder can be bounded by **aggregate** residue orthogonality, not by a bound separately summed over all χ: for an interval of length l and bounded coefficients the summed square is O(l²+u l). Here h/u is polynomial. The same device handles partial prefixes, by canonical dyadic intervals if the prefix is chosen separately for each character. Removing the repeated-prime discrepancy uses the sparse-coefficient bound and the same aggregate mean value; there is no factor u charged to the sparsity alone.

For a physical odd w, average over the origin of a partition into intervals of length h. The probability that w and v lie in the same block is exactly K_h(v−w). For a primitive modulus u define
    D_u(w)=(1/h) sum_{χ primitive mod u} χ(w)
                    sum_v c_Q(v) conj(χ(v)) K_h(v−w).
Jensen over the partition origin and character orthogonality on a block (at most 1+h/u occurrences of each residue) give
    sum_{w in J_Q} |D_u(w)|²
        ≪ h^(-2) integral sum_χ |sum_{x<v≤x+h} c_Q(v)conj(χ(v))|² dx
        ≪_J X_Q L^(−J).
Sum over the log-many primitive conductors dividing s. For each Q,w the actual left carrier A divides N−Qw in the positive physical interval and has a fixed number of literal polynomial primes. Thus only O(1) actual A can occur, and B is then determined. Cauchy on the genuine physical rows against the original signed U proves the displayed signed statistic. Finite character orthogonality on the odd residues shows why its kernel is exactly [(s/2)1_(s|d)−1] on even differences: it is the sum of the primitive conductors above parity. In the original U support, B and w are odd.

### 2.2 Why this is not the unshifted sign

The unshifted coefficient in this signed statistic is (s/2−1)/h, of order N^(−.098). Arbitrary fixed log savings in the full statistic do not give a saving after dividing by this polynomially small coefficient. More fundamentally the even shifts outside zero carry their own actual true coefficients. For example the formal signed profile D(d)=cH constant on the tested band gives exactly zero in this comparison when h is a multiple of s: both triangular residue sums have equal total mass. No assertion is made that such a profile occurs arithmetically. It illustrates why these tests, even at multiple scales inside that band, do not isolate the zero defect.

### 2.3 A concrete missing joint covariance estimate

One may center the true right coefficient by its triangular average over multiples of s on these same rows:
    M_(s,h)c_Q(w)=(s/(2h)) sum_{s|d} K_h(d)c_Q(w+d).
The ordinary parity average (1/h) sum_{d even} K_h(d)c_Q(w+d) has the same signed physical total up to O_J(H L^(-J)), by the result above. This parity average may itself be replaced by the ordinary smooth rank density g_Q in the physical sum up to o(H). Here g_Q is the density per integer: the parity sum on odd samples corresponds to applying the same kernel to 2g_Q on odd integers, or to g_Q on the full continuous interval. Indeed, the ordinary true-product short-window estimate of the joint-zero checkpoint, applied in the same random-partition Jensen argument to the difference from its continuous density, gives arbitrary logarithmic squared error. The further difference between the triangular average of g_Q and g_Q has absolute sum O((h+1) BV(g_Q)) per Q, using bounded variation and keeping the hard interval. Multiplicity for fixed Q,w is bounded as above, and the total after summing Q is power-small since h is at most N^(.298+o(1)) and Q at most N^.510. The already proved ordinary mixed center estimate [U,g_Q]=o(H) on these actual rank cells therefore proves the assertion. This argument uses the original left model and radial weight.

For the actual ranks 2–7 test, define the genuine real sequence
    V_N(m)=sum_{original rows with AB=m}
             U(B) [c_Q(w)−M_(s,h)c_Q(w)].
Then sum_m V_N(m)=D(0)+o(H). The sequence is supported on odd m in the physical interval and is bounded by a fixed power of L: for fixed m and N−m each carrier has only boundedly many permissible polynomial prime labels. It is not a random or an independently modeled sequence.

Let n be the number of integers in the physical interval, and take an integer window K with N^ε≤K≤N^(1−ε), ε fixed. By applying Cauchy to the length-K consecutive sums of V_N and expanding their squares exactly,
    (n/(H² K²)) sum_{K/L^B<|a|<K, a even}
             (K−|a|) sum_m V_N(m)V_N(m+a)
       ≥ (|D(0)|/H−o(1))_+² − o(1). The positive part keeps the assertion valid without first assuming that D(0)/H is bounded.
For the proof the moving sums have support size at most n+K, and their total equals K times sum_m V_N(m). The omitted diagonal and very small shifts have absolute normalized cost O(L^C(1/K+L^(−B))) by the bounded coefficients and H at least a constant times N/L²; choose fixed B large. Odd shifts vanish identically. This uses only a moving-square lower bound, and it does not estimate the actual off-diagonal sum.

For example an upper bound on this **joint** off-diagonal covariance below 3.83161×10^(-13) by a fixed margin would give |D(0)|<.619×10^(-6)H and in particular the needed lower bound for the original ranks 2–7 test. No such upper bound is proved. The individual short-window means above only calibrate a removed model and do not control this two-location, same-target product.

These results leave the same genuine fixed-target signed bound open. The whole-phase upper is unchanged.
