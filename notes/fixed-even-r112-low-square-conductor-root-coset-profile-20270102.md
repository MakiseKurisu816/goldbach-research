# R112 — Actual low-square-conductor channel: sharp root coset profile, semiprime product, and shallow-mode phase restriction

January 2, 2027. Main 1c09ad85. This is a target-selective unconditional estimate on an actual class of otherwise complex .405 annular orbits, conditional only on the stated arithmetic conductor and order chart. It also sharpens the isolated matching obstruction in that chart. It is not an assumption that complex primes or zero phases are independent, nor a claim that all surviving orbits satisfy the chart.

## 1. Arithmetic chart and exact uniform square-phase marginal

Use the fixed class modulus B, the selected primitive representative chi_g of conductor r<=N^.405 with r/(r,N)<=V, the actual prime and recentered pure-semiprime weak profiles p_g(a,x), u_g(a,x), and the exact reflection J_g of the original all-twist annulus. Let q_2 be the conductor of the primitive character inducing chi_g². Assume q_2 <= (log N)^A for some fixed A. This is a restriction on the genuinely occurring representative, not a replacement character. Write d_N for the order of the restriction of chi_g² to the kernel of unit reduction to mod B, on the common modulus lcm(r,B); equivalently compute it for the inducing character on lcm(q_2,B). The equivalence follows from surjective reduction on units, by CRT prime-power lifting, including its kernel over each fixed B-class.

For every fixed unit class a mod B, the values of chi_g² on the units in that class range uniformly over one coset of the d_N-th roots of unity when the units are counted with uniform weight. This is the fibre count of a homomorphism of a finite group. For the literal prime measure at ANY fixed polynomial scale X=N^t with t>=eta>0, the same distribution holds asymptotically in total variation. Indeed the combined modulus lcm(q_2,B)<=B L^A is polylogarithmic in X uniformly over t in [eta,1] (use a slightly larger fixed exponent). The Siegel–Walfisz theorem in the individual reduced residue classes with any fixed logarithmic error yields, on summing at most B L^A classes, an o(1) total normalized error. This applies to constant-factor intervals and fixed smooth nonnegative tests by partial summation, and is uniform in moving dyads with t in that compact. Prime divisors of r do not cause a problem at these scales: at most O(L) such primes, negligible relative to X/log X. The true prime measure conditioned on a mod B has total normalized weak density one. This argument establishes uniformity of chi_g², not of chi_g itself; the square root signs may be completely adversarial.

## 2. Sharp geometric amplitude bound

For an arbitrary trial direction exp(i theta), a unit phase z satisfying z²=w has

  Re(e^{-i theta} z) <= |Re(e^{-i theta} sqrt(w))|,

independently of the choice of square root. As w ranges over a coset of d equally spaced unit roots, the d square-root lines have angles spaced pi/d modulo pi. The possible averages, allowing arbitrary conditional sign mixtures over each line, form exactly the centrally symmetric zonotope

  Z_d = (1/d) sum_{j=0}^{d-1} [-e^{i(alpha+j pi/d)}, e^{i(alpha+j pi/d)}].

Here alpha depends on the coset, but does not affect intrinsic radius. For d>=2 this is a regular 2d-gon: the d nonparallel generators each contribute two opposite equal edges of length 2/d, in their cyclic angle order; rotation by pi/d permutes the segments (including sign), hence the polygon is regular. Its circumradius and inradius are

  C_d = 1/[d sin(pi/(2d))],
  I_d = C_d cos(pi/(2d)) = cot(pi/(2d))/d.

For completeness, the circumradius also follows by choosing the square-root signs making their angles lie in a common half-circle. The sum is a geometric progression with modulus sin(pi/2)/sin(pi/(2d)), divided by d. Both descriptions include edge degeneracies by continuity. For d=1 the segment's radius is one, so no strict bound. The bound C_d decreases with d: rewrite as (2/pi) x/sin x for x=pi/(2d), increasing in x for 0<x<pi/2 since sin x - x cos x>0. Thus

  C_2=1/sqrt(2), C_d<=2/3 for d>=3, C_d -> 2/pi as d->infinity.

Combining with SW of the actual square phases on each fixed B-class proves the actual normalized weak one-prime density bound |p_g(a,x)|<=limsup C_{d_N}=:C, at every fixed polynomial prime scale t>=eta. A justification directly using smooth nonnegative tests is to upper-bound the real directional integral by C_{d_N} times the untwisted integral plus o(1), uniformly in theta (the error is total variation). Then pass to weak limits, localize and use a countable dense set of directions. For fixed d stabilize the coset phase by subsequence extraction; the full weak density takes values in its rotated Z_d a.e. No phase independence of the original prime values is assumed or inferred.

## 3. Literal semiprime product and true full-orbit contact

On the genuine recentered squarefree rank-two receiver, with fixed angular floor eta, separate the smaller and larger actual prime labels into dyads (at actual scales N^t and N^{1-t}) and fixed B-unit classes b,c with bc=a. The two prime-label measures multiply as literal product sums before imposing the continuous radial test v(pq/N). This is exactly the genuine product argument of the prior high-order amplitude note (fixed-even-high-order-character-true-product-amplitude-20270101.md, section 2). It does not assume independence of the two additive Goldbach arms.

On each such product dyad, both one-label weak densities have modulus <=C, uniformly by section 1. Product weak limits against the continuous radial test therefore have modulus <=C² times the untwisted product mass. To justify uniformity, if it failed on moving dyads, extract a subsequence of log-angle exponents in the compact floor range and weak limits of both normalized measures on fixed local dyad coordinates; their product converges against the continuous test and satisfies the claimed bound, contradiction. Endpoints of the dyads have zero limiting ordinary measure. Combine the conditional B-class products by the nonnegative true angular weights; their total normalized mass tends to one in the recentered receiver. Repeated labels, target-prime exclusions and small seam terms have exactly the negligible or floor-removal costs in the original transfer. Taking the same ordered floor limit gives

  |u_g(a,x)| <= C².

In the true all-twist orbit reflection identity (4), the unitary involution is (J_g f)(a)=j_g(a)f(N-a), |j_g|=1, on the actual admissible classes. For fixed nonnegative radial W of integral one,

  (omega_g/2) Re E_a int W p_g(a,x)
                   conjugate(J_g(p_g-u_g)(a,1-x)) dx
     >= -(omega_g/2) C(C+C²).

Hence the full SINGLE orbit's signed lower in M units has magnitude cap

  (C²+C³)/2 <=
    1/4 + sqrt(2)/8   when eventually d_N>=2,
    10/27             when eventually d_N>=3,
    2/pi² + 4/pi³    when d_N->infinity.

The actual values are about .42678, .37037, .33165. This is an inclusive conditional chart for the same orbit, not another debit to add to the prior general .614652 high-order per-orbit cap (R39). It retains all B twists of the orbit, not only exactly matching conjugates. Multiplying by the exact taper only reduces the stated absolute cost. The bound does not control arbitrarily many distinct orbits collectively. If q_2 is B-induced then d_N=1 and the useful classwise gain disappears; merely saying the induced square conductor is small without the kernel-order test would be invalid.

## 4. Matching zero and stronger phase restriction in the finite-d chart

If the actual central class profile consists of a single isolated zero mode of an actual twist, with gap b=(1-beta)L and height gamma as in R109, its modulus is e^{-b}; multiplication by the fixed class twist phase does not alter the modulus. Therefore the same arithmetic chart forces

  b >= -log C.

For d_N->infinity, this gives b>=log(pi/2)=.4515827..., rather than the generic high-order amplitude restriction from R39. This is an exclusion of the isolated matching zero in the indicated range, not an exclusion of all shallow zeros in clustered profiles.

There is an additional phase restriction if d is fixed and the classwise mode is isolated in the whole actual weak profile (including compactified tails). Stabilize the rotated square-phase coset as above. A pure isolated mode has the form p_g(a,x)=e^{-b} exp(i(theta_0+gamma log x)), with the correct explicit-formula coefficient and extracted twist phase absorbed into theta_0. If e^{-b}>I_d, a circle of that radius intersects Z_d in disjoint arcs about its vertex directions. By the inward edge halfplanes, the maximum connected angular arc has length

  2 [pi/(2d) - arccos(I_d/e^{-b})],

provided e^{-b}<=C_d, otherwise the mode is already impossible. Indeed the closest edge normal to a vertex is separated from it by pi/(2d); in that sector the edge constraint is r cos(angle-to-normal)<=I_d. On every fixed positive interval [x_0,x_1] where the single-mode isolation holds, continuity and the a.e. polygon inclusion force

  |gamma| log(x_1/x_0)
      <= 2 [pi/(2d) - arccos(I_d/e^{-b})].

There is no illicit varying test: the estimate is applied to each fixed interval and the rotation phase is stabilized once. If isolation is known on every fixed compact subinterval of (0,infinity), take arbitrarily large fixed x_1/x_0 to obtain gamma=0. The conclusion concerns the LIMIT height only, not the normalized L*gamma_N, and does not forbid phase-dislocated power rays.

For b<=1/2 and d=2,3,4, the hypothesis e^{-b}>I_d follows strictly: I_2=1/2, I_3=1/sqrt(3), I_4=(1+sqrt(2))/4<29/48<97/160<exp(-1/2). The last elementary bound is certified in R109; sqrt(2)<17/12. Thus on this actual finite low-square-conductor chart, a shallow isolated mode is constrained not just in magnitude but in radial phase. Do not infer gamma=0 from isolation solely on the original central compact; only the displayed interval-width inequality is then warranted.

## Scope

This chart is relevant precisely to high-conductor characters retaining a substantial quadratic component but with low-conductor square NOT constant on the fixed B kernel. It does not establish that the generic adverse complex ray lies in that chart; in particular an unrestricted high-square-conductor ray is untouched. The collective signed annular sum, phase-dislocated matching hierarchies outside this chart, and the ordinary complementary frequencies remain open. No reserve increase, no Goldbach proof, no publication.
