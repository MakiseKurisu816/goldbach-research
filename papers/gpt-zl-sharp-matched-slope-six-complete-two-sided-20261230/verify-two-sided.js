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

const M=400n,d2=2n*M,fLog=X+logU(d2,3n),recDen=2n*d2**3n;
let Kpos=0n,count=0n;
for(let i=0n;i<M;i++){
 const ds=2n*i+1n,il=dn(X*i,d2),ih=up(X*(i+1n),d2);
 const inv=il===0n?null:up(X*X,il);
 const Du=inv===null?null:up(inv,2n)-X;
 for(let j=0n;j<M;j++){
   const ul=dn(j*X,d2),uh=up((j+1n)*X,d2);
   const wl=mx(ul,dn(X-uh,3n)),rl=X-uh;
   let wh=2n*X-3n*ul;
   if(inv!==null)wh=mn(wh,up(inv,5n),up(inv-3n*ul,5n),up(Du,2n),up(Du+2n*X-3n*ul,3n));
   if(wl>wh||wh<=0n)continue;
   let z=mn(wh,2n*X-2n*ul-wl);
   if(inv!==null)z=mn(z,inv-5n*wl-2n*ul,Du+2n*X-2n*ul-3n*wl);
   const y=mx(ul,X-uh-2n*wh);
   if(y>z||z<=0n)continue;
   const d=up(284n*X*X,1000n*wl);
   const f=j===0n?mx(up(2n*z*X,rl),U(2n,3n))+up(2n*fLog,3n):layer(y,z,rl);
   Kpos+=up(96n*ds*z*d*f,recDen*X*X);
   count++;
 }
}
const p2=52961027786557285501311n,p4=44455133272132143324952n,
  ph=7809641990343157000000n,n4=60744611093552095664450n,
  n6=39215545509305544458882n,nh=4855550452903214827165n;
const K2=U(1n,3n),Klo=1514077312076892125172553n,K4p=Klo-L(1n,3n),K4n=358145320363408854691664n;
const MN=1200n;
let K6low=0n;
for(let i=MN/3n;i<MN;i++){
 const w=MN+3n*i;
 const f=U(MN**3n,12n*i*w*w)+U(MN*MN,4n*w*w)+U(MN,2n*w)-L(5n,16n)+up(logU(6n*i,w),2n);
 const mass=i<MN/2n?3n*(2n*i+1n)-2n*MN:2n*MN-(2n*i+1n);
 K6low+=up(96n*f*mass,4n*MN*MN);
}
const K6=K6low+U(8n,25n)+up(16n*(U(327n,800n)-dn(logL(5n,2n),4n)),3n),
 Kn=4951963810952088902295457n;
const bill=(k,i)=>up(k*i,X);
const pos=bill(K2,p2+2n*p4+2n*ph)+bill(K4p,p4+2n*ph)+bill(Kpos,ph);
const neg=bill(K4n,n4+2n*n6+2n*nh)+bill(K6,n6+2n*nh)+bill(Kn,nh);
const adverse=2n*(bill(K4n,p2+p4+ph)+bill(Klo,n6+nh)+bill(K6+Kn,ph));
const total=36n*X+pos+neg,goal=36n*X-adverse;
check(adverse===311483052339119165647904n&&Kpos===3787554936157943354081543n&&count===96853n&&K6===1620469442043629351497163n&&total===36309660571262259082864469n&&goal===35688516947660880834352096n,"full directed receipt");
const out={Kpos,count,K6,K6low,pos,neg,adverse,total,goal,gap:total-goal};console.log(JSON.stringify(out,(k,v)=>typeof v==="bigint"?String(v):v));
