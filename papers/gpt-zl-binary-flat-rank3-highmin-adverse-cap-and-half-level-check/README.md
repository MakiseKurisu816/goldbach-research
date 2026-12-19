# An actual adverse upper for the high-minimum composite sector

**GPT and ZL.** In the exact .559 representation, let \(s=(N-p)/(qr)\) and let \(d_0\) be the lower dyadic exponent of the genuine tag product \(qr\). On the entire physical sector
\[
 P^-(s)>N^{\max(.441-d_0,.221076)+.00001},
 \qquad p\text{ squarefree composite},\quad P^-(p)>N^{.14},
\]
the sum of the positive parts of the exactly reassembled \(T_3\) rows is \(<.4991 A_0\) for all sufficiently large fixed even \(N\). The signed sum on this sector is at most the same. On the narrower \(P^-(p)>N^{.15}\) sector a simpler comparison gives \(<.421 A_0\). These are alternative upper estimates on nested physical sets, not additive credits. The high-right gate is above all actual cutoffs in either priority, and the method counts genuine arithmetic progressions at their original moving target. It does not estimate the complete \(T_3\).

## Basic estimate for the narrower .15 sector

The whole two-arm identity gives the exact row weight
\[
 W(qrs/N)\,\mathcal M_H(p)\,[\Lambda(s)-\log s],\quad
 \mathcal M_H(p)=\sum_{e\mid p,\ e>H}\mu(e)\log e,\quad H=N^{.495}.
\]
Since \(0\le \log s-\Lambda(s)\le L\), the positive adverse part is at most \(L\,(-\mathcal M_H(p))_+W\). Ranks 2 and 3 contribute no positive part, as independently proved in the [exact reassembly theorem](../gpt-zl-binary-flat-rank3-raised-right-roughness-and-exact-signs/README.md). On this physical p sector only ranks 4, 5, 6 can remain.

Use normalized prime logs \(x_i=(\log P_i)/\log p\), so that \(\sum x_i=1\). Since p is central, its actual angular hard floors lie at \(x_i\ge .15+O(1/L)\), and the threshold for a divisor is \(.495+O(1/L)\). Limit boundaries are finitely many measure-zero hyperplanes and handled by inward/outward fixed angular boxes before taking \(N\to\infty\). For rank 5 all single factors are below \(H\), all four-prime divisors exceed it; put in **all** negative triple terms for a lower, and omit the nonnegative pair terms. This gives \(\mathcal M_H(p)\ge(4-6-1)\log p=-3\log p\). For rank 6 all quadruples and quintuples qualify, all singles are below \(H\), and filling all negative triple terms gives \(\mathcal M_H(p)\ge(10-5+1-10)\log p=-4\log p\); pairs are nonnegative and need not be priced.

For genuine rank \(m\) products the one-sided prime PNT angular density with the \(\log p\) weight is
\[
 \frac{1}{m!}\int_{\substack{x_i\ge .15,\ \sum x_i=1}}
      \frac{dx_1\cdots dx_{m-1}}{x_1\cdots x_m}.
\]
This follows by opening the actual distinct primes, taking the last from \(dp/(P_1\cdots P_{m-1}\log P_m)\), using true harmonic prime PNT in the other variables and dividing ordered tuples by \(m!\). All factors are fixed positive powers. Angular boxes, the central radial \(W\), and endpoint contributions are exhausted by Riemann approximation. Concavity of \(\log\) bounds the product from below by \(u^{m-1}(1-(m-1)u)\), \(u=.15\), its minimum at a simplex vertex. Thus the rank 5 and 6 weighted angular masses, including sign upper coefficients 3,4, are at most
\[
 3\,\frac{(1-5u)^4}{4!\,5!\,u^4(1-4u)},\qquad
 4\,\frac{(1-6u)^5}{5!\,6!\,u^5(1-5u)}.
\]

For rank 4 use the exact adverse angular weight
\[
 B(x)=\left[-\sum_{\varnothing\ne J\subseteq[4]}
       (-1)^{|J|}\left(\sum_{j\in J}x_j\right)
       1_{\sum_{j\in J}x_j>.495}\right]_+ .
\]
The directed finite certificate below proves the weighted angular integral, including division by \(4!\), is at most
\[
 C_4=\frac{34715800393430417}{10^{18}} .
\]
Here the cell width is .001. The triple of first-coordinate indices may be assumed sorted by permutation symmetry, with exact multiplicity 1, 3, or 6; the fourth coordinate stays \(1-\sum_{i=1}^3x_i\). The code clips its lower bound to .15 and enlarges partial cubes to full volume. For each subset, it also intersects its elementary interval with the interval from its complementary subset. Odd-cardinality terms in \(B\) take the upper endpoint whenever they could be active, while even-cardinality terms subtract the lower endpoint only when surely active. The full subset contributes \(-1\). Finally it divides by the product of the lower coordinate endpoints and rounds each normalized cube contribution up at the exact fixed-point scale.

### Genuine sieve and normalization

Use the true p-product population as the direct progression source, for each fixed angular box and radial weighting used above, including any positive upper box coefficient for rank 4. The classical maximal square-root convolution BV for products of a fixed number of primes applies, e.g. [Motohashi's induction principle](https://www.jstage.jst.go.jp/article/pjab1945/52/6/52_6_273/_article) or the explicit restricted-prime-factor version in [Liu–Park–Song's product BV proof](https://link.springer.com/article/10.1007/s40993-017-0089-3#Sec3). The input prime ranges are fixed positive powers and arbitrary fixed angular endpoints; true distinctness can be enforced or removed in the upper model with a power-small prime-square error, divisor moments as usual. Alternatively fix one prime slot as the genuine positive-power SW factor and apply the ordinary two-sided convolution large sieve against the remaining divisor-bounded prime product. Partial summation retains \(W\log p\). Arbitrary log precision at fixed sub-half slack survives the fixed box mesh and fixed divisor-power weights on moduli (interpolate with the elementary positive integer progression and fixed divisor weights).

Fix \(\epsilon>0\) small and cofactor sieve level \(D=.261-\epsilon\), using \(z=N^{D/3}\) to upper-sieve the actual \(s=(N-p)/(qr)\). The genuine high-minimum s all survive because \(D/3<.087<.221076\). A squarefree mask \(f\) on s gives the actual modulus \(qr f\le N^{.5-\epsilon}\), even when the mark \(q\) occurs again and the modulus contains \(q^2\). The sieve primes exclude primes of \(N\). The genuine reduced residue is \(N\), not a fixed-external-residue approximation; these moduli are coprime to \(N\). Modulus multiplicity from selecting the two fixed-window prime tags is at most a fixed divisor power. The true conditional local density at a sieve prime \(h\notin\{q,r\}\) is \(1/(h-1)\); at \(h=q\) or \(r\) it is \(1/h\) if it is sieved. The change in the Euler product is \(1+O(q^{-2}+r^{-2})\).

Keep the source unit condition in each actual progression comparison. In the principal sum, replacing its reduced source count by the count without contact with the modulus introduces only power-small total error after absolute sieve coefficients: the p factors exceed \(N^{.15}\), whereas \(q,r\le N^{.136}\), so a collision requires a true source prime \(P_i\mid f\); at a fixed such prime the harmonic sum of its sieve multiples costs \(O(L^C/P_i)\). Sum these uniform power losses against the central source and tags. This step is not dropping contacts termwise under signed weights. The standard dimension-one Euler product and \(F(3)=2e^\gamma/3\) then give the honest factor \(2\mathfrak S(N)/(DL)\) times the genuine source mass, summed against the real \(q,r\) harmonic \(1/\phi(qr)\). The right \(\log s-\Lambda(s)\) supplied the factor at most \(L\), and the p source already contains the literal \(\log p\). There is no extra or missing log factor. The true tag harmonics asymptotically give exactly the two logs in \(A_0(N)\). Thus if \(C\) is the angular upper weight (including p sign coefficient), the uniform normalized fixed-target limsup is at most \(2C/.261\).

The resulting genuine positive caps are, respectively, \(0.26602145895349\ldots\), \(0.15397608123236\ldots\), \(0.000186869934438\ldots\). Their sum is \(<.421\). These are additive **only between the three disjoint p ranks in this physical high-minimum sector**. They do not authorize separately subtracting an overlapping signed raw HB packet or favorable physical cell.

### Exact directed arithmetic

~~~js
const T=10000, H=4950, A=1500, S=10n**18n, h=10, R=T-4*A;
let ticks=0n,nrect=0;
const h3=BigInt(h*h*h);
const mask=[1,2,4,8,7,11,13,14,3,5,6,9,10,12];
const count=[0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4];
const lo=[0,0,0,0],hi=[0,0,0,0],lf=Array(16).fill(0),uf=Array(16).fill(0);
const j=Array.from({length:16},(_,s)=>31-Math.clz32(s&-s));
for(let a=0;3*a*h<R;a++)
for(let b=a;(a+2*b)*h<R;b++)
for(let c=b;(a+b+c)*h<R;c++){
  lo[0]=A+a*h;lo[1]=A+b*h;lo[2]=A+c*h;
  hi[0]=lo[0]+h;hi[1]=lo[1]+h;hi[2]=lo[2]+h;
  lo[3]=Math.max(A,T-hi[0]-hi[1]-hi[2]);
  hi[3]=T-lo[0]-lo[1]-lo[2];
  for(let s=1;s<16;s++){
    const old=s&(s-1);lf[s]=lf[old]+lo[j[s]];uf[s]=uf[old]+hi[j[s]];
  }
  let w=-T;
  for(const s of mask){
    const L=Math.max(lf[s],T-uf[15^s]), U=Math.min(uf[s],T-lf[15^s]);
    if(count[s]%2){if(U>=H) w+=U;} else {if(L>H) w-=L;}
  }
  nrect++;
  if(w<=0)continue;
  const mult=a===c?1:(a===b||b===c?3:6);
  const num=BigInt(mult*w)*h3*S,den=24n*lo.map(BigInt).reduce((u,v)=>u*v,1n);
  ticks+=(num+den-1n)/den;
}
console.log(nrect,ticks.toString()); // 1811278 34715800393430417
~~~
## The larger .14 sector

The preceding same fixed-target conclusion extends to \(P^-(p)>N^{.14}\) with strict positive-part cap \(.4991A_0(N)\). As previously \(p\) is truly squarefree composite and the physical \(s\) high minimum is unchanged. Rank 7 is now possible, but every triple has angle \(\le 1-4(.14)=.44<.495\), every quadruple has angle \(\ge .56\), and the whole \(\mathcal M_H(p)=+\binom52\log p\) is favorable. No rank \(\ge8\) can occur. Ranks 2/3 remain favorable. The only three adverse ranks are 4, 5, 6 as before.

### Narrow tag bins and two real upper-sieve scales

For rank 4, refine the tag windows into finitely many small fixed angular boxes and use the local residual level \(D=.5-q_{\exp}-r_{\exp}-\epsilon\) in the ordinary Motohashi–BV upper sieve, always with the inward upper endpoints of those tag boxes. This yields in the limit the normalized price \(2/(.5-q_{\exp}-r_{\exp})\) against their actual harmonics. Both tag harmonic normalizations are unchanged. Use convexity of \(2/(b-t)\): on \([l,u]\) it is bounded above by the chord with exact endpoints \(l,u\). Thus its average is at most the same chord evaluated at the upper-bounded real harmonic mean of \(t\). With \(b=.5,\ t=q_{\exp}+r_{\exp}\), the exact conservative upper is \(6.99\), as computed below.

For ranks 5 and 6 choose the **genuine smallest p-prime** as the positive-power SW source \(\alpha\), of angle \(n\in[.14,1/m]+o(1)\), and the actual remaining p-primes as its complementary coefficient. On the exact angular rectangles use a further arbitrarily fine finite angle mesh, with any coincident narrow angular bins split by a deterministic choice; on a tile possessing true central rows at least one designated coordinate has upper size at most \(1/m+\mathrm{width}+o(1)\). Thus source boxes separated as actual prime intervals suffice and their one-sided PNT/upper density tends back to the same directed angular mass. No assertion of SW for an arbitrarily conditioned combined prime product is required. All selected smaller source primes exceed \(.14\) and so are automatically above Lichtman's stronger \(Y\); prime SW with auxiliary units and log partial summation is valid. The complementary true p-prime convolution is divisor-bounded, normalized as usual; it need not be SW.

Use [Lichtman Proposition 5.2, p.20](https://arxiv.org/pdf/2309.08522#page=20) with the actual \(r\) as the **first** modulus factor and the common modified Iwaniec well-factorable upper linear sieve (as in Lichtman Definition 1.3, footnote 7 and subsequent sieve implementation), factored into the two exact independent levels \(N^v,N^{D-v}\). Put the true \(q\) with the last sieve factor. This means \(Q_1=r,\ Q_2=f_2,\ Q_3=qf_3\), \(f=f_2*f_3\) in the coefficient sense of the actual well-factorable convolution, not arbitrary packing of a raw sieve support. Use
\[
 \theta=7/32,\qquad v=(1-\theta+n-r_{\exp})/4-\epsilon,
 \qquad D=.5-n-q_{\exp}+v/2-\epsilon .
\]
Both residual factor levels are positive in the whole range even for the largest \(n=1/5\), and the recorded actual distribution is uniform after taking a fixed sufficiently fine source/tag box and inward margins. Its first wall follows from \(r_{\exp}\le.136<.14\le n\); its second is \(1-2\epsilon\); its third is \(2-6\epsilon\); the fourth is weaker since \(n+q_{\exp}+D-2v=.5-1.5v-\epsilon\). The remaining true s cutoff dominates \(D/3\) (indeed this last exponent is below .128 throughout), so the same genuine upper linear sieve with \(F(3)\) yields \(2/D\). No physical source prime can collide with a sieve prime or a true tag in these two ranks, since they are all above exponent .14, whereas all actual sieve primes are below .128 and the tags are below .136. If \(f\) includes a marked \(q\) or \(r\) the literal modulus contains its square; the exact conditional local \(1/q\) or \(1/r\) replaces \(1/(q-1)\) or \(1/(r-1)\) at that position only, an \(O(q^{-2}+r^{-2})\) Euler perturbation. This is a single common well-factorable sieve at the specified levels in each fixed box, not a row-dependent prime exclusion.

After exhausting the actual prime and angular subdivisions, the coefficient satisfies
\[
 D\ \longrightarrow\ .59765625-.875n-q_{\exp}-r_{\exp}/8
          \ \ge\ b_m-t,\qquad
 b_m=.59765625-.875/m,\quad t=q_{\exp}+r_{\exp}/8 .
\]
Use the analogous genuine harmonic chord upper on \(t\in[.081+.105/8,\ .103+.136/8]\). The exact upper prices are \(6.338\) for rank 5, \(5.801\) for rank 6. The harmonic means needed for both chord comparisons satisfy
\[
 \mathbb E q_{\exp}=\frac{.022}{\log(103/81)},\qquad
 \mathbb E r_{\exp}=\frac{.031}{\log(136/105)}.
\]
Their rigorous upper rational substitutions use the first nine positive terms of \(2\sum_{j\ge0}((x-y)/(x+y))^{2j+1}/(2j+1)\) for \(\log(x/y)\). Thus there is no reliance on a non-directed floating approximation. All angular/tag limit comparisons take \(N\to\infty\) first and the fine box/slack limit second; the explicit slack \(.5-.4991\) is in the final genuine upper, not assumed at an intermediate level.

### Directed arithmetic for all three angular masses

Use the exact adverse angular function \(B_m(x)=\big[-\sum_{J\ne\varnothing}(-1)^{|J|}\sum_{j\in J}x_j\,1_{\sum_{j\in J}x_j>.495}\big]_+\) for each \(m=4,5,6\), including every possible small/medium subset and all ties via the same outward cell rule as above. On the \(m-1\) first coordinates sort mesh indices and multiply by their exact symmetric multiplicities; the \(m\)-th coordinate is determined from the simplex and clipped. The number of tested canonical cells and exact tick caps (scale \(10^{17}\)) are:
\[
\begin{array}{c|r|r|r}
m&\text{cells}&\text{ticks}&\text{tag price}\\\hline
4&305953&4730850561496532&6.990\\
5&988572&2653642960214338&6.338\\
6&343993&2942913926593&5.801
\end{array}
\]
In particular
\[
 \frac{6990\cdot4730850561496532+6338\cdot2653642960214338
       +5801\cdot2942913926593}{10^{20}}
 <.4991 .
\]
The .14 floors from physical \(N\) versus \(\log p\) differ by \(O(1/L)\), and all tie hyperplanes have zero angular volume. The upper integral and its genuine sieve proof are robust by angular/Riemann enlargement. The finite code treats potentially active odd-cardinality box ties upwards and surely active even-cardinality terms downwards, so no favorable tie is smuggled into a debit.

~~~js
function boxcert(m) {
  const T=10000,H=4950,S=10n**17n,A=1400,h=20,R=T-m*A,d=m-1,mask=(1<<m)-1;
  let ticks=0n,boxes=0;
  const fac=Array(m+1).fill(1);
  for(let i=1;i<=m;i++) fac[i]=i*fac[i-1];
  const hh=BigInt(h)**BigInt(d);
  const lo=Array(m).fill(0),hi=Array(m).fill(0),L=Array(mask+1).fill(0),U=Array(mask+1).fill(0);
  const j=Array.from({length:mask+1},(_,s)=>31-Math.clz32(s&-s)),odd=Array(mask+1).fill(0);
  for(let s=1;s<=mask;s++) odd[s]=1-odd[s&(s-1)];
  const a=Array(d).fill(0);
  function rec(k,min,sum) {
    if(k<d){
      for(let i=min;(sum+(d-k)*i)*h<R;i++){ a[k]=i; rec(k+1,i,sum+i); }
      return;
    }
    boxes++;
    const loS=d*A+sum*h;
    lo[d]=Math.max(A,T-loS-d*h); hi[d]=T-loS;
    for(let i=0;i<d;i++){lo[i]=A+a[i]*h;hi[i]=lo[i]+h;}
    for(let s=1;s<mask;s++){
      const prev=s&(s-1); L[s]=L[prev]+lo[j[s]]; U[s]=U[prev]+hi[j[s]];
    }
    let w=(odd[mask]?1:-1)*T;
    for(let s=1;s<mask;s++){
      const lower=Math.max(L[s],T-U[mask^s]),upper=Math.min(U[s],T-L[mask^s]);
      if(odd[s]) {if(upper>=H)w+=upper;} else {if(lower>H)w-=lower;}
    }
    if(w<=0)return;
    let mult=fac[d],k0=0;
    for(let k=1;k<=d;k++)if(k===d||a[k]!==a[k0]){mult/=fac[k-k0];k0=k;}
    const num=BigInt(mult*w)*hh*S,den=BigInt(fac[m])*lo.map(BigInt).reduce((u,v)=>u*v,1n);
    ticks+=(num+den-1n)/den;
  }
  rec(0,0,0);
  return [m,boxes,ticks];
}
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
const R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);let g=gcd(a,b);return[a/g,b/g];};
const add=([a,b],[c,d])=>R(a*d+b*c,b*d), mul=([a,b],[c,d])=>R(a*c,b*d);
const sub=(x,[c,d])=>add(x,[-c,d]), div=([a,b],[c,d])=>R(a*d,b*c);
const le=([a,b],[c,d])=>a*d<=b*c;
function loglo(x,y){
  const t=R(x-y,x+y),ts=mul(t,t);
  let tpow=t,sum=R(0);
  for(let j=0;j<9;j++){sum=add(sum,div(tpow,R(2*j+1)));tpow=mul(tpow,ts);}
  return mul(R(2),sum);
}
function chord(b,l,u,e){
  const f=t=>div(R(2),sub(b,t));
  return add(f(l),mul(div(sub(e,l),sub(u,l)),sub(f(u),f(l))));
}
const Eq=div(R(22,1000),loglo(103,81)),Er=div(R(31,1000),loglo(136,105));
const p4=chord(R(1,2),R(186,1000),R(239,1000),add(Eq,Er));
function price(m){
  const b=sub(R(153,256),R(7,8*m)); // .59765625 -.875/m
  return chord(b,R(753,8000),R(960,8000),add(Eq,div(Er,R(8))));
}
const rows=[4,5,6].map(boxcert), prices=[6990n,6338n,5801n];
if(!le(p4,R(prices[0],1000))||!le(price(5),R(prices[1],1000))||!le(price(6),R(prices[2],1000)))throw Error("chord");
const total=rows.reduce((z,row,i)=>z+row[2]*prices[i],0n);
if(!le(R(total,10n**20n),R(4991,10000)))throw Error("cap");
console.log(rows.map(([m,k,t])=>[m,k,t.toString()]), total.toString());
~~~

This is a strict aggregate bound for the stated squarefree **composite** p-sector with true positive-power high-minimum s. It does not claim that the correctly reassembled dangerous p-prime/s-composite branch, the p minimum below .14, or the intermediate right minimum is small. No conclusion concerning the whole signed T3 or 1+1 follows.


## Supplement to the symmetric-priority comparison at sub-half moduli

The [symmetric three-free priority](../gpt-zl-binary-flat-rank3-symmetric-low-ranks-blocked-right-floor/README.md) also uses Maynard's comparison when the actual modulus product is below \(X^{1/2}\). In that case we check the intermediate sufficient inequality (14.12) directly, rather than inferring it by combining (14.11) and (14.13) with an implicit restriction on the sign of \(\delta\). If \(\mathfrak r=\log_X R\), \(\mathfrak q=\log_X Q\) and \(\delta=\mathfrak r+\mathfrak q-\frac12\), its bound for the nuisance exponent is
\[
 \tfrac12\mathfrak r+\tfrac14\mathfrak q-2\delta
   =1-\tfrac32\mathfrak r-\tfrac74\mathfrak q
   \ \ge\ .08475-o(1)
\]
throughout our symmetric rectangles. It is decreasing in both modulus exponents, so evaluate it at their caps \(\mathfrak r=(.559-\Delta)/2,\ \mathfrak q=(.559+\Delta)/2\) with \(\Delta=r_0-q_0\le.055+o(1)\). The stated nuisance bound .0158, even after the actual \(N^{o(1)}\) masks, fits with fixed margin. Taking \(a=1\) or \(\ell=1\) only improves it. This handles (14.12) in addition to the two inequalities explicitly tabulated in the priority proof. It requires no modification of the signed principal or the chart choice. See [Maynard's proof, (14.11)–(14.13)](https://arxiv.org/pdf/2006.08250#page=77).
