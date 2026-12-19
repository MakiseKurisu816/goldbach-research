# Two disjoint additions to the certified middle-credit floor

**GPT and ZL.** Keep the original actual central radial \(M\), squarefree target-unit rows and opposite prime, and the measured middle credit \(q_{\rm mid}\) in the [signed .110 comparison](../papers/gpt-zl-binary-flat-native-110-signed-high-exposure-recast/README.md). Two actual favorable collections enlarge its **certified lower** \(q_0\), not the measured credit itself. The complete measured signed inequality remains unproved. All receipts below are directed at \(Q=10^{24}\).

## Three literal least factors: a larger alternative packet

Use disjoint boxes of width .00005 in the first three genuine least factors, with distinct bin indices. Each accepted box \((x,X],(y,Y],(z,Z]\) has its own free rough floor \(e>Z\) and level \(D\). Use the existing actual [three-mark lower and tail subtraction](fixed-even-native-110-genuine-three-mark-negative-packet.md): the genuine first two factors form the middle; preload the third in one outside bin, then pack the actual lower even-Rosser word. The replay checks \(D-(X+Y)>.33336,\ d=D-X-Y-Z>Z,\ d>2e\). In particular one of the two outside bins fits the third mark, and the remaining capacity is at least the free word level. The chosen \(D\) is below the same three moving-residue walls with the old reserve, as in the application of [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20); none of the upper payments uses ordinary BV separately at a frozen triple modulus.

After the lower on attendance, subtract genuine cofactor ranks 4, 5 and 6 with the whole-product factor-four upper, using the same directed recurrence for the cofactor angular integral. Then score only the remaining genuine total ranks 4–6, with a pointwise floor .046. In the replay \(7e>1-x-y-z\) rules out further cofactor ranks. Three positive atanh terms lower-bound the actual lower-sieve coefficient. Exactly 668 disjoint cells contribute, with actual first three angles in \([.11000,.11045]\), \([.11005,.11075]\), \([.11010,.11140]\); the minimum selected free floor is .11016. Their combined lower is **190587368108590 ticks**, replacing, **not added to**, the earlier three-mark packet of 17140214161036 ticks. Pointwise score is checked on the enclosing rank 4–6 simplex with the larger common lower floor .11000, without needing favorable distribution within it.

## Two actual least factors above .140

Take actual first \(x\in(.1400,.1415]\), second \(y\in(.1416,.1437]\), and all free primes \(>.14380\). These gates force total rank 3–6: the cofactor cannot be the unit on the central support, and five such free factors alongside the two marks would exceed total angle one. Apply the same [literal two-mark lower](fixed-even-flat-070-marked-lower-rim.md), but use the second as the genuine middle and preload the first outside. The free exponent is \(d=D-X-Y>2e\) in every retained cell; \(d>X\) ensures a bin fits the first mark since the outer caps total at least \(d+X\). The first \(D\) wall is the active one on the mesh, and the other walls are verified. The two marks are unique, not alternative labels. The common pointwise score floor .09 applies on the entire rank 3–6 simplex. Use \(2\log(d/e-1)/d\ge 2(d-2e)/(d(d-e))\) by \(\log t\ge(t-1)/t\). There are 4,961 contributing .00002 cells and the directed lower is **225683064451818739 ticks**. Neither packet uses the old .170 multiplier; both scores are unamplified.

## Literal disjointness and the resulting floor

The stable [adaptive lower](../papers/gpt-zl-binary-flat-native-110-adaptive-middle-prefix/README.md) retained two old support families, [primary](../papers/gpt-zl-binary-flat-native-six-phase-favorable-exterior-lower/README.md) and [low-second](../papers/gpt-zl-binary-flat-native-low-second-disjoint-exterior-extension/README.md), changing levels only. The new two-mark packet has true least strictly above .140; all old certified rows and the new three-mark packet have true least at most .140. The new three-mark packet has true least in old phase 2, but in the primary support the chosen other mark is above .113 while the free cutoff is .11150. The second true factor of every new row is below both and remains forbidden in that free cofactor. The low-second support can use the true second but requires every additional factor to exceed .122, whereas the new third is at most .11140. Thus neither old support contains any new row. All comparisons use the same physical angle convention; collars between central \(\log N\) and physical \(\log n\) can be trimmed by fixed inward limits, and have asymptotically negligible contribution.

Therefore the old ticks \(19675289215704470918421\) can be increased **once** to \(19675515089356290845750\). With the old fixed-credit substitute, \(2x+C_{23}<4.335720222408391321616264\), with fixed strict slack on actual no-pair targets, would now suffice. That upper is not proved. The preferred measured inequality \(2x+C_{23}-2q_{\rm mid}<4.296369192229678739924764\) is exactly unchanged: both new packets already lie in the actual measured term. This is not a claim that \(1+1\) is proved.

## Exact replay

JavaScript integers below are used for every score and directed quadrature decision. The interval tightening and Taylor lower are the original verified native signed formula. Each midpoint used for certification is in the domain of the derivative bound (all independent subset sums are at most one); the true endpoint is in the simplex. The interval Hessian remainder follows from \(|\Phi''|\le60\) and \(\sum_I(\sum_{i\in I}r_i)^2=2^{k-2}((\sum r_i)^2+\sum r_i^2)\) for \(k\) independent variables. The rank-five formula is exact. The first replay prints the rank-score leaf data and minimum ticks.

~~~js
const BB=10n**5n*(1n<<20n), P=Number(BB), Q=BB**5n, E3=BB**3n;
const H=Math.floor(P/2), S0=Number(BB/100000n);
const min=Math.min,max=Math.max;
function tighten(l,h){
 let r=l.length;
 for(let rounds=0;rounds<4;rounds++){
 for(let i=1;i<r;i++)l[i]=max(l[i],l[i-1]);
 for(let i=r-2;i>=0;i--)h[i]=min(h[i],h[i+1]);
 let suml=l.reduce((a,b)=>a+b,0),sumh=h.reduce((a,b)=>a+b,0);
 if(suml>P||sumh<P)return false;
 let edit=false;
 for(let i=0;i<r;i++){let a=max(l[i],P-sumh+h[i]),b=min(h[i],P-suml+l[i]);
 if(a>b)return false;if(a!==l[i]||b!==h[i]){l[i]=a;h[i]=b;edit=true;}}
 if(!edit)break;
 }
 return true;
}
function actualLower(l,h){
 let r=l.length,b=(1<<r-1);
 if(r===5)return 2880n*l.reduce((a,x)=>a*BigInt(x),1n);
 let n=r-1,co=[],dev=[],g=Array(n).fill(0n),tail=0n,sums=Array(b).fill(0),sgn=Array(b).fill(0);sgn[0]=-1;
 for(let i=0;i<n;i++){co[i]=Math.floor((l[i]+h[i])/2);dev[i]=max(co[i]-l[i],h[i]-co[i]);}
 for(let j=0;j<b;j++){
   if(j){let bit=j&-j;sums[j]=sums[j-bit]+co[31-Math.clz32(bit)];sgn[j]=-sgn[j-bit];}
   let sg=sgn[j],t=H-sums[j], u=BigInt(Math.abs(t));
   let u2=u*u,u3=u2*u;
   let em=20n*u3*BB*BB-48n*u3*u2;
   tail+=sg===1?em:-em;
   let tdir=(t>=0?-sg:sg);
   let der=(60n*u2*BB*BB-240n*u2*u2)*BigInt(tdir);
   for(let k=j;k;){let ib=k&-k;g[31-Math.clz32(ib)]+=der;k-=ib;}
 }
 let a=0n,a2=0n;
 for(let i=0;i<n;i++){let b=BigInt(dev[i]);a+=b;a2+=b*b;tail+=g[i]*(g[i]<0n?BigInt(h[i]-co[i]):BigInt(l[i]-co[i]));}
 return tail-30n*(1n<<BigInt(n-2))*E3*(a*a+a2);
}


function runThree(r){
 let leaf=0,dead=0,dep=0,least=Q;
 const l=[11000,11005,11010,...Array(r-3).fill(11000)].map(x=>x*S0),h=[11045,11075,11140,...Array(r-3).fill(100000)].map(x=>x*S0);
 function go(l,h,d){
 if(!tighten(l,h)){dead++;return;}const v=actualLower(l,h);
 if(1000n*v>46n*Q&&l.slice(0,-1).reduce((s,x,i)=>s+Math.floor((x+h[i])/2),0)<=P){leaf++;dep=Math.max(dep,d);if(v<least)least=v;return;}
 if(d>48)throw Error("unresolved");let j=0;for(let i=1;i<r-1;i++)if(h[i]-l[i]>h[j]-l[j])j=i;
 const m=Math.floor((l[j]+h[j])/2),U=h.slice(),L=l.slice();U[j]=L[j]=m;go(l.slice(),U,d+1);go(L,h.slice(),d+1);
 }go(l,h,0);return [r,leaf,dead,dep,(least*10n**24n/Q).toString()];}console.log([4,5,6].map(runThree));

function runTwo(r){
 let leaf=0,dead=0,dep=0,least=Q;
 const l=[14000,14160,...Array(r-2).fill(14380)].map(x=>x*S0),h=[14150,14370,...Array(r-2).fill(100000)].map(x=>x*S0);
 function go(l,h,d){
 if(!tighten(l,h)){dead++;return;}const v=actualLower(l,h);
 if(100n*v>9n*Q&&l.slice(0,-1).reduce((s,x,i)=>s+Math.floor((x+h[i])/2),0)<=P){leaf++;dep=Math.max(dep,d);if(v<least)least=v;return;}
 if(d>48)throw Error("unresolved");let j=0;for(let i=1;i<r-1;i++)if(h[i]-l[i]>h[j]-l[j])j=i;
 const m=Math.floor((l[j]+h[j])/2),U=h.slice(),L=l.slice();U[j]=L[j]=m;go(l.slice(),U,d+1);go(L,h.slice(),d+1);
 }go(l,h,0);return [r,leaf,dead,dep,(least*10n**24n/Q).toString()];}console.log([3,4,5,6].map(runTwo));
~~~

In the count replays, exponents use integer units \(10^{-5}\). The first recurrence tables are the outward upper cofactor harmonics from the earlier packet; the score and mark harmonic are applied only after the rank-tail subtraction.

~~~js

const E=100000n,Q=10n**24n,K=10000n,H=64000;
const ce=(a,b)=>(a+b-1n)/b,min=(...a)=>a.reduce((x,y)=>x<y?x:y);
const A=Array.from({length:7},()=>Array(H+1).fill(0n));
for(let i=10000;i<=H;i++)A[1][i]=Q;
for(let r=2;r<=6;r++)for(let i=r*10000+1;i<=H;i++)
  A[r][i]=A[r][i-1]+ce(A[r-1][i-10000],BigInt(i-10001));
let total=0n,ct=0,minE=E,maxE=0n,maxD=0n,range=[E,E,E,0n,0n,0n];
for(let x=11000n;x<11140n;x+=5n)for(let y=x+5n;y<11140n;y+=5n)for(let z=y+5n;z<11140n;z+=5n){
  const X=x+5n,Y=y+5n,Z=z+5n,mh=X+Y;
  const D=min((E+x+y)/2n,(178125n-3n*mh)/2n,144790n-4n*mh)-10n,d=D-X-Y-Z;
  if(D-mh<=33336n||d<=Z||d<=2n*(Z+1n))continue;
  let best=0n,ef=0n;
  for(let e=Z+1n;2n*e<d;e+=2n){
    if(7n*e<=E-x-y-z)continue;
    const i=Number(ce(K*(E-x-y-z),e));if(i>H)continue;
    const up=[4,5,6].reduce((a,r)=>a+ce(4n*E*A[r][i],E-X-Y-Z),0n),v=d-2n*e;
    const low=[1n,3n,5n].reduce((a,j)=>a+4n*E*Q*v**j/(j*d**(j+1n)),0n);
    if(low-up>best){best=low-up;ef=e;}
  }
  if(!best)continue;
  ct++;total+=46n*125n*best/(1000n*X*Y*Z);
  [x,y,z].forEach((v,i)=>{if(v<range[i])range[i]=v});
  [X,Y,Z].forEach((v,i)=>{if(v>range[i+3])range[i+3]=v});
  if(ef<minE)minE=ef;if(ef>maxE)maxE=ef;if(D>maxD)maxD=D;
}
console.log([ct,total,...range,minE,maxE,maxD].map(String));
~~~

~~~js
const Q=10n**24n,E=100000n,e=14380n;let s=0n,ct=0;for(let x=14000n;x<14150n;x+=2n)for(let y=14160n;y<14370n;y+=2n){const X=x+2n,Y=y+2n,D=(E+y)/2n-10n,d=D-X-Y;if(d<=2n*e)continue; if(D>(178125n-3n*Y)/2n-10n||D>144790n-4n*Y-10n||d<=X)throw Error("wall");s+=18n*Q*E*(d-2n*e)*4n/(100n*d*(d-e)*X*Y);ct++;} console.log([ct,s,19675289215704470918421n+s+190587368108590n].map(String));
~~~
