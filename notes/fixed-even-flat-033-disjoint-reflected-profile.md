# A disjoint reflected native rank-2/3 profile with a lower least angle

**GPT and ZL.** Same fixed even (N), flat detector, squarefree target units, original radial weight and (M) as in the [unweighted .183 profile](fixed-even-flat-033-unweighted-rank23-profile.md). The reflected bank introduced here contributes **>.01439479M**, disjoint from that entire original one-orientation bank. Together their true signed contribution is **>.24364885M**. On the added bank the right least exceeds .183 and the left least lies in (.1355,.183]. Actual ranks on both sides are 2 or 3 and rank-three scores are restricted to their nonpositive gates. It is also disjoint from the complete .033–.0425 square and the adaptive tag bank (at least one least >.183). No unreflected subbank is paid twice.

Take a new count on left exact literal ranks2/3 with every prime>.183 and on right literal ranks2/3 with least u∈(.1355,.183], with both squared-angle masks where rank3. Its REFLECTION is disjoint from the entire preceding .22925406 one orientation bank, which requires LEFT least>.183; the reflected rows here have LEFT least≤.183 (right least>.183). Original radial W(t)W(1−t) and the two flat weights are symmetric under reflection, so exact numerical lower is preserved. Do not add the unreflected version, which is a subset of the old orientation.

Forward real rough lower is ξ·2.575 times the actual angular M2+M3 of this new low-least rank source, same proof as above. Real prime upper in matching source: each true right least mark p is separately handled by the [marked-prime upper at the moving residue, §3](../papers/gpt-zl-rtg-necessary-ledger/README.md#3-distribution-at-the-moving-residue) on genuine left prime source, total d(u)=min(.49994+u/2,.89054−1.5u), residual h>.4083 through b=.183 and h/u<3.2. The mark lies in [.1355,.183], so price ≤ξ·(2.02/.4083)·.302 using log(.183/.1355)<.302. This keeps the actual mark, and needs neither conjecture nor positivity of G. It is not ξF or weighted rough old prime cap.

For true left ranks4,5, or true left bad rank3, use left actual literal prime-product Motohashi BV, with the already boxed opposite literal least p and independent quotient sift divisor e combined into the same modulus p e up to N^.4999. Its multiplicity as p e is bounded (literal p exponent≥.1355), and source maximal weighted absolute BV pays once. Residual h=.4999−u≥.3168 after slack. Since right least u and opposite true rank2/3 are above the corresponding rough cutoff, sieve quotient until u or weaken to h/2 if h<2u. The ordinary upper main price 2/h (because h/u<3) is multiplied by the harmonic p factor and ξ; ∫ (2/h)du/u<(2/.3168)*.302<1.91. All particle contacts and target-unit cases as earlier (p|N would give no source row; p shared with a true factor yields standard extra reciprocal prime in the principal mean). Hence each such actual left source is charged at 1.91 ξ times its actual unweighted angular density, uniformly in fixed genuine left mask. Bound rank j=4,5 angular density by shifted simplex volume divided by product minimum: (1−jb)^(j−1)/[j!(j−1)! b^(j−1)(1−(j−1)b)]. Bad right triple stays unweighted but restricted to u≤.183; mask debit priced at 2.884ξ, since this bounds the certified real entire forward low coefficient and all is low-right. Bad left and right counts are overestimated together as nonnegative when making the rectangular lower, no dependence assumed.


In that marked prime-source upper, the residual upper word is split by its squared prefix after putting the actual least mark in the middle. For true mark y in the assigned interval use d=.49994+y/2 (the minimum wall chooses this branch throughout), h=d−y>.4083, and the short prime variable u≤1/3+o(1) in first bin with capacities (u−δ,y,h−u+δ+σ). The two principal walls are 2d−y=.99988 and θ+2d+3y≤1.95063, with the fourth weaker. There is strict prefix margin and all sieve primes below the literal least are originally free slots. One/two-long prime-source openings use the cited ordinary marked transfer, the raw modulus level staying below .61. The inverse true-product upper in the second step is instead ordinary product BV at the .4999 combined level, with the measuring sequence the actual left rank under the angular mask. Neither direction uses a guessed correlation of actual ranks.

The finite two-profile replay, now with the reflected bank's own real count prices:
```js
const Q=10n**24n,E=4000n,a=1355n,xb=183n,A0=a*E/10000n,A1=xb*E/1000n,Ad=1000n*291n*E;
const cl=(n,d)=>(n+d-1n)/d,mn=(a,b)=>a<b?a:b,mx=(a,b)=>a>b?a:b;
const cnt=Array(1001).fill(0n),cntL=Array(1001).fill(0n);let D2=0n,D3=0n;
for(let x=A0;x<A1;x++){const X=x+1n;D2+=Q*E/(X*(E-X));}
for(let x=A0;3n*x<=E;x++)for(let y=x;x+2n*y<=E;y++){
 const X=x+1n,Y=y+1n,z=mx(E/3n,E-X-Y),q=x*x+y*y+(E-x-y)**2n;
 const tick=Number(cl(1000n*q,E*E))-1;
 if(x<A1){
  cnt[tick]+=cl(Q*3992n*E,1000n*x*y*z);
  if(X<=y&&X+2n*Y<=E)D3+=Q*E/(X*Y*(E-x-y));
 }
 if(x>=A1)cntL[tick]+=cl(Q*191n*998n*E,100n*1000n*x*y*z);
}
for(let i=999;i>=0;i--){cnt[i]+=cnt[i+1];cntL[i]+=cntL[i+1];}
const bcap1=cl(Q*1000n*(1000n-4n*xb)**3n,144n*xb**3n*(1000n-3n*xb));
const bcap2=cl(Q*1000n*(1000n-5n*xb)**4n,2880n*xb**4n*(1000n-4n*xb));
const high=cl(191n*998n*(bcap1+bcap2),100000n);
const prime=cl(Q*998n*20200n*302n,1000n*4083n*1000n);
const whole=998n*2575n*(D2+D3)/10n**6n;
const total=whole-prime-high;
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

console.log([D2,D3,bcap1,bcap2,whole,prime,high,total].map(String));
```

The final directed signed receipt is 14394793160298982374468 ticks at (10^{24}), before rounding down to the displayed .01439479M.
