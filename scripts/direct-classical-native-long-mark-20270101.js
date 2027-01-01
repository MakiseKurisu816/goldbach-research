// Directed classical weighted Chen reserve, with non-overlapping pointwise layering.
const S = 10n**30n, ceil=(a,b)=>(a+b-1n)/b; 
const mu=(a,b)=>ceil(a*b,S), md=(a,b)=>a*b/S;
function logbounds(p,q) {
  if(p<q||2n*(p-q)>p+q) throw Error("log range");
  const A=p-q,B=p+q,tl=S*A/B,tu=ceil(S*A,B);
  let pl=tl,pu=tu;
  const ll=md(tl,tl),uu=mu(tu,tu);
  let l=0n,u=0n;
  for(let j=0n;j<40n;j++){
    l+=pl/(2n*j+1n); u+=ceil(pu,2n*j+1n);
    pl=md(pl,ll);pu=mu(pu,uu);
  }
  u+=ceil(pu*S,81n*(S-uu));
  return [2n*l,2n*u]
}
// a=m/b; the normalized linear sieve argument s=1/(2a)=b/(2m).
function chen(m,b,n) {
  const DB=3n*b*n, DC=2n*m*n, rN=b-2n*m;
  let B=0n,C=0n;
  for(let i=0n;i<n;i++){
    const x=3n*m*n+(b-3n*m)*i;
    const [,L]=logbounds(2n*DB-3n*x,DB);
    B+=ceil(ceil(L*DB*DB,x*(DB-x))*(b-3n*m),DB);
    if (b>8n*m) {
      const h=b-8n*m, u=6n*m*n+h*i,v=u+h;
      const [,L1]=logbounds(v-2n*DC,DC);
      const [,L2]=logbounds(u*(b*n-u),rN*2n*m*n*n);
      const A=ceil(L1*DC,v-DC);
      C+=ceil(2n*mu(A,L2)*h,DC);
    }
  }
  const [L0,]=logbounds(rN,4n*m);
  const H=2n*L0-2n*B-C;
  return [B,C,2n*L0,H]
}
// Additional rank-three band switch: reduce mark charge by the specified delta.
function logwide(p,q){
  if(p<q) throw Error("negative log");
  let k=0n;
  while(2n*(p-q)>p+q){q*=2n;k++;}
  // The loop may overshoot below 1 if ratio was in (1,2), but it
  // is entered only for ratio >3, so the final ratio stays >1.
  const [l,u]=logbounds(p,q),[l2,u2]=logbounds(2n,1n);
  return [l+k*l2,u+k*u2];
}
function band(m,b,n,dnum,dden,aa){
 // u=m/b; endpoint a=max((1-u)/3, .446-1.4u).
 const db=3000n*b;
 const a1=1000n*(b-m),a2=1338n*b-4200n*m;
 const a=3000n*aa;
 const c=db/3n;
 if(a>=c)return [a,db,0n,0n,0n];
 // ∫2/[x(1/2−x)] dx = 4 log((db−2a)/a).
 const [lo,]=logwide(db-2n*a,a), gain=4n*lo;
 // ∫ log((1−x−u)/u)/(x(1−x)) dx; decreasing, left upper.
 let H=0n;const DX=db*n;
 for(let i=0n;i<n;i++){
   let x=a*n+(c-a)*i;
   let [,lg]=logwide(b*(DX-x)-m*DX,m*DX);
   H+=ceil(ceil(lg*DX*DX,x*(DX-x))*(c-a),DX);
 }
 const loss=4n*H;
 // Directed floor for arbitrary exact nonnegative delta, including negative net gain.
 let diff=dnum*(gain-loss), net=diff>=0n?diff/dden:-ceil(-diff,dden);
 return [a,db,gain,loss,net];
}

const b=10000n, den=b*b;
const A=[942,950,960,970,980,990,1000,1010,1020,1030,1040,1050,1060,1070,1080,1090,1100,1110,1120,1130,1140,1150,1160,1170,1180,1190,1200,1210,1220,1230,1240,1250,1260,1270,1280,1290,1300,1310,1320,1322].map(BigInt);
const bands=[3133,3122,3108,3094,3080,3066,3052,3038,3024,3010,2995,2981,2967,2952,2938,2923,2909,2894,2879,2865,2850,2835,2820,2805,2791,2776,2761,2745,2730,2715,2700,2685,2669,2654,2639,2623,2608,2592,2576,2573].map(BigInt);
const d1=2n*A[0]*(b-A[0]),B=2n*A.at(-1)*(b-A.at(-1));
const a1=bands[0],amin=bands.at(-1);
if (2n*(B-d1)>=d1 || B>d1*3n/2n || 2n*B>=den) throw Error("joint first absorption or prime price");
if (2n*amin*(b-amin)<2n*B-d1) throw Error("later tariff unsafe");
if (3n*a1+A[0]<=b) throw Error("three first labels possible");
for(let j=0;j<A.length;j++){
 const u=A[j],a=bands[j];
 if(j&&a>=bands[j-1])throw Error("nonmonotone bands");
 if(3n*(a+u)<=b || 3n*(a1+a+u)<=2n*b || 2n*a1+a+u<=b)throw Error("rank walls");
 if (b-2n*a>6n*u || b-2n*(b/3n+1n)<2n*u)throw Error("mark linear range");
}
function firstVariable(n){
 // x runs [a1/b,1/3]; δ_j=floor(1e6*(1/2+(x(1−x)−B/den)/(d1/den)))/1e6.
 let R=0n;
 const dx=3n*b*n,step=b-3n*a1,t=1000000n,m=A[0];
 for(let j=0n;j<n;j++){
  let x=3n*a1*n+step*j;
  let dn=t*(d1*dx*dx+2n*den*x*(dx-x)-2n*B*dx*dx)/(2n*d1*dx*dx);
  if(dn<0n||2n*dn>t) throw Error("first delta");
  if(2n*B*t*dx*dx-d1*(t-2n*dn)*dx*dx>2n*t*den*x*(dx-x))throw Error("first price");
  let gain=4n*S*dx*dx/(x*(dx-2n*x));
  const [,lg]=logwide(b*(dx-x)-m*dx,m*dx);
  let loss=ceil(4n*lg*dx*dx,x*(dx-x));
  const z=(gain-loss)*dn*step;
  R+=z>=0n?z/(t*dx):-ceil(-z,t*dx);
 }
 return R;
}
function debit(n){
 // actual long mark: tau rounded up at each left edge; mark upper and unique-short switch lower at right.
 // from 1/3 to .357 inclusive in 71/3000 width.
 const d=3000n*n,h=71n,t=1000000n,m=A[0];
 if(B*3000n*3000n>den*1071n*(3000n-1071n))throw Error("long cutoff");
 if(2n*1071n<1500n || (1500n-1071n)*b<3000n*m || (1500n-1000n)*b>9000n*m)throw Error("long mark s range");
 let Mark=0n,Switch=0n,Net=0n;
 for(let j=0n;j<n;j++){
  const x=1000n*n+h*j,y=x+h;
  let z=B*d*d-den*x*(d-x);if(z<0n)z=0n;
  let dn=ceil(t*z,d1*d*d);
  if(4n*dn>=t)throw Error("unique-short correction cannot absorb two long marks");
  if(dn*d1*d*d<t*z)throw Error("long price");
  if(!dn)continue;
  const loud=ceil(4n*S*d*d,y*(d-2n*y));
  // log(((2/3-y/d)*(1-y/d-m/b))/(m/(3b))) = log((2d−3y)*(b(d−y)−md)/(m d²)).
  const [lg,]=logwide((2n*d-3n*y)*(b*(d-y)-m*d),m*d*d);
  const repay=4n*lg*d*d/(y*(d-y));
  if(loud<repay)throw Error("unexpected negative long net");
  Mark+=ceil(loud*dn*h,t*d);
  Switch+=repay*dn*h/(t*d);
  Net+=ceil((loud-repay)*dn*h,t*d);
 }
 console.log("long normalized mark upper",Mark,"long normalized switch mass saving",Switch,"long normalized net upper",Net);
 return ceil(Net*d1,den);
}
let last=0n,R=0n,R0=0n;
for(let j=0;j<A.length;j++){
 const m=A[j],n=j===0?32768n:8192n, cap=2n*m*(b-m);
 const [_,__,___,H]=chen(m,b,n);
 const I=j===0?firstVariable(4096n):band(m,b,16384n,1n,2n,bands[j])[4];
 if(I<0n||H+I<=0n)throw Error("bad ledger");
 const Rj=(cap-last)*(H+I)/den;
 R+=Rj;
 console.log(m,bands[j],H,I,Rj);last=cap;
}
const D=debit(4096n);
console.log("gross",R,"debit",D,"net",R-D,"scale",S,"B",B,"d1",d1);

if(R!==83132476418250836536732308026n||D!==447261454784779524048068782n||R-D!==82685214963466057012684239244n)throw Error('directed receipt mismatch');
