// GPT and ZL. Run with: node scripts/check-fixed-even-slim-richert.mjs
// All positive inputs use nonnegative BigInt arithmetic with explicit rounding.

{
const P=10000n,G=8192n,S=10n**18n,a=1150n,b=2910n,c=197n,cc=200n,X=P*G;
function up(n,d){return (n+d-1n)/d;}
function logB(n,d) {
 const x=n-d,y=n+d;
 if(x<0n||100n*x>=84n*y) throw Error('log range '+n+' '+d);
 let l=x*S/y,h=up(x*S,y),L=0n,H=0n;
 for(let j=1n;j<=239n;j+=2n){L+=2n*l/j;H+=up(2n*h,j);l=l*x*x/(y*y);h=up(h*x*x,y*y);}
 return [L,H+100n];
}
const min=(x,y)=>x<y?x:y, max=(x,y)=>x<y?y:x;
const CL=[0n],CU=[0n];
for(let i=0n;i<2n*G;i++){
 CL.push(CL.at(-1)+logB(G+i,G)[0]/(2n*G+i));
 CU.push(CU.at(-1)+up(logB(G+i+1n,G)[1],2n*G+i+1n));
}
let baseD=5520n, T=0n;
for(let i=0n;i<G;i++) T+=CL[(baseD-4n*a)*i/a]*a*G/(3n*a*G+(baseD-4n*a)*i);
T=T*(baseD-4n*a)/(G*a);
const base=(logB(baseD-a,a)[0]+T)*2n*P/baseD;
const bands=[[1150,1300,5540],[1300,1600,5640],[1600,1950,5790],[1950,2000,5890],[2000,2100,5740],[2100,2200,5590],[2200,2300,5440],[2300,2400,5290],[2400,2500,5140],[2500,2530,5100],[2530,2540,5090],[2540,2910,4999]];
let mark=0n;
for(const row of bands){
 const [l0,h0,d]=row.map(BigInt);
 let j=0n;
 for(let i=0n;i<G;i++){
  const l=l0*G+(h0-l0)*i,h=l+h0-l0,v=min(l*(d*G-l),h*(d*G-h));
  const n=(d-3n*a)*G-l,k=n<=0n?0n:up(n,a);
  j+=up(2n*(S+CU[k])*c*(b*G-l)*X*X,cc*b*G*v);
 }
 mark+=up(j*(h0-l0),X);
}
let M2=0n,M3=0n;
for(let i=0n;i<G;i++){
 const h=a*G+(b-a)*(i+1n),u=c*(b*G-h)*X*X,v=cc*b*G*h*(X-h);
 M2+=u*S/v; M3+=u*logB(X-h-a*G,a*G)[0]/v;
}
M2=M2*(b-a)/X; M3=M3*(b-a)/X;
const A=P-2n*a;
let U3=0n;
for(let i=0n;i<G;i++){
 const l=a*G+(A-a)*i,h=l+A-a,v=min(l*(X-l),h*(X-h));
 U3+=up(logB(X-l-a*G,a*G)[1]*X*X,3n*v);
}
U3=up(U3*(A-a),X);
const C2=logB(P-a,a)[1]-M2,C3=U3-M3;
const g=2000,scale=10n**13n;
const aa=Array(g+1).fill(0n),bb=aa.slice(),id=aa.slice();id[0]=1n;
for(let i=230;i<g;i++)(i<582?aa:bb)[i]=up(scale,BigInt(i));
function cv(x,y){const z=aa.map(()=>0n);for(let i=0;i<=g;i++)if(x[i])for(let j=0;j<=g-i;j++)if(y[j])z[i+j]+=x[i]*y[j];return z;}
const A4=[id],B4=[id];
for(let k=1;k<=4;k++){A4.push(cv(A4[k-1],aa));B4.push(cv(B4[k-1],bb));}
let total=0n;
const bins=[];
for(let k=0;k<=4;k++){
 let U=0n;
 for(let m=1;m<=3;m++)for(let j=0;j<=g-m;j++){
  const K=g-m-j,Jcap=Math.min(j+k,g-K);
  const W=BigInt(Math.max(0,200*582-197*k*582+197*Jcap));
  U+=A4[k][j]*B4[4-k][K]*W*BigInt([1,4,6,4,1][k])*BigInt([1,4,1][m-1]);
 }
 bins.push(up(BigInt(g)*scale*U,200n*582n*24n*6n*scale**4n));
 total+=U;
}
const rank4=up(BigInt(g)*scale*total,200n*582n*24n*6n*scale**4n);
const debit=up(rank4*20000n*S,4999n*scale);
const gap=(base-mark-C2-C3-debit)*998n/1000n;
// Negative rank3 interval s in [2a/P, (b/P)(2-cc/c)].
const sd=P*c*G,sl=2n*a*c*G,sh=b*(2n*c-cc)*G, la=a*c*G, dx=(sh-sl)/G;
let ns=0n;
for(let i=0n;i<G;i++){
 const l=sl+dx*i,h=l+dx;
 const geom=up((sh-l)*c*logB(h-la,la)[1]*P*sd,cc*b*l*(sd-l));
 ns+=geom;
}
const neg=up(ns*dx,sd);
// Near-square enclosure, verified below by a separate directed integral.
const near=118262518875176498n;
console.log(Object.fromEntries(Object.entries({base,mark,B:base-mark,C2,C3,rank4,bins:bins.join(','),debit,gap,neg,near,remaining:gap-neg-near}).map(([k,v])=>[k,String(v)])));
}

{
const P=10000n,G=8192n,S=10n**18n,a=890n,b=3945n,c=3945n,cc=5780n,X=P*G;
function up(n,d){return (n+d-1n)/d;}
function logB(n,d) {
 const x=n-d,y=n+d;
 if(x<0n||100n*x>=84n*y) throw Error('log range '+n+' '+d);
 let l=x*S/y,h=up(x*S,y),L=0n,H=0n;
 for(let j=1n;j<=239n;j+=2n){L+=2n*l/j;H+=up(2n*h,j);l=l*x*x/(y*y);h=up(h*x*x,y*y);}
 return [L,H+100n];
}
const min=(x,y)=>x<y?x:y, max=(x,y)=>x<y?y:x;
const CL=[0n],CU=[0n];
for(let i=0n;i<2n*G;i++){
 CL.push(CL.at(-1)+logB(G+i,G)[0]/(2n*G+i));
 CU.push(CU.at(-1)+up(logB(G+i+1n,G)[1],2n*G+i+1n));
}
let baseD=4999n, T=0n;
for(let i=0n;i<G;i++) T+=CL[(baseD-4n*a)*i/a]*a*G/(3n*a*G+(baseD-4n*a)*i);
T=T*(baseD-4n*a)/(G*a);
const base=(logB(baseD-a,a)[0]+T)*2n*P/baseD;
const bands=[[890,1100,5330],[1100,1300,5540],[1300,1600,5640],[1600,1950,5790],[1950,2000,5890],[2000,2100,5740],[2100,2200,5590],[2200,2300,5440],[2300,2400,5290],[2400,2500,5140],[2500,2530,5100],[2530,2540,5090],[2540,3945,4999]];
let mark=0n;
for(const row of bands){
 const [l0,h0,d]=row.map(BigInt);
 let j=0n;
 for(let i=0n;i<G;i++){
  const l=l0*G+(h0-l0)*i,h=l+h0-l0,v=min(l*(d*G-l),h*(d*G-h));
  const n=(d-3n*a)*G-l,k=n<=0n?0n:up(n,a);
  j+=up(2n*(S+CU[k])*c*(b*G-l)*X*X,cc*b*G*v);
 }
 mark+=up(j*(h0-l0),X);
}
let M2=0n,M3=0n;
for(let i=0n;i<G;i++){
 const h=a*G+(b-a)*(i+1n),u=c*(b*G-h)*X*X,v=cc*b*G*h*(X-h);
 M2+=u*S/v; M3+=u*logB(X-h-a*G,a*G)[0]/v;
}
M2=M2*(b-a)/X; M3=M3*(b-a)/X;
const A=P-2n*a;
let U3=0n;
for(let i=0n;i<G;i++){
 const l=a*G+(A-a)*i,h=l+A-a,v=min(l*(X-l),h*(X-h));
 U3+=up(logB(X-l-a*G,a*G)[1]*X*X,3n*v);
}
U3=up(U3*(A-a),X);
const C2=logB(P-a,a)[1]-M2,C3=U3-M3;
const gap=(base-mark-C2-C3)*998n/1000n; console.log('Old observable [base, mark, C2, C3, gap, remainder]:', [base,mark,C2,C3,gap,gap-2200000000000000n-118262518875176498n].map(String));
}

{
const S=10n**20n,G=8192n;
const cu=(n,d)=>(n+d-1n)/d;
const q=(n,d)=>n*S/d, Q=(n,d)=>cu(n*S,d);
const M=(a,b)=>cu(a*b,S), D=(a,b)=>cu(a*S,b);
function ns(slo,shi){
 const den=100000n*G,L=100000n*slo[0]*G/slo[1],U=100000n*shi[0]*G/shi[1],Len=U-L;
 let total=0n;
 for(let i=0n;i<G;i++){
  const l=L+Len*i/G,r=l+Len/G;
  const inv=Q(den*den,l*(den-l));
  const f=Q(20000n,4999n),t=Q(20000n*den,9998n*den-10000n*r);
  const factor=(f<t?f:t)-S;
  total+=M(inv,factor);
 }
 return cu(998n*total*Len,1000n*den*G);
}
console.log('Near-square debit at 1e20:', String(ns([49n,100n],[1n,2n])));
}
