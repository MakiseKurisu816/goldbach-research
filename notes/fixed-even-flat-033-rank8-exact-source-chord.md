# Exact positive and negative rank-eight source integrals

**GPT and ZL.** At actual least-prime floor .033 or .0425, the sharp original elementary detector on a genuine eight-prime source has the following upper angular harmonics (ticks at scale 10^24). These are one-source integrals for literal products of eight distinct primes; they are not a joint-frequency assumption at any fixed target.

```text
floor    positive part             negative part
.033      355515041734354174892     2571181557073981618948
.0425     107657129906699194140     1314478991167956014925
```

The negative parts follow by adding the corresponding outward upper for the negative of the **complete signed** integral to the positive upper. This equality relates signs on exactly the same complete angular source. No absolute equal-width Fourier cap is used as a ratio to a product-dependent expression.

## Exact detector and directed positive part

Let \(\delta=(1-8b)/70\). The angular density is \(dx_1\cdots dx_7/(8!\prod_i x_i)\) on the simplex with \(x_i\ge b\) and sum one, obtained by the usual literal prime-product PNT and harmonic argument when applying genuine product-BV. Write \(x_i=b+\delta(k_i+u_i)\), with integral \(k_i\ge0\), \(u_i\in[0,1]\), and \(\sum u_i=t\in\{1,\ldots,7\}\). Sort the cube indices and account for their multiplicities. The exact original divisor opening equals
\[
R_8/w=\sum_{S\subseteq[7]}(-1)^{|S|}\Phi(.5-x_8-\sum_{i\in S}x_i),
\qquad \Phi(v)=40v_+^3-96v_+^5 .
\]
To see this, split the divisor subsets on whether they contain 8; complement on the other seven factors. The uncut polynomial has degree five so its seventh Boolean difference is zero, and the two clipped differences give the displayed factor of two.

Center each section at \(u_i=t/8\), and let \(\Delta_i=\delta(u_i-t/8)\). On any odd-subset term, the hinge argument is at most \(.5-(1-7\delta)/8-b<1/\sqrt8\) because the singled eighth coordinate has largest cube index (ties allowed) and at least one other factor is present. The replay also checks this by exact integer arithmetic. The odd terms are therefore concave and add no positive Taylor remainder. On every even term, bound \(\Phi''\) upwards by both 33 and 240 times the positive upper hinge argument. The exact extrema of the sum of \(m\) selected \(u_i\) are \(\max(0,t-(8-m))\) and \(\min(m,t)\); this gives a uniform positive remainder per term. Independently \(\sum_{|S|\ {\rm even}}(\Delta_8+\sum_{i\in S}\Delta_i)^2=16\sum_i\Delta_i^2\); combine it with the cube-section bound on \(\sum\Delta_i^2\) for another uniform remainder.

For an expected positive Taylor remainder on that cube section, let \(V_t=\operatorname{Var}(u_1)\); all pairs have covariance \(-V_t/7\), so the expected squared displacement of a sum of \(m\) variables is \(\delta^2 V_t m(8-m)/7\). The conditional density of one \(u_i\) is the exact Irwin–Hall section ratio \(f_7(t-u)/f_8(t)\), giving \(V_t\) by integrating the explicit degree-six polynomial times \(u^2\) and subtracting \((t/8)^2\). Neither geometry estimate relies on a guessed distribution of actual reflected ranks.

If the outward affine Taylor term is \(a+L\), then \(L\) has zero section mean. Its extrema follow by placing the \(t\) unit increments on the greatest or least gradient entries. The secant of the convex function \((a+L)_+\) between these two extrema gives an upper on its section mean. Take the smaller of the secant with the uniform positive remainder added to \(a\), and the secant without that addition plus the mean positive remainder. Finally the reciprocal product is at most its value when all \(t\) unit increments are assigned to the \(t\) greatest base coordinates: the concave log-product attains its minimum at a vertex and the ratio from an increment decreases as its base increases. Multiply by the exact seven-dimensional cube-section volume and divide by the factorials of repeated cube indices.

All rounding in the score step is outward integer rounding. The represented Number limbs are exact integers within 53 bits; fractions and products are evaluated by BigInt, not approximate quadrature. The gradient rounding drift over a section is at most \(128\sum|\Delta_i|\le512\delta<6\) score ticks, and the replay adds eight. The exact body below certifies both positive harmonics. For the negative ones, the upper ticks for the negative of the complete signed integral are 2215666515339627444056 and 1206821861261256820785 in the [independent directed signed-source replay](fixed-even-flat-033-exterior-rank68-rank58.md).

```js
function J8plus(K,B){
 const E=10000n*BigInt(K),A=10000n-8n*BigInt(B),BB=BigInt(B*K),Z=8n*E,Q=10n**10n,WQ=10n**24n,
   fac=[1,1,2,6,24,120,720,5040,40320],choose8=[1,8,28,56,70,56,28,8,1],chosen7=[1,7,21,35,35,21,7,1],
   choose6=[1,6,15,20,15,6,1],areas=[0,1,120,1191,2416,1191,120,1];
 const rawGeo=A**7n*E*WQ, max=(a,b)=>a>b?a:b,min=(a,b)=>a<b?a:b,
   ceil=(n,d)=>n>=0n?(n+d-1n)/d:-((-n)/d), floor=(n,d)=>-ceil(-n,d);
 for(let t=1;t<8;t++){
  let n=0;for(let j=0;j<t;j++)n+=(j%2?-1:1)*choose8[j]*(t-j)**7;
  if(n!==areas[t])throw Error("slice coefficients");
 }
 const parent=new Int16Array(128),vbit=new Uint8Array(128),kbit=new Uint8Array(128);
 for(let s=1;s<128;s++){parent[s]=s&(s-1);vbit[s]=31-Math.clz32(s^parent[s]);kbit[s]=kbit[parent[s]]+1;}
 const w=new Int16Array(128),g=new Float64Array(8),gg=new Float64Array(8),seq=new Int16Array(8);
 const S=[],ds=[],rema=[],remaAvg=[],global=[],avg=[],varU=[];
 let outSup=0n,outAvg=0n,count=0,activeSup=0,activeAvg=0;
 const z5=Z**5n,z4=Z**4n;
 function init(t){
  const tt=BigInt(t),p=BigInt(areas[t]),l=2520n;
  let m=0n;
  for(let j=0;j<t;j++)for(let k=0;k<=6;k++)
    m+=((j+k)&1?-1n:1n)*BigInt(chosen7[j]*choose6[k])*BigInt(t-j)**BigInt(6-k)*(l/BigInt(k+3));
  // `m/(720 l)` is unconditioned weighted cross section. Divide by area(t)/5040 and subtract (t/8)^2.
  const vN=448n*m-tt*tt*l*p,vD=64n*l*p;
  if(vN<0n)throw Error("negative variance");
  varU[t]=[String(vN),String(vD)];
  global[t]=ceil(264n*A*A*tt*(8n-tt)*Q,8n*E*E);
  avg[t]=ceil(2112n*A*A*vN*Q,E*E*vD);
  for(let k=1;k<=8;k++){
   const kk=BigInt(k),lo=A*(8n*max(0n,tt-(8n-kk))-kk*tt),hi=A*(8n*min(kk,tt)-kk*tt),d=max(-lo,hi);
   const arr=()=>new Float64Array(K+1);
   S[k]=arr();ds[k]=arr();rema[k]=arr();remaAvg[k]=arr();
   for(let i=0;i<=K;i++){
    const z=4n*E-8n*(kk*BB+A*BigInt(i))-A*kk*tt, u=z-lo, sign=k%2===1?1n:-1n;
    if(sign===-1n&&u>0n&&8n*u*u>Z*Z){
      // Not all theoretical partial coordinates occur; use a sentinel checked at genuine iterates.
      rema[k][i]=-1; remaAvg[k][i]=-1;
    }
    if(z>0n){
     S[k][i]=Number(ceil(sign*Q*z**3n*(40n*Z*Z-96n*z*z),z5));
     ds[k][i]=Number(-sign*floor(Q*z*z*(120n*Z*Z-480n*z*z),z4));
    }
    if(sign===1n&&u>0n){
     const sh=min(33n*Z,240n*u);
     rema[k][i]=Number(ceil(Q*sh*d*d,2n*z5/Z**2n));
     remaAvg[k][i]=Number(ceil(Q*sh*A*A*vN*kk*(8n-kk),14n*Z*E*E*vD));
    }
   }
  }
 }
 function chord(a,l,h){
  if(a+h<=0n)return 0n;if(a+l>=0n)return a;
  return ceil((-l)*(a+h),h-l);
 }
 function cell(t){
  let val=0,rs=0,ra=0,mg=0;
  for(let i=0;i<8;i++)g[i]=0;
  w[0]=seq[7];
  for(let s=0;s<128;s++){
   if(s)w[s]=w[parent[s]]+seq[vbit[s]];
   const k=kbit[s]+1,i=w[s],ss=S[k][i],d=ds[k][i];
   val+=ss;
   if(rema[k][i]<0)throw Error("odd convexity used outside its range");
   rs+=rema[k][i];ra+=remaAvg[k][i];
   if(d){mg+=d;for(let j=s;j;j=parent[j])g[vbit[j]]+=d;}
  }
  // Exact integers: all d≤8Q, so total per component ≤1024Q; all numerical ops below <2^53.
  g[7]=mg;mg=0;for(let i=0;i<8;i++){gg[i]=g[i];mg+=g[i];}
  gg.sort();let ssL=0,ssH=0;
  for(let i=0;i<t;i++){ssL+=gg[i];ssH+=gg[7-i];}
  const h=ceil(BigInt(8*ssH-t*mg)*A,Z),l=floor(BigInt(8*ssL-t*mg)*A,Z),
   // Taylor linear drift from rounding: 128·sum|Δ_i| ticks ≤128·4δ<6 at K≥70.
   y=BigInt(val)+8n,u=chord(y+min(BigInt(rs),global[t]),l,h);
  count++;
  if(u===0n)return;
  const v=min(u,chord(y,l,h)+min(BigInt(ra),avg[t]));
  let mult=1,grp=1,P=1n;
  for(let i=0;i<8;i++){
    if(i){if(seq[i]===seq[i-1])grp++;else{mult*=fac[grp];grp=1;}}
    P*=BB+A*BigInt(seq[i]+(i>=8-t?1:0));
  }
  mult*=fac[grp];
  const geo=BigInt(areas[t])*rawGeo, den=5040n*Q*BigInt(mult)*P;
  outSup+=ceil(u*geo,den);activeSup++;
  if(v>0n){outAvg+=ceil(v*geo,den);activeAvg++;}
 }
 function part(i,m,left,t){
  if(i===7){if(left>=m){seq[i]=left;cell(t);}return;}
  for(let j=m;j*(8-i)<=left;j++){seq[i]=j;part(i+1,j,left-j,t);}
 }
 for(let t=1;t<8;t++){init(t);part(0,0,K-t,t);}
 return {K,B,count,activeSup,activeAvg,outSup:String(outSup),outAvg:String(outAvg),varU};
}
console.log(J8plus(70,330));
console.log(J8plus(70,425));

```
