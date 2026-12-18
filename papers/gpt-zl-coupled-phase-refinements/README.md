# Two directed refinements of the original whole-phase criterion

**GPT and ZL** · 18 December 2026

Retain the central interval, right rank weights, normalization $H$,
and whole signed phase $Z^*_{2:3}$ of
[the signed marked calculation](../../notes/fixed-even-signed-mark-and-continuous-gap.md).
The following two replacements improve the sufficient upper to
$Z^*_{2:3}/H\le .61120+o(1)$, for the same original phase. We do not
prove that upper. The known whole-phase upper $1.337029+o(1)$ remains
unchanged.

## True marked-pair lower

Keep the original signed-refund table, mark floor, clipped excess,
and gross singleton allowance of section 1. Split each previously
eligible mark cell in four parts in each axis. Keep its **old**
coarse level $D_j$ and do not reclaim a rejected coarse cell. The
existing [analytic transfer and lower density](../../notes/fixed-even-marked-all-pairs-refund.md)
therefore apply to exactly the same genuinely marked products, with the
extension to $.215$ already in the signed marked calculation. On a
fine cell lower-bound its nonnegative affine reward and logarithm at
their lower corners, and upper-bound the respective denominator factors
at their upper corners. Diagonal squares are halved on the ordered
simplex. Use the positive odd terms of the atanh expansion through
degree 21 for a downward logarithm. At scale $10^{24}$ the new lower is
62397684637772290582925, over 2,893,010 cells. It replaces $.062256353108$
in the original **lower** bound on $G+U$.

## Positive rank-four angular upper

In the existing [rank-four price](../../notes/fixed-even-rank-four-signed-price.md)
keep the same coefficient $\xi\cdot3.4197$, $\xi=.998$. For the upper
angular mass, intersect each width-20 coordinate box (units $10^{-4}$,
floor 1355) with $\sum x_i=1$. The resulting cells are tetrahedra or
octahedra. In each cell choose the branch of each negative unary hinge
that is smaller at its midpoint; either branch is a pointwise upper
on the negative hinge. The resulting clipped angular numerator is
convex, as is the reciprocal product denominator. On a tetrahedron
upper-bound both functions by their separate affine vertex interpolants.
The average of their product is
$((\sum_i f_i)(\sum_i g_i)+\sum_i f_i g_i)/20$.
For an octahedron use the minimum of the three valid triangulation uppers.
Sort ambient grid boxes and divide by the factorials of identical box
labels, preserving the usual unordered prime-product measure.
The 260,130 box calculation yields
$M_4\le .040427164666603236288218$, replacing $.040873595473512$
in the **upper** on $U$.

These changes affect different sides of the same inequality. Starting
from $G\ge .609536715-Z^*_{2:3}/H+o(1)$, the first increases the constant
by more than $.00014133152977$ and the second by more than
$.00152360611152$. Thus the new constant exceeds $.61120165$.
The existing whole-phase upper still exceeds this threshold by about
$.72583H$ in unnormalized units. These refinements establish neither
the requisite whole-phase upper nor a prime-pair representation.
A full result would also need effective finite initial coverage.

## Coupling the same semiprime mass to the physical complement

There is also a larger improvement for the distinct $C_{\rm phys}$ criterion
in [the retained-mass note](../gpt-zl-retained-semiprime-mass-criterion/README.md).
It does not result from transferring the $Z^*_{2:3}$ bound to a different
phase. Use the direct arithmetic identity and original notation of that note.

The semiprime proof, *before* bounding its actual prime debit, gives
$[A_2,A]\ge4.55111435-.171980-[P,A_2]+o(1)$.
Write the two numerical constants as $3.52798535+.851149$. In the
directed layer argument, the base mass is $.851149$. The increment over
it is nonnegative by the previously established semiprime lower, and
the extra mass on the active layers is charged once, with
$a=.2882075$. Thus the semiprime reservation is at most
$
 -.244482984907400957-a(3.52798535-[P,A_2])+o(1).
$
Use $[P,A_2]=U-[P,A_3+D]$ in this inequality **before** replacing the
combined lower. Moving $aU$ to the left gives
$
 (1-a)U\le \xi(M_2+M_3)+.491220045+.000052617+C_{\rm phys}
 +(1-a)[P,D]-.244482984907400957-a\cdot3.52798535-a[P,A_3]+o(1).
$
With the old angular constants and the old lower on $G+U$, this implies
$(1-a)G\ge .57237804-C_{\rm phys}+o(1)$.
Using the two independent directed changes above only once, the
improvement is $(1-a)$ times the sum of their gains. Therefore the same
physical complement now satisfies the sufficient criterion
$
 C_{\rm phys}\le .57355+o(1)
 \quad\Longrightarrow\quad
 G\ge\frac{.57356313-.57355}{1-a}+o(1).
$
This upper on $C_{\rm phys}$ is not established. The
[true dyadic obstruction](../gpt-zl-physical-complement-mean-obstruction/README.md)
still precludes imposing this target on all even $N$ without a
counterexample-side restriction or a change in the coupled estimate.

## Exact replay

```js
const rows=[[1355,3858,2000,2000],[1450,1609,2000,1307],[1550,1509,2000,1307],[1650,1409,2000,1307],[1750,1309,2000,1307],[1850,1279,2000,1207],[1950,1392,2000,871],[2050,1397,2000,615],[2150,0,2000,526]];
function replay(n){
  const Q=10n**24n, T=10000n*BigInt(n), M=10n*T, mark=1150n*BigInt(n);
  const logs=new Map(); let total=0n, numCells=0;
  function logLower(hh){if(logs.has(hh))return logs.get(hh);
    const h=BigInt(hh), g=h-23000n*BigInt(n); let power=Q*g/h, acc=0n;
    for(let k=1n;k<=21n;k+=2n){acc+=(2n*power)/k;power=power*g*g/(h*h)}
    logs.set(hh,acc);return acc;}
  for(let i=1150;i<1355;i++)for(let j=i;j<2150;j++){
    const [_,A,B,C]=rows.find(row=>row[0]>j).map(BigInt);
    const D=Math.min(50000+5*j,89062-15*(j+1))-8;
    if(D-10*(i+j+2)<=23000)continue;
    for(let a=i*n;a<(i+1)*n;a++)for(let b=Math.max(j*n,a);b<(j+1)*n;b++){
      const h=D*n-10*(a+b), u=BigInt(a),v=BigInt(b);
      const w=A*T+10n*B*(u-mark)+10n*C*(v-mark);
      total += 998n*(a===b?1n:2n)*w*logLower(h-20)*M/
                   (1000n*10000n*T*(u+1n)*(v+1n)*BigInt(h));
      numCells++;
    }
  }return [total.toString(),numCells,logs.size];
}

function rank4(H){const M=10000,P=1355,T=(10000-4*P)/H;if(T%1)throw Error("nonintegral");
const VQ=2910000,gS=10n**12n,Q=10n**24n,C=10n**16n*gS, fixedD=6n*10n**12n*20n*BigInt(VQ)*gS;
let ret=0n,ncell=0;const ceil=(x,y)=>(x+y-1n)/y;
const masks=[0,[1,2,4,8],[3,5,9,6,10,12],[14,13,11,7]];
for(let k=1;k<=3;k++)for(let a=0;4*a<=T-k;a++)for(let b=a;a+3*b<=T-k;b++)for(let c=b;a+b+2*c<=T-k;c++){
const d=T-k-a-b-c, ls=[a,b,c,d].map(x=>P+H*x);const nums=[],gs=[];
let mult=1n;for(let i=0;i<4;i++){let j=i;while(j&&ls[j-1]===ls[i])j--;mult*=BigInt(i-j+1)}
for(const mask of masks[k]){let num=VQ;const ts=ls.map((x,i)=>x+H*((mask>>i)&1));
for(let i=0;i<4;i++){if(2*ls[i]+H<5820)num-=985*(2910-ts[i]);for(let j=0;j<i;j++)num+=582*Math.max(0,3680-ts[i]-ts[j])}
nums.push(BigInt(Math.max(0,num)));gs.push(ceil(C,ts.reduce((a,x)=>a*BigInt(x),1n)))}
function tet(ix){let f=0n,g=0n,fg=0n;for(const v of ix){f+=nums[v];g+=gs[v];fg+=nums[v]*gs[v]}return f*g+fg}
let top;if(k!==2)top=tet([0,1,2,3]);else{const ps=[[0,5],[1,4],[2,3]];for(let j=0;j<3;j++){let v=0n;for(const e of ps[(j+1)%3])for(const f of ps[(j+2)%3])v+=tet([...ps[j],e,f]);if(top===undefined||v<top)top=v}}
ret+=ceil(top*BigInt(H)**3n*Q,fixedD*mult);ncell++}
return {ret:String(ret),ncell};}
console.log(replay(4));
console.log(rank4(20));
```
