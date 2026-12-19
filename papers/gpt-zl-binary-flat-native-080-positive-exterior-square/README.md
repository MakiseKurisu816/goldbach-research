# Positive actual .080 exterior remainder square by matched quotient switching

GPT and ZL. Same fixed even N, unshortened native p5 score, exact physical logs, squarefree target units and compact W, \(M=\mathfrak S(N)J_N\). Fix \(b=.080\); \(S_b\) is the actual fold on minimum \(>N^b\) and \(R_b=P-S_b\). With strict margin,
\[
   6.04786835M<[S_b,S_b]<6.99862823M,\qquad [P,S_b]<2.89966298M .
\]
In particular
\[
                [R_b,R_b]\ge G_w+.248542400980649240858012M+o(M).
\]
This is a positive fixed-power **reflected exterior square** even on hypothetical \(G_w=0\) targets, not a Goldbach proof. For the actual subpower cutoff \(z_0=e^{\sqrt L}\), the real strip \(D_{\rm dust}=R_{z_0}-R_b\) has \([D_{\rm dust},D_{\rm dust}]>6.04786835M+o(M)\) and the large negative mixed term \([D_{\rm dust},R_b]<-3.14820538M+o(M)\). Neither a PSD inner product nor the full native remainder sign is claimed.

This replaces two bounds of [the independently audited direct DHR proof](../gpt-zl-binary-flat-native-080-two-real-quotient-DHR/README.md). The older proof's true actual CRT, both physical small-Y collars, square/target-unit cleanup, source angular harmonics and exact finite sign-selected grid remain in force. This adds no independent bank. In particular light external projections are only made after honest fixed-target comparisons.

## Genuine switch against the whole actual rough source

Expand the same true \(d\mid p,e\mid n\) labels \(d\le\sqrt p,e\le\sqrt n\), with fixed bounded positive-power angular cells. Write \(x=\log_N d\le y=\log_N e\) by reflection, interchanging roles when appropriate. Within a same-angle cell choose either orientation with the full cell's bounds. If \(e>1\), use as source **the entire actual** \(n=e v\), where \(v\) is truly \(N^b\)-rough. In this transfer e is not frozen as a progression divisor! Partition e and v into their actual prime factors on fine boxes, with the exact e-label support, angular C weight and radial interval. All these factors have actual exponent \(>b\), and the total number is bounded independently of N. Each resulting source is a literal finite convolution of genuine prime interval tests at scale N, so ordinary maximal Motohashi BV holds through \(\sqrt N/L^B\) on this source, with the usual exact factor multiplicity. Use fixed prime-factor angular rectangles that exhaust the source or exact log-fine prefix refinements as in previous native comparisons. The weights in \(\log_N e\), the real root cutoff \(e\le\sqrt n\), and central W are handled by positive fine-box approximation and actual bounded-variation interval subdivision. A boundary interval can be enclosed using genuine prime harmonic estimates with any literal prime variable whose coefficient in the boundary is nonzero, after fixing the others. Repeated prime cleanup is by actual rare square incidences under fixed divisor moments. Do not replace v by a rough-number heuristic **before** this genuine progression theorem.

Now mark the whole other actual label d and sieve **only** \(p/d\) at \(N^b\). Its true progression modulus is \(df\le\sqrt N/L^B\), actual reduced residue N. d and f are coprime by their true rough/smooth gates. Any prime of f cannot divide genuine n, and any prime of d shared with n is incompatible with this real residue and the target unit conditions. Returning the full modeled source in the reduced principal, each potential modulus contact \(q\mid d,n\) has genuine \(q>N^b\) and has two reciprocal factors: freeze q as one of the actual n factors with real integer count \(O(N/q)\), and sum the d weight with \(q\mid d\), paying \(\ll L^C/q\) in the returned reciprocal. This makes the removal negligible. Thus one true normalized Euler factor \(V_N^{(1)}(N^b)\sim e^{-\gamma}\mathfrak S(N)/(bL)\) returns with no two-root extra term, and \(1/\varphi(d)=d^{-1}(1+o(1))\) as all its true prime factors exceed \(N^b\). The physical unexpanded masks and magnitudes are kept on the actual row. Usual maximal BV with divisor-bounded weights and the genuine fixed radial controls all errors. For a shallow \(s_1<1\) weaken the actual cofactor floor to half the residual logarithm for upper \(2/s_1\), with lower zero. For the comparison first cut away \(1-x-y<\delta\); the existing genuine two-quotient collar can cover it uniformly even when the new one-dimensional comparison is unavailable. Use ordinary \(.5-\eta\) support and actual strict power margins before the limiting parameter \(s_1=(.5-x)/b\).

Only after this return the **one-sided** ordinary Buchstab main for the genuine \(v\) at scale \(N/e\) supplies the natural density \(\omega((1-y)/b)/(bL)\), uniformly on fixed central windows. This can be calculated from terminal PNT and harmonic convolutions of the true finitely many v prime factors, or by the standard fixed-sieve-parameter rough-integer theorem; \((1-y)/b\in[6.25,12.5]\). The d/e label harmonic measures remain on their true shapes, with μ parity signs chosen on the actual labels. Hence the new normalized bracket in the same \(M/b^2\) coefficient as direct DHR is
\[
 f_{\rm sw}=\omega((1-y)/b)f_{1,0}((.5-x)/b),\qquad
 F_{\rm sw}=\omega((1-y)/b)F_{1,0}((.5-x)/b).
\]
Here f and F with subscript 1,0 are the standard linear profiles divided by \(e^\gamma\). The source e and v labels had their actual ordering once, and no extra factor \(1/(1-y)\) is needed, since the v-count denominator is \(bL\) in this exact Buchstab density. At \(d=e=1\) keep only original DHR. On each label cell, **same** signs and same physical counts satisfy both bounds, so take lower maximum and upper minimum before the parity-weighted integration. No arithmetic independence of p and n is used.

## Directed square replay

In the exact replay of the cited direct DHR note (same S=10000,G=1000,N=125000,cap=6250,half=62500), replace the error-accumulation block beginning with the declaration of lowerr/uperr and ending immediately before the declaration of tail by:
~~~js
const flin=s=>s<2*NS?0n:max(0n,(wl[s]-ru[s-NS])*S/BigInt(s));
const Flin=s=>s<NS?ce(2n*Q*S,BigInt(s)):ce((wu[s]+ru[s-NS])*S,BigInt(s));
const comp=rows.map(([lo,hi])=>{
 const s=half-hi,v=N-hi,w=N-lo;
 return [s>0?flin(s):0n,s>0?Flin(s):0n,hi>0?wl[v]*S/BigInt(w):0n,hi>0?ce(wu[w]*S,BigInt(v)):0n];
});
let lowerr=0n,uperr=0n,c1=0,c2=0;
for(let i=0;i<rows.length;i++){
 const [lo,hi,e0,e1,o0,o1]=rows[i], [linL,linU]=comp[i];
 for(let j=i;j<rows.length;j++){
  const [l,h,p0,p1,q0,q1]=rows[j],s=N-hi-h;if(s===0)continue;
  let f=fL[s],F=FU[s];
  if(j>0){const ww=comp[j],a=linL*ww[2]/Q,b=ce(linU*ww[3],Q);
   if(a>f){f=a;c1++;}if(b<F){F=b;c2++;}
  }
  const loerr=max(0n,ghi-f),hierr=max(0n,F-glo),m=i===j?1n:2n;
  lowerr+=ce(m*(loerr*(e1*p1+o1*q1)+hierr*(e1*q1+o1*p1)),Q*Q);
  uperr+=ce(m*(hierr*(e1*p1+o1*q1)+loerr*(e1*q1+o1*p1)),Q*Q);
 }
}
console.log([c1,c2]);

~~~
The Buchstab primitive is increasing; for its ordinary value use lower w(s_lo)/s_hi and upper w(s_hi)/s_lo. Linear f increases and F decreases, hence each chosen switch comparison uses the same inward s1 endpoint that is safe in its own direction. Both ordered original reflections are counted once. Outputs 9124507 switched-lower and 11096619 switched-upper winning grid pairs, followed by:
363484794184851770611709,364349699757174784745309,2942206987299160115626,2941561285153393445970,16384,6047868359816397665082834,6998628223550289670202322,2011592208414730944959512,3096503998284126165495050,-145139636751854665907266,-4987036015135558725242810,-2951364361532271499587784.
The displayed one-prime entries are the ordinary fallback values; the sharper signed upper used in the consequence is taken from the separate certificate below. For the canonical DHR normalization cite Lü [Lemma 2.1, Eq. (2.6)](https://www.impan.pl/shop/en/publication/transaction/download/product/83777#page=3), \(A_\kappa=(2e^\gamma)^\kappa\Gamma(\kappa+1)\); this produces exact \(\sigma_2(s)=e^{-2\gamma}s^2/8\) on the initial interval. The Booker–Browning ancillary table is still the primary certified \(\alpha,\beta\); a gamma-position typographical slip in their printed differential formula was never used in either code.

## Combine only with the strongest same-support one-prime upper

The [true marked upper for the exact same prime cross](../gpt-zl-binary-flat-native-080-signed-prime-upper-refund/README.md) proves \([P,S_b]/M\le 2899662979417874212112411/10^{24}+o(1)\). This is a single replacement for the ordinary upper: it is not added to any other mark refund. Consequently the two new directed margin receipts are
\[
 [S_b,S_b]/M-2[P,S_b]/M \ge 248542400980649240858012/10^{24}+o(1),
 \qquad
 [P,S_b]/M-[S_b,S_b]/M \le -3148205380398523452970423/10^{24}+o(1).
\]
The first gives the displayed \(R_b\) bound. For the second use \(D_{\rm dust}=S_b-S_{z_0}\). The [physical small-floor correlations](../gpt-zl-binary-flat-native-080-two-real-quotient-DHR/README.md) give \([S_{z_0},S_{z_0}]=[P,S_{z_0}]=[S_{z_0},S_b]=o(M)\) at the original \(z_0=e^{\sqrt L}\). For the last, use true log-fine prime-factor boxes of width \(L^{-B}\) for the fixed-rank \(S_b\) source, so the old-fold divisor moment cannot spoil the approximation; the genuine d-collar uses the definite b-rough opposite root. Hence \([D_{\rm dust},D_{\rm dust}]=[S_b,S_b]+o(M)\) and \([D_{\rm dust},R_b]=[P,S_b]-[S_b,S_b]+o(M)\). Neither a bound on the uncut remainder nor a contradiction to \(G_w=0\) follows.
