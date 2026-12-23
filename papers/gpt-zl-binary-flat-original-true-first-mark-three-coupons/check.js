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
   const A=max(0n,prof(true,D1-q-p,p)[0]-prof(true,D2-Q-P,P)[1]);
   const B=max(0n,prof(false,D2-Q-P,P)[0]-prof(false,D1-q-p,p)[1]);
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
   const A=max(0n,prof(false,D3-Q-P-R,R)[0]-prof(false,D2-q-p-r,r)[1]);
   lGain+=floor(A*E*(P-p)*(R-r),P*R*R*f);if(A>0n)++n4;
   if(validU){
    const B=max(0n,prof(true,D2-q-p-r,r)[0]-prof(true,D3-Q-P-R,R)[1]);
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
if(receipt!=="{\"n2\":73,\"n3\":0,\"n4\":598917,\"n5\":485627,\"S\":[[\"122342024070003829092315\",\"248511771616430065727783\"],[\"59995441012649132655035\",\"153491010068717741360323\"]],\"markedPart\":[\"639815768304689732958642\",\"638715035855462649142677\",\"1100732449227083815965\"]}")throw Error("directed local replay disagrees");
console.log(receipt);
