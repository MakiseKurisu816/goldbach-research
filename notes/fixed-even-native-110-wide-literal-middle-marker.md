# A wider genuine two-mark exterior by allowing a non-second marker

**GPT and ZL.** Keep the same fixed even \(N\), original native exterior \(A_b\), \(b=.110\), genuine weighted opposite prime \(P\), and measured \(q_{\rm mid}\) of the [same-carrier criterion](../papers/gpt-zl-binary-flat-native-110-signed-high-exposure-recast/README.md). This enlarges the useful physical upper-middle region, not just its decimal mesh. It upgrades the old **fixed lower certificate**; it is not an extra term to subtract from the actual measured \(q_{\rm mid}\).

Take the actual least prime \(q\) with angle \(x\in(.140,.1428]\), and choose **any** distinct actual prime mark \(r\) with angle \(y\le .160\) in the accepted boxes below. Write the actual row as \(qrk\) with all free primes of \(k\) above the box floor \(e=X+.00001\), where \(X\) is the upper endpoint of the least-angle box. The free floor can be below \(y\); the other mark need not be the second factor. Ordered nonoverlapping boxes put \(y>x\), and the true least is always \(q\). Keep the actual squarefree/target-unit gates and radial normalization \(M\).

## Genuine incidence lower and its correct multiplicity

Use the same [moving-residue two-mark lower](fixed-even-flat-070-marked-lower-rim.md), with the actual \(r\) as the entire middle bin and the actual \(q\) preloaded outside. The returned free word is on \(k\), not on either named prime. If a large marked prime lies below the free cutoff, omit it from the free root set and remove its genuine square contacts as negligible; the local factor changes by \(1+o(1)\). The old proof does not need \(r\) to be second: the actual equation is \(P=N-qrk\), its residue is \(N\), and \(d>2e\) and \(d>X\) give the real preload and subsequent squared-prefix packing. Use the three old \(D\) walls with reserve .0001 and the same no-short input. Thus the true marked lower coefficient is \(2\log(d/e-1)/d\), bounded below by the first atanh term \(4(d-2e)/d^2\).

On rank three the mark \(r\) must be second: a third factor beyond both marks has angle at least \(T=1-X-Y>.697\), so cannot lie in a marked box. The exact favorable score is bounded below by
\[
 60xyT\{2(X^2+Y^2+T^2)-1\}.
\]
Here the two squared marked angles inside the braces use the upper endpoints: in a physical rectangle \(z=1-x-y\) is biggest, so \(2(x^2+y^2+z^2)-1\) is decreasing in both \(x,y\). The product prefactor uses the lower endpoints and \(T\). Every retained bound is positive.

For total rank \(j=4,5,6\), the actual least is in \((.140,.1428]\) and the second is at most .160 when any mark is present. There are at most \(j-2\) eligible other marks: otherwise \(x+.160(j-1)<1\). The exact whole native score on this enlarged simplex is \(>.08(j-2)\), by the same pointwise Taylor certificate as in the [preceding fixed-credit audit](fixed-even-native-110-disjoint-middle-credit-packets.md), with lower tuple \((.140,\ldots,.140)\), upper tuple \((.1428,.160,1,\ldots,1)\), and success test \(100v>8(j-2)Q\). This certifies the three minima in ticks \(160078519094616143760000,\ 295624949760000000000000,\ 325841644180874240000000\) (10, 4, 24 passing leaves). It follows that the sum of \(c=\min(.08,g_3)\) over all actual eligible marked incidences on a retained row is at most its actual favorable score. Several genuine choices of \(r\) on one row are thus accounted for, not silently deduplicated and not overcharged.

Total rank seven may occur and has zero native score. Pay its **labeled incidence count** before multiplying by \(c\). The [whole product upper transfer](fixed-even-flat-033-whole-source-collar-asymmetric-levels.md) at factor four applies to the entire source with actual designated \(q,r\) and five sorted free factors. Their free simplex mass is bounded above by
\[
 \frac{(S-5e)_+^4}{4!\,5!\,e^4(T-4e)},\qquad S=1-x-y.
\]
This is the simplex volume over a lower product bound; the minimum product at fixed remaining mass on five angles constrained by \(e\) is attained by putting all excess on one factor. Each \(q,r\) is labeled, so the \(5!\) is only for the free factors, not the marks. Six free factors cannot occur on any retained cell (\(6e>S\)). The original real prime and all true gates are retained in both the attendance and the count tail.

## Directed arithmetic and fixed-credit scope

~~~js
const E=1000000n,Q=10n**24n,h=20n,mi=(...a)=>a.reduce((x,y)=>x<y?x:y),ce=(x,y)=>(x+y-1n)/y;let total=0n,n=0,xm=0n,ym=0n,em=E,cm=Q;for(let x=140000n;x<142800n;x+=h)for(let y=x+h;y<160000n;y+=h){const X=x+h,Y=y+h,e=X+10n,D=mi((E+y)/2n,(57n*E-96n*Y)/64n,1447900n-4n*Y)-100n,d=D-X-Y;if(d<=2n*e||d<=X||D-Y<=333360n)continue;const S=E-x-y,T=E-X-Y;if(6n*e<=S)throw Error('extra tail');const u=S-5n*e,U=u>0n?ce(4n*E*Q*u**4n,2880n*e**4n*(T-4n*e)):0n,L=4n*E*Q*(d-2n*e)/d**2n,g=60n*x*y*T*(2n*(x*x+y*y+T*T)-E*E)*Q/E**5n,c=mi(g,8n*Q/100n);if(L<=U||c<=0n)continue;n++;total+=(L-U)*c*h*h/(Q*X*Y);if(X>xm)xm=X;if(Y>ym)ym=Y;if(e<em)em=e;if(c<cm)cm=c;}console.log([n,total,xm,ym,em,cm].map(String));
~~~

The code gives 68,950 actual labeled cells and a score lower of **17168559445476168044 ticks at \(10^{24}\)**. The two numerical upper endpoints in the braces occur literally as `X*X+Y*Y+T*T`. This replaces (does not add to) the old two-mark lower \(225683064451818739\) ticks on the previously selected above-.140 packet, and remains disjoint from the stable old certified supports with least at most .140 and the genuine three-mark addition near .110. When combined with the separately improved triple receipt \(354994394895725\) ticks, the new fixed lower is \(q_0=.019692458130144341982190\). The more restrictive **fixed-credit** sufficient upper becomes \(2x+C_{23}<4.335754108489967423889144\) on true no-pair targets with strict slack. No such upper is proved. The preferred **measured** criterion \(2x+C_{23}-2q_{\rm mid}<4.296369192229678739924764\) is unchanged: this positive packet is already part of its measured middle credit.
