# Refine the same true full positive C23 upper via paid least-interference

GPT and ZL. Successor to [the previous whole-positive bound](../gpt-zl-binary-flat-110-true-signed-whole-positive-upper/README.md). Same genuine positive C23=[S,U]/M, ranks, original signed D1 and actual low-U opposite. Original full component sign decomposition and all positive D2/A_hi charges remain unchanged. Only COMPARE again the *same two negative payments* (unit's true least-prime discount and exact signed true singleton D1 lower). No stacking the previous numerical lowers.

Fix a true q box (l,r]. For q in (.0886,a], the subtracted true least q in the raw unmarked unit is lower-priced by q times its remaining cofactor rough >r, which ensures q canonical, and for q>a the true D1 incidence needs cofactor rough >a. Temporarily lower the cofactor floor to e<r or a; this may include many q labels which are not least; that does not matter until returning the target cofactor gate. From that real lower subtract all actual q,t incidences where t is the true least factor of remaining m/q in (e,b_q], b_q=r or a respectively. Then all other factors of m/(qt) are t-rough. For the subtracted upper, on t interval (v,V] keep the weaker v-rough floor; q,t are already paid outer/modulus marks, not Rosser factors. Actual q,t duplicates are excluded by physical squarefreeness; ignoring equalities in upper rectangles is safe. The net remaining rows have the very gate needed for q, even if in temporary samples the same x supports several q marks; all true D1 divisors are intentionally counted, while only the final χ-unit discount requires an actual least q. No mixing with positive high D2 or opposite B/Amp. Each temporary certificate uses exactly the same actual low-U angular source I_U from the parent; all charges are nonnegative before signing. Estimate each t and q on arbitrarily fine angular supports first, so the directed lower on the q-cofactor rate and the upper on its t-price both refer to the same true label harmonic. Only after subtraction multiply by the lower q harmonic (and lower C(r) on the second stage). Compare the net with zero/prior single-q direct alternative, never summing overlapping lower observations.

New labels use the same already checked modified clipped placement for the actual low source u≤.157350, with one original upper or lower free factor preloaded (two lower optional). Output coarse q in increments .002 from .087, t/e by .0025 from .070. For lower D−q_hi>2e with inward slack, linear f in the proper range; upper q,t residual d=D−q_hi−t_hi>0 in *all* used bins. Use the exact 2/d bound if d≤3v (weaken floor below v to d/2 where necessary), and full upper (sω+ρ)/d above 3v. The step-250 micro t upper harmonic (V−v)/v, full coarse/fine upper endpoints, sums all possible true least interfering t. D=.499 fallback on real low-source product BV applies even if the geometry table unavailable, total q+t<.444. Fixed support contact and original dust/positive regroup as before.

Receipts (Q=10²⁴):
```
raw unit                      6337377747809370613709316
true least discount           2592289769055330871999457
unit upper B                  3745087978754039741709859
negative singleton lower R     372359621319154214757295
I_D2                            10935863057149184403621
ceil((B−R) I_U/Q)             1540659591940280484484080
positive D2+A_hi unchanged      35165338727087709621366
new genuine C23 upper         1575824930667368194105446
```
Actual [S,U]/M≤1.575824930667368194105446+o(1). The prior 1.581344043126566132076751 is replaced, not added. NoG only required for distinct necessary C23<.995490088816403233700530 if closing by E′. No full E′ upper/proof.

Self-contained main replay (the universal K_U and I_Ahi held at the already checked exact values):
```js
function place(g,h,eps,sgn,npre,D){
 const sum=a=>a.reduce((b,x)=>b+x,0),gl=sum(g),gu=sum(h),smax=D-gl,smin=D-gu,ml=2*D-1000000+220,mh=Math.floor(2*(890625-D)/3)-70,tmax=157350;
 if(D-mh<=333460||ml>=mh||smin<=0||(!sgn&&smin<=2*eps+50)||gu>=499800)return false;
 const em=sgn?Math.min(eps,Math.ceil(smax/3)):eps;
 if(npre===2&&gu+em>=499800)return false;
 function cell(z,Z,tmax2){
  const lo=g.concat(z),hi=h.concat(Z),k=lo.length,inter=[];
  for(let mask=0;mask<(1<<k);mask++){
   let a=0,A=0,O=[];for(let j=0;j<k;j++){if(mask>>j&1){a+=lo[j];A+=hi[j];}else O.push(j);}
   let w=0;
   if(!(a>=ml&&A<=mh)){
    const L=ml-a,U=mh-A,wmax=Math.min(L+tmax2,Math.max(tmax2,2*L));
    if(L<=0||U<wmax+50||sum(hi)+L>=499800)continue;
    w=wmax+20;
   }
   for(let ss=0;ss<1<<O.length;ss++){let L=0,H=0;for(let j=0;j<O.length;j++)if(ss>>j&1)L+=hi[O[j]];else H+=hi[O[j]];
    const left=L?L+50:0,right=D-A-w-H-50;
    if(right>=left){const M=A+w,clip=Math.min(Math.floor((1000000-M-2*H)/2)-200,1781250-D-4*M-H-200,Math.floor((64000000-32*D-114*M)/46)-H-200),end=Math.max(right,clip);
     if(!left&&end>=tmax)return true;inter.push([left,end]);}
   }
  }
  inter.sort((x,y)=>x[0]-y[0]);let reach=0;for(const [l,r] of inter){if(l>reach)break;reach=Math.max(reach,r);}return reach>=tmax;
 }
 function one(x,X,j){let z=sgn?X:Math.min(X,Math.ceil((smax-x)/3));if(cell([x],[X],z))return true;if(!j)return false;let m=Math.floor((x+X)/2);return one(x,m,j-1)&&one(m,X,j-1);}
 function two(x,X,b,B,j){if(b>X||(!sgn&&x+3*b>smax))return true;if(!sgn)B=Math.min(B,X,Math.ceil((smax-x)/3));const z=sgn?Math.min(B,Math.ceil((smax-x-b)/3)):B;if(z<0)return true;if(cell([x,b],[X,B],z))return true;if(!j)return false;let m=Math.floor((x+X)/2),k=Math.floor((b+B)/2);return two(x,m,b,k,j-1)&&two(x,m,k,B,j-1)&&two(m,X,b,k,j-1)&&two(m,X,k,B,j-1);}
 for(let x=0;x<em;x+=4000){let X=Math.min(x+4000,em);if(npre===1){if(!one(x,X,3))return false;}else{let bm=sgn?X:Math.min(X,Math.ceil((smax-x)/3));for(let b=0;b<bm;b+=4000)if(!two(x,X,b,Math.min(b+4000,bm),3))return false;}}
 return true;
}
let ln={},nt={};for(let l=70000;l<199000;l+=1000){for(let D=597000;D>=540000;D-=250){if(place([l],[l+1000],l+1000,0,1,D)||place([l],[l+1000],l+1000,0,2,D)){ln[l]=D;break;}}}for(let l=157000;l<287000;l+=1000){let high=l+1000,ml=Math.min((1000000+l)/2,890625-1.5*high)-100;for(let D=597000;D>=Math.max(500000,ml,l+1000+2*157330+80);D-=250){if(place([l],[high],157330,0,1,D)||place([l],[high],157330,0,2,D)){nt[l]=D;break;}}}
const bu={},bl={};for(let q=87000;q<287000;q+=2000)for(let t=70000;t<158000;t+=2500){let y=t+2500,r=q+2000;if(q+y>=495000)continue;for(let D=597000;D>=530000;D-=1000)if(place([q,t],[r,y],y,1,1,D)){bu[q+':'+t]=D;break;}}
for(let q=87000;q<287000;q+=2000)for(let e=70000;e<=157500;e+=2500){let r=q+2000,prior=Math.min((1000000+q)/2,(57000000-96*r)/64)-100;for(let D=597000;D>=Math.max(530000,prior+100,r+2*e+80);D-=1000)if(place([q],[r],e,0,1,D)||place([q],[r],e,0,2,D)){bl[q+':'+e]=D;break;}}
console.log(Object.keys(bu).length,Object.keys(bl).length,(function(){
const Q=10n**24n,E=1000000n,A=157330n,NS=20000,S=BigInt(NS),N=220000;
const ce=(p,q)=>(p+q-1n)/q,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const rl=Array(N+1).fill(Q),ru=Array(N+1).fill(Q),wl=Array(N+1).fill(Q),wu=Array(N+1).fill(Q);
for(let i=NS+1;i<=N;i++){const n=BigInt(i);rl[i]=max(0n,rl[i-1]-ce(ru[i-NS-1],n-1n));ru[i]=ru[i-1]-rl[i-NS]/n;
if(i>2*NS){wl[i]=wl[i-1]+wl[i-NS-1]/(n-S);wu[i]=wu[i-1]+ce(wu[i-NS],n-S-1n);}}
;function C(x){const v=E-2n*x;return 5n*v**3n*E**2n-3n*v**5n;}// 2 E^5 denominator
function massPair(){let z=0n,H=100n;for(let x=A;x+A<E/2n;x+=H){let X=x+H;for(let y=x;x+y<E/2n;y+=H){let Y=y+H,T=E-x-y,t=E-X-Y;let j=Number(ce(S*T,A)),C0=C(x+y);z+=ce(wu[j]*E*C0*H*H,2n*E**5n*x*y*t);}}return z;}
const Lcache=new Map();let maxWin=0,wins=0;
function boost(u,source){const uu=Number(u),l=100*Math.floor(uu/100),r=l+100,oi=source+':'+l;if(Lcache.has(oi))return Lcache.get(oi);const eend=source==='single'?157330:r,kq=87000+2000*Math.floor((l-87000)/2000),J=1000*Math.floor(l/1000),old=Math.max(499000,Math.floor(Math.min((1000000+l)/2,(57000000-96*r)/64))-100,(source==='single'?nt:ln)[J]||0);
let charge=0n,winner=0n,wb=0;for(let T=eend;T>70000;){const t=250*Math.floor((T-1)/250),kt=70000+2500*Math.floor((t-70000)/2500),du=Math.max(499000,bu[kq+':'+kt]||0)-r-T;if(du<=0)break;let U;if(du<=3*t)U=ce(2n*E*Q,BigInt(du));else{const ia=Math.floor(20000*du/t),jb=Math.ceil(20000*du/t);U=ce(E*(wu[jb]+ru[ia-20000]),BigInt(du));}charge+=ce(U*BigInt(T-t),BigInt(t));
if(t%2500===0){const D=Math.max(old,bl[kq+':'+t]||0),dd=D-r;
if(dd>2*t+20){const ix=Math.floor(20000*dd/t);
let rate=max(0n,E*(wl[ix]-ru[ix-NS])/BigInt(dd));
if(dd<4*t){let h=BigInt(dd),n=BigInt(dd-2*t),lg=0n;for(let z=1n;z<=11n;z+=2n)lg+=Q*n**z/(z*h**z);rate=max(rate,4n*E*lg/h);}
if(rate-charge>winner){winner=rate-charge;wb=t;}}}
T=t;}Lcache.set(oi,winner);return winner;}
function negSingle(){let z=0n,h=5n;for(let x=A;x<285000n;x+=h){let y=x+h,jj=1000*Math.floor(Number(x)/1000);const prior=min((E+x)/2n,(57n*E-96n*y)/64n)-100n,D=max(prior,BigInt(nt[jj]||0)),d=D-y;if(d<=2n*A+20n){const gain=boost(x,"single");z+=gain*h*C(y)/(y*2n*E**5n);continue;}const i=Number(S*d/A);let rate=max(0n,E*(wl[i]-ru[i-NS])/d),v=0n;for(let j=1n;j<=17n;j+=2n)v+=Q*(d-2n*A)**j/(j*d**j);rate=max(rate,4n*E*v/d);z+=max(rate,boost(x,"single"))*h*C(y)/(y*2n*E**5n);}return z;}
function unit(){let z=88600n,D=570770n,i=Number(S*D/z),j=Number(ce(S*D,z)),raw=ce(E*(wu[j]+ru[i-NS]),D),discount=0n;for(let x=z;x<A;x+=5n){let X=min(x+5n,A),k=1000*Math.floor(Number(x)/1000),original=min((E+x)/2n,(57n*E-96n*X)/64n)-100n,D=max(original,BigInt(ln[k]||0)),d=D-X;if(d<=2n*X+10n)continue;let idx=Number(S*d/X),r=max(0n,E*(wl[idx]-ru[idx-NS])/d),lg=0n;for(let j=1n;j<=17n;j+=2n)lg+=Q*(d-2n*X)**j/(j*d**j);r=max(r,4n*E*lg/d);discount+=max(r,boost(x,"unit"))*(X-x)/X;}return [raw,discount,raw-discount];}
const [raw,disc,B]=unit(),R=negSingle(),G=massPair(),Ahi=21328022752000000000000n,I=456799193016547204461854n,ku=1089928811895179406273403n;
return [raw,disc,B,R,G,ce(I*(B-R),Q),ce(ku*(G+Ahi),Q),ce(I*(B-R),Q)+ce(ku*(G+Ahi),Q)].map(String);
})());
```
