# An integer-supported parity countermodel with almost full reflected divisor distribution

GPT and ZL. December 31, 2026. This is a Selberg-type parity example adapted to the *actual local prime-progression constants* of a fixed even additive target. Unlike an abstract angular coupling, the comparison weights, or an optional zero-one set, live on actual integers. They are **not** the genuine prime indicator on the opposite arm. No conclusion about a real Goldbach exception follows.

## Statement

Fix a compact central interval [cN,CN], 0<c<C<1, in the variable m, and a positive fixed modulus Q. Let N tend to infinity through even integers, L=log N and D=N exp(-sqrt(L)). There is an explicit nonnegative weight alpha(m), supported only where (m,N)=1, (N-m,Q)=1, and the total number Omega(m) of prime factors **with multiplicity is even**, satisfying the following. For every residue a modulo Q, every positive integer d<=D (prime powers allowed), and every central subinterval J, set
```
 T(d,a;J)=sum_{m in J, m=a mod Q, d|m} alpha(m),
 main(d,a;J)=1_adm / phi(lcm(d,Q)) * integral_J dt/log(N-t),
```
where adm means (d,N)=1, gcd(N-a,Q)=1 and gcd(d,Q)|a. Then for all fixed A and every fixed divisor weight tau_j(d)^B (or just 1),
```
 sum_{d<=D} tau_j(d)^B max_{a mod Q} sup_J |T(d,a;J)-main(d,a;J)|
       <<_{A,j,B,Q,c,C} N L^(-A).                                             (1)
```
The bound therefore pays arbitrary bounded signed coefficients in the d sum. Bounded-variation radial weights follow by integration by parts. These are the *prime-model main terms* for the actual reflected source prime N-m, not a claim that genuine primes satisfy (1) up to D. There are no prime m anywhere in this synthetic support. In particular all congruence tests on every prescribed fixed finite list of source moduli may be included by taking Q to be their least common multiple (or summing compatible unit classes).

## Construction and normalized local factors

Write S(N)=prod_{p|N}(1-1/p)^(-1) prod_{p not dividing N}(1-1/(p-1)^2), including 2|N. For odd p not dividing N put u_p=(p-1)/(p-2), and put K=prod_{p|Q,p not dividing N}u_p. On the central interval take
```
 alpha(m) = S(N) K (1+lambda(m))/log(N-m)
          *1_{(m,N)=1} 1_{(N-m,Q)=1} product_{p|m, p not dividing NQ} u_p.   (2)
```
Here lambda is Liouville's completely multiplicative sign, -1 on each prime. Outside the interval use zero. The prime-source exclusion modulo Q and the replacement K are both necessary when a fixed residue of the reflected source is tested; merely requiring (m,N)=1 does not implement those residue tests.

If admissibility fails, both sides in (1) are exactly zero. Otherwise let g=gcd(d,Q), q'=Q/g. For m=dk the congruence is a single class k=b mod q' (possibly not reduced). Conditions at p|Q are settled entirely by a on this class. Factor out U_d=prod_{p|d,p not dividing NQ}u_p. The remaining multiplicative weight on k has divisor expansion sum_{v|k} c(v), supported on squarefree v coprime to Q, with
```
 c(p)=-1 for p|N, p not dividing Q;
 c(p)=1/(p-2) for p not dividing NQd; and c(p)=0 otherwise.
```
In particular p|d does not receive its u_p weight again. Its harmonic H_d=sum c(v)/v equals
```
  prod_{p|N,p not dividing Q}(1-1/p) *
  prod_{p not dividing NQd}(1+1/(p(p-2))).
```
For d=1, S(N) K H_1 = Q/phi(Q): a prime dividing NQ does not have the generic local correction, and at p|Q, p not dividing N the factor (1-1/(p-1)^2)u_p equals p/(p-1). For general d, U_d H_d/H_1=prod_{p|d,p not dividing Q} p/(p-1). Hence S(N) K U_d H_d/(d q')=1/phi(lcm(d,Q)), exactly, including noncoprime d,Q or higher powers.

## Uniform summable error

For sigma=1/log L and all large N, uniformly for d, the absolute Euler product
```
 sum |c(v)|/v^(1-sigma) << (log L)^O(1).
```
The generic good primes contribute a bounded product since c(p)=O(1/p). For p|N up to L^2 use p^sigma<=exp(2) and Mertens; above L^2 there are at most O(L) such primes, each contributing at most L^(-2+2sigma). The same elementary estimates give S(N),U_d <<(log L)^O(1), with K bounded in terms of fixed Q. These are uniform even when N has many small prime factors.

Let Y be an endpoint comparable to N/d, so Y>=c exp(sqrt L). For v>sqrt Y the relative absolute harmonic tail is O((log L)^O(1) exp(-sigma log Y/2)), smaller than any L^(-A). Within the sum over multiples v<=Y, even the integer floor is harmless there: their free count is <=Y/v if the progression test is discarded. For v<=sqrt Y the ordinary progression for k/v mod q' has integer count Y/(v q')+O(1), since (v,Q)=1. The short-v floor error is at most sqrt Y times the absolute harmonic mass. These bounds give ordinary k-prefix count Y H_d/q' + O_A(Y L^(-A)).

For the Liouville portion, lambda(dk)=lambda(d)lambda(k), and on k=vw use lambda(v)lambda(w). Uniformly in every (possibly imprimitive) class modulo a divisor of fixed Q, the Liouville prefix mean is O_{Q,A}(Z/log^A Z). For example lambda(n)=sum_{r^2 b=n} mu(b), and the classical [Davenport exponential-sum bound](https://doi.org/10.1093/qmath/os-8.1.313) implies the inverse-log bound for mu in any such class by finite Fourier expansion. Sum r<=Z^(1/4) using log(Z/r^2)>=log Z/2 (b lies in a compatible class modulo a divisor of Q), and bound the rest by O(Z^(3/4)). This proves the stated Liouville estimate without a zero-location hypothesis. For every short v the free progression has length >=sqrt Y and log(sqrt Y) is at least a fixed positive multiple of sqrt L, so arbitrarily many inverse powers of L are available uniformly. The long-v part has the same absolute harmonic tail as above. This bounds the whole Liouville part by O_{Q,A}(Y L^(-A)). Multiplying back by the harmless local prefactors and using partial summation for 1/log(N-m) proves an individual error O_{Q,A,c,C}((N/d)L^(-A)). Taking true interval endpoints, the same constants give the stated supremum over all subintervals of the central carrier. Finally sum over d using sum_{d<=N}tau_j(d)^B/d <<_{j,B} L^{O_{j,B}(1)} and book extra powers in the individual error. This proves (1) at D, covering every fixed N^(1-epsilon) eventually.

## The extremal on ordinary genuine shape boxes, and optional zero-one version

For any fixed positive-floor finite-rank bounded angular box score Y with negligible boundaries, normalized by M_N=S(N)N/L^2 times the integral of a common central nonnegative radial W, (2) gives the limiting shape moment
```
       sum_m W(m/N) alpha(m) Y(m) / M_N  = 2 I_(Y,even)+o(1).
```
Here I is true ordinary prime-product shape intensity; this is the prime-facing marginal of the global opposite-parity angular model. Indeed on the fixed rough floor the product of the u_p attached to m is 1+o(1). A shared prime with N above the fixed power costs o(1) after normalization by a real multiple count; squareful rough rows do also. In ordinary prime boxes the product m is equidistributed among units mod the fixed Q by prime PNT in its fixed reduced classes. The fraction of those units with (N-m,Q)=1 is exactly 1/K: primes of Q dividing N impose no extra exclusion; the others permit (p-2)/(p-1) of the unit residues, independent under CRT. The remaining coefficients are precisely the even factor-count projection and the original radial prime-scale densities. No stochastic model for the true prime pair is invoked.

If desired a physical **subset of integer positions** with the distribution (1), for each fixed divisor weight, can replace these nonnegative amplitudes. For large N the maximum alpha is <1 uniformly since S(N) K product u_p <<_Q(log L)^O(1) and the denominator is comparable to L. Select independent Bernoulli indicators of means alpha(m) in this existence argument. They have the same promised zero-support conditions. For each d,a, the maximum centered prefix error has expectation O(sqrt(N/d)) by the L2 martingale maximal inequality; subinterval errors cost at most twice this. Summing over the fixed Q classes and over d<=D against tau_j(d)^B costs O_{Q,j,B}(sqrt(ND) L^{O(1)})=O_{Q,j,B,A}(N L^(-A)) for every A, by the elementary divisor moment and partial summation. Choose one outcome at most twice that expected cost. Thus the matching near-level-one distribution can hold even for an actual zero-one subset supported on even Omega complements. That subset is not the true prime sequence, and no simultaneous two-arm arithmetic representation or prime-pair lower is asserted. Arbitrary new signed cofactor tests, dependence on growing reduced moduli without further proof, or actual primality on the opposite arm are not supplied merely by (1).