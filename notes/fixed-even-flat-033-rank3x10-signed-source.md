# Improved actual .033 (3,10) whole adverse: authentic signed rank10 source mean and exact rank3 least-angle maxima

**GPT and ZL.** Same native actual target, original rank13 R and both least factors >N^.033 as in the [native .033 ledger](fixed-even-flat-033-rank13-reduction.md). Both orientations true negative-part upper now .006797911119735198695006M, rather than .01584252. Applies to any actual exterior restriction as nonnegative adverse mass; not a signed lower on unrelated ranks. Native unit/squarefree/cofactor relaxation, Motohashi true product BV, and ordinary shallow upper sieve are detailed below.

## Genuine one-source transfer

Freeze only the true rank3 least p with \(x=\log p/\log N\in(.033,1/3+o(1)]\), write original right \(m=pE\). On this actual rank3 row the two free prime factors exceed p. Relax their exact rank to E being p-rough for an upper. Use an admissible level for its one-dimensional right sift \(h=\min(3x,.5-x)\) approached from strictly below (finite angular subcells, fixed small reserve then limit). The actual corrected left AP modulus is p times the sieve word, at most √N/log^A; aggregate p and word by divisor-bounded multiplicity, no \(\#p\) paid outside BV. Left source is literal product of ten true prime factors, all above N^.033. On fixed finite angular factor boxes (and radial weights) apply [Motohashi's product BV, Thms 1–2](https://www.jstage.jst.go.jp/article/pjab1945/52/6/52_6_273/_pdf), replacing U,W by positive cell suprema and refining after N→∞. If necessary upper over ordered product including repeated factors, then divide by 10!: this upper contains all actual squarefree terms; repeated angular density o(1), no BV subtraction. Uniform SW and weighted aggregate as standard true source transfer. The relevant residue \(N\bmod p d\) is unit by omitting sifting primes dividing N and p; omit as upper. At the omitted target primes the original true reflected unit rows could not have E divisible anyway. The normalized prime-sieve density on other primes is \(1/(\ell−1)\), standard local factor \( \mathfrak S(N)\). The level h/desired exponent x is ≤3; when h/x≥2 use exact \(F(s)=2e^\gamma/s\) on [2,3], otherwise weaken actual desired rough cutoff to h/2 and use F(2). Thus conditional normalized upper per actual p is \(2M J/(p h)\), with left weighted source harmonic J. Replacing \(1/(p−1)\) by \(1/p\) relative error o(1); all left source and right angular/radial support kept physical until after transfer. No prime pair lower estimate is used here.

## Algebraic cancellation at the actual rank10 source

Let U be a valid full absolute angular Fourier envelope (equal Hölder: U=F^(3/10)+.0912 F^(5/10)); define pointwise U^+=(U+R10/w)/2, U^-=(U−R10/w)/2. Both nonnegative and upper respective actual signed parts. Transfer those weights on the genuinely rank10 prime product source by finite true angular cells and PNT/BV; no source independence or lookup of a target-specific model. To bound their coefficients integrate the true signed source R10/w exactly along with abs envelope. On the ordered-width simplex Σx=1, x_i≥.033, the true signed score is −Σ_{A⊂{1,...,10}}(−1)^|A| C(Σ_{i∈A}x_i); this is the exact original divisor opening. Let g_r(v)=s_r(v/.033)/v for v≥r*.033 (zero otherwise), as labeled rough angular density. Then
\[
 J(R_{10}/w)=-g_{10}(1)/(10!)
 +\sum_{k=1}^9 (-1)^{k+1}\frac{1}{k!(10-k)!}\int C(v)g_k(v)g_{10-k}(1-v)\,dv.
\]
The k=10 atom at v=1 gives zero. Definite integral replay DS=20000 positive recursion and angular E=20000 uses increasing s_r and C monotone on [0,.5], exact upper/lower for logarithmic denominator and complement at opposite cell endpoints. Factorials divide unordered true prime labels. Outward signed ticks at 1e24: -72674205971868561146 to 154485022930694517458. Full absolute J_U<=775137579827260675786 ticks as in the transfer below. Hence J_plus<=464811301378977596622, J_minus<=423905892899564618466. Uses exact model-like harmonic arithmetic ONLY as true literal product source density obtained by prime Mertens/PNT, not as signs on reflected paired rows. Actual source U^± remains the transferred nonnegative branch.

## Right rank3 exact least-tag conditioned sign

Fix actual least angle x; remaining y,z sum 1−x and each ≥x. Put p=yz, so \(p\in[x(1−2x),(1−x)^2/4]\). Exact \(R_3/w=60xp[(1−2x)^2−4p]\). Negative part increases once nonzero as p increases; at its maximum p=(1−x)^2/4 obtains \(N_3(x)=15x²(1−x)^2(2−3x)\). Positive quadratic reaches unconstrained vertex p=(1−2x)^2/8 if x≤.1 (already below upper product bound); then \(P_3(x)=\frac{15}{4}x(1−2x)^4\). If .1<x<1/6 maximum occurs at p=x(1−2x), giving \(60x²(1−2x)^2(1−6x)\); for x≥1/6 put zero. Both positive and negative envelopes pointwise. They preserve actual sign support and replace both looser predecessor pointwise bounds, no claims about arithmetic joint rank frequencies. For the actual target in right branch relax true free factors to p-rough, upper level h=min(.5−x,3x) with strict reserve then limit and genuine shallow weakening (see the transfer below). Integrate positive normalized \( \int 2 N_3(x)/(x h)\,dx\), \(\int 2 P_3(x)/(x h)\,dx\), all outward using powers at right or left as monotone. Normalized prices exact ticks A_R=5489617924013290509941842, W_R=1998837767358837992986403. Charge \(2 M(J_+ A_R+J_- W_R)\) for actual orientations.

Source absolute J_U is as in base proof code, NOT the invalid substitution of an absolute G=1 bound for a shape-relative bound. Final exact receipts below.

```js

const S=20000,E=20000n,B=660n,Q=10n**32n,T=10n**24n,NN=606063;
const H=[],L=[],cd=(a,d)=>(a+d-1n)/d;
H[1]=Array(NN+1).fill(0n);L[1]=Array(NN+1).fill(0n);for(let i=S;i<=NN;i++)H[1][i]=L[1][i]=Q;
for(let k=2;k<=10;k++){
 H[k]=Array(NN+1).fill(0n);L[k]=Array(NN+1).fill(0n);const r=BigInt(k);
 for(let i=k*S+1;i<=NN;i++){
   H[k][i]=H[k][i-1]+cd(r*H[k-1][i-S],BigInt(i-S-1));
   L[k][i]=L[k][i-1]+r*L[k-1][i-S-1]/BigInt(i-S);
 }
}
const Cden=(2n*E)**5n,F=[1n];for(let j=1n;j<=10n;j++)F.push(F.at(-1)*j);
const C=(i)=>{const v=E-2n*i;return 20n*v**3n*(2n*E)**2n-48n*v**5n;};
const Sf=BigInt(S),Hi=(k,u)=>H[k][Number(cd(Sf*u,B))],Lo=(k,u)=>L[k][Number(Sf*u/B)];
let JU=-Lo(10,E)*T/(Q*F[10]),JL=-cd(Hi(10,E)*T,Q*F[10]),rec=[];
for(let k=1;k<10;k++){
 let up=0n,lo=0n;const den=Q*Q*Cden*F[k]*F[10-k];
 for(let i=BigInt(k)*B;i<E/2n;i++){
   let j=i+1n;
   up+=cd(C(i)*Hi(k,j)*Hi(10-k,E-i)*E*T,den*i*(E-j));
   lo+=C(j)*Lo(k,i)*Lo(10-k,E-j)*E*T/(den*j*(E-i));
 }
 if(k%2){JU+=up;JL+=lo;}else{JU-=lo;JL-=up;}
 rec.push([k,String(lo),String(up)]);
}
const JA=775137579827260675786n,JW=479603050485592721150n,AR=8532165610032791530297722n,WR=2726546532860260619771793n;
const Aplus=cd(JA+JU,2n),Alt=cd(JA-JL,2n),Aminus=Alt<JW?Alt:JW;
console.log({signedLo:String(JL),signedHi:String(JU),Aplus:String(Aplus),Aminus:String(Aminus),replay:rec,both:String(cd(2n*(Aplus*AR+Aminus*WR),T))});

```

```json
[
  [
    {
      "signedLo": "-72674205971868561146",
      "signedHi": "154485022930694517458",
      "Aplus": "464811301378977596622",
      "Aminus": "423905892899564618466",
      "replay": [
        [
          1,
          "9662247150367747832760",
          "9678125439138079587321"
        ],
        [
          2,
          "26330558074722179204612",
          "26390626553517617463345"
        ],
        [
          3,
          "33653408556546375898398",
          "33729547196653534549998"
        ],
        [
          4,
          "21630985722814387338347",
          "21683417491529898526155"
        ],
        [
          5,
          "6890650778390597106243",
          "6909416599474901267730"
        ],
        [
          6,
          "1017490328731478668518",
          "1020724276367890417551"
        ],
        [
          7,
          "61963794926497233803",
          "62201265708603970490"
        ],
        [
          8,
          "1279989055965860056",
          "1286079144084271955"
        ],
        [
          9,
          "6006457011403063",
          "6042957229047105"
        ]
      ],
      "both": "10243292286649281963340"
    }
  ]
]
```

```js

const D=10000n,K=10n**24n,c=(a,b)=>(a+b-1n)/b;
let AR=0n,WR=0n;
for(let i=330n;i<3334n;i++){
 const j=i+1n,h=3n*i<D/2n-j?3n*i:D/2n-j;
 AR+=c(30n*K*j*(D-i)**2n*(2n*D-3n*i),D**4n*h);
 if(i<1000n)WR+=c(15n*K*(D-2n*i)**4n,2n*D**4n*h);
 else if(i<1667n)WR+=c(120n*K*j*(D-2n*i)**2n*(D-6n*i),D**4n*h);
}
const P=464811301378977596622n,W=423905892899564618466n;
console.log({AR:String(AR),WR:String(WR),both:String(c(2n*(P*AR+W*WR),K))});

```

```json
[
  [
    {
      "AR": "5489617924013290509941842",
      "WR": "1998837767358837992986403",
      "both": "6797911119735198695006"
    }
  ]
]
```

## Exact full angular envelope used above

## Exact source harmonics and proof of numeric replay

\(J(U)=1/10!\int_{\sum_i x_i=1,x_i≥.033}U(\mathbf x)\prod_i dx_i/x_i\), hyperplane eliminate one coordinate, likewise W. These are the limiting reciprocal angular factors in the actual literal prime-product PNT source (radial density \(dn/\log N\)). For p=3,5 transform \(F^{p/10}\prod dx_i/x_i = 10^p \prod (x_i^{-1+p/10}dx_i)\). On width 1/1000 cell with left endpoint i/1000 the decreasing factor is bounded by \(\lceil Q_s(1000/i)^{(10-p)/10}\rceil/Q_s\), exact binary integer root \(Q_s=10^{20}\). Convolve ten downward-indexed finite arrays, preserving exact positive coefficients. Bin with sum index k contributes cross-sectional volume \(1000^{-9}B_{10}(1000-k)\), where Irwin–Hall density \(B_{10}(s)=\sum_{j<s}(-1)^j\binom{10}j(s-j)^9/9!\) is exact; sum s=1…9. Finite step convolution continuous in the total, so replacing log n/log N by 1 in the transferred source main is safe. Divide by 10! because source is unordered true primes. 
The exact full envelope coefficients are 1 and .0912, from the two equal-exponent Fourier moments. The directed full angular integral is computed by the following standalone auxiliary; its other output fields are the older, looser comparison only.

```js

const E=1000n,A=33,Q=10n**20n,K=10n**24n;
const fact=[1n];for(let k=1n;k<=11n;k++)fact.push(fact.at(-1)*k);
const c=(n,d)=>(n+d-1n)/d;
function chi(p){
 const ee=Number(E),w=Array(ee+1).fill(0n),exp=10n-BigInt(p);
 for(let i=A;i<=ee;i++){
   const n=Q**10n*E**exp,d=BigInt(i)**exp;
   let lo=Q,hi=40n*Q;while(hi-lo>1n){const m=(hi+lo)/2n;if(m**10n*d>=n)hi=m;else lo=m;}w[i]=hi;
 }
 let arr=[1n];for(let t=1;t<=10;t++){
   const out=Array(ee+1).fill(0n),maxK=ee-(10-t)*A;
   for(let j=t*A;j<=maxK;j++){
     let z=0n;for(let i=A;i<=j-(t-1)*A;i++)z+=w[i]*(arr[j-i]||0n);out[j]=z;
   }
   arr=out;
 }
 let sum=0n;for(let u=1;u<10;u++){let B=0n;for(let l=0;l<u;l++)B+=(l%2?-1n:1n)*fact[10]/fact[l]/fact[10-l]*BigInt(u-l)**9n;sum+=B*arr[ee-u];}
 return [sum, Q**10n*E**9n*fact[9]*fact[10]];
}
const [p,d]=chi(3),[q,e]=chi(5);let A10=c(K*1000n*p,d)+c(K*9120n*q,e),W10=c(K*628n*p,d)+c(K*9120n*470n*q,1000n*e);
const D=10000n;
let AR=0n,WR=0n;
for(let i=330n;i<3334n;i++){
 const j=i+1n,h=3n*i<D/2n-j?3n*i:D/2n-j;
 AR+=c(10n*K*(D-i)**2n,D*D*h);
 if(i<2500n){
   const n=15n*j*(D-i)**2n*(D-4n*i)**2n; const d0=D**5n;
   let R=c(K*n,d0),B=c(96n*K,625n);if(R>B)R=B;
   WR+=c(2n*D*R,i*h);
 }
}
const rep={JA:String(A10),JW:String(W10),AR:String(AR),WR:String(WR),oneOrient:String(c(A10*AR+W10*WR,K)),combined:String(c(2n*(A10*AR+W10*WR),K))};
console.log(rep);

```
