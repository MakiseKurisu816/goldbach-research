# Original sharp half-score general rank-five/six signs and hard-.147 adverse debit

GPT and ZL · January 1, 2027 · Round 31.

This note treats the original fixed-even tail of [R30](fixed-even-fourier-source-tail-uniform-finite-rank-truncation-20270101.md), NOT the separate positive selected composite source. For its squarefree restored sharp-half score we prove the exact general rank-five/six adverse support, and an explicit actual adverse debit <.488 in prime-pair units on the restricted hard-.147 rank-five/six rows. It does not transfer this fixed hard floor to the original whole sum for free, bound the complete adverse bank, or prove Goldbach.

## 1. Original sharp coefficient and scope

For squarefree n in fixed central I=(uN,vN), write k=omega(n), a_i=log_n p_i, sum a_i=1, and s_B=sum_{i in B}a_i. The sharp-half coefficient is

    W_*(n)/log n = (-1)^k sum_{B:s_B<1/2} (-1)^|B| s_B.

No proper divisor has angle exactly 1/2, since n is squarefree. The general odd/even sharp parity identities, least-angle antichain/Lipschitz bound and genuine actual fixed-rank small-factor deletion are proved independently in [R31 sharp fixed-rank small-factor deletion](fixed-even-original-sharp-half-fixed-rank-small-factor-deletion-20270101.md). We use only the sharp profile formula here. That deletion does not establish a negligible debit at the fixed floor .147.

## 2. Exact general adverse rank-five and rank-six geometry

A genuine giant prime gives W_*=0 at ranks >=3, by the exact Boolean finite difference on the other factors. Suppose no giant. Let E be the graph of literal pairs with angle sum >1/2, A=|E|, and P the sum of their pair angles. Two such pairs cannot be disjoint, so E is a star or a triangle (or empty). In rank five the same subset count as in the earlier hard-.147 proof now holds for *all* no-giant profiles: singles short, short triples complementary to long pairs, and quadruples long. Therefore

    W_5/log n = A-3.

The triangle gives zero; the star has A<=4. Thus the negative support is exactly A<=2.

In rank six let T be the angle sum over the ten short triples, one from each complementary pair. Short pairs have angle sum 5-P, short quadruples correspond to E and have angle sum A-P, so

    W_6/log n=4+A-2P-T
      =-1+sum_{10 long triples}(angle-1/2)-2 sum_{E}(pair angle-1/2).

If E is a triangle, its three vertices have total angle S>3/4; the ten long triples are exactly the triangle and each of its three edges together with each of the three outside labels. The first deviation sum equals 4S-2, and the doubled pair sum equals 4S-3; the score is zero.

Otherwise choose x=max a_i (star center, also possible when E has zero or one edge) and r=1/2-x>0. Write the other five angles y_i, sum y_i=1/2+r. Every two-element set among the y_i gives a complementary triple pair with one side containing x. Its long deviation is |y_i+y_j-r|. The pair deviations sum is sum_i(y_i-r)_+. Elementary expansion of absolute values gives the exact formula

    W_6/log n = 2[r - sum_i(r-y_i)_+ + sum_{i<j}(r-y_i-y_j)_+].

Let l=5-A, the number of light y_i<=r; only they enter. For l=0 the bracket is r, for l=1 it is that light angle, and for l=2 it is max(0,y1+y2-r); all nonnegative. For l>=3 write z for the mean of the light angles divided by r. Convexity of (1-t)_+ on the pair sums gives bracket/r >= 1-l+lz+binom(l,2)(1-2z)_+ >= 1-l/2. Consequently

    (W_6/log n)_- <= (3-A)_+ (1/2-x).

Again the negative support requires A<=2; the penalty decreases toward the literal giant boundary. These formulas do not depend on a .147 floor.

## 3. Sharp leading-constant actual two-affine sieve upper

For fixed hard floor Y>0 and fixed rank k, freeze the ordered k-1 smaller literal primes, product M, and leave the largest actual prime r, angle x=log_N(N/M)+O(1/L)>=1/k+o(1). The true rows require both r and N-Mr prime with r in I/M, interval length |I|/M. Write X=N/M. Target-unit contact conditions remove any nonunit M (a common divisor would divide the central reflected prime). For the two forms let nu(p)=1 for p|MN and parity, 2 otherwise; set rho(p)=nu(p)/p, h(p)=rho(p)/(1-rho(p)), extending both squarefree multiplicatively, and G(z)=sum_{d<=z,squarefree}h(d).

For completeness the exact Selberg quadratic sum for weights supported on squarefree d<=z is Q=sum_{d,e}lambda_d lambda_e rho([d,e])=sum_s y_s²/h(s), where y_s=sum_{s|d}lambda_d rho(d). This follows by expanding rho((d,e))^{-1}=sum_{s|(d,e)}1/h(s). Taking y_s=mu(s)h(s)/G(z) gives lambda_1=1, Q=1/G(z), and inversion yields lambda_d=mu(d)prod_{p|d}(1-rho(p))^{-1}G_d(z/d)/G(z), with G_d restricted coprime to d. Thus |lambda_d|<=3^omega(d). For actual surviving primes the sieve square equals one, and the CRT remainder is O((sum_{d<=z}6^omega(d))²) << z²(log z)^10.

The Euler series of h on squarefree integers equals zeta(1+s)^2 H(s) with

    H_p(s)=(1-p^(-1-s))²(1+h(p)p^(-s)).
    H(0)=1/S_{M,N},

where S_{M,N} is the true two-form singular series, equal to S(N)prod_{p|M,p>2}(p-1)/(p-2). The absolute coefficient log moments of H of each fixed order j<=3 are bounded by (log log N)^C uniformly for M<=N: the first local coefficient is O(p^-2) except at p|MN where it is O(p^-1); other local coefficients are O(p^-2) or smaller. Split the bad primes at (log N)^2; use sum_{p|MN}log p<=2log N, Mertens below the split, and monotonicity of (log p)^(j-1)/p above. Convolving with tau(v)/v and its elementary harmonic .5(log y)^2+O(log y+1) now gives G(z)=.5(log z)^2/S_{M,N}+O(L(log L)^C) uniformly for fixed positive-power z, with relative o(1) since S_{M,N} <= (log L)^C. The omitted H tail is controlled with its absolute log moments and the same polynomial error.

Take z=X^(1/2-eps), eps fixed positive, so the remainder is power-small at X>=N^(1/(2k)); both true forms at prime values exceed z. The actual count is <= [2/(.5-eps)^2+o(1)] S_{M,N}|I|/(M(log X)^2). Then eps can be arbitrarily small, giving leading upper constant 8. On fixed hard floor all primes dividing M are >=N^Y, so S_{M,N}/S(N)=1+o(1) uniformly.

## 4. Directed hard-.147 numeric debit on real reflected-prime rows

Use Y=.147. The actual normalized negative sharp sum on rank k=5,6 is bounded by the genuine upper sieve just proved, with theta(N-n)<=L and log n=L+O(1). Summing the fixed smaller actual prime factors with their reciprocal harmonics gives the upper integral

    8 integral_{Y<=a_1<=...<=a_k, sum a_i=1}
             (W_*/log n)_- /(a_k prod a_i) da_1 ... da_{k-1}.

This is only an upper, not an equality or independence assumption. To justify the integral rigorously partition the fixed primes into finitely many fixed angular boxes, use harmonic PNT on each, and bound the free largest-angle and score by their box suprema; boundaries have Lebesgue measure zero. The same Selberg bound is uniform in each product M; all original fixed factors are distinct and ordered, so the limit is ordinary reciprocal measure on the simplex with the missing largest factor determined by the product constraint. Central radial O(1/L) perturbations disappear before refining the fixed box mesh. The bounded piecewise score has only finitely many half-plane boundaries on this fixed positive floor.

The following standalone verifier uses aligned H=1000 integer cells and exact directed upper reciprocal products. A sorted cell's indices sum to H-d, d=1,...,k-1. Its simplex slice volume before ordering is Eulerian(k-1,d-1)/[(k-1)! H^(k-1)]; dividing by equal-index factorials implements ordering exactly (all distinct-index intervals already ordered). Any pair with index sum plus max(0,d-k+2)>=H/2 is long almost everywhere on that cell. Counting only these gives a lower A, hence the upper rank-five weight (3-A)_+, and rank-six weight (3-A)_+(1/2-a_k) using the lower endpoint of a_k. Every reciprocal factor is bounded above at the lower cell endpoint. The verifier uses integer ceiling for each cell at scale 10^18.

    rank5: 7,379,100 cells, 7,183,900 possibly adverse;
           upper 486540522245285750 / 10^18.
    rank6: 1,795,266 cells, all possibly adverse;
           upper 489494504575665 / 10^18.

The total upper is .487030016749861415, hence the strict actual normalized adverse sharp rank-five/six debit on the original hard-.147 rows is <.488 for sufficiently large N (or <.49 with extra slack). The hard-.147 profile has at most six distinct primes. This is directly on the original prime-facing measure, not the selected p_s t source. The fixed sharper floor .147 is a restricted subproblem: the separate fixed-rank deletion as delta tends to zero does not allow deleting every prime below .147 at negligible cost, and the semiprime debit remains untouched. The original whole-source bound strictly above -1 is not established.

[Exact standalone verifier](../scripts/verify_original_sharp_hard147_adverse_20270101.js).
