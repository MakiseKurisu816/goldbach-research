# A directed mean obstruction to replacing part of the measured middle credit

**GPT and ZL.** This is the actual \(M\)-weighted even-dyadic mean of the original measured pressure, with the same \(a=.15733,\ b=.110\), radial weights and true labels as the [signed high-exposure recast](../papers/gpt-zl-binary-flat-native-110-signed-high-exposure-recast/README.md). It is **not** a pointwise bound and does not concern an average restricted to hypothetical \(G_w=0\) targets.

Write \(J=2d+C_{23}\), \(p_{\rm hi}=[P,A_{\rm hi}]/M\), \(x=d-p_{\rm hi}\) and \(q=q_{\rm mid}+p_{\rm hi}\) for the full actual amplified exterior credit. Let \(q_0=.019675289215704470918421\) be its published certified **middle** lower. For \(0\le\theta\le1\), consider the surrogate
\[
 E_\theta=2x+C_{23}-2\{\theta q_{\rm mid}+(1-\theta)q_0\}
 =J-2\{\theta q+(1-\theta)(p_{\rm hi}+q_0)\}.
\]
The second expression is exact, so the actual favorable high term is not mistaken for any portion of the original middle term.

In the actual mean calculation, the stable [directed angular replay](../papers/gpt-zl-binary-flat-native-110-measured-pressure-dyadic-mean/README.md) gives mean \(J\) above \(4.592337672696586804665879\), \(I_H\le1.683349542299064767024849\), \(I_{L_b}\le.229224888626682835763588\), and mean \(p_{\rm hi}\le.021328022752\). The actual [even tail](../papers/gpt-zl-binary-flat-native-110-same-conditional-pressure/README.md) gives \(I_{E_b}\le.000000210\). With the exact fold \(I_{A_b}=1+I_H+I_{L_b}+I_{E_b}-I_{F_b}\), an outward lower on \(I_{F_b}\) and an outward upper on the actual amplifier give
\[
 I_{F_b}\ge2.742321163592656323367466,\quad
 I_{\rm amp}\le.003783655610658218880000,\quad
 \operatorname{mean}(q)\le.174037132943749498300971 .
\]
In the amplifier integral, a rank-three tag with least \(x\in(.110,.15733]\) and second \(y>.170\) lies in the sorted triangle \(y\le(1-x)/2\), and \(z=1-x-y\). The support can be enlarged to the whole such triangle for the upper. The angular integrand after canceling the three labels is \(60(2(x^2+y^2+z^2)-1)_+\), nonincreasing in each coordinate on the sorted triangle. A lower-left mesh vertex of any retained cell is still sorted; the line segment to every feasible point stays sorted. Upper-bound each cell by its lower-left value times the full cell area, splitting the literal .6/1.5 coefficient at \(x=.120\). Off-triangle pieces only enlarge this bound.

The following replaces the reporting tail of the first code replay in the linked mean note. Keep its arrays, constants, and \(C(x)\) exactly, and replace from the original declaration of `iS` onwards. The second replay supplies the \(J,H,L_b\) inputs shown below.
~~~js
let iS=0n, amp=0n;
for(let x=b;x<H;x+=5n){
  const X=min(x+5n,H),jR=Number(S*x/b-S),jV=Number(ce(S*(E-x),b));
  iS+=ce(C(x)*rU[jR]*vU[jV]*(X-x),Q*E**4n*x*(E-x));
}
const F=vL[Number(S*E/b)]-iS;
for(let x=b;x<a;){
  const X=min(x+20n,x<120000n?120000n:a);
  for(let y=170000n;y<445000n&&2n*y<=E-x;y+=20n){
    const Y=y+20n,z=E-x-y;
    const w=60n*max(0n,2n*(x*x+y*y+z*z)-E**2n);
    amp+=ce(w*(x<120000n?6n:15n)*Q*(X-x)*(Y-y),10n*E**4n);
  }
  x=X;
}
const HU=1683349542299064767024849n,LBU=229224888626682835763588n;
const J=4592337672696586804665879n;
const q=Q+HU+LBU+210000000000000000n-F+amp;
const hi=21328022752000000000000n,q0=19675289215704470918421n;
const T=4296369192229678739924764n;
const lower=(k,d)=>J-ce(2n*(k*q+(d-k)*(hi+q0)),d);
console.log([F,amp,q,lower(4n,5n),lower(8041n,10000n),
            lower(8041n,10000n)-T,J-2n*q].map(String));
~~~
All ticks use \(10^{24}\). At \(\theta=.8\), the genuine mean is at least \(4.297476935199505819016957\). At \(\theta=.8041\), the lower is \(4.296386057867502249792420\), still above the sufficient \(4.296369192229678739924764\). The directed lower decreases with \(\theta\), so this obstruction to an **unconditional all-target** surrogate upper applies throughout \(0\le\theta\le.8041\). It does not rule out the required conditional estimate on no-pair targets. With \(\theta=1\) the actual mean is between \(4.244263406809087808063937\) and \(4.245485830694634127612124\), below the threshold and still not a pointwise result.
