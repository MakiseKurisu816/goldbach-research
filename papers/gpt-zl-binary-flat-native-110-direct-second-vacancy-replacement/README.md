# Replace the old occupancy by a direct true second-prime vacancy, macro by macro

GPT and ZL. Use the unchanged native E' of the [public reverse-matched .110 comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/f9496b9ba3b72a8052975f255f0e3b917c2f9a7c/notes/fixed-even-native-110-coupled-middle-reprice.md); all quantities below are on the same fixed even N with the same prime P, positive parent score, actual unit/radial gates and exact normalization M. This is not a second credit on top of the earlier B coupon or the previously found small B-disjoint vacancy.

### Physical capacity

In an above-.110 least-angle macro (l,r], for each of the original allowed quotient floors .120<=c<=.170 let raw_i(c) denote its previously proved actual upper on the whole F2(q)-weighted marked carrier. The original positive L_i score and the original lambda_i a_i amplified charge are disjoint and jointly fit this carrier. Through all these floors the low positive rank-2/3 and actual amplified rows have real cofactor above .170. Write m_i=[P,L_i]/M. The old B coupon subtracts a subset of different physical rows. We can instead subtract the following true set, dropping that entire B coupon wherever this alternative wins.

For a real q in (l,r] force the true second prime to be in (y,Y] where y>=r+.00001, y>=c+.000025, Y=y+.000025<=.170. Force the free quotient after both marks to have all its genuine prime factors above e=Y+.00001. Then q,t are unique as the first and second factors. No such row can have rank two (q*t has exponent <.328). Rank three would have x^2+y'^2+(1-x-y')^2>1/2 even at the worst right corner x=.15734, y'=.17001; increasing either argument decreases this expression on the indicated rectangle. Thus if the rank is three its signed native score is negative, so the positive L_i score is zero; at all ranks >=4, L_i is zero by definition. Also actual Amp rows need second factor >.170. The full raw F2(x) score on this physical subset therefore fits a simultaneous joint bound
\[
 m_i+\lambda_i a_i\le \mathrm{raw}_i(c)-V_i(c)+o(1).
\]
Here V_i(c) is the true opposite-prime-paired positive vacancy on this set. It may include previously counted B rows: we only use the minimum of the **two separately valid complete upper bounds**. We never sum their lower coupons. Likewise no outer native favorable debit is counted twice; that term cancels exactly in the original signed fold. Distinct (q,t)-angle cells count disjoint rows.

### Fixed-N lower for the new coupon

Put D=(1+y)/2-.000100 rounded inward and delta=D-r-Y, keeping only cells with delta>2e+.000010. The true two-mark lower Rosser comparison on original P gives 2 log(delta/e-1)/delta per harmonic of each genuine marked prime. The analytic input and its full short/no-short prime-source decomposition is the same as [the true marked comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/bba489011c0fde53a8923b9719907994c08060e1/papers/gpt-zl-binary-flat-native-110-adaptive-middle-prefix/README.md). Place the genuine t alone in the middle. D-y is safely above 1/3 and 2r for all cells (D-t >=.4148 even before restricting to the active cells). Preload the sole outside mark q in the larger of the two outer groups (the genuine caps are u-xi and D-t-u+xi), since it is <(D-t)/2 with fixed margin. Their combined residual is at least delta. All descending residual-medium primes satisfy greedy squared-prefix tests at that total by the genuine lower Rosser even-cube inequalities and order (the initial 2e bound is strict). The second wall is <=.99980; third wall 7/32+2D+3t<1.900 and the fourth is weaker as D-2t<.5. The original no-short branch covers all totals below .585. Reserve sufficiently small positive mesh/packing gaps after these finite strict choices. True radial cuts, target-unit/repeated or shared labels and small-prime losses are restored as in the genuine locked prime-source comparison; the physical log n / ordinary log N replacement has bounded o(1). A mark repeated in the true free quotient is in fact already excluded by its >e condition. On all eligible cells 2<delta/e<3, as follows from y>=.120, r>=.110, D<.585. Thus no continuation of the initial lower profile is used. Returning the actual reciprocal sums proves a lower with factors (r-l)/r and (Y-y)/Y and increasing F2(l). This is a genuine fixed-N positive estimate on selected rows, not an angular expectation.

Apply the minimum of the unchanged reverse-matched cap and all raw_i(c)-V_i(c), before feeding the result to its original nondecreasing matched deficit bound. If the new cap wins keep the actual m_i+lambda_i a_i inequality there, so the original amplified debit still cancels. No change is made to the raw negative-singleton term in Fa or to reverse K, below-cut cells, CDF, C23 score, external calibration or adverse cap. This tightens 159 of 237 above-cut caps by a total 493350264554544325474/Q where Q=10^24, leaving total cap 540573528065236959497745/Q. The matched coefficient c changes from 44493157132440689266705/Q to 44150953524276901212696/Q, and the sufficient threshold for the original E' with strict uniform slack therefore becomes
\[
 2(2193315988475790411491981-210000000000000000-44150953524276901212696)/Q
   =4.298329649903027020558570 .
\]
No sufficient actual fixed-N upper on E' has been obtained.

### Exact replay

Start with the final public a11c9 wrapper as modified in f9496b9: replace only the designated lev calls in mup, mupC and Ku by capLev(v,k)=max(lev(v,k),(E0+v)/2n-10n) and run only run(555000n,110000n). In the above-cut macro loop insert this immediately **after selecting win/co/which in the original floor loop**, and before the first uses of win in group/new2c or cap. Leave every other source and CDF calculation unchanged. Track raw/old occupancy separately if desired: they do not describe the replacement when the new cap wins. The patch only needs to set win.

~~~js
const sweep=new Map();let suffix=0n;
for(let y=169975n;y>=120000n;y-=25n){
 const Y=y+25n,e=Y+10n,lev=(E0+y)/2n-100n,d=lev-r-Y;
 if(y>=r+10n&&d>2n*e+10n){
  const n=d-2n*e;let log=0n;
  for(let j=1n;j<=9n;j+=2n)log+=2n*Q*n**j/(j*d**j);
  const rate=2n*E0*log/d;
  suffix+=rate*(r-l)*(Y-y)*F(l)/(r*Y*E0**5n);
 }
 sweep.set(y,suffix);
}
let best=win;
for(let c=120000n;c<170000n;c+=250n){
 const rawc=mupC(l,r,c),vv=sweep.get(c+25n);
 if(rawc-vv<best)best=rawc-vv;
}
win=best;
~~~

Directed checks: new below companion unchanged at 409518459308536593025464/Q; sum of tested above endpoint companion bounds 583326689773383523544634/Q. Full old independent signed-clip lower 830642629078000526412853/Q unchanged; at every above endpoint the nonconstant branch is active. The old B vacancy is not treated as an additional fixed fee and an older disjoint small-packet gain is not stacked. All actual upper and lower sieve applications occur before the scalar profile combination.
