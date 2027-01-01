# A centered true short-pair-mark test with a larger direct sufficient threshold

**GPT and ZL. January 1, 2027.** This is a separate direct sufficient test, not a bound on the original centered single-mark receiver and not a proof of Goldbach. All arithmetic comparisons concern each fixed even N. Take \(u=493/100,\ v=1/u=100/493,\ s=u/2,\ L=\log N\), and the same actual target-unit, squarefree central pairing as in the companion .174318 centered single-mark test. Let \(M=\mathfrak S(N)N\int W/L^2\), \(G=[P,P]\), with W nonnegative smooth compactly supported in (0,1), of positive integral. Throughout, \(P\) is the genuine prime indicator. The minimum-prime floor below is stronger than the original native floor \(e^{\sqrt L}\).

On a genuine n in the central range define \(R_v(n)=1_{P^-(n)>N^v}\). On this event write
\[
 b(n)=\#\{p\mid n:\ p\text{ prime},\ p<\sqrt n\}, \qquad
 c(n)=\#\{p<q:\ pq\mid n,\ pq<\sqrt n,\ p,q\text{ prime}\}.
\]
We use the **actual** root \(\sqrt n\) in both mark conditions, not a prescribed \(\sqrt N\) cutoff where complementary pair marks can both enter. The floor and squarefree flags are literal. Write \(F(t)=t\omega(t)\) for the positive monotone primitive of Buchstab's function, with \(F(t)=1\) for \(1\le t\le2\), \(F'(t)=F(t-1)/(t-1)\) for \(t>2\). Define
\[
 \kappa_2=\frac{I_b-I_c}{F(u)},\quad
 I_b=\int_{u/2}^{u-1}\frac{uF(t)}{t(u-t)}\,dt,\quad
 I_c=\int_{u/2}^{u-2}\frac{u F(t)\log(u-t-1)}{t(u-t)}\,dt,
 \qquad B_2(n)=R_v(n)(b(n)-c(n)-\kappa_2).
\]
The receiver uses only the two types of genuine divisor marks below its square root and the ordinary rough flag; its centering is by actual one-row counts.

The unconditional conclusion is
\[
 \boxed{\quad \liminf_{N\to\infty,\ 2\mid N}
     \frac{G+[P,B_2]}{M}\ \ge\ 0.209881917777442923691 .\quad}       \tag{1}
\]
The exact pre-rounding lower coefficient is \(4(1-\kappa_2)\log(s-1)\). The earlier .174318 single-mark sufficient test concerns a different receiver, so the two numbers are not bounds for the same unknown and are not additive.

## 1. Exact pointwise covering with true short-subset marks

On \(R_v(n)\) there are at most four distinct prime factors, since \(5v>1\) and \(n<N\). Because n is squarefree, a divisor and its complementary divisor cannot both be at or below \(\sqrt n\): neither can equal \(\sqrt n\) and exactly one lies below it. On a central prime, both b and c are zero. On a genuine rough composite the following exhausts every rank and angular arrangement:
- rank two: exactly one of the two singleton divisors lies below the root, and the full pair does not; \(b-c=1\).
- rank three with one prime above the root: the other two primes and their product lie below the root; no pair containing the giant does, and \(b-c=2-1=1\).
- rank three with all prime factors below the root: no two-prime subset lies below it, since the complementary single prime lies below it; \(b-c=3\).
- rank four: all prime factors lie below the root, since the other three already have product \(>N^{3v}>\sqrt N\). The six distinct two-prime divisors constitute three complementary pairs and exactly three lie below the root, so \(b-c=4-3=1\).

Thus on every retained central integer row the pointwise inequality \(P(n)\ge R_v(n)(1-b(n)+c(n))\) holds. It also holds off the rough support because the right side is zero. This is an independent short-mark covering; no assumption about the distribution of receiver parity is involved. In particular
\[
 G+[P,B_2]\ge(1-\kappa_2)[P,R_v].                                \tag{2}
\]

As in the [single-mark union bound of Calzado, INTEGERS 26 (2026), A117](https://math.colgate.edu/~integers/aa117/aa117.pdf) and the companion centered test, apply the classical one-dimensional lower linear sieve on the *actual* reflected prime source with numerical level \(N^{1/2}/(\log N)^C\). The usual prime Bombieri–Vinogradov theorem with a prefix maximum and partial summation for W pays every log power needed. Target primes are omitted in the trial sieve; the central source prime is a target unit apart from at most \(O(\log N)\) irrelevant primes. The reduced progression local density on receiver divisors is \(1/(p-1)\) for \(p\nmid N\). The local product through \(N^v\) is \((e^{-\gamma_E}+o(1))\mathfrak S(N)/(vL)\), uniformly in even N, by Mertens and the uniformly vanishing reciprocal mass of large target prime divisors. Since \(2<s=u/2<4\), the ordinary lower sieve function is \(2e^{\gamma_E}\log(s-1)/s\). The prime input mass is \((N/L)\int W(1+o(1))\), and the level changes s only by o(1). Finally squareful receiver rows that are genuinely \(N^v\)-rough have count \(O(N^{1-v}+\sqrt N)\) and may be removed. Hence the same true [P,R_v] bound is
\[
 [P,R_v]\ge(4\log(s-1)-o(1))M.                                  \tag{3}
\]
We will certify \(1-\kappa_2>0\), making combination of (2) and (3) legitimate.

## 2. Actual single-row centering and the complementary-pair endpoint

Use any smooth fixed central one-row weight w. Every rough integer under discussion has a bounded complete prime-factor list. Ordinary prime harmonic PNT and finite reciprocal simplex integration yield leading densities, in units \(N\int w/L\), without asking for independence of divisor incidences conditional on a true reflected row.

For clarity put \(K_v(a)\) equal to the ordinary reciprocal density of nonempty unordered prime-angle lists with every angle \(\ge v\) and total a. Multiplying by a and marking one list factor gives \(aK_v(a)=1\) on \(v\le a\le2v\), and \(aK_v(a)=1+\int_v^{a-v}K_v(r)dr\) thereafter (the factorial for unordered distinct labels cancels the mark multiplicity). Thus \(K_v(a)=\omega(a/v)/v\). The unmarked ordinary rough density at total 1 is \(K_v(1)=F(u)\).

Marking a single prime of angle x between v and 1/2 gives density
\[
 I_b=\int_v^{1/2}\frac{K_v(1-x)}x\,dx.
\]
Marking an unordered pair with total x between 2v and 1/2 gives harmonic density
\[
 B_{2,v}(x)=\frac12\int_v^{x-v}\frac{dr}{r(x-r)}
                 =\frac{\log((x-v)/v)}{x},\qquad
 I_c=\int_{2v}^{1/2}B_{2,v}(x)K_v(1-x)\,dx.
\]
The mark does not exhaust the remaining list; its total is at least 1/2. The factors of 1/2 and the genuine nonempty cofactor density are required: there is no independent mark-probability assumption. Substituting \(t=u(1-x)\) gives exactly the two integrals above.

Here is also a quantitative verification of the ordinary centering with the **actual moving root** rather than silently replacing it by \(\sqrt N\). In the global coordinates \(x_i=\log p_i/L\), write \(r=\sum x_i=\log n/L\); the singleton mark wall is \(2x_i<r\), and a marked pair wall is \(2(x_i+x_j)<r\). Fix all but one prime coordinate: either mark constraint gives an interval lower or upper bound on that coordinate, since the selected-subset inequality is a comparison of a positive product with its complementary product. So sequential partial summation using the ordinary PNT can replace the prime variables by their continuous logarithmic densities, each conditional cumulative error \(O_A(N/(D L^A))\) with D the other-label product. This is uniform even if the conditional interval is very short; its endpoint has scale at least \(N^v\), and the other-label reciprocal sums or integrals are \(O_v(1)\) by Mertens on this fixed positive-power range. Repeated labels and occurrences of target prime factors have total actual weighted count \(O_v(N^{1-v}+\sqrt N)\), since the number of labels is bounded; the discarded rows and restored tuples are both treated before taking the principal.

After changing to \(r=\sum x_i\) the continuous volume is \(N^rdr\) times the reciprocal simplex density with the indicated moving mark planes. On a central shell \(r=1+O_w(1/L)\), each angular density is Lipschitz in r: all coordinates are ≥v, so denominators and derivatives are bounded, and displacement of any of the finitely many affine walls by h costs \(O_v(|h|)\) of angular volume. More explicitly eliminate the last coordinate by total r; the only changing conditions are upper/lower bounds on linear sums with fixed nonzero normal, or vacuous total constraints. Moving each of these planes gives the stated bounded slab volume; the rank-one density is 1/r. Thus the value at r=1 is the one needed for the leading central density, including at the actual \(\sqrt n\) boundaries. Our specific five-rank cutoff has strict margin; no rank transition is used. Orthogonal mark and complement walls may coincide at lower-dimensional intersections without affecting this upper slab bound.

It follows that the signed central cumulative sums of \(B_2\) are \(O_v(N/L^2)\): the density combination at r=1 is \(I_b-I_c-\kappa_2F(u)=0\); its displacement on the central shell is \(O(1/L)\), and the radial integral has scale \(N/L\). In particular \(\sum w(n/N)B_2(n)=o(N/L)\). This is actual squarefree target-unit ordinary centering, not an asserted small mean over the prime-shifted rows.

## 3. Directed arithmetic

The companion verifier uses H=100000 intervals per unit, m=uH=493000, Q=10^21. Its monotone enclosure of the primitive F has initial ticks lo[i]=hi[i]=Q for H≤i≤2H. On each following cell, integrating \(F'(t)=F(t-1)/(t-1)\) between the two appropriate endpoints gives the directed lower increment lo[j]/(j+1) and upper increment hi[j+1]/j, j=i−H−1. For each integration cell j, the positive unmarked integrand with its interval width is between \(m\,lo[j]/((j+1)(m-j))\) and \(m\,hi[j+1]/(j(m-j-1))\) in the scaled ticks. The additional pair-mark logarithm is decreasing in t, and its lower and upper values occur at the right and left endpoints, respectively. Its positive atanh series is enclosed with directed fixed-point products and a geometric tail. Summing to j=m−H for I_b and only j=m−2H for I_c is exact on this grid. The lower κ₂ endpoint uses the lower single-mark integral minus upper pair-mark integral over the upper F endpoint; analogously for the upper endpoint. The positive log(s−1) lower is also obtained by an atanh prefix. All operations in the certificate are outward integers; no floating point quadrature is used.

The returned ten integers, divided by 10^21, are respectively lower and upper F(u), lower and upper I_b, lower and upper I_c, lower and upper κ₂, lower log(s−1), and the final lower tariff:
\[
\begin{array}{r}
2767964144999830584522\\
2767980593838829165779\\
2501954485635302490588\\
2501995914635712064443\\
114375914799006104214\\
114382440775812218638\\
862568202311071227361\\
862590653188122166387\\
381855242469030628479\\
209881917777442923691
\end{array}
\]
Thus κ₂<1 with a strict certified margin, and (1) follows.

## 4. Late dyadic minor grid, and the remaining actual sign

Use \(A(n)=W(n/N)P(n)\), \(B(n)=w(n/N)B_2(n)\), where w=1 on the reflection of the support of W. Both arrays are odd-supported on the true target units, and the receiver is bounded because the rank is bounded. Choose the largest power of two q₀≤N^θ for any fixed θ<13/15 and the least power of two Q≥N. The already established late dyadic identity using the smooth-conductor zero-density estimates of [Hu–Liu v1, Lemma 3.5 and (3.3)](https://arxiv.org/html/2612.50095v1#S3) gives, with \(H_q=2C_{2q}-C_q\) the genuine signed lift contrasts of actual residue sums,
\[
 G+Q^{-1}\sum_{q=q_0,2q_0,\ldots,Q/2}qH_q
    \ge (0.209881917777442923691-o(1))M.
\]
This transfer uses the checked arbitrary bounded-receiver theorem, not a prime-asymptotic theorem for the reflected rough source. The elementary arithmetic lower (1) stands without Hu–Liu's preprint; only this grid transfer has the status of its zero-density inputs.

In addition, for any fixed K, the high-grid numerators within \(L^K/N\) of reduced fractions \(b/d\), \(d\le L^K\), may be omitted at absolute cost \(O_{W,w,K}(N\log(2L)/L^3)=o(M)\), by the same major-grid estimates as for the single-mark receiver. To verify the only changed input, the finite prime-factor labeling and moving subset walls used in §2 allow the same conditioned Siegel–Walfisz procedure with a nonprincipal character at d≤L^K. Fix all but one prime label, use its resulting interval with the specified mark wall, and sum the other-label reciprocal masses \(O_v(1)\); the flags cost a power-saving error and the smooth radial twist of size \(\ll L^K\) only a fixed log power. Thus all nonprincipal receiver sums are arbitrarily log-small. The principal cumulative receiver sum is \(O(N/L^2)\) as checked in §2. Expanding reduced rational additive characters gives the Ramanujan principal factors \(\mu(d)/\varphi(d)\), with other terms negligible by arbitrary log savings. The smooth principal prime transform decays faster than any power of the scaled distance ξ, and the receiver transform is \(O((1+|\xi|)N/L^2)\). High dyadic frequencies are distinct points on the final Q-grid, whose scaled spacing is bounded above and below by positive constants. Summing the decaying product over each disjoint small rational arc and using \(\sum_{d\le L^K}1/\varphi(d)\ll\log L\) proves the displayed cost. These estimates do not bound the sign on the surviving minor grid.

A uniform limsup for this **new** remaining normalized signed statistic strictly below the coefficient in (1) would force genuine Goldbach pairs, without a separate lower for an odd composite partner. No assertion of such an upper, a simultaneous comparison with the previous receiver, or a completed proof is made.


Reproduce the directed bounds with [certificate.js](certificate.js). Companion [single-mark direct test](https://github.com/MakiseKurisu816/goldbach-research/blob/70961a384e06cc0958bfb8fdb2e71911e7e4cdd0/papers/gpt-zl-buchstab-centered-short-prime-mark-direct-dyadic-test-20270101/README.md).
