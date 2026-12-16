// Directed integer verifier. Run with node verify-mixed-response-bands.js.
const Q=10n**13n,N=1000000n,V0=60000n,c=985000n,b=291000n;
const min=(...v)=>v.reduce((a,b)=>a<b?a:b),max=(...v)=>v.reduce((a,b)=>a>b?a:b);
const floor=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ceil=(a,b)=>-floor(-a,b);
function check(yes){if(!yes) throw Error("certificate assertion");}
function lg(n,d){
 check(d<=n&&n<=7n*d);
 let r=n-d,s=n+d,w=Q*r/s,t=0n; r*=r;s*=s;
 for(let i=1n;i<=139n;i+=2n){t+=2n*w/i;w=w*r/s;}
 return t;
}
const lu=(n,d)=>lg(n,d)+450n;
const om=x=>b*(N-c)+c*x;
function density(x,y){
 const T=N-x,t=N-y,l=max(1n,x,b*(2n*c-N)/c-y),u=max(y,ceil(b*(2n*c-N),c)-x);
 const lo=Q*om(x)/(b*T)-ceil((b*c-om(x))*lu(T-l,l),b*t)
     +c*lg(t-b,b)/T+c*lg(t-u,T-b)/b;
 const hi=ceil(Q*om(y),b*t)-(b*c-om(y))*lg(t-u,u)/(b*T)
     +ceil(c*lu(T-b,b),t)+ceil(c*lu(T-l,t-b),b);
 return [lo,hi];
}
const top=Number(ceil(V0*N,194000n))+2, v=Number(V0);
function allRanks(upper){
 let f=Array.from({length:top+1},(_,i)=>i>=v?Q:0n);
 const out=[];
 for(let j=2;j<=5;j++){
  const z=Array(top+1).fill(0n);
  for(let i=j*v+1;i<=top;i++)
   z[i]=z[i-1]+(upper?ceil(f[i-v],BigInt(i-v-1)):f[i-v-1]/BigInt(i-v));
  out.push(z);
  f=z;
 }
 return out;
}
const Lr=allRanks(false),Ur=allRanks(true);
const h=x=>min(999920n-x,1781160n-5n*x,1176100n-2n*x);
const H=(x,E)=>min(32n*(N-x),57n*N-160n*x,(E?64n*(588100n-x):64n*N));
const rows=[];
for(let i=194000n;i<220000n;i+=2000n){
 const j=i+2000n;
 const mass=Lr.reduce((s,f,r)=>s+f[Number(V0*N/i)]-Ur[r][Number(ceil(V0*N,j))],0n);
 let U=0n,d=0n,e=0n,R=0n;
 for(let x=i;x<j;x++){
  U+=ceil(4n*N*Q,x*h(x+1n));
  for(let k=0;k<2;k++){
   let right=H(x+1n,k),z=x+1n;
   if(right<=128n*z) continue;
   let a=128n*N*lg(right-64n*z,64n*z)/(z*H(x,k));
   if(k) e+=a; else d+=a;
  }
 }
 for(let x=i;x<j;x+=20n){
  const y=x+20n,h0=min(499940n-y/2n,890560n-5n*y/2n),lo=density(x,y)[0];
  check(lo>0n);
  R=max(R,ceil(2n*Q*Q*om(y),b*h0*lo));
 }
 const a=ceil(max(0n,R-2n*Q)*om(j),b*N);
 check(mass>0n&&0n<=e&&e<=d&&d<U);
 rows.push({mass,U,a,d,e});
}
const q=(n,k)=>BigInt(n)*Q/(10n**BigInt(k));
const K=q(3424,3),Xi=q(998,3),L=q(1698,3),M=q(155225,5),E=q(8,2),delta=q(10,3);
const sd=rows.reduce((s,r)=>s+r.d,0n),se=rows.reduce((s,r)=>s+r.e,0n);
const denom=K+rows.reduce((s,r)=>s+r.U-r.d,0n);
const num=K*(K-2n*Q-sd)+rows.reduce((s,r)=>s+(r.U-r.d)*r.a,0n);
const B=ceil(num,denom); 
// base is an outward rounding of the old centered mass, small-label debit,
// exceptional Y_E cost, and the common (kappa-2)*xi*kappa term.
const base=q(23124159,7)-floor(q(3506,5)*q(1191,5),Q)
   -floor(q(1094,5)*q(1954,3)*q(50986,5),Q*Q)
   +ceil(delta*E*q(34321,4),Q*Q)+ceil(Xi*K*(K-2n*Q),Q*Q);
let price=base;
for(const {mass,U,a,d,e} of rows){
 // Use the exact rational b=num/denom in lambda=(b-a)/K. This avoids
 // assuming the sign of a quantity before rounding lambda times that quantity.
 const ln=num-a*denom,ld=denom*K;
 check(0n<=ln&&ln<=ld);
 const T=floor(K*Xi*(L*mass-U*(M-Q)-d*Q),Q**3n)-ceil(delta*E*U,Q*Q);
 price-=floor(ln*T,ld)+floor(d*Xi*K,Q*Q);
 price+=ceil((ld-ln)*(d-e)*E*q(34321,4),ld*Q*Q);
}
function massUpper(x,end){
 let total=0n;for(;x<end;x+=20n){const y=min(x+20n,end);total+=ceil((y-x)*density(x,y)[1],x);}
 return ceil(Xi*total,Q);
}
const low=ceil(massUpper(115000n,175000n)*q(1954,3)+massUpper(175000n,194000n)*q(1999,3)
    +massUpper(194000n,220000n)*q(2455,3),Q);
const mix=floor(q(416,5)*(q(291896882,8)-q(1863956,6)),Q)
    -ceil((q(416,5)-q(822,6))*E*q(34321,4),Q*Q);
console.log([sd,se,B,price,low,mix].map(String).join(" "));
check(sd>q(416,5)&&se>q(822,6)&&num>q(1213339,6)*denom&&price<q(6941,3));
check(low<q(1863956,6)&&mix>q(3472,6));
