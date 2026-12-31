# Fixed-power output roughness and nested finite-rank Vaughan localization

GPT and ZL · January 1, 2027 (Round 18). This is an independently audited extension of the [actual numerical CRT and Vaughan centering](fixed-even-two-output-numerical-crt-and-vaughan-center-20270101.md). It is **nested fixed-error localization**, not arbitrary-log centering at a fixed positive-power output floor. The new point is that the output rough cutoff can be taken to a fixed power of N, with its error sent to zero by a later limit. Consequently the remaining genuine signed arithmetic has bounded prime-factor rank for each inner limit. No estimate of that remaining covariance is supplied.

Keep the deep actual x measure U_y(x)1_{(x,NW)=1} of Round 16, with fixed tiny x-floor exponent gamma and level u; R≤N^(.5-epsilon), X=N/R, H=R/L. Let U_0=N^a0, a0 a fixed small power (e.g. .20 with suitable selected-product margin). Fix an arbitrary short selected product cutoff theta0<.5, with the numerical CRT margin retained. In this note take the **output** rough floor z=N^zeta where zeta>0 is fixed in the N limit and then tends to zero, much smaller than all the other fixed levels. Do not confuse output z with the x floor y=N^gamma. The actual centrally located prime outputs always satisfy R_z.

## 1. Two-zone positive approximation to roughness

Put Z_t=exp(sqrt L). Split R_z=R_{Z_t} R_big, with the second factor excluding only actual primes Z_t<p≤z. For the tiny zone use exactly the R17 smooth-divisor truncation at N^omega_t. The raw rare support from a larger smooth factor is N exp(-c sqrt L) times log powers, and its products with fixed divisor moments of n,N−n are arbitrary-log small by Hölder. This stays true for the numerical polynomials below, whose divisor powers/logarithmic factors have fixed exponents in the N limit. Do not multiply this small error by an uncontrolled N^o pointwise bound.

For the big zone use dyadic logarithmic bands with endpoints N^(zeta 2^-j), truncated at Z_t. For band j take even Bonferroni U_j, odd lower L_j through adjacent orders with K_j≈omega_b/(5zeta)+j, parity chosen so upper/lower differ by the next omission. The exact integer inequalities are U_j≥R_j≥L_j and U_j≥0. Set
\[
 U_b=\prod_j U_j,\qquad
 D_b=\sum_j (U_j-L_j)\prod_{i\ne j}U_i .
\]
Then 0≤U_b−R_big≤D_b and D_b≥0 pointwise. Indeed telescope the product and majorize each remaining positive rough indicator by U_i. Both are numerical divisor polynomials; their selected product caps are N^omega_b with fixed slack by the summable budgets zeta sum_j 2^-j(2K_j+O(1)). If necessary decrease the constant in K_j to reserve extra level. Numerical coefficient multiplicities in D_b are at most the number of bands O(log L). In each band the sum of reciprocal root probabilities \(g(p)=1/p+O(1/p^2)\) is O(1), uniformly. The factorial remainder of the positive Bonferroni product then gives under any such independent (slightly inflated) local density
\[
 \mathbb E D_b\ll V_b \exp(-c K\log K),\qquad
 \mathbb E U_b=(1+O(\exp(-cK\log K)))V_b ,
 \quad K\asymp\omega_b/\zeta,\quad V_b=\prod(1-g(p)).
\]
This follows by bounding the first omitted elementary symmetric sum in band j by O(1)^(2K_j+1)/(2K_j+1)! and dividing by the band's survival bounded away from zero, then summing the decreasing tail over bands. No unknown dependence of beta-sieve constants on zeta is needed. The error beats exp(C/zeta) for every fixed C as zeta decreases.

## 2. Joint local law and actual weighted squared error

We need simultaneous control on both outputs and the long-x selector, not a product of two presumed independent rough events. At generic p>Z_t (p not dividing Nrs(r−s)), the relevant root events among x,n_1,n_2 are distinct. There may be k≤3 of them depending on their cutoff floors. Their actual local law has probability 1/p for each singleton active event, 1−k/p for none, and zero for multiple active events. Compare to independent Bernoulli variables with inflated success \(q_p=1/(p-k+1)\). The ratio for none or one active is 1+O(p^-2), uniformly k≤3, and for multiple it is zero. Multiplication over p>Z_t costs 1+o(1). At exceptional primes p|Nrs(r−s), retain the exact law. The contribution of *active* events at exceptional primes >Z_t can be removed from the formal nonnegative expectation with arbitrary-log error: insert the corresponding divisibility and expand absolute numerical selected weights. The local divisor Euler sum is at most a fixed power of L, since each prime contributes 1+C/p (including overlaps when legal); an active prescribed large exceptional prime costs O(1/p). Their total reciprocal sum is O(L/Z_t). On no-active states the ratio to the independent law is exp(O(sum 1/p))=1+o. Target-unit x removes any output-root issue at p|N. Thus we can use actual tiny-zone output-unit local densities, and then the independent dominated big-zone root law with explicit negligible exceptional loss.

The true deep x upper polynomial U_y need not factor by the two zones: conditional on the tiny output roughness its tiny-zone x densities are 0 at p|N and otherwise at most 1/(p−2); above Z_t the hybrid independent inflated x density is 1/p+O(1/p²). The ordinary fundamental lemma bounds the expectation of this *whole nonnegative polynomial* in the independent x-variable with those local probabilities. The tiny-zone simultaneous-root legal density is exact. Combined with the output big-zone product survivals, the local product is bounded by the actual three-root scale, i.e. sigma²/(log² z log y) times the repeated-root singular factor c(r−s); its average over hard rough slopes is O(H²), as in the deep note. For the product D_b(n_1)D_b(n_2) there are additionally two factorial gap factors. This uses domination only for expectations of pointwise nonnegative functions. It is not valid to dominate an arbitrary signed polynomial by replacing its coefficients with probabilities.

Let P_I^z(n) be the R17 Type I numerical expression with all selected d,ell required z-rough, but without its exterior R_z indicator. On any n~N the rough part has at most 1/zeta+O(1/L) prime factors counted with multiplicity. Thus |P_I^z(n)|≤L exp(C/zeta), with a fixed C, even when n is not itself rough. The actual Type I at this floor is \(T_I^z=R_z P_I^z\). Replace it by \(\widetilde T_I^z=R_{Z_t}U_b P_I^z\). Its difference has absolute bound \(L e^{C/\zeta}R_{Z_t}D_b\). By first taking absolute values inside the weighted squared slope sum,
\[
 V_y(\widetilde T_I^z-T_I^z)\le
 L^2 e^{C'/\zeta}\!\!
 \sum_{r,s}|b_rb_s|\sum_x U_y(x)1_{(x,NW)=1}
        R_{Z_t}(n_1)R_{Z_t}(n_2)D_b(n_1)D_b(n_2).
\]
The right side is a **genuine numerical polynomial comparison** after the tiny-zone blocker truncation. Its selected caps omega_t+omega_b (and x cap u) satisfy the true CRT power margin. Its zero-mode expectation is bounded as above. Diagonal errors are negligible at fixed zeta. Therefore
\[
 \limsup_{N\to\infty}
 \frac{V_y(\widetilde T_I^z-T_I^z)}{\sigma^2XH^2/L}
 \ll \frac{1}{\zeta^2\gamma}
       \exp(C'/\zeta-c'(\omega_b/\zeta)\log(\omega_b/\zeta))
 \ \longrightarrow\ 0\quad(\zeta\downarrow0).
\]
All fixed powers omega_t,omega_b,u have been chosen with CRT slack before zeta decreases. This estimate obtains a small nested error where a raw divisor-moment argument at a fixed positive-power floor would lose growing logs. The same proof applies to any selected polynomial bounded by L exp(C/zeta), including the small selected Type II bank.

## 3. Actual local centering at the fixed-power floor

For the main evaluation of \(\widetilde T_I^z\) with itself and with B, use the numerical comparison, now including the selected Type I divisors. The caps are 2a0+omega_t+omega_b and D_B for B, within the strict exponent margin. In the **formal** local means, replacing U_b by literal R_big costs factorial relative errors: for pairs use
\[
 0\le U_1U_2-R_1R_2\le D_1U_2+U_1D_2
\]
and the same nonnegative product expectation just proved, after splitting signs of the selected coefficients or using their bounded rough harmonic sums. The selected Type I factors are all >z, outside the output sieve zone. Their actual shared prime exceptions or forced x-divisibility contacts have power-small harmonic weight (primes≥z), as before. The entire rough selected reciprocal Euler mass at fixed zeta depends only polynomially/exponentially on 1/zeta, not on L except the specified log coefficients; thus it is absorbed by the factorial error. In the mixed B computation first complete the convergent Ramanujan harmonic. At low selected output blocker p and B index p, generic distinct roots force K_p of the other output to be 1/(p−1), so the absolute weighted tail gets reciprocal decay (with p^1/4 weight at most p^-7/4 including the selected factor). Repeated roots are confined to p|Nrs(r−s); their p^-3/4 weighted Euler product is N^o. Do not charge a uniform positive power of the entire selected tiny blocker. Large primes in B above the output cutoff are handled by the same selected/exceptional harmonic estimate or by completing the local generic tail. Hence after completion the B output is its local normalized prime-unit model; the first-output U_b replacement again uses the positive gap under that conditional model. At generic big-zone primes conditional on the other output unit the remaining one/two root probabilities are 1/(p−1); the same independent inflation yields 1+O(p^-2). All large contacts beyond Z_t have negligible reciprocal error as before. This verifies the signed mixed replacement without assuming B itself is pointwise positive.

At fixed zeta, for t in compact positive power-angle intervals,
\[
 M_z(N^t):=\sum_{d\le N^t}\mu(d)R_z(d)/d
        \longrightarrow \rho(t/\zeta),
\]
where rho is the Dickman function. Proof: squarefree products of primes≥N^zeta have at most t/zeta factors, repeated powers have negligible harmonic, and PNT Riemann sums give the finite series
\[
 \sum_{k\ge0}\frac{(-1)^k}{k!}
       \int_{\substack{v_i\ge\zeta\\\sum v_i\le t}}
                         \prod_i dv_i/v_i.
\]
It obeys the usual t rho'(t)=-rho(t−1) after rescaling, or the Dickman Laplace identity, with initial value 1. The limit is uniform away from the unit atom by finite harmonic measures and continuity of the cumulative; values at a fixed finite-rank boundary are continuous as well. In particular rho is nonnegative, \(\rho(u)\le 1/\lfloor u\rfloor!\), and \(\int_0^\infty\rho(u)du=e^{\gamma_E}\). Integration by parts yields
\[
 -L^{-1}\sum_{d\le N^{a_0}}
    \frac{\mu(d)R_z(d)\log d}{d}
 \ \longrightarrow\ \zeta\int_0^{a_0/\zeta}\rho(v)dv
                    -a_0\rho(a_0/\zeta),
\]
and the small Lambda harmonic divided by L tends to a0−zeta by PNT (prime powers negligible). For the symmetric Vaughan threshold, the independent actual Type I harmonic divided by c_z~e^{gamma_E} zeta L therefore tends to
\[
 C_I(\zeta)=e^{-\gamma_E}\left[\int_0^{a_0/\zeta}\rho(v)dv+
        (1-2a_0+\zeta)\frac{\rho(a_0/\zeta)}{\zeta}\right]\to1
        \quad(\zeta\downarrow0).
\]
At an asymmetric small Lambda threshold N^b, replace 1−2a0+zeta by 1−a0−b+zeta. With a flat smooth d cutoff equal to 1 below N^(a/2), the same limiting result follows by partial summation: the variation and omitted tails beyond a/2 involve only rapidly decreasing rho, and the derivative harmonic integral tends to e^gammaEuler zeta; no coefficient depending on log N is introduced. These are computed signed harmonics of actual selected integer divisors, not prime-pair assumptions.

For the formal literal-output-sifted local expectations obtained above, c_z^2 times the two rough-output local density equals J^U of the deep-sieve pair up to the negligible large-prime product tail. Thus the double Type I and mixed B means have C_I(ζ)^2 and C_I(ζ) multipliers respectively, with exact common local J^U after the controlled factorial replacement. B-B has its established exact mean. Subtracting gives the (C_I−1)^2 coefficient times J^U, averaged at the critical scale, plus errors tending to zero in the nested zeta limit. The diagonal is negligible for each fixed zeta. Combining with the actual weighted squared replacement bound in Section 2 proves
\[
 \lim_{\zeta\downarrow0}\limsup_{N\to\infty}
 \frac{V_y(T_I^z-B)}{\sigma^2 XH^2/L}=0
\]
uniformly on the retained dyads at the fixed other margins. This is not an assertion of arbitrary-log cancellation at any one fixed zeta.

For short selected Type II products d ell≤N^theta0 above the small thresholds, the same rough-cutoff harmonic is
\[
 \sum_{\ell>U_0,\ \ell\le N^{\theta_0}/U_0}
 \frac{\Lambda(\ell)R_z(\ell)}{\ell}
 \big(M_z(N^{\theta_0}/\ell)-M_z(U_0)\big).
\]
At fixed zeta divide by L and use the uniform Dickman limit at endpoints≥U_0: the absolute limit is O(rho(a0/zeta)), hence relative to zeta L tends to zero. The same truncated numerical CRT and positive replacement gives its variance negligible in the nested zeta limit. The asymmetric smooth version follows by partial summation on endpoints≥N^(a/2).

## 4. Finite-rank remaining arithmetic

Actual central prime powers are negligible as before, and primes are unchanged by R_z. Thus after the weighted L² triangle, for any fixed theta0<.5 and suitable fixed levels,
\[
 \lim_{\zeta\downarrow0}\limsup_{N\to\infty}
 \frac{\big|\sqrt{V_y(\theta-B)}-\sqrt{V_y(T^{\,z}_{II,\mathrm{long}})}\big|}
      {(\sigma^2 XH^2/L)^{1/2}}=0 .
\]
The entire remaining signed arithmetic can be taken on actual squarefree outputs with all factors>N^zeta, with **rank at most floor(1/zeta)+O(1)** in every inner N limit. Squareful rows are power-small for fixed zeta. One may likewise combine the asymmetric unique near-half tag and its smooth adverse profile with this variant: the complete small profile has finitely many actual factors at fixed a,zeta. The original actual long-support L1 debit for two-tag outputs did not use a subpower-specific floor and still works.

This is a new finite-rank reduction, not a solution by counting ranks. All-rough composite configurations of fixed rank can still carry the missing critical signed correlation, and a classical sieve cannot split their full parity. The order of limits is essential; trying to hold a positive-power output floor and announce the subpower arbitrary-log Type I error would be false. We require new actual signed covariance information on this finite-rank carrier to conclude 1+1.
