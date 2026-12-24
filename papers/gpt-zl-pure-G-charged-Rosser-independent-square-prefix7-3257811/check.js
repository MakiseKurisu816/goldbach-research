"use strict";
// Exact integer replay: selected length-seven first-excluded prefix,
// compressed true last-two continuum boxes. No shifted-density assumption.
const E=1000000,base=570900,cut=111150,LP=141900,UP=213050,D0=499640;
const st=[2000,2000,1000,1000,1000],b0=10000,s7=500,k=12;
const Q=10n**16n,Qout=10n**24n,B=BigInt(E);
const ceil=(a,b)=>(a+b-1n)/b;
const cNum=3428722677611835050651802n,cDen=10n**24n;
const wNum=5614n,wDen=10000n;
// Verify omega>=.5614 on [4,5] by left delay steps, then by DDE beyond 5.
{
 const H=20000n,T=10n**25n,V=Array(5*Number(H)+1).fill(T);
 for(let i=2*Number(H)+1;i<V.length;i++)
  V[i]=V[i-1]+V[i-1-Number(H)]/(BigInt(i)-H);
 let z=T,at=0;
 for(let i=4*Number(H);i<5*Number(H);i++){
   let w=V[i]*H/BigInt(i+1);if(w<z){z=w;at=i;}
 }
 if(z!==5614404302751812013038167n||z*wDen<wNum*T)throw Error("omega floor");
 console.log("omega:"+z+" at "+at);
}
const pc=new Int8Array(32),idx=new Int8Array(32),span=new Int32Array(32);
for(let m=1;m<32;m++){idx[m]=31-Math.clz32(m&-m);pc[m]=1+pc[m&(m-1)];span[m]=st[idx[m]]+span[m&(m-1)];}
const a=new Int32Array(5),A=new Int32Array(5),p=new Int32Array(5),sub=new Int32Array(32);
const hDiff=st.reduce((sum,x)=>sum+x,0);
function vf(x){return Math.min(Math.floor((E+x)/2),Math.floor((32*E-34*x)/39),Math.floor((57*E-96*x)/64));}
function vc(x){return Math.min(Math.ceil((E+x)/2),Math.ceil((32*E-34*x)/39),Math.ceil((57*E-96*x)/64));}
const v=new Int32Array(601);for(let i=0;i<v.length;i++)v[i]=vf(i*1000);
function capLo(x){return Math.min(597400, vf(x)-25, vf(x+st[0])-25);}
function capHi(x){const X=x+st[0];return Math.min(597400,Math.max(vc(x),vc(X),(x<=195313&&X>=195312?597657:0))-25);}
const mRate=[],need=[];
for(let x=b0;x<120000;x+=s7){
 const X=BigInt(x+s7),m=Q*cNum*wNum*B/(cDen*wDen*X);
 mRate[x]=m;need[x]=Number(2n*B*Q/m)+1;
}
const invR=new BigInt64Array(610000);
for(let r=10000;r<invR.length;r++)invR[r]=ceil(2n*B*Q,BigInt(r));
const W=st.reduce((p,x)=>p*2n*BigInt(x),1n);
const cache=new Map(),zero=0n;
let n5=0,live=0,cachehit=0,tr=0,equalcases=0,tailCells=0,total=0n,maxD=0,maxStates=0;
function tail(L,H,x5,D,dBad){
 if(H!==L+hDiff)throw Error("prefix-width identity");
 const key=(((L/1000)*250+(x5/1000))*100000+D)*600000+dBad;
 if(!Number.isSafeInteger(key))throw Error("unsafe state key");
 let hit=cache.get(key);if(hit!==undefined){cachehit++;return hit;}
 let net=zero;
 for(let x=b0;x+s7<=x5;x+=s7){
   const X=x+s7,R0=D-H-X-10,m=mRate[x];
   const lo=Math.max(X,dBad-L-3*x+1),
      hi=Math.min(x5,Math.floor((D-H-1)/2),D-H-2*X-1,R0-need[x]);
   if(hi<=lo)continue;
   // Intervals in x_6 may be nonuniform. x_7's whole fixed interval is retained.
   for(let i=1,l=lo;i<=k;i++){
     const u=lo+Math.floor((hi-lo)*i/k);if(u<=l)continue;
     const r=Math.min(R0-u,3*x);
     if(r<10000||r>=invR.length)throw Error("residual range");
     const rate=m-invR[r];
     if(rate>0n){
       // True reciprocal log measure on each interval is >=2*(u-l)/(u+l).
       net+=rate*BigInt(4*(u-l)*s7)/BigInt((u+l)*(X+x));
       tailCells++;
     }
     l=u;
   }
 }
 cache.set(key,net);return net;
}
function work(i,S,H,g1,g2,dl,du,eq){
 if(i===5){
  n5++;
  const a5=a[4],bad=Math.max(base,du);
  if(S+4*a5<=bad||H+2*b0>=597650||a5<b0+2*s7)return;
  live++;
  let D=D0,mf=0,h=0;
  for(let j=0;j<5;j++){p[j]=h+=A[j];mf=Math.max(mf,p[j]+A[j]);}
  for(let mask=1;mask<32;mask++){
    const b=mask&(mask-1),i=idx[mask],l=sub[mask]=sub[b]+a[i],u=l+span[mask];
    const d=Math.min(v[l/1000],v[u/1000])-51;
    if(d<=D||d<=mf)continue;
    let c=0,ok=true;
    for(let j=4;j>=0;j--)if(mask>>j&1)c+=A[j];else if(p[j]+A[j]+c>=d){ok=false;break;}
    if(ok)D=d;
  }
  if(H+2*b0>=D)return;
  let t=tail(S,H,a5,D,bad);
  if(t===zero)return;
  tr++;maxD=Math.max(maxD,D);
  if(eq!==1)equalcases++;
  let den=BigInt(eq);for(let j=0;j<5;j++)den*=BigInt(a[j]+A[j]);
  total+=t*W*(Qout/Q)/den;
  return;
 }
 const step=st[i],max=i?(st[i-1]===step?A[i-1]:a[i-1]):198000;
 for(let x=b0;x+step<=max;x+=step){
  a[i]=x;A[i]=x+step;const Yah=H+A[i];let G1=g1,G2=g2,Dl=dl,Du=du;
  if(i===0){Dl=x>=cut?(x<LP?Math.min(base,capLo(x)):capLo(x)):0;
           Du=A[i]<cut?0:(A[i]<=LP?Math.min(base,capHi(x)):capHi(x));}
  if((i&1)===0){
   G1=G1&&Yah+2*A[i]<base&&!(i===2&&a[0]<LP&&A[1]+A[2]>UP);
   G2=G2&&Yah+2*A[i]<Dl;
  }
  if(!G1&&!G2)continue;
  let fac=eq;
  if(i&&a[i]===a[i-1]&&step===st[i-1]){
    let j=i-1;while(j>=0&&a[j]===x&&st[j]===step)j--;fac*=i-j;
  }
  work(i+1,S+x,Yah,G1,G2,Dl,Du,fac);
 }
}
work(0,0,0,true,true,0,0,1);
const results={st,s7,k,n5,live,cachehit,tr,equalcases,tailCells,maxD,
 states:cache.size,net:String(total),whole:String(3220236452945488505467738n+total)};
const want={st:[2000,2000,1000,1000,1000],s7:500,k:12,n5:174597631,
 live:32646079,cachehit:31644935,tr:31163273,equalcases:3334051,tailCells:272776210,
 maxD:596574,states:1001144,net:"37575505987510564803321",whole:"3257811958932999070271059"};
if(JSON.stringify(results)!==JSON.stringify(want))throw Error("exact directed receipt mismatch");
console.log(JSON.stringify(results));
