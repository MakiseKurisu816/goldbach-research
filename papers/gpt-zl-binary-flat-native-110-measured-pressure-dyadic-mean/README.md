# Actual dyadic mean for the measured joint pressure, not the detached signed scalar

**GPT and ZL.** Same genuine flat \(p_5\), fixed radial W, true prime P, original clip H at \(a=.15733\), exact exterior \(b=.110\), original S, actual low/middle \(A_*\) weights, current exact signed \(x=[P,F_a]/M-G_w/M\), and \(E'=2x+C_{23}-2q_{\rm mid}=J-2q\). The [current signed comparison](../gpt-zl-binary-flat-native-110-signed-high-exposure-recast/README.md) has exact sufficient pressure is \(E'<4.296369192229678739924764\) with fixed slack on the real no-G branch. We prove no such individual \(N\) estimate. We show only that the genuine additive dyadic **M-weighted mean** of this *measured* \(E'\) is at most \(4.245485830694634127612124\), with a strict mean consistency margin \(>.05088336\) against that threshold. The detached scalar \(2x+C_{23}\) is still mean-above-threshold by the separate genuine high \(I_{A_{\rm hi}}\le.021328022752\) and the replay below gives a \(J\) mean \(>4.59233767\).

## Exact angular calculation using the literal signed fold

On fixed positive angular trim, sum the true pairs over even \(N\in(X,2X]\) before applying prime-product PNT on independent angular/radial rectangles. Shared labels cost the extra \(\sum_{\ell>X^\epsilon}\ell^{-2}\), target units and squarefree are unchanged, and the even-target mean singular series 2 cancels the 1/2 density. For the positive rank2/3 low \(C_{23}\) dust, \(F_2(x)\ll x^2\) and other positive rank3 factors are both at least a fixed .170 power, so \(\sum_{\ell\le X^\epsilon}(\log\ell/\log X)^2/\ell=O(\epsilon^2)\) suffices to exhaust the cutoff after averaging. These are actual additive dyadic means, not an independence assumption at a fixed even target. Use \(I_Y\) to denote genuine one-sided angular PNT mass with this normalization.

Write \(V(u)=u\omega(u)\). If a real marked divisor \(d\) with angle \(x\in[b,1/2]\) has \(j\) distinct true primes all angles \(>b\), its unordered harmonic density is \(A_j(x/b)/x\), where \(A_1(u)=1\) on \(u\ge1\), \(A_j(u)=0\) on \(u\le j\) for \(j\ge2\), and
\[
 A_j'(u)=A_{j-1}(u-1)/(u-1).
\]
This follows on the actual PNT angular simplex by multiplying its integral by the sum x and using symmetry to cancel one reciprocal and the corresponding \(j\) factorial. The finite signed sum \(\sum_{j\ge1}(-1)^{j+1}A_j(u)=\rho(u-1)\) follows from the same delay equation and the initial value 1 on \(1\le u\le2\). The remaining true label product \(k=n/d\) has genuine \(b\)-rough one-sided angular density \(V((1-x)/b)/(1-x)\). It is counted once per actual incidence \(d\) as in the original \(F_b\); a common factor between d and k is a physical square and power-small (b fixed). The physical \(\log n\) denominator and ordinary \(\log N\) angles agree after angular/radial PNT with fixed positive floor. Thus, after taking the genuine average, the literal signed fold gives
\[
 I_{F_b}
 =V(1/b) -\int_b^{1/2}\frac{C(x)\rho(x/b-1)V((1-x)/b)}{x(1-x)}\,dx .
\]
There is no double-count or application of a prime harmonic sign at fixed N. For \(0<x<1/2\), \(C\) and \(1/[x(1-x)]\) decrease, \(\rho(x/b-1)\) decreases, and \(V((1-x)/b)\) decreases. The right-endpoint rectangular lower for this *subtracted* integral and a directed upper on V give \(I_{F_b}<2.742847789149284890956618\).

In the exact decomposition \(F_b=P+H+L_b+E_b-A_b\) with the actual upper even tail \(E_b\ge0\), \(I_{A_b}\ge1+I_H+I_{L_b}-I_{F_b}\). This gives \(I_{A_b}\ge .169710808613548217414152\), with no need to numerically integrate full rank4/6/8 \(\max(R,0)\) directly. For the extra .6/1.5 \(A_*\) receipt use the literal rank-three positive R score. Its raw angular integrand over sorted real x,y is \(60(2(x^2+y^2+(1-x-y)^2)-1)_+\) because the three reciprocal labels cancel. Direct inward rectangle integration on \(b<x\le a\), \(.170<y\le.240\) suffices: \(y>x\) by the exact floors, \(z\ge y\) on the entire rectangle, and \(y>.170\) is automatically outside the actual B projection (all its winning second angles ≤.159). At \(x=.120\) apply only its own exact .6 or 1.5 multiplier after splitting; the endpoints themselves have measure zero. The rigorous lower for the extra angular mass is .003771771089966527680000.

The usual genuine angular \(I_H,I_L,I_{L_b}\) use the known \(F_2\) primitive and exact sorted rank3 positivity integral. The dyadic mean \(J\) is \(2I_H+(1+I_H)I_L\), directed upper \(4.592450990101663617800428\). Since q's genuine mean is exactly \(I_{A_b}+I_{\mathrm{amp}}\), subtracting only those two proved lowers gives the stated \(E'\) mean upper. This does not assert that \(E'\) is below this mean at every N, or even on actual no-G targets. The sufficient criterion retains actual mid q; this note never licenses replacing measured q by its mean.

## Directed exact replay

```js

const Q=10n**24n,E=1000000n,a=157330n,b=110000n,H=500000n;
const ce=(n,d)=>(n+d-1n)/d,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const S=20000n,SN=Number(S),N=10*SN;
const rL=Array(N+1).fill(Q),rU=Array(N+1).fill(Q),vL=Array(N+1).fill(Q),vU=Array(N+1).fill(Q);
for(let i=SN+1;i<=N;i++){
  const j=BigInt(i);
  rL[i]=max(0n,rL[i-1]-ce(rU[i-SN-1],j-1n));
  rU[i]=rU[i-1]-rL[i-SN]/j;
  if(i>2*SN){vL[i]=vL[i-1]+vL[i-SN-1]/(j-S);vU[i]=vU[i-1]+ce(vU[i-SN],j-S-1n);}
}
function C(v){let z=H-v;return 20n*z**3n*E**2n-48n*z**5n;}
let iS=0n;
for(let x=b;x<H;x+=5n){
 const X=min(x+5n,H),jR=Number(ce(S*X,b)-S), jV=Number(S*(E-X)/b);
 iS+=C(X)*rL[jR]*vL[jV]*(X-x)/(Q*E**4n*X*(E-X));
}
const U=ce(vU[Number(ce(S*E,b))]*E,E);
let amp=0n;
for(let x=b;x<a;){
 const X=min(x+20n,x<120000n?120000n:a);
 for(let y=170000n;y<240000n;y+=20n){
  const Y=y+20n,z=E-X-Y;
  const r=60n*max(0n,2n*(x*x+y*y+z*z)-E**2n);
  const aw=x<120000n?6n:15n;
  amp+=r*aw*Q*(X-x)*(Y-y)/(10n*E**4n);
 }
 x=X;
}
console.log([U,iS,U-iS,amp].map(String));
```

```js
const Q=10n**24n, E=600000n, a=94398n, h=E/6n, z=E/3n, b=66n*E/600n;
const ce=(n,d)=>(n+d-1n)/d,fl=(n,d)=>n>=0n?n/d:-ce(-n,d),cu=(n,d)=>n>=0n?ce(n,d):n/d;
function isq(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x)return x;x=y;}}
function A(x){return 12n*x**4n-24n*x**3n*E+14n*x*x*E*E-2n*x*E**3n;}
function d2(l,r){
 const n=r-l,d=2n*E-l-r,raw=Q*(A(r)-A(l));let L=fl(raw,E**4n),U=cu(raw,E**4n);
 for(let j=1n;j<=39n;j+=2n){const p=4n*Q*n**j,q=j*d**j;L+=p/q;U+=ce(p,q);}
 U+=ce(4n*Q*n**41n*d*d,41n*d**41n*(d*d-n*n));return[L,U];
}
function d3short(l,r){
 let L=0n,U=0n;for(let x=l;x<r;){let y=x+10n<r?x+10n:r,t=2n*x*E-3n*x*x,s=2n*y*E-3n*y*y;
  L+=20n*Q*t*isq(t)*(y-x)/E**4n;
  U+=ce(20n*Q*s*(isq(s)+1n)*(y-x),E**4n);x=y;
 } return[L,U];
}
function d3long(l,r){
 const A=x=>-10n*x*E**3n+75n*x*x*E*E-180n*x**3n*E+135n*x**4n;
 const d=Q*(A(r)-A(l)); return [fl(d,E**4n),cu(d,E**4n)];
}
const add=(...xs)=>xs.reduce(([l,u],[s,t])=>[l+s,u+t],[0n,0n]);

let L=add(d2(0n,a),d3short(0n,a)), H=add(d2(a,E/2n),d3short(a,h),d3long(h,z)), Lb=add(d2(b,a),d3short(b,a));
let J=[2n*H[0]+(Q+H[0])*L[0]/Q,2n*H[1]+ce((Q+H[1])*L[1],Q)];
const FaU=2742847789149284890956618n, AmpL=3771771089966527680000n;
const Ab=Q+H[0]+Lb[0]-FaU; 
const eUpper=J[1]-2n*(Ab+AmpL),slack=4296369192229678739924764n-eUpper;
console.log([H,L,Lb,J,[Ab,AmpL,Ab+AmpL,eUpper,slack]].map(x=>x.map(String)));
```
