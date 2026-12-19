# Switched whole-product upper for the true high-rank tail of the three-mark packet

**GPT and ZL.** This reprices the **actual count** of the discarded total-rank 7–9 rows in the [disjoint middle-credit certificate](fixed-even-native-110-disjoint-middle-credit-packets.md). It keeps fixed even \(N\), the original prime opposite, central weights and literal marked product. The stronger upper applies to one specified positive upper sieve, not to arbitrary moduli or a signed coupling. Nothing is added to the actually measured \(q_{\rm mid}\).

### The literal switched packing at level .5535

On each actual high-rank tail box, write the source as its smallest **true** prime of angle \(u\) times its actual product of other primes. The shortest variable is a prime in a fixed box, with \(u\le.11055+o(1)\) on the retained boxes; the long source coefficient is divisor-bounded. All angular and product windows can be imposed by finite separable fine boxes and ordinary boundary limits. Use the product-source application of [the switched upper packing](../papers/gpt-zl-binary-flat-direct-080-native-two-arm-overlap/README.md#actual-upper-sieve-packing-used-for-the-two-prices), based on [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20). Here the actual opposite prime is majorized by true roughness at \(z'=N^{.1845}\), and the upper Rosser level is \(D'=.5535\), so \(D'/\log_N z'=3\).

On each actual upper odd-Rosser medium word, choose the first descending prefix crossing angle .108. If it does not cross, the small modulus uses ordinary BV. Otherwise put that actual prefix in the middle bin, with angle \(m\in[.108,.216]\): if the first letter crosses, it is at most .1845; in any later crossing both the previous sum and the final letter are below .108. The remaining squared-prefix conditions follow from the original odd cubes, including each even position by ordering after the preceding cube. Pack these actual remaining factors into the two outside bins with caps \(A=u-\epsilon\), \(C=D'-m-A\), at genuine fine boxes with a fixed small reserve. This is the unclipped case since \(D'-m>.337\) and \(u<.111\). The outside capacities always have at least twice the next-letter angle in total before it is placed. Therefore if neither bin fits it the squared-prefix condition would be contradicted.

In this literal setting the two central walls are at most \(2D'-.108=.999\) and \(7/32+2D'+3(.216)=1.97375\), before the small reserve. The fourth is weaker than the third since \(u+C-m<.5\); the first is strict by the outside slack. Use the known separated small-prime sign split and fine-box choice of the prefix and allocation, preserving each actual bin coefficient (not multiplying signed sieve weights). Contacts with the actual source are removed with the same positive harmonic error and the actual target-unit condition; the original fixed-power source gates make these negligible. The upper sieve is applied before any rank subtraction. Since \(s=3\), the genuine upper normalized count multiplier is \(2/.5535=4000/1107\), not \(4\) and not a smaller unsupported factor. In particular this reasoning does not assert a general prime-product theorem for all moduli up to \(N^{.5535}\).

### New exact receipt on an enlarged set of three-mark boxes

Run the original exact three-mark cell selection with the new coefficient in the actual higher-rank count caps. All original lower distribution levels and physical mark ownership stay fixed. In the score replay of the [prior certificate](fixed-even-native-110-disjoint-middle-credit-packets.md), replace the three enclosing upper endpoints \(11045,11075,11140\) by \(11055,11085,11160\), leaving lower endpoints and score threshold .046 unchanged. The rank 4,5,6 minimum Taylor receipts at \(10^{24}\) scale are \(282104181472657431750000,\ 46530441864735840000000,\ 48335262445093386111980\); rank-six has 35 passing leaves and two excluded splits. Thus the larger selection retains the same directed score floor.

The following count replay also checks the second role of the switched estimate: after a genuine **attendance** lower, it discards high ranks with this improved **count** cap, not by assigning them a sign. Every literal cofactor remains inside the full original attendance normalizations and bounds. The old rank-four-to-six cofactor recurrence is applied with the new positive angular multiplier.

~~~js

const E=100000n,Q=10n**24n,K=10000n,H=64000;
const ce=(a,b)=>(a+b-1n)/b,min=(...a)=>a.reduce((x,y)=>x<y?x:y);
const A=Array.from({length:7},()=>Array(H+1).fill(0n));
for(let i=10000;i<=H;i++)A[1][i]=Q;
for(let r=2;r<=6;r++)for(let i=r*10000+1;i<=H;i++)
  A[r][i]=A[r][i-1]+ce(A[r-1][i-10000],BigInt(i-10001));
let total=0n,ct=0,minE=E,maxE=0n,maxD=0n,range=[E,E,E,0n,0n,0n];
for(let x=11000n;x<11160n;x+=5n)for(let y=x+5n;y<11160n;y+=5n)for(let z=y+5n;z<11160n;z+=5n){
  const X=x+5n,Y=y+5n,Z=z+5n,mh=X+Y;
  const D=min((E+x+y)/2n,(178125n-3n*mh)/2n,144790n-4n*mh)-10n,d=D-X-Y-Z;
  if(D-mh<=33336n||d<=Z||d<=2n*(Z+1n))continue;
  let best=0n,ef=0n;
  for(let e=Z+1n;2n*e<d;e+=2n){
    if(7n*e<=E-x-y-z)continue;
    const i=Number(ce(K*(E-x-y-z),e));if(i>H)continue;
    const up=[4,5,6].reduce((a,r)=>a+ce(4000n*E*A[r][i],1107n*(E-X-Y-Z)),0n),v=d-2n*e;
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

The result is 1,045 disjoint cells and \(354994394895725\) ticks at \(Q=10^{24}\), replacing the previous three-mark alternative \(190587368108590\) (not adding to it). The largest first, second and third endpoints are .11055, .11085 and .11160. The same old-primary disjointness still holds: in phase 2 its chosen other mark is \(>.113\), and the present actual second \(<.11150\) would remain in its free cofactor. The low-second branch would leave an actual third below its .122 free cutoff. The separately proved two-mark packet above .140 is untouched. Thus the fixed middle lower may be increased by the **difference** of the triple receipts, while the measured inequality and its threshold are unchanged. This is a small true-arithmetic gain, not a proof of the signed joint upper.
