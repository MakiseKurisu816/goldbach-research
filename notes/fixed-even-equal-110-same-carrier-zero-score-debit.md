# Same-target .110 pressure: a genuine carrier debit and unused negative-score gain

**GPT and ZL.** Keep the actual fixed even target \(N\), central \(W,M\), true prime \(P\), and literal positive rank-two/three score \(H_b\) at \(b=.110\), as in the [single-pair .29 comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/0487b1d5/papers/gpt-zl-binary-flat-native-equal-110-single-prime-high-029/README.md). Set \(H_{\rm mid}=H_b1_{.110<\log_N P^-\le .140}\). These are two same-target arithmetic improvements, not an upper on the whole own-minor expression.

## 1. Actual zero-score debit from the SAME marked upper carrier

In the direct .110-to-.140 marked profile the genuine minimum \(q\) of the composite has true angle \(x\), and the positive score is at most \(F_2(x)=30x^2-100x^3+120x^4-48x^5\) at the limiting central angular scale. The actual quotient is .170-rough in the positive population (same established positive-rank geometry). For the upper relax the quotient floor to \(c=.15001\). The upper word supported at total \(D=\max(.560,.499+.5 x_{\rm lo})\) is still valid: all its true small labels lie in the smaller subset of the original .170 allowable labels and the same packing tests hold. Since \(2<(D-x)/c<3\) throughout the chosen fixed bands, this does not change the exact upper rate \(2/(D-x)\). Use the true central prime source with its usual short/no-short theorem, actual residue \(N\), original radial weights and literal target units. The directed full upper on this carrier, weighted with \(F_2(x)\), is .330008777038195069238756M. This is BEFORE the new subtraction.

On that very actual carrier take any literal \(r\ne q\) whose angle \(y\) is in one of the certified fixed cells below, with all primes of \(n/(qr)\) above \(z=.15002\). Thus \(q\) is the actual unique least, the quotient passes the carrier gate, and \(n/(qr)\) is not the unit on the central radial range. If total rank is three, the genuine third exponent \(t\) satisfies \(t\ge1-X-Y\), where \(X,Y\) are the cell upper endpoints. The test \(2((1-X-Y)^2+x_{\rm lo}^2+y_{\rm lo}^2)>1\) ensures the actual composite score \(R= -F_0\) is positive, hence \(H_{\rm mid}=0\). For ranks at least four it is zero by its real rank gate. There can be at most six factors total: beyond \(q\) all are above .15001 and \(x>.110\). Every row in this marked packet therefore has zero \(H_{\rm mid}\), not an estimated average value.

One row may have multiple true eligible marks \(r\). Let \(J\) count them, and let \(B(x)\) be the largest upper endpoint of any geometrically legal \(y\)-cell in the minimum's \(x\)-cell, before discarding cells with nonpositive numerical credit. Any row of total rank at most five has at most three eligible marks: with four, all remaining factors would be those marks, and \(.140+4(.187)<1\). At rank six there are at most five. Thus the actual indicator that a row is in the zero-score marked packet is at least
\[
 J/3-J1_{J\ge4}/12-J1_{J=5}/20 .
\]
This equals one for \(J=3,4,5\), and is otherwise at most one. The same original weight \(F_2(x)\) is used throughout.

For each fixed \(q,r\) cell, write \(x,y\) for lower endpoints and \(X,Y\) for upper endpoints. Use the same split marked sieve as the [actual six-phase proof](../papers/gpt-zl-binary-flat-native-six-phase-favorable-exterior-lower/README.md), with \(r\) in the middle and \(q\) preloaded, taking
\(D_m=\min((1+y)/2,.890625-1.5Y,1.4479-4Y)-.0001\)
and \(d=D_m-X-Y\). Require \(2z<d<3z\), \(D_m-Y>1/3\) with the fixed reserve, \(d>X\), and the actual rank-three zero-score angular test given above. Exact lower linear coefficient is \(2\log(d/z-1)/d\); use two positive terms of the atanh series in the replay. The actual residue is the original \(N\), and the real signed sieve placement, small prime masks, and radial BV apply as in that source. The free quotient is \(N^z\)-rough, while the two actual marked primes are not inferred from the sieve.

Only genuine rank six contributes either multiplicity correction. Its marked cofactor has four distinct real primes. Use the same true full prime-product BV upper with factor 4 against the opposite prime and price the remaining positive angular integral:
- For \(J\ge4\), at least three of the four cofactor coordinates are at most \(B(x)\). Put \(c=B(x)-z\) and \(s=1-x-y-4z\). After translating each coordinate down by \(z\), union over the four choices of unrestricted coordinate. The slice volume multiplied by \(3!\) is at most the lesser of \(s_+^3\) and \(4\sum_{j=0}^3(-1)^j\binom3j(s-jc)_+^3\) on that upper endpoint. The three-coordinate cumulative box volume is nondecreasing in the total angle. The uncapped product lower is \(z^3(1-X-Y-3z)\).
- For \(J=5\), every cofactor coordinate is at most \(B(x)\). Its translated four-box slice is symmetric about \(2c\), increases before that point, and decreases after it. Indeed on the first half its scaled volume is \(\sigma^3-4(\sigma-c)_+^3\), with nonnegative derivative there. Evaluate at the nearest \(\sigma\) in the allowed total interval to \(2c\), and reflect to the lower half if necessary. For the product lower take the lowest permissible total, then a vertex of the capped simplex (concavity of the sum of logarithms). Explicitly, at translated total \(jc+r\), take \(j\) coordinates equal to \(c\), one equal to \(r\), and the rest zero, before returning the \(z\)'s. Empty cells cost zero.

Both ceilings retain their true marked multiplicity; they use identical \(q,r\) and \(F_2\) and both unordered rank factors \(4!\). Take the nonnegative net count lower per cell before multiplying by the common directed angular weight; discard negative cells entirely from the credit. The same upper carrier is charged only once.

~~~js
const Q=10n**24n,E=1000000n;
const ce=(a,b)=>(a+b-1n)/b,
 F=x=>30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;
let credit=0n,n=0;const last=new Map();
for(let x=110000n;x<140000n;x+=100n)for(let y=150100n;y<187000n;y+=100n){
 const X=x+100n,Y=y+100n,z=150020n;
 let D=(E+y)/2n-100n;
 const a=(57n*E-96n*Y)/64n-100n,b=1447900n-4n*Y-100n;
 if(a<D)D=a;if(b<D)D=b;
 const d=D-X-Y,T=E-X-Y,S=E-x-y;
 if(d<=2n*z||d>=3n*z||2n*(T*T+x*x+y*y)<=E*E||d<=X||D-Y<=333360n)continue;
 last.set(x,Y);
}
for(let x=110000n;x<140000n;x+=100n)for(let y=150100n;y<187000n;y+=100n){
 const X=x+100n,Y=y+100n,z=150020n;
 let D=(E+y)/2n-100n;
 const a=(57n*E-96n*Y)/64n-100n,b=1447900n-4n*Y-100n;
 if(a<D)D=a;if(b<D)D=b;
 const d=D-X-Y,T=E-X-Y,S=E-x-y;
 if(d<=2n*z||d>=3n*z||2n*(T*T+x*x+y*y)<=E*E||d<=X||D-Y<=333360n)continue;
 const v=d-2n*z,L=4n*E*(3n*v*d*d+v**3n)*Q/(3n*d**4n);
 const cap=last.get(x)-z,ap=S-4n*z,bp=T-4n*z; let U=0n;
 if(ap>0n&&bp<4n*cap){
   const hi=ap<4n*cap?ap:4n*cap,lo=bp>0n?bp:0n;
   let ss=2n*cap;if(ss<lo)ss=lo;if(ss>hi)ss=hi;if(ss>2n*cap)ss=4n*cap-ss;
   const vol6=ss**3n-4n*(ss>cap?ss-cap:0n)**3n;
   const j=lo/cap, rem=lo-j*cap,prod=(z+cap)**j*(z+rem)*z**(3n-j);
   U=ce(4n*E*Q*vol6,144n*prod);
 }
 let U3=0n;
 if(ap>0n){
 const u=Array.from({length:4},(_,j)=>ap-BigInt(j)*cap).map(s=>s>0n?s**3n:0n);
 const v=u[0]-3n*u[1]+3n*u[2]-u[3];
 const vol6=ap**3n<4n*v?ap**3n:4n*v;
 U3=ce(4n*E*Q*vol6,144n*z**3n*(T-3n*z));
 }
 if(20n*L<=5n*U3+3n*U)continue;
 credit+=(20n*L-5n*U3-3n*U)*F(x)*10000n/(60n*E**5n*X*Y);
 n++;
}
console.log(String(credit),n);
~~~

Two exact replays give **214476403955547698027** ticks at \(10^{24}\) over 21,503 cells. This replaces smaller same-carrier debits, not adds to them. The new actual upper on \([P,H_{\rm mid}]/M\) is .329794300634239521540729. Its original same-band principal lower is .137412235976195581455479, as checked from the rank-two primitive \(12x^4-24x^3+14x^2-2x-2\log(1-x)\) and the directed rank-three angular integral \(20(2x-3x^2)^{3/2}\). Subtract only this same-band principal with the established complete lifted payments. Thus the same-band signed own-minor upper is **.192382064658043940085250** up to the usual arbitrarily small fixed major approximation and the asymptotic error. It now suffices to bound the remaining true least-angle-above-.140 piece by **.09761M** with fixed slack. No such upper is shown.

## 2. Matching gain to the exact old unamplified A_raw

In the literal native decomposition \(F_b=P+H_b+E_b-A_b\), \(A_b=(-F_b)_+\) for genuine exterior rows. Refine the actual old unamplified favorable certificate \(A_{\rm raw}\) in the exact [adaptive six-phase and disjoint low-second](https://github.com/MakiseKurisu816/goldbach-research/blob/d0915fd/papers/gpt-zl-binary-flat-native-110-adaptive-middle-prefix/README.md) support. Let its actual pointwise charged old score be \(W_{\rm old}\); analytically the old numerical lower only credits weights from that pointwise actual score. In phase 2 (\(.110<x<.111\)) its low-second branch requires \(y\le.11150\), while its high markers \(r_{\rm hi}\) require angle at least .113 and at most .228. In phase 3 the corresponding low-secondary ceiling is .12050 and its high marker range is [.121,.217]. Use true second \(y\) strictly between those two gates, and only remainder factors greater than \(z>y_{\rm hi}\). Therefore the old low branch is absent and \(y\) is never an old high marker. Any old high marker is one of the genuine cofactor primes. On rank four at most one cofactor prime can be an old high marker (two such angles are less than the required total); on rank five at most two; on rank three the sole truly giant cofactor prime is outside both high windows. On ranks four and five the old raw charge is bounded by \(k \times\) the actual least angle times the sum of eligible old angles, with \(k=4.9\) or \(5.4\) as appropriate; no rank-three amplification is carried here.

With \(A=x_{\rm lo}+y_{\rm lo}\), \(B=x_{\rm hi}+y_{\rm hi}\), \(S_+=1-A,S_-=1-B\), let \(v=r_{\max}+B\) and \(j=(C''(v)-C''(z))/(v-z)>0\) on the chosen rectangles. Rank-four full score divided by actual mark product is the integral average of \(-C''(u)+C''(u+t_1)+C''(u+t_2)\) on the true two-mark box. The two-cofactor term vanishes since the sum of those cofactor angles exceeds .5. Jensen gives \(-C''(B/2)\) for the first term because \(C''\) is concave and increasing on the relevant first mean range. If one old high marker exists, its argument belongs to \([z,v]\), where concavity gives the chord lower \(C''(z)+jA/2\); subtract the literal old charge \(k r_{\max}/y_{\rm lo}\). The other single term is nonnegative since its angle at least z with \(C''\ge0\) from there until .5, and zero past .5. If no old marker exists use only the first Jensen amount. Rank three has unused score at least \(60S_-(2S_-^2-1)\) per mark product; rank five has \(2880z^2(S_--2z)-2k r_{\max}/y_{\rm lo}\) after its maximal literal old debit. Take the minimum score residual over those ranks, then pay actual cofactor rank \(r\ge4\) with factor 4 times the original simplex upper. This is a bound on the actual UNUSED pointwise A_b score, not stacking a second independent positive estimate on top of previously counted rows.

The verified rectangles, in 1e−5 units except k, are
\[
 (x_l,x_h,y_l,y_h,r_{\max},k,D,z)=
 (11001,11099,11151,11299,22800,4.9,55550,15110),
 (11101,11499,12051,12099,21700,5.4,56010,15370),
 (11499,11999,12051,12099,21700,5.4,56010,15570).
\]
Actual split-mark lower takes entire y as middle and preloads true q in the same four walls; \(2D-y_l<1\), \(D-y_h>1/3\), \(d=D-B>2z\), and \(d>x_h\). The whole genuine attendance has lower \(4(d-2z)/d^2\) (first positive atanh term). For each removed cofactor rank use \(4(S_+-rz)^{r-1}/((r-1)!r!z^{r-1}(S_--(r-1)z))\). The product of the two actual mark angles cancels the reciprocal harmonic after weighting; these three disjoint rectangles therefore use their actual areas in the main. Exact rational replay gave ticks 3083863889623806139, 1177769397045142212 and 248999145622080383. Their sum **4510632432291028734/Q** is a true extra raw reserve. It is on a different literal q,r region from the carrier debit of §1, but both can be retained even without using any assumption of independence: §1 separately pays a proved zero-score carrier event in the upper and §2 a proved previously uncharged score in the true necessary lower.

On the original \(G_w=0\) branch this gives \(d_b>2.21108388213808\) and original total own-minor floor \(>.29850945159328M\) before fixed approximation errors. Combining with §1's upper for the same \(H_{\rm mid}\) leaves a necessary least-angle-above-.140 own-minor lower of **.10612738693M** on hypothetical zero-prime-pair targets, with the same major approximation convention. This does not prove or estimate the required upper on that remainder.
