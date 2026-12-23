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
const cells=[];for(let q=z0;q<a;q+=h){const Q=min(q+h,a);cells.push([q,Q,cap(q,Q)]);}
let def=ceil(3n*W,10n**8n),gain2=0n,gain3=0n,A1=0,A2=0,A3=0,branch=[0,0,0,0,0,0,0,0];
for(let j=0;j<cells.length;j++){
 const [q,Q,dq]=cells[j];
 // The below .03525 interval is paid by the analytic Dickman tail.
 if(q>=35250n)for(let x=q;x<Q;x+=25n){
   const X=min(x+25n,Q);
   const d=max(0n,prof(true,dq-X,X)[1]-prof(true,th-x,x)[0]);
   def+=ceil(d*E*(X-x),x*x);++A1;
 }
 // For q below .080 no two/three gain is used.
 if(q<80000n)continue;
 for(let k=0;k<=j;k++){
  const [p,P]=cells[k];
  const qp=cap(q+p,Q+P),d2=max(dq,qp);
  if(p>=40000n && d2>dq){
    const d=max(0n,prof(false,d2-Q-P,P)[0]-prof(false,dq-q-p,p)[1]);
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
   const d=max(0n,prof(true,d2-q-p-r,r)[0]-prof(true,d3-Q-P-R,R)[1]);
   if(d>0n){
     const f=j===i?6n:j===k||k===i?2n:1n;
     gain3+=floor(d*E*(Q-q)*(P-p)*(R-r),Q*P*R*R*f);
     ++A3;branch[sel]++;
   }
  }
 }
}
const base=floor(prof(false,th,a)[0]*E,a),whole=base-def+gain2+gain3;
const receipt=JSON.stringify({base,def,gain2,gain3,whole,A1,A2,A3,branch},(_,x)=>typeof x==='bigint'?String(x):x);
if(receipt!=="{\"base\":\"3439024785316346670879330\",\"def\":\"64495725291248005247709\",\"gain2\":\"7002262189539483416849\",\"gain3\":\"21422593820005426867186\",\"whole\":\"3402953916034643575915656\",\"A1\":4884,\"A2\":37001,\"A3\":7444995,\"branch\":[0,0,0,0,0,3379369,4065626,0]}")throw Error("local exact lower receipt");
console.log(receipt);