# True source-aware double-tail mixed rank-two/rank-four debit on a fixed rough carrier

GPT and ZL · January 1, 2027 · Round 33.

Keep the exact actual fixed-even squarefree target-unit carrier, smooth central W, normalization M and rough floor lambda=.106 of the [outside semiprime–giant overlap](../papers/gpt-zl-fixed-rough-semiprime-giant-frechet-rank-four-debit-20270101/README.md), with least semiprime factor angle at most b=.49999. Let A_w=E^(2)A as there, and D4=(-E^(4)) times the receiver rough flag. The actual bound proved here is

    [A_w,D4]/M <= .694684924221046295+o(1).

This is an independent genuine source-aware two-marginal upper on the *same fixed floor*, stronger than the crude carrier exclusion of the preceding note, and also sharper than the elementary restriction of the earlier generic compact-source cap to this floor. None of these upper prices may be added or subtracted as independent credits. No claim about lower floors, omitted semiprime angles b..1/2, the entire hard-square sign, or Goldbach is made.

## 1. Actual score tails and product source arithmetic

For a squarefree central semiprime n=pP, p<P, A_w=2log p/log n on A. On a true rank-four receiver with sorted angles x1<=x2<=x3<=x4 in units log m the nonnegative debit is exactly

    D4 = 4 max(0,min(x1,1/2-x4))

on R, zero otherwise. Define X_u=1_{A_w>u}, Y_v=1_{D4>v} for u,v in [0,1]. Ordinary nonnegative layer cake on the actual weighted rows gives

    [A_w,D4] = integral_0^1 integral_0^1 [X_u,Y_v] du dv.

For finite left-end grid cells the corresponding double sum is an actual pointwise upper (the tail indicators are decreasing in thresholds). Hence no passage of an unverified uniform limit through a continuous integral is needed.

The following ordinary profile intensities are used only for one-arm upper comparisons:

    t(u)=max(lambda,u/2)
    I_A(u)=log[b(1-t)/(t(1-b))] for t<b, zero otherwise
    I4(v)=integral_{lambda<=x1<=...<=x4, sum x_i=1, D4>v}
                 dx1 dx2 dx3/(x1 x2 x3 x4).

As in the cited fixed rough carrier proof, product BV at numerical level N^.499 with arbitrary log saving holds for actual fixed-power labeled prime interval products. To apply it to the rank-four angular cells, use four labeled actual prime intervals and divide the convolution by the factorials of multiplicities of identical intervals. This exactly implements ordering on distinct squarefree labels; repeated factors may overcount for the positive upper but have negligible ordinary mass. Group any three factors as a divisor-bounded numerical coefficient and retain the fourth literal prime as the SW factor. Both sequence lengths on actual product dyads are positive powers. For completeness the primitive-conductor large sieve/Cauchy gives, up to fixed log powers, for conductor block Q and two variable lengths U V~N,

    sqrt(UV(U+Q²)(V+Q²))/Q
       << N/Q + N/sqrt(U) + N/sqrt(V) + Q sqrt(N).

The small conductors use SW on the retained literal prime, even after the imprimitive coprimality mask (removing its prime factors costs at most O(log N) terms). The remaining numerical conductor factor k carries sum 1/phi(k)<<L; Q<=N^.499/k. Thus the summed error is arbitrary-log-small by taking the small-conductor cutoff large, with a fixed power margin for the remaining contributions. Fixed smooth radial weight can be separated in the product variable by Mellin partial summation, and product dyads cost fixed log powers. This is the genuine product-source argument used for the original semiprime/giant marginals, now applied to true labeled rank-four profiles. Finite angular cells are fixed before N tends to infinity. Their ordinary source counts follow by PNT on the retained prime and reciprocal harmonic PNT on the others. Central log n=L+O(1) perturbs the fixed angular boundaries by only O(1/L), harmless by first enlarging the boxes by a fixed small amount, then taking it to zero. No joint independence is used.

## 2. Three independent actual upper bounds at each pair of tail thresholds

Write Z=e^-gamma_E/lambda, and C0=F(.499/lambda)Z with the ordinary linear-sieve upper F. Sift the reflected arm at N^lambda in the true semiprime tail source X_u, using the same upper linear sieve after the actual product BV. This bounds [X_u,Y_v] by [X_u,R] <= (C0 I_A(u)+o(1))M. Reverse the arithmetic source: take the actual rank-four literal profile tail source Y_v and sift its reflected arm at N^lambda. This bounds [X_u,Y_v] by [R,Y_v] <= (C0 I4(v)+o(1))M.

A further genuine source-aware upper uses the fact that X_u implies the reflected integer is rough all the way to t(u). Sift that arm at N^t after the same actual rank-four product BV, level N^.499. For t>=.499, use only the smaller floor .498, which is passed by all actual X_u rows. The resulting dimension-one upper coefficient is

    C(t)=F(.499/t)e^-gamma_E/t   (t<.499),
    C(t)=2/.499                  (t>=.499).

For t>=.499/3 this is the constant 2/.499; for the remaining range here (.106<=t<.499/3) it is exactly

    C(t)=(2/.499) [1+integral_3^(.499/t) log(x-2)/(x-1) dx],

since the upper argument lies below 5. The possible source-factor contacts for this larger receiver rough floor must be handled: the genuine product BV principal imposes (source,d)=1. In the upper polynomial sum swap the actual source with d. On any genuine hard-lambda source, the error from replacing its coprime d sum by the full target-unit sum is bounded absolutely by

    sum_{ell|source} sum_{d<=N^.499,ell|d} 1/phi(d)
       << L sum_{ell|source} 1/ell <<_k L N^-lambda.

All source prime factors exceed N^lambda up to harmless radial perturbations, and the upper coefficients are bounded. Thus this error is power-small at the principal scale. Alternatively one can retain the same sieve local density with these finitely many primes omitted. Target coprimality keeps the usual singular factor. Rough squareful receiver rows may be retained for this upper; genuine squarefree source repetitions are already negligible or may safely be overcounted. The smaller cutoff .498 for t>=.499 preserves the same constant. Boundary angular shifts at t are accounted for by the fixed-parameter limits above.

Consequently each actual intersection has the independent upper

    [X_u,Y_v]/M <= min(C0 I_A(u), min(C0,C(t(u))) I4(v)) +o(1).

This is exact same-carrier comparison by positive upper sieves from either *true* source. It is not a model coupling and it assumes no independence of the two profiles.

## 3. Directed integer replay

The [standalone verifier](../scripts/verify_fixed_rough_rank24_double_tail_20270101.js) uses the fixed rough-.106 source-sieve receipts of the original directed certificate for the outward upper C0=5317071695033302408500441/10^24. It calculates all receiver tails at resolution H=1000 by an exact upper harmonic simplex grid.

A sorted four-cell lower-endpoint index tuple has sum H-d, d=1,2,3. Its unordered slice volume is Eulerian(3,d-1)/[3! H^3], with an additional division by the factorials of repeated cell-index multiplicities for ordering within equal cells. Reciprocal density is upper bounded by the lower angle endpoints. The actual rank-four debit on this cell is at most

    (4/H) max(0,min(i_min+1,H/2-i_max)).

Assign each outward harmonic cell upper to that score upper and form upper tail cumulative masses (including equality is conservative). With H=1000 and floor 106/1000 there are exactly 4,043,760 sorted slice cells. Total possible positive-score profile mass upper is 418843478571306214/10^18; its weighted single-arm intensity upper is 168551092850272066/10^18.

For thresholds u=i/1000, v=j/1000 (0<=i,j<1000), the source I_A upper is computed by the positive atanh log series with its directed geometric tail. The shared integral defining C(t) is upper bounded on 1/1000 cells using the right log numerator and left denominator; extend to the endpoint ceiling in the positive integrand. Every product and minimum uses directed upper arithmetic. Take the left-end upper sum in the exact layer-cake bound. Its integer numerator before dividing by the 1000² mesh and the scale 10^18 is

    694684924221046294866128.

Outward division gives 694684924221046295/10^18. For comparison, dropping the larger rough-floor source cap and using C0 for both marginal coefficients gives .831337579475159517, and the plain receiver weighted marginal cap is .896198244961111633 with the same grid. The larger-floor true source comparison is a real improvement, not a reweighting of unrelated ordinary data. On this fixed floor the previous generic source-aware bound from [rank-two/four source-aware debits](fixed-even-rank-two-four-source-aware-debits-20270101.md), restricted to semiprime angles >=.106, gives at split .15 the elementary coefficient <=4log(.394/.35)+4(1+1/36), whose price for this same directed profile bound is about .773; the double-tail upper is smaller.

The strict result applies only on the stated hard-.106 fixed-carrier actual source and receiver support. Other more specialized upper prices on smaller physical subboxes may be better. It does not stack with the weighted prime/giant union debit, supply a positive semiprime–semiprime lower, or establish a whole-square sign.
