# Exact same-band coupling of the positive first term and sign companion

GPT and ZL. Same native fixed-even p5, \(a=.15733\), \(H=T_1\), \(S=P+H\), \(U=F_0-P-H\), \(K=[S,U_-]/M\), \(t=[H,H]/M\) all on original true p+n=N and W,M. Write \(L_1=(T-H)_+\), \(T_-=T-H-L_1\le0\), \(m=[P,L_1]/M\). On a hypothetical \(G_w=0\) target the two exact distinct known identities give
\[
 \frac{D_{\rm out}}M=\frac{[P,T_-]}M+m+\tfrac12\bigl(K-[S,U_+]/M-t\bigr)+o(1).
\]
No PSD, angular independence, or unconditional claim on the remaining \(K-t\).

Take the exact disjoint .0002 least-prime bands \((\ell_i,r_i]\) from .010 to a of the [independently audited actual banded positive companion](../gpt-zl-binary-flat-native-banded-positive-companion-50606655/README.md). Let \(L_i\) be those same genuine rank2/3 positive score magnitudes. For .080≤\(\ell_i\), their true union is exactly \(L_1\): the excluded B cannot meet positive T in rank2/3; H has clipped all positive ranks above a; actual squarefree/unit and W conventions match. Grid from .010 with period .0002 hits .080 exactly, no straddle. Below .080 it is valid only as a positive subset of actual \(U_+\), never an extension of native T. On each band let \(m_i=[P,L_i]/M\). The true same-target positive-companion comparison, using an actual high-floor rough lower against the same literal \(L_i\), gives
\[
 [P+H,L_i]/M\ge m_i+\Phi_i(m_i)+o(1)
\]
with the already audited .75-Lipschitz nonincreasing, nonnegative directed step function \(\Phi_i(t)\). For below .080 use just \(\Phi_i(0)\) since \(m_i+\Phi_i(m_i)\ge\Phi_i(0)\). For above use the **same individual band** actual prime/least-mark upper receipt \(\overline m_i\) from the published [786ad30 .92757783 cap](https://github.com/MakiseKurisu816/goldbach-research/blob/786ad30/papers/gpt-zl-binary-flat-direct-native-shared-least-mark-first-term/README.md). Its original first proof precisely drops every negative T and bounds the entire L1 positive sector, and the prescribed literal q proof and normalized directional delay work unchanged when only a sub-band is retained. Our grid band edges are multiples of the first calculation's .00001 step, including a's truncated last band. In particular \(\sum_{\ell_i\ge.080}\overline m_i\) exactly reproduces their published 927577826892420918935911 ticks. There is no averaging or contradiction between the two genuine same-target comparisons, and \(m_i-\Phi_i(m_i)\) is increasing.

Subtract the same true companion once and keep \([P,T_-]\) as its own signed observable:
\[
 D_{\rm out}/M\le [P,T_-]/M+\tfrac12(K-t)
 +\tfrac12\left(\sum_{\ell_i\ge .080}[\overline m_i-\Phi_i(\overline m_i)]
                 -\sum_{\ell_i< .080}\Phi_i(0)\right)+o(1)
\]
on the same no-prime-pair condition. This does not follow from subtracting the uniform .50606655 positive companion from a signed first cap independently; it uses the m_i coefficient on the exact same measured bands. Correct subtraction also cannot be stacked with any other uniform lower on \([S,U_+]\) covering these bands.

Enhanced .555 true lower variant: in this expression the directed Q=10^24 receipts for below-.080 contribution, above-.080 \(\Phi_i(\overline m_i)\), total \(\overline m_i\), and outward half-profile are 78410122853787843740843, 24367782339267338638328, 927577826892420918935911, 412399960849682868278370. Thus half-profile <.412399961M. Ordinary .4999 only variant uses 68096464999859619439183 and 10892845197555947707884 and yields <.424294259M with the same prime caps. The exact corrected upper after dropping the remaining negative [P,T_-] only is therefore .412399961 + (K−actual t)/2 with valid slack; the original sufficient conditional difference \(K-t<3.64866361040\) remains open. This is not a standalone K−t assertion; its actual even dyadic mean is above this number by the exact relation \(K-t=G_w/M+2[P,T_1]/M+[P+T_1,U_+]/M+o(1)\). In particular the necessary upper must genuinely use the no-G branch or retained actual signed terms. No claim of completed proof.

## Exact replay

```js

const Q=10n**24n,E0=1000000n,A=157330n,DU=499900n,DL=555000n;
const ce=(a,b)=>(a+b-1n)/b,max=(a,b)=>a>b?a:b;
function logL(a,b){
 const p=a-b,q=a+b;let x=p,y=q,v=0n;
 for(let k=1n;k<=29n;k+=2n){v+=2n*Q*x/(k*y);x*=p*p;y*=q*q;}
 return v;
}
function isq(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x)return x;x=y;}}
function aPoly(v){return 12n*v**4n-24n*v**3n*E0+14n*v*v*E0*E0-2n*v*E0**3n;}
function F(v){return 30n*v*v*E0**3n-100n*v**3n*E0**2n+120n*v**4n*E0-48n*v**5n;}
const H=6000n,a0=H*A/E0,R=200n,RN=150,bins=Array(RN+1).fill(0n);
for(let i=a0;3n*i<=H;i++)for(let j=i;i+2n*j<=H;j++){
 const lo=max(j,H-i-j-2n),hi=H-i-j,Ss=H**2n-2n*((i+1n)**2n+(j+1n)**2n+hi**2n);
 const low=60n*i*j*lo*max(0n,Ss),bin=ce(R*low,H**5n);
 if(bin<=BigInt(RN))bins[Number(bin)]+=ce(Q*H,i*j*lo);
}
for(let i=a0;2n*i<H;i++){
 const ff=30n*i*i*H**3n-100n*i**3n*H*H+120n*i**4n*H-48n*i**5n,bin=ce(R*ff,H**5n);
 if(bin<=BigInt(RN))bins[Number(bin)]+=ce(Q*H,i*(H-i));
}
for(let j=1;j<=RN;j++)bins[j]+=bins[j-1];
const rank=108710690522979669893410n; // directed independent I4+I5+I6
const adv=73924790740740742375n+28649946428887491306087n+2071908579559506250000n+295801334701739813n;


const S=10000n,fi=Array(Number(5n*S)+1).fill(0n);
function logU(a,b){
 const p=a-b,q=a+b;let x=p,y=q,v=0n;
 for(let k=1n;k<=39n;k+=2n){v+=ce(2n*Q*x,k*y);x*=p*p;y*=q*q;}
 return v+ce(2n*Q*x*q*q,41n*y*(q*q-p*p));
}
for(let i=3n*S+1n;i<=5n*S;i++)
 fi[Number(i)]=fi[Number(i-1n)]+ce(logU(i-2n*S,S),i-S);
function Ku(v,y){
 const d=DU-y, ss=d*S/y;
 if(d<=3n*v)return ce(2n*E0*Q,d);
 if(ss<=3n*S)return max(ce(2n*E0*Q,d),ce(2n*E0*Q,3n*v));
 const si=ss<5n*S?ss:5n*S;
 return ce(2n*E0*S*(Q+fi[Number(si)]),v*si);
}
function group(l,r,D,step=10n,mi=0n){
 const poly=Q*(aPoly(r)-aPoly(l)),i2=poly/E0**4n+2n*logL(E0-l,E0-r)-(poly<0n?1n:0n);
 let i3=0n,k=0n;
 for(let v=l;v<r;v+=step){
  const y=v+step>r?r:v+step,z=2n*v*E0-3n*v*v,x=isq(z);
  i3+=20n*Q*(y-v)*z*x/E0**4n;
  k+=ce((y-v)*F(y)*Ku(v,y),v*E0**5n);
 }
 const base=(2n*E0*logL(D-A,A)/D)*(i2+i3)/Q;
 let p=0n;
 for(let h=1;h<=RN;h++)p+=max(0n,base-mi-ce(k*(rank+bins[h]),Q))/R;
 return [p,base,k];
}


const P0=20000n, PN=Number(P0),EL=100000n;
const drL=Array(PN*6).fill(Q),drU=Array(PN*6).fill(Q),dwU=Array(PN*6).fill(Q);
for(let i=PN+1;i<PN*6;i++){
 const j=BigInt(i);drU[i]=drU[i-1]-drL[i-PN]/j;drL[i]=max(0n,drL[i-1]-ce(drU[i-1-PN],j-1n));
 if(i>2*PN)dwU[i]=dwU[i-1]+ce(dwU[i-PN],j-P0-1n);
}
function markCap(l,r){
 let u=0n;
 for(let x=l/10n;x<r/10n;x++){
  const y=x+1n,j=P0*(99800n-y)/(2n*y),i=Number(j),f=ce(P0*(dwU[i]+drU[i-PN]),j);
  const P=30n*EL**3n-100n*x*EL**2n+120n*x*x*EL-48n*x**3n;
  u+=ce(P*f,EL**4n);
 }
 return u;
}
for(let D of [499900n,555000n]){
 const W=200n;let low=0n,high=0n,sum=0n;
 for(let l=10000n;l<A;l+=W){
  const r=l+W>A?A:l+W;
  if(l<80000n)low+=group(l,r,D,10n,0n)[0];
  else{const m=markCap(l,r);sum+=m;high+=group(l,r,D,10n,m)[0];}
 }
 console.log([D,low,high,sum,ce(sum-low-high,2n)].map(String));
}
```
