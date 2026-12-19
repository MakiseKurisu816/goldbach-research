# A physically disjoint low-second-factor extension of the no-bank A_ext bound

GPT and ZL. This extends the actual no-bank six-phase ledger, [the preceding six-phase certificate](../gpt-zl-binary-flat-native-six-phase-favorable-exterior-lower/README.md), on a provably disjoint physical support with no duplicate q or r, not the prior B/C/D paid partition. All weights refer to the same original fixed even N, native p5 radial W, true prime P, and M. In addition to the previously covered high-marker population the following true contribution to A_ext exceeds .02049856M. It is unamplified because its actual second angle is below .141<.170. Thus the exact fixed-target bounds on this no-bank ledger become
\[
 [P,A_{\rm ext}]>.09528477M,\qquad
 [P,A_{\rm ext}+.6A_{*,\rm lo}+1.5A_{*,\rm hi}]>.10045569M.
\]
In the same conditional signed pressure this is a credit \(>.20091138M\) counted only once. No isolated lower on \(A_*\), upper on the remaining combined positive terms, or full proof follows. In the unchanged no-prepaid-bank criterion the remaining \(2[P,H]/M+[S,U_{+,2,3}]/M\) would suffice below \(3.958542528032722\) with a fixed strict margin using the rounded-down combined lower displayed here.

## Unique low second mark and disjointness from every high mark

Keep exactly the same six half-open bands of the actual least q, with physical angle x. In phase i the previous high-marker branch required an actual r_hi with angle greater than the phase's fixed e_base, and its free cofactor was physically e_base-rough. Instead take the actual second r with x<y≤e_base, and require that E_free=n/(qr) has **all** literal prime angles >e'≥e_base. This r is genuinely unique. A physical low-second row cannot enter the earlier high-marker population for the same q in any way: the high r_hi would be a distinct factor, so its own free cofactor still contains the actual r≤e_base. That violates the exact previous rough gate. Cross-phase overlap is impossible since q is the actual unique least on both sides. Thus the two receipts may be added, with no bank-overlap discount.

The following phases use the old e_base as a second-angle ceiling but a new free floor e'. The scalar k is the full rank4/5 cap, and k6 the paid rank6 cap.
\[
\begin{array}{c|rr|rr|rr}
&x_0&x_1&e_{\rm base}&e'&k&k_6\\
1&.080&.100&.101&.125&19&11\\
2&.100&.111&.11150&.122&16&11\\
3&.111&.120&.12050&.125&14&14\\
4&.120&.128&.129&.130&12&12\\
5&.128&.135&.136&.136&11&11\\
6&.135&.140&.141&.141&10&10
\end{array}
\]
Use the same exact Taylor comparison for rank four or six, and the exact \(2880\prod x_i\) for rank five. Now only the actual mark r is paid, and the ordered simplex is simply \(x\le y\le e_{\rm base}\), \(x\) in its phase, and every other angle at least e'. The replay below verifies \(R_4/w,R_5/w\ge kxy\) and \(R_6/w\ge k_6xy\) on the full enlarged simplex. The Taylor midpoints satisfy the physical-derivative domain guard before accepting any leaf; integer polynomials and interval radii apply on the path to the real feasible point. For actual prime E_free, the exact original coefficient is the same \(g_3\) as the high-marker note; use its box lower and no shared A_* amplification.

## Actual source and finite directed integral

Keep disjoint rectangles of side .0002 from those x bands and the y window, using only rectangles with \(y_{\rm lo}\ge x_{\rm hi}\) and \(y_{\rm hi}\le e_{\rm base}\). Discarding rectangles crossing the diagonal or the top is conservative. For each kept rectangle use the maximum of the original marked lower-rim split and whole level caps. In the whole option put the true q r in the middle, so \([m_{\rm lo},m_{\rm hi}]=[x+y,X+Y]\); no tags need preloading. In the split option put r in the middle and preload q. These are exactly the original proof's two alternatives; \(x<e'\) and \(d=D-X-Y>2e'\) ensure the squared-prefix tests and sufficient residual capacity. If a marked prime lies among the free small sieve primes, omit its individual root and then remove the actual squareful incidences; this changes the normalized main by \(o(1)\). All literal levels satisfy the original four moving-residue walls, with the same no-short guard below .598 and genuine prime source with residue N. As in the high-marker case, fixed nonzero angular and radial box margins may be refined before taking limits. Using real physical denominators and both true roughness gates leaves the actual populations just stated.

On each cell, \(c=\min(k,g_3/(xy)_{\rm lo})\), \(c_6=\min(c,k_6)\). The true all-rank attendance lower is \(h\ge2\log(d/e'-1)/d\) and all E_free rank j≥5, plus the rank-six deficit at E_free rank four, are charged by the same **whole n-source** switched constant and directed exact \(A_j\) integral. Thus the cell has directed lower \(\textrm{area}\,[c(h-\sum_{j\ge5} U_j)-(c-c_6)U_4]_+\) exactly as in the high-marker argument. There is no additional factor of the terminal angle, and here no multiple r at all inside each low marked packet.

The exact additional ticks at \(10^{24}\) in phases 1–6 are
\[
14923529827178450063747,\quad3142551344421489645750,\quad
1367733198882229832511,\quad738740006225265655650,\quad
277726896552406473223,\quad48286268372099329058.
\]
Sum \(20498567541631940999939\). Adding to the older disjoint high-marker totals gives raw \(95284776889291298086020\) and amplified \(100455699115058188264069\). Round inward for the stated sufficiently-large-N statements.

## Exact replay

Both code blocks below use integer arithmetic for proof decisions; any decimal pointwise margin displayed for inspection is not used by the proof.

```js
const phase=[[12500,8000,10000,8000,10100,1900,1100],[12200,10000,11100,10000,11150,1600,1100],[12500,11100,12000,11100,12050,1400,1400],[13000,12000,12800,12000,12900,1200,1200],[13600,12800,13500,12800,13600,1100,1100],[14100,13500,14000,13500,14100,1000,1000]];
const code=`const BB=10n**5n*(1n<<20n), P=Number(BB), Q=BB**5n, E3=BB**3n;
const H=Math.floor(P/2), S0=Number(BB/100000n);
const cats=[[KLOW*S0,YMAX*S0],[0,0],[KLOW*S0,YMAX*S0],[KMIN*S0,P]];
const min=Math.min,max=Math.max;
function tighten(l,h){
 let r=l.length;
 for(let rounds=0;rounds<4;rounds++){
 for(let i=1;i<r;i++)l[i]=max(l[i],l[i-1]);
 for(let i=r-2;i>=0;i--)h[i]=min(h[i],h[i+1]);
 let suml=l.reduce((a,b)=>a+b,0),sumh=h.reduce((a,b)=>a+b,0);
 if(suml>P||sumh<P)return false;
 let edit=false;
 for(let i=0;i<r;i++){let a=max(l[i],P-sumh+h[i]),b=min(h[i],P-suml+l[i]);
 if(a>b)return false;if(a!==l[i]||b!==h[i]){l[i]=a;h[i]=b;edit=true;}}
 if(!edit)break;
 }
 return true;
}
function actualLower(l,h){
 let r=l.length,b=(1<<r-1);
 if(r===5)return 2880n*l.reduce((a,x)=>a*BigInt(x),1n);
 let n=r-1,co=[],dev=[],g=Array(n).fill(0n),tail=0n,sums=Array(b).fill(0),sgn=Array(b).fill(0);sgn[0]=-1;
 for(let i=0;i<n;i++){co[i]=Math.floor((l[i]+h[i])/2);dev[i]=max(co[i]-l[i],h[i]-co[i]);}
 for(let j=0;j<b;j++){
   if(j){let bit=j&-j;sums[j]=sums[j-bit]+co[31-Math.clz32(bit)];sgn[j]=-sgn[j-bit];}
   let sg=sgn[j],t=H-sums[j], u=BigInt(Math.abs(t));
   let u2=u*u,u3=u2*u;
   let em=20n*u3*BB*BB-48n*u3*u2;
   tail+=sg===1?em:-em;
   let tdir=(t>=0?-sg:sg);
   let der=(60n*u2*BB*BB-240n*u2*u2)*BigInt(tdir);
   for(let k=j;k;){let ib=k&-k;g[31-Math.clz32(ib)]+=der;k-=ib;}
 }
 let a=0n,a2=0n;
 for(let i=0;i<n;i++){let b=BigInt(dev[i]);a+=b;a2+=b*b;tail+=g[i]*(g[i]<0n?BigInt(h[i]-co[i]):BigInt(l[i]-co[i]));}
 return tail-30n*(1n<<BigInt(n-2))*E3*(a*a+a2);
}
function run(r,kmark){
 let leaf=0, eliminated=0,split=0,deep=0,least=Q,ex=null,seed=0;
 for(let qL=0;qL<1;qL++){for(let qG=0;qG<1;qG++){for(let qY=1;qY<2;qY++){
  let qH=r-1-qL-qG-qY;
  let cat=[...Array(qL).fill(0),...Array(qG).fill(1),...Array(qY).fill(2),...Array(qH).fill(3)];
  function visit(l,h,depth) {
   if(!tighten(l,h)){eliminated++;return;}
   let raw=actualLower(l,h),sum=0,rest=0;
   for(let i=0;i<r;i++){if(i>0&&cat[i-1]===2)sum+=h[i];else rest+=l[i];}
   sum=min(sum,P-rest);
   
   let c=(BigInt(kmark)*BigInt(h[0])*BigInt(sum)*E3+99n)/100n;
   let margin=raw-c;
   if(margin>0n&&l.slice(0,-1).reduce((z,a,i)=>z+Math.floor((a+h[i])/2),0)<=P){leaf++;deep=max(deep,depth);if(margin<least){least=margin;ex=[l,h];}return;}
   if(depth>50){throw [r,qL,qG,qY,depth,l,h,Number(raw)/Number(Q),Number(c)/Number(Q),leaf,split];}
   let idx=0; for(let i=1;i<r-1;i++) if(h[i]-l[i]>h[idx]-l[idx]) idx=i;
   let m=Math.floor((l[idx]+h[idx])/2);
   let yy=h.slice(),xx=l.slice();yy[idx]=m;xx[idx]=m;
   split++;visit(l.slice(),yy,depth+1);visit(xx,h.slice(),depth+1);
  }
  seed++;
  visit([KLOW*S0,...cat.map(c=>cats[c][0])],[KMAX*S0,...cat.map(c=>cats[c][1])],0);
 }}}
 return [r, kmark, leaf,split,eliminated,deep,least.toString(),Number(least)/Number(Q),ex?.map(a=>a.map(v=>v/P)),seed];
}
return {run, Q};`;
for (let a of phase) {
 const f=new Function("KMIN","KLOW","KMAX","YMIN","YMAX",code)(...a);
 let out=[];for(let r of [4,5,6])out.push(f.run(r,a[r===6?6:5]).slice(0,8));
 console.log(out);
}
```

```js
const run=(()=>{
const E=100000n, Q=10n**24n,K=10000n, KN=Number(K), NN=KN*10, ce=(a,b)=>(a+b-1n)/b,min=(...a)=>a.reduce((p,x)=>p<x?p:x),max=(...a)=>a.reduce((p,x)=>p>x?p:x);
const A=Array.from({length:11},()=>Array(NN+1).fill(0n));
for(let i=KN;i<=NN;i++)A[1][i]=Q;
for(let j=2;j<=10;j++)for(let i=j*KN+1;i<=NN;i++)A[j][i]=A[j][i-1]+ce(A[j-1][i-KN],BigInt(i-KN-1));
function run(PH){
 let out=[],tot=0n,rate=0n;
 for(let [e,x0,x1,y0,y1,k,k6] of PH){
 let nu=0n,active=0,pre=0n,u0=0n,u6=0n,aw=0n;
 for(let x=x0;x<x1;x+=20n)for(let y=y0;y+20n<=y1;y+=20n){
  if(y<x+20n)continue;
  let X=x+20n,Y=y+20n,T=E-X-Y,V=E-x-y;
  let D=max(min((E+y)/2n,(57n*E-96n*Y)/64n,144790n-4n*Y),min((E+x+y)/2n,(57n*E-96n*(X+Y))/64n,144790n-4n*(X+Y)))-10n,d=D-X-Y;
  if(d<=2n*e)continue;
  let F=60n*T*max(0n,2n*(x*x+y*y+T*T)-E*E)*Q/E**3n;
  let c=min(F,k*Q/100n),c6=min(c,k6*Q/100n);if(c===0n)continue;
  let z=0n;for(let j=1n;j<=25n;j+=2n)z+=Q*(d-2n*e)**j/(j*d**j);
  let H=4n*E*z/d;
  let iu=Number(ce(K*V,e));
  let U=j=>V>BigInt(j)*e?ce(3441243n*E*A[j][iu],10n**6n*T):0n;
  let tail=0n;for(let j=5;V>BigInt(j)*e;j++)tail+=U(j);
  let t=U(4);
  let net=c*(H-tail)-(c-c6)*t;
  if(net<=0n)continue;
  let m=net*400n/(Q*E*E);nu+=m;active++;
  pre+=c*H*400n/(Q*E*E);u0+=ce(c*tail*400n,Q*E*E);u6+=ce((c-c6)*t*400n,Q*E*E);
  if(y>=17000n)aw+=m;
 }
 out.push([nu,active,pre,u0,u6,aw].map(String));tot+=nu;rate+=aw;
 }
 return [out,String(tot),String(rate)];
}
return run;})();
const phase=[[12500,8000,10000,8000,10100,1900,1100],[12200,10000,11100,10000,11150,1600,1100],[12500,11100,12000,11100,12050,1400,1400],[13000,12000,12800,12000,12900,1200,1200],[13600,12800,13500,12800,13600,1100,1100],[14100,13500,14000,13500,14100,1000,1000]].map(r=>r.map(BigInt));
console.log(JSON.stringify(run(phase)));
```
