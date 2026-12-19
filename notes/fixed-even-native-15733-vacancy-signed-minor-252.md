# Fixed-target .15733 joint minor condition from literal carrier vacancy

**Follow-up:** [the complete lifted payment](fixed-even-native-15733-252-complete-lifted-payments.md) gives an alternative wide-base residual on the same signed criterion; it does not assert cancellation of arbitrarily clipped inner terms.

**GPT and ZL.** This is a new conditional comparison on the original fixed even target, flat detector, same \(a=.15733\) high clip \(H\), same \(b=.110\) exterior \(A_b\), same true \(S=P+H\), original radial weights and \(M=\mathfrak S(N)J_N\). No upper on the remaining integrated pressure is established. The result does not prove Goldbach, does not replace a measured term by its average, and does not add any credit to the auxiliary equal-.110 single pair.

## Re-evaluate the genuine same-carrier allowance

Write \(L_+=U_{+,2,3}\), and denote by \(L_i\) its actual positive score in the \(i\)-th least-angle macro. Reuse the [original matched companion](../papers/gpt-zl-binary-flat-native-final-110-matched-companion/README.md), its exact original winning \(B\)-rows, raw carrier rates, and above-cut upper caps \(w_i\). Put \(m_i=[P,L_i]/M\). For every macro above the exterior cut, its underlying weighted carrier uses the true marked minimum and a quotient floor at most .170. Its pointwise score is \(F_2(x)=30x^2-100x^3+120x^4-48x^5\) at actual least angle \(x\), with the same radial weight. Its old \(B\)-coupon is charged once. The positive part of the macro score is bounded by the raw carrier. Thus its unused actual score outside the \(B\)-rows is nonnegative and, after pairing, its sum with \(m_i\) is at most \(w_i+o(1)\).

On a genuine rank-three row with \(b<x\le a\), true second angle \(y>.170\), and true third \(z=1-x-y\ge y\), let \(R_3=60xyz(2(x^2+y^2+z^2)-1)\), the negative of its native signed score. Such a row passes the winning quotient floor in its own macro. It lies outside the old \(B\) rows (on genuine rank three their second angle is at most .159). Define \(V_3=F_2(x)-(-R_3)_+\) on exactly these genuine rows, zero elsewhere, retaining the original row weights. For actual ranks 4, 5 and 6 on the same least- and second-angle support define their vacancy to be the entire \(F_2(x)\); none is in \(L_i\), which has only ranks two and three. Together with \(V_3\) call the resulting genuine score \(V_*\), zero outside these ranks. There are no larger ranks on this support since \(.110+6(.170)>1\). The original exact 10,587 \(B\)-winner boxes have upper second endpoint at most \(44340/280000<.170\): this is the maximum of the fourth entry `hi` in the returned `bank` rows of the same wrapper, before testing any additional carrier cut. This applies to every occupied \(B\)-row, not just its rank-three portion. This is **part of the unused score**, not an additional credit on top of it. The actual \(L_i\) score is \((-R_3)_+\) on rank three and zero on all selected higher ranks, so \(V_*\ge0\). Put \(v_i=[P,V_{*,i}]/M\). One gets \(m_i+v_i\le w_i+o(1)\) in the same actual carrier, without a second charge of its .6/1.5 coupons. Limiting and physical angle support are matched with inward boundaries and negligible fixed-floor radial errors as in the old proof.

The original proved lower is \([S,L_i]/M\ge f_i(m_i)+o(1)\), with \(f_i(t)=\max(B_i,t+\Phi_i(t))\) and \(\Phi_i(t)=200^{-1}\sum_h(c_{ih}-t)_+\), retaining the old deficits and both analytic lower branches. At the old cap the second branch is active in each of the original 237 above-cut macros; the exact numbers of active deficits, counting equality for the left slope, are 76 through 84 in respectively \(34,44,25,25,25,23,23,24,14\) macros. For reproduction, in the original above-cut wrapper after \(\texttt{group}\) compute:
~~~js
const ds=Array.from({length:RN},(_,i)=>max(0n,b-ce(k*(rank+bins[i+1]),Q)));
const fac=win*R+ds.reduce((t,z)=>t+max(0n,z-win),0n);
if(f*R>=fac) throw Error("unexpected active constant");
const count=ds.filter(z=>z>=win&&z>0n).length;
~~~
The convex supporting line at \(w_i\) now gives
\[
 f_i(m_i)-2m_i\ \ge\ f_i(w_i)-2w_i+1.38(w_i-m_i)+o(1)
 \ \ge\ f_i(w_i)-2w_i+1.38v_i+o(1).
\]
Changing the branch away from the cap does not harm a supporting lower. The directed wrapper rounds the cap value outward; regarding its finite deficits as rationals preserves the displayed inequality. Charge the unchanged below-cut comparisons once.

On the original no-prime-pair branch, the exact exterior identity gives \([P,F_b]=[P,H]+\sum_{i>b}[P,L_i]+[P,E_b]-[P,A_b]\) with the true adverse part \(E_b\). Inserting that identity into the preceding matched comparison leaves the **necessary** inequality
\[
 \frac{2[P,H]+[S,L_+]-2[P,A_b]-1.38[P,V_*]}M
 \ \ge\ T+o(1),\qquad T=4.296369192229678739924764 .
\]
Here \(T\) uses the original exterior signed calibration, the same true adverse cap, and the same directed companion \(c\). An upper with fixed slack below \(T\) thus suffices on that branch. The quantity uses the new actual vacancy **in place of**, not alongside, the original marked amplification. It is not the detached scalar or a use of a positive average as a fixed-target bound.

## Fixed-target major center, and a single sufficient signed minor bound

For a small fixed \(\epsilon>0\), let \(L_\epsilon=L_+1_{P^->N^\epsilon}\). The omitted actual paired mass is \(O(\epsilon^2M)\): for the genuine small least angle \(x\), the native positive rank-two or rank-three weight is \(O(x^2)\); in rank three the other two factors are at genuine fixed positive powers. Freeze the actual small prime label (and the next actual factor in rank three). The terminal prime and opposite true high-rough integer are bounded above by a two-linear-form upper sieve on the real progression. After summing genuine label reciprocals, the removed mass is \(O(M\sum_{q\le N^\epsilon}(\log_N q)^2/q)=O(\epsilon^2M)\). Small contacts with frozen factors are finite Euler corrections paid in this same upper; true target contacts and square exceptions are handled on their original physical rows. This is a fixed-target comparison.

The four genuine fixed-floor terms are represented by the one signed polynomial
\[
 2\widehat P\widehat H+(\widehat P+\widehat H)\widehat L_\epsilon
      -2\widehat P\widehat A_b-1.38\widehat P\widehat V_*.
\]
For literal torus arcs with reduced denominator \(q\le N/(\log N)^{B+5}\), width \((\log N)^B/(qN)\), use the [actual fixed-target prime-product major computation](../papers/gpt-zl-binary-flat-native-one-eighth-combined-minor-arc-target/README.md) and [narrow-core extension](../papers/gpt-zl-binary-flat-native-one-eighth-narrow-rational-cores/README.md). The same argument applies separately to all four products here: each actual factor exceeds a fixed positive power, ranks are bounded, and every angular knot or polygon cut is piecewise Lipschitz with a bounded number of one-slot endpoints. For fixed log-power moduli, apply genuine SW successively on actual factor slots and return the original radial profile; the residue coefficient is the exact unit average \(\mu(q)/\varphi(q)\). Fixed log-power denominators cannot meet a genuine fixed-power factor. On larger denominator bands the diagonal energies are \(O_\epsilon(N/\log N)\) for each arm (freeze factors other than the actual largest one and use prime PNT upper and bounded reciprocals). The common-offset additive large sieve therefore makes their arc contribution \(o(M)\) as in the cited extension. The remaining principal is the product of the true one-sided angular masses. These steps identify the principal for **each fixed target**, independent of any dyadic averaging of the left-right product.

The angular center is bounded above by
\[
 2I_H+(1+I_H)I_{L_+}-2I_{A_b}-1.38 I_{V_*}.
\]
Use the [original directed angular computation](../papers/gpt-zl-binary-flat-native-110-measured-pressure-dyadic-mean/README.md) for the first three quantities (its numerical angular integrals, not a bound on its pointwise pressure). For the rank-three piece \(V_3\) the genuine ordered angular density is
\[
 \frac{F_2(x)}{xyz}-60\bigl(1-2(x^2+y^2+z^2)\bigr)_+ .
\]
For fixed \(x\), integrating the first term over \(.170<y\le(1-x)/2\) gives
\[
 \frac{F_2(x)}{x(1-x)}\log\frac{.830-x}{.170}.
\]
For the second term put \(s=(1-x)-2y\). Its support in this interval is exactly \(0\le s\le\sqrt{2x-3x^2}\), since \((.660-x)^2>2x-3x^2\) throughout the chosen \(x\) interval. Thus its integral is \(20(2x-3x^2)^{3/2}\). Evaluate the first integral by the lower endpoint for the positive algebraic factor and the upper endpoint for the decreasing log. The factor \(F_2(x)/x\) is increasing here: its derivative \(30-200x+360x^2-192x^3\) is positive throughout the interval, and \(1/(1-x)\) also increases. Use the upper endpoint for the increasing second integral. Directed rational replay, with the log bounded down by its positive odd power terms, is:
~~~js
const E=1000000n,Q=10n**24n;const ce=(a,b)=>(a+b-1n)/b,min=(a,b)=>a<b?a:b;
function isq(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){const y=(x+n/x)/2n;if(y>=x)return x;x=y;}}
let a=0n,b=0n;
for(let x=110000n;x<157330n;x+=5n){
 const X=min(157330n,x+5n),d=X-x,u=660000n-X,v=E-X;
 const p=30n*x*E**3n-100n*x*x*E**2n+120n*x**3n*E-48n*x**4n;
 let l=0n;for(let j=1n;j<=39n;j+=2n)l+=2n*Q*u**j/(j*v**j);
 a+=l*d*p/(E**4n*(E-x));
 const j=2n*X*E-3n*X*X;
 b+=ce(20n*Q*j*(isq(j)+1n)*d,E**4n);
}
const I=a-b,J=4592450990101663617800428n,Ab=169710808613548217414152n,T=4296369192229678739924764n;
const U=J-2n*Ab-138n*I/100n+1n;
console.log([a,b,I,U,T-U].map(String));
~~~
For true total rank \(r+1=4,5,6\), all \(r\) cofactor angles exceed .170 and sum to \(1-x\). The angular factor is the integral of their literal reciprocal product over the unordered positive simplex. Its coordinate volume is \((1-x-.170r)_+^{r-1}/(r!(r-1)!)\), with \(r!\) removing all permutations of distinct genuine primes. AM–GM bounds their product above by \(((1-x)/r)^r\). The following directed integral therefore bounds the extra angular mass **below**. Use the lower endpoints for \(F_2(x)/x\) and \((1-x)^{-r}\), and the upper endpoint for the decreasing numerator.
~~~js
const E=1000000n,Q=10n**24n, f=[1n,1n,2n,6n,24n,120n];
const answer=[0n,0n,0n];
for(let x=110000n;x<157330n;x+=5n){
 const X=x+5n<157330n?x+5n:157330n;
 const P=30n*x*E**3n-100n*x*x*E**2n+120n*x**3n*E-48n*x**4n;
 for(let r=3n;r<=5n;r++){
   const t=E-X-170000n*r;
   if(t>0n)answer[Number(r-3n)]+=Q*(X-x)*P*r**r*t**(r-1n)/(E**4n*f[Number(r)]*f[Number(r-1n)]*(E-x)**r);
 }
}
const I=97964904180342861192144n+answer.reduce((a,b)=>a+b,0n);
const J=4592450990101663617800428n,Ab=169710808613548217414152n,T=4296369192229678739924764n;
const U=J-2n*Ab-138n*I/100n+1n;
console.log([...answer,I,U,T-U].map(String));
~~~
The individual extra receipts are 51542081749665245413413, 2392461382438204455410 and 95914826330758774 ticks at \(10^{24}\). They are on disjoint physical ranks; their sum is not an independent estimate on the rank-three rows.

The directed angular lower for \(I_{V_*}\) is \(0.151899543227272641819741\), of which \(0.097964904180342861192144\) is the rank-three part. The resulting center upper is \(4.043408003220930937260883\), leaving margin \(0.252961189008747802663881\) to \(T\). Choose fixed sufficiently small \(\epsilon\) and large \(B\) so the actual dust and major approximation use less than .0009 of this margin. It therefore suffices to prove that the **one signed minor integral** of the displayed polynomial, with the actual \(e(-N\alpha)\) phase, is at most **\(.252M+o(M)\)**, on the original hypothetical no-prime-pair targets. This remains open. No additional lifted arc is removed from this particular narrow complement.
