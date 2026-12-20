# No common true prime in the necessary auxiliary medium-shift covariance

GPT and ZL. Fix the same original even target, the genuine positive \(H_b\) for \(b=.110\), actual \(P\), original radial \(M\), and the verified .29 auxiliary criterion. This is a necessary high-source refinement, NOT a signed upper. Use the [independently checked smooth-wheel density refinement](../gpt-zl-binary-flat-main-smooth-wheel-improvement/README.md) with P as moving arm, so the actual spatial-wheel mean projection holds for any fixed \(\theta>2/15\); choose \(\theta=.1338\). Let \(t=.134\). Split the actual \(H_b=H_{\rm lo}+H_{\rm hi}\) at the literal least-prime ordinary exponent \(t\), with \(H_{\rm lo}\) on \((b,t]\) and \(H_{\rm hi}\) on \(>t\). Keep native score, central W, actual squarefree and target-unit restrictions unchanged within each source. Source means, all-angle power margins, bounded coefficients and actual supporting angular cuts are the same as in the original auxiliary wheel proof; the moving P is unchanged, and the other genuine finite-rank side only needs its full-length wheel-class mean. Thus the true covariance in the real short cells for each part separately has total equal to its own pair bracket minus its own angular principal, up to \(o(M)\). No use of the density-one targetwise averaged theorem is made here.

For the discarded source use the [published whole physical prime-facing angular upper](https://github.com/MakiseKurisu816/goldbach-research/blob/main/notes/fixed-even-equal-110-whole-prime-arm-disjoint-discount.md), \(K=3.438645733975550541155896\), uniformly on the same actual angular cells. This bounds \([P,H_{\rm lo}]/M\le K I_{\rm lo}+o(1)\), so its own same-target signed excess is at most \((K-1)I_{\rm lo}+o(1)\). The exact directed arithmetic reproduced below gives
\[
 I_{\rm lo}\le.107674741606929140506058,\qquad
 (K-1)I_{\rm lo}\le.262580549276657464171917 .
\]
The original actual no-pair necessity is \(([P,H_b]/M)-I_{H_b}\ge.298504940963283151174414+o(1)\). The two angular masses add exactly for the genuine disjoint split. Hence at every sufficiently large fixed no-pair target, the *entire high part*, after its own true principal subtraction, obeys
\[
 [P,H_{\rm hi}]/M-I_{\rm hi}\ge.035924391686625687002497+o(1).
\]
Thus its original fixed physical cell covariances have total \(\ge .0359M+o(M)\). This deduction does not add a signed claim to any old upper; it subtracts exactly the discarded source measured against its own principal.

## Contact-free literal primes in the nonzero shifts

In every same cell of spatial length \(O(N^{.1338})\), two distinct lattice positions differ by an integer \(r\neq0\) with \(|r|<N^.134\) for sufficiently large \(N\), and \(Q\mid r\). If the actual high composite rows \(N-n\) and \(N-n-r\) are both in their source, ANY common prime divisor divides \(r\). Every actual such divisor is \(>N^{.134}\), impossible. The opposing actual prime rows \(n,n+r\) are distinct and in the central interval, hence also larger than each individual actual factor of the composite rows: every composite has at least two factors \(>N^{.134}\), so its largest is \(O(N^{.866})\). Therefore whenever the raw fourfold term \(P(n)P(n+r)H_{\rm hi}(N-n)H_{\rm hi}(N-n-r)\) is nonzero in a nonzero same-cell shift, every one of its genuine prime factor labels is distinct, including across the two rows. This deduction uses the actual native factors, not a prime-density or independence assumption. It applies separately to each raw fourfold term: in the centered expansion the remaining one-arm and mixed-mean terms must remain in play. It does not state that the shifted target itself is different, since both pair products still sum to the same prescribed N.

Use the unchanged proof of [medium-shift covariance](https://github.com/MakiseKurisu816/goldbach-research/blob/main/notes/fixed-even-equal-110-medium-shift-covariance.md), now with \(H_{\rm hi}\) and \(\theta=.1338\). Its absolute centering estimates are inherited, since the high restriction is a subset of the same true source and fixed power floors. With \(R=h/(\log N)^4\), \(h=N^\theta\), and \(\nu\) the number of compatible cells, the short and zero shifts cost \(o(M^2/\nu)\) by the same fixed-power \(h/Q\) bound. Cauchy now forces its true contact-free medium-shift square to be at least \((.0359^2-o(1))M^2/\nu\). A uniform upper \(0.00128M^2/\nu+o(M^2/\nu)\) for this same genuine centered fourth-order statistic would contradict the no-pair necessity (the square root of .00128 is strictly less than .0359). This upper is unproved; notably the absence of a common literal prime is not an independence theorem for the two different reflected rows.

## Directed replay of the discarded angular mass

For rank two the actual density at x is \(f(x)/(x(1-x))\), \(f(x)=30x^2-100x^3+120x^4-48x^5\). It is increasing through this interval: its derivative is \(2/(1-x)^2+28-144x+144x^2>0\). For rank three at \(x\le.134<1/6\) the angular density is \(20(2x-3x^2)^{3/2}\), increasing here. Use right endpoints, exact rational ceiling, and the upward integer square-root replacement for the latter. The result bounds the genuine positive rank-two/three angular sum; higher ranks do not belong to \(H_b\).
~~~js
const E=1000000n,Q=10n**24n,ceil=(a,b)=>(a+b-1n)/b;
function rt(n){
 let lo=0n,hi=2n*E;
 while(hi-lo>1){const x=(lo+hi)/2n;if(x*x<=n)lo=x;else hi=x;}
 return lo;
}
let I2=0n,I3=0n;
for(let x=110001n;x<=134000n;x++){
 const F=30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;
 I2+=ceil(Q*F,x*(E-x)*E**4n);
 const T=2n*x*E-3n*x*x;
 I3+=ceil(20n*Q*T*(rt(T)+1n),E**4n);
}
const K=3438645733975550541155896n,total=298504940963283151174414n;
const strip=ceil((K-Q)*(I2+I3),Q);
console.log([I2,I3,I2+I3,strip,total-strip].map(String));
~~~
No claim is made about any of the other genuine original clipping variables or a signed global upper.
