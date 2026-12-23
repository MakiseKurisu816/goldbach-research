"use strict";
const jobs={
upper:()=>{
"use strict";
const E=1000000n,W=10n**24n,J=25000n, N=20n*J, a=157330n,z0=3000n,th=595000n,h=250n;
const min=(...x)=>x.reduce((a,b)=>a<b?a:b),max=(...x)=>x.reduce((a,b)=>a>b?a:b);
const floor=(x,d)=>x>=0n?x/d:-((-x+d-1n)/d),ceil=(x,d)=>-floor(-x,d);
const rl=[],ru=[],sl=[0n],su=[0n],vl=[],vu=[],bl=[],bu=[];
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
const memoG=new Map();
function ppF(on,n,d,i){const k=on+"_"+n+"_"+d;let b=memoG.get(k);if(b===undefined){b=prof(on,n,d);memoG.set(k,b);}return b[i];}
function gainShared(isF,Dold,Dnew,lo,hi,l,u){
 const start=isF?Dold:max(Dold,hi+2n*u),diff=Dnew-start;
 if(diff<=0n)return 0n;
 const n=Dnew-lo;
 const p=isF?ppF(true,n,l,0):ppF(true,n-l,l,0);
 const r=isF?ppF(false,n-l,l,1):ppF(false,n,l,1);
 let g=max(0n,floor(diff*l*(p-r),u*n));
 if(isF){
  const top=min(Dnew,lo+3n*l),v=top-Dold;
  if(v>0n)g=max(g,floor(2n*W*l*v,(Dold-lo)*(top-lo)));
 }
 return g;
}
function defShared(isF,Dold,Dnew,lo,hi,l,u){
 const n=Dold-hi,diff=Dnew-Dold;
 if(n<=u||(!isF&&n<=2n*u))throw Error("original G1 actual derivative interval");
 const p=isF?ppF(true,n,u,1):ppF(true,n-u,u,1);
 const r=isF?ppF(false,n-u,u,0):ppF(false,n,u,0);
 let g=max(0n,ceil(diff*u*(p-r),l*n));
 if(isF&&Dnew-lo<=3n*l)g=min(g,ceil(2n*W*u*diff,(Dold-hi)*(Dnew-hi)));
 return g;
}
const cells=[];for(let q=z0;q<a;q+=h){const Q=min(q+h,a);cells.push([q,Q,cap(q,Q)]);}
let e1=0n,e2=0n,e3=0n,def=ceil(3n*W,10n**8n),gain2=0n,gain3=0n,A1=0,A2=0,A3=0,branch=[0,0,0,0,0,0,0,0];
for(let j=0;j<cells.length;j++){
 const [q,Q,dq]=cells[j];
 // The below .03525 interval is paid by the analytic Dickman tail.
 if(q>=35250n)for(let x=q;x<Q;x+=25n){
   const X=min(x+25n,Q);
   const old=max(0n,prof(false,th-x,x)[1]-prof(false,dq-X,X)[0]),d=min(old,defShared(false,dq,th,x,X,x,X));
   e1+=ceil(old*E*(X-x),x*x)-ceil(d*E*(X-x),x*x);
   def+=ceil(d*E*(X-x),x*x);++A1;
 }
 // For q below .080 no two/three gain is used.
 if(q<80000n)continue;
 for(let k=0;k<=j;k++){
  const [p,P]=cells[k];
  const qp=cap(q+p,Q+P),d2=max(dq,qp);
  if(p>=40000n && d2>dq){
    const old=max(0n,prof(true,dq-q-p,p)[0]-prof(true,d2-Q-P,P)[1]),d=max(old,gainShared(true,dq,d2,q+p,Q+P,p,P));
    e2+=floor(d*E*(Q-q)*(P-p),Q*P*P*(k===j?2n:1n))-floor(old*E*(Q-q)*(P-p),Q*P*P*(k===j?2n:1n));
    if(d>0n){gain2+=floor(d*E*(Q-q)*(P-p),Q*P*P*(k===j?2n:1n));++A2;}
  }
  // Same true pair domains and cap, irrespective of whether gain2 is booked.
  if(q<105000n||p<75000n)continue;
  for(let i=0;i<=k;i++){
   const [r,R]=cells[i];
   if(r<45000n)continue;
   const lo=[q,p,r],hi=[Q,P,R];let d3=d2,sel=0;
   for(const z of [3,5,6,7]){ // q+p, q+r, p+r, q+p+r, genuine each
     let L=0n,H=0n;for(let a=0;a<3;a++)if(z>>a&1){L+=lo[a];H+=hi[a];}
     let D=cap(L,H);if(D<=d3)continue;
     let left=D-H;
     for(let a=0;a<3;a++)if(!(z>>a&1)){
       if(left<=2n*hi[a]+25n){D=0n;break;}
       left-=hi[a];
     }
     if(D>d3){d3=D;sel=z;}
   }
   if(d3===d2)continue;
   const old=max(0n,prof(false,d3-Q-P-R,R)[0]-prof(false,d2-q-p-r,r)[1]),d=max(old,gainShared(false,d2,d3,q+p+r,Q+P+R,r,R));
   if(d>0n){
     const f=j===i?6n:j===k||k===i?2n:1n;
     gain3+=floor(d*E*(Q-q)*(P-p)*(R-r),Q*P*R*R*f);e3+=floor(d*E*(Q-q)*(P-p)*(R-r),Q*P*R*R*f)-floor(old*E*(Q-q)*(P-p)*(R-r),Q*P*R*R*f);
     ++A3;branch[sel]++;
   }
  }
 }
}
const base=ceil(prof(true,th,a)[1]*E,a),whole=base+def-gain2-gain3;
if(whole!==3727285151550628759485301n||A1!==4884||A2!==43121||A3!==7860575)throw Error('upper local receipt');
console.log(JSON.stringify({base,def,gain2,gain3,whole,A1,A2,A3,branch,e1,e2,e3,memo:memoG.size},(_,x)=>typeof x==='bigint'?String(x):x));
},
lower:()=>{
"use strict";
const lowerMode=true;
const E=1000000n,W=10n**24n,J=25000n, N=20n*J, a=157330n,z0=3000n,th=595000n,h=250n;
const min=(...x)=>x.reduce((a,b)=>a<b?a:b),max=(...x)=>x.reduce((a,b)=>a>b?a:b);
const floor=(x,d)=>x>=0n?x/d:-((-x+d-1n)/d),ceil=(x,d)=>-floor(-x,d);
const rl=[],ru=[],sl=[0n],su=[0n],vl=[],vu=[],bl=[],bu=[];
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
const memoG=new Map();
function ppF(on,n,d,i){const k=on+"_"+n+"_"+d;let b=memoG.get(k);if(b===undefined){b=prof(on,n,d);memoG.set(k,b);}return b[i];}
function gainShared(isF,Dold,Dnew,lo,hi,l,u){
 const start=isF?Dold:max(Dold,hi+2n*u),diff=Dnew-start;
 if(diff<=0n)return 0n;
 const n=Dnew-lo;
 const p=isF?ppF(true,n,l,0):ppF(true,n-l,l,0);
 const r=isF?ppF(false,n-l,l,1):ppF(false,n,l,1);
 let g=max(0n,floor(diff*l*(p-r),u*n));
 if(isF){
  const top=min(Dnew,lo+3n*l),v=top-Dold;
  if(v>0n)g=max(g,floor(2n*W*l*v,(Dold-lo)*(top-lo)));
 }
 return g;
}
function defShared(isF,Dold,Dnew,lo,hi,l,u){
 const n=Dold-hi,diff=Dnew-Dold;
 if(n<=u||(!isF&&n<=2n*u))throw Error("original G1 actual derivative interval");
 const p=isF?ppF(true,n,u,1):ppF(true,n-u,u,1);
 const r=isF?ppF(false,n-u,u,0):ppF(false,n,u,0);
 let g=max(0n,ceil(diff*u*(p-r),l*n));
 if(isF&&Dnew-lo<=3n*l)g=min(g,ceil(2n*W*u*diff,(Dold-hi)*(Dnew-hi)));
 return g;
}
const cells=[];for(let q=z0;q<a;q+=h){const Q=min(q+h,a);cells.push([q,Q,cap(q,Q)]);}
let e1=0n,e2=0n,e3=0n,def=ceil(3n*W,10n**8n),gain2=0n,gain3=0n,A1=0,A2=0,A3=0,branch=[0,0,0,0,0,0,0,0];
for(let j=0;j<cells.length;j++){
 const [q,Q,dq]=cells[j];
 // The below .03525 interval is paid by the analytic Dickman tail.
 if(q>=35250n)for(let x=q;x<Q;x+=25n){
   const X=min(x+25n,Q);
   const old=max(0n,prof(true,dq-X,X)[1]-prof(true,th-x,x)[0]),d=min(old,defShared(true,dq,th,x,X,x,X));
   e1+=ceil(old*E*(X-x),x*x)-ceil(d*E*(X-x),x*x);
   def+=ceil(d*E*(X-x),x*x);++A1;
 }
 // For q below .080 no two/three gain is used.
 if(q<80000n)continue;
 for(let k=0;k<=j;k++){
  const [p,P]=cells[k];
  const qp=cap(q+p,Q+P),d2=max(dq,qp);
  if(p>=40000n && d2>dq){
    const old=max(0n,prof(false,d2-Q-P,P)[0]-prof(false,dq-q-p,p)[1]),d=max(old,gainShared(false,dq,d2,q+p,Q+P,p,P));
    e2+=floor(d*E*(Q-q)*(P-p),Q*P*P*(k===j?2n:1n))-floor(old*E*(Q-q)*(P-p),Q*P*P*(k===j?2n:1n));
    if(d>0n){gain2+=floor(d*E*(Q-q)*(P-p),Q*P*P*(k===j?2n:1n));++A2;}
  }
  // Same true pair domains and cap, irrespective of whether gain2 is booked.
  if(q<105000n||p<75000n||d2-Q-P<=2n*P+25n)continue;
  for(let i=0;i<=k;i++){
   const [r,R]=cells[i];
   if(r<45000n)continue;
   const lo=[q,p,r],hi=[Q,P,R];let d3=d2,sel=0;
   for(const z of [3,5,6,7]){ // q+p, q+r, p+r, q+p+r, genuine each
     let L=0n,H=0n;for(let a=0;a<3;a++)if(z>>a&1){L+=lo[a];H+=hi[a];}
     let D=cap(L,H);if(D<=d3)continue;
     let left=D-H;
     for(let a=0;a<3;a++)if(!(z>>a&1)){
       if(left<=2n*hi[a]+25n){D=0n;break;}
       left-=hi[a];
     }
     if(D>d3){d3=D;sel=z;}
   }
   if(d3===d2)continue;
   const old=max(0n,prof(true,d2-q-p-r,r)[0]-prof(true,d3-Q-P-R,R)[1]),d=max(old,gainShared(true,d2,d3,q+p+r,Q+P+R,r,R));
   if(d>0n){
     const f=j===i?6n:j===k||k===i?2n:1n;
     gain3+=floor(d*E*(Q-q)*(P-p)*(R-r),Q*P*R*R*f);e3+=floor(d*E*(Q-q)*(P-p)*(R-r),Q*P*R*R*f)-floor(old*E*(Q-q)*(P-p)*(R-r),Q*P*R*R*f);
     ++A3;branch[sel]++;
   }
  }
 }
}
const base=floor(prof(false,th,a)[0]*E,a),whole=base-def+gain2+gain3;
if(whole!==3403870368795660389999915n||A1!==4884||A2!==43111||A3!==7708876)throw Error('lower local receipt');
console.log(JSON.stringify({base,def,gain2,gain3,whole,A1,A2,A3,branch,e1,e2,e3,memo:memoG.size},(_,x)=>typeof x==='bigint'?String(x):x));
},
fourth:()=>{
"use strict";
const E=1000000n,W=10n**24n,J=25000n, N=20n*J, a=157330n,z0=3000n,th=595000n,h=250n;
const min=(...x)=>x.reduce((a,b)=>a<b?a:b),max=(...x)=>x.reduce((a,b)=>a>b?a:b);
const floor=(x,d)=>x>=0n?x/d:-((-x+d-1n)/d),ceil=(x,d)=>-floor(-x,d);
const rl=[],ru=[],sl=[0n],su=[0n],vl=[],vu=[],bl=[],bu=[];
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
const cpN=(l,u)=>u>217800?0:Math.min(595000,498650+Math.floor(l/2),888500-Math.ceil(3*u/2))-20;
function realParent(q,Q,p,P,r,R){
 const [a,A,b,B,c,C]=[q,Q,p,P,r,R].map(Number);let lo4=595000,hi4=0,valid=true;
 for(let x=a;x<A;x+=250){const X=Math.min(x+250,A),one=cpN(x,X);
  for(let y=b;y<B&&y<=x;y+=250){const Y=Math.min(y+250,B),d2=Math.max(one,cpN(x+y,X+Y));
   if(d2-X-Y<=2*Y+25)valid=false;
   for(let z=c;z<C&&z<=y;z+=250){const Z=Math.min(z+250,C);
    const qr=cpN(x+z,X+Z),pr=cpN(y+z,Y+Z),qpr=cpN(x+y+z,X+Y+Z);
    const d3=Math.max(d2,qr-X-Z>2*Y+25?qr:0,pr-Y-Z>2*X+25?pr:0,qpr);
    lo4=Math.min(lo4,d3);hi4=Math.max(hi4,d3);
   }
  }
 }
 if(hi4===0)throw Error("no actual fine D3 choice");
 return [BigInt(lo4),BigInt(hi4),valid];
}
const prPos=new Map();
function memo(flag,n,d,idx){
 const key=flag+"_"+n+"_"+d;
 let got=prPos.get(key);if(got===undefined){got=prof(flag,n,d);prPos.set(key,got);}
 return got[idx];
}
function sharedGain(isF,Dold,Dnew,lo,hi,l,u){
 const start=isF?Dold:max(Dold,hi+2n*u),diff=Dnew-start;
 if(diff<=0n)return 0n;
 const n=Dnew-lo;
 const p=isF?memo(true,n,l,0):memo(true,n-l,l,0);
 const r=isF?memo(false,n-l,l,1):memo(false,n,l,1);
 let g=max(0n,floor(diff*l*(p-r),u*n));
 if(isF){
  const top=min(Dnew,lo+3n*l),v=top-Dold;
  if(v>0n)g=max(g,floor(2n*W*l*v,(Dold-lo)*(top-lo)));
 }
 return g;
}
let eu=0n,el=0n,up=0,lp=0,ul=0n,ll=0n,nu=0,nl=0,Bu4=Array(16).fill(0),Bl4=Array(16).fill(0);let tested=0;
for(let q=105000n;q<a;q+=h4){
 const Q=min(a,q+h4),Dq=cap(q,Q);
 for(let p=90000n;p<=q;p+=h4){
  const P=min(a,p+h4),D2=max(Dq,cap(q+p,Q+P)),oldGoodL=D2-Q-P>2n*P+25n;
  for(let r=55000n;r<=p;r+=h4){
   const R=min(a,r+h4),lo3=[q,p,r],hi3=[Q,P,R], masks=[1,3,5,6,7];
   let D3low=D2,D3hi=0n;
   for(const z of masks){
    const [l,u]=sumBox(lo3,hi3,z);D3hi=max(D3hi,capHi(l,u));
    if(z!==1)D3low=max(D3low,fit(lo3,hi3,z));
   }
   const oldGoodU=D3low-Q-P-R>2n*R+25n;
   const [fineLow,fineHi,goodL]=realParent(q,Q,p,P,r,R);
   if(fineLow<D3low||fineHi>D3hi||(oldGoodL&&!goodL))throw Error("escaped original D3 certificates");
   D3low=fineLow;D3hi=fineHi;
   const goodU=D3low-Q-P-R>2n*R+25n;
   if(oldGoodU&&!goodU)throw Error("lost valid original upper branch");
   if(!goodL&&!goodU)continue;
   for(let s=35000n;s<=r;s+=h4){
    const S=min(a,s+h4),lo4=[q,p,r,s],hi4=[Q,P,R,S];let D4=D3hi,which=0;
    for(const z of [9,10,11,12,13,14,15,8]){const t=fit(lo4,hi4,z);if(t>D4){D4=t;which=z;}}
    if(!which)continue;tested++;
    const m1=q+p+r+s,M1=Q+P+R+S;
    let gainL=0n,gainU=0n;
    if(goodL)gainL=max(0n,memo(false,D4-M1,S,0)-memo(false,D3hi-m1,s,1));
    if(goodU)gainU=max(0n,memo(true,D3hi-m1,s,0)-memo(true,D4-M1,S,1));
    const oldL=gainL,oldU=gainU;
    if(goodL)gainL=max(gainL,sharedGain(false,D3hi,D4,m1,M1,s,S));
    if(goodU)gainU=max(gainU,sharedGain(true,D3hi,D4,m1,M1,s,S));
    if(gainL>oldL)lp++;if(gainU>oldU)up++;
    if(gainL+gainU<=0n)continue;
    let fakt=1n,group=1n;for(let i=1;i<4;i++){if(lo4[i]===lo4[i-1])group++;else{for(let j=2n;j<=group;j++)fakt*=j;group=1n;}}
    for(let j=2n;j<=group;j++)fakt*=j;
    const v=E*(Q-q)*(P-p)*(R-r)*(S-s),d=Q*P*R*S*S*fakt;
    el+=floor(gainL*v,d)-floor(oldL*v,d);eu+=floor(gainU*v,d)-floor(oldU*v,d);
    if(gainL>0n){ll+=floor(gainL*v,d);nl++;Bl4[which]++;}
    if(gainU>0n){ul+=floor(gainU*v,d);nu++;Bu4[which]++;}
   }
  }
 }
}
if(ul!==10983673575743501423563n||ll!==14261960678846554225574n||nu!==2181727||nl!==2435004||tested!==3182257)throw Error('fourth local receipt');
console.log(JSON.stringify({ul,ll,eu,el,up,lp,nu,nl,Bu4,Bl4,tested,prPos:prPos.size},(_,x)=>typeof x==="bigint"?String(x):x));

},
marked:()=>{
"use strict";
const E=1000000n,W=10n**24n,J=25000n, N=20n*J, a=157330n;
const min=(...x)=>x.reduce((a,b)=>a<b?a:b),max=(...x)=>x.reduce((a,b)=>a>b?a:b);
const floor=(x,d)=>x>=0n?x/d:-((-x+d-1n)/d),ceil=(x,d)=>-floor(-x,d);
const rl=[],ru=[],sl=[0n],su=[0n],vl=[],vu=[],bl=[],bu=[];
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

const memoG=new Map();
function ppF(on,n,d,i){const k=on+"_"+n+"_"+d;let b=memoG.get(k);if(b===undefined){b=prof(on,n,d);memoG.set(k,b);}return b[i];}
function gainShared(isF,Dold,Dnew,lo,hi,l,u){
 const start=isF?Dold:max(Dold,hi+2n*u),diff=Dnew-start;
 if(diff<=0n)return 0n;
 const n=Dnew-lo;
 const p=isF?ppF(true,n,l,0):ppF(true,n-l,l,0);
 const r=isF?ppF(false,n-l,l,1):ppF(false,n,l,1);
 let g=max(0n,floor(diff*l*(p-r),u*n));
 if(isF){
  const top=min(Dnew,lo+3n*l),v=top-Dold;
  if(v>0n)g=max(g,floor(2n*W*l*v,(Dold-lo)*(top-lo)));
 }
 return g;
}

const qcap=(x,y)=>y>217800n?0n:min(498650n+floor(x,2n),888500n-ceil(3n*y,2n))-20n;
const b1=185000n,end=212000n,hq=250n,hp=500n,hr=500n;
const PCells=[];for(let p=30000n;p<a;p+=hp)PCells.push([p,min(a,p+hp)]);
function fit(lo,hi,mask){
 let l=0n,u=0n;for(let j=0;j<lo.length;j++)if(mask>>j&1){l+=lo[j];u+=hi[j];}
 const d=qcap(l,u);let left=d-u;
 for(let i=0;i<hi.length;i++)if(!(mask>>i&1)){if(left<=2n*hi[i]+25n)return 0n;left-=hi[i];}
 return d;
}
const table=[];
let n2=0,n3=0,n4=0,n5=0;
for(let q=a;q<end;){
 const Q=min(q+hq,q<b1?b1:end),D1=qcap(q,Q);
 let lGain=0n,uGain=0n;
 for(let k=0;k<PCells.length;k++){
  const [p,P]=PCells[k],D2=max(D1,fit([q,p],[Q,P],2),fit([q,p],[Q,P],3));
  if(D2>D1){
   const A=max(0n,prof(true,D1-q-p,p)[0]-prof(true,D2-Q-P,P)[1],gainShared(true,D1,D2,q+p,Q+P,p,P));
   const B=max(0n,prof(false,D2-Q-P,P)[0]-prof(false,D1-q-p,p)[1],gainShared(false,D1,D2,q+p,Q+P,p,P));
   lGain+=floor(A*E*(P-p),P*P);uGain+=floor(B*E*(P-p),P*P);
   if(A>0n)++n2;if(B>0n)++n3;
  }
  if(p<68000n)continue;
  const validU=D2-Q-P>2n*P+25n;
  for(let j=0;j<=k;j++){
   const [r,R]=PCells[j];if(r<40000n)continue;
   let D3=D2;for(const mask of [4,5,6,7])D3=max(D3,fit([q,p,r],[Q,P,R],mask));
   if(D3<=D2)continue;
   const f=j===k?2n:1n;
   const A=max(0n,prof(false,D3-Q-P-R,R)[0]-prof(false,D2-q-p-r,r)[1],gainShared(false,D2,D3,q+p+r,Q+P+R,r,R));
   lGain+=floor(A*E*(P-p)*(R-r),P*R*R*f);if(A>0n)++n4;
   if(validU){
    const B=max(0n,prof(true,D2-q-p-r,r)[0]-prof(true,D3-Q-P-R,R)[1],gainShared(true,D2,D3,q+p+r,Q+P+R,r,R));
    uGain+=floor(B*E*(P-p)*(R-r),P*R*R*f);if(B>0n)++n5;
   }
  }
 }
 const L=floor(prof(false,D1-Q,a)[0]*E,a)+lGain, H=ceil(prof(true,D1-Q,a)[1]*E,a)-uGain;
 if(H<L||L<0n)throw Error('inconsistent complete q bounds');
 table.push([q,Q,L,H].map(String));
 q=Q;
}
const rates595=table.map(row=>row.map(BigInt));
function new595Price(x,y,d,cE,cW){
 let i=0,k=rates595.length;
 while(k-i>1){const p=(k+i)>>1;if(rates595[p][0]<=x)i=p;else k=p;}
 const [A,B,L,U]=rates595[i];
 if(x<A||y>B)throw Error("coarse q bound not covering fine rate");
 return [d,max0(L,2n*cE*logNew595(d,cW)/d),min0(U,ceNew595(2n*cE*cW,d))];
}
function ceNew595(n,d){return (n+d-1n)/d;}
function min0(x,y){return x<y?x:y;}
function max0(x,y){return x>y?x:y;}
function logNew595(d,W){let x=0n,v=d-314660n;if(v<=0n||d>=471990n)throw Error("marked ratio");
 for(let j=1n;j<=23n;j+=2n)x+=2n*W*v**j/(j*d**j);return x;
}

const F=2n*E**5n,K=4002401440864518711226737n,cc=212000n;
const score=(x,delta)=>{const y=E-2n*x;return max0(0n,5n*y**3n*E**2n-3n*y**5n-delta*F/E);};
const prod=ceNew595(K*564400n,a);
let P=[[0n,0n],[0n,0n]],oldCoupon=0n,newCoupon=0n;
for(let x=a;x<cc;x+=5n){const y=min0(x+5n,x<b1?b1:cc),k=x<b1?0:1,d=min0(498650n+x/2n,888500n-(3n*y+1n)/2n)-20n-y;
 const [,lo,up]=new595Price(x,y,d,E,W);
 P[k][0]+=lo*score(y,210000n)*(y-x)/(F*y);
 P[k][1]+=ceNew595(up*score(x,210000n)*(y-x),F*x);
 const ws=score(x,60000n)+(x>=190000n && y<=240000n ? 25000n*F/E:0n);
 oldCoupon+=ceNew595(min0(prod,ceNew595(2n*E*W,d))*ws*(y-x),F*x);
 newCoupon+=ceNew595(min0(prod,up)*ws*(y-x),F*x);
}
const receipt=JSON.stringify({n2,n3,n4,n5,S:P.map(row=>row.map(String)),markedPart:[oldCoupon,newCoupon,oldCoupon-newCoupon].map(String)});
if(table.length!==219||receipt!=="{\"n2\":206,\"n3\":36,\"n4\":918839,\"n5\":745573,\"S\":[[\"122676187766553027179810\",\"248142899498860223798426\"],[\"60028837416377636297952\",\"153462455013456946624017\"]],\"markedPart\":[\"639815768304689732958642\",\"638123303753984329548881\",\"1692464550705403409761\"]}")throw Error('marked local receipt');
console.log(receipt);

}
};
const name=process.argv[2];
if(!Object.hasOwn(jobs,name))throw Error("use node check.js upper|lower|fourth|marked");
jobs[name]();
