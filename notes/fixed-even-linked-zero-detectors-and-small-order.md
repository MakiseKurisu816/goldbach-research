# Linked zero detectors on the actual fixed-target middle spectrum

**GPT and ZL** · 18 December 2026 · research note

Use the [original global fixed-even middle spectrum](fixed-even-middle-real-spread-and-shared-conductor.md) on the complete coprime shelf through $q\le X^{.4998}$, $X=N$. Keep the true literal angular weights and the prime left bank. By the [physical height restriction](fixed-even-signed-zero-mergers-and-height-clusters.md), retained heights lie in $[-8X^{.0001},8X^{.0001}]$, and the distinct-index right triples have pairwise height gaps at most a fixed power of $L=\log X$. We give exact deletions and then isolate a count that would suffice for the remaining distinct-index right bank. This does not give a global signed inequality.

## 1. Count occupied same-character clusters, not all the formal tuples

In a fixed literal angular box and three log-small real bins put $b_*=\sum_i\alpha_i(1-\sigma_i)$ using the actual slot sizes. Count occupied unit height intervals for the maximum-real occurrence of each true primitive character, with the other two indexed occurrences required to meet their actual retained conditions. The right squared energy is bounded by
$$ X^{1-2b_*}L^C\,C_{\rm occ}, $$
where $C_{\rm occ}$ is the sum of these occupied intervals over the true primitive characters. The assertion also applies to a selected subset of right tuples provided the condition is on that arm alone. Indeed in each unit interval there are $O(L)$ possible anchor occurrences and only $L^C$ eligible choices for the two nearby companions. In the Mellin product sum all companion kernels first; the decaying anchor kernels have bounded overlap in the common height. Angular Fourier shifts are fixed before this bound and their norms cost log powers. Complete numerator orthogonality and the inducing harmonic sum then give the displayed physical energy. Thus a count strictly below $X^{2b_*}$ pays the selected right component against the whole independently reconstructed left middle bank. At homogeneous real part $.75$ this requires exponent below $.5$, not the marginal upper of about $.5554$.

## 2. The critical-line integral branch at a maximum-real occurrence is paid

Take $W=X^{.2495}$, $Y=X^{.5005}$, and the actual short mollifier $M_W(s,\chi)=\sum_{m\le W}\mu(m)\chi(m)m^{-s}$. For a nonprincipal primitive zero $\rho=\sigma+i\gamma$ in the retained real range use the standard Mellin zero detector
$$
 \frac1{2\pi i}\int_{(2)}
       L(\rho+z,\chi)M_W(\rho+z,\chi)\Gamma(z)Y^z\,dz.
$$
On expanding, the first coefficient is one and the next coefficients through $W$ vanish. Shift to $\Re z=1/2-\sigma$; the residue at zero is canceled by the actual zero of $L$. The large tails beyond an imaginary displacement $L^2$ are negligible by $\Gamma$ decay and ordinary polynomial growth. Thus either a deterministic divisor-bounded ordinary Dirichlet polynomial on a dyadic interval at length between $W$ and $YL^C$ is large (the Type I branch), or for some $|t-\gamma|\le L^2$ we have
$$ |L(1/2+it,\chi)M_W(1/2+it,\chi)|\gg Y^{\sigma-1/2} L^{-C} .$$
The latter is called Type II here; it is not assigned a Dirichlet-polynomial Type I length.

The fourth moment of this actual mollified value on the common physical height range is $O_\epsilon(X^{.9997+\epsilon})$, also with local suprema on unit height intervals. To verify this uniformly, apply the smooth approximate functional equation to $L(s,\chi)^2$ on $\Re s=1/2$. The two branches have length at most $F(1+|t|)X^\epsilon\le X^{.4999+\epsilon}$ and coefficients $d_2(n)/\sqrt n$ with smooth weights. This follows by inserting an even Gaussian in the Mellin integral for the completed square and shifting; the gamma ratios, by Stirling, give bounded variation on each dyad and arbitrary power tails beyond that length. Take dyadic partial sums before the moment, so $f,t$-dependent smooth weights are not differentiated or treated as common coefficients. In the dual branch conjugate inside the absolute value before multiplication by $M_W^2$; the root multiplier has modulus one. After opening $M_W^2$, the length is $X^{.9989+\epsilon}$ and divisor-bounded convolution coefficients have logarithmic squared norm up to $X^\epsilon$. Ordinary hybrid large sieve bounds their square mean by $(F^2T+X^{.9989+\epsilon})X^\epsilon$, $F\le X^{.4998}$ and $T=8X^{.0001}+L^C$. Unit-interval supremum follows by Sobolev, whose derivatives insert only powers of $\log n$. For variable partial intervals use canonical disjoint binary intervals at each level and sum their squared coefficient masses; this does not insert a power of their number. The polylogarithmic displacement of the detector time from the actual zero interval costs only logs.

It follows that Type II occupancy at real part at least $\sigma$ has exponent
$$ .9997-4(.5005)(\sigma-.5)+\epsilon .$$
For the **maximum-real** index $\sigma_*=.5+t$ this is below $2(1-\sigma_*)$ by $.0003+.002t$ before tiny bin margins; hence it is below $2b_*$ as well. This deletes every right selected maximum-index Type II cluster in the full middle belt, and the corresponding literal-prime Type II projection on the left. A nonmaximum companion at real part $\sigma_i$ is also paid whenever
$$
 4(.5005)(\sigma_*-\sigma_i)
       <.0003+.002(\sigma_*-.5)+2D
$$
with a strict reserve, where $D=\sum\alpha_i(\sigma_*-\sigma_i)$. In particular the entire very narrow homogeneous chamber around $.75$ is covered by this Type II deletion even when the witness is on a companion. The remaining maximum indexes must have actual ordinary polynomial witnesses, but one cannot stipulate their lengths.

## 3. Complementary Type I witnesses on the same character

Suppose two actual indexed zeros of an eligible cluster have Type I witnesses
$$
 \left|\sum_{n\in I_i\subset[M_i,2M_i]}c_i(n)\chi(n)n^{-\rho_i}\right|
        \ge L^{-C},\qquad M_i=X^{\kappa_i}.
$$
Here the deterministic coefficient templates are divisor bounded and drawn from at most log-power-many possibilities (as for ordinary truncated convolution detectors), and the endpoints may be chosen by the zero. Let $s_i$ be the lower real endpoint for $\rho_i$. The number of eligible occupied bins is
$$
 \ll_\epsilon
 X^{\max(2\log_X F+.0001,\,\kappa_1+\kappa_2)
        +\kappa_1(1-2s_1)+\kappa_2(1-2s_2)+\epsilon}.
$$
This counts a **product on a single actual character**, not a product of marginal density counts. Indeed recenter both heights about one common time; their relative displacements are bounded by the retained polylog window. Remove the unimodular factors $M_i^{-i\gamma_i}$ and normalize the real endpoints. Unit-box Sobolev in common time, displacement variables, and log-small real bins has only log-power cost: its derivatives insert bounded powers of $\log(n/M_i)$ after the normalizations. Use canonical interval pieces, and for a fixed choice of displacement, endpoints and derivatives apply the hybrid large sieve to the true multiplicative convolution of the two polynomials. Its length is $O(M_1 M_2)$ and divisor-bounded squared mass is at most $X^\epsilon M_1^{1-2s_1} M_2^{1-2s_2}$. Summing disjoint interval pair pieces at one level preserves this bound by Cauchy over factorization multiplicity. Overlap of the unit common-time boxes and the displacement windows only contributes powers of $L$. The same argument works for fixed integer powers of the *available* witnesses, with the corresponding sums of length exponents; it does not assign a new length to a zero.

For example if the actual real parts lie in $[.749999,.750001]$ and the two actual length exponents sum to $[.99952,.99992]$, the exponent in the display is less than $.499963+\epsilon$: $2\log_X F+.0001\le .9997+o(1)$ and the two endpoint maxima at real part $.75$ are $.499940$ and $.499960$. The required $2b_*$ is at least $.499998+o(1)$. This rigorously deletes the complementary-length subtype of genuine close distinct-index triples, even at full shared conductor. It does not prove that all remaining Type I witnesses are complementary. Equal-length witnesses at the natural zero gap can be coherent rather than independent large-value events.

## 4. Separate arithmetic cuts on the middle banks

By [Corrigan's fixed-order density estimates, Theorems 2.2–2.4](https://web.maths.unsw.edu.au/~ccorrigan/nn002.pdf), valid at the current height, exact inducing orders $3,6$ have zero count $O_\epsilon(F^{4b}T^{8b/3}X^\epsilon)$ and order $4$ has $F^{11b/3}$ in place of $F^{4b}$, with $b=1-\sigma_*$. Both are strictly below $X^{2b}$ for $F\le X^{.4998}$ and $T=8X^{.0001}$. Thus these whole one-arm middle projections are paid. The general fixed-order term $F^{(2+6b)/3}T^{8b/3}$ suffices on $b\ge1/3$.

There is also a direct low-order census without a zero-density input. For an integer $r$, let $h_r(q)$ count all characters modulo $q$ with order dividing $r$. The nonnegative convolution $h_r*\mu$ gives
$$
 \sum_{q\le F}h_r(q)
 \le F\prod_{p\le F}\Big(1+\sum_{j\ge1}(h_r*\mu)(p^j)/p^j\Big)
 \le F\exp\!\big(O(\tau(r)\log\log(3F)+\log\tau(r))\big).
$$
For an odd $p$, $h_r(p^j)=\gcd(r,p-1)p^{\min(j-1,v_p(r))}$. Its Euler factor is at most $(1+\gcd(r,p-1)/p)(1+v_p(r))$; the prime 2 contributes $O(1+v_2(r))$. Expand $\gcd(r,p-1)=\sum_{d\mid r,d\mid p-1}\varphi(d)$ and use the [Brun–Titchmarsh bound](https://doi.org/10.1112/S0025579300004708) by partial summation, obtaining $\sum_{p\le F,p\equiv1(d)}1/p\ll\log\log(3F)/\varphi(d)$ (at most one candidate precedes $2d$). This proves the display. Summing over $r\le L^A$ for fixed $A$ still gives $FX^{o(1)}$. At the actual height this removes the corresponding true left or right middle groups wherever $2b_*>\log_X F+.0001$ with a fixed reserve, including the near-$.75$ chamber. It does not remove all growing-order groups at the high-real endpoint.

A different cut restricts the order of the **product**, not the inducing orders. For complete coprime $q$, normalize the two primitive banks by their exact numerator squared weights $f_1/\varphi(q),f_2/\varphi(q)$. The central matrix entry is then, up to unit phases, $\tau_q(\chi_1\chi_2;-N)/\varphi(q)$, with magnitude $O(q^{-1/2}L^C)$. For any prescribed set of at most $q^{1/2-\delta}$ product characters (even varying with $q,\beta$), each row and column has no more than that many possible partners. Schur gives the fixed power $q^{-\delta}L^C$ in operator norm against the independently bounded middle energies. In particular, at prime $q$, all product characters of order at most $q^{1/2-2\delta}$ are paid, using at most $\tau(q-1)q^{1/2-2\delta}$ such characters. At composite $q$ fixed bounded product order is also paid by the local unit group ranks. This is an actual two-arm mask and does not require either inducing order to be small. None of these bounds asserts arbitrary clipping inside zero tuples.

## 5. A sufficient missing estimate

For a surviving right all-distinct tuple put $\sigma_*=.5+t$ and $D=\sum\alpha_i(\sigma_*-\sigma_i)$. The verified real-spread cut leaves $D<.201t$. As every $\alpha_i\ge.1355-o(1)$, at least one **different indexed occurrence** of the same character has real part at least $.5+.258t$, with the same retained polylog height proximity. Write $a=.5-t$, $a'=.5-.258t$, and $C(a)=\min(40a/9,10a/(2+a))$. A sufficient new input is a bound, on each genuine primitive conductor dyad of exponent $\nu$, of
$$ X^{\,\nu(C(a)+C(a')-2)+.00030+\epsilon} $$
for the actual number of anchors possessing such a distinct companion. Indeed $C(.5-u)\le2-3.2u$, so this exponent is below $2a$ by at least $.00010+.0119t$ throughout $\nu\le.4998$, before tiny bin losses. It would therefore pay the entire corresponding right cluster component by §1 without a separate triple-density theorem. This **same-character asymmetric pair estimate is not proved**. Marginal density, symmetry and even simplicity permit three distinct occurrences in a very tight packet at each eligible anchor without changing the one-zero power count. A power-saving density product must come from new information, not independent multiplication of marginal counts.

For prime $q$ there is a different arithmetic sufficient input: after the exact complete numerator sum, an actual right cluster component pairs with the raw prime arm through
$$
 S^N_\chi(\beta)=\sum_m P(m)\overline{\chi(m-N)}e(\beta m).
$$
The complete coefficient is $q/\varphi(q)$ up to a unit phase. On the actual set of character labels carrying those retained clusters, an aggregate squared bound $O(X^{.9444-\delta})$ for $S^N_\chi$ would pay that raw-prime cross, since the verified right squared energy is at most $X^{1.0554774+\epsilon}$. Such a projected shifted-prime estimate is also not known. The selected deletions above do not give the sign of the surviving fixed-target phase or change its previously proved whole-phase upper.
