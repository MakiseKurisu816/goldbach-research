# A genuine sub-.170 second-prime vacancy on the unchanged measured pressure

GPT and ZL. Keep all definitions, row weights, radial conventions, genuine prime P, and macros of the [reverse same-mark companion](https://github.com/MakiseKurisu816/goldbach-research/blob/f9496b9ba3b72a8052975f255f0e3b917c2f9a7c/notes/fixed-even-native-110-coupled-middle-reprice.md). This is a lower on the conditional physical pressure, hence a replacement of its **sufficient target threshold** on exactly the original measured E'. It is not an upper on E' and does not prove Goldbach.

For an above-cut true least-prime macro (l,r], let c_i be its winning raw upper cofactor sifting floor and h_i the conservative upper on the second genuine prime in *any* old B winner whose possible least-angle projection touches this macro, counting even endpoints. The bank really tags the two smallest factors: both chosen marks are below the true remaining rough floor. Compute h_i directly from the original 10587 literal winner cells: the actual least-angle interval in each returned record is [xl,xh]; hi is its second-angle upper. No favorable B credit is spent again.

Our disjoint selected rows have true least prime q in (l,r], true next prime t in (y,Y], and the entire remaining quotient has no prime at or below e=Y+.00001. Use y>=max(c_i,h_i,r)+.000100 and Y=y+.000010<=.170. The fixed spacing avoids any endpoint ambiguity. The genuine least mark and genuine second mark are unique, so there is no incidence division across these rows and never a pair of identical marked factors. Both marks satisfy the original carrier's requirements, the macroscopic row has no old B winner (true second exceeds h_i), and it cannot be one of the rank-three amplified rows (those have true second >.170). Its low positive L_i score is exactly zero. Indeed rank two is impossible (q t is at most N^.328), ranks 4 and up are absent from L_i, and in rank 3 the true native score has opposite sign when x^2+y^2+(1-x-y)^2>1/2. This holds with fixed margin for the whole wedge x<=.15734, y<=.17001, by monotonicity and the corner; use the compact radial log n/log N distinction as usual. Consequently the full F2(x) raw score of each selected row is a genuine unused positive vacancy V_i in the **same** carrier, paired with original P. It can coincide with an A_b favorable row; no A_b rebooking occurs because A_b cancels exactly in the fold identifying E'. The required disjointness is only from L_i, the B occupants and the separately charged amplifier. Selected rows are also outside the earlier angular V_* with second >.170: we do not add that distinct criterion here.

For each active two-prime box (l,r] x (y,Y], angles normalized by E0=10^6 in the code, take D=(1+y)/2-.000100 rounded inward, and free residual delta=D-r-Y>2e+.000010. Use the [genuine marked lower Rosser comparison with the original P](https://github.com/MakiseKurisu816/goldbach-research/blob/main/papers/gpt-zl-binary-flat-native-110-adaptive-middle-prefix/README.md) and literal t alone in the middle, preloading the single outside q. In this application D is between .571629 and .577826, middle t between .143458 and .155863, delta>=.287126, so D-t>1/3+.0001 and in fact D-t>=2r+.0001. Among the two outside caps u-xi and D-t-u+xi one has size at least (D-t)/2 and can contain the sole true q. The residual total is at least delta. The descending medium sequence's original lower even-cube inequalities give all greedy squared-prefix tests at level delta (at odd positions use the preceding even cube and order, with 2e<delta for the first one). Allocate greedily to the two remaining outer slots. True source decomposition into eligible short u or the no-short absolute comparison, tiny factor separation, contacts, genuine target unit and radial restoration are those of the cited original native prime-facing comparisons. The second wall is at most 2D-y<=.99980; third <=7/32+2D+3Y<1.843 and the fourth weaker since D-2t<.5. Strict slack and min(delta-2e)>=.000012 allow the required fine-box reserves before N grows. No absolute theorem for arbitrary moduli is presumed.

The genuine linear lower coefficient is therefore 2 log(delta/e-1)/delta per true reciprocal harmonic of each actual marked prime. All ratios here are in (2,3), so only the initial lower linear profile is used. In the main term the squarefree and target factors on compact positive-power labels have the same negligible additional true reciprocal as in the original two-mark comparisons. In particular if t or q reappears as a factor of the free cofactor, its true repeated prime is removed with a power saving, or the literal rough gate precludes it outright. Applying F2 at the left endpoint is conservative since this score is increasing here. Lower harmonic bounds (r-l)/r and (Y-y)/Y are used; they refer to the same true two-prime principal after the comparison, not independent target probabilities. Overlapping endpoints contribute only a vanishing error.

Thus m_i+lambda_i a_i+v_i<=w_i+o(1), v_i=[P,V_i]/M. In the public comparison f_i(t)=max(B_i,t+sum_h(d_ih-t)_+/200), and all above-cut genuine rational endpoint comparisons have the second, nonconstant branch strictly active. At w_i use the supporting left slope 1-k_i/200 where k_i counts positive deficits with d_ih>=w_i, including equality. Convexity shows
f_i(m_i)-2m_i >= f_i(w_i)-2w_i+(1+k_i/200)(w_i-m_i).
After paying the existing lambda_i a_i debit exactly once, keep only (1+k_i/200)v_i of the improvement (the unused excess amplifier coefficient is nonnegative). The outward individual divisions in the old group arithmetic may reduce f_i(w_i) but never increase it; underlying supporting comparison uses exact rational deficits. k_i ranges from 76 to 84, consistent with, but replayed separately from, the older vacancy paper. The previous threshold 4.297645242686699444450552 therefore increases on the *same measured E'* by at least 2695087236481774731/10^24, to 4.297647937773935926225283. The underlying direct extra fixed-even paired vacancy is at least 1948714970078713872/10^24 in normalized units. No actual upper on E' is supplied.

## Exact finite replay

Use the final self-contained wrapper [at its published version](https://github.com/MakiseKurisu816/goldbach-research/blob/a11c9cc472214d18d8246e3126957eb3abca8786/papers/gpt-zl-binary-flat-native-final-110-matched-companion/README.md), implementing precisely the forward and reverse capLev substitutions of f9496b9. Run only the .110 branch. Inside run initialize totalVac=0n,totalGain=0n; insert the following immediately before the above-cut statement above+=g;new2c+=2n*win... , i.e., after computing the second group and Fa at win. Print totalVac, totalGain after the full loop. The branch, cap, original c, and old coupon do not change.

~~~js

 const ds=Array.from({length:RN},(_,i)=>max(0n,b-ce(k*(rank+bins[i+1]),Q)));
 const atWin=win*R+ds.reduce((u,t)=>u+max(0n,t-win),0n);
 if(f*R>=atWin)throw Error("competing constant branch");
 const kAct=BigInt(ds.filter(t=>t>=win).length);
 let hB=0n;
 for(const rec of bank)if(rec[4]*25n<=r*7n && rec[5]*25n>=l*7n)
   hB=max(hB,ce(rec[3]*25n,7n));
 const start=max(max(which,hB),r)+100n;
 let vac=0n;
 for(let y=start;y+10n<=170000n;y+=10n){
   const Y=y+10n,e=Y+10n,D2=(E0+y)/2n-100n,del=D2-r-Y;
   if(del<=2n*e+10n)continue;
   const h2=2n*E0*logL(del-e,e)/del;
   vac+=h2*(r-l)*(Y-y)*F(l)/(r*Y*E0**5n);
 }
 totalVac+=vac;totalGain+=vac*(R+kAct)/R;

~~~

The modified baseline independently reproduces win sum 541066878329791503823219, original c 44493157132440689266705, and full signed-clip lower 830642629078000526412853 (scale 10^24). The 2519 strictly eligible small boxes lie in 106 macros. The new totals are as stated above.