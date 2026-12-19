# Exact native low-square duality and a same-source improvement to the high-containing payment

**GPT and ZL.** Same fixed-even physical pairing as the [native high-containing proof](../papers/gpt-zl-binary-flat-native-whole-high-containing-signed-payment/README.md), \(a=.15733\), \(S=P+T_1\), \(H=-U1_{\min>N^a}\ge0\), \(V=U1_{\min\le N^a}\), and \(V_b=F_0 1_{\min\le N^b}\), \(F_b=F_0 1_{\min>N^b}\) for each fixed \(0<b\le a\). These identities and prices do not prove Goldbach, an upper on the full square, or a conclusion restricted to \(G_w=0\).

The last section gives the strongest fixed-target low–low lower in this note, **5.85874200M**. The earlier staircase calculation is retained to show the separate original certificate.

## Cutoff duality

The [complete packetwise null](../papers/gpt-zl-binary-flat-native-packetwise-mixed-sign-identity/README.md) gives \([F_0,F_b]=o(M)\). Indeed \(F_b\) is a finite signed sum of genuine angular prime-product weights on a fixed positive floor, so the actual box and BV proof applies; equivalently write it as the actual prime term, the clipped term, and the selected sign magnitudes of \(U\). No partner-dependent box is admissible. Repeated actual primes cost \(o(M)\) by old physical square incidence before fixed-rank transfer. Since \([F_0,F_0]=o(M)\), bilinearity gives for every fixed \(b,c\in(0,a]\)
\[
 [V_b,V_c]=[F_b,F_c]+o(M).
\]
On those exact low supports \(P=T_1=0\), so \(V_b=U1_{\min\le N^b}\). In particular the entire low-low square \([V,V]\) is dual to the finite-rank signed \([S-H,S-H]\) without an arbitrary small-floor remainder. This is not positivity: the right bracket contains the true prime component and still has genuine signed prime-product correlation.

After summing over **actual even dyads** only, the published finite literal prime-product box transfer applies to \(F_a=S-H\), whose genuine rank is at most six. Hence the true normalized *even dyadic mean* of \([V,V]\) is exactly \((1+I_T-I_H)^2\), where each \(I\) is one-arm angular integral. The prime term is the atom one. Genuine target contacts and shared prime factors are power-small in these product-box sums, and the original radial singular normalization uses mean \(\mathfrak S(N)=2\) on even targets, as in the native proof. The un-clipped signed source lower
\[
 I_T \ \ge A(.5)-A(a)+(5/3)(1-3a)^2(1-(1-3a)^2)
\]
from the [native deep residual proof](../papers/gpt-zl-binary-flat-native-fixed-target-deep-residual-lower/README.md), where \(A(x)=12x^4-24x^3+14x^2-2x-2\log(1-x)\), has lower receipt \(1683281985112855190693111\) ticks at \(10^{24}\), by the simple code below. Together with the high-containing proof's upper \(I_H\le21328022751020959798992\) ticks, this gives mean \(>7.08599889\). It excludes any independent unconditional pointwise upper below this constant, not conditional bounds only on hypothetical bad targets.

## Pointwise high-containing payment

Write \(a=.15733\), \(b=.1845\), \(S=P+T_1\), \(Q_t=w1_{P^->N^t}\). For real rank2 the primitive is \(F(x)=30x^2-100x^3+120x^4-48x^5\), increasing for least physical angle \(x\le1/2\). The positive rank3 score \(60xyz(1-2(x^2+y^2+z^2))_+\) is maximized at fixed \(x\) by \(y=z=(1-x)/2\), because both \(yz\) and the positive factor increase on balancing. Its resulting value is \(15x^2(1-x)^2(2-3x)=F(x)-x^3(5-3x^2)\le F(x)\). All S scores are at most 1; the true central primes pass all layers. On actual compact central rows the least physical log angle differs from the base-N angle by \(O(1/\log N)\). Thus as a genuine pointwise upper (with \(o(1)Q_a\) to pay this fixed harmless angle change) one can use
\[
 F(a)Q_a+\sum_{i=aE}^{bE-1}\{F((i+1)/E)-F(i/E)\}Q_{i/E}+(1-F(b))Q_b,
 \qquad E=100000.
\]
For a point with ordinary least angle in [i/E,(i+1)/E], the active staircase layers include at least up through the score's upper endpoint unless equality ties the boundary; at equality the previous layers already give \(F(i/E)\), enough. Below a, S is zero. Above b, the coefficients total one. The pointwise \(o(1)Q_a\) costs \(o(M)\) against true H by the exact same actual .5535 source upper.

For each floor the literal prior .5535 packing is preserved, because the packing already worked at .1846, every new floor is no larger, and the shortest actual prime in the H source is at most one third. Use the positive original source transfer and the original [Price delay polynomial](../papers/gpt-zl-binary-flat-direct-080-positive-clip-matched-net/README.md) with its parameter set to the given layer. The sum is finite and fixed before N grows, keeps original radial W and same source, and takes no independent overlap credit. The formula [U,U]=[V,V]+2[S,H]-[H,H]+o(M) uses original packetwise null; since H is nonnegative, dropping \([H,H]\) is conservative. With the already certified \([U,U]>5.10702780M\), the improved whole high-containing price is <.15767316M, yielding \([V,V]>4.94935464M\) for every sufficiently large fixed even N. This is a lower on the actual low-low square, not a missing upper, and is independent of G but not a prime-pair theorem.

### Directed dyadic mass replay

~~~js
const Q=10n**24n,E=100000n,a=15733n;
const P=x=>12n*x**4n-24n*x**3n*E+14n*x*x*E**2n-2n*x*E**3n;
let v=0n,p=E/2n-a,r=3n*E/2n-a;
for(let j=1n;j<=79n;j+=2n) v+=4n*Q*p**j/(j*r**j);
let s=(P(E/2n)-P(a))*Q/E**4n+v+5n*(E-3n*a)**2n*(E**2n-(E-3n*a)**2n)*Q/(3n*E**4n)-1n;
const h=21328022751020959798992n, f=Q+s-h;
console.log([s,f*f/Q].map(String));
~~~

### Directed high-payment replay

~~~js
const E=100000n,Q=10n**24n,a=15733n,b=18450n,h=21328022751020959798992n,D=55350n;
const ce=(x,y)=>(x+y-1n)/y;
const F=x=>30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;
const K=x=>{const u=D-3n*x,A=720n*x**6n,p=180n*u**2n*x**4n-120n*u**3n*x**3n+75n*u**4n*x**2n-21n*u**5n*x+5n*u**6n;return ce(2n*E*Q*(A+p),D*A)};
let sum=F(a)*K(a)+(E**5n-F(b))*K(b);
for(let i=a;i<b;i++)sum+=(F(i+1n)-F(i))*K(i);
const mix=ce(sum,E**5n),pay=ce(2n*mix*h,Q),lower=5107027800000000000000000n-pay;
console.log([K(a),K(b),mix,pay,lower].map(String));
~~~

Exact outputs: 3795758924381382800852898, 3613369467028003613369468, 3696384734916949848779516, 157673155445670571902673, 4949354644554329428097327.


## Stronger fixed-target lower using the actual signed high exposure

Keep the same cutoff, the same original reflected bracket, and the same actual signed \(F_a=S-H\). In the notation of this note \(H=(-F_a)_+\); it is called \(A_{\rm hi}\) in the two references below. Their positive clip plus genuine prime is the same \(S\).

The [adaptive joint signed high comparison](../papers/gpt-zl-binary-flat-native-15733-adaptive-joint-high-companion/README.md) gives \([S,F_a]/M\ge 5932566433983080749013830/Q+o(1)\), with \(Q=10^{24}\), using the genuine matched singleton price and improved positive unit once. No bound on the separately reported positive clip is added. Also the [generic high-clip upper on a real prime-product source](../papers/gpt-zl-binary-flat-native-generic-high-clip-score-coupon/README.md) applies to \(H\): it is the nonnegative bounded negative-part score on actual ranks three through six with genuine least exponent above .15733 and at most \(1/3+o(1)<.360\). All target units, squarefree flags, radial weights and cutoff remain unchanged. Its genuine one-arm angular upper is \(21328022751020959798992/Q\) as in the high-containing calculation above. The same-support bound for \([S,H]/M\) is thus at most \(76532199474094894450630/Q+o(1)\).

By the cutoff duality and exact expansion, \([V,V]=[S,F_a]-[S,H]+[H,H]+o(M)\). The last term is nonnegative because both actual factors and the pairing weights are nonnegative, not because the reflected form is positive semidefinite. Subtraction with outward rounding gives
\[
    [V,V]>5.85603423M
\]
for all sufficiently large fixed even targets. The integer receipts, in order, can be reproduced by:

~~~js
const Q=10n**24n;
const low=5932566433983080749013830n;
const K=3588340108575294137599467n, I=21328022751020959798992n;
const debit=(K*I+Q-1n)/Q;
console.log([low,debit,low-debit].map(String));
~~~

This replaces the lower bound obtained with the staircase payment; the two estimates price overlapping terms. The new result is still a lower on the genuine low–low square, not the conditional upper or joint signed estimate needed to prove strong Goldbach.


## The exact signed negative-high expense instead of the positive coupon expense

In this section the symbols follow the source papers, so this section's negative part (A) is the negative score denoted by (H) in the earlier calculations above.

Same actual fixed even \(N\), original .15733 clip, original \(W,M\), \(S=P+H\), \(A=(-F_a)_+\), and negative high source \(A\) (genuine squarefree target-unit ranks 3 through 6). Cutoff duality gives
\[
[V_{\rm low},V_{\rm low}]=[F_a,F_a]+o(M)=[S,F_a]-[A,F_a]+o(M).
\]
The correct quantity to upper bound is thus the full *signed* \([A,F_a]\), not the larger \([A,S]\). This compares directly on the actual A source; subtract nothing twice. The published \([S,F_a]\) lower is unchanged.

The source \(A\) is a bounded nonnegative continuous angular magnitude on fixed-power product boxes. Its shortest source prime exponent is at most \(1/3+o(1)<.33334\); the ordinary product-BV uses this same actual product, and the signed marked rounds use its true SW short prime and independent bounded-divisor complementary array. The genuine old upper Rosser level .5535 applies to its d=1 term at the literal a=.15733 opposite floor; the exact coefficient is \(K=3.795758924381382800852898\) in native M-units per angular \(I_A\). The d-class contains no ranks ≥4 (\(4a>.5\)); all negative triples are dropped for an upper.

For negative singleton d, mesh base N angles \((x,X]\), set \(D=\min((1+x)/2,.890625-1.5X,1.78125-.33334-4X)-.0001\), rounding downward. Prescribe **that literal d** in the middle, with fixed free level \(d_* = D-X\); use only cells with \(d_*>2a\). This is the same actual marked lower with fixed free roughness, not a requirement that d be the least. For unclipped outer caps the first two smaller walls are supplied by the first two minimum terms, and the ratio fourth wall has slack even bounding \(D\le.614\), \(X\le.227\) on the actually retained cells. For a clipped outer cap, the other terms give \(\vartheta+u+D+4X<2\) and \(2u+X<1\) since \(u\le.33334\), \(X\le.227\); the clipped ratio margin holds as well. The lower words use the original marked remainder conditions (first square from \(d_*>2a\), genuine lower even cubes thereafter). Real square/tiny masks, same source contact exclusions, endpoints etc. are as in the published literal marked lower and paired high lower. The normalized true lower for each retained singleton is \(2\log(d_*/a-1)/d_*\), multiplied by the lower \(C(X)/X\) and the width. Nonnegative sums go forward to lower bound the debit; the negative sign is applied only afterward.

For positive rank2 d with true angles \(x,y\), \(s=x+y\le.5\), use actual ordinary maximal product BV at the combined level approaching .5. Use the genuine shallow upper by relaxing the free rough floor to half the residual logarithmic level, giving \(2/(.5-s)\). The endpoint is precisely the same true near-root cubic collar argument used in the joint paired high proof, not an estimate uniform at the endpoint itself. The directional elementary mass has reciprocal measure \(dx\,dy/(2xy)\) because it is a literal unordered two-divisor label. Integrate in \(s\), using \(\int_a^{s-a}(x(s-x))^{-1}\,dx=(2/s)\log((s-a)/a)\). Thus the positive price is at most
\[
 2\int_{2a}^{.5}\frac{C(s)}{(.5-s)s}\log((s-a)/a)\,ds.
\]
This applies to the whole actual positive class before bounding its angular density; positive rank2 is not omitted. The directed quadrature uses decreasing \(2C(s)/(.5-s)\), reciprocal \(1/s\) at the lower endpoint, and an upper log at the higher endpoint.

~~~js
const E=100000n,Q=10n**24n,a=15733n,H=50000n,U=33334n,ce=(x,y)=>(x+y-1n)/y,min=(...v)=>v.reduce((x,y)=>x<y?x:y);const K=3795758924381382800852898n;
function at(n,d,up){const p=n-d,q=n+d;let z=p,w=q,L=0n;for(let i=1n;i<=39n;i+=2n){L+=up?ce(2n*Q*z,i*w):2n*Q*z/(i*w);z*=p*p;w*=q*q;}if(up&&p>0n)L+=ce(2n*Q*z*q*q,41n*w*(q*q-p*p));return L;}
function CN(x){let z=H-x;return 20n*z**3n*E**2n-48n*z**5n;}
function B(s){let z=H-s;return 40n*z*z*E*E-96n*z**4n;}
let sub=0n,add=0n,last=0n;for(let x=a;x<H;x++){let X=x+1n;const D=min((E+x)/2n,(57n*E-96n*X)/64n,178125n-U-4n*X)-10n,d=D-X;if(d<=2n*a)continue;const R=2n*E*at(d-a,a,false)/d;sub+=CN(X)*R/(E**5n*X);last=X;}
for(let s=2n*a;s<H;s++){let S=s+1n;add+=ce(B(s)*at(S-a,a,true),E**4n*s);}
const co=K-sub+add,I=21328022751020959798992n,h=5932566433983080749013830n,p=ce(co*I,Q);
console.log([last,sub,add,co,p,h-p].map(String));
~~~

Exact ticks: last singleton upper endpoint 22662 (units E); negative lower 342751068879855006874008; positive upper 52132965285208264488686; net coefficient 3505140820786736058467576; signed cap 74757723171271787421071; low-square lower 5857808710811808961592759. Thus [V_low,V_low]>5.85780871M. The nonnegative coupon bound on [A,S] is replaced for this calculation; it is not simultaneously charged. This is a direct fixed-target lower, not a bound on the adverse low-low expression in the opposite direction, and not a proof of Goldbach.

### Stronger upper on the actual unit term

Same actual source A, with \(u\le .33334\) eventually. The marked packing walls are exactly those of [the actual marked lower-rim proof, §1](fixed-even-flat-070-marked-lower-rim.md): \(2D-m,\vartheta+2D+3m\) if unclipped; \(2u+m,\vartheta+u+D+4m\) if clipped. The coded downward residues leave fixed room and the final ratio is below .5. Actual marked cofactor lower branch \(2<(D-X)/a<4\) uses true fixed free a-floor. The same passed source and actual high-rank finite-box signed support estimates remain in force.

Replace only the d=1 upper by a genuine .555 upper carrier with physical floor \(b=.11120\), then subtract actual least-q rows in \((b,a]\). The original owner .555 upper carrier was established with .115 cutoff on all its product sources; reducing the medium ceiling to .11120 preserves every .1105-prefix/middle bound and all Rosser support packing. A shortest source actual prime for A is at most \(.33334\), so no short-source difficulty. For the subtraction, prescribe the actual q as middle, use the same signed marked lower as above but take *free floor X*, the upper end of the q-cell (ensures it is the unique true least; no overlap). On these cells \(2<(D-X)/X<4\) (highest near b; the inward slack supplies strict inequality). Positive and negative divisor prices are exactly unchanged.

~~~js
const a=15733n,E=100000n,Q=10n**24n,y=11120n,D=55500n,U=33334n,K=10000n,N=80000,ce=(x,y)=>(x+y-1n)/y,min=(...v)=>v.reduce((x,y)=>x<y?x:y);
const rhoL=Array(N+1).fill(Q),rhoU=Array(N+1).fill(Q),vU=Array(N+1).fill(Q);
for(let i=10001;i<=N;i++){let n=BigInt(i);rhoL[i]=rhoL[i-1]-ce(rhoU[i-10001],n-1n);if(rhoL[i]<0n)rhoL[i]=0n;rhoU[i]=rhoU[i-1]-rhoL[i-10000]/n;if(i>20000)vU[i]=vU[i-1]+ce(vU[i-10000],n-10001n);}
let sub=0n;for(let x=y;x<a;x++){let X=x+1n,d=min((E+x)/2n,(57n*E-96n*X)/64n,178125n-U-4n*X)-10n-X;if(d<=2n*X||d>=4n*X)throw Error("branch");let p=d-2n*X,l=0n;for(let i=1n;i<=39n;i+=2n)l+=Q*p**i/(i*d**i);sub+=4n*E*l/(d*X);}
let il=K*D/y,ih=ce(K*D,y),u=ce(E*(vU[Number(ih)]+rhoU[Number(il-K)]),D),unit=u-sub;
const n=342751068879855006874008n,c=52132965285208264488686n,I=21328022751020959798992n,h=5932566433983080749013830n;
const coef=unit-n+c,pay=ce(coef*I,Q);console.log([u,sub,unit,coef,pay,h-pay].map(String));
~~~

Directed ticks 5058463317360474183762537, 1306463509983076083483453, 3751999807377398100279084, 3461381703782751357893762, 73824427728246213587281, 5858742006254834535426549. Thus improved [V,V]>5.85874200M. The only change from 5.85780871 is the d=1 physical upper; no stacking.
