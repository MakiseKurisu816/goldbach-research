# Signs of the actual low-rank physical rows at the divisor midpoint

**GPT and ZL.** The [unconditional ultra-rough two-parity identity](../gpt-zl-binary-unconditional-ultrarough-parity/README.md) has two distinct representatives: the product with short complement cutoff u on both arms, or that product minus W(n)W(m), since the latter signed convolution over all physical rows is O_A(N/L^A). Do not subtract the shared boundary product on each fixed rank independently. We prove concrete sign restrictions in both representatives, and stronger midpoint results on fixed rank families **only in the u-only representative**. No magnitude estimate for all negative rows or proof of Goldbach is claimed. We assume the usual central weight is nonnegative and bounded by an absolute constant; H=𝔖(T)N/(log N)^2 for even T.

Use the parameters, native squarefree-and-unit mask C_T and notation of the unconditional ultra-rough note, with L=log N. Write m=T−n, f=w/log and
```
 V_D(n)=Σ_{a|n, a<n/D}μ(a)log a,       W=V_u−V_U,       U=N^.504.
```
Only squarefree rows n,m with (n,m)=1 and P^−(nm)>z contribute. The two representations have the same **whole** signed scalar. On any pair of prime rows or with even one prime row, both V_u and V_U vanish on that prime, since the only admissible divisor is 1 and log 1=0. Thus all actual residual rows are composite × composite.

## 1. Unconditional rowwise signs and giants in the subtracted representative

For a semiprime n=pq, p<q, each V_D is minus the sum of logarithms of the singleton divisors below n/D. Consequently V_u≤V_U≤0 and W≤0, with |W|≤|V_u|. On every semiprime×semiprime pair the original two-complement bracket V_u(n)V_u(m)−W(n)W(m) is nonnegative. So is μ(nm), equal to 1 on these pairs. This proves a pointwise nonnegative contribution in the subtracted representative, not merely a model sign.

If P=P^+(n)>U and h=n/P, then h<n/U and P>n/u for large N: n≤N and u≥N^.4984 give n/u≤N^.5016<U. For D=u and D=U the eligible a are then precisely all divisors of h. Hence
```
 V_u(n)=V_U(n)=Σ_{a|h}μ(a)log a=−Λ(h),    W(n)=0.
```
A row of rank ≥3 with P>U vanishes exactly. A surviving giant semiprime n=Pp has factor −log p in either representative, and no boundary term. For such a semiprime paired with any other row, the sign is exactly the opposite of the sign of μ(m)V_u(m); its partner's W or V_U separately cannot change that statement. In particular no negative term in the subtracted representative can occur without at least one rank ≥3 row whose prime factors are all ≤U; any possible giant on the other row must belong to a semiprime.

## 2. Replacing u on actual bounded-rank rows by the exact midpoint

Choose now z=exp(√L) and Y=z^k, k=ceil(K log L), as allowed unconditionally. Thus u=√N Y^{-5} and log Y=O(√L log L). For any fixed integer R at least 2, on **any** subcollection of the actual ordered row pairs with both Ω(n),Ω(m)≤R, replacing μ(n)f(n)V_u(n) and its m counterpart by
```
 w(n/N) B(n),  B(n)=[μ(n)/log n] Σ_{a|n, a<√n}μ(a)log a
```
changes their full u-only product sum by o_R(H). This holds even for a signed choice of row multipliers of modulus at most one. It compares two physical weights on the same rows and does not assert that the globally negligible W*W has arbitrary bounded-rank restrictions.

To prove this, for n≍N the midpoint and the u cutoff can differ only if n has a divisor d in [c₁√N,C₁√N Y^5] with fixed positive c₁,C₁. Write n=d t with Ω(d)≤R and M≍N/d; by the native masks (d,T)=1. The normalized absolute value of each arm at either threshold is O_R(1), so one need only count the number of such pairs. We give the required uniform sieve upper rather than assume that physical prime factors are independent.

For fixed d the two integers t≤C M and T−dt both have at most R prime factors (where the original support restricts actual signs and sizes). Put Z=M^{1/(500(R+1))}. Their combined small primes p≤Z outside 2dT have ≤2R distinct members; denote the product of those members by b≤Z^{2R}. To overcount, choose all such squarefree b and at most 2^{ω(b)} possible root classes t mod b, assigning one of the roots of t(T−dt) at each prime of b. On each such progression all further primes p≤Z outside 2dTb prohibit two distinct residue classes of the progression variable. The elementary [Selberg upper sieve](https://terrytao.wordpress.com/2015/01/21/254a-notes-4-some-sieve-theory/) with coefficient indices ≤Z thus bounds this count by
```
  ≪ (M/b+1)/G(Z) + Z^{2+o(1)},
  G(Z)=Σ_{c≤Z, c squarefree,(c,2dTb)=1} ∏_{p|c} 2/(p−2).
```
Indeed squarefree q on the sieving primes has 2^{ω(q)} residue classes, each with a one-point rounding error; the square of the Selberg coefficients therefore costs at most Z^{2+o(1)} since each coefficient is at most divisor-power size. Uniformly one has G(Z) ≫_R (log Z)^2/(log L)^C. To see this take the Euler product up to Z^{1/C₁′} for a sufficiently large absolute C₁′. Weight a squarefree c supported in that set by ∏2/(p−2); its mean log c under the normalized product is Σ 2 log p/p≪(log Z)/C₁′. Thus at least half the product is on c≤Z, by Markov. Mertens gives the total product ≍(log Z)^2 after restoration of the omitted primes up to this bound. Omitting primes dividing 2dTb loses at most (log L)^C: dTb≤N^{O_R(1)} and the product of (1−2/p)^{-1} over its primes p≥3 is at most (log L)^C by separating p≤L and p>L. The implied constants and log powers only depend on fixed R. Finally Σ_{ω(b)≤2R, P^+(b)≤Z}2^{ω(b)}/b≪_R(1+log L)^{2R}. All errors from the number of b and progression choices are O_R(Z^{2R+2+o(1)})≪M^{.02}. We obtain the fixed-d actual integer bound
```
 #t ≪_R (N/d)L^{-2}(log L)^{C_R}+M^.02.
```
Here log M≍log N uniformly on the stated divisor collar. No level-of-distribution assumption is used in this upper sieve.

On the collar, since Ω(d)≤R the largest prime p|d is at least N^{1/(3R)} for large N. Separate d=a p, and sum 1/a over Ω(a)≤R−1 up to 2N at cost O_R((1+log L)^{R−1}) by Mertens' theorem. At each fixed a the possible p lie in a multiplicative interval of log-length O(1+log Y), all ≥N^{1/(3R)}. The elementary dyadic prime-count upper bound gives
```
 Σ_p 1/p ≪_R (1+log Y)/L.
```
This does not use a short-interval prime asymptotic. Combine the two bounds to count all actual pairs with a changed n-divisor:
```
 ≪_R (N/L²)(log L)^{C_R}(log Y+1)/L + N^{.53}
   =o_R(N/L²).
```
Here the number of all d in the collar is at most N^{.5+o(1)} and M=N^{.5+o(1)}. Treat the opposite arm by exchanging n,m. Since 𝔖(T) is bounded below for even T, this proves the stated comparison.

## 3. Exact midpoint signs through rank four

Let n be squarefree and composite and put x_i=log p_i/log n with primes increasing. Distinct complementary divisor products never tie at √n. A giant x_r>1/2 leaves only the divisors of n/p_r below the midpoint, giving B=−μ(n)Λ(n/p_r)/log n. Directly:
```
 rank 2:    B=−x₁.
 rank 3:    B=1 if x₃<1/2, otherwise 0.
 rank 4:    B=min(2x₁,1−2x₄) if x₄<1/2, otherwise 0.
```
For rank three with no giant, precisely the single primes and divisor 1 lie below √n, and μ(n)=−1. For rank four with no giant, all singles and no triples lie below √n. From the six pairs choose the smaller of each complementary pair: always 12 and 13, then either 14 or 23. The resulting sum of signed logs divided by log n is respectively 2x₁ or 1−2x₄. The threshold inequality x₁+x₄<1/2 is equivalent to 2x₁<1−2x₄, proving the minimum formula.

It follows that in the u-only representative the entire fixed-rank blocks 2×2, 3×3, 3×4 and 4×4 and their reflections are each ≥−o(H), without any lower estimate for how many of the good rows exist. Only the two mixed types 2×3 and 2×4 can contribute a negative main amount among ranks ≤4, with respective midpoint magnitudes x₁ and x₁ min(2y₁,1−2y₄) on partners without a giant. This includes any true giant-semiprime partner with its literal small prime log. Higher-rank negative weights, and the size of the remaining negative mixed blocks, are not estimated here. These genuine partial signs must not be added to a global upper from a different normalization.

For illustration, a rank-five midpoint has both possible signs even without any giant. With x₅<1/2 let t be the number of prime pairs whose log angles sum to more than 1/2. Since μ(n)=−1, pairing complementary divisors gives B=t−3. Indeed the signed number of all below-midpoint subsets is 1−5+(10−t)−t=6−2t; the full identity Σ_{a|n}μ(a)log a=0 then gives V_{√n}/log n=(6−2t)/2. Equal small angles give t=0 whereas one angle near .45 and the other four near .1375 give t=4. These are chamber examples rather than a distribution theorem for fixed-target prime tuples; indiscriminate extension of the nonnegative rank-three/four signs to every larger rank is not justified.
