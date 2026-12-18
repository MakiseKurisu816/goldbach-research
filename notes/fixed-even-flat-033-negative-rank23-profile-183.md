# A true same-target low-rank profile bank at left floor .183

**GPT and ZL.** On the original fixed even target, retain the same radial weights, squarefree target units and flat detector. In one orientation take actual rank 2 or 3 with left least exponent above .183 and right least above .1355, with the same true weighted right source \(A\) and the two negative angular profiles. The actual net contribution is **>.11385828M**. This replaces the [previous .196 bank](fixed-even-flat-033-negative-rank23-profile-bank.md); the two nested supports must not both be credited. No reverse orientation is credited. The enlarged left floor is still greater than every cutoff of the separate adaptive two-tag bank (.155), and it is disjoint from the complete low-angle square.

Apply the [old actual two/three-factor marked transfer](fixed-even-composite-pairs-rough-21925.md) with the same right source, omitting the corresponding old upper debit cells between .183 and .2192. The larger recovered debit is part of the numerical lower certificate, not an independent bound on a removed band. The masked forward lower, actual left prime upper, rank-five upper and directed signed profile arguments are the same as in the [.196 profile proof](fixed-even-flat-033-negative-rank23-profile-bank.md). The new rank-four upper extends the positive Selberg support without extending the sifting primes.

## Larger support with the same physical two-root sieve (physical two-root sieve; audited form)

The rank4 upper had restricted the Selberg *divisor support* to R=min(a,t/2), a=.1355, instead of only restricting the physical sifting prime cutoff to z=N^a. Keep the true cutoff z but use divisor support X=N^{t/2−δ}. Let b_p=ν(p)/(p−ν(p)), ν=2 except ν=1 at p|N, including p=2. Artificially use the same definition even at p>z, where it is only an auxiliary Dirichlet series and no physical root is claimed; all actual frozen left marks exceed z. Set G(Y)=Σ_{d≤Y} μ²(d)Π_{p|d} b_p, and G_z similarly restricted to primes≤z. On the earlier .196 support t≤.412; at the present .183 support t≤.451. In both cases t/2<2a, so X<z²: a summand with a prime p>z has exactly one such prime and remaining product ≤X/p<z. Hence exact G_z(X)=G(X)−Σ_{z<p≤X} b_p G(X/p). No pair omission, and automatically p cannot reappear inside G(X/p). Uniform Euler convolution with ζ(s+1)^2 gives G(Y)=(logY)^2/(2𝔖(N))+O((1+logY)(loglog N)^C) for 1≤Y≤N^.23. Indeed the Euler correction is absolutely summable with fixed log moments up to logarithmic powers of loglog N; at p∤N its coefficients begin at O(p^−2), and at the exceptional p|N the reciprocal-prime log moments are polylog(log N) by splitting p at (log N)^2 and using that # prime divisors ≤log N. The usual quadratic harmonic convolution main/error follows by expanding log²(Y/d), extending Euler moments and using the corresponding higher log-tail bound; the simple harmonic remainder extends to small Y on the same O estimate. Also 𝔖(N)≪loglog N. The O error is uniform for all Y, so multiplying it by Σ_{z<p≤X} b_p=O(1) is still negligible. For the positive main debit use b_p≤2/p+O(1/p²), even when p|N; partial summation at p≥N^a gives upper bound L²/(2𝔖(N))·2∫_a^{t/2−δ}(t/2−δ−u)^2 du/u when t/2−δ>a, otherwise zero. Taking δ→0 after uniform finite bins, a safe denominator coefficient is g(t)= (t/2)^2−2(t/2−a)_+³/(3a). This is positive, and t/g(t) decreases for t≤.451, as checked below. For the elementary Euler error, convolution of the absolutely convergent Euler correction with \(\sum_{n≤Y}\tau(n)/n=\tfrac12\log^2Y+O(1+\log Y)\) uses absolute log moments through degree two. At the finitely exceptional p dividing N these moments are bounded by powers of \(\log\log N\): split at \((\log N)^2\) and apply Mertens/partial summation below the split and the number-of-factors bound above it. For the actual floor errors one may bound the optimized Selberg weights by \(\prod_{p\mid d}(1-\nu(p)/p)^{-1}\le3^{\omega(d)}\), where the even target merges the roots at p=2. Thus the weighted lcm count is \(O(X^2(\log N)^C)\) per frozen literal product, and the strict exponent reserve remains after their sum. Thus evaluate at the lower t endpoint in each old four-factor sorted simplex cell. Every physical floor error has same power reserve because Selberg lcm support at most X²=N^{t−2δ}; no extra prime near divisor support enters the physical sieve. The existing rank5 bound is unchanged.


## Slightly broader left floor .183 with the restricted denominator 

Use left floor b=.183 (strict above 1/6, so all true left rank3 are negative, and six factors impossible). Everything about right source and disjointness remains unchanged, now left two smallest sum>.366. Main numeric changes: first routine starts at 183000 and xb=183; use the restricted Euler ratio from previous section on rank4; resulting directed four=938522995446193279848762, five=2407324272569277893426, recovered delta=2040423953026168951006619 at 1e24; pre-bad C_full=1208293525207406393264431. The retained low coefficient ≤4.08703−(.183−.1354)*2/(.183*.43224)<2.884. Thus in shape-resolved replay set xb=183, set total to the above integer, replace the low debit by ceil(2884 cnt[j]/4000), and use .516 left rank2 clip (D(.183)=.516551503265136; right .340 same). Exact weighted ticks 113858285670508235161120, i.e. >.11385828M actual positive in one orientation. Rank4 terminal t≤.451, now R=t/2≤.2255<2a still, Euler uniform range Y≤N^.23 instead of .21 (same proof). To verify monotonic t/g(t) over this larger range, (r−a)^2(2r+a)/r²=2r−3a+a³/r² increases with r≥a, and at r=.2255 multiplication by 2/(3a) is <.47<1, giving derivative sign. This is a replacement, not an additive credit.

## Exact replay

The first block recalculates the pre-angular-bad count; its other aggregate values are diagnostic only. The second computes the signed two-arm layer.

```js

const Q=10n**24n,a=1355n,xb=183n,thin=430n; 
const cl=(n,d)=>(n+d-1n)/d, mn=(a,b)=>a<b?a:b,mx=(a,b)=>a>b?a:b;
const F=[1n,1n,2n,6n,24n,120n];
let L=0n,H=0n;
for(let x=183000n;x<219200n;x+=50n){let xh=x+50n,hl=mn(999880n-x,1781080n-5n*x),hh=597600n-x;
 L+=4n*Q*50n*1000000n/(xh*hl);
 H+=2n*Q*50n*1000000n/(xh*hh);}
const delta=998n*(1502666626022n*L+693000000000n*H)/1000n/10n**12n;
const D=300n,DD=Number(D),S=1000n*D,R=1000n-4n*xb;
let four=0n;
for(let i=0;i<DD/4;i++)for(let j=i;j<(DD-i)/3;j++)for(let k=j;k<(DD-i-j)/2;k++)
for(let l=1;l<=3;l++){
 const w=DD-l-i-j-k;if(w<k)continue;
 const ticks=[i,j,k,w],vs=ticks.map(v=>xb*D+R*BigInt(v));
const t=mx(S/4n,vs[3]),U=mx(10000n*t-2n*S*a,0n);
const ratio=[1200000000n*a*t*S*S,300000000n*a*S*t*t-U**3n];
 let mult=1n,h=1;for(let j=1;j<4;j++){if(ticks[j]===ticks[j-1]){h++;mult*=BigInt(h);}else h=1;}
 const cols=vs.reduce((a,b)=>a*b,1n);
 four+=cl(Q*1996n*R**3n*BigInt(l===2?4:1)*ratio[0]*S**4n,
 1000n**4n*6n*D**3n*mult*ratio[1]*cols);
}
const ymax=1000n-4n*xb,Fa=mx(20n*a*a*1000n,ymax*10000n**2n);
const five=cl(Q*1996n*Fa*(1000n-5n*xb)**4n*1000n**5n,
 1000n*1000n*a*a*1000n**4n*2880n*xb**4n*ymax);
const E=20000n,Ad=1000n*291n*E, A0=a*E/10000n;
let bad=0n,ct=0;
function q(x,y){let z=E-x-y;return 1000n*(x*x+y*y+z*z)>thin*E*E;}
for(let x=A0;x*3n<=E&&q(x,x);x++)
for(let y=x;x+2n*y<=E&&q(x,y);y++){
 const X=x+1n,Y=y+1n,z=mx(E/3n,E-X-Y);
 const Ax=mx(0n,985n*291n*E-985000n*X),Ay=mx(0n,985n*291n*E-985000n*Y),
 h=mn(Ad,mx(0n,Ad-Ax-Ay+2n*291n*mx(0n,368n*E-1000n*(X+Y))));
 bad+=cl(Q*3992n*E*h,1000n*Ad*x*y*z);ct++;
}
const base=1087998919n*10n**14n; // 3.6463164409 + .0105422 - 3.548058749
const lo=base+delta-four-five-bad;
const WL=60n*xb*xb*(1000n-2n*xb)*(1000n**2n-2n*((1000n-2n*xb)**2n+2n*xb*xb)); // / 1000^5
const WR=60n*a*a*(10000n-2n*a)*(1000n-2n*thin); // / 10000^3 /1000
const net=lo*WL*WR*1000n/(1000n**5n*10000n**3n*1000n*998n);
console.log({C_full:String(base+delta-four-five),L:String(L),H:String(H),delta:String(delta),four:String(four),five:String(five),bad:String(bad),ct,lo:String(lo),WL:String(WL),WR:String(WR),net:String(net),n:Number(net)/1e24});

```

```js
const Q=10n**24n,E=4000n,a=1355n,xb=183n,A0=a*E/10000n,A1=xb*E/1000n,Ad=1000n*291n*E;
const cl=(n,d)=>(n+d-1n)/d,mn=(a,b)=>a<b?a:b,mx=(a,b)=>a>b?a:b;
const cnt=Array(1001).fill(0n),cntL=Array(1001).fill(0n);
for(let x=A0;3n*x<=E;x++)
for(let y=x;x+2n*y<=E;y++){
 const X=x+1n,Y=y+1n,z=mx(E/3n,E-X-Y),q=x*x+y*y+(E-x-y)**2n;
 const Ax=mx(0n,985n*291n*E-985000n*X),Ay=mx(0n,985n*291n*E-985000n*Y);
 const h=mn(Ad,mx(0n,Ad-Ax-Ay+2n*291n*mx(0n,368n*E-1000n*(X+Y))));
 const tick=Number(cl(1000n*q,E*E))-1; // q/E² > j/1000 iff tick≥j; both axes' lower endpoints maximize q.
 cnt[tick]+=cl(Q*3992n*E*h,1000n*Ad*x*y*z);
 if(x>=A1)cntL[tick]+=cl(Q*450n*998n*E,100n*1000n*x*y*z);
}
for(let i=999;i>=0;i--){cnt[i]+=cnt[i+1];cntL[i]+=cntL[i+1];}
const total=1208293525207406393264431n;
function profile(lo,D){
 const ts=[];
 for(let j=334;j<=500;j++){
  const s=BigInt(j);let p=null;
  const g=x=>x*(1000n*(E*E-2n*x*E+2n*x*x)-s*E*E);
  for(let x=lo;3n*x<=E;x++){
   const f=2000n*x*x*(E-2n*x);
   const t=mx(f,mn(g(x),g(x+1n)));
   if(p===null||t<p)p=t;
  }
  ts[j]=mn(D,Q*60n*(1000n-2n*s)*p/(2000000n*E**3n));
 }
 return ts;
}
const TL=profile(A1,516n*Q/1000n),TR=profile(A0,340n*Q/1000n);
let sum=0n;
for(let j=334;j<500;j++){
 const m=cl(2884n*cnt[j],4000n);
 for(let k=334;k<500;k++)sum+=mx(0n,total-m-cntL[k])*(TR[j]-TR[j+1])*(TL[k]-TL[k+1]);
}
const net=sum*1000n/(Q*Q*998n); 
console.log(String(net)); // 67871526698881870811957 at 10^24
```
