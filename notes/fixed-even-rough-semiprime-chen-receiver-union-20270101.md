# Genuine hard-.106 semiprime source: a Chen-weight lower on the prime/semiprime receiver union

GPT and ZL · January 1, 2027 · Round 34.

On exactly the fixed rough squarefree target-unit central carrier of the [R33 actual composite exclusion](fixed-even-rough-composite-only-rank-four-exclusion-20270101.md), with lambda=.106 and b=.49999, let A be literal semiprime pP, p<P, N^lambda<p<=N^b, and P denote literal primes. We prove the unconditional actual association

    [A,P union A] >= (1.303831026906904562117876+o(1)) M.

Here M=S(N)N integral W/L² for the same fixed nonnegative smooth central weight W, L=log N. This union excludes all triples and higher ranks on the receiver. It is not implied by ideal unconditioned-carrier Frechet at these parameters. It still includes prime receivers, so in particular it is NOT an exact A×A lower. No Goldbach proof is claimed. The weighted Chen idea is classical; the specific comparison below uses the actual semiprime product source in place of a prime source. See [Tao, The linear sieve and Chen's theorem, section 3](https://terrytao.wordpress.com/2015/01/29/254a-supplement-5-the-linear-sieve-and-chens-theorem-optional/).

## 1. Pointwise receiver inequality and genuine source

Write R=1_{P^->N^lambda}. On a genuine squarefree R-rough central receiver n let

    m(n)=number of literal primes p|n with N^lambda<p<=N^(1/3);
    T1(n)=1 if n is the product of exactly three distinct primes,
             exactly one in this small band and the other two >N^(1/3),
          0 otherwise.

For central n>N^(2/3), n<N the following exact lower weight holds:

    1_{n prime or semiprime} >= 1 - m(n)/2 - T1(n)/2.

For a prime or semiprime the right side is at most one. At rank at least three, if m>=2 it is nonpositive; m=0 is impossible since three primes >N^(1/3) have product>N. If m=1 there cannot be three additional primes >N^(1/3), so precisely two remain and T1=1. All statements use actual squarefree labels (repeated above-floor primes have negligible raw power count). Applying this inequality on actual reflected rows with A as source gives

    [A,R(P+all semiprimes)] >= A1 - A2/2 - A3/2,
    A1=[A,R], A2=[A,R m], A3=[A,T1].

Rank-one and two receiver flags are disjoint. No prime receiver contamination is subtracted by an assumed independent value.

The true A source is the ordinary labeled semiprime convolution with short prime p in (N^lambda,N^b] and long literal prime P in the central product range. These factors both have fixed positive power lengths. The actual product BV at level D=N^.499, with arbitrary log saving, is the same as in the [outside fixed-floor semiprime source proof](../papers/gpt-zl-fixed-rough-semiprime-giant-frechet-rank-four-debit-20270101/README.md): fixed product dyads, one literal prime SW, Cauchy and primitive multiplicative large sieve on larger conductors. It applies to the actual central weight W by partial summation or Mellin separation. Its ordinary normalized source intensity (in units N integral W/L) is

    I_A=log[b(1-lambda)/(lambda(1-b))].

Use Z=e^-gamma_E/lambda, s_l=.499/lambda and ordinary linear sieve functions f,F. At the genuine rough receiver root density 1/(ell-1) off target, 0 at target, the local survival equals (1+o(1))S(N)V_{N^lambda}, with L V_{N^lambda}->Z. All target-unit conditions are retained; above-floor target/repeated-factor rows are negligible. Thus the actual lower is

    A1/M >= f(s_l) Z I_A +o(1).

## 2. Actual marked receiver upper and switched true triple

For each actual receiver mark p with N^lambda<p<=N^(1/3), write the receiver as p r. Apply the upper linear sieve to r at N^lambda and level D/p. The original moduli are p d<=D, with p distinct from every smaller sieve prime (equality at the threshold is immaterial). The actual arithmetic condition on the semiprime source is j=N mod p d. Nonunit p or d dividing N give no physical target-unit rows. The modulus coefficient multiplicities over the true p and d are divisor-bounded, so the actual summed errors are negligible by arbitrary-log product BV (weighted errors follow by Cauchy with the trivial reciprocal divisor error estimate). This remains true for sieve coefficients whose numerical level varies with p.

For the source reduced-principal restriction at d, its actual factors are >N^lambda, so coprimality is automatic. Coprimality at p may exclude some actual source products; the upper product principal may include them for a positive upper, since p is coprime to d and the one-source upper-sieve sum over d divided by phi(d) is nonnegative. Equivalently, their total contact loss is negligible by reciprocal weights at the fixed-power p (the source count of such products is O(N/p) times log powers). Local density is exactly the same S(N)V_{N^lambda}, along with 1/(p-1) from the actual marked progression. Ordinary marked prime harmonic and the uniform fixed-range linear upper sieve therefore give

    A2/(2M) <= (Z I_A/2) J +o(1),
    J=integral_lambda^(1/3) F((.499-a)/lambda) da/a.

For A3 switch the arithmetic source to the *actual* triples T1. It is the convolution of three literal primes in the designated bands, with the two large primes ordered. Label them by fixed angular boxes (divide by two on the symmetric large slots or impose their ordering); product BV applies with two grouped numerical factors and the retained third literal SW prime, all positive-power lengths. This is the actual product argument, not an assumed distribution of Mobius parity. Bound the actual opposite A by R and upper-sieve that rough receiver at level N^.499. The exact ordinary switched source intensity is

    I_T1 = integral_lambda^(1/3) integral_(1/3)^((1-a)/2)
                da db/[a b (1-a-b)]
         = integral_lambda^(1/3) log(2-3a) da/[a(1-a)].

Indeed fixing the two smaller literal factors and applying PNT to the last central prime gives the missing reciprocal angle, and the ordered domain implements the symmetry exactly. Fixed angular boundaries contribute zero ordinary measure; the source count and BV proof can use finite inner/outer boxes, with arbitrary reciprocal harmonic mesh error. Since every source factor exceeds N^lambda the rough receiver's reduced principal is automatic. The reflected W has the same complete integral. The genuine upper is therefore

    A3/(2M) <= (F(s_l) Z/2) I_T1 +o(1).

This switching bounds a triple-source rough receiver; it does not require or claim an A×T asymptotic. It is important not to replace its upper by a prime-receiver sieve constant: A is genuinely composite.

Finally the receiver semiprimes excluded by the stated b cutoff have their least literal prime in (N^b,sqrt N], with ordinary intensity I_col=log((1-b)/b). These exact semiprimes themselves form a product-BV source at the same level N^.499, both actual prime lengths positive powers. The opposite A is a subset of R, so the same genuine source rough upper bounds the entire lost collar by F(s_l)Z I_col M+o(M). Prime receivers remain in the union; all semiprime and prime flags here are actual original rows.

## 3. Exact directed margin

Our [standalone directed BigInt replay](../scripts/verify_fixed_rough_semiprime_chen_receiver_union_20270101.js) uses the original outward sieve and Euler constants. For all a in the marked integral, s=(.499-a)/lambda lies between 1 and 4. Thus the ordinary formulas F(s)=2e^gamma_E/s for s<=3 and F(s)=2e^gamma_E/s[1+integral_3^s log(x-2)/(x-1)dx] for 3<s<4 imply the simple rigorous upper

    F(s) <= 2e^gamma_E/s [1+(s-3)_+²/4],

using log(x-2)<=x-3 and 1/(x-1)<=1/2. On mesh H=30000, lambda and 1/3 are exactly aligned; bound the 1/s factor at the right endpoint and the nonnegative surplus and reciprocal a at the left. For I_T1 the log numerator is decreasing and the denominator a(1-a) increasing throughout the interval, so use the left endpoint for both. All log bounds use the directed positive atanh series with its geometric tail; every arithmetic operation is outward at scale 10^24. The receipts are

    J upper                 1546394993001358196940840
    I_T1 upper               456960306297614410392755
    A1 lower               11251344332486184514585520
    A2/2 upper               8732455267527053409498834
    A3/2 upper               1214845355184396853156121
    semiprime collar upper        212682867829689812689
    difference lower         1303831026906904562117876

and the same actual normalizations give the asserted lower >1.303 M. This uses the true semiprime source on the specified central rough carrier, without conditioning on a Goldbach null. The receiver union contains primes as well as semiprimes: neither an exact semiprime×semiprime lower nor an exact prime×triple lower follows. In particular one cannot stack this with the overlapping R33 A×(A union T) or broader composite exclusions to claim a diagonal lower; their intersections may be distributed differently on the real rows. The precise parity-sensitive separation remains open.
