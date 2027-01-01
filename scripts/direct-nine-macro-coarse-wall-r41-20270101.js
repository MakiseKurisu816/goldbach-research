
'use strict';
const S=10000,A=4999,cap=2499,Q=10n**24n,FQ=10n**12n,s=10000n,ceil=(a,b)=>(a+b-1n)/b;
const small=[[20,50],[50,100],[100,200],[200,300],[300,400],[400,500]],largeA=[],largeB=[];
for(let i=500;i<4500;i+=100)largeA.push([i,i+100]);for(let i=500;i<4500;i+=50)largeB.push([i,i+50]);
const FL=new Float64Array(A+1),FH=new Float64Array(A+1);
for(let B=0;B<A;B++){const c=BigInt(S-B),t=BigInt(A-B),d=c+BigInt(S-A);let pn=t,pd=d,L=0n,U=0n;for(let j=1n;j<=39n;j+=2n){L+=2n*Q*pn/(j*pd);U+=ceil(2n*Q*pn,j*pd);pn*=t*t;pd*=d*d}U+=ceil(2n*Q*pn*d*d,41n*pd*(d*d-t*t));const sub=Q*(t*t+2n*c*t),den=2n*s*s*Q;FL[B]=Number(((2n*c*c*L-sub)*FQ)/den);FH[B]=Number(ceil((2n*c*c*U-sub)*FQ,den));if(!Number.isSafeInteger(FL[B])||!Number.isSafeInteger(FH[B])||FL[B]<0||FH[B]<FL[B]||FH[B]-FL[B]>1)throw Error("F cache");}
const maxF=Math.max(...FH),I2pre=[0n],logCache=new Map(),tariffCache=new Map();
for(let x=0;x<cap;x++){let a=BigInt(x),b=a+1n,I=Q*3n*(b*b-a*a)/(2n*s*s);for(let j=3n;j<=5n;j++)I+=Q*(b**j-a**j)/(j*s**j);I2pre.push(I2pre.at(-1)+I);}
function logLower([l,v]){const key=l+","+v;if(logCache.has(key))return logCache.get(key);let h=BigInt(v-l),d=BigInt(v+l),val=0n;for(let j=1n;j<=7n;j+=2n)val+=2n*Q*h**j/(j*d**j);logCache.set(key,val);return val;}
function tariff(U){let key=U.flat().join(",");if(tariffCache.has(key))return tariffCache.get(key);let W=0,M2=0,I=0n,E=[];for(let [l,v] of U){W+=v-l;M2+=v*v-l*l;I+=I2pre[v]-I2pre[l];E.push([l,1],[v,-1]);}
 const n=E.length;let J=0n;
 for(let i=0;i<n;i++){let [x,sx]=E[i],acc=0;function add(B,c){if(B>A)return;acc+=c*(c>0?FH[B]:FL[B]);}
  if(BigInt(3+6*n+6*n*n)*BigInt(maxF)>=BigInt(Number.MAX_SAFE_INTEGER))throw Error("unsafe chunk");
  add(x+2,3*sx);for(let j=i;j<n;j++){let [y,sy]=E[j];add(x+y+1,-3*sx*sy*(i===j?1:2));for(let k=j;k<n;k++){let [z,sz]=E[k],mult=i===j&&j===k?1:i===j||j===k?3:6;add(x+y+z,sx*sy*sz*mult);}}
  if(!Number.isSafeInteger(acc))throw Error("chunk");J+=BigInt(acc);
 }
 if(J<0n)throw Error("J negative");I+=Q*BigInt(6*(A-1)*W-3*M2-3*W*W)/(s*s);
 let net=I-J*(Q/FQ);if(net<=0n)throw Error("nonpositive");
 let res=[I,net,W,n/2];tariffCache.set(key,res);return res;
}
function state(){return {valid:0,retained:0,pos:0n,net:0n,maxW:0,maxComp:0,minE:1e9,maxE:0,maxMacro:0,minSlack:[1e9,1e9,1e9,1e9]};}
const outA=state(),outB=state();
function masksForSmall(arr){let pairs=new Set([0]),hi=arr.reduce((a,b)=>a+small[b][1],0),base=hi+1;
 for(let id of arr){let w=small[id][1],next=new Set();for(let val of pairs){next.add(val);next.add(val+w*base);next.add(val+w);}pairs=next;}
 return [...pairs].map(v=>[Math.floor(v/base),v%base]);
}
function multiplicity(arr){let out=1,c=1;for(let i=1;i<arr.length;i++){if(arr[i]===arr[i-1])out*=++c;else c=1;}return BigInt(out);}
function check(st,bs,alloc,large1,large2,mult,E,U){st.valid++;const map=new Map();
 for(let [t1s,t2s] of alloc){
  const t1=t1s,lo=t1+2;if(lo>=cap)continue;
  for(let flip=0;flip<(large2===null?1:2);flip++){
   let t2=t2s+(large2===null?0:(flip?large2[1]:large1[1])),w=U-t1-t2+11;
   let hi=Math.min(cap,Math.floor((S-2-t2-2*w)/2),Math.floor((32*(2*S-2-t1-5*t2-2*w)-7*S)/32),Math.floor((16*(2*S-2-t1)-73*t2-39*w)/23));
   if(hi<=lo)continue;
   const sl=[lo-t1,S-2*hi-t2-2*w,32*(2*S-hi-t1-5*t2-2*w)-7*S,16*(2*S-t1)-23*hi-73*t2-39*w];
   if(sl[0]<2||sl[1]<2||sl[2]<64||sl[3]<32)throw Error("slack");
   for(let i=0;i<4;i++)st.minSlack[i]=Math.min(st.minSlack[i],sl[i]);
   if(hi>(map.get(lo)||0))map.set(lo,hi);
  }
 }
 if(!map.size)return;let u=[];
 for(let [l,v] of [...map].sort((a,b)=>a[0]-b[0])){if(u.length&&l<=u.at(-1)[1])u.at(-1)[1]=Math.max(v,u.at(-1)[1]);else u.push([l,v]);}
 let [I,net,W,K]=tariff(u);for(let b of bs){const g=logLower(b);I=I*g/Q;net=net*g/Q;}st.pos+=I/mult;st.net+=net/mult;st.retained++;st.maxW=Math.max(st.maxW,W);st.maxComp=Math.max(st.maxComp,K);st.minE=Math.min(st.minE,E);st.maxE=Math.max(st.maxE,U+1);st.maxMacro=Math.max(st.maxMacro,...bs.map(b=>b[1]));
}
function rec(k,start,arr){
 if(arr.length<k){for(let id=start;id<small.length;id++)rec(k,id,[...arr,id]);return;}
 const bs=arr.map(id=>small[id]),el=bs.reduce((a,b)=>a+b[0],0),eu=bs.reduce((a,b)=>a+b[1],0),mult=multiplicity(arr),alloc=masksForSmall(arr);
 if(k===7){for(let i=0;i<largeA.length;i++)for(let j=i;j<largeA.length;j++){let E=el+largeA[i][0]+largeA[j][0],U=eu+largeA[i][1]+largeA[j][1];if(E<5250||U+11>6000)continue;check(outA,[...bs,largeA[i],largeA[j]],alloc,largeA[i],largeA[j],mult*BigInt(i===j?2:1),E,U);}}
 else {for(let i=0;i<largeB.length;i++){let E=el+largeB[i][0],U=eu+largeB[i][1];if(E<5250||U+11>6000)continue;check(outB,[...bs,largeB[i]],alloc,largeB[i],null,mult,E,U);}}
}
rec(7,0,[]);console.log(JSON.stringify({...outA,pos:outA.pos.toString(),net:outA.net.toString()}));
rec(8,0,[]);console.log(JSON.stringify({...outB,pos:outB.pos.toString(),net:outB.net.toString(),total:(outA.net+outB.net).toString(),cache:tariffCache.size}));
if(outA.retained!==2796||outB.retained!==248||outA.net!==515714966181335488278n||outB.net!==3756435001072759745n)throw Error('nine-wall receipt mismatch');
