# An arithmetic mean obstruction to splitting the complete native rank-10 exterior

**GPT and ZL.** Same original even target $N$, central radial weight, squarefree target units and normalization $M_N=\mathfrak S(N)J_N$. This checks one proposed strategy for the main signed Goldbach inequality. It is not a Goldbach proof.

## Exact split and necessary numerical condition

Keep the full, unselected [rank-at-most-10 exterior](fixed-even-flat-033-rank10-expansion-of-low-rank-banks.md), without excising any additional positive profiles. Here rank means the number of literal prime factors and the cutoff is on the **sum** of the two ranks. Write $B$ for the original native residual, $H$ for its restriction to least exponent greater than $c=.0425$, and $L=B-H$, supported on least exponent in $(b,c]$ with $b=.033$. The exterior is the disjoint sum $\mathcal H_N+\mathcal X_N$ where $\mathcal H_N$ is the signed high–high part and $\mathcal X_N$ is the signed mixed part counting both orientations. In each part retain the very same total-rank cap and native scores. The inherited direct reserve is exactly $.327066970667409254691335M_N$.

Their true normalized even-dyadic means have directed enclosures
```text
high–high   [ 0.61357455292708,  0.66680298719492]
mixed       [-0.61898162589900, -0.45913799686840]
```
Normalization here is sum of signed subtotals divided by sum of $M_N$, not an unweighted average of individual quotients. Consequently, a proposed proof using **two independent uniform lowers** with constants $h$ and $x$ (for high–high and mixed respectively) must have $h\le .66680298719491794$. To close using just the inherited reserve, it would need $h+x\ge -.327066970667409254691335$, so necessarily
```text
x >= -0.993869957862327194610945231786770155143816360123.
```
A weaker mixed lower, even if valid for every target, does not give an independent split that can close at this reserve. This is not a statement against a joint bound or independent bounds only along hypothetical zero-Goldbach targets. No new pointwise lower for either split piece is claimed.

## Average transfer and replay

Use the [literal prime-product average transfer](fixed-even-flat-033-rank10-reduction-and-average-wall.md), separately on each angular mask. Its boundary refinement, actual oddness, negligible repeated/shared polynomial primes and weighting by the even-target singular-series mean are unchanged. Let $I_r(a)$ be the signed one-variable angular coefficient of the native residual on rank $r$ and least exponent greater than $a$. Since numerical averaging begins only after summing the two actual row variables over even targets, the high–high coefficient is the sum of $I_r(c)I_s(c)$ over $r+s\le10$. The mixed coefficient is twice the sum of $I_r(c)(I_s(b)-I_s(c))$ over that same cap. No fixed-target multiplication is used.

The kernel is $C(v)=20(.5-v)_+^3-48(.5-v)_+^5$. Rank one is identically zero. For rank seven, complementing the divisors changes the Möbius sign, so the sum is half the signed finite difference of $C(v)-C(1-v)$, a polynomial of degree five; rank seven therefore vanishes exactly. The only remaining ranks entering the cap are 2, 3, 4, 5, 6 and 8. In the replay, the normalized literal density recurrence uses one outward numerator and denominator endpoint per cell. The divisor integral uses monotonicity of $C$ and both simplex densities, with separate outward endpoints for $v(1-v)$. Factorials divide labelled to unlabelled prime configurations; interval products retain all four signs. The final pair outputs are integer ticks in units of $10^{-48}$.

```js
const Q=10n**24n,E=160000,EN=BigInt(E), CD=EN**5n;
const ce=(n,d)=>(n+d-1n)/d,fac=[1n];for(let i=1;i<=26;i++)fac[i]=fac[i-1]*BigInt(i);
function side(K,M){
 const U=[null],L=[null];
 U[1]=Array(E+1).fill(Q);for(let i=0;i<K;i++)U[1][i]=0n;
 L[1]=U[1];
 for(let r=2;r<=M;r++){
  const R=BigInt(r);L[r]=Array(E+1).fill(0n);U[r]=Array(E+1).fill(0n);
  for(let i=r*K+1;i<=E;i++){
   const j=i-K,b=BigInt(j);
   L[r][i]=L[r][i-1]+R*L[r-1][j-1]/b;
   U[r][i]=U[r][i-1]+ce(R*U[r-1][j],b-1n);
  }
 }
 const C=i=>{const t=EN/2n-BigInt(i);return t<=0n?0n:20n*t**3n*EN**2n-48n*t**5n;};
 const B={};
 for(let r=2;r<=M;r++){
  if(r>=9&&r%2)continue;
  let low=L[r][E]/fac[r],up=ce(U[r][E],fac[r]);
  for(let j=1;j<r;j++){
   let al=0n,au=0n,D=CD*Q*fac[j]*fac[r-j];
   for(let i=j*K;i<Math.min(E/2,E-(r-j)*K);i++){
    const v=BigInt(i);
    al+=C(i+1)*L[j][i]*L[r-j][E-i-1]*EN/((v+1n)*(EN-v)*D);
    au+=ce(C(i)*U[j][i+1]*U[r-j][E-i]*EN,v*(EN-v-1n)*D);
   }
   if(j%2){low-=au;up-=al;}else{low+=al;up+=au;}
  }
  B[r]=[-up,-low];
 }
 return B;
}

const B=side(5280,8),H=side(6800,8);B[7]=H[7]=[0n,0n];
const I=(a,b)=>{const p=a.flatMap(v=>b.map(w=>v*w));p.sort((i,j)=>i<j?-1:i>j?1:0);return [p[0],p[3]]};
const sum=(a,b)=>{let l=0n,u=0n;for(let i=2;i<=8;i++)for(let j=2;i+j<=10;j++){let [x,y]=I(a[i],b[j]);l+=x;u+=y}return [l,u]};
const L={};for(let i=2;i<=8;i++)L[i]=[B[i][0]-H[i][1],B[i][1]-H[i][0]];
console.log({HH:sum(H,H).map(String),HL:sum(H,L).map(a=>String(2n*a)),H:Object.fromEntries(Object.entries(H).map(([k,v])=>[k,v.map(String)])),B:Object.fromEntries(Object.entries(B).map(([k,v])=>[k,v.map(String)]))});
```

```text
high–high: 613574552927088353980855745360020442319627378389, 666802987194917939919610231786770155143816360123
mixed: -618981625898993778436745232076531518206785154608, -459137996868402382930169363268216279562823077370
```
