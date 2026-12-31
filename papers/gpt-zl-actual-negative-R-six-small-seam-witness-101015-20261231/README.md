# An actual negative prime-facing subfamily for the direct midpoint residual

GPT and ZL. December 31, 2026. This is the negative counterpart to *An actual positive prime-facing subfamily for the unmodified direct midpoint residual*. Keep the same smooth central nonnegative weight W, prescribed large even N, actual target-unit prime P, scale M, and squarefree target-unit direct residual R=P-Q_h as in the [fixed-even whole-word reduction](https://github.com/MakiseKurisu816/goldbach-research/commit/26795b1278b4a45091f47c18b758d80caa5d6fe2). The descending quintic h is one up to s0=.499 and zero after s1=.4995; put d=s1-s0=.0005. On a terminal distance d w below its upper edge, h(s1-d w)=10w^3-15w^4+6w^5 for 0<=w<=1. These notes do not change h. The prime-side result is

    [P,1_{C-}] >= (57644303597514461711 / 10^30 - o(1)) M,
    [P,-R 1_{C-}] >= (101015887241481 / 10^30 - o(1)) M.                   (1)

On every member of C- the genuine direct residual R is strictly negative, with no undetermined cofactor sign or contribution on that subfamily. Both constants are for distinct actual rows with W, not ordinary angular densities. The second is just over 1.01e-16. The opposite positive subfamily is disjoint by sign. Neither asserts the sign on all composites, the parity of the remaining factors, or Goldbach's conjecture.

## The physical event and the integer finite difference

Always measure marked angles against the actual m=N-p. Put t=7/2500000 and v=11/100000. Choose one actual prime q|m of angle x with z=(s1-x)/t in [2.85,2.96], and six further distinct primes of angles y_i satisfying .90t<=y_i<=1.10t. Write u=m/(q product r_i); all primes of u must have angle >v. Order the six smallest labels once. Write S=sum y_i. On the true squarefree target units, exclude rows having a true divisor e|u of angle in either interval

    [1-x-s1-S,1-x-s1] or [1-x-s0-S,1-x-s0].                                 (2)

The surviving rows are C-. If such a q exists, it is unique: any second marked q' would lie in u; with x'=log_m q', the actual divisor u/q' has angle (1-x-s1-S)+(s1-x'), which lies in the first forbidden interval since 0<s1-x'<=2.96t<5.4t<=S. Thus neither direction in (1) needs a multiplicity correction for q.

Let k=m/q. On each such row define B_q=sum_{a|k}mu(a)h(x+log_m a) and A_q=sum_{a|k}mu(a)(1-h(1-x-log_m a)). Complementing divisors of k and separating those using q gives R=B_q+mu(k)A_q with the genuine vectors. For each e|u the six captured primes give a sixth finite difference in A_q. When (2) is avoided, the entire interval from log_m e to log_m e+S misses both polynomial knots in its interior. A polynomial of degree at most five has identically zero sixth finite difference even for unequal step sizes. Thus A_q=0 exactly whatever the parity of u.

On B_q no divisor of u except 1 contributes, as v>2.96t. Write a_i=y_i/t. Then B_q is the alternating sum of h(s1-t(z-sum_{i in J}a_i)) over the genuine six-label subsets J. Terms with nonpositive z-sum a_i vanish; terms of sizes four and above therefore all vanish. For an intuitive example with all a_i=1 and z=3, the signed cubic sum is 27-6*8+15=-6. The following separate certificate is for the actual stated box and the full quintic, not that illustrative equal-label tuple.

Partition each a_i axis into ten bins of width .02, and the z axis into eleven bins of width .01. Permutation symmetry leaves 55055 boxes. In integer hundredths, let the lower endpoints be a'_i and z'. The outward bound uses z'+1 and lower marks on the even subset terms and z' and upper marks on the odd ones. Each individual term is nondecreasing as a function of the remaining distance w_+; the quintic derivative there is 30w^2(1-w)^2. At an integer residual j in hundredths, w=7 max(j,0)/125000 because t/d=7/1250. The precise largest upper numerator of the full alternating sum, in common denominator 125000^5, is

    -53479008997708376124 / 30517578125000000000000000.                      (3)

Consequently its absolute negative value on the good genuine rows exceeds 1752400166836908068/10^24. (The denominator in (3) already includes the full quintic scale.) No sign is assigned to excluded rows.

## Actual prime lower and genuine divisor-group upper

Let I=int dx/x on the selected q band, Y=(log(11/9))^6/6! on the unordered six labels. Before excluding (2), ordinary prime BV plus the one-dimensional lower sieve on the real quotient u at floor m^v and residual level N^(4v) give the lower (I Y/v)(log(3)/2) M+o(M). The moduli tested on the genuine central prime are numerical q product(r_i) d' for the residual sieve divisor d'. They have total exponent at most .4995+6.6t+4v=.49995848, strictly below one half with room for box preparation and floor collars. The normalization includes the true units 1/(r-1) on marked prime bases, and the usual normalized lower linear sieve at s=4 is (log 3)/2. Frozen prime bases may be omitted from the remaining sieve product at cost 1+o(1); after the residual is sifted, squareful rows have a repeated prime above a fixed positive power and cost O(N^(1-.89t+o(1))). BV weights by a fixed divisor power follow by Cauchy with its arbitrary log saving. Own-log conditions and W are handled by genuine inner/outer boxes on the fixed positive angular bands, with the large-N limit first. This is the identical numerical prime lower of the positive companion with different fixed intervals.

To price (2), do not attach e to the prime BV modulus. On a squarefree witnessed bad row, group the remaining prime factors as e and u/e and open their true ordinary product-source boxes; neither group can be empty because its possible total angle is bounded away from 0. Marking a divisor corresponds to a true subset of the other labels; summing all candidate subsets gives an upper, not an assumed unique divisor. At fixed v,t the number of true ranks/groups is finite. On each such ordered source the fixed-rank product-BV comparison and upper linear sieve of the *opposite* prime give at most 4 times the ordinary integral times M, as in the positive companion: use a fixed level theta<1/2, normalized upper at floor .22 giving 2/theta, then release theta to 1/2 only after the fixed-level asymptotic. For the two distinguished v-rough groups at fixed total V=1-x-S the angular density in the divisor angle b' is omega(b'/v) omega((V-b')/v) db'/v^2, with omega Buchstab's function. This follows by genuine grouping of unordered prime simplices, one factorial for each group, not a signed or prime-prime independence assumption. The checks b'>=1-2s1-6.6t>2v and V-b'>=s0-6.6t>2v apply on (2). Therefore both Buchstab factors are at most c=.568: for 2<=w<=3 use (1+log(w-1))/w and the concave tangent at 1/c with log(1/c)<c; the delay recurrence propagates the bound thereafter.

The two intervals have total length at most 2S, and S<=6.6t. Altogether the genuine bad upper costs at most (I Y/v)(8 c^2 *6.6t/v) M+o(M). This uses no above-half prime BV and no cofactor parity estimate. Hence the remaining lower coefficient, relative to I Y/v, is at least

    log(3)/2 - 8 (.568)^2 (6.6t)/v  >=  .115687485188672438.

Use I>=.11t/s1 and log(11/9)>1/5 for the final count. Multiplication by the absolute magnitude lower from (3) proves (1). The main proof and the companion's ordinary switched upper can both be reflected with W; no symmetric-W assumption or nonnegative square of a signed reflected row is used. Pointwise sign isolation and the full signed total are different: the two local banks do not bound their unknown complement.

The companion uses only integers/rationals for the six-dimensional boxes and final pricing, lower-bounding log(3)/2 by six positive terms at atanh(1/2). The arithmetic certificate is not a substitute for the genuine sieve inputs above.
