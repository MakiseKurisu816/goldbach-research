'use strict';
// GPT and ZL. R42 full unions on actual old even macro boxes, giant rank4 exact directed lower;
// separately disjoint balanced nongiant rank7 lower on k4/6 only.
const S=10000,Q=10n**24n,FQ=10n**12n,SB=10000n;
const ceil=(a,b)=>(a+b-1n)/b,FLo=new Float64Array(4951),FHi=new Float64Array(4951);
for(let t=0;t<4950;t++){
 let C=10000n-BigInt(t),T=C-5050n,p=T,d=C+5050n,a=0n,b=0n,num=p,den=d;
 for(let j=1n;j<=39n;j+=2n){a+=2n*Q*num/(j*den);b+=ceil(2n*Q*num,j*den);num*=p*p;den*=d*d;}
 b+=ceil(2n*Q*num*d*d,41n*den*(d*d-p*p));
 let m0=(T*T+2n*C*T)*Q,z=2n*SB*SB*Q,low=(2n*C*C*a-m0)*FQ,high=(2n*C*C*b-m0)*FQ;
 FLo[t]=Number(low>0n?low/z:0n);FHi[t]=Number(ceil(high,z));
 if(!(FHi[t]>=FLo[t]&&FHi[t]-FLo[t]<=1&&Number.isSafeInteger(FLo[t])&&Number.isSafeInteger(FHi[t])))throw Error('invalid F cache');
}
const maxF=Math.max(...FHi),logCache=new Map,tariffCache=new Map;
function logL(i,j){let key=i+","+j;let t=logCache.get(key);if(t!==undefined)return t;let h=BigInt(j-i),d=BigInt(j+i),r=0n;for(let p=1n;p<=7n;p+=2n)r+=2n*Q*h**p/(p*d**p);logCache.set(key,r);return r;}
// Lower J: use F lower for positive signed coefficients, upper for negative.
function F(s,k){return s>4950?0:k>0?FLo[s]:FHi[s];}
function tariff(U){
 let key=U.map(x=>x.join(':')).join(','),found=tariffCache.get(key);if(found)return found;
 let W=0,E=[];for(let [l,v] of U){W+=v-l;E.push(l,v);}
 let J=0,n=E.length,wide=BigInt(3*n+3*n*n+n*n*n)*BigInt(maxF)>=BigInt(Number.MAX_SAFE_INTEGER),JBig=0n;
 if(BigInt(3+6*n+6*n*n)*BigInt(maxF)>=BigInt(Number.MAX_SAFE_INTEGER))throw Error('unsafe chunk sum bound');
 for(let i=0;i<n;i++){
  let a=E[i],si=i&1?-1:1,chunk=3*si*F(a+2,si);
  for(let j=i;j<n;j++){
   let b=E[j],sj=si*(j&1?-1:1);if(a+b+1<4951)chunk-=3*(i===j?1:2)*sj*F(a+b+1,-sj);
   for(let k=j;k<n;k++){let c=E[k],sk=sj*(k&1?-1:1);if(a+b+c<4951)chunk+=(i===k?1:i===j||j===k?3:6)*sk*F(a+b+c,sk);}
  }
  if(!Number.isSafeInteger(chunk))throw Error('invalid chunk');if(wide)JBig+=BigInt(chunk);else J+=chunk;
 }
 if(wide){J=Number(JBig);if(BigInt(J)!==JBig)throw Error('invalid J conversion');}
 if(!Number.isSafeInteger(J)||J<=0)throw Error('bad J');
 let out=[BigInt(J)*(Q/FQ),W,n/2,wide?1:0];if(tariffCache.size<500000)tariffCache.set(key,out);return out;
}
function cap(t1,t2,w){return Math.min(2475,Math.floor((9998-t2-2*w)/2),Math.floor((32*(19998-t1-5*t2-2*w)-70000)/32),Math.floor((16*(19998-t1)-73*t2-39*w)/23));}
function union(bins){
 let r=bins.length,all=(1<<r)-1,ss=new Int32Array(all+1),marks=[],bestWidth=0,bestInterval=null;
 for(let q=1;q<=all;q++){let bb=q&-q;ss[q]=ss[q^bb]+bins[31-Math.clz32(bb)][1];}
 for(let a=0;a<=all;a++){let t1=ss[a],l=t1+2;if(l>=2475)continue;let rem=all^a,bestV=0,bbest=0;
  for(let b=rem;;b=(b-1)&rem){
   let c=rem^b,t2=ss[b],w=ss[c]+11,v=cap(t1,t2,w);
   if(v>l){if(!b||!c)throw Error('invalid empty');if(v>bestV){bestV=v;bbest=b;}if(v-l>bestWidth){bestWidth=v-l;bestInterval=[l,v];}}if(!b)break;
  }
  if(bestV>l){let t2=ss[bbest],w=ss[rem^bbest]+11,v=bestV;if(l-t1<2||10000-2*v-t2-2*w<2||32*(20000-v-t1-5*t2-2*w)-70000<64||16*(20000-t1)-23*v-73*t2-39*w<32)throw Error('bad margin');marks.push([l,v]);}
 }
 marks.sort((x,y)=>x[0]-y[0]||x[1]-y[1]);let U=[];for(let [l,v] of marks){let p=U.at(-1);if(p&&l<=p[1])p[1]=Math.max(p[1],v);else U.push([l,v]);}
 if(bestWidth&&!U.some(([l,v])=>l<=bestInterval[0]&&bestInterval[1]<=v))throw Error('old support lost');return U;
}
// Rank7: positive lower tick-left rectangles on x in [.0007,.1664).
const R7pre=[0n];
for(let t=0;t<2475;t++){let q=0n;if(t>=7&&t<1664){let x=BigInt(t);q=Q*27n*SB*(x-6n)**5n/(35n*x*(SB-x)**6n);}R7pre.push(R7pre.at(-1)+q);}
function rank7(U){let r=0n;for(let [l,v] of U){l=Math.max(l,7);v=Math.min(v,1664);if(v>l)r+=R7pre[v]-R7pre[l];}return r;}
function bank(k,H){
 let count=0,total=0n,initial=0,excluded=0,minE=Infinity,maxE=0,maxp=0,maxU=0,width=0,minJ=Q,wide=0,rank7Count=0,rank7Total=0n;
 const patterns=[[[1930,1940],[4000,4010]],[[1948,1949],[4021,4022]],[[1850,1860],[3890,3900]]],overlap=(a,I)=>a<=I[1]&&a+H>=I[0];
 function rec(xs,E){
  if(xs.length<k){for(let i=xs.length?xs.at(-1)+H:H;i<4500;i+=H){if(E+i+(k-xs.length)*H+11>6000)break;rec([...xs,i],E+i);}return;}
  if(E<5250||E+k*H+11>6000)return;initial++;
  const bins=xs.map(x=>[x,x+H]),U=union(bins);if(!U.length)return;
  if(k===2&&patterns.some(P=>overlap(xs[0],P[0])&&overlap(xs[1],P[1]))){excluded++;return;}
  let [J,W,K,wt]=tariff(U);maxU=Math.max(maxU,K);width=Math.max(width,W);minJ=minJ<J?minJ:J;wide+=wt;
  let r7=k===2?0n:rank7(U);if(r7)rank7Count++;
  for(let [i,j] of bins){const L=logL(i,j);J=J*L/Q;r7=r7*L/Q;}
  total+=J;rank7Total+=r7;count++;minE=Math.min(minE,E);maxE=Math.max(maxE,E+k*H+1);maxp=Math.max(maxp,xs[k-1]+H);
 }rec([],0);
 const res={k,initial,excluded,count,total:total.toString(),minE,maxE,maxp,maxU,width,minJ:minJ.toString(),wide,rank7Count,rank7Total:rank7Total.toString()};console.log(res);
 const expected={2:[439,5,209,'1904513571364852104369',0,'0'],4:[86829,0,64173,'23533183394798807455455',64173,'4039490565166331937'],6:[1540,0,1316,'281791184380410968755',1316,'77999981020521937']};
 if([initial,excluded,count,total.toString(),rank7Count,rank7Total.toString()].join('/')!==expected[k].join('/'))throw Error('receipt mismatch');
 return [total,rank7Total];
}
const a=bank(2,50),b=bank(4,50),c=bank(6,100),t=a[0]+b[0]+c[0],r=a[1]+b[1]+c[1];
console.log('giant rank4 total',t.toString(),'balanced rank7 total',r.toString());
if(t!==25719488150544070528579n||r!==4117490546186853874n)throw Error('total mismatch');
