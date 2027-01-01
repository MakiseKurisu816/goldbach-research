'use strict';
// GPT and ZL. Certified continuous DDE residual enclosure of exhaustive full merged source marks.
const N=10000,Q=10n**50n,RQ=10n**24n,d=16,NB=10000n;
const abs=a=>a<0n?-a:a,ceil=(a,b)=>(a+b-1n)/b;
const floorSigned=(a,b)=>a>=0n?a/b:-ceil(-a,b),ceilSigned=(a,b)=>-floorSigned(-a,b);
const zero=()=>Array(d+1).fill(0n),binom=[[1n]];
for(let n=1;n<d;n++){let a=[1n];for(let j=1;j<n;j++)a.push(binom[n-1][j-1]+binom[n-1][j]);a.push(1n);binom.push(a);}
let fac=1n;for(let i=1n;i<=2499n;i++)fac*=i;
if(5000n*RQ>=fac||3n*fac<=250000n*2000n**1998n)throw Error('full-floor upper / initial-mark sign');
function comp(U){let a=2,bs=[];for(let [l,v] of U){if(l>a)bs.push([a,l]);a=v;}if(a<N)bs.push([a,N]);return bs;}
function build(B,sgn){
 const P=[],E=[],Derr=[],derivs=[],norms=[];let maxE=0n,maxR=0n,maxD=0n;
 for(let n=0;n<N;n++){
  let c=zero(),A=zero(),errA=0n;c[0]=n?P[n-1].reduce((a,b)=>a+b,0n):Q;
  for(let [l,v] of B){
   if(n>=l){for(let j=0;j<=d;j++)A[j]+=BigInt(sgn)*P[n-l][j];errA+=E[n-l];}
   if(n>=v){for(let j=0;j<=d;j++)A[j]-=BigInt(sgn)*P[n-v][j];errA+=E[n-v];}
  }
  if(n===0){if(A.some(a=>a!==0n)||errA)throw Error('zero singular cell');P.push(c);E.push(0n);Derr.push(0n);derivs.push(Array(d).fill(0n));norms.push(0n);continue;}
  const bn=BigInt(n);
  for(let j=0;j<d;j++)c[j+1]=(A[j]-BigInt(j)*c[j])/(bn*BigInt(j+1));
  let R=0n;for(let j=0;j<=d;j++){let r=BigInt(j)*c[j]-A[j];if(j<d)r+=bn*BigInt(j+1)*c[j+1];R+=abs(r);}
  const inc=ceil(errA+R,bn),bound=E[n-1]+inc;
  P.push(c);E.push(bound);Derr.push(inc);
  const der=c.slice(1).map((x,j)=>x*BigInt(j+1));derivs.push(der);norms.push(der.reduce((a,b)=>a+abs(b),0n));
  if(bound>maxE)maxE=bound;if(R>maxR)maxR=R;if(inc>maxD)maxD=inc;
 }
 return {derivs,Derr,norms,maxE,maxR,maxD};
}
function reversePoly(a){let b=Array(d).fill(0n);for(let k=0;k<d;k++){let r=0n;for(let j=k;j<d;j++)r+=a[j]*binom[j][k];b[k]=k&1?-r:r;}return b;}
function enclose(U){
 const B=comp(U),plus=build(B,1),minus=build(B,-1);
 let lo=0n,hi=0n,err=0n;
 for(let n=0;n<N/2;n++){
  const m=N-n-1,p=plus.derivs[n],q=reversePoly(minus.derivs[m]),pq=Array(2*d-1).fill(0n);
  if(plus.norms[n]&&minus.norms[m]){
   for(let j=0;j<d;j++)if(p[j])for(let k=0;k<d;k++)if(q[k])pq[j+k]+=p[j]*q[k];
   const x=BigInt(n),F=[2n*x**3n-3n*NB*x*x,6n*x*x-6n*NB*x,6n*x-3n*NB,2n],z=Array(2*d+2).fill(0n);
   for(let j=0;j<pq.length;j++)if(pq[j])for(let k=0;k<4;k++)z[j+k]+=pq[j]*F[k];
   for(let j=0;j<z.length;j++)if(z[j]){const den=NB*NB*Q*Q*BigInt(j+1),num=RQ*z[j];lo+=floorSigned(num,den);hi+=ceilSigned(num,den);}
  }
  const ep=plus.Derr[n],em=minus.Derr[m],np=plus.norms[n],nm=minus.norms[m];
  err+=ceil(RQ*NB*(ep*nm+em*np+ep*em),2n*Q*Q);
 }
 const a=lo-err,b=hi+err;
 return {B,restrictedLower:String(a),restrictedUpper:String(b),markedLower:String(-b),markedUpper:String(1n-a),approxLower:String(lo),approxUpper:String(hi),err:String(err),plus:[plus.maxE,plus.maxR,plus.maxD].map(String),minus:[minus.maxE,minus.maxR,minus.maxD].map(String)};
}
function union(xs){
 const all=(1<<xs.length)-1,ss=new Int32Array(all+1),marks=[];
 const E=xs.reduce((a,b)=>a+b,0);if(E<5250||E+50*xs.length+11>6000||xs.some((x,i)=>x<50||x>=4500||x%50||i&&x<=xs[i-1]))throw Error('physical box');
 for(let q=1;q<=all;q++){const b=q&-q;ss[q]=ss[q^b]+xs[31-Math.clz32(b)]+50;}
 for(let a=0;a<=all;a++){const t1=ss[a],l=t1+2;if(l>=2475)continue;const rem=all^a;let best=0;
  for(let b=rem;;b=(b-1)&rem){const c=rem^b,t2=ss[b],w=ss[c]+11,v=Math.min(2475,Math.floor((9998-t2-2*w)/2),Math.floor((32*(19998-t1-5*t2-2*w)-70000)/32),Math.floor((16*(19998-t1)-73*t2-39*w)/23));
   if(v>l){if(!b||!c||l-t1<2||10000-2*v-t2-2*w<2||32*(20000-v-t1-5*t2-2*w)-70000<64||16*(20000-t1)-23*v-73*t2-39*w<32)throw Error('bad mask');best=Math.max(best,v);}if(!b)break;}
  if(best>l)marks.push([l,best]);
 }
 marks.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const U=[];
 for(let [l,v] of marks){const p=U.at(-1);if(p&&l<=p[1])p[1]=Math.max(p[1],v);else U.push([l,v]);}
 return U;
}
function logB(p,q){const a=p-q,den0=p+q;let num=a,den=den0,L=0n,U=0n;for(let k=1n;k<=39n;k+=2n){L+=2n*RQ*num/(k*den);U+=ceil(2n*RQ*num,k*den);num*=a*a;den*=den0*den0;}U+=ceil(2n*RQ*num*den0*den0,41n*den*(den0*den0-a*a));return [L,U];}
function raw(xs,res){
 let l=BigInt(res.markedLower),h=BigInt(res.markedUpper),neg=h<0n;
 if(l<=0n&&h>=0n)throw Error('unresolved marked sign');
 if(neg)[l,h]=[-h,-l];
 for(let x of xs){const [a,b]=logB(BigInt(x+50),BigInt(x));l=l*a/RQ;h=ceil(h*b,RQ);}
 // Reciprocal wall sign is + for even macro count, - odd.
 if(neg!==Boolean(xs.length%2))[l,h]=[-h,-l];return [String(l),String(h)];
}
const samples=[
 {xs:[650,1150,1500,1950],U:[[2,538],[702,2475]],I:['-201716308758046937978763','-201716308758046937847571'],R:['-528164002852822264','-528164002852822263']},
 {xs:[250,1250,1450,2600],U:[[2,138],[1302,1438],[1502,1538]],I:['9255513005500283745','9255513005500457489'],R:['42739300130096','42739300130098']},
 {xs:[150,1500,1700,2400],U:[[2,13],[1552,1563],[2452,2463]],I:['263117830755605358','263117973281936158'],R:['1483498497113','1483499300699']},
 {xs:[550,600,1450,2900],U:[[2,88],[602,638],[652,738],[1252,1288]],I:['91882504391229118','91882504391403453'],R:['370855669671','370855669673']},
 {xs:[50,100,1150,1800,2150],U:[[2,663],[1202,2475]],I:['-149993907357307530768218','-149993907357307530626124'],R:['1130093625445341111','1130093625445341113']}
];
for(const e of samples){
 const U=union(e.xs);if(JSON.stringify(U)!==JSON.stringify(e.U))throw Error('union mismatch');
 const r=enclose(U),w=raw(e.xs,r);console.log({...e,...r,raw:w});
 if(e.I&&[r.markedLower,r.markedUpper].join('/')!==e.I.join('/'))throw Error('source receipt');
 if(e.R&&w.join('/')!==e.R.join('/'))throw Error('raw receipt');
}
