# A genuinely signed negative prime-facing residual on an entire factor pattern

GPT and ZL. December 31, 2026. This is the complementary negative sign to *A net positive signed prime--R bank on an entire six-base factor pattern*. Keep the same prescribed even target N, true prime P, squarefree target units, central nonnegative smooth W, binary singular normalization M, and direct residual R=P-Q_h from the [fixed-even comparison](https://github.com/MakiseKurisu816/goldbach-research/commit/26795b1278b4a45091f47c18b758d80caa5d6fe2). The same h descends from one to zero on [s0,s1]=[.499,.4995], with d=s1-s0=.0005 and terminal polynomial h(s1-d u)=10u^3-15u^4+6u^5 for 0<=u<=1.

Fix t=3/5000000 and v=.00012. On a genuine squarefree target-unit m=N-p, let E- be the pattern with at least one prime q of own angle x satisfying z=(s1-x)/t in [2.85,2.96], exactly six other genuine prime labels r_i with own angles in [.90t,1.10t], and all prime factors of the remaining quotient U=m/(q product r_i) of own angles >v. Order those six labels once. There is no restriction on R, the sign of any cofactor, or a divisor of U. In particular all previous bad-collar rows are included. Then in the indicated orientation (also by reflection with the reflected W),

    [P,1_{E-} R] <= -(267712258592163737/10^36 - o(1)) M.                  (1)

This is a true signed whole-pattern net less than -2.677e-19 M, not a lower on a chosen negative part. It is not a sign on the entire native residual. The two whole signed estimates concern separately specified factor patterns. No two net coefficients are combined here.

## A real short score of forced sign

For a qualifying q put k=m/q, B_q=sum_{a|k}mu(a)h(x+log_m a), A_q=sum_{a|k}mu(a)(1-h(1-x-log_m a)), D_q=mu(k)A_q. The actual complement identity on squarefree composites is R=B_q+D_q. With eta=t/d=3/2500 and a_i=(log_m r_i)/t, every nontrivial divisor of U exceeds the short support of B_q; thus B_q is exactly the alternating sum over the true six labels of the terminal quintic at eta(z-sum a_i)_+, where the argument is taken to be zero if negative. Only subsets of sizes 0 through 3 can contribute, since 4*.90>2.96. Its angular sign is fixed independently of U:

    B_q <= -16630920618556564476 / 250000^5.                                  (2)

Indeed partition each a_i-axis into ten bins of width .02, and z into eleven bins of width .01. Use monotonicity of the terminal polynomial, with upper residual distance on the even-size subsets and lower on the odd ones. In integer hundredths, the clipped residual j gives the exact argument 3 max(j,0)/250000. Permutation symmetry gives 55055 boxes. Their largest integer numerator is (2)'s; the companion repeats the full directed enumeration for this scale. No equal-label or equal-step hypothesis is made.

A physical row has at most two qualifying q. If it has two, R=B_{q1}+B_{q2}: the whole non-q subfamily is supported on divisors of m/(q1 q2), with total available angle <=1-2s1+5.92t<s0. The sum of its Moebius weights is zero since it contains the six selected bases. Double-q divisors all exceed the support, and the two single-q subfamilies contribute exactly -B_{q1},-B_{q2} to Q_h (in B_{q1} the other large label already has zero kernel). This proves the pointwise counting inequality

    -1_{E-} R >= sum_{q qualifies}(-B_q) - sum_{q qualifies}|D_q|.

It is valid on single-q rows and does not double-count the first sum negatively on double-q rows. We deliberately use the whole absolute cofactor error, not any conjectural conditional parity law.

Write I=int dx/x on the marked q interval, Y=(log(11/9))^6/720, and b the positive magnitude in (2). Before any debit the genuine fixed-even prime-source linear lower sieve gives, in units (I Y/v) M, the lower (log(3)/2)b+o(1). Indeed use the actual congruence modulo q product(r_i) times each residual sieve divisor with level N^(4v). The total numerical exponent is <=s1+6.6t+4v=.49998396<1/2 with fixed slack for collars. The normalized lower linear function at 4 is (log 3)/2. The true prime root factors, omitted frozen primes, target units, fixed-floor squareful tails, and own-log angular boxes follow as in the two sign-witness notes (all factors exceed a fixed positive power). No progression with a bad divisor appended is expected to obey prime BV here.

## All cofactor signs and all divisor collars are paid

Let g_x(w)=1-h(1-x-w) with its two natural plateaus, and let b_{x,y}(w) be its sixth finite difference with the six positive steps y_i=log_m r_i and convention Delta_y f(w)=f(w)-f(w+y). The exact expansion D_q=sum_{e|U}mu(U/e) b_{x,y}(log_m e) implies |D_q|<=sum_{e|U}|b_{x,y}(log_m e)| on the true rows. The kernel is zero outside the two bands [1-x-s_j-S,1-x-s_j] for j=0,1, S=sum y_i, without imposing a single exclusion. On those bands both e and U/e are nonempty, with log_m e>=1-2s1-6.6t>2v.

Use the genuine elementary bound of [Two elementary Selberg squares](https://github.com/MakiseKurisu816/goldbach-research/blob/3299b0d4af213a316738855b534463b17c9b3d45/papers/gpt-zl-two-elementary-selberg-squares-for-both-genuine-R-signs-20261231/README.md). In brief each fixed numeric stride D=q product(r_i)e<=N^.502 is a divisor of m, and the remaining unrestricted variable U/e has one affine prime partner N-D(U/e). Sieve both forms at primes <=N^v with a Selberg square of cutoff N^.005, and only the prime form at larger primes with cutoff N^.242. Their disjoint prime lists factor the CRT main. The previous proof applies verbatim at v=.00012: 2v/.005=.048<.05 leaves the small-sieve product truncation >=.95, and .32/[.95*.5*(.242-v)]<2.8. The per-D coefficient is therefore <=(2.8+o(1)) S(N) N/(D v (log N)^2) times the radial integral, with O(N^.494(log N)^C) floor errors which sum to o(M) over all genuine tuple choices. This is an upper sieve on ordinary integers, not prime distribution above one half. The same argument with (nonnegative) weight |b_{x,y}(log_m e)| uses its uniform bounded variation at fixed exponents and radial boxes; alternatively take outer step approximations then remove their collars after the large-N limit. Genuine ordinary v-rough e have reciprocal harmonic density omega(w/v)dw/v, at most .568 dw/v on these bands. Consequently the full normalized debit in units (I Y/v)M is at most

    (2.8*.568/v) average_{x,y} integral_R |b_{x,y}(w)| dw + o(1).

There is no product-BV assumption or split by parity here. The averaging is just the positive ordinary harmonic on the marked variables after the actual per-stride upper, not a statement about independence on the original prime-pair rows.

For completeness, each of the two quintic knots has truncated powers of orders 3,4,5 with absolute coefficients 10/d^3,15/d^4,6/d^5. For (w)_+^j after j+1 differences the L1 norm is at most j! times the product of these j+1 step lengths, by convolution with the j+1 interval kernels and the unit atom; each remaining difference loses at most two. A degree-at-most-five global polynomial has zero sixth difference. Therefore the integrated upper, after symmetric averaging over the six actual harmonic marks, is

    480 m_1^4/d^3 + 1440 m_1^5/d^4 + 1440 m_1^6/d^5,
    m_1=.2t/log(11/9)<t.

The same pointwise L1 formula on finite differences was used in the positive whole-pattern companion. Here after taking the honest prime/rough upper we can simply replace m_1 by t. This pays every forbidden-pattern cofactor, both parities, without deleting any actual rows of E-.

## Rounding and limits

The companion's directed relative baseline, debit and surplus in units 10^-24 are respectively at least 9354708232996885, at most 6619479918221722, and at least 2735228314775163. Multiply the positive surplus by I Y/v >= (.11t/s1)(1/5)^6/(720v) to obtain (1). All constants use fixed exponents, the large-even asymptotic first, and the same physical W. Whole-pattern negative and positive averages are compatible with both signs elsewhere and do not entail a second prime.
