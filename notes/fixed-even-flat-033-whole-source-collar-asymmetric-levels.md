# Native coupled strip refinement: whole-source collar and finer asymmetric levels

**GPT and ZL.** This strengthens the actual .033-to-.0425 coupled square and strip estimate without changing the physical high–high target. A future signed high–high lower **+.29225053M** on actual both least widths above .0425, total rank at most ten, would suffice. This is not an established high–high lower or a Goldbach proof. Use this as a replacement for previous coupled numerical receipts, not a second credit.

## Actual prime-strip long collar

Keep the actual source L and its same genuine least tag q, x=νq, divisor d of the q-rough remainder, v=νd, s=(.5−x−v)/x. Set short start .7500 and keep the exact existing short chart (only its start changes). In the complementary actual collar −1≤s<.7500, drop the favorable μ(d)=−1 contributions **on literal rows**; use the positive angular weight summing all true held even-parity divisors d. The number of possible labels per row is bounded independently of N because the actual rough floor is .033 and rank at most 30.

Apply the same true whole-prime-product arithmetic upper as in the [complete .070–.080 strip](../papers/gpt-zl-binary-flat-complete-070-080-strip/README.md), now to this positive angular weight at each actual rank. Concretely, after finite true literal prime-coordinate boxes, weighted product BV on the genuine product source gives the ordinary positive linear upper sieve with level N^{.5−ε} and lower sifting floor N^{(.5−ε)/2} on the **opposite** true prime. Its true prime rows all survive and its coefficient in the native normalization is 2/(.5−ε), then tend ε to zero to get 4. The angular weights may be approximated by finite nonnegative upper boxes, including exact divisor-subset count; analytic boxes are fixed before N grows. Native squarefree and unit conditions and original central radial weight remain. Prime contacts in the local principal measure are polynomial-small, as in the same true source proof; every literal factor is at least N^.033. This is not a sieve on a hypothetical independent mask or on an invented opposite prime.

Only *after* that actual positive bound express the source upper through its angular harmonic. For fixed q,d the true free quotient k gives a positive Buchstab factor ω(w)/x at w=(1−x−v)/x=.5/x+s. The held d has continuous even-sign harmonic (ω(u)−ρ(u−1)/u)/2 where u=v/x; its unit atom is absent. Both u,w exceed 10 throughout the omitted collar because x≤.0425 and s<.7500 (specifically u>10.0147). The proved ordinary sieve identity |ω(t)−e^(−γ)|≤ρ(t−1)/t, the factorial bound, and e^(−γ)<.56146 give ω≤.5615 on both. Thus the actual price integral uses coefficient 4*.5615²/2 in place of the previous (3.081/2)*.568, with unchanged primitive cubic and quintic. The ideal lost signed continuous collar costs <4e−8 by u>10 and the factorial bound, using at most 1.75 length in u, Q_x<.00825, e^(−γ)/x<31, and ∫_b^c dx/x<.26. The clipped moments retain their previous allowance; combined error <1e−7. No roundoff or angular empirical sign enters.

Exact directed strip receipts at scale 10²⁴: gap 73041867972521796573706; midpoint 17844704022897966786; collar 10172140464056973533326; [P,L] lower 216376017404398331926182; coupled square+mixed lower −666281389773797657901556. Keep the two old actual upper calibrations for [L,S_b] and [L,S_c] unchanged.

```js
const Q=10n**24n,D=10000,K=BigInt(D),T=150000,L=Array(T+1).fill(Q),U=Array(T+1).fill(Q),f=[1n],ce=(n,d)=>(n+d-1n)/d;
for(let i=1;i<30;i++)f[i]=f[i-1]*BigInt(i);
for(let i=D+1;i<=T;i++){
 const d=BigInt(i),u=U[i-1]-L[i-D]/d,c=ce(Q,f[Math.floor(i/D)]);
 U[i]=u<c?u:c;const l=L[i-1]-ce(U[i-D-1],d-1n);L[i]=l>0n?l:0n;
}
const I1=358625000000000000000n,I3=519154515625000000n;
const J3=Array(T+1).fill(0n),J5=Array(T+1).fill(0n),Js=Array(T+1).fill(0n);
J3[T]=Js[T]=ce(134n*Q,f[14]);
const t3=i=>{i=BigInt(i);return [3n*i*i+3n*i*K+K*K,i*K];};
const lim=Number(149n*K/17n);
for(let i=T-1;i>=3600;i--){
 const a=t3(i),b=t3(i+1),h=a[0]*b[1]>=b[0]*a[1]?a:b,w=U[Math.max(0,i-D)],x=BigInt(i);
 const G=ce(h[0]*w,h[1]*K);J3[i]=J3[i+1]+G;
 J5[i]=J5[i+1]+(i<lim?((x+K)**5n-x**5n)*L[Math.max(0,i+1-D)]/(x*K**5n):0n);
 const uu=183n*K-17n*BigInt(i+1),u=uu>17n*K?uu:17n*K;
 const r=U[Math.max(0,Number((u-17n*K)/17n))];
 Js[i]=Js[i+1]+ce(G*r*17n*K,Q*u);
}

let best=null,rec=null;
for(let i=3600;i<=7500;i++){
 const x=BigInt(i),Pu=(K+x)**4n-x**4n,Pv=(K+x)**6n-x**6n;
 const g=ce(568n*(20n*I1*J3[i]-48n*I3*J5[i]),1000n*Q)+ce(432n*20n*I1*J3[lim],1000n*Q)+2n*Q/10n**6n;
 const m=ce(20n*I1*Js[i],Q)+2n*Q/10n**6n;
 const collar=ce(2n*5615n*5615n*(20n*I1*Pu*6n*K*K-48n*I3*Pv*4n),10000n**2n*24n*K**6n)+Q/10n**7n;
 if(best===null||g+m+collar<best){best=g+m+collar;rec=[i,g,m,collar];}
}
const p=299607970545n*10n**12n-Q/10n**7n-best;
const whole=2n*p-493963762020187183837799n-605069662562407137916121n;
const need=40063838157737053147687n-414094700191678228293043n-whole;
const need2=40063838157737053147687n-413070215210706743955959n-whole;
console.log([rec,p,whole,need,need2].flat().map(String));
```

## Finer direct calibration at the original .033 floor

Refine the direct paired term with E=8000 and original b=.033. As in the finite ratio calibration, each ratio is chosen only from fixed endpoints via a finite candidate search. The compressed search below may use floats **only to choose a candidate**; the selected candidate walls, floor indices and all charges are then recomputed and rounded with BigInt. Even if a different candidate were selected, the actual coefficient bound would still be valid. The reflecting triangle counts both orientations with levels exchanged. Its absolute/signed receipts are 96300011319599223926013 and 518443307496, so [P,P]≥[B_b,B_b]+.414094700191678228293043M+o(M), retaining original one-arm expenses and original clipping allowance. The four inequalities are those of the [original paired transfer](fixed-even-flat-paired-033-direct-rank-16-core.md), with actual total modulus exponents \(v+\tau,y+k\tau/100\). Explicitly, with these exponents denoted \(a_1,a_2\), the walls are \(.15+.95a_1+.70a_2,\ .15+.70a_1+.95a_2,\ a_1+.875a_2,\ .875a_1+a_2<1\). The finite endpoint choice stays at most .99990 in each wall. The CRT, Bonferroni and Poisson estimate applies to those two actual support lengths and uses no equality of levels. Reflecting a cell exchanges the levels as well as the angular coordinates.

With \(U_i=m_i+g_i\), \(L_i=m_i-g_i\) the normalized upper and lower means, the pointwise product bounds use \(U_1U_2\) and \(U_1L_2+L_1U_2-U_1U_2\) at the level of the two actual sieve weights before averaging. Their main-term midpoint is \(m_1m_2-g_1g_2\); half the difference is \(U_1g_2+U_2g_1\). Since \(|m_i-e^{-\gamma}|\le g_i\), the signed shift is at most \(e^{-\gamma}(g_1+g_2)+2g_1g_2\). Use the first with the product of the unsigned harmonics and the second with the absolute value of the signed harmonic product as in the original transfer. At the rounded arguments \(s_i\) the gap is nonincreasing (it is \(1/s_i\) below 1 and \(\rho(s_i-1)/s_i\) above 1), and the normalized sieve upper is nonincreasing, including its short parameter convention \(2/s_i\) up through 3. Thus flooring each depth index gives upper payments even if it crosses a transition. No new distribution claim is used at .033.

```js
const Q=10n**42n,K=8000n,N=90;
const floor=(x,y)=> x>=0n?x/y:-((-x+y-1n)/y),ceil=(x,y)=>-floor(-x,y);
const rl=[],rh=[],tail=ceil(34n*Q,2n**91n);
for(let j=0;j<=65;j++){
 const a=Array(N+1).fill(0n),b=a.slice();
 if(j<4)a[0]=b[0]=Q;
 else{
  a[0]=rl[j-1].reduce((s,t)=>s+t,0n)-tail;b[0]=rh[j-1].reduce((s,t)=>s+t,0n)+tail;
  let ql=0n,qh=0n;
  for(let m=0;m<N;m++){
   const l=floor(rl[j-4][m]-qh,BigInt(j)),h=ceil(rh[j-4][m]-ql,BigInt(j));
   ql=l;qh=h;a[m+1]=floor(-qh,BigInt(m+1));b[m+1]=ceil(-ql,BigInt(m+1));
  }
 }rl.push(a);rh.push(b);
}
const fact=[1n];for(let j=1;j<=100;j++)fact.push(fact.at(-1)*BigInt(j));
const rho=[],V=[];
for(let n=0;n<=40*Number(K);n++){
 const j=Math.floor(4*n/Number(K)),x=BigInt(4*n-j*Number(K));
 let R=Q;
 if(j>=4&&j<rh.length){
  const c=rh[j];R=0n;
  for(let k=N;k>=0;k--)R=c[k]+ceil(R*x,K);
  R+=tail;
 }
 const B=ceil(Q,fact[Math.floor(n/Number(K))]);
 rho[n]=R<B?R:B;
 if(n<=2*Number(K))V[n]=Q;
 else V[n]=V[n-1]+ceil(V[n-Number(K)],BigInt(n-1)-K);
}
const g=[],u=[];
for(let n=0;n<=40*Number(K);n++){
 if(n<K){g[n]=ceil(Q*K,BigInt(n||1));u[n]=2n*g[n];continue;}
 g[n]=ceil(K*rho[n-Number(K)],BigInt(n));
 u[n]=n<=3*Number(K)?ceil(2n*Q*K,BigInt(n)):ceil(K*(V[n]+rho[n-Number(K)]),BigInt(n));
}
function lines(E,A){
 const out=[[0n,Q,Q]];const CE=2n*E,DD=CE**5n;
 for(let i=A;i<E/2n;i++){
  const z=E-2n*i,C=20n*z**3n*CE*CE-48n*z**5n;
  const wh=Number(ceil(K*(i+1n),A)),rh=Number(floor(K*(i-A),A));
  out.push([i+1n,ceil(C*V[wh],DD*i),ceil(C*rho[rh],DD*i)]);
 }
 return out;
}
function one(E,A){
 const Ce=2n*E,DD=Ce**4n;
 let S=0n,Ab=0n;
 for(let i=A;i<E/2n;i++){
  const z=E-2n*i;
  let b=20n*z*z*Ce*Ce-48n*z**4n,bden=DD;
  if(24n*z*z>5n*Ce*Ce){b=25n;bden=12n;}
  const s=Number(floor(K*(E-2n*(i+1n)),2n*A)),D=s<Number(K)?Q:rho[s-Number(K)];
  const wh=Number(ceil(K*(i+1n),A)),rh=Number(floor(K*(i-A),A));
  Ab+=ceil(b*D*V[wh],bden*i*Q);
  S+=ceil(b*D*rho[rh],bden*i*Q);
 }
 S+=4n*rho[Number(floor(K*(E-2n*A),2n*A))];
 return [Ab,S];
}

const E=8000n,A=264n,B=A,X=lines(E,A),Q24=10n**24n,C0=ceil(Q*56146n,100000n),uF=u.map(Number),gF=g.map(Number),AF=Number(A),KF=Number(K),cF=Number(C0);
const ratios=[];
for(let k=100;k<=165;k+=2){ratios.push({k,den:[9500000+70000*k,7000000+95000*k,10000000+87500*k,8750000+100000*k]})}
let S=0n,T=0n;
for(let i=0;i<X.length;i++){
 const [v,Av,Hv]=X[i],vf=Number(v);
 for(let j=0;j<=i;j++){
  const [y,Ay,Hy]=X[j],yf=Number(y);
  const L=84990*Number(E)-70000*(vf+yf),M=99990*Number(E)-87500*(vf+yf),l=[L-25000*vf,L-25000*yf,M-12500*vf,M-12500*yf];
  const AP=Av*Ay,HP=Hv*Hy, APf=Number(AP), HPf=Number(HP);
  let best=Infinity,kbest=100;
  for(const {k,den} of ratios){
   const t=Math.min(l[0]/den[0],l[1]/den[1],l[2]/den[2],l[3]/den[3])*KF/AF;
   const n=Math.floor(t*100),m=Math.floor(t*k);
   const v=APf*(uF[n]*gF[m]+uF[m]*gF[n])+HPf*(cF*(gF[n]+gF[m])+2*gF[n]*gF[m]);
   if(v<best){best=v;kbest=k}
  }
  const k=BigInt(kbest),d=[9500000n+70000n*k,7000000n+95000n*k,10000000n+87500n*k,8750000n+100000n*k],lB=l.map(BigInt);
  let n=lB[0],r=d[0];for(let i=1;i<4;i++)if(lB[i]*r<n*d[i]){n=lB[i];r=d[i]}
  const n1=Number(K*100n*n/(r*A)),n2=Number(K*k*n/(r*A)),g1=g[n1],g2=g[n2],u1=u[n1],u2=u[n2],mult=i===j?1n:2n;
  S+=mult*AP*(u1*g2+u2*g1);
  T+=mult*HP*(C0*(g1+g2)+2n*g1*g2);
 }
}
const a=ceil(S*E*E*Q24,(Q**4n)*A*B),b=ceil(T*E*E*Q24,(Q**4n)*A*B);
const direct=711607672162318124793600n-2n*(100606430318217931914455n+7043182719069n)-a-b-10n**17n;
console.log([a,b,direct,40063838157737053147687n-direct+673754451356253142229304n].map(String));
```

Combining just this direct reserve, just the whole coupled square+mixed lower above, and just the high–high adverse tail .040063838157737053147687M leaves the actual sufficient high–high lower .292250527739856482756200M. The earlier mixed, square and outside bank credits are not added. The threshold remains unproved at fixed targets.
