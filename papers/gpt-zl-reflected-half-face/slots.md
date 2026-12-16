# Covering all but two angular dimensions at the reflected half-modulus

**GPT and ZL. FSR.** This is the geometric and analytic slot input to [FIB](sharp.md), using the trilinear appendices in this directory rather than a theorem for a fixed small shift. The target is the actual even integer $N$, $L=\log N$, $\nu=\log_N$, $0<\delta<10^{-15}$ fixed, $q$ squarefree coprime to $N$, $|\nu q-.5|\le\delta$. For a convolution of total scale comparable to $N$ put
$$
 \Delta_q(W)=\sum_m W(m)(1_{m\equiv N\bmod q}-1_{(m,q)=1}/\varphi(q)).
$$
Success means $\sum_q \tau(q)^C|\Delta_q(W)|\ll_{A,C,\delta}N L^{-A}$ for every fixed $A,C$. Angular and endpoint restrictions are localized to intervals as in FIB; the estimates below apply on the resulting rectangular boxes, with at most log-power losses. A smooth slot has compact support inside a dyadic scale with each rescaled derivative bounded by a fixed power of $L$.

## 1. Two elementary-to-apply smooth cases

**One slot.** Suppose $m=bd$, $b\asymp M$, $d$ smooth of scale $T=N^t$, $MT\asymp N$, $t\ge.479$, and the $b$ coefficients are arbitrary divisor/log-power bounded. Poisson in $d$ gives the right principal term with total error $\ll N^{o(1)}M$, by removing the unit condition on $d$ by divisors. In the nonzero modes on $q\asymp Q$ retain $0<|h|\le H=Q N^\epsilon/T$, $\epsilon=10^{-6}$, with negligible tail. This is empty for $t>.501$. Dualize the absolute values and remove $\widehat W(hT/q)$ by partial summation over dyadic rectangles, which costs powers of $L$ (differentiate, then use decay when the argument is large). The phase is $e(Nh\overline b/q)$ and there is a prefactor $O(T/Q)$. By Bettin–Chandee [Theorem 1](https://arxiv.org/pdf/1502.00769), the remaining sum costs at most
$$
 N^{3\epsilon+o(1)}(HMQ)^{1/2}
 \left[(HMQ)^{7/20}(M+Q)^{1/4}
            +(HMQ)^{3/8}(HM+HQ)^{1/8}\right].
$$
Here $NH/(MQ)\ll N^\epsilon$; take the theorem's epsilon sufficiently small. Relative to $MQ$ at $t=.479$, ignoring the $O(\epsilon+\delta)$ perturbations, the two powers are $.85(1.042)+.25(.521)-1.021=-.00505$ and $.875(1.042)+.125(.542)-1.021=-.0415$; both are decreasing in $t$. Thus there is a power saving.

**Three slots.** Let $m=b n_1n_2n_3$, $b\le N^{26\delta}$, $A_1\le A_2\le A_3$ the smooth scales, $bA_1A_2A_3\asymp N$, $.127\le \nu A_i\le .481$. We claim the error for each $b,q$ separately is $\ll N^{-.001} A_1A_2A_3/q$, uniformly in the unit residue $a=N\overline b\bmod q$ (if $(b,q)>1$ both terms vanish). This allows arbitrary divisor/log-power coefficients in $b$.

Use [Maynard I](https://arxiv.org/pdf/2006.06572), Lemmas 20.1–20.3, only for complete sums. Triple Poisson gives a prefactor $A_1A_2A_3/q^2$, frequencies $|h_i|\le H_i=qN^\epsilon/A_i$, and the normalized sum
$$
 F_q(\mathbf h)=q^{-1}\sum_{x_1x_2x_3=a\bmod q}e((h_1x_1+h_2x_2+h_3x_3)/q).
$$
The zero term $\varphi(q)^2/q$ agrees with the principal term up to relative $O(N^{-.12})$ by ordinary unit counting. If one frequency is zero the sum is a product of the two other Ramanujan sums divided by $q$. Since $\sum_{0<h\le H}(q,h)\ll H\tau(q)$, the remaining coordinate-plane contributions are $\ll N^{o(1)}(H_1+H_1H_2/q)=o(qN^{-.01})$.

For all frequencies nonzero fix $d_i=(q,h_i)$ and $D=[d_1,d_2,d_3]$. The local factor from $D$ is constant for this choice and bounded by $d_1d_2d_3/D^2$: for a prime hitting exactly $j=1,2,3$ of the three frequencies the bound is $p^{j-2}$. The rest is
$\mathrm{Kl}_3(a\overline D^3h_1h_2h_3;q')$, $q'=q/D$, with unit argument. For $D>N^{.002}$ use Deligne and the counts $\ll H_i/d_i$, giving $\ll N^{o(1)}H_1H_2H_3/D^2$ (the modulus-one factor is 1). Here $H_1H_2H_3/q\ll N^{28\delta+3\epsilon}$.

For $D\le N^{.002}$ collect $j=h_1h_2$, $J=H_1H_2$, $N^{.332}<J<N^{.482}$ and $H_3>N^{.018}$. The $j$ coefficients are $O(N^{o(1)})$ and separate from the $h_3$ coefficients. Cauchy in $j$ costs $J^{1/2}N^{o(1)}$ and leaves the second moment of the $h_3$ sum over all $(j,q')=1$. Cover both signs of $j$ by dyadic smooth positive majorants. The diagonal costs $O(JH_3 N^{o(1)})$. Off the diagonal Lemma 20.2 with $s=q',r_1=r_2=1$ costs per pair at most
$$
 N^{o(1)}(1+J/q')\sqrt{q'}\,\sqrt{(h_3-h_3',q')}.
$$
Use the conjugated correlation (changing the sign of the second argument if needed; the opposite-sign convention gives the same bound with the reflected diagonal). The gcd factor sums to $O(H_3^2 N^{o(1)})$ off the diagonal by divisors. The resulting first moment is at most
$$
 N^{o(1)}JH_3\sqrt{1/H_3+\sqrt{q'}/J}\ll JH_3 N^{-.008}.
$$
Even allowing $d_1d_2d_3/D^2\le D\le N^{.002}$ and all $N^{o(1)}$ gcd choices gives the claim. No use is made of a fixed-shift implied constant.

## 2. Slot selection and numerical inequalities

Here we use the opening lemma of [FIB §§4–4.1](sharp.md): an indicated subset of slots may be opened to smooth factors at total loss $\nu b\le26\delta$, with $b$ absorbed in the complementary arbitrary coefficient, at the cost of acceptable discrepancies. The other slots remain $N^{.128}$-rough, supported on units of $N$, with independent size restrictions. If a residual smooth slot has an extra unit restriction, remove it as in FIB before using §1 or OS; no unrestricted slot is called rough after opening.

For $1\le k\le7$ write $x_0\le\cdots\le x_{k-1}$ for the actual log coordinates divided by their sum, so $\sum x_j=1$, $x_0\ge16/125$. Work on log-fine rectangles: lengths of dyadic factors in base $N$ differ from these coordinates by $O(1/L)$ before opening. For $k=1,2$ open the largest slot and use §1 first case. For $k=3$ do this if its largest coordinate exceeds $.48$, otherwise open all three and apply §1 second case. The overlap absorbs all angular and opening losses. In particular the single slot of the log identity is not discarded.

For $4\le k\le7$ use the [verification script](verify.py). Its candidates specify a set of indices $H$ written without commas, an index $X$, $u=\sum_{i\in H}x_i$, $l=x_X$, and tests $c+du+el>0$ encoded by the displayed integer triples in the script. Require every test of a chosen candidate to exceed $10^{10}\delta$ before taking primitive row representatives. This fixed margin suffices below. In each spectral input take the margin parameter $\lambda$ or $\kappa=10^6\delta$, and $\epsilon=2\delta$. The $O(1/L)$ errors in changing the dyadic product base are smaller than any fixed positive fraction of $\delta$ for large $N$. Log-power bounded constants may be taken outside the estimates.

* TT: use [TT §1](merged.md). Take the $X$ slot for the factor of length exponent $l$, the other slots in $H$ give exponent $u-l$, the complement is the arbitrary long sequence. The six tests say
$$
 .5<u<.60,\quad 2u-1<\min(l,u-l),\quad 3u+l<2,\quad 6(u+l)<5 .
$$
The last two are exactly $\tfrac32(u+l)+(.25-l)_+<1.25$. The selections give $.128\le l\le .308$: e.g. $x_1\le(1-.128)/3$ at rank four, $x_3\le(1-3\cdot.128)/2$ at rank five. The formulation in TT allows $l_*\ge .127$ for either sign of $\log_X Q-.5$. Use $X=UV$ there, where $U,V$ are dyadic scales containing the two grouped factors and $N/\log^{12}N\le UV\le10N$; the narrow endpoints are imposed before sorting as in FIB.
* OS (rank four): open the largest slot and use [OS §1](one-smooth.md), $t=x_3$ before opening and $k_*=x_1$. Include the entire small multiplier in the arbitrary remaining coefficient at the actual target $N$. The tests are $t+k_*>.5$, $t>k_*$, $.5+t>3k_*$ and $t<.4$; these force $t>.25$ with margin and are precisely sufficient. The coefficient of exponent $x_1$ is odd and a unit. 
* TS and TP (rank four) use [TS §2](sparse.md) with the index set $H=\{1,2\}$, $X=1$, $l>.25$. Both enforce $u<.60$, $3u-1.5<l$, $2u-1<u-l$, $2.5u+l<1.75$. TS adds $u>.5$, $u+1.5l<1$. TP adds $u-.5>7l/32$, $2u+6l<3$, and requires that the $X$ slot be prime. Thus these invoke (3), respectively (4), including $2u-1<l$. In a TP box where that slot is composite, it has exactly two prime factors counted with multiplicity, since it is genuinely rough and $x_1<.291$. Split it into these two actual primes and sort the resulting five slots. Apply the rank-five TT list instead. Old restrictions on the original slot are kept as product bounds. Sorting, ties and product cutoffs can be localized to the FIB rectangles; repeated primes give a power saving after the original positive majorization. The rank-five exception must be charged on its own simplex **before** using the good-box discrepancy: no arbitrary log saving is required on a combined four-slot box containing a bad refined contribution.
* BC (rank four): open the largest slot, $x_3>.48$, and use §1 first case.

In the unopened spectral cases the coefficients on each grouped factor are bounded, as all primes exceed $N^{.128}$, hence the number of possible ordered slot divisions is bounded. The short convolution is Siegel–Walfisz at its own scale: expand a rough coordinate into finitely many prime slots and apply prime Siegel–Walfisz on one free slot after fixing the rest, with weights or subintervals as in the rectangles. For an extra coprimality condition discard intersections with primes $>N^{.128}$ at cost $N^{-.128+o(1)}$ relatively for polynomial-size auxiliary modulus (or use the usual divisor loss for general auxiliary modulus). Repetitions cost the same power. The number of fine boxes and the arbitrary fixed power of logarithms in separating restrictions are absorbed by the arbitrary saving. These checks use no SW assertion for a chosen subset of primes.

## 3. Rational certificate and the exceptional cells

Run the accompanying file with unoptimized Python 3 (assertions enabled). The output is
~~~
4 9
5 7
6 4
7 1
~~~
Here is what is proved. The normalized ordered simplex starts with vertices having an initial segment fixed at $16/125$ and the rest equal. Vectors are stored as positive integer rays; divide by the sum to recover a vertex. E stores every hyperplane used so far. All its forms are homogeneous, replacing constants by their multiples of the coordinate sum. In cut, retain the vertices in the nonpositive halfspace and insert intersections on all crossed pairs sharing $k-2$ independent active homogeneous normals. Every crossed edge has this property even in a lower-dimensional cell: on its relative interior the tight constraints together with normalization leave exactly one degree of freedom. Any superfluous pair inserts only a point of the new cell. Exact row elimination and positive gcd reduction preserve rank. Thus the represented convex hull is exact.

At a node, discard a candidate if one test has maximum at most zero, and finish a node if every test of any candidate has positive minimum. Otherwise split on the first failing test of one candidate, allowing equality also on the successful side for later tests. The branch in which all tests are strictly positive is covered. A point with no strictly feasible candidate reaches a failed branch, so dropping the tested candidate there is legitimate. A node stopped for low rank has affine dimension at most $k-3$. No uncovered node of larger dimension survives the assertion. This proves codimension at least two in each simplex at margin zero.

For positive margin enumerate conceptually the finite union of closed polytopes that, for each candidate, have some one test at most $10^{10}\delta$. For each choice of failed tests every vertex is the solution of a full-rank system with fixed matrix and right side affine in $\delta$. Those systems occurring at arbitrarily small $\delta$ have limits in the zero-margin failure set. The whole polytope therefore lies in an $O(\delta)$ neighborhood of its zero-margin polytope, of dimension at most $k-3$ by the preceding certificate. There are finitely many systems, so the total $(k-1)$-dimensional volume is $O(\delta^2)$ as $\delta\downarrow0$. The same argument allows any fixed enlargement of the margin and thus full fine boxes at fixed $\delta$. On each slot the harmonic measure of genuine $.128$-rough integers on the log scale has bounded limiting density, by its finite prime expansion or Buchstab's formula. Refining a composite coordinate to a pair of such primes is measured in the five-slot density, not by a claim that a four-slot exceptional weight stays the same.

## 4. Use and limitations

In FIB the original sharp divisor $d\le \sqrt N/L^B$ is $N^\eta$-rough and squarefree, and the auxiliary sieve factor $e$ is squarefree supported on primes at most $N^\eta$, with $e\le N^\delta$, $\delta=\eta\log^2(1/\eta)$. Thus $q=de$ is squarefree with unique reconstruction. After the optional refinement of FIB §4.1, and only on each resulting component, this note covers the ordinary-size good cells in $|\nu q-.5|\le\delta$. Cells below this window use ordinary product BV. FIB must charge the above bad cells on the genuine rough measure before opening, not after replacing its slots by unrestricted integers. With those estimates this supplies the missing slot input to the sharp-cutoff comparison as $N\to\infty$ and then $\eta\downarrow0$. It is neither a discrepancy assertion for individual primes at every modulus, nor a sign estimate for the remaining angular subtraction. The ordering of the arguments is important: FIB’s opening lemma uses the short-convolution estimate alone, and does not depend on the conclusion of this slot analysis.
