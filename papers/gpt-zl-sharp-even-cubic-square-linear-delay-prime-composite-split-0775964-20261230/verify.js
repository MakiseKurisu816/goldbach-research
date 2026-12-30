// Actual low-positive receiver reprice for the same even cubic square.
const X=10n**24n, D=2000n, C=133n, N=66;
const up=(n,d)=>n<0n?n/d:(n+d-1n)/d;
const dn=(n,d)=>n>=0n?n/d:-up(-n,d);
const U=(n,d)=>up(n*X,d), L=(n,d)=>dn(n*X,d);
const mn=(...a)=>a.reduce((p,q)=>p<q?p:q),mx=(...a)=>a.reduce((p,q)=>p>q?p:q);
const check=(x,s)=>{if(!x)throw Error(s);};
function atanU(a,b,terms=N){
 let p=a,q=b,h=0n;
 for(let k=0;k<terms;k++){h+=up(2n*p*X,BigInt(2*k+1)*q);p*=a*a;q*=b*b;}
 return h+up(2n*p*b*b*X,BigInt(2*terms+1)*q*(b*b-a*a));
}
const ln2=atanU(1n,3n), LT=4096n, TAB=[];
for(let i=0n;i<=(LT+2n)/3n;i++)TAB.push(atanU(i,LT,13));
const logU=(n,d)=>{
 if(n<=d)return 0n;
 let k=0n;while(n>=2n*d){d*=2n;k++;}
 return k*ln2+TAB[Number(up((n-d)*LT,n+d))];
};
// Exact useful values of the normalized linear sieve. H=sF, K=sf.
const JM=10000n, H=[2n*X], Ck=[0n];
for(let i=1n;i<=8n*JM;i++){
 const j=Number(i), p=Number(i-JM);
 H[j]=H[j-1]+(i<=3n*JM?0n:up(Ck[p],i-JM-1n));
 Ck[j]=Ck[j-1]+(i<=2n*JM?0n:up(H[p],i-JM-1n));
}
const rates=[];
let prev= L(2n,3n);
for(let j=4n;j<=8n;j++){
 const a=mn(prev,up(H[Number(j*JM)],j));
 rates.push([j,a,prev-a]); prev=a;
}
const atanhL=(a,b,N)=>{
 let p=a,q=b,h=0n;
 for(let k=0;k<N;k++){h+=dn(2n*p*X,BigInt(2*k+1)*q);p*=a*a;q*=b*b;}
 return h;
};
const ln2L=atanhL(1n,3n,66), TBL=[];
for(let i=0n;i<=(LT+2n)/3n;i++)TBL.push(atanhL(i,LT,13));
const logL=(n,d)=>{
 if(n<=d)return 0n;let k=0n;while(n>=2n*d){d*=2n;k++;}
 return k*ln2L+TBL[Number(dn((n-d)*LT,n+d))];
};
function layer(y,B,R){
 let f;
 if(B<=y)f=up(B*mx(up(2n*X*X,R),up(2n*X*X,3n*y)),X);
 else f=mx(up(2n*B*X,R),U(2n,3n))+up(2n*logU(mn(B,up(R,3n)),y),3n);
 for(const [j,a,d] of rates){
  const cap=dn(R,j);
  if(y>cap)continue;
  f-=dn(d*mn(B,y),y);
  if(y<B)f-=dn(d*logL(mn(B,cap),y),X);
 }
 check(f>=0n,"nonnegative layer");
 return f;
}
const NM=12000n;
function g(n,mode,dir){
 if(mode===2)return dir(2n*n*(NM-2n*n)**2n*X,NM**3n);
 return mn(X/2n,dir(4n*n*(NM-n)**2n*X,NM**3n));
}
function native(m,lo,hi){
 let s=0n;
 for(let i=lo;i<=hi;i++){
  const rate=2n*H[Number(up(JM*NM,2n*i))];
  const dg=(i===lo?g(i,m,up):g(i,m,up)-g(i-1n,m,dn));
  // For the positive layers use upper rate at the previous angle, not at i.
  const rr=i===lo?rate:2n*H[Number(up(JM*NM,2n*(i-1n)))];
  s+=up(rr*dg,X);
 }
 return s;
}
const K2=U(7n,8n)+native(2,NM/8n,NM/6n);
const gn=native(4,NM*C/D,NM/4n);
const dt=X/D;
let ext=0n,count=0n;
for(let i=0n;i<C;i++)for(let j=1n;j<=D/2n;j++){
 if(i>j+1n||i+3n*j>D)continue;
 const x=i*dt,y=j*dt,R=X/2n-(i+j+2n)*dt;
 check(R>0n,"fixed residual");
 const B=mn(up(X-x-y,2n),up((X-x)*(X-x),12n*y));
 ext+=up(48n*layer(y,B,R),D*D);
 count++;
}
const col=U(48n,D*(D-4n))+up(16n*(logU(D,2n)+X/2n),D*D);
ext+=col;
const K4=gn+ext, Kp=K2+K4;
const M=400n,d2=2n*M, fLog=X+logU(d2,3n), recDen=2n*d2**3n;
// On a genuine high negative cofactor, smaller d is prime or odd rank at least 3.
let Khigh=0n,C0=0n,Cp=0n,Cc=0n,K0=0n,KpR=0n,KcR=0n;
for(let i=0n;i<M;i++){
 const ds=2n*i+1n, il=X*i/d2, ih=X*(i+1n)/d2;
 const Dl=dn(X*X,2n*ih)-X, inv=il===0n?null:up(X*X,il);
 const Du=inv===null?null:up(inv,2n)-X;
 for(let j=0n;j<M;j++){
  const ul=j*X/d2,uh=(j+1n)*X/d2;
  const wl=mx(ul,dn(X-uh,3n)), rl=X-uh,rh=X-ul;
  let wh=2n*X-3n*ul;
  if(inv!==null)wh=mn(wh,Du,up(inv,5n),up(inv-3n*ul,5n));
  function box(mode){
   let B=wh;
   if(Du!==null&&mode===1)B=mn(B,up(Du+2n*X-3n*ul,4n));
   if(Du!==null&&mode===2)B=mn(B,up(Du,3n));
   if(wl>B||B<=0n)return 0n;
   let z=mn(B,2n*X-2n*ul-wl);
   if(inv!==null)z=mn(z,inv-5n*wl-2n*ul);
   if(Du!==null&&mode===1)z=mn(z,Du+2n*X-2n*ul-4n*wl);
   const y=mx(ul,X-uh-2n*B);
   if(y>z||z<=0n)return 0n;
   let d=up(X*X,mx(Dl,wl));
   if(mode===0){d=mx(d,up(X*X,3n*wl));C0++;}
   if(mode===1)Cp++;
   if(mode===2){
    d=up(284n*X*X,1000n*wl)-(Du===null?0n:dn(845n*X*X,1000n*Du)); d=mx(0n,d);Cc++;
   }
   let f;
   if(j===0n)f=mx(up(2n*z*X,rl),U(2n,3n))+up(2n*fLog,3n);
   else {
    // Replace the log cap with sharpened layer at the lower residual.
    f=layer(y,z,rl);
   }
   return up(96n*ds*z*d*f,recDen*X*X);
  }
  const v0=box(0),vp=box(1),vc=box(2);
  K0+=v0;KpR+=vp;KcR+=vc;Khigh+=mn(v0,vp+vc);
 }
}
const i6=39215545509305544458882n, mnHigh=4855550452903214827165n,
 mpHigh=7809641990343157000000n, K6=2359747832439871761356016n;
const total=up(2n*(Kp*(i6+mnHigh)+mpHigh*(K6+Khigh)),X);
const threshold=24n*X-total;
const out={count,K2,gn,ext,col,K4,Kp,rates,C0,Cp,Cc,K0,KpR,KcR,Khigh,total,threshold};
const expect={count:77181n,K2:1552639523444207709303190n,gn:3375134566564881384827923n,ext:2580102838464962948452929n,col:41655092283431470142n,K4:5955237405029844333280852n,Kp:7507876928474052042584042n,C0:115313n,Cp:111637n,Cc:81022n,K0:6828720540677295494715880n,KpR:3381409691908727933378007n,KcR:1570560898977154994573994n,Khigh:4951963810952088902295457n,total:775964429717495847765426n,threshold:23224035570282504152234574n};
for(const k in expect)check(out[k]===expect[k],k);
const rExpect=[573621891467139333699587n,562453133231221923393494n,561537488702805727466203n,561482338578408760122661n,561480648299400237201473n];
for(let i=0;i<rExpect.length;i++)check(rates[i][1]===rExpect[i],"linear sieve rate "+i);
console.log(JSON.stringify(out,(k,v)=>typeof v==="bigint"?String(v):v));