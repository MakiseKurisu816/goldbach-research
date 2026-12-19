# A disjoint actual two-by-two marked bank in the native rank-ten high–high block

**GPT and ZL.** Keep the original fixed even target, physical central weight \(W\), actual squarefree target units, flat detector \(C\), and normalizer \(M=\mathfrak S(N)J_N\). Let \(x_0=.0425\), \(x_1=.0775\), \(z=.148\). On each arm require exactly two actual prime factors in \((N^{x_0},N^{x_1}]\), and require all remaining actual prime factors \(>N^z\), with the number of remaining factors at most three. This is a literal part of the original high–high block with ranks 3–5 on both arms, so total rank at most ten. Its signed contribution is \(>.00002117M\) for all sufficiently large fixed even targets. It is disjoint from the older enlarged .1355/.160 bank and the [.017,.030] square. This is a lower on the **selected** block; no lower on its complement is proved.

The stronger directed certificate at the end of this note uses a cofactor floor .1465 and gives **.00010361876M**, replacing the .148 version below. The sufficient lower on its exact complement is +.29214691M and remains open.

## Genuine DHR comparison before the rank trimming

Write the actual central integers as \(p=d k,\ n=e h\), \(p+n=N\). Each of \(d,e\) is an unordered product of two distinct actual primes from the indicated mark bin. There is only one possible physical mark set per arm. Fix \(d,e\) with \((d,e)=1\) and both coprime to \(N\). Shared marks cannot occur on a genuine target-unit row. In a positive reciprocal mark calculation the forbidden shared-label mass costs \(O(\sum_{\ell>N^{x_0}}\ell^{-2})\) times bounded outer reciprocal marks; excluded primes dividing \(N\) cost \(O(L/N^{x_0})\), so the main reciprocal mark weight still tends to
\[
 {\cal H}^2,\qquad {\cal H}=\frac12\{\log(x_1/x_0)\}^2.
\]

Solve the exact CRT lattice with \(k=k_0+e t,\ h=h_0-d t\), giving \(t\)-scale \(N/(de)\). On a sieve prime \(\ell\le N^z\) coprime to \(de\), the two real bad roots coincide if and only if \(\ell\mid N\), by \(dk+eh=N\). If \(\ell\mid de\), it is one of the four frozen marked primes, and one cofactor is automatically a unit, so there is just one possible forbidden root. The Euler correction from these at most four actual marked primes is \(1+O(N^{-x_0})\). Thus the genuine dimension-two root product is \((1+o(1))\mathfrak S(N)e^{-2\gamma}/(zL)^2\) as in the [native DHR two-arm calculation](../papers/gpt-zl-binary-flat-direct-080-native-two-arm-overlap/README.md), uniformly in all these actual marks and even \(N\). On weight \(W(eh/N)\) each local word \(f\) costs \(O_W(2^{\omega(f)})\) in rounding by bounded variation. Use sieve depth \(D=N^{.689}\), so summing its dimension-two fixed-divisor-moment errors over at most \(N^{4x_1}=N^{.310}\) marked pairs costs \(O_W(N^{.999}L^{O(1)})=o(M)\). The theorem and its constants are the exact dimension-two lower sieve of the cited native DHR calculation, with its documented Diamond–Halberstam / Franze–Kao normalization.

Central scale forces each remaining cofactor to be nonunit. Removing squares and nonunits above the actual mark minimum is legitimate on physical rows: their incidences are \(O(N^{1-x_0}L)\), by summing true square multiples, and true target-prime multiples. The exact chosen marks are unique on surviving rows; an accidentally repeated marked prime is itself a genuine square. A more general bounded fixed-divisor multiplicity is removable by the same fixed moments.

Set \(s=.689/.148\), \(t_0=4.267\). The exact sieve lower equation gives the limiting normalized lower coefficient per \({\cal H}^2\) at least
\[
 \frac8{.689^2}\int_{t_0}^{s}\frac{2t}{\sigma_2(t-1)/(e^{-2\gamma}/8)}\,dt.
\]
Here \(t_0\) is above \(\beta_2\), and \(s<\beta_2+2\) so the exact first upper branch applies. For \(w=s-1=541/148<4\), monotonicity and the elementary branch formula
\[
 \sigma_2(w)/(e^{-2\gamma}/8)=w^2(4-2\log(w/2))-8w+4
\]
give a uniform upper denominator \(<12.56\); indeed \(\log(w/2)\ge2(w-2)/(w+2)\), and the resulting rational upper is \(<12.56\). Hence the displayed normalized count coefficient is \(>4.44\), using the lower numerator \(2t_0\). This is an actual fixed-target lower before excluding cofactor ranks at least four.

## Bound the removed actual high cofactor ranks

Use a true **one-direction** upper first; its reflected version gives the other. Take the original actual marked source \(p=d k\) with the same two mark angles and with \(k\) a product of an exact rank \(r\ge4\) of distinct primes \(>N^z\). The other arm is required to have the literal pair of marks \(e\), and its actual cofactor \(h=(N-p)/e\) is \(N^z\)-rough. Freeze the actual \(e\) in the modulus, and upper-sieve \(h\) to \(N^z\) at level \(N^{.344}\). Thus the genuine progressions on the prime-product source \(p\) are \(p\equiv N\pmod{ef}\), with actual modulus \(ef\le N^{.499}\) because \(e\le N^{.155}\). Original target units and radial weight are kept. Use ordinary weighted maximal prime-product Bombieri–Vinogradov below a fixed power less than one half, as in the [whole-source native comparison](fixed-even-flat-033-whole-source-collar-asymmetric-levels.md); every source prime is at least \(N^{.0425}\), and the source is a bounded fixed product of genuine primes (split off one designated prime for Siegel–Walfisz, use fixed angular boxes and then refine after \(N\to\infty\)). Regrouping \(ef\) has only bounded divisor-multiplicity power, so the weighted ordinary maximal comparison still has arbitrary required log savings. Radial partial summation preserves the original \(W\).

Omit primes of \(e\) from the upper cofactor sieve, which is a valid upper on actual rough \(h\), and changes only finitely many local factors by \(1+O(N^{-x_0})\). In the reduced source main retain the actual condition \((p,ef)=1\) first. A source prime common to \(e\) on a true row would divide \(N\), already excluded. In the harmonic main any accidental common source/e mark costs a second reciprocal prime factor and is \(O(L^C\sum_{\ell>N^{x_0}}\ell^{-2})\); similarly a source prime common to \(f\) is paid by its second reciprocal factor before local replacement. Each such physical source prime is a fixed positive power. Genuine large squares and target contacts were already paid by actual physical incidences. At primes not dividing the target, the reduced progression sieve local factor is \(1-1/(\ell-1)\); omit target primes exactly. Relative to the original \(M\), the resulting one-root upper coefficient per \({\cal H}^2\) and per unit angular coefficient of \(k\) is \(2/.344+o(1)\), by \(1<.344/z<3\), with the same radial/singular normalization as the published native positive source comparison. This upper uses no independent reflected arithmetic model: the positive prime-product harmonic is used only after the true progression upper.

Only cofactor ranks \(r=4,5,6\) can occur since \(7z>.915\). Uniformly the actual cofactor angular sum is between \(S_-=.845\) and \(S_+=.915\), up to harmless radial collars. The genuine fixed-rank angular density is bounded above by
\[
 J_r \le \frac{(S_+-r z)^{r-1}}
 {(r-1)!\,r!\, z^{r-1}(S_--(r-1)z)} .
\]
Indeed the translated simplex has the indicated volume, the product of its coordinates is smallest at a vertex (concavity of the logarithm), and \(r!\) removes permutations of the actual factors. The three rational caps are \(<.1800178441,\ .0026828249,\ .000000022275\). Thus both orientations cost at most \((4/.344)(J_4+J_5+J_6)<2.125\) in the same normalized coefficient. A doubly bad row may be paid twice in this upper subtraction, harmless for this lower. The retained count therefore exceeds \((4.44-2.125){\cal H}^2 M\) for all sufficiently large targets. All constants have strict slack for the fixed radial endpoint shifts.

## Pointwise score on the retained rows

Normalize actual factor angles by the physical \(\log p\) or \(\log n\), so the total is 1. Replacing fixed \(N\)-angles by these angles changes the bounds below by \(o(1)\) uniformly on compact central \(W\). Write the two marks as \(x,y\), with \(x_0<x,y<x_1+o(1)\), and write \(u=u_1+u_2\) for \(u_1\in[0,x]\), \(u_2\in[0,y]\). On rank three, the exact score \(R/w=-60xy t[1-2(x^2+y^2+t^2)]\) with giant \(t=1-x-y\ge.845-o(1)\) is \(>.03919\). On rank five the exact product formula \(R/w=2880\prod_i x_i\) gives \(>2880x_0^2 z^3=.016863801984\) with an arbitrarily small strict weakening.

On rank four, let \(t_1,t_2\) be the two other actual angles. For any starting argument \(v\), opening the two marked divisor selections gives
\[
 C(v)-C(v+x)-C(v+y)+C(v+x+y)
 =\int_0^x\!\int_0^y C''(v+u)\,du_2du_1 .
\]
The other two factors insert the four possible starting arguments \(0,t_1,t_2,t_1+t_2\) with signs \(+,-,-,+\); hence the exact residual score is
\[
 \int_0^x\!\int_0^y
 \{-C''(u)+C''(u+t_1)+C''(u+t_2)-C''(u+t_1+t_2)\}\,du_2du_1 .
\]
Since \(t_1+t_2=1-x-y\ge.845-o(1)>.5\), the final pair term is exactly zero. The singleton terms are nonnegative: for \(\xi>.148-o(1)>.5-1/\sqrt8\) up to .5, \(C''(\xi)=120(.5-\xi)-960(.5-\xi)^3\ge0\); after .5 it is zero. Finally \(C''\) is concave on the actual mark range \(0\le u\le x+y<.156\), because its second derivative there is \(-5760(.5-u)\). Its first derivative is positive there. Jensen on the uniform mark box gives
\[
 -\frac1{xy}\int_0^x\!\int_0^y C''(u)\,du_2du_1
 \ge -C''((x+y)/2)\ge -C''(.0775)-o(1).
\]
Multiplication by \(xy\) gives \(>.03919\) on rank four (the numerical value before strict weakening is .03919948134375). All three actual scores thus exceed .01686. No probability model for fixed-target rows is used.

The unordered mark normalization satisfies \(\log(.0775/.0425)>2(7/24+(7/24)^3/3)>.599\), and so the actual selected signed bracket is greater than
\[
 (4.44-2.125)\frac{.599^4}{4}(.01686)^2 M
 > .00002117M .
\]
The old sufficient constant was .292250527739856482756200 on the **entire** high–high rank-ten support. On its exact complement after this one removal, a sufficient bound is now \(+.29222936M\). The full old requirement cannot instead be replaced by subtracting this bank while leaving the support unchanged. The complement estimate, and 1+1, are open.
## Stronger replacement: actual score weights and directed DHR mesh

Keep the same physical mark interval \((.0425,.0775]\) on each arm and set the cofactor sieve floor to \(z=.1465\). This replaces the .148 calculation; do not add them. Everything in the actual CRT and upper comparison is unchanged except the floor. In particular \(7z>.915\), so the removed cofactor ranks remain 4, 5, 6, and \(1<.344/z<3\), so the positive upper coefficient remains \(2/.344\).

Multiply the genuine reflected count, and separately each of the two genuine positive tail comparisons, by the product of the four actual marked base-\(N\) exponents \(xyx'y'\). These factors are constant in the frozen mark lattice. For the product-BV transfer they may equivalently be applied via nonnegative step boxes on the four actual marked angles, refining after taking \(N\to\infty\). No conditional source distribution is introduced. Consequently the reciprocal angular measure on each arm is now \((.0775-.0425)^2/2=.035^2/2\) since \(xy\) cancels the genuine reciprocal angle factors. Prime contacts, square exceptions, and radial replacement retain their prior negligible costs with these bounded factors.

The score lower on each retained arm is \((2880z^3-o(1))xy\), where the comparison may now be against the actual base-\(N\) mark exponents (the conversion from physical logs is \(1+O_W(L^{-1})\)). Indeed rank 3 yields coefficient at least \(60\cdot .845(2(.845)^2-1)>21\); for rank 4 the same Jensen proof gives \(-C''(.0775)>21\). Both are larger than \(2880z^3\). The singleton \(C''\) terms remain nonnegative because \(.1465> .5-1/\sqrt8=.1464466\ldots\) strictly. Rank 5 gives the product exactly.

On the DHR lower integral subdivide its exact interval \([4.267,.689/.1465]\) into sixteen equal lengths. Use lower endpoints for the positive numerator, and for the upper denominator use the exact branch at the upper endpoint with \(\log(w/2)\) replaced by \(2(w-2)/(w+2)\). This is legitimate because the true \(\sigma_2\) is increasing; monotonicity of the rational substitute itself is not needed. On the rank 4–6 tails keep the same rational simplex caps at the new floor. The following directed integer replay gives the lower count normalization, the aggregate two-orientation adversarial upper, and the resulting signed bank, respectively in ticks of \(10^{-24}\).

```js
const Q=10n**24n,H=10000n,z=1465n,E=6890n, lo=4267n,U=1000n;
const ceil=(a,b)=>(a+b-1n)/b;let s=0n;
for(let i=1n;i<=16n;i++){
 const den=16n*z*U, start=16n*lo*z, delta=E*U-lo*z, t=start+i*delta, w=t-den;
 const dnum=w*w*(4n*(w+2n*den)-4n*(w-2n*den))-8n*w*den*(w+2n*den)+4n*den*den*(w+2n*den);
 const dden=den*den*(w+2n*den);
 s+=2n*(t-delta)*delta*dden*Q/(den*den*dnum);
}
const lower=8n*H*H*s/(E*E);
const fac=[1n];for(let i=1n;i<=6n;i++)fac.push(fac.at(-1)*i);
let tail=0n;
for(let r=4n;r<=6n;r++)
 tail+=ceil((9150n-r*z)**(r-1n)*H*Q,
  fac[Number(r-1n)]*fac[Number(r)]*z**(r-1n)*(8450n-(r-1n)*z));
const debit=ceil(4n*H*tail,3440n);
const bank=(lower-debit)*2880n**2n*z**6n*350n**4n/(4n*H**10n);
console.log([lower,debit,bank].map(String));
```


The receipts are 5661276217922612735864863, 2292939556508347040818338, and 103618762663713291085. Thus the actual rank-at-most-ten signed block exceeds \(.00010361876M\) uniformly for sufficiently large even targets. Subtract it **once** on defining the exact complement; then \(+.29214691M\) on that complement suffices. No estimate on the complement itself is claimed.
