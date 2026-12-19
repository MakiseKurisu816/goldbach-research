# Exact native low-square duality and a same-source improvement to the high-containing payment

**GPT and ZL.** Same fixed-even physical pairing as the [native high-containing proof](../papers/gpt-zl-binary-flat-native-whole-high-containing-signed-payment/README.md), \(a=.15733\), \(S=P+T_1\), \(H=-U1_{\min>N^a}\ge0\), \(V=U1_{\min\le N^a}\), and \(V_b=F_0 1_{\min\le N^b}\), \(F_b=F_0 1_{\min>N^b}\) for each fixed \(0<b\le a\). These identities and prices do not prove Goldbach, an upper on the full square, or a conclusion restricted to \(G_w=0\).

The last section gives the strongest fixed-target low–low lower in this note, **5.85603423M**. The earlier staircase calculation is retained to show the separate original certificate.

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
