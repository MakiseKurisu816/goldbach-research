# The adaptive joint signed high comparison at the original .15733 clip

GPT and ZL. This combines two proved replacements of distinct literal divisor classes in the original signed comparison on the same fixed even target. The best resulting bound in this note is \([P+H,F_a]>5.93256643M\). It prices the actual high signed component, not the complete pure pressure \(2[P,H]+[P+H,U_{+,2,3}]\). It neither supplies the required conditional upper nor proves Goldbach. The intermediate bounds below document their specific roles and are not additive.

## Part I. Factor-wise transfer for the original common singleton price

GPT and ZL. Same actual fixed even \(N\), native \(a=.15733\) signed \(F_a\), \(S=P+H=(F_a)_+\), original \(W,M\), real \(G_w\). This replaces the prior actual \(5.70813450\) lower of the matched bidirectional singleton theorem, using its original \(V,\mathrm{Corr}\) pointwise inequality, true selected least-mark and literal coupon populations. No extra bank. It gives
\[
 [S,F_a]>5.80444036277961M.
\]
The exact conditional high residual remains \(([H-P,A_{\rm hi}]-[H,H])/M=(G_w+2(d-p_A)M-[S,F_a])/M\), with \(d=[P,H]/M,\ p_A=[P,A_{\rm hi}]/M\). This can replace the previous lower there once, not be added to it, the separate H-only estimate, or the different .110 pure-J recut. The unknown low/middle signed balance persists.

## Genuine all-source transfer in the unit and singleton

Use the exact prime-product transfer proved in [the verified factor-wise prime-product transfer](../gpt-zl-binary-flat-native-factorwise-prime-product-transfer/README.md). In the physical source \(s\asymp N\) it selects either an actual short SW constituent \(\le X^{1/3+.00000025}\), or the genuine one/two-free no-short case, independently of the original large prime angle. All moduli here are below .61.

For the positive d=1 unit on all of \(H\), substitute the .555 unmarked lower Rosser proof at the real floor a. First square \(2a<.555\); every later squared test is bounded by the proper lower even cube (its own or its predecessor's). Descending prefix first crossing .1105 has \(m\in[.1105,.221]\): a one-letter crossing is \(\le a\), otherwise preceding largest and added letter are each below .1105, and the previous prefix is below .1105. Noncrossing is ordinary BV. Original suffix retains the \(D-m\) squared tests. With \(u\le1/3+.00000025\) the outer caps \(u-\eta,D-m-u+\eta\) have positive room, and the strict second/third walls are .9995 / 1.99175 (respectively), fourth \(2.4375(.555)+2.125(.221)<1.85\). Genuine true short-slot and no-short hypotheses hold across both original compact halves. The literal negative triple charge is precisely the old ordinary actual bound (same \(a\), same divided \(36a^3\)), and positive true rank-two \(d\) remains unclaimed. With the exact original clipped H mass lower \(1683347999932646175745665/10^{24}\), the old unit-minus-triple profile applied to P and the whole H has combined lower ticks \(8966498168351450364931273\).

For the common negative singleton \(V\), every true source prime factor is above a; there are finitely many, and the designated original divisor q remains a distinct tag. Apply the same product-source transfer in the forward direction to **all** of \(V\). Thus omit the previous ordinary contingency charge of the real \(V_{\rm hi}\) minimum \(>.360\), not the actual \(V_{\rm hi}\) rows. No singleton attendance is counted twice. Use the .555 upper Rosser unmarked .115-rough carrier: the first upper cube implies its squared-prefix tests, and the same literal .1105 prefix selection gives \(m\le.221\) because an initial single crossing is \(\le.115\). Both the actual least-mark subtraction and the actual high literal coupon can now use
\[
 D=\min((1+x)/2,.890625-1.5X)-.0001
\]
on a fixed prescribed marked cell \((x,X]\) with \(X\le.2212\). This is one real lower comparison on each of the same literal populations (no use of fractional marks). Indeed residual \(D-X>.3374>1/3+.00000025\) (worst upper end is obtained in the second branch; first branch has residual at least \((1-.2212)/2-.0002\)). Both outer caps are positive and first strict, second/third have the printed inward slack. The fourth follows globally from \(2.4375 D+2.125 X\le 2.4375(.6106)+2.125(.2212)<2\). The actual lower words support in the remaining quotient is unchanged; each lower use retains its existing first squared test \(D-X>2e\) for e=X on the literal true least subtraction and e=a on the high weighted coupon. The sign-separated small masks and physical source contacts remain as in the original forward proof. Contacts require an extra reciprocal of an original source prime above \(N^a\); actual q-square incidences and target units are unchanged.

The actual \(\mathrm{Corr}\) envelope on the S side is exactly the original nonnegative correction, including all real two-/three-marker multiplicities and the actual ranks 5–6. Its reverse-source price is unmodified. In the new total forward-plus-reversed bound use \(K_{\rm low}I_V+L_{\rm rev}I_{\rm Corr}\) on the whole genuine V. Never use the whole V upper and add a second balanced price. The common singleton cap is now \(3162057805571832888230317/10^{24}\). Subtracting it once from the unit-minus-triple gives \(5804440362779617476700956/10^{24}\). Every step is a genuine fixed-target source comparison before angular integration; in particular the use of a free variable in the no-short analysis is an exact identity, not an estimate of a genuine prime by a free variable in the principal.

## Exact replay

~~~js
console.log((()=>{
const E=100000n,Q=10n**24n,a=15733n,y=11500n,b=22120n,H=E/2n,D=55500n,ce=(n,d)=>(n+d-1n)/d,min=(...a)=>a.reduce((p,x)=>p<x?p:x),max=(...a)=>a.reduce((p,x)=>p>x?p:x);
const C=(x,up)=>{let z=max(0n,H-x),u=Q*(20n*z**3n*E**2n-48n*z**5n);return up?ce(u,E**5n):u/E**5n;};
const B=(x)=>{let z=H-x;return ce(Q*(40n*z*z*E*E-96n*z**4n),E**4n);};
const bt=H-3n*a,trip=ce(B(3n*a)*bt**3n,36n*a**3n);
const K=10000n,KN=Number(K),N=8*KN,v=Array(N+1).fill(Q),rL=Array(N+1).fill(Q),rU=Array(N+1).fill(Q);
for(let j=KN+1;j<=N;j++){let t=BigInt(j);rL[j]=max(0n,rL[j-1]-ce(rU[j-KN-1],t-1n));rU[j]=rU[j-1]-rL[j-KN]/t;if(j>2*KN)v[j]=v[j-1]+ce(v[j-KN],t-K-1n);}
const carrier=ce(E*(v[Number(ce(K*D,y))]+rU[Number(K*D/y-K)]),D);
function marked(lo,hi,isCoupon){let z=0n;for(let x=lo;x<hi;x+=10n){
 let X=min(x+10n,hi),e=isCoupon?a:X,lev=min((E+x)/2n,(57n*E-96n*X)/64n)-10n,d=lev-X;
 if(d<=2n*e)continue;
 let t=0n;for(let j=1n;j<=31n;j+=2n)t+=Q*(d-2n*e)**j/(j*d**j);
 let h=4n*E*t/d,beta=isCoupon?min(Q/2n,C(X,false)):Q;
 z+=beta*h*(X-x)/(Q*X);
}return z;}
const low=marked(y,a,false),cp=marked(a,b,true),Klow=carrier-low-cp;
const dO=49990n, KO=ce(E*(v[Number(ce(K*dO,a))]+rU[Number(K*dO/a-K)]),dO);
let I=0n,IB=0n,Lrev=0n;
for(let x=a;x<H;x+=10n){let X=min(x+10n,H);
 const j=ce(K*(E-x),a),fw=ce(E*v[Number(j)],E-X);
 I+=ce(C(x,true)*fw*(X-x),Q*x);
 if(X>36000n){let x0=max(x,36000n);IB+=ce(C(x0,true)*E*(X-x0),x0*(E-X));}
 const m=max(H,min((E+x)/2n,(57n*E-96n*X)/64n,178125n-b-4n*X)-10n);
 Lrev+=ce(B(x)*(H-x)*(X-x),x*(m-x));
}
const step=100n;
let I3=0n,I4=0n;
for(let x=a;x<b;x+=step)for(let y=a;y<b;y+=step){
 let X=min(x+step,b),Y=min(y+step,b),z0=E-X-Y;
 const c3=max(0n,C(x+y,true)-max(0n,C(X,false)-Q/2n)-max(0n,C(Y,false)-Q/2n));
 I3+=ce(c3*E*(X-x)*(Y-y),2n*x*y*z0);
 for(let z=a;z<b;z+=step){let Z=min(z+step,b),T=E-X-Y-Z,c4=max(0n,min(Q/2n,C(x,true))+min(Q/2n,C(y,true))+min(Q/2n,C(z,true))-Q);
 I4+=ce(c4*E*(X-x)*(Y-y)*(Z-z),6n*x*y*z*T);}
}
const A=Array.from({length:7},()=>Array(N+1).fill(0n));
for(let j=KN;j<=N;j++)A[1][j]=Q;
for(let i=2;i<=6;i++)for(let j=i*KN+1;j<=N;j++)A[i][j]=A[i][j-1]+ce(A[i-1][j-KN],BigInt(j-KN-1));
const i0=Number(ce(K*E,a)),I5=ce(3n*A[5][i0],2n),I6=2n*A[6][i0],Ir=I3+I4+I5+I6;
const corr=ce(Lrev*Ir,Q),total=ce(Klow*I,Q)+corr;

const PB=x=>12n*x**4n-24n*x**3n*E+14n*x*x*E*E-2n*x*E**3n;
const fl=(p,s)=>p>=0n?p/s:-ce(-p,s);
const HB=[[a,H,55500n]];
const unit=d=>{let u=0n;for(let j=1n;j<=39n;j+=2n)u+=Q*(d-2n*a)**j/(j*d**j);return 4n*E*u/d;};
let base=unit(55500n)-trip;
let atoms=[base.toString()];
for(let [lo,hi,d] of HB){let g=0n;for(let j=1n;j<=39n;j+=2n)g+=Q*(hi-lo)**j/(j*(2n*E-lo-hi)**j);
 let m=fl(Q*(PB(hi)-PB(lo)),E**4n)+4n*g,u=E-3n*a;if(lo===a)m+=5n*Q*u*u*(E*E-u*u)/(3n*E**4n);
 let paid=(unit(d)-trip)*m/Q;base+=paid;atoms.push(paid.toString());}
base=(unit(55500n)-trip)*(Q+1683347999932646175745665n)/Q;
return {atoms,base:base.toString(),receipt:[carrier,low,cp,Klow,I,IB,Lrev,I3,I4,I5,I6,Ir,corr,total,base-total].map(String),KO:KO.toString()};})());
~~~

## Part II. The adaptive true lower carrier and its actual least-prime subtraction

**GPT and ZL.** Original native fixed even target, exact p5 \(a=.15733\) score \(F_a\), true \(S=P+H\), original compact radial W and M. This result changes ONLY the **actual positive d=1 atom** in the whole-source matched high signed lower. The previous true common singleton \(3.16205780557M\) and true negative triple costs are unchanged. We obtain
\[
                               [S,F_a]>5.89890916M.
\]
It replaces (never adds to) the already audited 5.80444036277961 value in the same high paired identity. There is no new unconditional estimate for the low and middle signed terms and no proof of Goldbach.

The proof needs the genuine factor-wise Heath–Brown product-source transfer of [the factor-wise transfer note](../gpt-zl-binary-flat-native-factorwise-prime-product-transfer/README.md) (also the ordinary one-prime HB expansion when the source is P), with [Lichtman Propositions 3.2 and 5.2 and Lemma 3.4](https://arxiv.org/pdf/2309.08522). Here we make a new choice of true SW source and a new assignment of genuine lower Rosser words, not a blanket distribution theorem for arbitrary \(d\).

## 1. Remove a specific inconvenient SW-length interval using actual source factors

Fix \(D=.56740\) and genuine original source \(s\asymp N\) (true P or one true finite rank product of H). Open the exact factor-wise Heath–Brown expansions on literal dyadic source boxes, keep all rough constituent gates, real Mellin-separated factor cutoffs and original radial weight, and handle source contacts/tiny masks exactly as in the verified factor-wise transfer. Denote the ordinary analytic scale by X. The prescribed source cutoff \(\eta_0>0\) is sufficiently small in terms of the fixed original rank. Any literal constituent of exponent in \([\eta_0,1/3+.00000025]\) is a genuine SW slot with correct rough support and allowable twists, by the same true rough \(1,\mu\) checks as the factor-wise proof. Call its scale **inconvenient** only when its log exponent lies strictly between .081 and .136. We can arrange that every actual call to Proposition 5.2 uses a real SW short exponent in the two remaining ranges; if an exponent lies on a boundary, a tiny fixed shoulder is allowed in either direction, since all margins below are strict.

* If there is an available ordinary short outside this interval, use it.
* If there are at least two actual inconvenient constituents, group any two into one true short convolution. The resulting exponent lies between .162 and .272, outside the bad interval and below \(1/3+.00000025\). The group remains rough, genuine divisor-bounded and SW. To verify SW with every required auxiliary coprimality flag, freeze one actual constituent in its own dyadic interval; if its residue is not a unit it contributes neither side, and otherwise the second genuine SW slot is tested in the transformed residue on the actual product-fine prefix (an interval), with the same \((\cdot,d)=1\). Partial summation treats the independent allowed logarithm and twisted angular box weights. The reciprocal \(\varphi(q)\) main sums back to the true unit projection on the product, and the arbitrary-log error sums over the first genuine length and its divisor-log moment. This is a separated short convolution from the exact expanded source, not a generic arbitrary \(\alpha\) substituted for the original prime factors. For the 1-bounded form of Proposition 5.2, use the primary [Lichtman Lemma 4.3](https://arxiv.org/pdf/2309.08522#page=11) to preserve rough SW after divisor-log truncation of this grouped short coefficient, and handle its complement by the existing fixed divisor moments before normalization.
* If there is exactly one inconvenient constituent and no ordinary available short, put it into the small aggregate with the remaining literal tiny slots. Then \(M_0\le X^{.136+O_r(\eta_0)}\). The other free slots that are not tiny are each \(>X^{1/3+.00000025}\), so at most two occur; signed HB Möbius slots always have their original local cube-root bounds and cannot be among them. The one-free case has length \(X^{1-.136-O_r(\eta_0)}\), beyond every actual modulus by fixed power, hence the same rough fundamental lemma. The two-free case uses actual Proposition 3.2 with the bounded signed \(M_0\) coefficient: \(D_*\le .56740+\epsilon_{\rm fixed}<(2/3)(1-.136-O_r(\eta_0))-O(\epsilon_{\rm 3.2})\) for the usual sufficiently small constants. The real cutoff and modulus-weight upgrades are exactly the proved two-free case, not a new SW assumption on the small aggregate. Zero-free is impossible at total scale \(X\). If there are no inconvenient and no ordinary short slots, the original tiny-only aggregate works with still more margin.

Thus the following Rosser factorization need only be proved at actual short exponents \(u\le.081\) or \(u\ge.136\), up to the usual \(1/3+.00000025\) upper cap. The common no-short error theorem remains valid for the same actual factored weight (its real absolute support stays below .61; no artificial term of the expansion is estimated using a prime-only principal).

## 2. Actual lower-word middle, and exact outer adjustment

Let \(z_1\ge z_2\ge\cdots\) be the actual medium angles of the descending lower even-cube Rosser word at level D, each \(z_i\le a\). The first squared-prefix test is true from \(2a<D\), and all subsequent actual squared tests follow from the even-cube test at their own or immediately preceding slot. Write
\[
               \ell=.13502,\qquad h=.215410.
\]
We will find a literal middle subword m in [ell,h] and occasionally **preload** one or two skipped outer labels before greedily placing the remaining suffix. Without adjustment the outer caps are \(u-\eta,R-u+\eta\), \(R=D-m\), with a sufficiently small fixed reserve \(\eta>0\); \(R-u\) has fixed positive room. If a small adjustment throughout the sentence below is required, denote \(\delta=u-q_1\), \(q_3=D-m-q_1\), where q_1 and q_3 are the actual two outer exponents, not powers themselves.

First try the whole first descending prefix crossing ell. If it hits [ell,h], all suffix squared-prefix tests follow by subtracting this literal original prefix from the known tests. If it never crosses, use ordinary BV with fixed tiny small-mask reserves. Overshoot can only occur at the second factor: the first alone is at most \(a<h\), and at a later crossing the last summand would exceed \(h-\ell=.08039\), so preceding first two already sum above ell. In the overshoot case \(z_1,z_2<\ell\), \(z_1+z_2>h\), and \(z_1>h/2\).

* If \(z_1+z_3\le h\) (or the third slot is absent), keep z_1 as the anchor and add the first contiguous prefix starting at z_3 reaching ell. If it uses more than one appended prime, each appended prime is below \(\ell-z_1\), so the first crossing has \(m<2\ell-z_1<h\). If no crossing, true total below \(\ell+z_2\) is ordinary BV. The only outside preload before the selected suffix is z_2. The two true outer caps have sum \(R\ge D-h>.3519>2z_2\); one of them fits z_2 without change.
* If \(z_1+z_3>h\) but \(z_1+z_4\le h\), start the contiguous appended prefix at z_4, or use ordinary BV if absent and unable to cross. If there is no crossing the actual total is below \(\ell+z_2+z_3<.406\). The same one-append versus multi-append logic gives legal m. Preload both \(w_1=z_2,\ w_2=z_3\) in the two outer groups.
* If \(z_1+z_4>h\), take the **middle \(m=z_3+z_4\)**, skipping \(w_1=z_1,w_2=z_2\). Then \(m>2(h-z_1)\ge2(h-\ell)>\ell\). The genuine fourth even cube yields \(z_1+z_2+z_3+3z_4\le D\); as \(z_2\ge z_3\) and \(z_1+z_4>h\), it forces \(2(z_3+z_4)<D-h\), so \(m<(D-h)/2<h\).

In both two-preload cases \(w_1,w_2<\ell\), \(R\ge .35199\). If the actual source \(u\le.081\), the second cap has at least \(.35199-.081=.27099>2\ell\), so both fit there. If \(u\ge.136\), the first cap can certainly take \(w_1\). Take both there if they fit, or split if the original second cap takes \(w_2\). Otherwise reduce the first cap to \(q_1=R-w_2-\eta'\) with a small positive reserve \(\eta'\). It still holds \(w_1\), since \(R> w_1+w_2\). Its adjustment satisfies
\[
 \delta=u-q_1\le w_1+2w_2-R+O(\eta+\eta')
\]
by the fact both could not fit the original first cap. This construction is not needed for the excluded inconvenient short range. The selected m, preloaded actual labels, and actual original prefixes have total exponent exactly as stated; every suffix prime after the selected contiguous prefix sees all selected and preloaded labels already present in the original word. Subtract them from the original squared-prefix inequalities. The two residual capacities now have the sum required by those literal squared tests, so ordinary two-cap greedy packing allocates every remaining suffix factor. Actual preloads are not treated as fake consecutive Rosser terms.

## 3. Strict four moving-residue walls when the cap is adjusted

In the baseline case, the second and third walls from [Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) are at most \(2D-\ell=.99978\) and \(7/32+2D+3h=1.99978\) respectively, before tiny fixed reserves. The ratio wall uses \(D-2m<.5\). First cap is strict by construction; all total levels here fit the actual moving residue/arithmetic branch.

In an adjusted two-preload case, the exact relevant second expression is \(2D-m+2\delta\), and the third is \(\vartheta+2D+3m+\delta\), with \(\vartheta=7/32\). Thus suffice the following actual inequalities with fixed room:
\[
 w_1+2w_2+\tfrac12m<.5,\qquad
 \vartheta+D+4m+w_1+2w_2<2.
\]
For the second bullet above with one appended z_4, the genuine fourth even cube gives \(z_4\le(D-z_1-z_2-z_3)/3\); hence the left sides are at most \(D/6+3\ell=.499626666\ldots\) and \(\vartheta+7D/3+3\ell=1.947743333\ldots\) respectively. For more than one appended prime use \(m<2\ell-z_1\), \(w_1+2w_2\le3z_1\), and \(z_1>h/2\): the respective bounds are \(3.5\ell=.47257\) and \(\vartheta+D+8\ell-h/2=1.758605\). In the third bullet \(m<(D-h)/2\), so the second left side there is at most \(\vartheta+D+2(D-h)+3\ell=1.89519\); and the first is at most \(3\ell+D/2-h=.47335\) from \(m\le D-z_1-z_2-2z_4<D+z_1-z_2-2h\). The ratio in the fourth actual wall when adjusted is \(u+q_3-m=D-2m+\delta\le w_1+2w_2-m+O(\eta+\eta')\le2\ell+o(1)<.5\), so it is no stronger than the already strict third comparison. The first cap remains strictly below actual source length, and all reductions leave both outer capacities nonnegative and the preloads genuine.

Thus the true lower Rosser level D is admissible. Actual fine relative boxes choose among finitely many literal patterns, ordering and assignments before varying factors; short log-reserves and separate signed small-mask treatment fit into the displayed margins. This does not establish the analogous **upper** Rosser level; the positive unit is the only improved part.

## 4. Same paired arithmetic, old singleton unchanged

At a=.15733 the true unit lower is \(2\log(D/a-1)/D\) since \(2<D/a<4\); the atanh lower through 39th power gives 3376744330561646649344039 ticks at \(Q=10^{24}\), replacing the previous actual .555 unit lower 3341538758097357954772389 ticks. Apply the difference with the genuine raw source angular lower \(1+I_H \ge 1+1683347999932646175745665/Q\); use the original true prime and genuine H factorized source on the same compact W. The lower improvement is \(94468802458532910060914/Q\). Keep the entire preceding physical bidirectional singleton cost and literal negative triple cost unchanged. Adding the upgrade only to the old directed matched lower \(5804440362779617476700956/Q\) gives \(5898909165238150386761870/Q\). All comparisons are fixed-target actual and asymptotic, with strict decimal margin.

On the conditional target \(G_w=0\), the same high signed component remains \(2(d-p_A)-[S,F_a]/M\). This increment improves its old signed upper once. It changes neither the genuine low-floor obstruction nor the definition of the pure \(2d+C_{23}\) pressure. No assertion of a full remaining bound is made.

```js

const Q=10n**24n,E=100000n,a=15733n,IH=1683347999932646175745665n;
function atom(d){let t=0n;for(let j=1n;j<=39n;j+=2n)t+=Q*(d-2n*a)**j/(j*d**j);return 4n*E*t/d;}
const old=atom(55500n),unit=atom(56740n),gain=(unit-old)*(Q+IH)/Q;
console.log([old,unit,gain,5804440362779617476700956n+gain].map(String));
```

## Stronger replacement by a genuine intermediate-floor carrier at .13490

This paragraph gives a **replacement for the direct .56740 high unit**, not another charge. Use the actual carrier floor \(b'= .13490\) and total level \(D'=.57090\) in exactly the adaptive lower proof above; set \(\ell'=.14202,\ h'=.213070\); the actual medium primes are at most \(b'\) instead of a. All steps persist, with the following explicit strict constants.

* First-crossing overshoot can only occur at the second since \(2(h'-\ell')=.14210>\ell'\). The middle \(z_3+z_4\) case remains valid since \(2(h'-b')=.15634>\ell'\) and \((D'-h')/2=.178915<h'\). All actual absent/short crossings remain below .5.
* Every skipped label is now at most \(b'\). Exclude only the short-source interval \((.087,.1355)\) using the very same proven two-slot genuine SW convolution (product exponent .174–.271) or exactly-one-small aggregate Prop. 3.2 branch (size \(.1355+\) small, ceiling .5763 before fixed reserves). The small allowed \(u\le.087\) seats both literal preloads in group 3 because \(D'-h'-.087=.27083>2b'\). Large \(u\ge.1355>b'\) handles the same exact split or downward outer-cap adjustment.
* At base caps the second and third walls are .99978 and 1.99976. In the one-append adjusted case the same exact cube algebra bounds \(w_1+2w_2+m/2\) by \(D'/6+3b'=.49985\), and the other wall by \(\vartheta+7D'/3+3b'=1.95555\). In the multi-append case its first bound \( \ell'+(5/2) b'=.47927\) works, and third \(\vartheta+D'+8\ell'-h'/2<1.82\) works as before. In the pair-middle case the bounds \(3b'+D'/2-h'=.47708\) and \(\vartheta+D'+2(D'-h')+3b'<1.91\) are strict. The same ratio calculation is even simpler. Angular cells may be fixed arbitrarily fine after reserving those margins. Thus this is the true **lower** carrier at \(b'\), not extrapolation of an unweighted unmarked bound.

Subtract the genuine upper for actual rows with true least q in \((b',a]\) from this real \(b'\)-rough carrier. Place q in the middle with actual known total \(D_q=(1+x_{\rm lo})/2-.0001\) and free level \(D_q-x_{\rm hi}\) in each cell. The true cofactor roughness is \(q\)-rough; use the lower angle \(x_{\rm lo}\) for the weaker upper configuration. Every source is still P or the genuine factor-wise H product, and the genuine ordinary upper signed mask and prefix squared tests, residual size and original no-short cap all remain strictly admissible. There is no extra least-label harmonic or arithmetic model: exactly one real least q appears, and its removed population is precisely the genuinely \(b'\)-rough rows failing the original a floor, up to harmless boundary conventions. The directed upper rate uses the actual \(F_0\) at the residual ratio; the directed lower carrier uses the full actual \(f_0\) at \(D'/b'\) (both via monotone \(s\omega(s)\) and Dickman).

At \(Q=10^{24}\) the carrier lower is \(4110665892978052183488805\), the genuine excluded upper \(721378549454324140996122\), and hence the final original a-rough unit lower is \(3389287343523728042492683/Q\). Replace the original .555 unit, using the same \(1+I_H\) lower, by this stronger genuine unit and keep every negative literal price unchanged. The improvement above the original factorwise lower is \(128126071203463272312874/Q\), giving
\[
                              [S,F_a]>5.93256643 M.
\]
Use this instead of either the old 5.80444036 or the direct .56740-unit 5.89890916. It only strengthens the exact same high paired quantity; the actual low/middle conditional balance is unchanged and no complete proof follows.

```js
let z=(()=>{
const E=100000n,Q=10n**24n,b=11000n,a=15733n,K=50000n,KN=Number(K),N=8*KN,ce=(x,y)=>(x+y-1n)/y,min=(...a)=>a.reduce((p,x)=>p<x?p:x),max=(...a)=>a.reduce((p,x)=>p>x?p:x);
let rL=Array(N+1).fill(Q),rU=Array(N+1).fill(Q),vL=Array(N+1).fill(Q),vU=Array(N+1).fill(Q);
for(let k=KN+1;k<=N;k++){let j=BigInt(k);rL[k]=max(0n,rL[k-1]-ce(rU[k-KN-1],j-1n));rU[k]=rU[k-1]-rL[k-KN]/j;if(k>2*KN){vL[k]=vL[k-1]+vL[k-KN-1]/(j-K);vU[k]=vU[k-1]+ce(vU[k-KN],j-K-1n);}}

function a0(D,b){let i=K*D/b;return E*(vL[Number(i)]-rU[Number(i-K)])/D;}
let best=[];for(let b0=13490n;b0<=13490n;b0+=10n){let u=0n;
for(let x=b0;x<a;x+=1n){let X=min(x+1n,a),d=(E+x)/2n-10n-X;let jl=K*d/x,jh=ce(K*d,x),rate=ce(E*(vU[Number(jh)]+rU[Number(jl-K)]),d);u+=ce((X-x)*rate,x);}
let p=a0(57090n,b0);best.push([b0,p,u,p-u]);}
best.sort((a,b)=>a[3]>b[3]?-1:1);
return best.slice(0,16).map(r=>r.map(String));})(); console.log(z); const Q=10n**24n,IH=1683347999932646175745665n; const gain=(BigInt(z[0][3])-3341538758097357954772389n)*(Q+IH)/Q;console.log([gain,5804440362779617476700956n+gain].map(String));
```
