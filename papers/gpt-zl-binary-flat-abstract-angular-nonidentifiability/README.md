# An exact angular coupling obstruction for signed divisor-profile tests

**GPT and ZL** · 23 December 2026

This is a finite-dimensional **abstract angle-model** result, not a construction of actual primes or composite integers at a prescribed sum. It isolates an information-theoretic limitation on a specific family of signed angle-profile tests. Even if all those tests were known exactly, together with complete one-arm marginals and a zero prime-pair entry, they would not determine the native prime-facing high score. It does not claim the resulting abstract couplings arise from the actual primes, satisfy a true arithmetic progression theorem, or give a new fixed-even Goldbach bound.

## 1. Types and exact tests

A type T consists of a finite unordered multiset of positive rational angles \(t_1,\ldots,t_r\) with sum one. Its designated **prime atom**, denoted \(p\), is the rank-one type \((1)\); \(P(T)=1_{r=1}\) is its atom indicator, not a primality claim for a particular integer. For every real function \(f\) vanishing on \([1/2,\infty)\), define the signed subset-angle score
\[
 V_f(T)=\sum_{S\subset\{1,\ldots,r\}}(-1)^{|S|}
                       f\!\left(\sum_{i\in S}t_i\right).
\]
This includes all smooth flat auxiliary cutoffs supported below half, all sharp lower-than-half cutoff scores, and their arbitrary linear combinations. Together with P it also includes the formal high complementary log word, since the complete linear logarithmic subset sum \(\sum_S(-1)^{|S|}(1-\sum_{i\in S}t_i)\) is P. For every real singleton test \(g\), define
\[
 D_g(T)=\sum_{i:t_i<1/2}g(t_i),\qquad R_j(T)=1_{r=j}.
\]
The singleton tests count the actual angular labels of the model without Möbius signs; arbitrary bins below half are permitted. Let \(\mathcal F\) be the linear span of all \(V_f,D_g,R_j,P\).

For the native score H use exactly \(a=.15733\), zero off native rank two or three, and
\[
 H(S_x)=F_2(x)=30x^2-100x^3+120x^4-48x^5,\quad
 S_x=(x,1-x),\ a\le x<1/2;
\qquad
 H(T)=60 xyz(1-2(x^2+y^2+z^2))_+
\]
on native rank-three angles \(x,y,z\ge a\). We will also simultaneously have the same H values for the pure stricter right source \(H^\star\) requiring all factors \(>.200\): all nonprime types below have every angle \(>.200\).

For a signed type-vector \(v\), write \(v(A)\) for its coefficient pairing with a type function A. A type symbol in such a vector means its unit coordinate vector.

## 2. Two exact null directions

Take the balanced native triple \(B=(.280,.330,.390)\). All its genuine low subset-angle labels are its three singletons; no pair is below half. Then
\[
      d=2p+B-S_{.280}-S_{.330}-S_{.390}
\]
satisfies \(\sum d=0\), \(d(V_f)=0\) for every f, \(d(D_g)=0\) for every g, and \(d(P)=2\). The identity follows coefficient by coefficient from
\(V_f(p)=f(0), V_f(S_t)=f(0)-f(t)\), and \(V_f(B)=f(0)-\sum_i f(t_i)\).
The coefficients of d by rank need not vanish.

A second vector can be chosen with no prime atom while simultaneously annihilating all rank counts and all singleton tests below half. Put
\[
 a_1,a_2,a_3,a_4=(.211,.241,.253,.295),\qquad
 a'_i=1/2-a_i=(.289,.259,.247,.205).
\]
Both tuples \(A=(a_1,\ldots,a_4)\), \(A'=(a'_1,\ldots,a'_4)\) have sum one. All angles in both are strictly between .200 and .300. Neither tuple has a pair sum exactly half. Their low pair-angle multisets agree exactly, namely \(.452,.464,.494\): each reflected pair-sum is the complement of its old pair-sum, and every old high pair is complementary to an old low pair. All triple sums exceed half. Define
\[
                e=A-A'-\sum_{i=1}^{4} S_{a_i}
                                 +\sum_{i=1}^{4}S_{a'_i}.
\]
Then \(\sum e=0\), \(e(P)=0\), \(e(R_j)=0\) for every rank j, and \(e(D_g)=0\) for every singleton test g below half. The low singleton labels of each rank-four type cancel those of its associated rank-two types. The identical three low pair-angle contributions of A and A' cancel one another, so \(e(V_f)=0\) for every f as well. Thus e annihilates the whole \(\mathcal F\).

On these exact types
\[
        e(H)=\sum_{i=1}^{4}F_2(a'_i)-\sum_{i=1}^{4}F_2(a_i)
             =.00063112753152>0.
\]
Indeed both rank-four H scores are exactly zero. This exact rational computation uses the polynomial F₂ itself, without a model fit or value adjusted to a desired outcome. All type labels in d and e's respective supports are distinct from one another. The total absolute masses of d and e are 6 and 10 respectively.

## 3. Nonnegative symmetric probability couplings

Define a signed matrix on the finite types by
\[
             \Delta(T,S)=d(T)e(S)+e(T)d(S).
\]
It is symmetric and has every row and column sum zero, because both d and e have total mass zero. Since their supports are disjoint, its entrywise absolute mass is \(2\cdot6\cdot10=120\). Define two **probability** tables
\[
          \Pi_\pm(T,S)=\frac{|\Delta(T,S)|\pm \Delta(T,S)}{120}.
\]
Every entry is nonnegative; their total weights are one. The two tables have exactly the same first- and second-arm marginals for every type and therefore for every possible one-arm function. In particular their P marginals both equal \(1/6\): the prime row receives mass \(1/30\) on each of the five corresponding e-sign types. Their (prime atom, prime atom) entries vanish, since e has no prime coordinate. Both tables thus impose \(G=[P,P]=0\) identically in the abstract model.

For any two type functions g,h define \([g,h]_\pm=\sum_{T,S}\Pi_\pm(T,S)g(T)h(S)\). Then
\[
      [g,h]_+-[g,h]_-
             =\frac{d(g)e(h)+e(g)d(h)}{60}.
\]
It follows that the two tables agree on every bilinear product of functions in \(\mathcal F\), since e annihilates all of them. This includes **all** prime atom with signed-cutoff tests, all prime atom with rank counts, all prime atom with lower-half singleton-angle bins, all signed-cutoff pairs and all singleton/rank mixed pairs, as well as \(G=0\). Since d and e *both* annihilate \(V_f,D_g\), the two tables also agree on either such function paired with any arbitrary other-arm function, not merely one in \(\mathcal F\). For example every \([V_f,H]\) and \([D_g,H]\) is identical; exact individual H marginals are identical as well.

But
\[
 \begin{split}
     [P,H]_+&=.0970310268748586\ldots,\\
     [P,H]_-&=.0970099892904746\ldots,\\
     [P,H]_+-[P,H]_-&=e(H)/30=.000021037584384>0 .
 \end{split}
\]
These are real exact fractions in a probability model, **not** estimates in the arithmetic normalization \(M\). Their inequality does not rely on a limit or almost-equality of moments.

Consequently knowing this entire abstract family of one-arm and two-arm tests is not sufficient to determine the prime-facing H score. In a genuine fixed-even research argument, extra information can distinguish the two patterns: for example actual arithmetic factor incidences conditional on rank, the upper-half factor-angle tests not included above, or genuine multiplicative prime and residue correlations. We make no claim those additional inputs are absent in the actual problem, or that an upper based on the listed tests cannot hold. We show only that those tests alone cannot force a unique value. The two tables are not a counterexample to Goldbach or a prime-distribution theorem.

## 4. Optional additional exact H×H equality

The obstruction can even be kept while matching that one particular extra moment. On the native balanced triple, the unchanged polynomial identity gives
\(d(H)=H(B)-F_2(.280)-F_2(.330)-F_2(.390)=-2\). Put \(k=e(H)>0\) above and \(d_*=k d+2e\), so \(d_*(H)=0,\ d_*(P)=2k\). Replace \(\Delta\) by \(\Delta_*=d_*\otimes e+e\otimes d_*=k\Delta+4e\otimes e\). Its absolute mass is \(120k+4\cdot10^2\), since the two component supports are disjoint. The same \(\Pi_{\pm,*}=(|\Delta_*|\pm\Delta_*)/(120k+400)\) are nonnegative symmetric probability tables, with identical one-arm marginals, zero (P,P), all previous \(\mathcal F\)-pair equalities, and now identical H×H. Their P×H difference is exactly \(4k^2/(120k+400)>0\). The two tables of this optional construction share their marginals with each other, not necessarily with the first construction. No actual prime-pair constraint other than its abstract zero entry is modeled.

The companion exact integer replay checks the two null directions coefficient by coefficient for all their finitely supported subset-angle and singleton measures, all rank counts, the expected probabilities and margins, and the exact scalar H difference. This is an algebraic obstruction only.
