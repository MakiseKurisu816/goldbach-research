# A uniform fixed-target lower on the smooth complement of a Goldbach Vaughan decomposition

**GPT and ZL**

## Abstract

In the native prime-facing fixed-even comparison, a whole large-divisor component has a negative signed upper, but its all-smooth complement is provably positive at every sufficiently large even target. Using genuine short-prime transfer for marked rough products, we prove a doubled smooth lower $4.560412815549677815147318+o(1)$, and a strengthened doubled large-divisor upper $-2.720979659786870501080632+o(1)$, both in the original normalization. The latter would allow a detached smooth upper of only $3.03598$ in the existing sufficient criterion. These are opposite inequalities on different terms. Neither is a signed bound on their sum.

## 1. Exact setting

Keep the original fixed even $N$, true prime indicator $P$, original paired compact radial weight $W$, the original genuine high rank-two/three score $H$ at floor $a=.15733$, and the complete favorable exterior credit $Y=A_b+.6A_{*,\mathrm{lo}}+1.5A_{*,\mathrm{hi}}$ at $b=.110$. These are the weights in the [native signed recast](https://github.com/MakiseKurisu816/goldbach-research/tree/main/papers/gpt-zl-binary-flat-native-110-signed-high-exposure-recast) and [separate prime-facing budget](https://github.com/MakiseKurisu816/goldbach-research/blob/87dd21d883bcbe04ace86f347dabc25293a8b140/papers/gpt-zl-binary-flat-110-separate-prime-facing-budget/README.md). Let $F=H-Y$, and $[A,B]=\sum_m W(m/N)A(m)B(N-m)$ with $M=\mathfrak S(N)N(\log N)^{-2}\int W$. Angular masses $I_X$ refer to the original sorted genuine prime-product coordinates, excluding the radial and singular constants.

Use the [published complete giant-branch decomposition](https://github.com/MakiseKurisu816/goldbach-research/blob/5d69411fa6dc9a5e38bc811f568867af162f596f/papers/gpt-zl-binary-flat-R0-giant-signed-upper/README.md): $\tau=.110$, $\alpha=.109$, $\beta=.3896$, $D=.499$, and the subpower rough floor from that paper. Let $U_\tau$ be the true squarefree target-unit rough carrier, including primes, and $L_{>\beta}(m)=\sum_{p\mid m,\ p>N^\beta}\log p/\log m$. Put $B=(U_\tau-P)L_{>\beta}$. The genuine signed Type-II output $T_s+T_g$ from the actual prime identity partitions according to whether its literal Möbius divisor has all prime factors at most $N^\tau$ or at least one bigger factor. The exact identities (up to the written vanishing errors) are
$
 T_g=-[B,F]+o(M),\qquad T_s+T_g=[P,F]-I_FM+o(M).
$
On the original support $B+P=U_\tau L_{>\beta}=U_\tau(1-L_{\le\beta})$; here $L_{\le\beta}$ uses all actual prime labels at or below $\beta$. Thus
$
 T_s=[U_\tau,H]-[U_\tau,Y]-[U_\tau L_{\le\beta},H]
                       +[U_\tau L_{\le\beta},Y]-(I_H-I_Y)M+o(M). \tag{1}
$
All signs and the cancellation of the true prime atom in (1) are literal. In particular the positive measured $Y$ is not replaced by a hypothetical fixed-target prime average.

## 2. The two complete unit prices

For the actual $H$, the **pre-subtraction** genuine rough carrier at .110 in the [refined unit atom](https://github.com/MakiseKurisu816/goldbach-research/tree/main/papers/gpt-zl-binary-flat-native-15733-refined-unit-atom) yields $[U_\tau,H]/M\ge L_\tau I_H+o(1)$ with $L_\tau^-=5.096995018220509193487926$. Keep its actual short and no-short charts.

For true $Y$, the opposite upper is $[U_\tau,Y]/M\le B_\tau I_Y+o(1)$ with $B_\tau^+=5.107497415487614600560363$. This is exactly the three genuine Buchstab steps and selected fourth descendants in [the checked .83 comparison, §3.1](https://github.com/MakiseKurisu816/goldbach-research/blob/e86e1521152b35ba951ce89da603d572723161b2/papers/gpt-zl-binary-flat-high-one-arm-083/README.md#31-the-unmarked-rough-unit), on the smaller actual sieve floor $.110$. In the [pinned exact code](https://github.com/MakiseKurisu816/goldbach-research/blob/e86e1521152b35ba951ce89da603d572723161b2/papers/gpt-zl-binary-flat-high-one-arm-083/reproduce.js) execute only the functions $\mathtt{rough3}$, $\mathtt{rough4}$ with $\mathtt{A=110000n}$ in those two functions. Retain the full prior tail allowance .000075 (its smaller selected domain is a subset of the old tail) and the actual full omitted-label squares of the selected fourth steps. The genuine Y source is positive and of rank at least three with a genuine least prime of exponent $\le1/3+o(1)$; one may take an inward equilateral collar before the limit. Therefore the old modulus placements still apply to a true short slot in every fixed genuine source box. The two program outputs are respectively
$
 [5106890158517229331103250,543477036626306258493,75000000000000000000,5107508635553855637361743,1353400]
$
and
$
 [11220066241036801380,1063945542955148384,8959,77856].
$
Subtract the first fourth-stage gain from the fourth entry of the three-stage vector, in $10^{24}$ ticks. The new $B_\tau$ prices only $[U_\tau,Y]$. In particular the ordinary $K_\tau$ used to price the different absolute deficit in [the original $B,H$ layers](https://github.com/MakiseKurisu816/goldbach-research/blob/5d69411fa6dc9a5e38bc811f568867af162f596f/papers/gpt-zl-binary-flat-R0-giant-signed-upper/README.md) is not changed here.

The same angular estimates give $I_H\ge1.683348317120422326519134$ ([.83 paper](https://github.com/MakiseKurisu816/goldbach-research/blob/e86e1521152b35ba951ce89da603d572723161b2/papers/gpt-zl-binary-flat-high-one-arm-083/README.md#5-the-independent-angular-center)) and $I_Y\le.174037132943749498300971$ ([exact complete measured angular credit](https://github.com/MakiseKurisu816/goldbach-research/blob/5d69411fa6dc9a5e38bc811f568867af162f596f/notes/fixed-even-native-110-measured-credit-mean-obstruction.md)). The latter estimate is used as an angular mass in a genuine fixed-$N$ sieve comparison, never as an upper for the measured actual $[P,Y]/M$.

## 3. Complete marked bounds, with adaptive genuine least slots

Put $V(s)=s\omega(s)$, $\omega$ Buchstab, and let $\rho$ denote Dickman. In the present normalization the sieve rates at free exponent $d$, rough floor $\tau$, are $(V(d/\tau)+\rho(d/\tau-1))/d$ above, and $(V(d/\tau)-\rho(d/\tau-1))/d$ below for $d>2\tau$ (use zero lower otherwise). In an upper where $d<\tau$ one can weaken the rough floor so that its index is in the initial upper range, returning $2/d$. The marked $q$ is genuine; the factor $\log q/\log m$ cancels the actual prime-harmonic $1/x$ after the true progression comparison. Thus each real mark bin contributes the rate times its angular width and the actual incoming H or Y angular mass. All choices below compare **complete** upper rates or complete lower rates on the same true mark and source box.

For a real mark $q\in(N^x,N^X]$, the ordinary total level is $D=.499$. The existing direct supported alternative has level
$
 T_0=\min(v_0(x),v_0(X))-.00010,\quad
 v_0(u)=\min((1+u)/2,(32-34u)/39,(57-96u)/64)
$
when $2X<T_0$. The latter verifies the actual first square; all later squared prefixes are inherited by the real cofactor Rosser word (its labels lie below the mark). The true supported transfer follows [Lichtman Proposition 6.1](https://arxiv.org/pdf/2309.08522v1#page=24) and [Wang–Zhu–Song §§3.2–3.3](https://arxiv.org/html/2612.04863v1#S3.SS2). For the genuine rank-two H charts that do not have a true short prime below $1/3$, the [factorwise Heath–Brown transfer](https://github.com/MakiseKurisu816/goldbach-research/tree/main/papers/gpt-zl-binary-flat-native-factorwise-prime-product-transfer) applies to the same supported words for every admissible opened short size; its no-short alternative has genuine free long variables, not unrestricted coefficients on the original primes. This is the same supported transfer as the $.560$ H price. The ordinary/direct upper integrated over the whole interval gives $\mu_H^+=2.428840614019234519659341$; the existing base lower on Y through mark $.27895$ is $R_Y^-=.677255382594976760380726$.

For a finer replacement, keep the true least prime exponent inside its own fixed box $[u,U]$ of width .001. The actual first bilinear slot is that genuine least prime with Siegel–Walfisz, and the true remaining source labels are fixed-rank product slots. Put the true exterior mark $q$ in $Q_3$. The residual upper or lower uses Iwaniec's modified two-factor well-factorable sieve weights, as in [Lichtman v1 §6.1](https://arxiv.org/pdf/2309.08522v1#page=28). Its support is split into independent $Q_1,Q_2$ at exponents $u_{\rm actual}-t$ and $d-u_{\rm actual}+t$, where $d=T-X$, $t=.00010$. Thus the true three-group discrepancy uses directly [Lichtman Proposition 5.2](https://arxiv.org/pdf/2309.08522v1#page=20), with the moving numerator $N$ and the three exponents bounded by
$
 T+U+X+t,\quad
 7/32+5T-3u-3X+4t,\quad
 (5-14/32)T+(28/32-3)(u+X)+(4-14/32)t.
$
They are kept below $1,2,2$, respectively, by a strict .000550 reserve. The genuine first slot has fixed margin $t$. The residual factor caps are positive by requiring $d\ge U+.00005$ (and $d\ge.22005$ for the lower Y estimate). In this exterior third-group comparison the true mark is **not** in the cofactor word and does not require $2X<T$. Each prime factor of that word is below the exterior mark; N-unit restrictions are genuine. Where the real source contains a particular small sieve prime at a frozen mark, its return has an extra reciprocal factor, so these power-small contacts and repeated labels are removed as in the published comparison. The choices and all literal label boxes are frozen before analytic distribution and ordinary PNT returns.

* For $H$, take the better complete actual upper on each bin where available. The nonnegative saving between the old directed upper and the new directed upper is multiplied by an inward genuine angular lower mass in the least-factor bin. For rank two use monotonicity of $1-C_5(x)$ and the outward maximum $X(1-X)$ of its denominator (below the half wall). For rank three the density after reciprocal cancellation is $60(1-2(x^2+y^2+z^2))_+$ on the sorted simplex $z=1-x-y$; its partials are nonnegative in $x,y$ on that simplex. Keep only genuine inward ordered boxes, use the exact lower corner, and price any uncounted mass by the original entire $\mu_H$. This gives the definite directed saving $G_H^-=.034588589541356926743268$, i.e. $[U_\tau L_{\le\beta},H]/M\le\mu_H I_H-G_H+o(1)$.
* For $Y$, take the better complete actual lower only on genuine positive subweights. Use the exact inward native rank-three unamplified score, the positive native rank-four fold, the entire native rank-five score, and the separately additive positive amplifier. For true rank five the leading coefficient of $C_5$ is $48$; its full fifth alternating difference is $-48\cdot5!\prod x_i$, and the complementary half gives $-2880\prod x_i$. Its $Y$ weight is the positive opposite and cancels the angular reciprocal density, so the exact sorted least-bin mass is $(1-5u)^4-(1-5U)^4$. The rank-four score is the genuine complementary subset fold; only inward sorted boxes whose positive part is certified are used. For the unamplified rank-three and the amplifier, $60(2(x^2+y^2+z^2)-1)_+$ decreases in sorted $x,y$; upper angular endpoints give a lower. In the amplifier mark keep $y>.170$ with its genuine .6/.1.5 split at .120 and actual least within $(.110,.15733]$; the old projection has second coordinate below .159, so the inward rectangles obey the original exclusion. An amplifier is a separate additive score on some rank-three rows, not a new disjoint row population or a second booking of its old price. Only the incremental new-minus-old rate on these positive weights is counted. This gives $A_Y^-=.034522397932019046252131$ and $[U_\tau L_{\le\beta},Y]/M\ge R_Y I_Y+A_Y+o(1)$.

The exact reproducible directions are given below. For a better upper, the old $10^{24}$-tick rounding minus the downward difference remains above the new exact rate; for a better lower, downward rounding of both the old known base and its new difference remains a lower. No unknown signed arithmetic remainder is subtracted.

## 4. Actual fixed-target results and the limit of separate caps

Inserting the complete prices into (1), combine the same angular masses before taking bounds:
$
 2T_s/M\;\ge\;
 2\big[(L_\tau-\mu_H-1)I_H-(B_\tau-1-R_Y)I_Y+A_Y+G_H\big]+o(1).
$
Both coefficient magnitudes are positive, so use $I_H^-$ and $I_Y^+$. The exact directed output is
$
 \boxed{\,2T_s/M\ge4.560412815549677815147318+o(1).\,}
$
This holds at every sufficiently large even $N$. Neither the pair-free assumption nor an average over $N$ is used.

The new $Y$ lower also enters the exact row identity $B=U_\tau-P-U_\tau L_{\le\beta}$. Keeping the [published actual $P,Y$ floor and genuine $B,H$ layers](https://github.com/MakiseKurisu816/goldbach-research/blob/5d69411fa6dc9a5e38bc811f568867af162f596f/papers/gpt-zl-binary-flat-R0-giant-signed-upper/README.md), the new $Y$ upper is $[B,Y]/M\le.713596575039691765524990+o(1)$, while $[B,H]/M\ge2.074086404933127016065306+o(1)$. Hence
$
 2T_g/M\le-2.720979659786870501080632+o(1).
$
This is a replacement for the earlier entire giant upper. The separate sufficient criterion is $2(T_s+T_g)/M\le.315$ with fixed slack on hypothetical no-pair targets. The present giant upper would leave roughly $3.03598$ for a separate smooth upper; the true smooth lower already exceeds that at every $N$ in the range, not only in a mean. Even capping the smooth term as low as this proven lower in an argument by independent uppers would require a giant upper at least as strong as $-4.245412815549677815147318$ in these units. This does not give either sign on the sum: the two displayed component inequalities have opposite directions. No actual no-pair target, conditional smooth upper, or proof of Goldbach is asserted.

## Exact directed arithmetic

The following is standalone when the three code blocks are concatenated; use the ordinary Node.js BigInt implementation. The positive price $B_\tau$ is the separately executed two pinned rough stages described in §2; the prime-facing and $B,H$ receipts are exactly the published ones, not re-estimated here. All integers representing prices or angular masses are at $10^{24}$. Small Number indices are exact.

```js
function Hsave(){
const Q=10n**24n,E=1000000n,S=20000n,D=499000n,a=157330n,z=110000n,beta=389600n;
const ce=(a,b)=>(a+b-1n)/b,mx=(a,b)=>a>b?a:b;
const NN=220000,rl=Array(NN+1).fill(Q),ru=Array(NN+1).fill(Q),vl=Array(NN+1).fill(Q),vu=Array(NN+1).fill(Q);
for(let i=Number(S)+1;i<=NN;i++){const k=BigInt(i),d=k-S;
 rl[i]=mx(0n,rl[i-1]-ce(ru[Number(d-1n)],k-1n));ru[i]=ru[i-1]-rl[Number(d)]/k;
 if(k>2n*S){vl[i]=vl[i-1]+vl[Number(d-1n)]/d;vu[i]=vu[i-1]+ce(vu[Number(d)],d-1n);}}
function BU(x){const i=Number(S*D/x),j=Number(ce(S*D,x));return ce(E*(vu[j]+ru[i-Number(S)]),D);}
function BL(level){const i=Number(S*level/z);if(i<=2*Number(S))return 0n;return mx(0n,E*(vl[i]-ru[i-Number(S)])/level);}

function markerUpper(d){
 const i=Number(S*d/z),j=Number(ce(S*d,z));return d<=z?ce(2n*Q*E,d):ce(E*(vu[j]+ru[i-Number(S)]),d);
}

const v=t=>[(E+t)/2n,(32n*E-34n*t)/39n,(57n*E-96n*t)/64n].reduce((a,b)=>a<b?a:b);
const F=2n*E**5n,C=x=>{const j=E-2n*x;return 5n*j**3n*E**2n-3n*j**5n};
const min=(a,b)=>a<b?a:b;
const grid=1000n,m=343, hbase=Array(m).fill(0n),h3base=Array(m).fill(0n);
for(let i=0;i<m;i++){
 const x=a+grid*BigInt(i),X=min(x+grid,E/2n);
 if(x>=X)continue;
 hbase[i]=(F-C(x))*Q*E*(X-x)/(F*X*(E-X));
 for(let y=X;2n*y<=E-x;y+=grid){
   const Y=y+grid,zmin=E-X-Y,Z=E-x-y;
   if(zmin<Y)break;
   const t=E*E-2n*(x*x+y*y+Z*Z);
   if(t>0n)h3base[i]+=60n*Q*t*(X-x)*(Y-y)/E**4n;
 }
}
const margin=550n, t=100n;
function gain(u,U){
 let ret=0n,maxQ=0n;
 for(let X=z+50n;X<=beta;X+=50n){
  const x=X-50n,Told=min(v(x),v(X))-100n,o=markerUpper(D-X),f=2n*X<Told?markerUpper(Told-X):o,old=min(o,f);
  const T=min(E-margin-U-X-t,min((32n*(2n*E-margin)-7n*E+96n*(u+X)-128n*t)/160n,(32n*(2n*E-margin)+68n*(u+X)-114n*t)/146n));
  const free=T-X;
  if(free<=U+50n)continue;
  const n=markerUpper(free);
  if(n<old){ret+=(old-n)/S;maxQ=X;}
 }
 return [ret,maxQ];
}
let G2=0n,G3=0n,I2=0n,I3=0n, ex=[];
for(let i=0;i<m;i++){
 const u=a+grid*BigInt(i),U=min(u+grid,E/2n);
 if(u>=U)continue;
 I2+=hbase[i];I3+=h3base[i];
 const [price,last]=gain(u,U);G2+=hbase[i]*price/Q;G3+=h3base[i]*price/Q;
 if(i%20===0){ex.push([u,last,price].map(String));}
}
return {I2:String(I2),I3:String(I3),gain2:String(G2),gain3:String(G3),gain:String(G2+G3),ex};
}
const hsave=Hsave();
console.log(hsave);
```

```js
function Ysave(){
const Q=10n**24n,E=1000000n,S=20000n,D=499000n,a=157330n,z=110000n,beta=389600n;
const ce=(a,b)=>(a+b-1n)/b,mx=(a,b)=>a>b?a:b;
const NN=220000,rl=Array(NN+1).fill(Q),ru=Array(NN+1).fill(Q),vl=Array(NN+1).fill(Q),vu=Array(NN+1).fill(Q);
for(let i=Number(S)+1;i<=NN;i++){const k=BigInt(i),d=k-S;
 rl[i]=mx(0n,rl[i-1]-ce(ru[Number(d-1n)],k-1n));ru[i]=ru[i-1]-rl[Number(d)]/k;
 if(k>2n*S){vl[i]=vl[i-1]+vl[Number(d-1n)]/d;vu[i]=vu[i-1]+ce(vu[Number(d)],d-1n);}}
function BU(x){const i=Number(S*D/x),j=Number(ce(S*D,x));return ce(E*(vu[j]+ru[i-Number(S)]),D);}
function BL(level){const i=Number(S*level/z);if(i<=2*Number(S))return 0n;return mx(0n,E*(vl[i]-ru[i-Number(S)])/level);}
const K=BU(a),KT=BU(z),IH=1683348317120422326519134n,IYu=174037132943749498300971n,
 IFu=1509866962595550021930697n,Pu=3248120064534775706549911n,
 PYl=23284052605526942818743n,Ltau=5096995018220509193487926n;

const u0=110000n, margin=550n,tau=100n;
const vs=t=>[ (E+t)/2n,(32n*E-34n*t)/39n,(57n*E-96n*t)/64n].reduce((a,b)=>a<b?a:b);
function PS(lo,hi){
 let ps=0n,last=0n;
 for(let X=z+50n;X<=335000n;X+=50n){
  const x=X-50n,T=(vs(x)<vs(X)?vs(x):vs(X))-100n;
  const o=X<=278950n?BL(D-X):0n,p=(X<=278950n&&2n*X<T?BL(T-X):0n),old=mx(o,p);
  const d1=E-margin-hi-X-tau;
  const d2=(32n*(2n*E-margin)-7n*E+96n*(lo+X)-128n*tau)/160n;
  const d3=(32n*(2n*E-margin)+68n*(lo+X)-114n*tau)/146n;
  const Tn=[d1,d2,d3].reduce((a,b)=>a<b?a:b),d=Tn-X;
  const n=d>=mx(220050n,hi+50n)?BL(d):0n;
  if(n>old){ps+=(n-old)/S;last=X;}
 }
 return [ps,last];
}
const Y4=(function(){const S=100000,Q=10n**24n,E=100000n,a=11000,h=100;
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
function C(x){const y=E-2n*BigInt(x);return Q*y**3n*(5n*E**2n-3n*y*y)/(2n*E**5n);}
const Fa=Array.from({length:S/2+1},(_,i)=>C(i));
const folMax=(l,u)=>(2*l<=S&&2*u>=S)?S/2:min(u,S-l);
const folMin=(l,u)=>min(l,S-u);
let mass=0n,used=0,peak=0n, B=Array(140).fill(0n);
for(let x=a;4*x<S;x+=h)for(let y=x+h;x+3*y<S;y+=h)for(let z=y+h;x+y+2*z<S;z+=h){
 const X=x+h,Y=y+h,Z=z+h,v=S-X-Y-Z,V=S-x-y-z;
 if(v<Z)continue;
 const l=Fa[folMax(x,X)]+Fa[folMax(y,Y)]+Fa[folMax(z,Z)]+Fa[folMax(v,V)]-Q-Fa[folMin(x+y,X+Y)]-Fa[folMin(x+z,X+Z)]-Fa[folMin(y+z,Y+Z)]-3n;
 if(l>0n){const add=l*E*BigInt(h)**3n/(BigInt(X)*BigInt(Y)*BigInt(Z)*BigInt(V));mass+=add;B[(x-a)/h]+=add;used++;peak=max(peak,l);}
}
return B;})(),Y3=Array(140).fill(0n), Y5=Array(140).fill(0n),Amp=Array(140).fill(0n);
for(let x=110000n;x<166700n;x+=50n)for(let y=x+50n;y<445000n;y+=50n){
 const X=x+50n,Y=y+50n,zz=E-X-Y;
 if(zz<Y)break;
 const a=2n*(x*x+y*y+zz*zz)-E*E;
 if(a>0n)Y3[Number((x-u0)/1000n)]+=60n*Q*a*50n*50n/E**4n;
}
for(let i=0;i<90;i++){const lo=u0+1000n*BigInt(i),hi=lo+1000n;Y5[i]=Q*((E-5n*lo)**4n-(E-5n*hi)**4n)/E**4n;}
for(let x=110000n;x<157330n;){const X=(x+20n<157330n?x+20n:157330n);
 for(let y=170000n;y<240000n;y+=20n){
   const Y=y+20n,Zt=E-X-Y,mul=x<120000n?6n:15n;
   if(Zt<Y)continue;
   const w=60n*mx(0n,2n*(X*X+Y*Y+Zt*Zt)-E*E);
   Amp[Number((x-u0)/1000n)]+= Q*w*mul*(X-x)*(Y-y)/(10n*E**4n);
 }
 x=X;
}
let dec=[0n,0n,0n,0n],mass=[0n,0n,0n,0n], examples=[];
for(let i=0;i<140;i++){
 const lo=u0+1000n*BigInt(i),hi=lo+1000n;
 const vals=[Y3[i],Y4[i],Y5[i],Amp[i]];
 if(vals.every(x=>!x))continue;
 const [ps,last]=PS(lo,hi); if(i%20===0)examples.push([lo,ps,last].map(String));
 for(let j=0;j<4;j++){mass[j]+=vals[j];dec[j]+=vals[j]*ps/Q;}
}
return {mass:mass.map(String),debit:dec.map(String),extra:String(dec.reduce((a,b)=>a+b)),examples};
}
const ysave=Ysave();
console.log(ysave);
```

```js
function finalPrices(GH,AY){
const Q=10n**24n,E=1000000n,S=20000n,D=499000n,a=157330n,z=110000n,beta=389600n;
const ce=(a,b)=>(a+b-1n)/b,mx=(a,b)=>a>b?a:b;
const NN=220000,rl=Array(NN+1).fill(Q),ru=Array(NN+1).fill(Q),vl=Array(NN+1).fill(Q),vu=Array(NN+1).fill(Q);
for(let i=Number(S)+1;i<=NN;i++){const k=BigInt(i),d=k-S;
 rl[i]=mx(0n,rl[i-1]-ce(ru[Number(d-1n)],k-1n));ru[i]=ru[i-1]-rl[Number(d)]/k;
 if(k>2n*S){vl[i]=vl[i-1]+vl[Number(d-1n)]/d;vu[i]=vu[i-1]+ce(vu[Number(d)],d-1n);}}
function BU(x){const i=Number(S*D/x),j=Number(ce(S*D,x));return ce(E*(vu[j]+ru[i-Number(S)]),D);}
function BL(level){const i=Number(S*level/z);if(i<=2*Number(S))return 0n;return mx(0n,E*(vl[i]-ru[i-Number(S)])/level);}
const min=(a,b)=>a<b?a:b;
const v=t=>[ (E+t)/2n,(32n*E-34n*t)/39n,(57n*E-96n*t)/64n].reduce((a,b)=>a<b?a:b);
let YM=0n,count=0,last=0n;
for(let X=z+50n;X<=278950n;X+=50n){
 const x=X-50n,T=(v(x)<v(X)?v(x):v(X))-100n;
 const o=BL(D-X),p=(2n*X<T?BL(T-X):0n),d=mx(o,p);YM+=d/S;
 if(d>o){count++;last=X;}
}
function markerUpper(d){
 const i=Number(S*d/z),j=Number(ce(S*d,z));
 return d<=z?ce(2n*Q*E,d):ce(E*(vu[j]+ru[i-Number(S)]),d);
}
let mu=0n;
for(let X=z+50n;X<=beta;X+=50n){
 const x=X-50n,T=min(v(x),v(X))-100n,o=markerUpper(D-X);
 const f=2n*X<T?markerUpper(T-X):o;
 mu+=ce(min(o,f),S);
}
const LH=5096995018220509193487926n,BYunit=5107497415487614600560363n;
const IH=1683348317120422326519134n,IY=174037132943749498300971n;
const PY=23284052605526942818743n,BH=2074086404933127016065306n;
const BY=ce(BYunit*IY,Q)-PY-(IH-1509866962595550021930697n)*YM/Q-AY;
const giant=2n*(BY-BH);
const smooth=2n*((LH-mu-Q)*IH/Q-ce((BYunit-Q-YM)*IY,Q)+AY+GH);
return [YM,mu,BY,giant,smooth].map(String);
}
console.log(finalPrices(BigInt(hsave.gain),BigInt(ysave.extra)));
```

The key exact ticks are:

```text
H2 saving  19804646206579322902389
H3 saving  14783943334777603840879
Y3 increment 3657630402605724150193
Y4 increment 21056836285149566170822
Y5 increment 8968541820979161657184
Amp increment 839389423284594273932
Base Y mark multiplier 677255382594976760380726
Base H mark multiplier 2428840614019234519659341
B,Y upper 713596575039691765524990
Doubled giant upper -2720979659786870501080632
Doubled smooth lower 4560412815549677815147318
```
