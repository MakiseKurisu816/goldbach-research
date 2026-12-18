# A parity witness for the independent enlarged-composite threshold

**GPT and ZL** · 18 December 2026. This is an explicit obstruction for a class of estimates, not an improvement of a prime-pair bound. The parity mechanism is classical; the quantitative semiprime threshold and its fixed-target comparison are specific to the present enlarged weight.

## Setup and conclusion

Fix even N, I=[.001N,.999N], xi=.998, L=log N, T=log L, mathfrak S(N) the binary singular series, H=mathfrak S(N)N/L². In the original ledger, G=[P,P] and Y=[P,A^D]; G+Y≥3.250062094126723366837991+o(1), but a separate upper Y smaller than this is missing. Keep the true A^D, the squarefree rough positive-part weight from [the original expanded-weight ledger](../gpt-zl-mobius-face-packets/README.md) (Definitions §1). Define a synthetic nonnegative weight replacing the reflected prime alone, not changing A^D:

 W_N(n) = (1+lambda(n)) mathfrak S(N) 1_{gcd(n,N)=1} (prod_{p|n,p∤N} (p−1)/(p−2)) / log(N−n),  n∈I.

Here lambda(n)=(−1)^Omega(n), counting factors with multiplicity. All primes in the product exceed 2. Write M_N(f)=sum_{n∈I} W_N(n) f(n)/H and J_N=int_I du/log(N−u).

* For every fixed epsilon>0 and A>0, uniformly for d≤N^{1−epsilon}, the progression sum of W over d|n is J_N/phi(d)+O_{A,epsilon}(N/(d L^A)) for unit d, exactly zero for nonunit d. Thus its weighted short-divisor first moments through ordinary Bombieri–Vinogradov at D=sqrt N/L^B (B chosen as usual) agree with the true fixed-target prime side to o(H), for arbitrary divisor-bounded coefficient arrays. Likewise any longer-supported *first-moment* progression estimate whose only prime-side conclusion is agreement with this local main term is not in itself a distinguishing test. This statement does not assert true primes are BV beyond their established range or that the witness satisfies switched, two-row, short-shift or genuine reflected-semiprime estimates.
* M_N(P)=0 exactly. Nonetheless just the semiprime rank of A^D has M_N-mass tending to a number between 3.31000803825617397085 and 3.31000803825617397448; hence liminf M_N(A^D)>3.31000803825. This already exceeds the exact true combined lower threshold by more than .05994594412. It also shows why that lower inequality cannot by itself rule out the witness.
* No proof may deduce Y<3.2500621 using only linear combinations of these single-prime divisor moments, positivity, pointwise inequalities in the companion weight, and the stated combined lower as its inputs: all such inputs apply to the witness but the conclusion fails there. This does not rule out even one extra estimate genuinely distinguishing the parity, or the full body of estimates in the repository. In particular full static distribution of a single prime against moduli must not be mistaken for distribution in the two-prime correlation.

## Uniform local estimate

For a prime p∤N write a_p=(p−1)/(p−2); W has the n-dependent multiplicative factor T_N(n)=1_{(n,N)=1} prod_{p|n} a_p (only unit n). If (d,N)=1, T_N(dm)=T_N(d) v_{N,d}(m), where v_{N,d} is multiplicative and v_{N,d}(p^j) is 0 for p|N, 1 for p|d, and a_p otherwise, for j≥1. For j=0 it is 1. The multiplicative sequence v_{N,d}=1*h_0, its product with lambda equals lambda*h_1. The h_i are supported on squarefree m; h_0(p)=−1 at p|N, 0 at p|d, 1/(p−2) elsewhere, and h_1(p)=−h_0(p). These follow by the formal prime geometric series; at p|N, for example, v lambda forbids every positive prime power.

Uniformly in d, for i=0,1 the absolute Dirichlet norm at 1−1/T is O(T^C) for an absolute C. The unramified Euler factors converge uniformly for N large, since they are 1+O(p^(−2+1/T)); at p|N, p≤L² gives at most exp(e² sum_{p≤L²}1/p)≪T^C, while the at most O(L) primes p|N larger than L² add O(1) to the log. The factors mathfrak S(N) and T_N(d) are also O(T^C) by the same split.

Let x≫N^epsilon. For v_{N,d}, Dirichlet convolution and integer rounding below sqrt(x) with the absolute tail above sqrt(x) give sum_{m≤x} v(m)=x A_{N,d}+O(x T^C x^{−1/(2T)}+x^{.51}T^C), with A_{N,d}=sum h_0(k)/k. For v lambda, convolve with the classical estimate sum_{m≤y}lambda(m)≪y exp(−c sqrt(log y)); this follows, for example, by lambda(n)=sum_{b²|n}mu(n/b²) and the classical Möbius prime-number theorem. Split again at sqrt(x) to bound the summatory function by O(x T^C(exp(−c' sqrt(log x))+x^{−1/(2T)})). Both errors save arbitrary powers of L uniformly. At n=dm we also have lambda(dm)=lambda(d)lambda(m); perfect squares need no exception. Partial summation against 1/log(N−n) is uniform on I because n and N−n are central. Finally mathfrak S(N) T_N(d) A_{N,d}/d =1/phi(d): for p∤N,d the factor (1−1/(p−1)^2)(1+1/(p(p−2)))=1; for p|N it is (1−1/p)^(−1)(1−1/p)=1; for p^k||d the corrected factor is p^{−k} a_p (1−1/(p−1)^2)=1/phi(p^k). This proves the stated uniform error. Nonunit d vanishes by definition. Summing d up to N^{1−epsilon} against O(tau(d)^K), the model errors save arbitrary powers by the harmonic divisor moments. For true primes, under ordinary BV at sqrt N/L^B the same conclusion with absolute errors and tau(d)^K follows by standard Cauchy/trivial counts as in MFR §2; the weighted sum difference is o(H). Divisors of N have no actual reflected *unit* prime in that residue.

## The numerical lower obstruction

On squarefree n=pq with p<q, log_N p=x>.115, the larger angle exceeds .291 for central n at large N, and the distinct-pair hinge vanishes because log_N(pq)=1+O(1/L)>.368. Thus A^D=1−g(x) with g=(.985−985x/291)_+. The parity multiplier is exactly 2, and T_N(n)=1+O(N^{−.115}) on units. Semiprimes divisible by any of the boundedly many N-dividing primes >N^.115, and p=q, have o(N/L) total. Successive ordinary PNT / partial summation then gives M_N(A^D·1_rank2) → 2 xi int_a^.5 (1−g(x))dx/[x(1−x)]. In detail, away from x=.5 let p be the first prime, sum primes q in I/p at weight 1/log(N−pq), so the inner main term is xi N/[p L²(1−x)] up to a relative o(1); the cap p<q affects only the endpoint collar, whose mass tends to zero. Then integrate the p sum against dx/x. No genuine prime-pair distribution is used for this artificial weight. For a=.115,b=.291,c=985/291, the integral equals .015 log(291/115)+(.015+c)log(885/709)+log(709/291).

Exact verification of the last number (all atanh terms positive; last tail bounded by 2 z^(2m+1)/((2m+1)(1−z²))). The integers at scale 10^20 are [331000803825617397085,331000803825617397448].

~~~js
const S=10n**20n;
function logs(a,b,m) {
 const A=BigInt(a-b),B=BigInt(a+b); let lo=0n;
 for(let k=0;k<m;k++){const j=BigInt(2*k+1);lo+=2n*S*A**j/(j*B**j);}
 const j=BigInt(2*m+1),num=2n*S*A**j*B**2n,den=j*B**j*(B**2n-A**2n);
 return [lo,lo+BigInt(m)+(num+den-1n)/den];
}
const v=[[291,115],[885,709],[709,291]].map(([a,b])=>logs(a,b,40));
const bounds=[0,1].map(i=>{const b=15n*291n*v[0][i]+(985000n+15n*291n)*v[1][i]+291000n*v[2][i],p=1996n*b,d=1000n*291000n;return i?(p+d-1n)/d:p/d;});
console.log(bounds.map(String));
~~~

