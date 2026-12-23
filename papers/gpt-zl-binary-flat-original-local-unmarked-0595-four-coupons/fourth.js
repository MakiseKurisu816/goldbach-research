"use strict";
const E=1000000n,W=10n**24n,J=25000n, N=20n*J, a=157330n,z0=3000n,th=595000n,h=250n;
const min=(...x)=>x.reduce((a,b)=>a<b?a:b),max=(...x)=>x.reduce((a,b)=>a>b?a:b);
const floor=(x,d)=>x>=0n?x/d:-((-x+d-1n)/d),ceil=(x,d)=>-floor(-x,d);
const rl=[],ru=[],sl=[0n],su=[0n],vl=[],vu=[];
const pad=ceil(W,4n*J**3n);
for(let i=0;i<=Number(N);i++){
 const n=BigInt(i);
 ru[i]=n<=J?W:ceil(su[i]-su[i-Number(J)],n);
 rl[i]=n<=J?W:max(0n,floor(sl[i]-sl[i-Number(J)+1],n-1n));
 su[i+1]=su[i]+ru[i];sl[i+1]=sl[i]+rl[i];
 if(n<=2n*J){vl[i]=W;vu[i]=W;}
 else{
  const L=i-Number(J)-1,U=L+1;
  vl[i]=vl[i-1]+floor(vl[L],2n*(n-J-1n))+floor(vl[U],2n*(n-J))-pad;
  vu[i]=vu[i-1]+ceil(vu[L],2n*(n-J-1n))+ceil(vu[U],2n*(n-J))+pad;
 }
}
function prof(isF,n,d){
 if(!isF&&n<=2n*d)return [0n,0n];
 if(n<=d||n>20n*d)throw Error("actual sieve ratio out of table");
 const l=Number(floor(n*J,d)),u=Number(ceil(n*J,d)),ll=Number(floor((n-d)*J,d)),uu=Number(ceil((n-d)*J,d));
 const A=isF?vl[l]+rl[uu]:vl[l]-ru[ll],B=isF?vu[u]+ru[ll]:vu[u]-rl[uu];
 return [max(0n,floor(A*d,n)),max(0n,ceil(B*d,n))];
}
const cap=(x,y)=>y>217800n?0n:min(th,498650n+floor(x,2n),888500n-ceil(3n*y,2n))-20n;

const h4=1000n;
const capHi=(x,y)=>x>217800n?0n:min(th,498650n+ceil(y,2n),888500n-floor(3n*x,2n))-20n;
function sumBox(lo,hi,mask){
 let l=0n,u=0n;for(let j=0;j<lo.length;j++)if(mask>>j&1){l+=lo[j];u+=hi[j];}return [l,u];
}
function fit(lo,hi,mask){
 const [l,u]=sumBox(lo,hi,mask),d=cap(l,u);let left=d-u;
 for(let i=0;i<hi.length;i++)if(!(mask>>i&1)){if(left<=2n*hi[i]+25n)return 0n;left-=hi[i];}
 return d;
}
const prPos=new Map();
function memo(flag,n,d,idx){
 const key=flag+"_"+n+"_"+d;
 let got=prPos.get(key);if(got===undefined){got=prof(flag,n,d);prPos.set(key,got);}
 return got[idx];
}
let ul=0n,ll=0n,nu=0,nl=0,Bu4=Array(16).fill(0),Bl4=Array(16).fill(0);let tested=0;
for(let q=105000n;q<a;q+=h4){
 const Q=min(a,q+h4),Dq=cap(q,Q);
 for(let p=90000n;p<=q;p+=h4){
  const P=min(a,p+h4),D2=max(Dq,cap(q+p,Q+P)),goodL=D2-Q-P>2n*P+25n;
  for(let r=55000n;r<=p;r+=h4){
   const R=min(a,r+h4),lo3=[q,p,r],hi3=[Q,P,R], masks=[1,3,5,6,7];
   let D3low=D2,D3hi=0n;
   for(const z of masks){
    const [l,u]=sumBox(lo3,hi3,z);D3hi=max(D3hi,capHi(l,u));
    if(z!==1)D3low=max(D3low,fit(lo3,hi3,z));
   }
   const goodU=D3low-Q-P-R>2n*R+25n;
   if(!goodL&&!goodU)continue;
   for(let s=35000n;s<=r;s+=h4){
    const S=min(a,s+h4),lo4=[q,p,r,s],hi4=[Q,P,R,S];let D4=D3hi,which=0;
    for(const z of [9,10,11,12,13,14,15,8]){const t=fit(lo4,hi4,z);if(t>D4){D4=t;which=z;}}
    if(!which)continue;tested++;
    const m1=q+p+r+s,M1=Q+P+R+S;
    let gainL=0n,gainU=0n;
    if(goodL)gainL=max(0n,memo(false,D4-M1,S,0)-memo(false,D3hi-m1,s,1));
    if(goodU)gainU=max(0n,memo(true,D3hi-m1,s,0)-memo(true,D4-M1,S,1));
    if(gainL+gainU<=0n)continue;
    let fakt=1n,group=1n;for(let i=1;i<4;i++){if(lo4[i]===lo4[i-1])group++;else{for(let j=2n;j<=group;j++)fakt*=j;group=1n;}}
    for(let j=2n;j<=group;j++)fakt*=j;
    const v=E*(Q-q)*(P-p)*(R-r)*(S-s),d=Q*P*R*S*S*fakt;
    if(gainL>0n){ll+=floor(gainL*v,d);nl++;Bl4[which]++;}
    if(gainU>0n){ul+=floor(gainU*v,d);nu++;Bu4[which]++;}
   }
  }
 }
}
const receipt=JSON.stringify({ul,ll,nu,nl,Bu4,Bl4,tested,prPos:prPos.size},(_,x)=>typeof x==="bigint"?String(x):x);
if(receipt!=="{\"ul\":\"7051172386627992598474\",\"ll\":\"12198518948691243143811\",\"nu\":1324292,\"nl\":1659219,\"Bu4\":[0,0,0,0,0,0,0,0,0,606638,496034,0,216661,0,4959,0],\"Bl4\":[0,0,0,0,0,0,0,0,0,1013732,630246,0,10336,0,4905,0],\"tested\":3102381,\"prPos\":89451}")throw Error("local exact fourth receipt");
console.log(receipt);
