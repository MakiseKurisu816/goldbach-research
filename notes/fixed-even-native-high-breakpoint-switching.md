# Breakpoint switching on the genuine .15733 prime-facing lower

**GPT and ZL.** Same prescribed even target, native radial weights, $P,H,M$, and exact saturated physical front as in the [adaptive replay](fixed-even-native-high-adaptive-saturated-front.md). The no-pair necessary physical excess rises from $.011843446351876933704583M$ to $.011978969769404441011466M$, before the inherited vanishing errors. This replaces the previous receipt. No actual upper on the remaining signed statistic is obtained.

## Same score, resampled charges

Do not change the genuine marks, placement guards, original occupied boxes, doubled reservations, or the cap on the full front $V$. In each original $(x,y)$ box take $0\le t\le F-k_0$. The rounded lower for the net paid score is exactly as in the previous replay. In tick notation the higher-rank bill starts with $\lceil t\,v_h/Q\rceil$ and adds one ceiling $\lceil (t-b_i)_+a_i/d_i\rceil$ per actual outward rank-four or rank-five box, where $b_i=w_i-k_0\ge0$, and $a_i/d_i$ are the old rational angular multipliers. The resulting bill is multiplied by $K/Q$ with upward rounding; the gross contribution is rounded down. The unused $t=0$ has net zero.

Instead of relying on a candidate grid, select a candidate from the piecewise-linear surrogate in which the slopes $a_i/d_i$ are rounded up to $1/Q$, with final ceilings temporarily left out. The initial derivative scaled by $Q^2$ is $HQ-Kv_h$; each crossed breakpoint subtracts $K\lceil Q a_i/d_i\rceil$. Thus the first breakpoint with nonpositive derivative, or the right endpoint if there is no such breakpoint before it, is an admissible candidate. Evaluate it and the right endpoint by the original **fully directed** formula; no maximization property for the rounded certificate is assumed.

The actual outward rank-four and rank-five angular mesh widths are reduced from $100$ to $50$, and from $250$ to $125$, respectively, in the same scale $E=10^5$. The angle boundaries $y_a,y_b$, ordered simplex and contained $.170$ bonus tests are retained on each refined box. These are covers with the same per-box inequalities: the original four-factor polynomial and five-factor product bounds use box extrema, and every weight denominator uses actual lower endpoints. Refining their covers does not change the marked population or add any new mass. Higher ranks keep the original $v_h$ bound. The outer $(x,y)$ mesh is unchanged.

## Directed replay

```js
const E=100000n,Q=10n**24n,K=3441243000000000000000000n,S=10000n,Sm=10000,NN=100000,ce=(a,b)=>(a+b-1n)/b,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;

function upgrade(D,x,X,Y,e){
 for(let d=58450n;d>=55000n&&d>D;d-=20n){
  const mL=2n*d-E+22n,mH=(57n*E-64n*d)/96n-7n;
  const l=mL-x,u=mH-X,w=d-X-Y;
  if(d-mH<=33336n)break;
  if(l<=0n||2n*l+4n>u||w<=2n*e+4n)continue;
  if(d-mH<=2n*Y+4n||X+Y+e+l>=49980n)continue;
  if(e>u&&(w+4n>4n*u||2n*e+2n*l+4n>w||5n*e+6n>2n*w))continue;
  return d;
 }
 return D;
}


const AA=Array.from({length:11},()=>Array(NN+1).fill(0n));for(let i=Sm;i<=NN;i++)AA[1][i]=Q;for(let j=2;j<=10;j++)for(let i=j*Sm+1;i<=NN;i++)AA[j][i]=AA[j][i-1]+ce(AA[j-1][i-Sm],BigInt(i-Sm-1));
const P=[[11150,11000,11100,11300,22800,490],[12050,11100,12000,12100,21700,540],[12900,12000,12800,13000,20900,550],[13600,12800,13500,13700,20400,500],[14100,13500,14000,14200,19900,410]].map(a=>a.map(BigInt));
const fs=[5,10,15,20,25,30,35,40,50,60,70,80,90,100,110,125,140,150,175,200,225,250,275,300,350,400,450,500,550,600,700,800,900,1000,1100,1200].map(i=>BigInt(i)*Q/100n);
const cM=new Map();function C(z){if(!cM.has(z)){let h=E-2n*z;cM.set(z,Q*(5n*h**3n*E**2n-3n*h**5n)/(2n*E**5n));}return cM.get(z);}
const fmin=(z,Z)=>min(z,E-Z),fmax=(z,Z)=>2n*z<=E&&2n*Z>=E?E/2n:min(Z,E-z);
function logLo(p,q){let z=0n;for(let j=1n;j<=25n;j+=2n)z+=2n*Q*p**j/(j*q**j);return z;}
const totals=[];let total=0n,old=0n,changes=0;
for(let [e,xa,xb,ya,yb,k100] of P){let gain=0n,act=0,gross=0n,rest=0n;const k=k100*Q/100n;
for(let x=xa;x<xb;){let X=min(x+50n,xb);for(let y=ya;y<yb;){let Y=min(y+50n,yb);if(y<17000n)Y=min(Y,17000n);let T=E-X-Y,V=E-x-y,D=min(min((E+y)/2n,(57n*E-96n*Y)/64n),144790n-4n*Y)-10n;D=upgrade(D,x,X,Y,e);let d=D-X-Y;
if(d<=2n*e){y=Y;continue;}let H=2n*E*logLo(d-2n*e,d)/d,blo=2n*(x*x+y*y+T*T)-E*E,bhi=2n*(X*X+Y*Y+V*V)-E*E,r3=60n*T*max(0n,blo)*Q/E**3n,F2=Q-C(x)-1n;
let F=r3,Fold=ce(60n*V*max(0n,bhi)*Q,E**3n);if(y>=17000n){Fold=x>=12000n?4n*Fold:ce(11n*Fold,5n);const zr=60n*(blo<0n?V:T)*blo*Q;F=(zr<0n?-ce(-zr,E**3n):zr/E**3n)+F2*E**2n/(X*Y);}
const k0=min(k,Fold),cap=F-k0;if(cap<=0n){y=Y;continue;}const ts=fs.filter(s=>s<=cap);ts.push(cap);
const zi=Number(ce(S*V,e)),vh=ce(E*AA.slice(4).reduce((a,z)=>a+z[zi],0n),T),pieces=[];function extra(z,Z){return Z>=ya&&z<=yb?Z:0n;}
for(let z=e;z*2n<V;){let Z=z+50n;if(z<ya)Z=min(Z,ya);if(z<yb)Z=min(Z,yb);
const u=max(z,T-Z),U=V-z;if(u<=U){const a= C(fmax(x,X))+C(fmax(y,Y))+C(fmax(z,Z))+C(fmax(u,U))-Q-C(fmin(x+y,X+Y))-C(fmin(x+z,X+Z))-C(fmin(y+z,Y+Z))-3n;
const w4=max(k,(max(0n,a)+(min(y,min(z,u))>=17000n?F2:0n))*E**2n/(X*(Y+extra(z,Z)+extra(u,U))));pieces.push([w4-k0,E*(Z-z),z*u]);}
z=Z;}
for(let z=e;3n*z<V;){let Z=z+125n;if(z<ya)Z=min(Z,ya);if(z<yb)Z=min(Z,yb);
for(let u=z;2n*u<V-z;){let U=u+125n;if(u<ya)U=min(U,ya);if(u<yb)U=min(U,yb);let v=max(u,T-Z-U),VV=V-z-u;if(v<=VV){let w5=max(k,2880n*Q*y*z*u*v/(E**3n*(Y+extra(z,Z)+extra(u,U)+extra(v,VV)))+(min(y,min(z,min(u,v)))>=17000n?F2*E**2n/(X*(Y+extra(z,Z)+extra(u,U)+extra(v,VV))):0n));pieces.push([w5-k0,E*(Z-z)*(U-u),z*u*v]);}u=U;}z=Z;}

let best=0n,bb=0n;
function price(t){let b=ce(t*vh,Q);for(const [kink,a,bDenom] of pieces){if(t>kink)b+=ce((t-kink)*a,bDenom);}
const p=ce(K*b,Q);return [t*H/Q-p,p];}
for(const t of [cap]){const [net,p]=price(t);if(net>best){best=net;bb=p;}}
old+=best*(X-x)*(Y-y)/(E*E);
const active=pieces.filter(([b])=>b<cap).sort(([b],[c])=>b<c?-1:b>c?1:0);
let grad=H*Q-K*vh,pivot=cap;
for(const [b,a,denom] of active){grad-=K*ce(Q*a,denom);if(grad<=0n){pivot=b;break;}}
const [newNet,newPay]=price(pivot);
if(newNet>best){best=newNet;bb=newPay;changes++;}

if(best>0n){let vol=(X-x)*(Y-y);gain+=best*vol/(E*E);gross+=(best+bb)*vol/(E*E);rest+=ce(bb*vol,E*E);act++;}y=Y;}x=X;}
totals.push([gain,act,gross,rest].map(String));total+=gain;}
return {total:String(total),old:String(old),changes,totals};
```

The older full grid, with the original inner meshes but with the same piece pricing, reproduces 7112395082149651333797 surplus ticks. Adding its breakpoint candidate alone raises that to 7134080960411172770721. The refined mesh with only breakpoint and endpoint gives **7247918499677158640680** surplus ticks, with phase receipts 1076741502582034688082, 4844965230981662941960, 1176132971968998324531, 145022871797925269645, and 5055922346537416462. Use only the refined result; do not add these comparisons.

Add the unchanged doubled-and-low receipt 20277455958885480463230 exactly once to get 27525374458562639103910 ticks for the positive term. The unchanged three other terms in the same fold give physical lower 1695328512068469208036315 ticks for $(G_w+[P,H])/M$. Subtract the unchanged upper 1683349542299064767024849 ticks on $I_H$, obtaining the claimed 11978969769404441011466 no-pair signed ticks.

On the same contact-free cells of length $N^{.15732}$ this forces the centered off-shift square to be at least $(.00014349-o(1))M^2/\nu$ on a hypothetical counterexample. A genuinely uniform upper $.0001434M^2/\nu+o(M^2/\nu)$ on that statistic would contradict it. That upper, and an effective finite bridge, are not supplied here. The equal-$.110$ auxiliary and prime-or-semiprime result are not used.
