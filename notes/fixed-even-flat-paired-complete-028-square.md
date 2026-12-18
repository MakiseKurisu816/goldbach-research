# A complete actual paired block inside the .017 core

**GPT and ZL.** On the same physical fixed-even chart and in the same \(M\) normalization as the [complete .017 shell](fixed-even-flat-paired-level-017-shell.md), let \(L\) be the original signed flat weight \(R\) restricted to rows whose true least prime factor has exponent in \((.017,.028]\). The exponent convention is the native one of the shell, with exact log coordinates before freezing radial logs; a finite-mesh limit accommodates the \(O(1/\log N)\) change between radial conventions. Both arms keep their original masks, midpoint and coefficient. For each sufficiently large even \(N\),
\[
                      [L,L]>0.12799169\,M .
\]
This is the **entire** ordered two-arm least-factor square, including adverse cells. It replaces any smaller overlapping square. It is not a lower bound on either mixed rectangle or on the core where both least exponents exceed .028; it is not a one-prime credit.

## Analytic transfer

Fix the actual least p on each arm, with x=log p/log n, and use the identity R/w = −Σ_{d|n/p} μ(d)Q_x(v), where v=log d/log n and Q_x(v)=C(v)−C(v+x). The other actual factors exceed p; on a fixed finite finer angular partition, squeeze each remaining cofactor at the true endpoint limits and refine after N→∞. For ordinary d angle v≤.5132−x_h the raw modulus pd has exponent ≤.5132. For the complementary collar charge only its true unsigned absolute value, reindex g=(n/p)/d, and raw pg=n/d has exponent ≤.5+h_i, h_i=x_h−.0132. No μ sign is transported on this collar. Both collar orientations and their intersection are charged.

For raw angles f,g take τ=.01510−(19 max(f−.5,g−.5)+14 min(f−.5,g−.5))/33. This is at least .0019 in ordinary×ordinary and .0003 throughout. The two known Bettin–Chandee walls including the Poisson prefactor are .999915 and .9658125−(2.625/33)|f−g|, independent of the scales. Taking cell infima with strict tiny slack and accounting for the fixed radial partition and subpower joint mask preserves a power gain. Each full modulus contains the actual p,d and its own medium labels, so the two aggregated arrays pay divisor-bounded multiplicity once. Same-arm labels containing p yield p² as a modulus, legal in Poisson and Bettin–Chandee. Cross-arm contact at a unit prime is impossible; replacement by independent reciprocal harmonic products is only in a zero mode where the collision cost is O(N^−.017+o(1)). True square and nonunit rare events are discarded only on rough physical rows, not inside individual signed mask terms. Primes dividing N at the small shared support get one root when coincident as in the old calibration.

If s<1, use an actual shallower cofactor upper sieve with parameter 2 and zero lower. For either case the normalized α±=m±g obey |m−1|≤g≤e^γρ(max(0,s−1))/s. The pointwise positive upper is α+,i α+,j and the signed minorant is α+,i α−,j+α−,i α+,j−α+,i α+,j. The zero-mode center is m_i m_j−g_i g_j and the radius is α+,i g_j+g_i α+,j. With common g=max(g_i,g_j), the absolute-radius price is ≤2g+4g² and the center perturbation against the signed harmonic is ≤2g+2g². The first bounds the unsigned angular law and the second the signed law, not vice versa. Normalization per tag pair p,q is M e^−2γ/(pqxy); the signed pure normalized term H(x)=x(60−900x+4080x²−6080x³) follows from −∫Q_x dρ(v/x), including the atom. H increases throughout the range, hence use H(a)H(b) at lower bin ends. Restoring signed pure collar and untruncated polynomial costs <10^−12 per normalized tag pair, because the signed collar starts v_0/x≥17.328 and the untruncated polynomial region u≥16.857. Use the factorial tail; e.g. derivative bound 1.62 through u=21 and 30(1+.056(n+2))^4 on [n,n+1] thereafter.

For ordinary high-high density, use ω≤.568 for v,w≥2z, z=max(x,y), and Q_x≤20[t³−(t−x)_+³]. A common s lower is max(.0019/z,σ+14(t+u)/(33z)), where σ=(.01510−φ(x,y)+(5/33)min(h_i,h_j))/z and φ(x,y)=(19 max(x,y)+14 min(x,y))/33. The signed high-high density is bounded with an extra (120*.568)^−2 at v,w≥5z; |ρ'|≤1/120 is the needed claim, since ρ(s−1)/s≤1/120 for s≥5. Low-case prices in code count either offending coordinate with total unsigned low mass bounded by A_i and signed total variation bounded by 15x/2. In the integral the function P_V(w) is exactly 140 times the primitive of w³(V−w)³; the translated inclusion–exclusion is the product of two clipped cubic differences, not literal ceiling of either coordinate at x or y. Increasing the convolution argument increases the integral even with each collar wall fixed. Tail s≥15 costs <.0032 by (s−σ)^7≤(s+1)^7 and ρ(s−1)≤1/(n−1)! on [n,n+1]. The outer actual tag harmonic is log(x/a)log(y/b), using both upper logs on a negative coefficient and both lower logs otherwise. This is essential: the replay includes negative cells, with minimum coefficient around −.060052.

## Putting this block back in the original ledger

Let \(B=B_{.017}\), \(T=B_{.028}\). Up to the already paid square/nonunit and freezing errors, \(B=L+T\) on the original physical chart. Thus
\[
 G_w > .92928M+[B,B],\qquad
 [B,B]=[L,L]+[L,T]+[T,L]+[T,T].
\]
The unselected exterior is the disjoint union of the two mixed rectangles and the both-high square. The [existing paired rank-39 debit](fixed-even-flat-paired-017-rank-38-cut.md) of \(0.00027487M\) applies to its rank-\(\ge39\) portion as well, because that debit bounds the absolute sum on any subset. It follows that a lower bound of \(-1.05699M\) on the actual unselected exterior of total rank at most 38 is sufficient: \(0.92928+0.12799169-0.00027487=1.05699682\). We have not established that signed lower bound.

## Exact replay

Run the following with Node.js. The \(22\)-by-\(22\) ordered angular cells are aggregated with symmetry, and the receipt is **127991695566148802542058** ticks at \(10^{24}\). It was independently replayed. Integer rounding uses the upper harmonic width when the cell lower is negative; those cells are not discarded. The printed floating-point summary is for inspection only. The comparison uses the integer receipt.

```js
const QS=10n**24n;
function gcd(x,y){x=x<0n?-x:x;y=y<0n?-y:y;while(y){[x,y]=[y,x%y]}return x||1n}
const r=(n,d=1)=>{n=BigInt(n);d=BigInt(d); if(!d)throw Error("zero");if(d<0n){n=-n;d=-d} const g=gcd(n,d);return [n/g,d/g]};
const add=(a,b)=>r(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);const neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>r(a[0]*b[0],a[1]*b[1]),div=(a,b)=>r(a[0]*b[1],a[1]*b[0]),pow=(a,k)=>r(a[0]**BigInt(k),a[1]**BigInt(k)); const lt=(a,b)=>a[0]*b[1]<b[0]*a[1],max=(a,b)=>lt(a,b)?b:a,min=(a,b)=>lt(a,b)?a:b;
const O=r(0),I=r(1),D=r(1,10000),ell=r(1,1000),plus=a=>max(O,a);
const times=(...as)=>as.reduce(mul,I);const sum=(...as)=>as.reduce(add,O);

const QQ=10n**45n,K=100,J=64;
const fl=(n,d)=> n>=0n?n/d:-((-n+d-1n)/d);
const cl=(n,d)=>-fl(-n,d);
let U=[],L=[];const tail=(34n*QQ+2n**BigInt(K+1)-1n)/(2n**BigInt(K+1));
for(let j=0;j<4;j++){U[j]=Array(K+1).fill(0n);L[j]=Array(K+1).fill(0n);U[j][0]=L[j][0]=QQ;}
for(let j=4;j<=J;j++){
 const m=BigInt(j),l=[],u=[];
 u[0]=U[j-1].reduce((a,b)=>a+b,0n)+tail;
 l[0]=L[j-1].reduce((a,b)=>a+b,0n)-tail;
 for(let n=0;n<K;n++){
  let h=0n,g=0n,d=BigInt(n+1)*m;
  for(let k=n;k>=0;k--){
   if((n-k)%2===0){h+=cl(-L[j-4][k],d);g+=fl(-U[j-4][k],d);}
   else {h+=cl(U[j-4][k],d);g+=fl(L[j-4][k],d);}
   d*=m;
  }
  u[n+1]=h;l[n+1]=g;
 }
 U[j]=u;L[j]=l;
}
function evalU(n,d){const m=4n*n,j=Number(m/d),x=m%d;let up=0n,lo=0n;
for(let i=K;i>=0;i--){up=U[j][i]+cl(x*up,d);lo=L[j][i]+fl(x*lo,d);}
return [lo-tail,up+tail]
}

const RT=[];for(let j=0;j<=15000;j++)RT[j]=evalU(BigInt(j),1000n)[1];
const t=r(14,33),S0=r(151,10000),E=r(891,500),eInv=r(281,500), pc=r(79,250),zfloor=r(17,1000),R0=r(132,10000);
const hkey=(x,y)=>div(sum(times(r(19),max(x,y)),times(r(14),min(x,y))),r(33));
const ceil=(n,d)=>(n+d-1n)/d;
function rhoR(u){if(!lt(I,u))return I;if(!lt(u,r(15))){let m=Number(u[0]/u[1]);let f=1n;for(let x=2n;x<=m;x++)f*=x;return r(1n,f);}return r(RT[Number(1000n*u[0]/u[1])],QQ);}
function RR(x){return rhoR(sub(x,I));}
function q0(x){return sum(times(r(30),pow(x,2)),times(r(-100),pow(x,3)),times(r(120),pow(x,4)),times(r(-48),pow(x,5)));}
function H(x){return times(x,sum(r(60),times(r(-900),x),times(r(4080),x,x),times(r(-6080),x,x,x)));}
function qlog(a,b){let z=div(sub(b,a),add(b,a));return times(r(2),sum(...Array.from({length:8},(_,i)=>div(pow(z,2*i+1),r(2*i+1)))));}

function qlogup(a,b){let V=div(sub(b,a),add(b,a));return add(qlog(a,b),div(times(r(2),pow(V,17)),times(r(17),sub(I,pow(V,2)))));}
function integr(X,Y){
 const M=BigInt(Math.max(X,Y)),m=BigInt(Math.min(X,Y)),B=33n*M,SG=4323n-19n*M-9n*m,C=627n-5n*(M-m);
 const R=100n,D=B*R,Xb=14n*BigInt(X)*R,Yb=14n*BigInt(Y)*R,Hx=14n*(BigInt(X)-132n)*R,Hy=14n*(BigInt(Y)-132n)*R;
 const SF=19n*33n*R;
 const P=(t,u)=>u**4n*(35n*t**3n-84n*t*t*u+70n*t*u*u-20n*u**3n);
 function poly(z){
   let k=0n;
   for(let ai=0;ai<2;ai++)for(let bi=0;bi<2;bi++){
      const a=ai?Xb:0n,b=bi?Yb:0n,r=z-a-b,lo=Hx>a?Hx-a:0n,hh=Hy>b?Hy-b:0n,hi=r-hh;
      if(hi<=lo)continue;
      const p=P(r,hi)-P(r,lo);
      k+=((ai+bi)%2)?-p:p;
   }
   return k;
 }
 let sumtick=0n,j=0n;
 while(C*R+B*j<15n*D){
  const S=C*R+B*j,l=S>SF?S:SF,A=(C-SG)*R+B*(j+1n),W=poly(A);
  const U=l<=2n*D?QQ:RT[Number(1000n*(l-D)/D)];
  const cn=2n*281n*W*U*QS,cn2=4n*W*U**2n*QS;
  const dn=500n*R*D**6n*l*QQ,dn2=R*D**5n*l**2n*QQ**2n;
  sumtick+=ceil(cn,dn)+ceil(cn2,dn2);j++;
 }
 return sumtick+QS*32n/10000n;
}
function pair(lo,lo2){
 const hi=lo+5,hi2=lo2+5,x=r(hi,10000),y=r(hi2,10000),a=r(lo,10000),b=r(lo2,10000),az=max(x,y);
 const h1=sub(x,R0),h2=sub(y,R0),sig=div(add(sub(S0,hkey(x,y)),times(r(5,33),min(h1,h2))),az),pref=div(pc,times(a,b));
 const e0=times(r(integr(hi,hi2),QS),div(times(pow(az,8),pow(r(71,125),2),r(20,7)),times(pow(a,2),pow(b,2),pow(t,8))));
 function A(aa,z){return sum(div(times(r(71,125),z),aa),times(div(times(r(2),az),aa),r(15,4),z),q0(z));}
 function Ac(aa,h){return div(times(r(71,125),r(5),pow(h,4)),aa);}
 const A1=A(a,x),A2=A(b,y),Ac1=Ac(a,h1),Ac2=Ac(b,h2);

 function FF(h,k){
  const tt=sub(S0,hkey(h,k)),sx=div(tt,x),sy=div(tt,y);
  return times(add(I,div(times(r(2),E,RR(sx)),sx)),add(I,div(times(r(2),E,RR(sy)),sy)));
 }
 function WC(h,lo,hi) {
   const qq=r(hi,10000),ll=r(lo,10000),up=z=>ceil(QS*z[0],z[1]);
   let ans=up(times(q0(qq),FF(h,sub(qq,r(1,2)))));
   for(let j=lo;j<5132-hi;j+=50){
    const qlo=r(j,10000),qhi=r(Math.min(j+50,5132-hi),10000),t0=sub(r(1,2),qlo);
    const wgt=j<2*hi?I:r(71,125),Qw=[times(r(20),pow(t0,3)),times(r(15,4),qq),times(r(60),qq,pow(t0,2))].reduce(min);
    ans+=up(times(div(sub(qhi,qlo),ll),wgt,Qw,FF(h,sub(add(qq,qhi),r(1,2)))));
   }
   return r(ans,QS);
 }
 const abs=times(pref,sum(times(Ac1,WC(h1,lo2,hi2)),times(Ac2,WC(h2,lo,hi)),times(Ac1,Ac2,FF(h1,h2))));
 const s2=add(sig,div(times(t,sum(r(1,2),times(r(-2),az),min(h1,h2))),az)),
 s5=add(sig,div(times(t,sum(r(1,2),times(r(-5),az),min(h1,h2))),az));
 const g2=div(times(E,RR(s2)),s2),g5=div(times(E,RR(s5)),s5);
 const low=times(pref,r(2),A1,A2,sum(times(r(2),g2),times(r(4),g2,g2)));
 const cent=add(div(e0,pow(times(r(120),r(71,125)),2)),times(pref,r(2),r(15,2),x,r(15,2),y,sum(times(r(2),g5),g5,g5)));
 // last sum bounds 2g5+g5^2 by 4g5; conservative
 const z=sub(times(H(a),H(b)),sum(e0,abs,low,cent,r(1,10n**12n)));
 const ang=lt(z,O)?times(qlogup(a,x),qlogup(b,y)):times(qlog(a,x),qlog(b,y)); 
 return [z,times(z,ang),e0,abs,low,cent];
}
const lo=170,hi=280;let sumLB=0n,mn=1,rows=[];
const floor=(n,d)=>n>=0n?n/d:-ceil(-n,d);

for(let a=lo;a<hi;a+=5)rows.push(0n);
for(let a=lo;a<hi;a+=5){
 for(let b=a;b<hi;b+=5){
  const [zz,yy]=pair(a,b);mn=Math.min(mn,Number(zz[0])/Number(zz[1]));
  const val=floor(QS*yy[0],yy[1]);
  rows[(a-lo)/5]+=val;sumLB+=val;
  if(a!==b){rows[(b-lo)/5]+=val;sumLB+=val;}
 }
}
console.log({sum:''+sumLB,normal:Number(sumLB)/1e24,rows:rows.map(x=>''+x),mn});
```
