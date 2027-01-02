# R118 — Joint low-conductor families with a common quadratic core; Page Gram and residue-specific signed cancellation

January 2, 2027. Final round, main c598a8a35fb085fe79b49bd01bdfd8e6299f6d52. This is a new genuinely collective and residue-specific result in the actual .405 all-twist prime/semiprime annulus. It extends the R115 individual orbit bounds when a family of actual selected characters shares one real quadratic core. It does not assert that the general surviving characters have a common core, that their joint low modulus is subpower, or that a Page zero exists. No Goldbach reserve or complementary-frequency bound.

## 1. Actual common-core chart and uniform relative PNT in its joint low modulus

Keep the original fixed B modulus, admissible unit classes A_B(N), radial W>=0 of integral one and W(x)=W(1-x), taper omega, and all actual selected primitive characters chi_g represented by distinct B-twist orbits (fixed bounded cardinality from the compact packet). Suppose a chosen family G of these actual orbits can be written on the common unit group as

  chi_g=(kappa psi_g)*,

where kappa is the SAME actual real quadratic character for the family (allow principal), and the auxiliary low twists psi_g all induce to a joint modulus Q, B|Q. The natural choice from R115 is kappa the common product of primitive odd local quadratic characters at first-power primes omitted by the square conductor; the other local components have conductor dividing 8 q_{2,g}, q_{2,g}=cond((chi_g²)*). If these q_{2,g}=N^o(1) for the bounded family, then Q=lcm(B, all cond psi_g) is N^o(1). This is a genuine structural condition, not a change of the original selected characters. The twists are distinct modulo the B-induced group since the original orbits are distinct; their restrictions to the kernel of reduction from Q units to B units are consequently distinct. A B-twist change of representative preserves all the original full orbit contacts and keeps the same kappa and Q.

We need a stronger relative distribution statement than R115: simultaneous literal prime density in EVERY reduced residue of Q, not only fixed-B class harmonic tests. Fix eta>0 and true prime scale X=N^t, eta<=t<=1, on constant-factor local intervals. First suppose Q=N^o(1) and use a simultaneous conductor-height cutoff T with log T=max(sqrt L,2 log(3Q)), L=log N. Then log T=o(L), Q/T tends to zero faster than all log powers. Use the verified primary [Thorner–Zaman arXiv:2208.11123v4, Prop. 6.2 and Cor. 6.1](https://arxiv.org/pdf/2208.11123) and the [BHMS truncated interval explicit formula, Lemma 4](https://arxiv.org/pdf/1704.06103), exactly as in R115. All nonexceptional zero gap b=L(1-beta) is at least K_N=L/(20 log T) and the summed weighted nonexceptional mass tends to zero uniformly at t>=eta by integrating the density majorant 10^88 exp[(127 log T+421 log 10)(1-beta)].

For precision on uniformity, expand each Q-residue indicator over all phi(Q) characters and multiply the prime count by phi(Q). Distinct characters modulo this ONE modulus Q have distinct primitive inducing characters; hence their total nonexceptional zero contribution is bounded once by the above aggregate density mass, not multiplied by Q. The explicit-formula endpoint errors sum to O(Q log² X + Q X/T log²(QXT)), which is o(X); removal of prime powers costs O(Q sqrt X log² X)=o(X). The constant in the explicit formula cancels on intervals. If a unique exceptional primitive quadratic chi_* at scale T induces to Q, keep its genuine simple real zero beta_*; otherwise there is no exceptional term in these class counts. Relative to the true prime measure normalization phi(Q)log X/X, the ordinary unsigned density in a reduced Q-class c is uniformly

  D_t(c) = 1 - E_t chi_*(c) + o(1),
  E_t = exp(-t b),  b=lim L(1-beta_*),

after extraction. Use E_t=0 if there is no inducing exceptional term or the normalized gap tends to infinity. The displayed formula for bounded b is the zero derivative x^(beta_*-1) at x asymptotic to X; for divergent b it tends uniformly to zero at fixed eta. The uniform statement means fixed local intervals and fixed nonnegative radial tests, with errors relative to their ordinary normalized masses after localization; it is uniform over moving dyads of the specified scales. No ordinary variable-modulus PNT is supposed. If an inducing chi_* were B-induced it would come from a fixed conductor and its zero gap tends to infinity, so in the nonnegligible Page case chi_* is nonconstant on every unit B-coset.

There is also a genuine polynomial Page-free version: for fixed eta in (0,1/2], assume Q<=N^(eta/5000) and take T=N^(eta/4800). The R115 exact aggregate integral gives uniform nonexceptional relative error at most delta0=10^-12+o(1), since the limsup weighted mass is 10^88(4800/4673)exp(-4673/20)<10^-12. Now Q/T is polynomial-small, Q sqrt X=o(X), and the same explicit-formula argument gives |D_t(c)-1|<=delta0+o for every reduced Q-class provided no actual exceptional term inducing to Q is retained (or if its limiting effect is zero). This is a bound on the JOINT modulus, not separate bounds on the individual q_{2,g} treated as if they automatically controlled their lcm. The polynomial estimates in this note are stated without a nonnegligible Page contribution; the Page ellipse results below use the subpower chart and exact limiting marginals.

## 2. Actual prime common-core Gram, including all Page pairs and singles

Fix an original unit class a mod B. The Q-unit fibre c=a mod B has the same cardinality phi(Q)/phi(B) for each a by CRT surjectivity. At any true polynomial scale and fixed local nonnegative test, let F(c) be its normalized kappa-signed literal prime density in the actual Q-class, normalized by phi(Q). Before passage to limits it is a real signed number with |F(c)|<=D_t(c)+o(1) because |kappa(p)|<=1. Evaluation of primitive products agrees with kappa psi_g on the prime units; omitted primes dividing actual conductors have at most O(L) occurrences and Q=N^o(1) (or small polynomial Q) makes their relative normalized class error negligible at the stated scales. Then the normalized class moment of the original representative satisfies exactly up to o(1)

  p_g(a)=E_{c=a(B)} F(c) psi_g(c).

The restricted low phases psi_g form an orthonormal finite list on the uniform Q-unit fibre, without claiming that the prime distribution itself is uniform on the high kappa conductor.

In the subpower chart, write D(c)=1-E chi_*(c) at t=1, E=e^-b; if E=0 take D=1. If E>0, E_c chi_*(c)=0 on each B fibre, hence E_c D(c)=1. For every complex finite vector of coefficients z,

  |sum_g conjugate(z_g) p_g|²
       <= E_c D(c) |sum_g conjugate(z_g) psi_g(c)|²,

by weighted Cauchy and E_c |F(c)|²/D(c)<=E_c D(c)=1 (zero-density entries are omitted by continuity). This can be justified before limits with the actual positive unsigned densities D_N and uniform error; equivalently use the exact finite weighted inequality with D_N and take the subpower limit. The resulting covariance matrix is

  G_{gh} = E_c D(c) psi_g(c) conjugate(psi_h(c)).

Its diagonal is one; off-diagonal entries vanish except when psi_g conjugate(psi_h) equals chi_* on the B-kernel, that is exactly when the two selected B-orbits are Page mates. This matching involution has no fixed point (chi_* is nonconstant on the kernel). Thus any actual family decomposes into disjoint complete two-orbit mate pairs and unpaired singleton orbits. No assumption of complete matching of the entire family is needed.

For each complete mate pair make an allowed fixed B-twist change of representative to arrange psi_h=psi_g chi_* on unit lifts (equality after induction). This is possible precisely because they are mate B-orbits; Q contains B and chi_*. In these coordinates the two-by-two Gram block is

  [ 1  -E ]
  [ -E  1 ],

since E_c chi_*=0 and chi_*²=1 on units. Each singleton has Gram 1. Therefore with p-pair coordinates

  P_-=(p_g-p_h)/sqrt(2), P_+=(p_g+p_h)/sqrt(2),

the pointwise prime budget is

  sum_pairs [ |P_-|²/(1+E) + |P_+|²/(1-E) ]
       + sum_singles |p_g|² <= 1.                        (R118-GP)

At E=1 this means the zero-eigenvalue coordinate P_+=0 and the surviving normalized quotient inequality; use the pseudoinverse or continuity. Proof for E<1 follows by evaluating the preceding quadratic inequality at z=G^(-1)p; at a zero eigenvalue the original inequality forces orthogonality to its kernel. These facts hold for every fixed nonnegative local test in class a; localize using a countable dense set and approximate identities to yield the same matrix budget for the literal limiting radial profiles p_g(a,x) a.e. This is a positive ONE-ROW Gram, not Goldbach two-arm positivity. The finite list of phases and radial test data are the actual compact-family ones.

If E=0 (or if there are no matched pairs) the budget simply reads sum_g |p_g|²<=1. In the polynomial Page-free chart the original weighted Cauchy or uniform-measure Bessel gives

  sum_g |p_g(a,x;t)|² <= (1+delta0)²

for t>=eta: each actual signed class density in modulus Q has absolute value <=1+delta0+o and the low phases are orthonormal. One can tighten the factor by using the exact normalized total unsigned B-class mass one and |F|²<=D_N²<=(1+delta0+o)D_N, obtaining

  sum_g |p_g(a,x;t)|² <= 1+delta0.                         (R118-B)

Both forms justify the stated bound; the latter is used below. In this case if every relative square order on the B-kernel is >=3, the square-root projection estimate of R112/R115 with the uniform Q-residue majorant gives the simultaneous pointwise per-component cap C=2/3+delta0 (and C=2/pi+delta0 in the growing-order case). Indeed the unsigned upper density multiplies the uniform directional root average by at most 1+delta0, and C_d<=2/3. There is no sum-of-individual-errors factor in (R118-B).

## 3. Opposite actual Page receiver marginal and its common-core Gram

On the genuine recentered pure-semiprime U receiver the two labels are actual primes. Their low-residue marginal distributions at respective scales N^t and N^(1-t) in the subpower Page chart are D_t(c)=1-E_t chi_*(c) and D_(1-t)(c)=1-E_(1-t)chi_*(c) on Q units. The normalized unit group product convolution is exactly

  (D_t * D_(1-t))(c) = 1 + E_t E_(1-t) chi_*(c)
                    = 1 + E chi_*(c).                    (R118-U0)

The linear cross terms vanish by uniform-group orthogonality and chi_* is real quadratic. This is a calculation for the two literal factor labels of the semiprime, not the two Goldbach arms. To lift the calculation to the actual receiver, keep a fixed positive angular floor, separate the actual prime factors into dyads, and apply the uniform relative class estimate in section 1 on each true prime scale. The product measure of the two labels is formed before imposing the continuous central product test v(pq/N); approximate that test on the local dyad rectangle by finitely many rectangle tests. Uniform class-density errors are o(1) relative to the ordinary pair mass after the convolution: sums over all Q classes are normalized uniform averages, and the density factors are bounded by 2+o. The same uniform dyad convergence argument used in the prior high-order product note applies, or directly use the uniform PNT in both labels. Since the true exponent sum is log(pq)/L=1+o on the central compact, the product Page coefficient tends to E uniformly at the fixed angular floor (also if b tends to infinity). Both literal labels have positive exponent, so repeated-label and omitted conductor-prime corrections have vanishing normalized mass, uniformly in Q by the subpower bound. The positive angular measure of the recentered U has total one; its average of the displayed constant Page coefficient is itself. Remove the small floor in the original admissible order. This proves (R118-U0) for the actual normalized unsigned U class law, not for an independent statistical model.

The signed low-class receiver density obtained by multiplying the true U count by kappa(n) has modulus at most (R118-U0), since kappa is real and |kappa(n)|<=1; primitive product flags disagree only on already negligible omitted nonunit factors. Apply exactly the weighted Bessel argument of section 2 to this density, with D_U=1+E chi_* and the same low phases. For the actual receiver moments u_g(a,x) and the same pair coordinates

  U_-=(u_g-u_h)/sqrt(2), U_+=(u_g+u_h)/sqrt(2),

the Gram has opposite off-diagonal +E and the pointwise receiver budget is

  sum_pairs [ |U_-|²/(1-E) + |U_+|²/(1+E) ]
       + sum_singles |u_g|² <= 1.                        (R118-GU)

Thus the high/low Page eigenspaces in the true prime and receiver Grams are exchanged. This uses the actual Page bias on two multiplicative prime factors and is not inferred from the square-phase amplitude alone.

## 4. Actual target residue sign of each Page mate

Return to the original all-twist reflection identity (4) for each represented orbit. On the actual admissible B-classes, J_g f(a)=j_g(a) f(sigma a), sigma a=N-a, j_g unit and J_g selfadjoint. For the paired representatives chosen as above, chi_h=(chi_g chi_*)* and

  J_h = j_* J_g,    j_*(a)=chi_*(c)chi_*(N-c) in {+1,-1}.

The phase is independent of the admissible lift c because q_*/(q_*,N) divides B: q_* divides lcm(r_g,r_h) by the actual character product relation, and each represented conductor deficit divides B. The quotient of a divisor by its gcd with N divides that of the larger modulus, and lcm deficits is the lcm of the two deficits. Apply exactly the lift-independence argument of the original all-twist note to chi_* (real case). Also j_*(sigma a)=j_*(a). Such simultaneous lifts exist since outside B every involved conductor prime divides N. Thus the admissible class subsets where j_*=-1 and +1 are each invariant under the reflection, even for nonaligned actual target residue. Write

  alpha = E_{a in A_B(N)} 1_{j_*(a)=-1}.

This is an actual finite arithmetic proportion given by the residue classes and the character, not a model fraction. In particular if q_*|N, j_*=chi_*(-1) everywhere, so alpha equals one for odd Page character and zero for even. More generally it can be computed by the original exact conjugate local coefficients (conditional units) or directly from the finite admissible B-class formula; no numerical orbit occurrence is asserted.

Paired conductors r_g,r_h differ by at most a multiplicative q_*, after any harmless fixed B twist, because each primitive inducing conductor divides the lcm of the other with q_*. Since q_*|Q and Q=N^o(1), their log-conductor exponents differ o(1), and the original Lipschitz taper may be replaced by their common value omega_pair up to o(1) for the bounded family. Singletons retain their own taper. This proof of equal tapers is only in the subpower chart.

Use the original symmetric radial sesquilinear bracket

  <f,g>_R = E_a int W(x) f(a,x) conjugate(g(a,1-x)) dx.

Since J_g acts only on class variables and is selfadjoint, Re <f,J_g g>_R=Re <g,J_g f>_R. For any restricted invariant class set its expectation is the original (unnormalized) restriction. Cauchy with reflection preserves its L² norm. Absorb sqrt(taper)<=1 into each pair's fields (same taper for both) and each singleton field. Integrating the pointwise Gram budgets gives <=alpha on the j_*=-1 set and <=1-alpha on its complement, for the source and receiver separately; divide by that class mass if nonzero to obtain the following dimensionless calculations. There is no dependence on the number of pairs or singles.

## 5. Odd residue branch: actual signed prime-square cancellation, and full bound including singles

On a class set with j_*=-1, the pair's prime-square expression in the actual contact is

  Re <p_g,J_g p_g>_R - Re <p_h,J_g p_h>_R
     = 2 Re <P_-,J_g P_+>_R.

The cross-prime/receiver expression is

  Re <p_g,J_g u_g>_R - Re <p_h,J_g u_h>_R
     = Re <P_-,J_g U_+>_R + Re <P_+,J_g U_->_R.

Let A=sum_pairs ||P_-||²/(1+E), B'=sum_pairs ||P_+||²/(1-E), S=sum_singles ||p_g||². Here norms include the normalized invariant class set and W, and absorbed taper. Then A+B'+S<=1. The corresponding receiver budgets C=sum_pairs ||U_-||²/(1-E), D=sum_pairs ||U_+||²/(1+E), R=sum_singles ||u_g||² obey C+D+R<=1. Cauchy bounds the absolute signed pair prime-square subtotal by 2 sqrt((1-E²)AB')<=sqrt(1-E²), **before** the original factor of 1/2. In particular on the original j_*=-1 class set this paired prime-square term in the normalized annulus has absolute size <=alpha sqrt(1-E²)/2. It tends to zero as the actual Page gap b tends to zero. This is a cancellation of signed equal-taper Page mates despite possibly large individual prime profiles, not a claim their semiprime cross term vanishes.

For the full actual contact of the family (pairs plus unpaired singletons), bound singleton prime quadratics by S. The pair cross and singleton cross total in absolute value is at most

  (1+E)sqrt(A D) + (1-E)sqrt(B' C) + sqrt(S R)
     <= sqrt((1+E)² A + (1-E)² B' + S),

by the receiver budget. Therefore the normalized signed lower on the restricted class set is at least minus half of

  S + 2sqrt((1-E²) A B') + sqrt((1+E)² A + (1-E)² B' + S).

All these are upper bounds on precisely the corresponding signed expression, not a statistical phase rule. Increasing S if necessary fills the source budget to one. Put s=A+B', x=(A-B')/s (when s=0 the cost is at most one); replacing x by |x| can only increase the upper. The bound is

  D_odd(E,x,s) =
    [1-s+s sqrt((1-E²)(1-x²)) + sqrt(1+s(E²+2Ex))]/2,
  0<=E,x,s<=1.

**Exact global upper:** D_odd<21/20. The actual maximum is

  (sqrt((7+sqrt(17))/32)+sqrt((5+sqrt(17))/4))/2
      = 1.0498988... .                                  (R118-O)

Here is a complete elementary optimization audit. On s=0 or E=0 the expression is <=1. On x=0 use sqrt(1+sE²)<=1+sE²/2 and 1-sqrt(1-E²)>=E²/2 to obtain <=1. On x=1 or E=1, bound the expression by [1-s+sqrt(1+3s)]/2, whose maximum is 25/24 at s=5/12. For an interior critical point write u=sqrt((1-E²)(1-x²)), v=sqrt(1+s(E²+2Ex)), and w=x/E. The x and E derivatives of twice D_odd give

  E u=(1-E²)x v,    (E+x)u=E(1-x²)v,
  hence E²=1+w-1/w,  0<w<1.

The s derivative gives 1-u=(E²+2Ex)/(2v), so by substitution u=(1-E²)(1+E² w/2). Squaring and using u²=(1-E²)(1-E²w²) gives

  1-E² w² - (1-E²)(1+E² w/2)² = 0.

Under E²=1+w-1/w, the left side equals exactly
  (w-1)(w+1)(w²+w-1)²/(4w).
This is nonzero because 0<w<1 and E²>0. Thus no interior critical point exists. It remains only s=1. The same x,E derivative equations there, after squaring the first, reduce to

  (w-1)(w+1)²(2w²+w-2)=0.

The unique interior root is w=(sqrt(17)-1)/4, giving E²=1/2, u²=(7+sqrt(17))/32 and v²=(5+sqrt(17))/4. Boundary values already considered are <=1. The critical value exceeds 25/24 (or merely use the larger as a bound). Exact rational upper checks:
  sqrt(17)<412311/100000,
  sqrt((7+sqrt(17))/32)<58958/100000,
  sqrt((5+sqrt(17))/4)<151023/100000.
The latter two follow by squares with the first rational upper. Their sum is <209981/100000<21/10. This completes the strict upper even with unpaired selected singletons.

## 6. Even residue branch: opposite cross cancellation and full bound

On j_*=+1, J_h=J_g, so the true pair prime-square expression is Re <P_-,J_g P_->_R+Re <P_+,J_g P_+>_R. The true cross expression is Re <P_-,J_g U_->_R+Re <P_+,J_g U_+>_R: high prime now meets low receiver and vice versa. This gives a paired cross bound <=sqrt(1-E²) by Cauchy in the two normalized budgets. On the original invariant set the cross term in the actual contact therefore has absolute size <=(1-alpha)sqrt(1-E²)/2, and tends to zero as the Page gap tends to zero. Here it is the cross term, not the prime square, that cancels.

For the whole actual family use the same A,B',S with s=A+B' and fill remaining S when maximizing. The sum of prime costs is <=(1+E)A+(1-E)B'+S<=1+E s. Receiver Cauchy yields cross magnitude <=sqrt((1-E²)s+S)=sqrt(1-E² s). Thus the full debit on this normalized branch is at most

  D_even <= [1+E s+sqrt(1-E² s)]/2
          <= (1+sqrt(2))/2 <1.207107,                    (R118-EV)

where use E s<=E sqrt(s), then Cauchy on y=E sqrt(s) and sqrt(1-y²). It is valid for all E in [0,1], including endpoint zero-eigenvalue interpretations.

Combining the actual two residue sets yields the full same-core subpower Page-family lower

  T_group >= -[alpha*(21/20)+(1-alpha)*(1+sqrt(2))/2] M + o(M).

In particular every odd aligned Page family has debit <1.05 M irrespective of the number of paired/singleton actual selected orbits; mixed target residues are tracked by the explicit alpha. The stronger paired energy cancellation functions in E above are independent of this uniform conservative total. The inequalities are inclusive estimates for one actual family in the original annulus; do not add them to earlier overlapping global or per-orbit bills. At E=1 the source/receiver zero-eigenvalue components vanish as stated; the formulas extend by continuity or directly via the resulting simplified expressions. If the Page zero does not induce to Q, its effect vanishes, or there is no Page, the distinct Page-mate decomposition is unnecessary: use the stronger direct Page-free estimate below.

## 7. Page-free genuine collective polynomial tariff

In the Page-free joint low modulus Q<=N^(eta/5000) chart of section 1 (0<eta<=1/2), (R118-B) gives the true per-class source vector norm squared <=1+delta0. Suppose every actual chosen orbit has relative square order >=3. The per-component cap at each scale t>=eta is C<=2/3+delta0. On actual semiprime labels t and 1-t both >=eta, the componentwise product vector has norm <=C sqrt(1+delta0) because one factor is capped componentwise and the other has the joint Bessel bound; on t<eta the longer label still has the Bessel bound and the shorter factor is bounded trivially by one, so vector norm <=sqrt(1+delta0). Fixed B residue classes of products are averaged with positive normalized weights on the actual label classes, and the true angular density of the lesser label is 2 dt on (0,1/2). The same genuine product/dyad argument as section 3 and triangle inequality on these finite vectors give the joint receiver bound

  (sum_g |u_g(a,x)|²)^(1/2)
       <= sqrt(1+delta0)[C+2eta(1-C)].

This uses no independence of the high kappa signs across disjoint radial scales. The dyad products are genuine literal factor products, and because the list is bounded, the original ordered compactification and limiting floor restoration are valid. Cauchy on the full vector reflected bracket and multiplication by taper<=1 now give the complete SINGLE SAME-CORE group lower

  T_group >= - (1+delta0)/2 [1+C+2eta(1-C)] M + o(M).

For eta=.01, Q<=N^(1/500000), C=2/3+10^-12, this is <.836668 M absolute debit (strict rational comparison). In a Page-free subpower joint Q, delta0 is zero and eta can tend to zero after the true ordered limits, giving 5/6 M when all relative orders>=3 and 1/2+1/pi M when the minimum relative order tends to infinity. Without the extra order condition, the same proof at C=1 gives debit <=1 M (or 1+delta0 in the polynomial chart). These are genuinely collective bounds independent of the number of orbits sharing the same actual core, unlike a sum of R115 individual orbit caps.

## Scope

The new result requires the actual common quadratic-core structure and a joint low twist modulus; no proof puts all the remaining ordinary orbits into one such group. The Page formulas retain a genuinely occurring low-modulus exceptional character if any; they do not assert its occurrence or automatically override the project's distinct very-close-exceptional branch. On the actual Page-bearing same-core group, the signed prime-prime or prime-semiprime mate terms cancel sharply according to the true residue sign, and the full bounded-family debit is rigorously limited even with unmatched singleton orbits. Generic different higher cores, the unrestricted large-square conductor rays and ordinary complementary frequencies are untouched. No improvement of the unconditional reserve, no proof of strong Goldbach, and no direct publication.

### Final independent exact arithmetic replay

The two polynomial factorizations in the odd tariff optimization were expanded and factored exactly with symbolic rational algebra. Squared rational upper bounds on sqrt(17), the two critical radicals, and sqrt(2) passed. The resulting strict odd radical upper is 209981/(2*100000)=1.049905<21/20 with margin 19/200000. A rational witness E=7/10, x=11/20, s=1 has radicals >119/200 and >3/2 respectively, so the actual interior s=1 maximum exceeds the boundary 25/24. The polynomial Page-free tariff at eta=1/100 and C=2/3+10^-12 is .8366666666679934; exact margin below .836668 is 399999601999999999853/300000000000000000000000000. All comparisons used integer fractions, not floating-point acceptance. The source and receiver inverse Gram budgets use separate one-row positive distributions; the signed reflection calculations use their original radial sesquilinear form and do not assume raw measure products.
