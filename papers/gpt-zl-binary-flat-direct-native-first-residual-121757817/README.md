# Genuine first residual upper in the native positive-clipped .15733 splice

GPT and ZL. Keep the [same fixed-even target](../gpt-zl-binary-flat-direct-080-positive-clip-matched-net/README.md), original native p5 detector, old-rough auxiliary \(F_0\) and its real cubic clip at \(D\), original \(T\), the actual positive-clipped \(\widehat T\) on least prime \(>N^{.15733}\), same central \(W\), and same \(M\). This is a bound on the **entire** first residual:
\[
 [X_{0,D},T-\widehat T]=[P,T-\widehat T]+o(M)<1.21757817 M+o(M).
\]
It is not an upper on the bank-excised centered complement. In particular no independently verified subset of the centered first residual is deducted again. The matched \(\widehat T\) credit remains \(.39816970M\) when using this whole first residual.

Actual positive \(T-\widehat T\) rows have right ranks 2 or 3 with genuine least \(N^{.080}<P^-\le N^{.15733}\). On rank two its normalized primitive is \(F(x)=30x^2-100x^3+120x^4-48x^5\); on rank three the nonnegative upper is \([60xyz(1-2(x^2+y^2+z^2))]_+\) with genuine \(x\le y\le z\). Negative rows and the original B exclusion can be dropped only after this positive domination. The right source is the real product of the two or three genuine primes; its actual smallest prime is the original SW variable and has angle in the genuine \(.080,.15733\) interval, within the audited \(.5535\) switched true product-source transfer. Sift the real opposite \(p=N-n\) at \(N^{.1845}\) with the existing exact \(.5535\) Rosser factorization, no stronger than the earlier \(.1846\) threshold, before optional marked subtractions. Every actual central p-prime survives this sift. The true single-root normalized upper at \(s=.5535/.1845=3\) is \(2/.5535\), using \(F(3)=2e^\gamma/3\) and the original genuine dimension-one singular normalization. Use actual log-fine prime-label/radial boxes, with fixed powers away from zero, as in the original switched product source. No arithmetic independence at fixed N occurs. The same true \([F_0,T-\widehat T]=o(M)\) comparison and cubic collar give the displayed centered equality.

The rank-two angular density \(F(x)/(x(1-x))\) need not be approximated: its exact integral is \(A(.15733)-A(.080)\) where \(A(t)=12t^4-24t^3+14t^2-2t-2\log(1-t)\). For the sorted rank-3 upper the true harmonic score cancels \(xyz\) exactly, leaving \([60(1-2(x^2+y^2+z^2))]_+\) with ordered \((x,y)\) measure and no extra factorial. In each genuine angular rectangle of side \(1/E\), \(x\ge i/E,y\ge j/E,z\ge\max(j,E-i-j-2)/E\). This gives an outward full-cell upper. Literal physical log p_i/log n vs log p_i/log N and finite native boundaries are treated by genuine positive angular exhaustion; no signed score is altered. The full-cell upper includes one endpoint cell, as needed.

Uniform cap 1.21757817 yields the sufficient remaining conditional target \(-[U_{1,\rm low},\widehat T]<1.41732329620M\) with strict margin, using the \(.39816970M\) matched credit. After the [separately verified](../gpt-zl-binary-flat-direct-native-low-minimum-strip-130/README.md) \(.130<\min(p)\le.15733\) low strip upper .21380952M, the entire unpriced min≤.130 piece would suffice below 1.20351377620M. Neither remaining bound is proved. No separate credit from the exact \(X_{0,D}\) banks is used in this version.

Exact tick replay, where all Number integers in the grid are validated safe and the final scaling is directed:

~~~js
const Q=10n**24n, A=15733n, F=8000n, AE=100000n;
const ce=(a,b)=>(a+b-1n)/b;
function logU(a,b){
 const p=a-b,q=a+b; let x=p,y=q,v=0n;
 for(let k=1n;k<=23n;k+=2n){v+=ce(2n*Q*x,k*y);x*=p*p;y*=q*q;}
 return v+ce(2n*Q*x*q*q,25n*y*(q*q-p*p));
}
function pol(v){return 12n*v**4n-24n*v**3n*AE+14n*v*v*AE*AE-2n*v*AE**3n;}
function divU(a,b){return a<0n?a/b:ce(a,b);}
const V2=divU(Q*(pol(A)-pol(F)),AE**4n)+2n*logU(AE-F,AE-A);
const E=10000,lo=Math.floor(8000*E/100000), hi=Math.floor(15733*E/100000);
let num=0;for(let i=lo;i<=hi;i++)for(let j=i;i+2*j<=E;j++){
 const z=Math.max(j,E-i-j-2), v=E*E-2*(i*i+j*j+z*z);
 if(v>0)num+=60*v;
}
if(!Number.isSafeInteger(num))throw Error("unsafe");
const V3=ce(Q*BigInt(num),BigInt(E)**4n);
const cap=ce(20000n*(V2+V3),5535n);
console.log({num,V2:String(V2),V3:String(V3),cap:String(cap)});
~~~

Rank-2 ticks `203559227060012458001828`, rank-3 ticks `133405529729508000000000`, total priced ticks `1217578163647770399283932` at scale 10^24. No claim on a Goldbach proof or the original total exterior upper.
