# A direct fixed-even .033 criterion with a rank-16 exterior

**GPT and ZL.** We isolate a new actual residual with both least-prime exponents above .033 and total rank at most 16. After removing the complete .033–.040 selected square on that support, a lower bound of **−0.20506M** on the remaining signed block suffices. No such bound is proved.

This is independent of the .028→.033 signed shell and of the selected .030 crossings. No previous positive square or crossing credit is added. Keep the literal native squarefree target-unit support, central smooth symmetric weight, and original flat C kernel. Write P for actual prime weight, S_b=S1_{P^->N^b}, B_b=P−S_b, M=𝔖(N)J_N. Equation [P,P]=2[P,S_b]−[S_b,S_b]+[B_b,B_b] is exact. At b=.033 we get
  [P,P] > .410102475171521 M + [B_.033,B_.033]
for each sufficiently large fixed even N. The rank cutoff and the positive square are quantified below. The untruncated inequality does not depend on either one.

Apply the same analytic transfer as the [audited direct .030 estimate](fixed-even-flat-paired-030-adverse-cross-direct-core.md). In the two-S term both raw divisor exponents v,w ≤ .5+o(1) even if b changes. On each fixed finer angular cell (upper raw exponents v,w) choose equal medium level tau with
 tau=min((.84990−.95v−.7w)/1.65,
         (.84990−.7v−.95w)/1.65,
         (.99990−v−.875w)/1.875,
         (.99990−.875v−w)/1.875).
Two Bettin–Chandee Poisson exponent walls hold with margin .00010 throughout, full modulus arrays aggregated with actual d/e and their independently valid one-arm medium sieve weights. Use joint finite tiny-root mask with Y=exp(L^.75) and O(log L) order, assigning each merged target root to one arm. Coprimality is exact on true compatible progressions; restore unwanted common big primes only in reciprocal centers, by sum 1/p², target prime losses O(L/Y), and rare squares. Rescale n and m radial logs with smooth partitions to preserve clipped near-root edge; analytical subdivisions refine after N→∞ inside each fixed outward enclosure.

Normalized common sieve parameter is s=tau/b. Relative to cofactor unit e^−gamma, effective m′=omega(s), g′=rho(s−1)/s, u′=m′+g′ for s≥1; for s<1 use true upper F(2) at weaker floor N^(tau/2), zero lower, so m′=g′=1/s. The simultaneous upper and lower use U1 U2 and U1 L2+L1 U2−U1 U2. The absolute harmonic correction is (u1′g2′+u2′g1′)A1A2/b². The separate correction in the signed center is at most [.56146(g1′+g2′)+2g1′g2′]|H1H2|/b² since |m′−e^−gamma|≤g′. Here A_i is atomic mass1 plus C(v)omega(v/b)dv/b; H_i is atomic1 minus C(v)rho(v/b−1)dv/v; all ratios use genuine signed/unsigned divisor harmonics only for the zero mode. Pure [S_b,S_b] term is P_0(b)², P_0=60b−450b²+1360b³−1520b⁴ by exact Dickman moments. For [P,S_b], use true weighted ordinary BV with strict reserve for v≤.5−δ; on v>.5−δ genuine rough k and prime N−dk count O_b(M/d) per frozen divisor d by crude positive two-root Selberg up to fixed small power, so cubic C costs O_b(δ⁴M), vanish as δ→0. Half-gap and directional midpoint are paid conservatively by unsigned gap and signed absolute gap, as old exact .070 sieve midpoint. The continuous upper kernel B(v)=C(v)/(.5−v) is bounded by global maximum 25/12 when left t=.5−v lies above sqrt(5/24), otherwise by left endpoint. Atom cost ≤4rho(.5/b−1).

Clipped polynomial tails: for b≤.036 and u=v/b≥.5/b, bound each unit interval by ∫|dρ|≤1/floor(u)! and |C(bu)|≤20m_k³+48m_k⁵, m_k=(.036(k+1)−.5)_+. Start k≥13, divide by b, sum factorial. Pure share <1e−7 after applying 2P−P². Code directed exact Dickman Taylor plus outward Buchstab grid; pair grid E=3000, one-prime E=10000. For b=.033 unsigned/signed one-prime costs 100606430318217931914455 and 7043182719069; paired absolute/signed costs 100292236339743333454063 and 531451550362 ticks at 1e24. Pure 2P−P² 711607672162318124793600, direct lower 410102475171521110522127. Repeat b=.034/.035/.036 yields direct >.344472320328 / .275247787506 / .202444550709 M. These change physical supports and are alternate, not additive.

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
function pair(E,A,B,w){
 const X=lines(E,A),Y=lines(E,B);
 const c=ceil(Q*56146n,100000n),den=w?16n:80n,Ks=w?[32n,34n,37n,38n]:[132n,132n,150n,150n];
 const gMin=(p,q)=>p<q?p:q;
 let S=0n,T=0n;
 for(const [v,Av,Hv] of X)for(const [y,Ay,Hy] of Y){
  const L=84990n*E-70000n*(v+y),M=99990n*E-87500n*(v+y);
  const l=[L-25000n*v,L-25000n*y,M-12500n*v,M-12500n*y];
  let p=l[0],r=Ks[0];for(let i=1;i<4;i++)if(l[i]*r<p*Ks[i]){p=l[i];r=Ks[i];}
  const n1=Number(K*den*p/(100000n*r*A)),
  n2=Number(K*den*p*(w?3n:1n)/(100000n*r*B*(w?2n:1n)));
  const g1=g[n1],g2=g[n2],u1=u[n1],u2=u[n2];
  S+=Av*Ay*(u1*g2+u2*g1);
  T+=Hv*Hy*(c*(g1+g2)+2n*g1*g2);
 }
 const K0=10n**24n;
 return [ceil(S*E*E*K0,(Q**4n)*A*B),ceil(T*E*E*K0,(Q**4n)*A*B)];
}
function get(E){const A=17n*E/1000n,B=28n*E/1000n;
 return {a:one(E,A).map(x=>ceil(x,10n**18n)),b:one(E,B).map(x=>ceil(x,10n**18n)),cross:pair(E,A,B,true),sq:pair(E,B,B,false)};
}

const E=3000n,K24=10n**24n;
const P=n=>60n*n*10n**21n-450n*n*n*10n**18n+1360n*n**3n*10n**15n-1520n*n**4n*10n**12n;
for (let b of [33n,34n,35n,36n]){
 const B=3n*b,BB=one(10000n,10n*b).map(x=>ceil(x,10n**18n)),D=pair(E,B,B,false),P0=P(b);
 const p2=2n*P0-ceil(P0*P0,K24),direct=p2-2n*(BB[0]+BB[1])-D[0]-D[1]-10n**17n;
 const fmt=i=>String(i);
 console.log({b:fmt(b),BB:BB.map(fmt),D:D.map(fmt),P:fmt(P0),pure:fmt(p2),direct:fmt(direct)});
}
```


## Expanded, independently checked physical rank cutoff

Use exactly the true fixed-target support and bracket of the direct estimate just proved. The present positive absolute price is on total native rank at least K, counted with all signs; no earlier terms are added.

Actual directed Q=10^24 total-rank tail receipts:
 >=17 223152666679899629581572;
 >=18 185292025020441645695283;
 >=19 32944783406969151798449;
 >=20 31661052732497117088796;
 >=21 3858426797650959350676.
Hence actual .033 both-high lower >=−.18694M on total rank <=16 suffices; alternatively >=−.22480M on total rank <=17 and >=−.37715M on total rank <=18 suffice. They remain open.

Independent proof of the changed rank-shape component. Let true angles be x_i=log p_i/log n, sum 1. A uniformly chosen actual j-subset has selected sum v, expectation j/r. For a fixed cut c, the literal product is at most N^c when v<=c. Use either shifted Markov, or put a uniformly random arrangement into k=floor(r/j) disjoint j-blocks. All block excesses above j b are nonnegative and their sum is <=1−rb; a bad block has excess >c−jb. Hence at least k+1−ceil((1−rb)/(c−jb)) groups are good whenever this expression is positive; complements and integer cases use strict bad >. For convex ramps ((c−v)_+)^h, h=1,2,3, Jensen gives sum over all subsets >= binom(r,j)(c−j/r)^h when positive. Pointwise shape coefficient envelopes can then be averaged against the genuinely selected harmonic weights, not asserted as a conditional angular distribution on actual fixed-N rows. The N-scale angle differs from the true angle by o(1) on the fixed central support. Enclose this discrepancy inside each actual frozen-subset bound before taking the reciprocal harmonic limit; the angular functions are continuous here, and the endpoints of the finite positive harmonic cells have measure zero. Shape product envelopes are nondecreasing in v to the cap.

Rank 2 uses ONLY exact monotone D(v)=1−C(v) when selected v<=1/2 (then it is smaller), and cap 1 otherwise. Do not compare with the full product AM–GM ratio: at v=.30, D=.85536>4v(1−v)=.84. On original caps this repair leaves exact totals unchanged. Rank3 has absolute <=60 prod x, rank5 exact absolute 2880 prod x. Rank4 is R/prod(2x)=90 E|X|−15g(0), where X=sum independent symmetric uniform widths. Pairwise equalization makes the pair sum more peaked (direct trapezoid CDF), and convolution with any symmetric unimodal remainder preserves peakedness for centered intervals. Equal-four gives E|X|=7/30, g(0)=4/3; therefore R rank4 is nonnegative and <=45 prod(2x) because E|X|<=1/2. These ranks admit grouped product shape factor (v/j)^j((1−v)/(r−j))^(r−j) relative to 1/r^r.

For r even >=8, R is bounded by 2^r[10 prod of smallest4 / sum smallest4 +148.5 prod of smallest6 / sum smallest6]. Indeed after finite difference the two coefficients are 15,180; differentiate r−4 or r−6 largest independent uniforms. Signed derivative atoms have equal positive and negative mass, giving half variation against nonnegative rest density. Peak caps 4/(3 sum smallest4) or 33/(20 sum smallest6) follow by equal-width peakedness. The same proof at r=6 yields the sharper sum 64[10 prod smallest4 / sum smallest4 +297 prod all_6] directly, using g(0)<=33/20. For any such factor with s smallest angles, if j>=s use mean <=v/j and normalize by 1/(s r^(s−1)). If j<s freeze the sum u<=v of the actual j smallest; the remaining s−j smallest have sum <=(s−j)(1−u)/(r−j). The ratio upper is (u/j)^j((1−u)/(r−j))^(s−j)/[u+(s−j)(1−u)/(r−j)]. It increases on u<=j/r: set B=s−j, C=r−j, q=u/(1−u), log derivative sign is −BCq²+[(j−1)C+(1−B)B]q+jB, concave, nonnegative both endpoints. Normalize by 1/(s r^(s−1)) and cap at 1 thereafter. Odd r>=7 vanish identically.

The actual sum over each pair of frozen literal subsets uses ONE actual CRT progression because opposite marked divisors are coprime on target-unit rows. They may have individually any cap through .650: only c+d<=.990 is needed, giving progression length >=N^.010. Use Selberg support exponent R=(1−c−d)/2−.00005, so lattice rounding exponent strictly smaller by .00010; omitted other constraints give a positive upper. For both endpoints sift at any fixed z<=.033. Euler factors are two true roots except merged at primes dividing N; frozen primes >=N^.033 pose no additional roots. Positive total Euler weight (1+o)e^{2 gamma} z² L²/𝔖(N); normalized products of Bernoulli nu(p)/p have log-exponent law z(D_1+D_2) with independent standard Dickman D_i (density e^−gamma ρ). Uniform characteristic functions follow from ∑_{p|N} log p/p=O(log L), and all finite menu elements have strictly positive power margins. Consequently conditional constant is 1/[z² ∫_{u+v<=R/z}ρ(u)ρ(v)du dv]. The following are valid integer outward options:
1. Retain at least 1−2z/R by Markov, z=min(.033,R/3), using .317>e^−2gamma.
2. z=t=min(.033,R); exact unit triangle integral =1/2, upper 2.0001/t².
3. z=.033, t=min(R,.1089)>.033. On quadrant, ρ(u)ρ(v)>=1−log_+(u)−log_+(v) (use ρ>=max(0,1−log_+)), simplex integral at a=t/.033 lower 2a²−2a+1/2−a²log a. Use upward atanh log and small constant reserve.
4. Same z,t, exact directed Dickman lower double sum: H=4000, lower L_i of ρ(i/H) rounded down, sum i,j>=1, i+j<=floor(Ht/.033), count entire square inside. This is valid even when boundary is exact; outward Σ L_iL_j/(Q²H²) uses cumulative prefixes.
Any of four options is pointwise upper on this actual CRT progression. Take minimum for each rank pair and frozen caps. No policy of pushing past true cutoffs.

Harmonic density of chosen j **unlabeled** distinct primes at sum v is s_j(v/b)/(j! v), by differentiating unordered prime-Mertens convolution. Code uses right endpoint s_j and shape, left 1/v and ramp. The same rounded panel weight yields all prefix moments before exact binomial subtraction; this preserves upper directions. Rank pairs are ordered [F,G], each summand price minimizes its actual choices; both orientations counted once.

```js

const D=10000,Ev=10000n,bl=33n,Q=10n**45n,CAP=[0,...Array.from({length:85},(_,i)=>230+5*i)],T=Math.ceil(D*683/33);
const ceil=(n,d)=>(n+d-1n)/d;
const f=[1n];for(let i=1;i<=70;i++)f[i]=f[i-1]*BigInt(i);
const sj=Array.from({length:19},()=>[]);
for(let n=0;n<=T;n++)sj[1][n]=n>=D?Q:0n;
for(let k=2;k<=18;k++)for(let n=0;n<=T;n++)sj[k][n]=n>k*D?sj[k][n-1]+ceil(BigInt(k)*sj[k-1][n-D],BigInt(n-D-1)):0n;
const E=Ev;
function shape(r,j,s,v,full=false) {
 if(v*r>=j*E)return [1n,1n];
 const rj=r-j;
 if(full)return [r**r*v**j*(E-v)**rj,E**r*j**j*rj**rj];
 if(j>=s)return [(v*r)**(s-1n),(E*j)**(s-1n)];
 const B=s-j;return [r**(s-1n)*s*v**j*(E-v)**B*rj,
 E**(s-1n)*j**j*rj**B*(v*rj+B*(E-v))];
}
const rr=[];
for(let rn=2;rn<=30;rn++){
 if(rn>=7&&rn%2)continue;
 const r=BigInt(rn);let sn,sd;
 if(rn<=6){[sn,sd]=[[0n,1n],[0n,1n],[1n,1n],[20n,9n],[45n,16n],[2880n,3125n],[2n,1n]][rn];}
 else{sn=2n**r*(10n*r*r+99n);sd=4n*r**5n;}
 if(rn===6){sn=64n*(1188n+10n*r**3n);sd=4n*r**6n;}
 const bins=CAP.map(c=>[c,ceil(sn*Q,sd),0]);
 for(let jn=1;jn<rn&&jn<=14;jn++){
 const j=BigInt(jn),bn=f[rn]/(f[jn]*f[rn-jn]);let p0=0n,p1=0n,p2=0n,p3=0n,idx=Number(10n*bl*j);
 for(let ci=1;ci<CAP.length;ci++){
 const c=BigInt(CAP[ci]),X=10n*c;
 while(idx<Number(X)){
  const i=BigInt(idx),v=i+1n,u=Number(ceil(BigInt(D)*v,10n*bl)),s=sj[jn][u];
  let b;
  if(rn===6){
    const [n,d]=shape(r,j,4n,v),[m,e]=shape(r,j,r,v,true);
    b=ceil(64n*Q*(1188n*m*d+10n*r**3n*n*e),4n*r**6n*d*e);
  }
  else if(rn<=5){
    const [n,d]=shape(r,j,r,v,true);b=ceil(sn*Q*n,sd*d);
    if(rn===2){
      let t=5000n-v,n0=E**5n-(20n*t**3n*E**2n-48n*t**5n);
      const bx=v<=5000n?ceil(Q*n0,E**5n):Q;b=bx;
    }
  }else{
    const [n,d]=shape(r,j,4n,v),[m,e]=shape(r,j,6n,v);
    b=ceil(2n**r*Q*(10n*r*r*n*e+99n*m*d),4n*r**5n*d*e);
  }
  const z=ceil(s*b,Q*f[jn]*i);p0+=z;p1+=z*i;p2+=z*i*i;p3+=z*i**3n;
  idx++;
 }
 let p=0n,q=1n;
 if(c*r>1000n*j){p=c*r-1000n*j;q=(c-bl*j)*r;}
 for(let k=2;k*jn<=rn;k++){
  let z=BigInt(k),m=z+1n-ceil(1000n-bl*(r-z*j),c);
  if(m>0n&&m*q>p*z){p=m;q=z;}
  const W=c-bl*j,Z=1000n-bl*r;if(W>0n){const m2=z+1n-ceil(Z,W);if(m2>0n&&m2*q>p*z){p=m2;q=z;}}
 }
 if(p>0n){const v=ceil(p0*q,bn*p);if(v<bins[ci][1])bins[ci]=[Number(c),v,jn];}
 if(c*r>1000n*j){
  const U=[0n,X*p0-p1,X*X*p0-2n*X*p1+p2,X**3n*p0-3n*X*X*p1+3n*X*p2-p3];
  for(let h=1;h<=3;h++){
    const b=BigInt(h),v=ceil(U[h]*(1000n*r)**b,bn*E**b*(c*r-1000n*j)**b);
    if(v<bins[ci][1])bins[ci]=[Number(c),v,-jn-100*h];
  }
 }
 }
 }
 rr.push({r:rn,bins});
}
const DM=(()=>{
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


const H=4000n,A=[0n],B=[0n];
for(let i=1n;i<=13200n;i++){A.push(evalU(i,H)[0]);B.push(B.at(-1)+A.at(-1));}
return (n)=>{let j=Number(n*H/660n),out=0n;for(let i=1;i<j;i++)out+=A[i]*B[j-i];return [out,(QQ*H)**2n];};})(), LMT=new Map();
function coef(c,d){
 const D0=BigInt(1000-c-d);
 const Rn=10n*D0-1n,yn=Rn<1980n?Rn:1980n; 
 const K=ceil(317n*60000n**2n*3n*Rn,1000n*yn**2n*(3n*Rn-2n*yn));
 const Rd=Rn<660n?Rn:660n;
 const K2=ceil(20001n*20000n**2n,10000n*Rd**2n);
 let best=K<K2?K:K2;
 if(Rn>660n){
  const tn=Rn<2178n?Rn:2178n,m=tn-660n,n=tn+660n;
  let log=0n;
  for(let j=0n;j<20n;j++){const k=2n*j+1n;log+=ceil(2n*Q*m**k,k*n**k);}
  log+=ceil(2n*Q*m**41n,41n*n**39n*(n*n-m*m));
  const low=(2n*tn*(tn-660n)+217800n)*Q-tn**2n*log;
  const K3=ceil(100001n*20000n**2n*Q,100000n*low);
  if(K3<best)best=K3;
  if(!LMT.has(tn)){const [cc,dd]=DM(tn);LMT.set(tn,ceil(100001n*20000n**2n*dd,100000n*660n**2n*cc));}
  const K4=LMT.get(tn);if(K4<best)best=K4;
 }
 return best;
}
const coeff=CAP.map(c=>CAP.map(d=>c+d<=990?coef(c,d):null));
let Ksum=Array(117).fill(0n),sel=[];
for(const x of rr)for(const y of rr){
 let best=null,ij;
 for(let i=0;i<CAP.length;i++)for(let j=0;j<CAP.length;j++){
   if(coeff[i][j]===null) continue;
   const v=x.bins[i][1]*y.bins[j][1]*coeff[i][j];if(best===null||v<best){best=v;ij=[CAP[i],CAP[j],x.bins[i][2],y.bins[j][2]];}
 }
 Ksum[x.r+y.r]+=best;
 if(x.r+y.r===36&&x.r<=y.r)sel.push([x.r,y.r,ij,Number(best)/Number(Q*Q)]);
}
let s=0n,out=[];
for(let K=116;K>=17;K--){s+=Ksum[K];const ti=ceil(s*10n**24n,Q*Q);if(K<=42)out.push([K,''+ti,Number(ti)/1e24]);}
console.log(out);

```


## Remove the genuine positive square before paying the exterior tail

The [actual selected .033–.040 square](fixed-even-flat-paired-030-033-to-040-squares.md) contributes \(>.01811172M\) on the same .033 both-high support. Remove the full square once. Each absolute high-rank cap above still holds on the unselected subset, since it bounds the absolute contribution of the full high-rank region. The exact sufficient tests on the corresponding unselected exterior are therefore:
- For total rank at most 16: at least \(-.20506M\), since \(.410102475171521+.01811172-.223152666679900=.205061528491621\).
- For total rank at most 18: at least \(-.39526M\), since \(.410102475171521+.01811172-.032944783406970=.395269411764551\).

These are alternative sufficient tests, not signed estimates on the remainder. No credit from either .030 ledger or from an independently priced .028 shell is added.
