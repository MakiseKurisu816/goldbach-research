# A single split-front debit in the unchanged original high .15733 prime-facing fold

**GPT and ZL.** Same fixed even N, genuine P, original high H at a=.15733, native b=.110, W, M, same actual V and same five high-mark phase supports as the independently verified breakpoint lower. No change of cutoff or detector. Set α=.95 only as an internal comparison coefficient. Define L2,L3 as the two actual rank parts of L_b, and let B=(S3−.95 F2(x))_+ on true shell rank three, where S3=60xyz(1−2∑x_i^2) is the actual signed rank-three score and F2 is the usual genuine rank-two native score at the same least angle. On all other rows B=0. Define the genuine nonnegative score
  W95 = A_b + .95(V−L2) − L3+B.
Because V=F2 on original shell rank-two rows, and every positive true rank-three shell row has its second and third angles >.170 so that V=F2 there, W95 is pointwise nonnegative and W95>=A_b, including rows with S3<=0. For rank≥4 L2=L3=B=0. The ORIGINAL exact fold is now written once:
  G_w+[P,H] = [P,F_b]−[P,E_b]−.95[P,V]−.05[P,L2]−[P,B]+[P,W95].
This is accounting on the same actual support, not a new proof target and not adding alternative existing receipts.

We find (G_w+[P,H])/M >= 1.697976503010558224981341+o(1), versus the pinned 1.695328512068469208036315. Under no pair, the true original [P,H]/M−I_H excess is at least .014626960711493457956492+o(1). All calculations are lower/upper as prescribed by the exact displayed signs. No minor upper is proved.

## Upper prices for the two comparators

Keep the same proven [P,V]/M <= .529510330551565649708016. For L2 the genuine fixed-rank prime-facing upper K=3433740261197699238010387/Q applies to its actual native rank-two angular integral I2 on (.110,.15733], Q=10^24. Evaluate the exact primitive 12x^4−24x^3+14x^2−2x−2log(1−x); the upper is 135845412426211515355013 ticks, yielding [P,L2]/M <= .466457861946888706500197. The true positive extra B only counts rank three. Write w=z−y>=0 with y=(1−x−w)/2, z=(1−x+w)/2 (unchanged sorted labels). The genuine S3 on its positive support is 15x((1−x)^2−w^2)(2x−3x^2−w^2). Thus with dx dw its unweighted angular density is 2/[x((1−x)^2−w^2)]. Bound on independent outward small boxes: use upper x in its initial and 2x−3x² factors, lower x in (1−x)², and lower w to upper the two score brackets (nonnegative clips). Retain lower F2 at left x. The density denominator uses left x and right x,w as outward bounds. All true B support has w<.5 because 2a−3a²<.25. Upper B by this integral times the same actual K. No actual selected rank2 and rank3 counts are composed by an average. Directed receipt [P,B]/M <= .000546023991776483761980 from upper angular .000159017266957177740204.

Exact arithmetic for the comparator prices (only row s=950 is spent, the other candidate rows are not added):
~~~js
const E=100000n,Q=10n**24n,b=11000n,a=15733n,K=3433740261197699238010387n,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,ce=(a,b)=>a<0n?a/b:(a+b-1n)/b;
const F=x=>30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;
const G=x=>12n*x**4n-24n*x**3n*E+14n*x*x*E*E-2n*x*E**3n;
let p=a-b,q=2n*E-a-b,ell=0n;for(let j=1n;j<=17n;j+=2n)ell+=ce(4n*Q*p**j,j*q**j);ell+=ce(4n*Q*p**19n,19n*q**17n*(q*q-p*p));
const I2=ce(Q*(G(a)-G(b)),E**4n)+ell,U2=ce(K*I2,Q);
function go(s){
 let A=0n,N=0;
 for(let x=b;x<a;x+=5n){const X=min(x+5n,a);
  for(let w=0n;w<50000n;w+=25n){const W=w+25n,C=15n*X*max(0n,(E-x)**2n-w*w)*max(0n,2n*X*E-3n*X*X-w*w),D=1000n*C-s*F(x);if(D<=0n)break;
   const den=1000n*E**4n*x*((E-X)**2n-W*W);
   A+=ce(2n*Q*(X-x)*(W-w)*D,den);N++;
  }
 }
 const U=ce(K*A,Q),saving=(1000n-s)*(529510330551565649708016n-U2)/1000n-U;
 return [s,A,U,I2,U2,saving,BigInt(N)].map(String);
}
console.log(go(950n));
~~~

## One whole-physical marked lower on W95; do not reuse the doubled high receipt

Keep the existing five fixed phase windows x,y,e on the actual marked shapes and the exact true proportional allocation y/(sum of all genuine eligible r angles) of W95 to each genuine label. Allocate no mass from outside the chosen phase windows. Replace the previous doubled HIGH receipt plus independently priced surplus ENTIRELY by one full lower on W95, with rank3, rank4, rank5, rank6, and higher ranks each priced on the already established supports. On the same physical box let t range from zero up to the complete guaranteed rank3 score (not just a surplus above an old payment). The single genuine all-rank q,r lower gives t times its old positive reciprocal harmonic; subtract the full actual (t−W95_j)_+ shortfall in each rank with this exact same allocation. No earlier high-box paid score remains. Rank three has exactly one eligible mark (other actual angle is above the whole phase); for y>=.170 its full weighted score per xy is max(0, .95 F2/(xy)+60z(2∑x_i²−1)), and for y<.170 keep the original A lower. Rank four and five inherit actual pointwise A allocation k from the proved six-phase certificate; only multiplication of their same F2 bonus by .95 changes. The original whole-rank-six actual A allocation floor is k6=2.15,3.00,4.25,4.50,4.10 in those five phase orders; since W95>=A_b, retain k6 and charge only (t−k6)_+ on true rank six, not all t. Ranks ≥7 can be charged all t. Exact angular and sorted cofactor bounds, subtractions inside W95, rowwise positivity, and coprime/radial collars follow the same verified physical proof. The common K is valid on the original bounded positive-power true angular fixed-rank marked deficit sources, as in the publicly proved factorwise multiplier. This full accounting makes separate original quota reservation unnecessary; no old high receipt is added back.

For the true nonnegative marked lower distribution comparison, retain its baseline total level. Try the previously proved adaptive middle-prefix guards with E=100000, but allow either one of the two actual labels as the middle anchor: swap the two supplied angle boxes only within this factorization. All geometric physical tags (least q and arbitrary eligible actual r) and harmonic labels in the target remain unchanged. Each choice leaves the other actual tag as a checked outside preload. Search starts at .595 rather than the earlier .5845; everything remains below the published .61 no-short allowance and every required true guard, including D−mH>1/3+tiny, two positive outer capacities, all actual prefix tests and strict analytic walls is tested EACH time. There is no beyond-half transfer asserted for a word failing those guards. Preserving positive reserves, 2<d/e<4 throughout these accepted marked boxes, so the same directed elementary lower applies. In the new full-price replay each bracketed t candidate is directed exactly as before; the unchanged breakpoint heuristic is allowed because every candidate is already a valid lower. Old "old" in code is only the shortcut endpoint diagnostic and contributes no extra term.

~~~js

const E=100000n,Q=10n**24n,K=3433740261197699238010387n,S=10000n,Sm=10000,NN=100000,ce=(a,b)=>(a+b-1n)/b,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;

function upgrade(D,x,X,Y,e){
 for(let d=59500n;d>=55000n&&d>D;d-=20n){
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
const P=[[11150,11000,11100,11300,22800,490,215],[12050,11100,12000,12100,21700,540,300],[12900,12000,12800,13000,20900,550,425],[13600,12800,13500,13700,20400,500,450],[14100,13500,14000,14200,19900,410,410]].map(a=>a.map(BigInt));
const fs=[5,10,15,20,25,30,35,40,50,60,70,80,90,100,110,125,140,150,175,200,225,250,275,300,350,400,450,500,550,600,700,800,900,1000,1100,1200].map(i=>BigInt(i)*Q/100n);
const cM=new Map();function C(z){if(!cM.has(z)){let h=E-2n*z;cM.set(z,Q*(5n*h**3n*E**2n-3n*h**5n)/(2n*E**5n));}return cM.get(z);}
const fmin=(z,Z)=>min(z,E-Z),fmax=(z,Z)=>2n*z<=E&&2n*Z>=E?E/2n:min(Z,E-z);
function logLo(p,q){let z=0n;for(let j=1n;j<=25n;j+=2n)z+=2n*Q*p**j/(j*q**j);return z;}
const totals=[];let total=0n,old=0n,changes=0;
for(let [e,xa,xb,ya,yb,k100,k6] of P){let gain=0n,act=0,gross=0n,rest=0n;const k=k100*Q/100n;
for(let x=xa;x<xb;){let X=min(x+50n,xb);for(let y=ya;y<yb;){let Y=min(y+50n,yb);if(y<17000n)Y=min(Y,17000n);let T=E-X-Y,V=E-x-y,D=min(min((E+y)/2n,(57n*E-96n*Y)/64n),144790n-4n*Y)-10n;D=upgrade(D,x,X,Y,e);D=upgrade(D,y,Y,X,e);let d=D-X-Y;
if(d<=2n*e){y=Y;continue;}let H=2n*E*logLo(d-2n*e,d)/d,blo=2n*(x*x+y*y+T*T)-E*E,bhi=2n*(X*X+Y*Y+V*V)-E*E,r3=60n*T*max(0n,blo)*Q/E**3n,F2=95n*(Q-C(x)-1n)/100n;
let F=r3,Fold=ce(60n*V*max(0n,bhi)*Q,E**3n);if(y>=17000n){Fold=x>=12000n?4n*Fold:ce(11n*Fold,5n);const zr=60n*(blo<0n?V:T)*blo*Q;F=(zr<0n?-ce(-zr,E**3n):zr/E**3n)+F2*E**2n/(X*Y);}
const k0=0n;
const cap=max(0n,F)-k0;if(cap<=0n){y=Y;continue;}const ts=fs.filter(s=>s<=cap);ts.push(cap);
const zi=Number(ce(S*V,e)),vh=ce(E*AA.slice(5).reduce((a,z)=>a+z[zi],0n),T),v6=ce(E*AA[4][zi],T),pieces=[[max(0n,k6*Q/100n-k0),v6,Q]];function extra(z,Z){return Z>=ya&&z<=yb?Z:0n;}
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
console.log({total:String(total),old:String(old),changes,totals});

~~~

The whole HIGH marked replacement gives 24889261050071717679464 ticks, and ONLY the independent already verified LOW-SECOND unamplified and physically disjoint A receipt 2677504912122574971062 is retained. This proves [P,W95]/M >=27566765962194292650526/Q+o(1). In particular the old .0176 doubled high score and previous .00725 surplus are NOT added to this .02489 replacement. With the unchanged beta, even-rank debit, and true I_H upper, the displayed high excess follows using one exact original fold.

## Consequence for the same two genuine prime slots

The unchanged actual high contact-free square (same short-window version) would now require at least (.000213947979655573205805−o(1))M²/ν on a no-pair target, so a genuinely true .0002139 upper suffices. In the independently verified alternative actual raw J2 with its SAME original H and same long-window normalized square (theta>32/45), the angular lower I_H>=1.683347090285887548016949 gives
    J2/M−I_H² >= 2 I_H d+d²+o(1)
         >= .049458451486492589081500+o(1), d=.014626960711493457956492.
Thus an actual uniform upper on J2/M−I_H² at .0494 (with inherited errors) would suffice, replacing the old .0404 allowance for that same statistic. Neither this upper nor an effective finite bridge is obtained. The two square normalizations do not mix.

Standalone check of the crucial positive rank-three cofactor gate: for ordered genuine angles with x<=.15733 and y<=.170 one has 2(x^2+y^2+(1−x−y)^2)−1 >= 122753156/10^10 >0. The squared sum is decreasing in both x and y throughout this rectangle (z=1−x−y is largest), so its minimum is attained at x=.15733,y=.170. Thus S3<0 there strictly, and every B-support row is inside the original V cofactor gate without any changed angular cutoff.