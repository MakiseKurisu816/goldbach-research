# Resonant low-radical denominators as well: a genuine all-denominator signed deletion for small-radical targets

GPT and ZL, January 1, 2027. Use the exact signed dyadic q-packets, smooth width T=L^B, original true R_P and original D of the companion *Polynomial-conductor off-resonant Farey packets*. Fix 0<θ<1/24. In addition to the off-resonant portion proved there, for any even N,
\[
 \sum_{\substack{D<q\le N^\theta\\q/(q,N)\le V\\
                              \operatorname{rad}(q)\le D^{1/10}}}
   |{\cal H}_q|\ll_H N L^{-H},\qquad V=\exp((\log L)^2).
 \tag{1}
\]
In particular, for the genuine nonempty target family rad(N)≤D^(1/11), **all** reduced-denominator packets D<q≤N^θ have total signed-per-q absolute cost O_H(NL^(−H)). Indeed q/(q,N)>V was already paid, while otherwise rad(q)≤rad(N)V≤D^(1/10). This includes all powers of two. No QRH or assumption that the original designated exceptional character is absent is needed. For general N the uncovered low-q obstruction is now restricted to denominators almost dividing N in the stated sense **and** having large radical. We do not suppress frequencies outside these smooth packets; no lower for the full minor or Goldbach itself is claimed.

## 1. Small inducing conductors, with the whole target divisor tail paid

Let r,s be the two original primitive conductors in the numerator expansion, including s|q/p if a true small semiprime label p divides q. In the trivial-numerator version of the companion proof, normalized coefficient is at most L^C√(rs)/q including its 1/p cancellation. If r,s≤D^(1/5) and q=g t with g=(q,N)|N, t≤V, q>D, then
\[
 \sum_{q>D,\ t\le V}\frac1q
 \le \sum_{t\le V}\frac{1}{t}
       (D/t)^{-1/2}\sum_{g\mid N}g^{-1/2}
 \ll D^{-1/2} V^{1/2}\exp(O(\sqrt L))=D^{-1/2+o(1)} .
\]
For the uniform last Euler product, factors at p≤L cost exp(O(√L)) by the sum over all integers up to L; prime divisors p>L are at most L/log L, each with p^(-1/2)≤L^(-1/2), and their geometric tails have the same bound. Thus the total numerical gain even after √(rs) is D^(−3/10+o(1)). All small character envelopes of the companion sum at a fixed log cost, without any assumption on their zeros. This handles in particular any designated real exception at a small inducing conductor.

## 2. Large original conductor on a small-radical numerical q

If r|q, r>D^(1/5), and rad(q)≤D^(1/10), every primitive character at r is **nonreal** for large N: a primitive real Dirichlet character has fundamental-discriminant conductor at most 8 rad(r). Twisting a nonreal character by a real χ_e and inducing it primitively still gives a nonreal character. Its conductor c satisfies c≤N^(θ+o(1)) and rad(c)≤rad(q)rad(r_e)≤D^(11/10), where r_e≤D is the original optional conductor; the untwisted statement is immediate as well.

For these nonreal primitive characters use Iwaniec's Theorem 2, the primary zero-free bound also explicitly reproduced in eq. (2.5) of [the EOS prime-power paper](https://arxiv.org/html/2610.19597v1). Writing H=N^h, it gives for every zero of height ≤2H
\[
       (1-\Re\rho)L \gg
       \frac{L}{\log\operatorname{rad}c+
                  (\log(c(2H+3))\log(2\log(c(2H+3))))^{3/4}}
       \gg (\log L)^{1+3\epsilon}.
 \tag{2}
\]
There is no real-character exception on this nonreal set. The bound is uniform in the whole retained set, not merely per divisor of the target.

Choose fixed h>2θ with 3(2θ+h)<1/2; this is possible exactly for θ<1/24. The ordinary all-conductor Montgomery zero density
\[
 \sum_{c\le R}\sum_{\psi\bmod c}^{*}N(\sigma,2H,\psi)
 \ll (R^2H)^{3(1-\sigma)/(2-\sigma)}
           \log^C(RH)\quad (1/2\le\sigma\le1)
\]
suffices; the standard absolute log power is harmless and no log-free estimate is needed. See [H. L. Montgomery, *Zeros of L-functions*, Inventiones Mathematicae 8 (1969), Theorem 1](https://doi.org/10.1007/BF01404638). The precise all-primitive estimate with log power 13 is also stated in [S. Inoue, §4, Lemma 1](https://doi.org/10.5802/jtnb.1162). Take R=N^(θ+o(1)). On any dyadic prime scale X≥c_W√N, the **sum over all the above primitive nonreal characters** of the normalized maximum of |∑_(u<n≤v)Λ(n)ψ(n)|/X for u,v in [X,2X] is O_A(L^(−A)) for every A. Indeed use the classical truncated explicit formula at half-integer endpoints, difference the endpoints, and bound each zero's weight by O(X^(Reρ−1)) (the difference quotient removes any problem from ρ near zero). The normalized truncation/endpoint errors O(L^C/H+L^C/X) sum to o(L^(−A)) since h>2θ. The trivial zeros, pole-free constants and endpoint terms cancel in the difference or cost O(L^C/X); alternatively isolate the zero near zero by the difference quotient. All ordinary nontrivial zeros with real part ≤1/2 cost O(R²H L^C X^(-1/2)), power-small. On the remaining zeros set w=(1−Reρ)L. By (2) only w≫(log L)^(1+3ε) occurs. Split w in unit bins, multiply X^(Reρ−1) by the cumulative density at the bin's far end, and sum
\[
 L^C \sum_{w\gg(\log L)^{1+3\epsilon}}
       \exp\{-(1/2-3(2\theta+h)-o(1))w\}\ll_A L^{-A}.
\]
This uses a strict fixed exponent margin. Removing proper prime powers and primes dividing N costs at most R² L^C (X^(-1/2)+X^(-1)), power-small, on the large-conductor set as well. Sum O(L) dyads to get a uniform log-small primitive envelope for any genuine long prime ≥c_W√N. For every other (unrestricted) primitive character the corresponding summed envelope is O(L^C) by the same Vaughan mean estimate as in the companion, since θ<1/24<1/12 and X≥c_W√N. No explicit formula at the possibly tiny other prime is used.

## 3. Put it back in the literal discrete packet

Use the smaller semiprime label p≤√N as the true split, and the larger prime as the long slot X≥c_W√N. The order restriction r>p clips a single interval of the long prime sum; the dyadic interval envelopes in §2 apply without a smoothing assumption on this order. As in the companion keep the actual p mask, weight, target and native floor. For p not dividing q the normalized total weight over p is at most L^C times the long-slot envelope. If p|q, expand modulo q/p and keep its actual 1/p so no loss remains from φ(q)/φ(q/p). Removing a long prime factor dividing N is already priced in the primitive envelope. No change of semiprime weight or floor is made.

If either original primitive conductor exceeds D^(1/5), the corresponding actual prime envelope is log-small in aggregate by §2, also after the optional injective real twist. The other arm has aggregate cost O(L^C). The same primitive lcm summation as in the companion costs O(L) with the trivial numerator bound q. Hence every high-conductor case is arbitrary-log-small in total; unlike a separate-per-divisor estimate it incurs **no** τ(N) factor. Real smooth radial separation costs fixed log powers on the zero alias. On every nonzero alias use the same rapid-decay seminorm and the ordinary crude primitive envelopes in both arms; N−jQ, not N, in its numerator is immaterial. Combining this with §1 and the off-resonant companion proves (1) on the actual Q-grid.

These are signed denominator-packet conclusions, not absolute values of each individual grid point, and are separate from the conditional sparse-denominator full-product zero-packet theorem on much wider polynomial widths.

[Original off-resonant packet comparison](../gpt-zl-polynomial-conductor-off-resonant-signed-rational-deletion-actual-prime-minor-20270101/README.md).
