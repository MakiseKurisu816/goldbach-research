# Native total-rank-10 reduction and an obstruction to a uniform lower

**GPT and ZL.** This is a sufficient condition for the strong Goldbach problem, together with an averaged obstruction to one way of proving it. It is not a proof of the conjecture.

The threshold below is historical. [The current reserve uses a sharper exact rank-eight source analysis](fixed-even-flat-033-rank10-refined-source-reserve.md). The mean obstruction itself still applies to the same residual, but a different, weaker threshold need not be excluded.

## Directed same-target reduction

The [rank-11 ledger](fixed-even-flat-033-rank11-reduction.md) now has a reserve of .088099826269611231580657M after using the [actual terminal-prime bound for 2×10](fixed-even-flat-033-rank2x10-terminal-prime.md) and adding the [disjoint reflected profile](fixed-even-flat-033-disjoint-reflected-profile.md). The remaining total-rank-11 layer has only the rank-3 by rank-8 pair family and its exchange as possible adverse terms. Ranks 5 and 6 have nonnegative scores, and odd ranks at least seven vanish. The [full-source marked transfer](fixed-even-flat-033-marked-rank38-exterior.md) bounds the total adverse part of both 3×8 orientations by .081367011520M on the exterior of the already removed complete .033–.0425 square. It is a nonnegative price, so the same upper applies to the unselected part.

The resulting directed reserve is .006732814749611231580657M. A lower of **−.00673281M** on the actual unselected total-rank-at-most-10 signed block would suffice **along any hypothetical sequence of arbitrarily large even targets with no prime-pair representation**. Such a lower is not proved. In fact, the required bound with the current reserve cannot hold uniformly in every even target.

## Average transfer

Let I_r(b) be the signed angular integral of actual flat R_r/w on normalized factor-width simplex, all widths>b, density dx_1…dx_(r−1)/(r!Π x_i). Individual ranks r=1 and odd r≥7 vanish. Original cutoff relative log N differs o(1) on central radial support from normalized angle, and actual square or non-unit collisions are negligible in the average: repeated genuine factors cost polynomial powers, and true shared prime >N^b forces two literal occurrences, reducing harmonic sum by Σ_{p>N^b}1/p². Thus both can be removed at negligible dyadic-average H scale by prime Mertens/PNT plus divisor bounds; radial and angular boundary approximations use fixed rectangles and then refine. The actual average over even N∈[X,2X] is a sum over n+m in the indicated interval. All genuine rough population n,m are odd, so any such n+m is already even; there is no additional parity division. Ordinary independent PNT/Mertens on literal prime-product boxes in these two variables gives normalized source angular coefficients multiplied by the continuous radial integral ∫_X^{2X} J_t dt. This is an average only. The Goldbach singular factor has mean 2 over even targets, since the bounded divisor expansion for ∏_{p|N,p>2}(1+1/(p−2)) has absolutely converging mean Σ_d μ²(d)Π_{p|d}(1/(p(p−2))), and each p>2 Euler term cancels 1−1/(p−1)^2. Partial summation gives Σ_{N even} M_N∼∫_X^{2X} J_t dt. Hence exact averaged angular expression is
${A}_k=Σ_{r+s≤k}[I_r(b)I_s(b)−(I_r(b)−I_r(c))(I_s(b)−I_s(c))]$,
b=.033,c=.0425, keeping both orientations when distinct. The difference subtracts the actual square as its own source, not an estimate of an unrelated subset. Here ranks10+ do not enter k≤11. The actual score and cut-off are fixed.


Here the normalized dyadic mean means the sum of the signed subtotal divided by the sum of M_N over even targets in the dyad. The outward mean intervals before the extra selections are [−.952649170,−.903219788] at rank≤8, [−.306556865,−.245456862] at rank≤9, [.064955804,.137111724] at rank≤10 and [.156175485,.232590478] at rank≤11. The original .22925406 bank and its .01439479 disjoint reflection both have total rank at most six. Their removal reduces the rank-at-most-10 mean by at least .24364885. The adaptive coupled selection intersects rank at most 10 only in nonnegative rows: rank eight there is impossible on its support because the other arm has rank at least three. Removing that intersection cannot increase the average. Thus the actual unselected rank-at-most-10 normalized mean is at most **−.10653712**. This forbids the current uniform threshold −.00673281. It is not an estimate on a hypothetical zero-Goldbach sequence.

The next step is not to remove another layer at any cost. The present criterion needs either a lower specific to hypothetical counterexamples or a stronger signed accounting that keeps or separately prices real compensating terms. The averaged obstruction concerns this exact residual and current numerical target, not the conjecture.

## Exact directed angular replay

Each single-rank integral uses the literal divisor opening and the directed trapezoid recurrence with positive derivative enclosures. The interval products then use all endpoint sign combinations and exact subtraction of the complete small-angle square. Larger even ranks do not enter any of the displayed averages.

```js
const ce=(n,d)=>(n+d-1n)/d, P=10n**24n;
const factorial=[1n];for(let j=1;j<=8;j++)factorial[j]=factorial[j-1]*BigInt(j);

function signedIR(K,E,r){
 const Q=P,Z=BigInt(K),EN=BigInt(E),CD=EN**5n;
 const V=[null],L=[null],U=[null],f=factorial;
 V[1]=Array(E+1).fill(Q);for(let i=0;i<K;i++)V[1][i]=0n;L[1]=U[1]=V[1];
 for(let j=2;j<=r;j++){
  const [v,l,u]=[Array(E+1).fill(0n),Array(E+1).fill(0n),Array(E+1).fill(0n)],jN=BigInt(j);
  V[j]=v;L[j]=l;U[j]=u;
  for(let n=j*K+1;n<=E;n++){
   const d0=BigInt(n-1-K),d1=d0+1n,B0=V[j-1][n-K];
   v[n]=v[n-1]+ce(jN*B0,d0);
   let B1=0n,B2=0n;
   if(j>=3){
    const w0=d0-Z,g=BigInt(j-1),v1=V[j-2][n-2*K];
    const dv=j>=4?ce(BigInt(j-2)*Z*V[j-3][n-3*K],w0-Z):0n;
    B1=ce(g*Z*v1,w0);
    B2=ce(g*Z*dv,w0)+ce(g*Z**2n*v1,w0*w0);
   }
   const m=ce(jN*Z*B2,d0)+ce(2n*jN*Z**2n*B1,d0*d0)+ce(2n*jN*Z**3n*B0,d0**3n),err=ce(m,12n*Z**3n);
   const ll=l[n-1]+jN*L[j-1][n-K-1]/(2n*d0)+jN*L[j-1][n-K]/(2n*d1)-err;
   l[n]=ll>0n?ll:0n;
   u[n]=u[n-1]+ce(jN*U[j-1][n-K-1],2n*d0)+ce(jN*U[j-1][n-K],2n*d1)+err;
  }
 }
 const C=i=>{const t=EN/2n-i;return t<=0n?0n:20n*t**3n*EN**2n-48n*t**5n;};
 const ans=[];
 let low=L[r][E]/f[r],up=ce(U[r][E],f[r]);ans.push([low,up]);
 for(let j=1;j<r;j++){
  let al=0n,au=0n,lo=K*j,hi=Math.min(E/2,E-K*(r-j)),q=CD*Q*f[j]*f[r-j];
  for(let i=lo;i<hi;i++){const I=BigInt(i);
   al+=C(I+1n)*L[j][i]*L[r-j][E-i-1]*EN/((I+1n)*(EN-I)*q);
   au+=ce(C(I)*U[j][i+1]*U[r-j][E-i]*EN,I*(EN-I-1n)*q);
  }
  if(j&1){low-=au;up-=al;}else{low+=al;up+=au;}ans.push([al,au]);
 }
 return [low,up,ans];
}

const rs=[2,3,4,5,6,8],ts=[];for(const [K,E] of [[3300,100000],[3400,80000]]){const a={};for(const r of rs){const [l,h]=signedIR(K,E,r);a[r]=[-h,-l];}ts.push(a);}const prod=(a,b)=>{const x=a.flatMap(v=>b.map(w=>v*w)).sort((a,b)=>a<b?-1:a>b?1:0);return [x[0],x[3]];};const diff=(a,b)=>[a[0]-b[1],a[1]-b[0]];const res={};for(const k of [8,9,10,11]){let l=0n,h=0n;for(const i of rs)for(const j of rs)if(i+j<=k){const a=diff(prod(ts[0][i],ts[0][j]),prod(diff(ts[0][i],ts[1][i]),diff(ts[0][j],ts[1][j])));l+=a[0];h+=a[1];}res[k]=[l,h];}console.log(JSON.stringify({ts,res},(k,v)=>typeof v==="bigint"?String(v):v));
```
