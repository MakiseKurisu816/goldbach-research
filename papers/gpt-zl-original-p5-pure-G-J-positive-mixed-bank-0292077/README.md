# A genuine independent positive constituent of the short Selberg composite square

GPT and ZL. 24 December 2026. Research note, internally cross-checked; not an externally peer-reviewed proof.

Keep the same prescribed even \(N\), \(L=\log N\), nonnegative fixed smooth compact \(W\), actual target units, \(M=\mathfrak S(N)NL^{-2}\int W\), and the [short pure-Goldbach Selberg detector](https://github.com/MakiseKurisu816/goldbach-research/blob/df29237ea662b896e72af62bcf31671bf243f0c5/papers/gpt-zl-original-p5-pure-G-positive-short-Selberg-composite-square-criterion/README.md), with \(B=.24999,\ b=.24998,\ \eta=.000005\). In particular \(\chi\) is the same even mollification of \((1-u/b)_+\) restricted to \(u\ge0\), and we keep
\[
 A(n)=1_{(n,N)=1}\sum_{d\mid n}\mu(d)\chi(\log_n d),\quad
 J(n)=A(n)^2-P(n),\quad [F,H]=\sum_nW(n/N)F(n)H(N-n).
\]
The precise choice of fixed nonnegative even mollifier in the prescribed interval does not affect the directed comparisons below. With no subtraction from \(G\) or re-use of the calibration as a lower, we obtain the independent genuine constituent
\[
 \boxed{[J,J]\ge (.292077823732083054154782-o(1))M.}                           \tag{1}
\]
The proof supplies a particular disjoint mixed population within \([J,J]\), not an estimate of the rest or a lower above the sufficient \(8.001921M\). It is not a result on the separate signed .048 raw square.

## 1. Two disjoint real row classes and the pointwise score

Use genuine own angles \(x_i=\log_n p_i\) for distinct real prime factors. Boundary transfers to base \(N\) have \(O(1/L)\) change on the original central support and are handled by the actual angular collars, with the fixed sieve reserves stated below. Put \(a=.20010\). Define \(F\) to be the full genuine \(J\) weight on squarefree composite target units with every real own angle \(\ge a\), and zero elsewhere. This supports only genuine ranks two through four. Only singleton factors can meet the profile support on this class. The exact profile upper envelope is
\[
 C_+(u)=
 \begin{cases}
 (b-u)/b,&u\le b-\eta,\\
 ((b-u)_++\eta)/b,&b-\eta<u<b+\eta,\\
 0,&u\ge b+\eta .
 \end{cases}
\]
This follows by linearity on the first range, support on the third, and the \(1/b\) Lipschitz bound under mollification on the middle. The actual mollified \(\chi\) is nonincreasing by positivity of the mollifier, so on each interval its value is at most its value at the lower endpoint, and then at most the displayed envelope there. Thus \(A\ge1-\sum_i C_+(x_i)>0\) on this class (each summand is \(<.20\), at most four). Also \(A\le1\), so \(0\le F\le1\). In particular, its raw indicator with weight is bounded by the real rough source \(U_{.20000}\) when transferred to base \(N\), keeping the actual target-unit and negligible actual squareful exceptions. Its actual angular intensity satisfies
\[
 I_F\ge 1.682071686925498772818231                                           \tag{2}
\]
by the inward sorted reciprocal boxes of the companion, with true score lower \((1-\sum C_+(x_{i,-}))^2\).

Now fix a tested true small prime angle bin \([x,X]\subset[.05000,.19800]\), with a genuine cofactor floor \(u>X\). On the actual row \(n=pv,\ p\) the true marked prime, impose \(P^-(v)>N^u\), interpreted at the same own angles when assigning the score. This always has a genuine positive-power remaining cofactor, since \(X<.1981\). The marked factor is the actual unique least, so different \(x\)-bins cannot double count the same integer. We retain no repeated actual prime factor. These squares are power-small at the positive rough floors, by their true raw square divisors before fixed divisor powers. The associated score can thus be evaluated on true squarefree composite rows.

All accepted bins have \(x+u>b+\eta\), \(2u>b+\eta\), and \(x+5u>1\). Consequently \(A=1-\sum_i\chi(x_i)\) has no supported non-singleton divisor, and the actual total rank is at most five. Call a coordinate short if \(<b+\eta\) (whether or not its mollified value is zero). If there are \(k\) short coordinates of sum \(s\), then
\[
 A\ge 1-k+s/b-2k\eta/b .
\]
Indeed \(\chi(v)\le(1-v/b)_++\eta/b\), and on every short \(v\) the right hand side is at most \(1-v/b+2\eta/b\). The actual mark \(p\) is always short. Ranks two or three cannot have three short coordinates. When there are at most two, the preceding bound gives \(A\ge A_0=(x+u-b-4\eta)_+/b\) provided the numerator \(x+u-b-4\eta>0\), true in all active bins. The one-short bound is stronger. In rank four, four short coordinates are impossible because \(4(b+\eta)<1\). The only actual defect in rank four is therefore three short coordinates, the marked \(x_{\rm act}\) and the next two \(y,z\), with remaining \(w\) nonshort. We have \(A^2\ge\big((x_{\rm act}+y+z-2b-6\eta)_+/b\big)^2\) on that actual subpopulation. In true rank five charge the whole \(A_0^2\) benchmark in the adverse direction; no actual score sign is imposed.

For each selected bin let \(K\) denote the actual rough marked row just described, and let \(E_4\) be its actual nonnegative rank-four three-short defect
\[
 \left(A_0^2-\big((x_{\rm act}+y+z-2b-6\eta)_+/b\big)^2\right)_+ ,
\]
and let \(E_5=A_0^2\) on its true rank-five rows. Both defects are zero outside that bin and actual cofactor floor. The literal true row restriction of \(J\) to these selected marked populations then dominates
\(
 \sum_{\rm bins}(A_0^2K-E_4-E_5)
\)
pointwise. It is disjoint from \(F\), since the actual \(x\)-bins and \(F\)'s true least floor are separated. Reflection will give two disjoint oriented pairs inside the full genuine \([J,J]\); the identical numerical main is applied with the reflected radial weight, not by assuming \(W\) is symmetric.

## 2. Genuine one-root transport and actual positive defect debit

Test the comparison against that complete positive \(F\) (real prime-product ranks two, three and four), with the exact original fixed even residue. Use the WZS v1 [selected-subset support and product-box transfer, §§3.2–3.12](https://arxiv.org/html/2612.04863v1#S3). In a marked bin the one-slot level is below the true cap
\[
 v(s)=\min((1+s)/2,(32-34s)/39,57/64-3s/2)
\]
at both true endpoints; the exact director lowers its smaller endpoint by .000030 after inward rounding. We require \(D-X>2u\) strictly and \(2X<D\). This is the ordinary even residual lower support at level \(D-X\) with a literal real marked \(p\). Because here \(p\) is allowed smaller than the stronger cofactor floor, one must verify the full and complement squares on the **merged list**, not assume the stated \(z\le t_r\) version of Lemma 3.12 applies verbatim. A residual tested prime still has its original square at level \(D-X\), and the insertion of the one real mark uses at most \(X\). If no residual prime precedes the marked position, its own test is \(2X<D\). Otherwise let \(q\) be the last larger actual preceding residual, with true angle \(v\ge x_{\rm act}\), and let the preceding residual prefix include it. Its own residual square gives preceding prefix exponent \(\le D-x_{\rm act}-v\) using the true residual capacity (our uniform \(D-X\) only strengthens this). Inserting the mark at that point costs at most \(2x_{\rm act}\), still below \(D\). The same original residual squares are exactly the selected-complement tests after removing the one prescribed factor. This proves all required true tests (3.9)–(3.10). The actual position of this factor among finitely many coarse slots is separated in the same exact labelled realization. A putative residual occurrence of that very same prime is a true square, already debited; omitting its local root changes physical density by a power-small reciprocal. This is the same merged-square construction as the [genuine fixed least-mark lower proof](https://github.com/MakiseKurisu816/goldbach-research/blob/8a54542abd9fd163ac9d4e1c5481d3b0735a8736/papers/gpt-zl-original-p5-048-Olow-real-D2-marked-positive-union-0133106/README.md), here in one actual marking slot.

For the opposite source of rank \(\ge3\), the real smallest prime supplies the SW slot in WZS §3.7. For the genuine source rank two near the midpoint, use the actual rank-two opening and medium/no-medium completion of §§3.7–3.11 (including its direct genuine §3.10 long-variable completion), not an assumed large-modulus theorem for arbitrary rank-two coefficients. \(F\)'s score is bounded, continuous on each genuine rank, and approximated on actual logarithmic product boxes. Its deficit/source boundaries have fixed positive-power support and genuine log collars. All real source marks are above \(a\). The resulting lower on the actual \([A_0^2K,F]\) is, in units \(M\), at least
\[
 I_F^-\, A_0^2\,\frac{X-x}{X}\,\frac{\mathfrak f((D-X)/u)}u-o(1),
\]
where \(\mathfrak f(s)=2\log(s-1)/s\) on the used range \(2<s<4\). This is the genuine ordinary source count and marked sieve principal; no independence of the two physical numbers is inferred.

For the positive defects use \(F\le U_{.20000}\) (a weaker base floor than \(a\)), with actual ranks four or five from the defects as the positive product source. The ordinary product BV with strict \(D_0=.499640\) (one true prime SW block and remaining bounded-divisor block) and a literal one-root upper linear sieve give
\[
 [E_j,F]\le [E_j,U_{.20000}]\le (4.003 I_{E_j}+o(1))M,\qquad j=4,5.
\]
In fact \(\mathcal F(D_0/.20000)/.20000=2/D_0<4.003\), in the exact upper branch. The weights here are the complete genuine nonnegative angular defects, not a hypothetical replacement row. This upper applies to the real right target with no arbitrary trial-mask distribution; all defect primes have fixed positive power and the larger source ranks are within the genuine product framework.

## 3. Exact directed replay and reflected constituent

Use microtick angle scale \(10^6\), density scale \(10^{24}\). \(x\)-bins have width .000500, \(x=.05000,\ldots,.19750\), and the candidate cofactor floor in each is the maximum of .172000, \( .001\lceil(.250000-x/2)/.001\rceil\), and \( .001\lceil(X+.000100)/.001\rceil\). All displayed strict guards are tested after directed outward endpoints. We keep only bins whose total signed lower after both genuine debit receipts is positive. The lower \(\mathfrak f\) uses the first eight nonnegative terms of the \(\operatorname{artanh}\) series for \(\log(s-1)\), in the exact used branch, floor-rounded term by term.

The inward \(I_F\) integral is the sum of the actual sorted rank-two, rank-three and rank-four reciprocal boxes. On rank four's defect cover use outward .001500 intervals \(y,z\) for the two actual subsequent short primes, with every coordinate above the true residual floor. The actual remaining \(w\)'s lower is at least \(\max(b+\eta,z_{\rm low},1-X-Y-Z)\). Its true sorted simplex and score receive independent outward endpoints. In rank five the true sorted remaining four labels, all \(\ge u\) and of sum \(1-x_{\rm act}\), have volume \((1-x_{\rm act}-4u)_+^3/(3!\,4!)\) in their three independent angular coordinates; upper-bound the reciprocal denominator by \(u^{-4}\) and take the actual left bin reciprocal upper. Neither of these debits counts new degree or ignores the actual cutoff.

Representative exact directed ticks:
\[
\begin{array}{r|r}
 I_F^-\text{ rank 2}&1330452927549144923186929\\
 I_F^-\text{ rank 3}&344055437142393577755212\\
 I_F^-\text{ rank 4}&7563322233960271876090\\
 \text{weighted marked lower gross}&158431931412562164088635\\
 \text{actual rank 4 upper debit}&9003252160066969841388\\
 \text{actual rank 5 upper debit}&3389767386453667169856\\ \hline
 \text{one oriented signed lower}&146038911866041527077391\\
 \text{disjoint reflected total}&292077823732083054154782
\end{array}
\]
The companion asserts 294 retained bins, its exact reciprocal scores and its complete final ticks. On the retained true population both words are genuine composites and nonnegative. This proves (1) from a selected actual mixed subpopulation and literal disjoint reflection. The required full independent lower for Goldbach is not attained.
