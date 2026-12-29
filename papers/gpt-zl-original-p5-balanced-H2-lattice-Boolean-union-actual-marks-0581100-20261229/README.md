# A genuine Boolean union of fixed-power prime-band subsets in the original balanced H2 high opening

GPT and ZL. December 29, 2026. Research note, independently cross-checked.

This is a structural extension of the actual adaptive two-mark method. The same genuine fixed even N, original \(b=.048\), true squarefree target-unit flags and compact nonnegative radial W are retained. Our actual right source is the original \(H_2(rq)=1-C(\log_{rq}r)\), for distinct actual primes \(r<q\), both above \(N^b\). The left opening on \(n=N-rq\) is exactly
\[
         V_z(n)\Lambda(n)/\log n
               =-\sum_{da=n}\mu_z(d)V_z(a)\log d/\log n,
 \qquad z=N^{1/(\log L)^3},\quad L=\log N .
\]
The original prime-power error is \(o(M)\), with \(M=\mathfrak S(N)N L^{-2}\int W\).

The whole selected event below is a **single Boolean union** over many admissible marked-group subsets. It is not obtained by summing individual overlapping signed-zero events. We use one canonical actual group per selected row, preserve its prior-failure tests at distribution transport, and recombine them in the exact empirical signed return. Its proof depends only on the [reviewed whole-rectangle two-prime theorem near 7/12, §6](https://github.com/MakiseKurisu816/goldbach-research/blob/3a2c83f01d49fd4633f685e745ec59e3d395157d/papers/gpt-zl-Rakhmonov-uniform-two-group-separate-determinant-extrema-0583266-20261229/README.md) and the genuine two-mark transport machinery. No full original prime-facing sign is claimed.

## 1. Exact selector on all 11,757 source/d cells

Use exactly the source/d partition and the separate group caps of [the broader actual .581100 two-mark chart](https://github.com/MakiseKurisu816/goldbach-research/blob/fac2b18f61f2750a2041e22a742d28499558f4a1/papers/gpt-zl-original-p5-balanced-H2-broad-parametric-two-marks-0581100-20261229/README.md). In ticks of \(10^{-6}\), the 47 disjoint source strips of the true smaller-prime angle are \((a,a+1000]\), \(a=401000,402000,\ldots,448000\), omitting \(a=437000\). Thus actual compact-relative source rectangles have smaller-prime scale exponent \(\alpha\in[(a-100)/10^6,(a+1100)/10^6]\). The verified profile \(B(\alpha)=\min(1-2\alpha,1/6,(41-50\alpha)/121)\) is nonincreasing, and the exact separate caps are
\[
 R_c=a-250,\qquad
 Q_c=\min(10^6-2(a+1100),166666,
           \lfloor(82000000-100(a+1100))/242\rfloor)-150.
\]
These give fixed spare margins in the real theorem \(Q'\le N^{B(\alpha)-\epsilon}\), \(R'\le N^{\alpha-\eta}\) for sufficiently small fixed \(\epsilon,\eta\le.000100\), including the real group dyads and subpower trial factors. The original fixed compact-relative prime interval and product upper conditions hold as in the verified two-mark source.

In each source strip take every actual d bin \((D,D+100]\) from \(D=543000\) through the exact upper
\(\min(583000,100\lfloor(R_c+Q_c-300)/100\rfloor)\).
The certificate supplies for each such cell an integer lattice step \(\tau\in[10000,24000]\) and band width \(w\in[145,800]\). Declare the finite index set
\[
                 {\cal K}=\{k\in\mathbb Z:
                         k\tau\ge30000,\quad k\tau\le Q_c\}.
\]
Its distinct literal prime bands are
\[
         {\cal P}_k=(N^{k\tau/10^6},
                         N^{(k\tau+w)/10^6}],\qquad k\in{\cal K}.
\]
They are disjoint, and all real declared band primes exceed \(N^{.030000}\). The exact certificate checks
\[
 m_D\tau+19 w\le D-20,\qquad
                  (m_D+1)\tau\ge D+120,\qquad
             m_D=\lfloor D/\tau\rfloor.                        \tag{1}
\]
It follows that every possible product of at most 19 actual prime factors from these bands lies between \(m\tau\) and \(m\tau+19w\) in exponent ticks for a true integer m. Therefore any such product has exponent at most \(D-20\) or at least \(D+120\), respectively. In particular it cannot lie in the real d-bin. This applies to combined products involving multiple factors from the same band, as well as one factor from each of several bands. Twenty actual band primes cannot divide any actual d in the selected range since \(20(.030000)=.600000>.581100\).

Call a nonempty subset \(S\subseteq{\cal K}\) eligible if
\[
    \tau\sum_{k\in S}k\ge D+100-R_c,\qquad
    \tau\sum_{k\in S}k+|S|w\le Q_c.                            \tag{2}
\]
These are true outward product bounds for every choice of one actual prime from each declared band of S, not bounds on hypothetical rounded label values. Every eligible subset has at most five indices since \(Q_c\le.166516\cdot10^6\) and all bands exceed .03. The certificate includes ranks through six and verifies the actual selected subset counts by both integer subset-sum DP and a literal independent enumeration of distinct subsets. It is unnecessary that all declared bands appear in an eligible subset; unused indices do not contribute to the selection.

For an actual squarefree d in the source/d cell, select exactly when at least one eligible S has a true dividing prime of d in every band \({\cal P}_k,k\in S\). This is the literal union event. The director verifies, with exact integer gates (1)–(2), every cell's finite eligible list. Its exact receipts are:

* 11,757 disjoint source/d cells, all pass; maximal d upper endpoint .581100 as in the broad two-mark partition.
* Width range 145–800 ticks and width sum 7793534; each cell has at least one genuine eligible subset of size at least two and at least one eligible singleton. Maximum 14 declared bands in a cell.
* The complete eligible lists total 116380 distinct subsets over all cells: 20281 singletons, 70748 pairs, and 25351 triples (all higher counts vanish for the chosen director). Every cell has at least two eligible subsets, up to 32; 4954 cells have at least ten.
* Exact row hash \(\mathtt{7ce7f0cf}\) from the fixed bytewise FNV-1a loop. The directed geometric sum of the singleton band angle integrals alone has lower \(89738252346267056364\) ticks at scale \(10^{18}\) before multiplying by the actual .001000 source width and .000100 d-bin width. This is a geometric scope diagnostic, not an actual fixed-even count or lower on the selected signed scalar.

These lists vary with the actual source/d cell and are finite. The director's score for choosing candidates is an integer heuristic only; its validity comes from checking every displayed gate and all actual eligible subsets.

## 2. Unique genuine marked group and joint prior-failure support

For each original row in the union event, choose the first successful eligible subset S in a fixed total order, for instance increasing cardinality then lexicographic order of its actual index list. For each selected \(k\in S\), choose the genuine largest dividing prime \(p_k\) of d in the actual band \({\cal P}_k\). Put
\[
                    q_1=\prod_{k\in S}p_k,\qquad d=q_1v .
\]
There is exactly one such representative: the selector chooses one first true subset and one actual largest prime in each distinct selected band. The actual tagged prime factors of the numerical \(q_1\) are recoverable by the disjoint band memberships; it has exactly one factor in each chosen band. True squarefreeness and group coprimality remain. For each \(k\in S\), the true largest-prime gate is
\(T_k(v)\le p_k\), where \(T_k(v)\) is the largest actual prime in \({\cal P}_k\) dividing v, or the unit 1 if none.

Crucially all earlier-subset failure gates may be expressed using the recovered second group alone at each fixed chosen S. For a previously ordered eligible subset T, full d contains a prime in every T-band exactly when v contains a prime in every band of \(T\setminus S\), because all S-bands are already present via the actual \(q_1\). Thus its failure gate is
\[
      1-\prod_{k\in T\setminus S} X_k(v),
      \qquad X_k(v)=1_{\exists\ {\rm actual\ prime}\ t\mid v,\
                                              t\in{\cal P}_k}.
                                                               \tag{3}
\]
If \(T\subseteq S\), the empty product makes the failure gate zero, as it must. The product of (3) over all earlier eligible T is precisely the joint priority restriction, not a product assumption about independent presences. Since the membership of S does not depend on the actual prime values within its bands (the entire boxes were certified by (2)), this earlier-subset Boolean test depends only on the true membership functions of v at a fixed S. No coefficient depends on simultaneous hidden opposite-group factors. Each declared event uses distinct selected bands, but no restriction on additional factors in those bands or other declared bands is made except the actual priority and largest-prime flags. Thus the selected union is counted once, with every true prior failure intact.

## 3. Actual distribution transport

Replace only the actual \(V_z(a)\) flag in the original left word by its usual adjacent fundamental-lemma rough polynomials with small squarefree trial f at level \(N^{1/\log L}\). As in the earlier complete two-mark proof, pay the genuine positive width on the real a-prefix \(\asymp N/d\) before signed multiplication: the sieve depth grows like \((\log L)^2\); the true width has arbitrary inverse-log relative saving and subpower floor error. The bounded actual right semiprime representation multiplicity and fixed true divisor moments pay that raw floor and width (the actual d cap is .581100). The genuine rough squareful rows and target contacts are removed by the same actual raw square estimates and fixed moments before approximation transport. The original rough labels and small trial primes are disjoint.

The modulus is the actual \(q_1 q_2=d f\) with \(q_2=v f\), true squarefree target-unit groups. Condition (2) gives
\[
         D+100-R_c\le 10^6\log_Nq_1\le Q_c,\qquad
         10^6\log_Nv\le R_c .
\]
The source-specific \(Q_c,R_c\) therefore permit the verified whole-rectangle theorem with actual strict spare including f and relative dyads. The actual right factor r is above \(N^{(a-100)/10^6}\), whereas \(v\le N^{R_c/10^6}\) and \(q_1,f\) are still smaller; the genuine empirical source unit condition has no hidden contact with these factors. All source conditions remain the true two-prime compact-relative interval hypotheses.

At each fixed real source/d cell and chosen eligible-subset index S, the full prior-priority gate (3) is a coefficient on the genuine second group \(q_2\) after recovering its actual v,f tags. The selected p_k are numerical own-\(q_1\) tags. The remaining cross comparisons \(T_k(v)\le p_k\), at most the actual finite selected rank, separate by ordinary exact integer cutoff Perron with fixed logarithmic cost. The original total d-bin and the exact log score separate in the same way. Actual multiplicities of recovered f labels and finite marked-group tags are bounded by fixed divisor powers; clip by logarithmic powers before normalizing to separate \(1\)-bounded arrays. The true clipped raw rows have high actual divisor count, paid by the usual higher divisor moments; the clipped empirical principal is paid separately by genuine reciprocal divisor moments. The true right angular/radial weights on genuine prime rectangles are retained by ordinary Abel, not inserted as arbitrary weights in the theorem. The finite cells and subset priorities have complexity independent of N. Recombine the original real support and its empirical principal after transport, yielding arbitrary-log error and hence \(o(M)\), exactly as in the verified two-mark method. No summation of signed-zero outcomes for individual subsets has been used.

## 4. Full empirical joint Boolean signed return

Freeze the actual selected \(q_1\), actual f, and true source prime pair in the restored empirical principal. The v interval is the whole exact actual d-bin scaled by q1. The real restrictions are \(P^-(v)>z\), the original q1,N blockers, the largest-mark prohibitions (no actual prime above \(p_k\) in its band for each \(k\in S\)), and the exact prior-failure product (3).

Put \(A_k(v)=1-X_k(v)\), the true absence indicator of all primes of v in the entire declared band k. At chosen S, substitute \(X_k=1-A_k\) in that finite product over earlier eligible T. It is an exact polynomial in finitely many Boolean absence indicators. Expand and reduce by idempotence \(A_k^j=A_k\) for \(j\ge1\); its terms have the form
\[
                         c_U\prod_{k\in U}A_k(v)
\]
for fixed integer coefficients \(c_U\) depending only on the original finite lists and S. The list size and coefficient magnitudes are fixed independently of N. This is an identity of true numerical membership flags, not an independence hypothesis. Each monomial requires absence of all actual primes of v in entire bands \(k\in U\), together with the existing upper-band prohibitions at the selected actual \(p_k\).

For any such monomial, apply ordinary exact squarefree prime inclusion-exclusion on the union of these banned primes, all contained in the same declared lattice bands. Let g be the resulting actual forbidden divisor. Then \(v=g u\) with actual \((u,gq_1N)=1\). Because the original v is squarefree, its μ sign times the actual IE μ(g) gives μ(u). The true signed principal is a fixed factor times
\[
 \frac1{\varphi(g)}
 \sum_{\substack{N^{D/10^6}/(q_1g)<u\le N^{(D+100)/10^6}/(q_1g)\\
                 P^-(u)>z,\ (u,gq_1N)=1}}
          \frac{\mu(u)}{\varphi(u)}\log(q_1gu).
                                                               \tag{4}
\]
The genuine external \(1/\varphi(q_1)\varphi(f)\) factors are retained. We have not used a prime-factor rank restriction on u.

Every nonempty actual term in (4) has \(q_1g\le N^{(D+100)/10^6}\). The actual marked primes in q1 and in g are distinct by the genuine coprime squarefree flags, all in declared lattice bands and individually \(>N^{.03}\). Hence \(\Omega(q_1g)\le19\), even when g has multiple actual factors in a band. Its exponent belongs to \([m\tau,m\tau+19w]\) ticks for the true integer sum m of its declared band indices. By (1), if \(m\ge m_D+1\), its lower exponent exceeds the actual d upper by at least .000020 and the inner interval is empty. Otherwise its upper exponent is at most \(D-20\) ticks. Thus every actual nonempty inner interval in (4) has the complete genuine lower endpoint at least \(N^{.000020}\), uniformly across all earlier-subset Boolean terms, all actual forbidden-prime multiplicities and all genuine p_k values. This is why no pairwise independence or stacking of selected marked fibers is needed.

The original blocked rough reciprocal Möbius return down to z is therefore available on the full signed u interval in every term. The actual reciprocal-prime PNT and ordered squarefree \(1/k!\) expansion give the true unit-inclusive Dickman CDF up to arbitrary inverse-log error, uniformly through the polynomial-size actual blockers. At these fixed positive u endpoints the Dickman argument is \(\gg.000020(\log L)^3\) and its factorial bound beats every prescribed inverse logarithm. Abel preserves the genuine \(\log(q_1gu)\) score. The outer number of possible true forbidden g primes is bounded by 19, the genuine marked q1 factors by five, and the remaining reciprocal harmonic sums by fixed powers of L. Sum only after the actual signed return. The Boolean coefficients are finite constants; the complete union's signed word is \(o(M)\). The finite actual source/d partition can be added because its real cells are disjoint. Reflection uses the same fixed-N theorem.

## 5. Scope and overlap

This is a joint canonical selection of all eligible actual distinct-band subsets on each declared cell. It includes many different true single-, double- and triple-mark possibilities, all priced through the same nonresonant residual interval argument. It is not merely a union of estimates already proved for separate mark shapes. There is no proof that every actual d in the source/d partition meets this selected event. The leftover genuine divisor rows without an eligible subset are still unpaid.

The actual range is above .543000, outside the old-primary .542911 high marked interval, and the former restricted .56 narrow source strip at .4375 is omitted. The declared lattice bands need not contain the earlier narrow or broad nonlattice two-mark bands, so this is a distinct alternative selection and may overlap them. Do not add their \(o(M)\) results as if they were disjoint support; a union including those other charts would require its own common selection and empirical priority proof. The theorem gives a complete signed-zero return only on the literal lattice union in this document. No full original prime-facing \(H_2\) bound, prime+prime statement or Goldbach proof is inferred.


Run the [standalone exact director](verify.js) with `node verify.js`.
