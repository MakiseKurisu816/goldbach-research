# Source-adaptive outer capacity and a stronger real rough-unit comparison

GPT and ZL. Continue the original matched fixed-target pressure. This is a different structural use of a *clipped first outside group*, not an additional vacancy stacked on any previous one. Keep the complete original signed E′, split second-slot B/direct physical coupons, and true four-/three-mark lower evaluation. Pending independent verification.

On each of the prior certified marked-word preloads, let O1,O3 be upper loads already assigned left/right, and let the true admissible middle lie [m_min,M] with m_min and the previous third-wall upper enforced. The original interval proof selected first outside capacity u−tiny uniformly. There is no need to do so when the literal right preload itself nearly fills that group: take X1=min(u−tiny,D−m−O3−tiny), X3=D−m−X1, where u is the actual short exponent for the separated positive source. There is a fixed inward margin to preload O1 when u>=O1+.000050 (allow start at zero if left preload is empty, then choose tiny after the fixed positive-power source floor) and D−M−O3−.000050>=O1+.000050. The total real remaining outside capacity remains the original D−m−actual preloads, so the same descending original squared-prefix tests hold. If the minimum chooses u−tiny the original three admissible middle walls apply. If it instead chooses D−m−O3−tiny, then X3=O3+tiny. The three genuine nontrivial walls in [Lichtman Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) are now implied by
  2u+M+2O3<1,
  7/32+D+u+4M+O3<2, and
  (1+14/32)(u+O3)+D+(4−14/32)M<2.
These are literal substitutions, respectively from 2u+m+2X3, θ+u+X1+5m+2X3, and 2θ(u+X3−m)+u+X1+5m+2X3 with θ=7/32. Both new clipped walls depend only on actual group maxima, all coefficients of M displayed are positive. No restriction u≤D−M−O3 is needed in this branch. This constructive choice is precisely in the form of the already published clipped-cap placement in the [refined true unit comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/f9496b9ba3b72a8052975f255f0e3b917c2f9a7c/papers/gpt-zl-binary-flat-native-15733-refined-unit-atom/README.md), but here applied after arbitrary literal preloads and the optional genuine crossing prefix. The fourth wall is checked directly with its own bound; it is not presumed a consequence of the third on clipped cells.

Thus if an interval [left,right] for an existing placement is nonempty, extend its upper end to the greater of that old bound and the smallest of the three clipped wall maxima (with inward reserves). For u below the old upper, the former proof covers it; above it either the min still gives the old unclipped wall or it truly clips and the new bounds apply. Preload margin holds in each case. No attempt is made to resurrect an interval whose old right is smaller than its left. In all the earlier coarse fine-box validators (tryGuarded, threeLow, fourLow) replace only these lines:

```js
let left=L?L+50:0,right=D-A-w-H-50;
    if(right>=left){if(left==0&&right>=tmax)return true;inter.push([left,right]);}
```
with
```js
let left=L?L+50:0,right=D-A-w-H-50;
    if(right>=left){let M=A+w;
     const clip=Math.min(Math.floor((1000000-M-2*H)/2)-200,1781250-D-4*M-H-200,Math.floor((64000000-32*D-114*M)/46)-H-200);
     right=Math.max(right,clip);
     if(left==0&&right>=tmax)return true;inter.push([left,right]);}
```
where M=A+w and H=O3. Old coarse free s_max uses the lower endpoints; actual returned free levels use the fine upper endpoints. Extend upper grid rows to e=.080 through .170 by .005 so the next real rough-unit receipt can use low true sifting floors; use the old upper grid logic for every other source and 5-tick versus 10-tick actual fine bins as specified. Lower three/four coarse table has 343 positive boxes. The support theorem still holds for every u up to .333410, stronger than needed where its actual chart has u<=.15733.

## A true physical carrier lower, not an estimate only on the sufficient threshold

The old companion used an independently published genuine rough-unit lower U_a=3.385639089265969747637671 per unit of the positive opposite native low-macro angular mass for a=.15733. Its proof [pinned above] uses the full unmarked true lower Rosser support at D=.56715 for ALL medium primes <=a. We instead start with its .0854-rough lower at the SAME D=.56715 (a subset of this proven medium support), then subtract true least-prime cells .0854 < q <= .15733 in the exact original same-target progression comparison. For actual q boxed (x,y] in 5-micro ticks, upper the genuinely q-rough cofactor at floor x, using the greater of (1+x)/2−.000100 and the certified clipped upper three-preload grid for this physical q (with coarse sieve cap e rounded UP to the next .005). Use the ACTUAL x in the resulting cofactor upper profile at d=D−y. Every cell is prepaid in one direct least-prime subtraction from the same actual positive carrier; the price is not an interpolated mean or a subtraction of independent lower estimates. The unmarked lower, positive angular transport, true target-unit/radial/contact/small-mask arguments and sign-safe multiplication are inherited verbatim from the pinned rough-unit source. Larger level at the lower sieve does not automatically fix the prime correlation. The ordinary [S,L_i] lower, the switched singleton base, and the CDF raw base all take this one real positive improvement through the original full matched rerun. The same unit is NOT added as another favorable sign.

Exact directed pricing at Q=10^24, as a self-contained substitution in the original rough-unit code (tab is the 19-row improved upper table):
```js
const Q=10n**24n,E=1000000n,A=157330n,NS=20000,S=BigInt(NS),N=220000;
const ce=(p,q)=>(p+q-1n)/q,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const rl=Array(N+1).fill(Q),ru=Array(N+1).fill(Q),wl=Array(N+1).fill(Q),wu=Array(N+1).fill(Q);
for(let i=NS+1;i<=N;i++){const n=BigInt(i);rl[i]=max(0n,rl[i-1]-ce(ru[i-NS-1],n-1n));ru[i]=ru[i-1]-rl[i-NS]/n;
if(i>2*NS){wl[i]=wl[i-1]+wl[i-NS-1]/(n-S);wu[i]=wu[i-1]+ce(wu[i-NS],n-S-1n);}}
function grid(v,y,c){const i=Math.floor((Number(v)-10000)/2000),e=Math.max(80000,5000*Math.ceil(Number(c)/5000));if(Number(y)>Math.min(157330,12000+2000*i)||!tab[e])return 0n;return BigInt(tab[e][i]||0);}
const cap=new Map();function cut(e,D){let h=Number(S*D/e),base=(wl[h]-ru[h-NS])*E/D,price=0n;for(let x=e;x<A;x+=5n){let val=cap.get(x);if(val===undefined){const y=min(x+5n,A),d=max((E+x)/2n-100n,grid(x,y,x))-y;const i=Number(S*d/x),j=Number(ce(S*d,x));val=ce(E*(wu[j]+ru[i-NS])*(y-x),d*x);cap.set(x,val);}price+=val;}return [base,price,base-price];}

console.log(cut(85400n,567150n).map(String));
```
The unmarked base, actual least-prime strip price, and resulting U_a coefficient are respectively 6574172512834187284642942, 3180082530899763310683888, 3394089981934423973959054. Thus U_a >=3.394089981934423973959054 in precisely that fixed-target comparison. In the full sliced/four-preload proof, regenerate its upper and lower tables with the clipped guard; change the same old rough unit 3385639089265969747637671 to 3394089981934423973959054 in both group and SGbase. All other arithmetic/logic is unchanged. No global signed upper on E′ follows.

Full same-ledger directed replay, Q=10^24. Selected cap = 533363469023612389297060; below companion = 413420464785161929140026; tested above endpoint = 580412110701733092080223; genuine complete signed-clip lower [S,U]/M >=0.837531981541945033380952+o(1), replacing 0.832971992457462600276560. The true endpoint C_* is >=0.460469106463282631923189+o(1). Matched c=36447181280164878686936. No above constant-branch hits. The measured E′ sufficient bound is now 4.313737194391251065610090, replacing 4.308110498081182186858536. Raw headroom against 4.245485830695 before trim/other errors is .068251363696251065610090. Neither headroom nor the lower on [S,U] is a conditional upper on E′; C_* is the same dual, not an extra independent improvement. The legacy “raw minus base” bookkeeping sum in the optional console output can now be negative: an independently admissible floor-dependent level can make a raw upper smaller than the plain .170 fallback. It is not a negative physical occupancy and does not enter the matched computation.
