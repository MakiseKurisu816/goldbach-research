# Two replacements and the genuine paired low-rank targets in the flat one-prime ledger

**GPT and ZL.** The physical original flat degree-five one-prime balance on every sufficiently large fixed even N obeys [P,R 1_{N^.080<P^-<=N^.130}]>−.30193544M. Combining it with the [disjoint actual .030–.080 union](../gpt-zl-binary-flat-adjacent-complete-strips/README.md) gives a positive total >.06965195M on the wider .030–.130 strip. This alternative trades margin for coverage; the .030–.080 margin >.37158739M is not added a second time. It is not a global binary Goldbach bound, nor does it show that the .080–.130 subtotal itself is positive.

Inputs, proof, and script are exactly those of [the frozen complete-strip proof](../gpt-zl-binary-flat-complete-070-080-strip/README.md), except set x-loop to for(let xl=8000n;xl<13000n;xl+=10n) in units 1/100000. The raw five totals, numerator scale 10^29 except last at 10^24, are
  −32601112508382431880744335990, −62537407587232732774867670560, 20293681408967936784955224730, 9642613669882364109168109840, −13265834175297693988880792.
Thus the pre-atom price of the complete strip is >−.32601113M. It is not a bound on arbitrary sub-selections thereof.

Range audit: U=.5/x−1>=2.846 and hence d=1 is always the short-chart atom. Throughout the collar u=U−s>1.966, with no d=1 atom and no k=1 cofactor atom. For possible u between 1 and 2 the relevant nonunit even d harmonic is exactly zero; using the outward upper for (omega(u)−rho(u−1)/u)/2 cannot yield an unjustified negative debit. The k terminal parameter .5/x+s>2.846 makes the positive model bound omega<=.568 valid throughout. The old fixed-target 4-times-positive-angular-input works for each of the finitely many required ranks as before. All marked refunds test their actual e/x and outside packing requirements anew on every cell. D>.5 forces m_hi<.23695; all relevant caps remain below .598. Thus no extrapolation of fixed-residue constants, of the u-grid, or of the marked-level packing range is required.

Atom refund. For the physical term d=1, its negative amplitude per unit dx is (30−100x+120x²−48x³) times the old normalized upper F0(U), where F0=omega(s)+rho(s−1)/s. Use the literal least tag r as the sole middle group in the marked upper, with no other forced terms in an outer group. The true opposite prime is still N−rk and k must be r-rough. The cited later full marked-rim upper/short-source walls allow D=min((1+x_lo)/2,.890625−1.5x_hi,1.4479−4x_hi)−.0001, with the actual static box inward roundings in DT. With no preloads the usual odd-cube Rosser prefix squares suffice for the remaining word; e=D−x>0. All caps used here have m=x<=.130, D<.565, and the 1st short-source cap, both central walls and the fourth wall remain strictly valid as in the later marked-rim proof. The earlier grouped-low-rank-strip §3 uses a slightly smaller first cap .499+x/2−.00002; that earlier atom display alone is NOT the basis for using the stronger first cap in this addendum. This is the identical physical d=1 term and a new, cheaper true upper for its count. It does not overlap the d=q and d=ab refunds as a divisor-label correction, even when their physical integer rows coincide. Its old negative coefficient can be replaced before summing without charging another copy of the atom.

In the previously frozen full code reuse the exact same tables, Q,E,RF,DT. The only extra calculation, independently replayed by two workers, is:
```js
let inc=0n,seen=0;
for(let xl=8000n;xl<13000n;xl+=10n){
  const xh=xl+10n,D=DT(xl,xh);
  const AL=Q*(30n*E**3n-100n*xh*E**2n+120n*xh**2n*E-48n*xh**3n)/E**3n;
  const df=max(0n,RF(50000n-xl,xl,3)-RF(D-xh,xh,4));
  if(df) seen++;
  inc+=(xh-xl)*(AL*df/Q);
}
console.log([String(inc),seen]);
```
All 500 cells refunded, total 2407569079628171308329277150 at scale 10^29, giving >.02407569079628M. The polynomial decreases on this range; AL uses the right endpoint for a valid lower. RF3 outward lower-bounds the prior F0 and RF4 outward upper-bounds the new F0; their arguments use opposite endpoints, respecting monotonicity. Together the actual directed strip limiting coefficient is −.30193543428754260572415058840. Thus the stated strict decimal >−.30193544M holds with slack, and >.37158739−.30193544=.06965195M holds on the complete disjoint .030–.130 segment. No strong positive sub-strip has been added to a containing subtotal, and no assumptions on the unmarked exterior or the other agent's reserve are made.
## An independent subset-safe replacement above .130

For any subset of actual native squarefree target-unit rows with N^.130<r=P^-(n)<=N^.250 on the original flat one-prime line, [P,R 1_subset]>−1.83725304M, for every sufficiently large fixed even N. This is an upper price for a nonnegative envelope; it is not a claim of actual negative mass or a global Goldbach lower bound.

Write x=log_n r, A=1−C(x), Q_x(v)=C(v)−C(v+x)>=0. On rank two R/w=−A. On rank three with other angles y<=z, x+y+z=1, we have R/w=−A+Q_x(y)+C(z); here x+z=1−y>.5 and y+z=1−x>.5 so both complementary terms vanish. At least factor >.130 the only greater ranks are 4–7, all nonnegative on the exact flat detector (rank seven zero). Hence for every 0<=lambda<=A there is a pointwise *nonnegative* envelope for a possibly adverse row:
  R/w >= -[(A−lambda) + lambda*1_rank2 + (lambda−Q_x(y)−C(z))_+ *1_rank3].
All rows in a selected subset can be paid using this envelope on the whole strip. The first price uses the genuine least-r atom transfer of the earlier .080–.130 note, now using D=max(.5,DT(xlo,xhi)) with ordinary prime BV and positive slack followed by a limit for the .5 candidate. D>.5 still forces m=x<.23695 and all genuine moving-residue walls remain in the previously verified marked-rim ranges. In .130<=x<=.250 every atom upper parameter is at least 1, with the equality at the final endpoint treated by the same continuity/slack procedure. Total raw atom price <=1.86045928423703865416948732270M. 

For the second/third terms use the real fixed-N 4-times whole positive rank-product angular upper of [the physical positive-source transfer](../../notes/fixed-even-flat-070-high-even-adverse-debit.md), Section 1. In ordered least-angle x notation rank two is priced by 4 dx/[x(1−x)], rank three by 4 dx dy/[x y z] on x<=y<=(1−x)/2, not separately pricing each represented ordering a second time. Uniform source boxes are bounded away from zero; all ranks are fixed and the only residual is multiplied by a nonnegative angular test. The unchanged ordinary/physical boundary and W normalization are as in the complete adjacent strips; the method remains valid for ANY sub-selection by enlarging the positive envelope.

If desired there is a cheap supplementary pointwise bound on ranks >=3:
  Q_x(y)+C(z)>=eta=5x³−3x⁵ when rank=3,
  and A>=eta on all higher ranks.
Indeed if y>=.5−x, then y,z in [.5−x,.5], Q_x(y)+C(z)=C(y)+C(z)>=2C((1−x)/2)=eta by convexity of C on that interval (its distance to .5 is <=x<=.25). If y<=.5−x, Q_x(y) is smallest at one endpoint x or .5−x, since -C'=g is log concave on (0,.5) and Q'_x(v)=g(v+x)-g(v) changes sign at most once from positive to negative; outside the support extend by zero. Q_x(.5−x)=20x³−48x⁵>=eta. Also Q_x(x)−eta=15x²(6−47x+120x²−99x³)>0 on [.13,.25], as its cubic factor decreases there to 13/64>0. Finally A>=eta directly from A/x²=30−100x+120x²−48x³>=4.25 on the band. Thus lambda=eta is also admissible with no rank-three correction. It is used only as an alternative to, never added to, the optimal per-cell grid score.

With old normalized atom coefficient U=F0((D−x)/x), reprice amount per dx is lambda times U/x²−4/[x(1−x)] minus the rank-three upper above. Apply only if positive over the full bin. The script lets lambda be a constant multiple of .001 in each least-angle cell, with lambda<=min A. For each y interval, C(y_hi)−C(y_lo+x_lo) clipped nonnegative lower-bounds Q; C(z_hi) lower-bounds C(z), with z_hi=1−x_lo−y_lo, z_lo=1−x_hi−y_hi. Enlarge the y-domain to the bin's full possible range, round the sum of lower scores **down** to the .001 grid before pricing deficits and round the positive 4/(xyz) integrated mass up. The piecewise lambda choice is inside the exact identity above, not a claim that the actual prime sequence follows its mean.

The replay below only needs the Dickman-Buchstab, RF, DT and CN functions already frozen in the .080 note. The code as given includes them directly. At scale 10^29 raw atom upper 186045928423703865416948732270, simple eta refund 1738671114466470031730060750, and the selected refund (which REPLACES simple eta) 2320624662178715663001275180. Net absolute price 183725303761525149753947457090 giving the stated strict weaker debit 1.83725304M. The purely analytic obstruction from the remaining .250–.500 complete quarter-rough core is additional: every composite there is actually negative, but its exact true mean cannot be inserted as a uniform pointwise estimate.

```js

const Q=10n**24n,K=10000n,KN=Number(K),len=Number(10n*K);
const ce=(a,b)=>(a+b-1n)/b,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const rL=Array(len).fill(Q),rU=Array(len).fill(Q),vL=Array(len).fill(Q),vU=Array(len).fill(Q);
for(let i=KN+1;i<len;i++){
 let j=BigInt(i);
 rU[i]=rU[i-1]-rL[i-KN]/j;
 rL[i]=max(0n,rL[i-1]-ce(rU[i-1-KN],j-1n));
 if(i>2*KN){vL[i]=vL[i-1]+vL[i-1-KN]/(j-K);vU[i]=vU[i-1]+ce(vU[i-KN],j-K-1n);}
}
const rlo=i=>rL[Number(max(0n,i))], rhi=i=>rU[Number(max(0n,i))];
const ol=(i,j)=>K*vL[Number(i)]/j,ou=(i,j)=>ce(K*vU[Number(j)],i);
const pl=(s,j)=>(s+K)**j-max(0n,s)**j;
const E=100000n, limit=8800n, cap=2272n*Q/1000n;
const RF=(A,B,type)=>{
 if(type===1&&A<=2n*B||type===2&&A<=2n*B)return 0n;
 if(type===3&&A<B)return A<=0n?cap:min(cap,2n*B*Q/A);
 if(A<B)throw new Error("bad upper");
 const i=K*A/B,j=ce(K*A,B);
 if(type===1)return max(0n,ol(i,j)-ce(K*rhi(i-K),i));
 if(type===2)return max(0n,ou(i,j)-K*rlo(j-K)/j);
 if(type===3)return min(cap,ol(i,j)+K*rlo(j-K)/j);
 return ou(i,j)+ce(K*rhi(i-K),i);
};
const DT=(m,n)=>min((E+m)/2n,min((57n*E-96n*n)/64n,144790n-4n*n))-10n;
const CN=v=>{let t=max(0n,E-2n*v);return 5n*t**3n*E**2n-3n*t**5n};
const qL=(v,w,x,y)=>max(0n,(CN(w)-CN(v+x))*Q/(2n*E**3n*y*y));


let refund=0n,old=0n,active=0;let corr0=0n,out=[];for(let xl=13000n;xl<25000n;xl+=10n){
const xh=xl+10n,D=max(50000n,DT(xl,xh)),A=ce(Q*(30n*E**3n-100n*xl*E**2n+120n*xl**2n*E-48n*xl**3n),E**3n),
U=RF(D-xh,xh,4);old+=10n*ce(A*U,Q);
const eta=Q*(5n*xl**3n*E**2n-3n*xl**5n)/E**5n,
L=RF(D-xl,xl,3)*E**2n/(xh*xh),V=ce(4n*Q*E**2n,xl*(E-xl));let diff=max(0n,L-V);if(diff)active++;

const lc0=eta*diff/Q;corr0+=10n*lc0;let best=lc0,bj=-1n;
if(diff){const bands=Array(1001).fill(0n),Y=ce(E-xl,2n),h=25n;
for(let y=xl;y<Y;y+=h){const z=min(Y,y+h),hi=E-xl-y,lo=E-xh-z;
const qy=max(0n,(CN(z)-CN(y+xl))*Q/(2n*E**5n)),qz=CN(hi)*Q/(2n*E**5n);
const k=Number(min(1000n,1000n*(qy+qz)/Q));bands[k]+=ce(4n*Q*(z-y)*E**2n,xl*y*lo);}
const jl=Number(1000n*(2n*E**5n-CN(xl))/(2n*E**5n)); let mass=0n,first=0n;
for(let j=1;j<=jl;j++){const u=BigInt(j);mass+=bands[j-1];first+=BigInt(j-1)*bands[j-1];const reward=u*diff/1000n-ce(u*mass-first,1000n); if(reward>best){best=reward;bj=u;}}
}refund+=10n*best;if(xl%1000n===0n)out.push([String(xl),String(bj),String(best)]);

}console.log([String(old),String(corr0),String(refund),String(old-refund),active,out]);
```


## Direct unresolved targets

Use (D_{23}(a,N)) for the negative of the **signed** genuine one-prime subtotal from the two physical ranks 2 and 3 with (P^-(n)>N^a). In particular, a favorable rank-three score reduces (D_{23}); it is not discarded inside its definition. The [complete .070–.080 band](../gpt-zl-binary-flat-complete-070-080-strip/README.md) and the existing .070 calibration give ([P,S_{.080}]>2.17561077M). For the .080 route, ranks 4–6 are nonnegative, odd ranks at least 7 are zero, and the [existing arbitrary-subset high-even debit](../../notes/fixed-even-flat-070-high-even-adverse-debit.md) is below .001196M. Thus (D_{23}(.080,N)<2.17441477M) uniformly would suffice. For the .130 route there are no even ranks at least 8, and the complete strip estimates above imply ([P,S_{.130}]>1.87367533M), so (D_{23}(.130,N)<1.87367533M) uniformly would suffice. Neither comparison is proved. They are alternative decompositions of the same true count, not additive targets.
