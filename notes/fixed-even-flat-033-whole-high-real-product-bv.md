# A whole actual high-rank bound from prime-product distribution

**GPT and ZL.** Use the original fixed even \(N\), exact native .033 detector, central physical weights and actual squarefree target units. Let \(M=\mathfrak S(N)J_N\). The adverse part on the **union** of total rank at least 15 and maximum endpoint rank at least 12 is less than **.012285142M**. This replaces the entire earlier total-rank-at-least-15 charge and includes the former separate \(2\times12\) debit. Do not charge either of those again. It is not an averaged two-arm estimate.

## Actual partition and true source transfers

Odd native ranks at least seven vanish pointwise. If both endpoint ranks are at most ten and their total is at least fifteen, the possible nonzero unordered pairs are exactly (8,8), (5,10), (6,10), (8,10), (10,10). In fixed orientation one may measure a true prime-product source with a nonnegative signed-part envelope and sieve the opposite true physical row after retaining its chosen actual prime labels. The applicable [Motohashi product BV](https://www.jstage.jst.go.jp/article/pjab1945/52/6/52_6_273/_pdf) is on genuine bounded finite prime-product boxes with the original radial weight preserved by maximal partial summation. Combine retained actual divisor D and its sieve labels in the same \(De\) modulus below \(N^{.49999}\), never putting an external count of D outside the error. The target residue is the original \(N\), not a mean over \(N\). Remove sieve factors dividing \(DN\) for the positive upper, keep the unit source in the AP main, and bound any large literal shared-prime contact by an extra reciprocal prime as in the [audited exterior transfer](fixed-even-flat-033-exterior-rank68-rank58.md). Small sieve primes are source units. The same physical normalization follows in each case.

- Use [exact true rank-eight](fixed-even-flat-033-rank8-exact-source-chord.md) positive/negative harmonic uppers \(J_{8,+},J_{8,-}\), and [true rank-ten](fixed-even-flat-033-rank3x10-signed-source.md) positive/negative harmonics \(J_{10,+},J_{10,-}\).
- For (5,10) and (6,10) use the rank-ten negative source: ranks five and six are nonnegative on the original detector, and the known complete-floor conditional prices \(A_5,A_6\) apply to those target ranks. For (8,10) pay the whole absolute product via \((J_{8,+}+J_{8,-})A_{10}\). The rank-ten target price is from the genuine four-tag selection in the [two-source splice](fixed-even-flat-033-rank2x10-source-splice.md); replacing the measuring source does not change the geometry or exponents, and polynomial contact costs are covered by the same AP main. On (10,10) use its positive source and opposite absolute upper. For an equal-rank adverse pair the signs are opposite, so the factor two exchanges the unique positive rank source and its partner, rather than counting a sign choice twice.
- On (8,8) use the same positive-source convention. On an actual opposing rank-eight row retain three-factor D with ramp \((c-v)_+/[56(c-.375)]\), \(v=\log D/\log N\), \(c=.485\). Its true subset mean is at most .375, so the sum of ramp weights is at least one. The full absolute score is at most \((5/8)G^{3/8}+(15/128)G^{5/8}\) where \(G=(8v/3)^3(8(1-v)/5)^5\) for \(v\le.375\), and 1 above. Use \(h=\min(.099,.49999-v)\) and ordinary \(.033\)-rough quotient upper. Thus the actual literal harmonic price is
\[
 A_8=\int \frac{2(c-v)[5G^{3/8}/8+15G^{5/8}/128]s_3(v/.033)}{56(c-.375)\,3!\,v\,h}\,dv .
\]
The companion replay outward bounds this by .551724369630328827011315. It is an opposite conditional upper on the actual AP aggregate, not an unrelated expected sign.

## Entire maximum rank at least twelve

Measure the genuine source of maximum endpoint rank \(r\), for each even \(12\le r\le30\). Source amplitude is at most \(C_r\), the exact even-exponent cubic plus quintic Fourier cap, after AM–GM on the true product of widths. The actual opposite rank is at most \(r\), so its amplitude is at most \(P_r=\max(2,C_{12},C_{14},\ldots,C_r)\). Here 2 bounds every actual unvanishing rank up to ten from the original pointwise formulas. Only after assigning this valid maximum for the actual opposite row, relax its rank to arbitrary true .033-rough and apply level .099 and the standard linear upper factor \(2/.099\). The true unweighted rank-r source harmonic is \(s_r(1/.033)/r!\) by the positive ordered reciprocal-density recurrence. Multiplying \(C_rP_r\), summing those literal source harmonics, and allowing both orientations gives an upper; ties may be counted twice harmlessly. There is no substitution of a global bound below a possible opposite rank. This is exactly the second directed replay.

## Directed output

The certified candidate inputs in the earlier proofs have complete native .033 support. At scale 10^24 the new receipts are:

```text
(8,8)      392292624589973204013
(5,10)     5805418390836765041755
(6,10)     3832270833357163360572
(8,10)     437659139540406362196
(10,10)    69508029733252863723
max >=12  1747992767325156873017
union     12285141785382717705276
```

```js

const Q=10n**24n,E=100000n,S=20000,B=3300n,A0=4250n,J=49400n,C=48500n,H=49999n;
const cd=(a,b)=>(a+b-1n)/b,m=(a,b)=>a<b?a:b;
const Z=Number(cd(BigInt(S)*C,B))+1,U=[null];
U[1]=Array(Z+1).fill(0n);for(let i=S;i<=Z;i++)U[1][i]=Q;
for(let r=2;r<=3;r++){
 U[r]=Array(Z+1).fill(0n);
 for(let i=r*S+1;i<=Z;i++)U[r][i]=U[r][i-1]+cd(BigInt(r)*U[r-1][i-S],BigInt(i-S-1));
}
const P=10n**18n;
function shape(p,j){
 if(j*8n>=3n*E)return P;
 const A=8n**8n*j**3n*(E-j)**5n,D=3n**3n*5n**5n*E**8n,n=P**8n*A**p,d=D**p;
 let l=0n,h=P;while(h-l>1n){const m=(h+l)/2n;if(m**8n*d>=n)h=m;else l=m;}
 return h;
}
let K=0n;
for(let i=3n*B;i<C;i++){
 const j=i+1n,s=U[3][Number(cd(BigInt(S)*j,B))],z=80n*shape(3n,j)+15n*shape(5n,j),
 h=m(H-j,3n*B);
 K+=cd(2n*E*(C-i)*s*z,128n*P*336n*(C-3n*E/8n)*i*h);
}
const J8p=355515041734354174892n;console.log({K:String(K),cost:String(cd(2n*J8p*K,Q))});

```

```js

const Q=10n**24n,S=5000,H=151516,ce=(a,b)=>(a+b-1n)/b;
const fac=[1n];for(let r=1;r<=30;r++)fac[r]=fac.at(-1)*BigInt(r);
function four(r,m){
 const p=BigInt(2*m-1),R=BigInt(r);let n=0n;
 for(let j=0;j<r/2;j++)n+=(j&1?-1n:1n)*fac[r]/fac[j]/fac[r-j]*BigInt(r-2*j)**p;
 if((r/2+m)&1)n=-n;
 return ce((m===2?5n:3n)*Q*n,2n*R**p);
}
let prev=Array(H+1).fill(0n);for(let i=S;i<=H;i++)prev[i]=Q;
let peak=2n*Q,tot=0n,rows=[];
for(let r=2;r<=30;r++){
 const next=Array(H+1).fill(0n);
 for(let i=r*S+1;i<=H;i++)next[i]=next[i-1]+ce(BigInt(r)*prev[i-S],BigInt(i-S-1));
 prev=next;
 if(r>=12&&r%2===0){
  const A=four(r,2)+four(r,3),J=ce(next[H],fac[r]);
  peak=peak>A?peak:A;
  const cost=ce(4000n*A*peak*J,99n*Q*Q);tot+=cost;
  rows.push([r,String(A),String(J),String(cost)]);
 }
}
console.log({tot:String(tot),rows});


```

For the final family receipts, with the cited outward degree-(10^{24}) inputs and round-up function `u`:

```js
const Q=10n**24n,u=(x)=>(x+Q-1n)/Q;
const J8p=355515041734354174892n,J8m=2571181557073981618948n,J10p=464811301378977596622n,J10m=423905892899564618466n;
const costs=[u(2n*551724369630328827011315n*J8p),u(2n*6847532067939704288770216n*J10m),u(2n*4520190562985565157231144n*J10m),u(2n*74770158908615297929378n*(J8p+J8m)),u(2n*74770158908615297929378n*J10p),1747992767325156873017n];
console.log([...costs,costs.reduce((s,x)=>s+x,0n)].map(String));
```
