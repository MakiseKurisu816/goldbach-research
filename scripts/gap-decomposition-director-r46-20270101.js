'use strict';
// GPT and ZL. Certified disjoint ANY-minus-MIN gap mark compensation, continuous DDE residual enclosure.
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
function encloseB(B){
 const _dummy=0,plus=build(B,1),minus=build(B,-1);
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

const expected=[[["650,1150,1500,1950"],["20042775164805926998800","20042775164805927473488"],["52479010866793573","52479010866793575"]],[["250,1250,1450,2600"],["19851604962449740831910","19851604962449741743929"],["91669008735663542","91669008735663548"]],[["150,1500,1700,2400"],["4056815403188278489662","4056815403340962295170"],["22872944552692188","22872944553553044"]],[["550,600,1450,2900"],["2594642041413943998683","2594642041413945560450"],["10472480242040282","10472480242040289"]],[["50,100,1150,1800,2150"],["65111529399604139897543","65111529399604140369188"],["-490567421130020459","-490567421130020455"]]];

const cache=new Map(), add=(a,b)=>[a[0]+b[0],a[1]+b[1]], sub=(a,b)=>[a[0]-b[1],a[1]-b[0]];
function evalB(B){
 const key=JSON.stringify(B);
 if(!cache.has(key)){
   const r=encloseB(B),p=[BigInt(r.restrictedLower),BigInt(r.restrictedUpper)];
   cache.set(key,p);console.log('B',key,p.map(String).join('/'));
 }
 return cache.get(key);
}
const floor=a=>a===2?[0n,1n]:evalB([[a,N]]);
function after(U,i,a){let out=[];for(let j=i;j<U.length;j++){let [l,v]=U[j];if(a<l)out.push([a,l]);a=Math.max(a,v);}if(a<N)out.push([a,N]);return out;}
function test(xs){
 const U=union(xs);let min=[0n,0n],G=[0n,0n],full=sub(floor(2),evalB(comp(U))),parts=[];
 for(let i=0;i<U.length;i++){
   const [l,v]=U[i];min=add(min,sub(floor(l),floor(v)));
   if(i===0)continue;
   let g=U[i-1][1];
   const total=sub(floor(g),floor(l)),unmarked=sub(evalB(after(U,i,g)),evalB(after(U,i,l))),marked=sub(total,unmarked);
   G=add(G,marked);parts.push({gap:[g,l],total:total.map(String),unmarked:unmarked.map(String),marked:marked.map(String)});
 }
 const check=sub(full,min);if(G[1]<check[0]||G[0]>check[1])throw Error('gap sum inconsistent');
 let w1=null,w2=null;
 if(G[0]>0n||G[1]<0n)w1=raw(xs,{markedLower:String(G[0]),markedUpper:String(G[1])});
 if(min[0]>0n||min[1]<0n)w2=raw(xs,{markedLower:String(min[0]),markedUpper:String(min[1])});
 const ex=expected.find(e=>e[0][0]===xs.join(','));if(!ex||G.map(String).join('/')!==ex[1].join('/')||w1.join('/')!==ex[2].join('/'))throw Error('gap receipt mismatch');
 console.log('RESULT',JSON.stringify({xs,U,full:full.map(String),min:min.map(String),gapTotal:G.map(String),fullMinusMin:check.map(String),rawGap:w1,rawMin:w2,parts}));
}
for(let xs of [[650,1150,1500,1950],[250,1250,1450,2600],[150,1500,1700,2400],[550,600,1450,2900],[50,100,1150,1800,2150]])test(xs);