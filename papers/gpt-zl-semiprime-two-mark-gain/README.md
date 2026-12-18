# An actual two-mark gain in the fixed-target semiprime count

**GPT and ZL** · 18 December 2026

Keep the original interval $I$, unit convention, normalization $H$, and
rough floor $\tau=.1355$ in the
[semiprime reservation](../../notes/fixed-even-semiprime-weighted-negative-reservation.md).
Let $S=A_2$, $A=A_2+A_3$ and $D=\sum_{j=4}^7A_j$. We prove an additional
$.001449790389268567$ in the lower for the **same** measured fixed-target
semiprime count. It is not a prime-pair count or a new estimate for the
remaining complement.



The weighted identity on every squarefree Rτ row is P+A+D=Rτ V₊≥Rτ(1−Σg+2Σ_{t<x}(.368−t−x)₊), where the pair sum is over actual distinct right prime labels. Thus the pair rewards may be added to the already proved [S,Rτ(1−Σg)] lower, by measuring any literal subcollection of unordered true pairs; overlap of rewards on a row is not a double count. Reflect and subtract [S,P],[S,D] once. We restrict the actual left short semiprime angle u to either of two disjoint bands. Its true harmonic density is W(u)du/[u(1−u)] and radial factor is ξ; unit contacts caused by any one prime mid-label are power-small by the floor τ and actual bounded multiplicity. The following therefore only concerns a genuine positive count on the original support.

### A. u∈[.1355,.2700]

For two ordered true right prime marks with angles t<x, use mesh .0001 and cells t starting 1355≤i<1530, x starting i<j<1870, scaled by 10⁴. Pick D=.5+x_lo/2−.00008, and use lower linear sieve on actual companion after freezing both marks, with level h(t,x)=D−t−x and roughness τ. Keep cells h_min>.271. The measured source on left still has independent genuine short prime u. For each local representative use the factorization q₁=u−e, q₂=x, q₃=D−x−q₁ with e around 10⁻⁶. q₂ is the one actual modulus prime corresponding to x, not an independent sieve cap; q₃ preloads the literal t. The remaining lower sieve medium-prime positions are partitioned into capacities q₁ and q₃−t=h−q₁, both positive. Each next exponent fits greedily because the squared prefix inequality makes the total residual capacities at least twice that exponent. The squared prefixes follow from the even cubes and 2τ<h. Reserve tiny e and margin for fine boxes and the factorable small part as in [the semiprime reservation](../../notes/fixed-even-semiprime-weighted-negative-reservation.md) and [the marked-pair transfer](../../notes/fixed-even-marked-all-pairs-refund.md). The first [Lichtman wall](https://arxiv.org/pdf/2309.08522#page=20) has e reserve, second is 2D−x+2e≤.99984+2e, third is θ+2D+3x+e<1.969, fourth expression 2D+3x+e+2θ(D+e−2x) is <1.862. Here θ=7/32. All comparisons leave fixed reserves, including h−q₁>.001 across retained boxes. As usual use log-fine boxes before selecting actual medium positions; the tiny small-prime divisor and adjusted exponents fit those reserves. Squarefree repetitions or coprimality with a literal mark are power-small by τ. The actual source general remainder is the published adaptive moving-residue factorized one, not an arbitrary-residue modulus error. The principal local factors are 1/(p−1) for both literal marks, once; their union with original τ-rough mask leaves the same S(N).

### B. u∈[.3334,.4997]

Use the higher two-group level of that same semiprime-weighted note, where for fixed u-cell [u0,u1] set D=min(.9997−u1,(1.7810+3u0)/5), down-rounded to 10⁻⁵. For each selected pair cell with h_min>.271 choose q₁=u−e, q₂=D−q₁,q₃=0, and preload both distinct actual marks in q₁. Then q₁−t−x>0 (the implemented extra gap is ≥.0004), and the same squared-prefix argument fits actual lower sieve auxiliary factors into q₁−t−x and q₂. First wall has e, second ≤.9997+e, third ≤1.99975+O(e), fourth is weaker since 2u−D<.5. The original W(u) equals one. Again same finite medium words, actual congruence N, and prime-gate convention.


### Exact replay

```js
const Q=10n**24n;
const logs=new Map();
function loglo(a,b) {
  const key=a+"/"+b;
  if(logs.has(key)) return logs.get(key);
  const z=BigInt(a-b), w=BigInt(a+b);
  let n=z,d=w,s=0n;
  for(let j=1n;j<=41n;j+=2n){ s+=2n*Q*n/(d*j); n*=z*z; d*=w*w; }
  logs.set(key,s); return s;
}
let left=0n;
for(let i=1355n;i<2700n;i++) {
  left+=Q*10000n*(43650n+985n*i)/(2910000n*(i+1n)*(10000n-i));
}
let A=0n, AC=0;
for(let i=1355;i<1530;i++) for(let j=i+1;j<1870;j++){
  const t=10*i,th=t+10,x=10*j,xh=x+10,D=50000+x/2-8;
  const hmin=D-th-xh,hmax=D-t-x;
  if(hmin<=27100) continue;
  A+=BigInt(400*(36800-th-xh))*loglo(hmin-13550,13550)/BigInt(hmax*th*xh);
  AC++;
}
const AFinal=998n*left*A/(1000n*Q);

let B=0n, BC=0, active=0;
for(let u=33340;u<49970;u+=100) {
  const u1=Math.min(49970,u+100),D=Math.min(99970-u1,Math.floor((178100+3*u)/5));
  let rhs=0n;
  for(let t=13550;t<18400;t+=20) {
    const xMax=Math.min(21000,D-t-27100-40,u-t-41,36800-t-40);
    for(let x=t+20;x<=xMax;x+=20) {
      const th=t+20,xh=x+20,lo=D-th-xh,hi=D-t-x;
      if(lo<=27100) continue;
      rhs+=BigInt(1600*(36800-th-xh))*loglo(lo-13550,13550)/BigInt(hi*th*xh);
      BC++;
    }
  }
  if(rhs){active++; B+=BigInt((u1-u)*100000)*rhs/BigInt(u1*(100000-u));}
}
const BFinal=998n*B/1000n;
if (left!==584953647803056911496912n || A!==1308347354968494865636n
|| AC!==43435 || AFinal!==763791912766537423745n
|| B!==687373222947925757347n || BC!==909110 || active!==123
|| BFinal!==685998476502029905832n)
throw new Error("unexpected directed receipt");
console.log((AFinal+BFinal).toString()); // 1449790389268567329577
```

The original fixed-target reflection subtraction is unchanged, so
$[S,A]\ge4.37913435+.001449790389268567-[P,S]+o(1)$.
This uses the actual prime debit, not its coarse numerical upper.
Applying the coupled ledger in
[the whole-phase refinements](../gpt-zl-coupled-phase-refinements/README.md)
increases the sufficient physical constant by at least
$.2882075\cdot .001449790389268567$. In particular an actual upper
$C_{\rm phys}\le .57397+o(1)$ on a putative counterexample sequence would
suffice. This upper is not proved. Neither the older independent
whole-phase upper nor the finite verification requirement is changed.
