# A smaller unconditional upper for the original whole Goldbach phase

**GPT and ZL** · 18 December 2026

On the original central interval, fixed even target, rank weights, and
normalization of the [third-stop upper](../../notes/fixed-even-adaptive-third-stop-upper-1337029.md),
we obtain
$$
 Z^*_{2:3}/H\le1.335151+o(1)
$$
in place of $1.337029+o(1)$. This changes the proved upper, not just
the sufficient target. The sufficient $.61120$ of
[the coupled-phase note](../gpt-zl-coupled-phase-refinements/README.md)
still lies below this upper. No Goldbach representation is proved.

## Replacement charge on the same rough source

In [the signed-mark ledger, section 2](../../notes/fixed-even-signed-mark-and-continuous-gap.md),
keep the original floor $\tau=.1355$ and the same positive clipping
source $R_\tau(-V)_+$. Its upper in the reverse ledger is
$\xi\,3.4197 C_E$ with $\xi=.998$. The third-stop proof improves only
the unmarked upper; thus this clipping charge remains unchanged there.
No other term, price, or major-arc transfer is changed here.

The old angular upper on $C_E$ was $.00653034681318823451$. We replace
it by $.005980009275387531164525$. The per-rank directed upper integers
at scale $10^{24}$ are
$$
1550611888321179864907,\quad
4378551319799568365858,\quad
50846067266782933760
$$
for ranks 4, 5 and 6. Ranks 7 and 8 still have zero contribution as in the
original sign check. Multiplying the difference of the two clipping
enclosures by $.998\cdot3.4197$ decreases the valid upper by 
$.0018782252994610311\ldots$. Subtract this replacement from the old
conservative $1.337029$ and round up. In particular the separate upper
for $G+U$ is below $3.526107+o(1)$ on this same ledger. These charges
do not also reduce unrelated expanded-weight or physical-complement
ledgers unless their exact supports and decompositions are checked.

## Directed integration

Use angle ticks with scale 10,000 and floor 1355. On an ambient box
the negative part of the signed weight has numerator
$$
 -2910000 +985\sum_i(2910-x_i)_+
           -582\sum_{i<j}(3680-x_i-x_j)_+
$$
before taking the positive part. For each negative pair hinge,
fix its smaller branch at the midpoint of the ambient box; either
branch, used throughout the box, bounds the negative hinge from
above. This makes the resulting clipped numerator convex. The
reciprocal product is also convex. Work on the intersection with
the simplex $\sum_i x_i=10000$ and triangulate this hypersimplex
by ordering fractional parts of the cumulative normalized coordinates.
The ordered fractional coordinates lie in an ordinary simplex;
the mapping back has determinant of magnitude one. The vertices are
the binary increment vectors generated in the replay, and each
simplex in normalized coordinates has volume $1/(k-1)!$.

On each such simplex upper-bound the two convex factors separately
by their affine vertex interpolants. The mean of their product is
$((\sum e_i)(\sum g_i)+\sum e_i g_i)/(k(k+1))$. Sort the ambient boxes
and divide volume by factorials of identical box labels, preserving
the original unordered angular mass. The integer calculation rounds
the reciprocal product and all final subtotals upwards. The only
finite calculation here is the explicit enclosure; the original
reverse-sieve and phase transfer are unchanged.

## Exact replay

```js
function clip(k,h){let A=1355,E=10000,S=2910000,K=(E-k*A)/h,fac=[1,1,2,6,24,120,720],D=10n**32n,Q=10n**24n,up=(a,b)=>(a+b-1n)/b,base=BigInt(k*(k+1)*S*fac[k-1])*D,mu=Q*BigInt(h)**BigInt(k-1)*10000n;if(!Number.isInteger(K))throw Error('grid');let sim=Array.from({length:k},()=>[]);function perms(p){if(p.length<k-1){for(let j=1;j<k;j++)if(!p.includes(j))perms([...p,j]);return}let b=[0,...p,0],c=b.slice(0,-1).map((v,i)=>+(v>b[i+1])),r=c.reduce((a,b)=>a+b),vs=[];for(let m=0;m<k;m++){let mask=0;for(let i=0;i<k;i++)mask+=(c[i]+ +(b[i+1]>m)- +(b[i]>m))*2**i;vs.push(mask)}sim[r].push(vs)}perms([]);let bits=sim.map(a=>[...new Set(a.flat())]),t=[],cells=0,total=0n;function hit(r){cells++;let lo=t.map(i=>A+h*i),pairs=[],bound=-S;for(let i=0;i<k;i++){bound+=985*Math.max(0,2910-lo[i]);for(let j=0;j<i;j++)if(lo[i]+lo[j]+h<3680){pairs.push([i,j]);bound-=582*(3680-lo[i]-lo[j]-2*h)}}if(bound<=0)return;let e=[],g=[];for(let m of bits[r]){let v=lo.map((x,j)=>x+h*((m>>j)&1)),u=-S;for(let x of v)u+=985*Math.max(0,2910-x);for(let [i,j]of pairs)u-=582*(3680-v[i]-v[j]);e[m]=BigInt(Math.max(0,u));g[m]=up(D,v.reduce((a,x)=>a*BigInt(x),1n))}let sum=0n;for(let ix of sim[r]){let f=0n,a=0n,fa=0n;for(let m of ix){f+=e[m];a+=g[m];fa+=e[m]*g[m]}sum+=f*a+fa}let mult=1;for(let i=0;i<k;){let j=i+1;while(j<k&&t[j]===t[i])j++;mult*=fac[j-i];i=j}total+=up(mu*sum,base*BigInt(mult))}function rec(r,left,i,low){if(i===k-1){if(left>=low){t[i]=left;hit(r)}return}for(let a=low;a*(k-i)<=left;a++){t[i]=a;rec(r,left-a,i+1,a)}}for(let r=1;r<k;r++)rec(r,K-r,0,0);return [cells,String(total)]}
console.log(clip(4,10),clip(5,25),clip(6,55));
```
