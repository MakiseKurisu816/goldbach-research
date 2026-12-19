# A sharper true .080 one-prime upper by repricing the same signed labels

GPT and ZL. Same genuine fixed even N, native flat p5, original radial W, \(M=\mathfrak S(N)J_N\), and actual \(S_b\) at \(b=.080\), all physical squarefree target units. This improves the ordinary \([P,S_b]\) **upper** of the [actual two-quotient DHR note](../gpt-zl-binary-flat-native-080-two-real-quotient-DHR/README.md) without changing its \([S_b,S_b]\) square or its real collar/cutoff. The genuine newly certified refund is \(>.19684101886625195M\); merging it with the original directed upper \(3.096503998284126165495050M\) gives
\[
 [P,S_b]<2.89966297941788 M .
\]
It replaces, not supplements, any other refinement of the same singleton/pair/three/four literal divisor classes. The .070 direct lower uses the opposite directions and is not touched. With only the earlier ordinary DHR square lower \(5.572685851888903260009866M\), this implies
\[
 [R_b,R_b]\ge G_w-.226640106947 M+o(M),\qquad
 [D_{\rm dust},R_b]<-2.67302287247102 M+o(M).
\]
If a stronger independent true same-support \([S_b,S_b]\) lower is proved, replace that lower in these exact identities; do not add two quadratic estimates. No binary proof is claimed.

## Physical signs and genuine marked comparisons

Open the exact true prime cross \(p=N-dk\) of \(S_b\) on the real squarefree original rough divisor \(d\). Let \(v=\log d/L\), cofactor \(k\) genuinely \(N^b\)-rough, coefficient \(\mu(d)C(\log d/\log n)\) with n=d k and original W present. The ordinary same-target upper used genuine \(f_0((.5-v)/b)\) with minus sign for odd rank \(d\), and \(F_0((.5-v)/b)\) for even rank. For \(s<1\) its exact chosen upper is \(2/s\) via actual weaker cutoff, and lower zero; \(f_0=0\) through s=2. The previous outward center/envelope arithmetic is an upper for this very signed comparison.

On k=1,2,3,4 true literal prime-factor labels in d (k here counts labels, not the preceding cofactor), box distinct ordered true angles \(x_1<\ldots<x_k\) in uniform angle cells. Use every admissible nonempty middle subset of these literal marks (the range cap here permits only singleton or pair). For its actual interval \([m_l,m_h]\) use exactly the proven moving \(N\)-residue prime-source marked comparison with safe total level
\[
 D=\min((1+m_l)/2,\ .890625-1.5m_h,\ 1.4479-4m_h)-.0001.
\]
References: [original moving-residue short/no-short marked proof](https://github.com/MakiseKurisu816/goldbach-research/blob/main/notes/fixed-even-flat-070-marked-lower-rim.md) and [earlier same-label repricing](https://github.com/MakiseKurisu816/goldbach-research/blob/main/notes/fixed-even-flat-070-same-row-calibration-repricing.md). All coordinates are actual primes, not weights inferred from an additive mean. With summed upper label angle \(s_h\), remaining sift exponent budget \(d_*=D-s_h\). The true outside preloads ordered by exponent boxes are feasible when \(t_{j,h}<d_*+\sum_{i<j}t_{i,l}\) with strict fixed slack: subset-sum windows of length \(d_*\) join up, so every two-cap allocation fits those literal marks. After assigning them, the remaining real medium word packs by the actual squared-prefix conditions. For the negative odd-rank label we use a genuine LOWER, so require \(d_*>2b\) (plus the explicit reserve), making the first squared test true under the actual even-cube lower. For even-rank label use true odd-cube upper; \(d_*>0\), and if the residual s falls below 1 weaken only its true cofactor floor to half the residual level to obtain normalized \(2/s\). The genuine separated small-prime sign bracket and no-short original true prime p argument are exactly the cited construction; finite log-fine angle boxes fix the actual mark assignments and policy before transfer. Tiny exponent losses remain within the stated slack. All selected big d labels remain below the true physical root with a fixed margin; the previous near-root collar is untouched.

Before doing any angular sum, for a true odd label replace old \(f_0\) by the stronger new genuine lower if it improves it (the coefficient is negative). For true even label replace old \(F_0\) by the stronger genuine upper if it improves it. This subtracts real compare-max/min refunds from the **same** ordinary signed upper before its midpoint envelope; it never subtracts an independent model or an unrelated packet. Ordered distinct actual tag harmonics \(\prod dx_i/x_i\) are the ordinary returned prime reciprocals after the prime progression, no factorial on already ordered tags. Disjoint label boxes and distinct k sizes can each contribute once even if different literal d divide the same actual n; the exact opened sum already carries these multiple distinct labels. Cells not selected are completely unchanged.

## Directed integer replay

Work in \(Q=10^{24}\), exponent ticks E=20000, b tick 1600. In each cell use C at upper total angle, reciprocal product at upper endpoints, and old maximum residual depth at lower total and new minimum residual at upper total. Old F lower and new F upper (positive refunds), old f upper and new f lower (negative refunds) are directed by exact delayed-function enclosures. Fixed grid for k=1,2 is .0005, for k=3 .001, for k=4 .002. Geometric reserve of 4 ticks .0002 is taken before any tiny separation. Bounds are unaffected if exclude all diagonal label bins (we do).
~~~js
const Q=10n**24n,S=20000n,NS=Number(S),N=240000,E=20000n,a=1600n,
 ce=(n,d)=>(n+d-1n)/d, max=(...z)=>z.reduce((a,b)=>a>b?a:b),
 min=(...z)=>z.reduce((a,b)=>a<b?a:b);
const rl=Array(N+1).fill(Q),ru=Array(N+1).fill(Q),wl=Array(N+1).fill(Q),wu=Array(N+1).fill(Q);
for(let i=NS+1;i<=N;i++){
 const n=BigInt(i);rl[i]=max(0n,rl[i-1]-ce(ru[i-NS-1],n-1n));ru[i]=ru[i-1]-rl[i-NS]/n;
 if(i>2*NS){wl[i]=wl[i-1]+wl[i-NS-1]/(n-S);wu[i]=wu[i-1]+ce(wu[i-NS],n-S-1n);}
}
const F=new Map();
function RF(A,typ){
 if(A<=0n)throw Error("bad");
 const key=Number(A)*4+typ;if(F.has(key))return F.get(key);let rs;
 if(A<a) rs=typ===0?2n*Q*a/A:typ===1?ce(2n*Q*a,A):0n;
 else{
  const l=A*S/a,h=ce(A*S,a),w0=a*wl[Number(l)]/A,w1=ce(a*wu[Number(h)],A);
  const r0=a*rl[Number(h-S)]/A,r1=ce(a*ru[Number(l-S)],A);
  rs=typ===0?w0+r0:typ===1?w1+r1:A<=2n*a?0n:typ===2?max(0n,w0-r1):max(0n,w1-r0);
 }
 F.set(key,rs);return rs;
}
const C=v=>{const t=max(0n,E/2n-v);return 20n*t**3n*E**2n-48n*t**5n;};
const DT=(l,r)=>min((E+l)/2n,(57n*E-96n*r)/64n,28958n-4n*r)-2n;
let sum=[],ct=[];
for(let k=1;k<=4;k++){
 const h=k<=2?10n:k===3?20n:40n;let box=0n,n=0;
 function take(xs,sl){
  const sh=sl+BigInt(k)*h;
  let D0=0n;
  for(let mask=1;mask<(1<<k);mask++){
   let v=0n,n=0,pre=[];
   for(let i=0;i<k;i++)if(mask>>i&1){v+=xs[i];n++;}else pre.push(xs[i]);
   const vh=v+BigInt(n)*h;if(vh>4800n)continue;
   const D=DT(v,vh),d=D-sh;if(D<=10000n||d<=4n||(k%2&&d<=2n*a+4n))continue;
   let s=d,ok=true;for(const x of pre){if(s<=x+h+4n){ok=false;break;}s+=x;}
   if(ok&&D>D0)D0=D;
  }
  if(D0===0n)return;
  const old=10000n-sl,ne=D0-sh;
  const f=k%2?RF(ne,2)-RF(old,3):RF(old,0)-RF(ne,1);
  if(f<=0n)return;
  const harm=xs.reduce((a,x)=>a*(x+h),1n);
  const inc=C(sh)*E*h**BigInt(k)*f/(E**5n*a*harm);
  if(inc>0n){box+=inc;n++;}
 }
 function rec(arr,sl,f){
  if(arr.length===k){take(arr,sl);return;}
  const rem=k-arr.length;
  for(let x=f;sl+BigInt(rem)*x+BigInt(rem*(rem-1)/2)*h+BigInt(k)*h<10000n;x+=h)
     rec([...arr,x],sl+x,x+h);
 }
 rec([],0n,a);sum.push(box);ct.push(n);
}
console.log([sum.map(String),ct,String(sum.reduce((a,b)=>a+b,0n))]);
~~~
Receipts k=1,2,3,4 are [45274408114888041913591,132905291527932447055182,18252760876133700847724,408558347297763566142] on [313,41595,160257,68071] genuine directed cells, sum 196841018866251953382639 at \(10^{24}\). Subtract once from the original outward upper tick 3096503998284126165495050 to obtain 2899662979417874212112411. No average over N and no unproved prime model enters any signed comparison.
