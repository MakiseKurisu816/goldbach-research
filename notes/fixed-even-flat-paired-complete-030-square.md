# A complete fixed-even paired square through .030

**GPT and ZL.** The complete actual same-(N) square in which both least-prime exponents lie in ((.017,.030]) has signed contribution **strictly greater than (0.20917251M)**. The exact directed receipt was independently replayed. This is a local block, not the whole either-low shell and not a proof of 1+1.

Use original fixed-N physical degree-five C kernel, true least primes p and r, x=ν(p), y=ν(r), and L = (S_.030−S_.017) on exactly (.017,.030] least angles (R restricted to that same shell). Both sides retain all actual signs. No independent one-prime budget is credited.

On a native row, open the original flat weight R/w=−∑_{d|E}μ(d)Q_x(v) for n=pE, p^−(E)>p, v=ν(d), Q_x=C(v)−C(v+x). Freeze a finite least-angle cell with top b. For v≤.5150−b keep the original signed d, raw divisor p d. Above this seam, drop its signed correlation by an actual absolute bound, reindex g=E/d and carry literal divisor p g=n/d. This is a separate chart; does not pretend to preserve μ(d). Both raw modulus exponents ≤.5150+o(1). If f,g are their respective upper exponents on each finite divisor cell, choose medium level τ=.01510−(19max(f−.5,g−.5)+14min(f−.5,g−.5))/33, uniformly τ≥.00010; strict shrinking at fixed finite parametrization is unnecessary because BC margins .000085 and .0341875 permit o(1), or use vanishing mesh slack. Apply Bettin–Chandee exactly as original paired-level-017 shell. Use actual cofactor medium gates and joint subpower small mask. Compatible rows have coprime full moduli; same-arm medium p is legitimate p² modulus, cross-arm contacts away from N impossible, and incompatible large primes are restored only in the reciprocal main at cost O(N L^C ∑_{p>Y}p^−2)=o(M). Individual target primes >Y cost O(NL^C/Y) and are omitted in actual operators. Each p,d (or p,g), medium sieve label and fixed tiny labels aggregate into bounded divisor-weights. No exterior count of p, r or λ outside of B-C arrays. Fixed cutpoints, midpoints, physical radial smooth fine freeze, and actual g=E/d radial dependence permitted by the same clipped-Lipschitz/mesh argument in the original paired notes. Adjacent cell cut is measured ν by L; replacing νn by 1 introduces only o(1) in those exact bounds. If s_x=τ/x<1 use F(2) at weaker cofactor floor τ/2 and zero lower, so true effective upper and lower still have half-gap g_x≤e^γ R(s_x)/s_x.

Normalized U_i∈[1,1+2g_i], normalized L_i=U_i−2g_i: paired U=U_1U_2, D=U_1U_2−2g_1U_2−2g_2U_1. By evaluating four corners, U−1 and 1−D are both at most 2(g_1+g_2)+4g_1g_2. If either side uses the complementary absolute collar, simply use U; this gives exactly one more in positive error, with no duplicate overlap. Compare actual upper/lower cell sums first, then let finite mesh sharpen within each fixed verification cell. Mertens in least-tag cells contributes dx/x; the rough cofactor normalization e^−γ/x; absolute harmonic density at v is ω(v/x)dv/x or ω((1−x−v)/x)dv/x on switched collar. For a verification box [a,b] in x, use pW=(.562)(b−a)/a² (direct upper) and atom Q_b(0). For each v box [l,h] use 20[(.5−l)^3−(.5−l−b)_+³], harmonic width (h−l)/a, ω≤1 if short and l<2b and .568 otherwise. For collar, absolute v_g≥.5−b>2b. Raw f in ticks upper is b+h (short), 10000−l (collar). T=169983−19 max(f,g)−14 min(f,g) in ticks, s_x=T/(33 b_tick). Conservative g upper rounded at 10^15; unsigned W upper rounded at 10^22. Accumulate pair errors lopsided once, symmetric other orientation ×2.

Pure normalized signed arm after p harmonic integral equals ∫ [x P′(x)] dx/x = P(.030)−P(.017), P(x)=60x−450x²+1360x³−1520x⁴. Use unclipped C polynomial and exact Dickman moments. The difference from the original clipped Q and the signed pure contribution omitted on the switched collar is supported at v≥.47, u=v/x≥15.666. One-arm comparison in normalized units <(.562/.017) Σ_{n≥15}(80[.03(n−14)]³+192[.03(n−14)]⁵)/n!<1.1e−13, using signed |dρ| on each integer interval ≤1/n!. Pair 1e−10 subtraction is safe. Directed grid dx 5 ticks, dv 25 ticks, 5005 records yields pair error ticks 74925086670735258139073, 1039265550722247213993, 2120303300311307723 at Q=10^24. Pure main lower ticks 285138988964263732486400; net 209172516439505915825611. Thus complete actual pair >.20917251 M at each sufficiently large fixed even N. Replaces the [nested .028 pair](fixed-even-flat-paired-complete-028-square.md), and does not pay its mixed cross with the region both least factors above .030.

## Exact JS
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

function direct(a,b,cap,dx,dv){
 const G=10n**15n, D10=10000n, WQ=10n**22n, D3=D10**3n;
 let gg={}, W=[];
 let sigm=0,avg=0,maxTag=0;
 for(let i=a;i<b;i+=dx){
   let j=Math.min(i+dx,b),x=r(j,10000),pw=div(times(eInv,r(j-i,10000)),pow(r(i,10000),2));
   let arr=new BigInt64Array(170000);arr.fill(-1n);gg[j]=arr;
   let w0=times(pw,q0(x));W.push([j,j,0,ceil(WQ*w0[0],w0[1])]);
   const vcut=cap-j;
   for(let s=0;s<2;s++){
     let beg=s?vcut:i,end=s?5000:vcut;
     for(let u=beg;u<end;u+=dv){
       let v=Math.min(u+dv,end),f=s?10000-u:j+v;
       let t=BigInt(5000-u),te=t-BigInt(j), cube=20n*(t**3n-(te>0n?te**3n:0n));
       let om=s||u>=2*j?r(71,125):I;
       let wir=times(pw,r(v-u,i),om,r(cube,D3));
       W.push([j,f,s,ceil(WQ*wir[0],wir[1])]);
     }
   }
 }
 function g(T,x,arr){
   let a=arr[T];if(a!==-1n)return a;
   let tb=BigInt(T),d=33n*BigInt(x), hh=tb-d, val;
   if(hh<=d)val=QQ;
   else if(hh<15n*d)val=RT[Number(1000n*hh/d)];
   else{
     let m=hh/d,k=1n; for(let j=2n;j<=m&&j<100n;j++)k*=j;
     val=ceil(QQ,k);
   }
   a=ceil(891n*G*d*val,500n*tb*QQ);arr[T]=a;return a;
 }
 let E=[0n,0n,0n],minT=1e9;
 for(let i=0;i<W.length;i++){
  const [x,f,c,w]=W[i],cx=gg[x]; if(w===0n)continue;
  for(let j=0;j<=i;j++){
   const [y,h,e,z]=W[j];if(z===0n)continue;
   let T=169983-19*Math.max(f,h)-14*Math.min(f,h); if(T<=0)throw Error("nonpositive"); minT=Math.min(minT,T);
   let A=g(T,x,cx),B=g(T,y,gg[y]);
   let e0=2n*G*(A+B)+4n*A*B+(c+e?G*G:0n);
   E[c+e]+= e0*w*z*(i===j?1n:2n);
  }
 }
 const bound=E.map(n=>ceil(n*QS,(WQ*G)**2n));
 const P=x=>times(x,sum(r(60),times(r(-450),x),times(r(1360),x,x),times(r(-1520),x,x,x)));
 let pure=pow(sub(P(r(b,10000)),P(r(a,10000))),2); 
 const main=fl(pure[0]*QS,pure[1])-QS/10n**10n;
 const net=main-bound.reduce((a,b)=>a+b,0n);
 text({a,b,cap,dx,dv,count:W.length,minT,bounds:bound.map(String),main:String(main),net:String(net),float:Number(net)/1e24});
}

direct(170,300,5150,5,25);
```


## Scope of the revised sufficient test

The old [complete .017-shell ledger](fixed-even-flat-paired-level-017-shell.md) gives `G_w > 0.92928M + [B_.017,B_.017]`. Credit the complete .030 square once and remove it. On the resulting unselected exterior, the [published total-rank ≥39 absolute charge](fixed-even-flat-paired-017-rank-38-cut.md) `0.00027487M` still bounds the tail. A lower bound of `−1.13817M` on the true unselected exterior of total rank at most 38 is therefore sufficient (`0.92928 + 0.20917251 − 0.00027487 = 1.13817764`), but is not established. The exterior includes both crossing orientations where only one least factor is in (.017,.030], and the both-rough square where both least exponents exceed .030. No .028 cross estimate can be moved unchanged to this new cutoff.
