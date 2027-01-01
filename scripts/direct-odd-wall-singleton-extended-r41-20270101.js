'use strict';
// GPT and ZL. Full admissible short-mark union including all legal singleton numerical groups and new five-macro boxes.
// Tick unit 1/10000, common magnitude scale 10^24.
const S=10000,H=50,Q=10n**24n,SB=10000n;
const small=[[20,30],[30,40],[40,50]];
for(let i=50;i<500;i+=50)small.push([i,i+50]);
const all=small.slice();
for(let i=500;i<4500;i+=50)all.push([i,i+50]);
const largeA=[],largeB=[];
for(let i=500;i<4500;i+=100)largeA.push([i,i+100]);
for(let i=500;i<4500;i+=50)largeB.push([i,i+50]);
const ceil=(a,b)=>(a+b-1n)/b,cube=n=>n>0?BigInt(n)**3n:0n;
const cache=new Map,logs=new Map;
const FQ=10n**12n;
const FLo=new Float64Array(4951),FHi=new Float64Array(4951);
for(let t=0;t<4950;t++){
 let C=10000n-BigInt(t),T=C-5050n,p=T,d=C+5050n;
 let a=0n,b=0n,num=p,den=d;
 for(let j=1n;j<=39n;j+=2n){a+=2n*Q*num/(j*den);b+=ceil(2n*Q*num,j*den);num*=p*p;den*=d*d;}
 b+=ceil(2n*Q*num*d*d,41n*den*(d*d-p*p));
 let m0=(T*T+2n*C*T)*Q,z=2n*SB*SB*Q;
 let low=(2n*C*C*a-m0)*FQ,high=(2n*C*C*b-m0)*FQ;
 FLo[t]=Number(low>0n?low/z:0n); FHi[t]=Number(ceil(high,z));
 if(!(FHi[t]>=FLo[t]&&FHi[t]-FLo[t]<=1&&Number.isSafeInteger(FLo[t])&&Number.isSafeInteger(FHi[t])))throw Error('invalid F cache');
}
const maxF=Math.max(...FHi);
const I2pre=[0n];
for(let x=0;x<2475;x++){let a=BigInt(x),b=a+1n,t=Q*3n*(b*b-a*a)/(2n*SB*SB);for(let j=3n;j<=5n;j++)t+=Q*(b**j-a**j)/(j*SB**j);I2pre.push(I2pre.at(-1)+t);}
function F(s,k){return s>4950?0:k>0?FHi[s]:FLo[s];}
function tariff(U){
 let key=U.map(x=>x.join(':')).join(','),found=cache.get(key);if(found)return found;
 let W=0,M2=0,I2=0n,E=[];for(let [l,v] of U){W+=v-l;M2+=v*v-l*l;I2+=I2pre[v]-I2pre[l];E.push(l,v);}
 let J=0,n=E.length,wide=BigInt(3*n+3*n*n+n*n*n)*BigInt(maxF)>=BigInt(Number.MAX_SAFE_INTEGER),JBig=0n;
 if(BigInt(3+6*n+6*n*n)*BigInt(maxF)>=BigInt(Number.MAX_SAFE_INTEGER))throw Error('unsafe symmetric chunk sum bound');
 for(let i=0;i<n;i++){
   let a=E[i],si=i&1?-1:1,chunk=3*si*F(a+2,si);
   for(let j=i;j<n;j++){
     let b=E[j],sj=si*(j&1?-1:1);if(a+b+1<4951)chunk-=3*(i===j?1:2)*sj*F(a+b+1,-sj);
     for(let k=j;k<n;k++){
       let c=E[k],sk=sj*(k&1?-1:1);if(a+b+c<4951)chunk+=(i===k?1:i===j||j===k?3:6)*sk*F(a+b+c,sk);
     }
   }
   if(!Number.isSafeInteger(chunk))throw Error('invalid chunk');if(wide)JBig+=BigInt(chunk);else J+=chunk;
 }
 if(wide){J=Number(JBig);if(BigInt(J)!==JBig)throw Error('invalid total conversion');}
 if(!Number.isSafeInteger(J)||J<0)throw Error('bad J');
 let I3=Q*BigInt(6*W*(4950-1)-3*M2-3*W*W)/(SB*SB),I=I2+I3,net=I-BigInt(J)*(Q/FQ);
 if(net<=0n)throw Error('nonpositive net');
 let ret=[I,net,J,W,n/2];
 if(cache.size<500000)cache.set(key,ret);return ret;
}
function union(bins){
 let r=bins.length,all=(1<<r)-1,ss=new Int32Array(all+1),marks=[],singletonV=0;
 for(let q=1;q<=all;q++){let bb=q&-q;ss[q]=ss[q^bb]+bins[31-Math.clz32(bb)][1];}
 for(let a=0;a<=all;a++){
   let t1=ss[a],l=t1+2;if(l>=2475)continue;let rem=all^a,bestV=0,bbest=0;
   for(let b=rem;;b=(b-1)&rem){
     let c=rem^b,t2=ss[b],w=ss[c]+11;
     let v=Math.min(2475,Math.floor((9998-t2-2*w)/2),Math.floor((32*(19998-t1-5*t2-2*w)-70000)/32),Math.floor((16*(19998-t1)-73*t2-39*w)/23));
     if(v>l){if(!b||!c)throw Error('unexpected other empty macro group');if(v>bestV){bestV=v;bbest=b;}}
     if(!b)break;
   }
   if(bestV>l){
     let t2=ss[bbest],w=ss[rem^bbest]+11,v=bestV;
     if(l-t1<2||10000-2*v-t2-2*w<2||32*(20000-v-t1-5*t2-2*w)-70000<64||16*(20000-t1)-23*v-73*t2-39*w<32)throw Error('bad margin');
     marks.push([l,v]);if(!a)singletonV=v;
   }
 }
 marks.sort((x,y)=>x[0]-y[0]||x[1]-y[1]);let U=[];
 for(let [l,v] of marks){let p=U.at(-1);if(p&&l<=p[1])p[1]=Math.max(p[1],v);else U.push([l,v]);}
 if(!U.length)throw Error('empty mark union');U.singletonV=singletonV;return U;
}
function logLower(i,j){
  const key=i+','+j;if(logs.has(key))return logs.get(key);
  const h=BigInt(j-i),d=BigInt(i+j);let ans=0n;
  for(let p=1n;p<=7n;p+=2n)ans+=2n*Q*h**p/(p*d**p);
  logs.set(key,ans);return ans;
}
function outState(){return {count:0,pos:0n,net:0n,minSlack:[1e9,1e9,1e9,1e9],minE:1e9,maxE:0,maxU:0,maxWidth:0,minNet:Q,adds:0,maxSingle:0};}
const states=Object.fromEntries(['three','five','extra','repeat','sevenA','sevenB','newfive','newextra','newrepeat','newSevenA','newSevenB'].map(t=>[t,outState()]));
function interval(t1,t2,w){
  const l=t1+2,v=Math.min(2475,
    Math.floor((S-2-t2-2*w)/2),
    Math.floor((32*(2*S-2-t1-5*t2-2*w)-7*S)/32),
    Math.floor((16*(2*S-2-t1)-73*t2-39*w)/23));
  return [l,v];
}
function objective(l,v){
  const x=l/S,y=v/S;
  return (y-x)*(6*(.495-.0001-y))+(y*y-x*x)-(y-x)-Math.log((1-y)/(1-x));
}
function sumMask(up,mask){let ans=0;for(let j=0;j<up.length;j++)if(mask>>j&1)ans+=up[j];return ans;}
function checkAndAdd(tag,bins,masks,l,v,mult=1){
  const r=states[tag],up=bins.map(p=>p[1]),low=bins.map(p=>p[0]),[a,b,c]=masks;
  if(!(b&&c)||(a&b)||(a&c)||(b&c)||(a|b|c)!==(1<<bins.length)-1)throw Error('bad partition');
  const t1=sumMask(up,a),t2=sumMask(up,b),w=sumMask(up,c)+11;
  const E=low.reduce((a,b)=>a+b),U=up.reduce((a,b)=>a+b);
  if(E<5250||U+11>6000||v<=l||v>2475||bins.some(x=>x[0]<20||x[1]>4900))throw Error('bad support');
  const margin=[l-t1,S-2*v-t2-2*w,32*(2*S-v-t1-5*t2-2*w)-7*S,16*(2*S-t1)-23*v-73*t2-39*w];
  if(margin[0]<2||margin[1]<2||margin[2]<64||margin[3]<32)throw Error('power margin');
  for(let j=0;j<4;j++)r.minSlack[j]=Math.min(r.minSlack[j],margin[j]);
  const marksUnion=union(bins);if(!marksUnion.some(x=>x[0]<=l&&v<=x[1]))throw Error('old source interval not contained');
  if(tag.startsWith('new')&&!tag.startsWith('newSeven')&&(marksUnion.length!==1||marksUnion[0][0]!==2||marksUnion[0][1]!==v))throw Error('new support not singleton-only');
  if(marksUnion.singletonV){r.adds++;r.maxSingle=Math.max(r.maxSingle,marksUnion.singletonV);}
  let [I,net,J,W,K]=tariff(marksUnion);r.maxU=Math.max(r.maxU,K);r.maxWidth=Math.max(r.maxWidth,W);r.minNet=r.minNet<net?r.minNet:net;
  for(let [i,j] of bins){const g=logLower(i,j);I=I*g/Q;net=net*g/Q;}
  r.pos+=I/BigInt(mult);r.net+=net/BigInt(mult);r.count++;
  r.minE=Math.min(r.minE,E);r.maxE=Math.max(r.maxE,U+1);
}
function multiplicity(indices){
  let c=1,d=1;for(let i=1;i<indices.length;i++){if(indices[i]===indices[i-1])c*=++d;else d=1;}return c;
}
const cand5=[];
for(let a=1;a<32;a++)for(let b=1;b<32;b++)if(!(a&b)&&(a|b)!==31)cand5.push([a,b,31^(a|b)]);
let ss=new Int32Array(32);
const n=all.length;
for(let i=0;i<n;i++)for(let j=i;j<n;j++)for(let k=j;k<n;k++)for(let l=k;l<n;l++)for(let m=l;m<n;m++){
 const E=all[i][0]+all[j][0]+all[k][0]+all[l][0]+all[m][0],U=all[i][1]+all[j][1]+all[k][1]+all[l][1]+all[m][1];if(E<5250||U+11>6000)continue;
 const ids=[i,j,k,l,m],bins=ids.map(x=>all[x]),up=bins.map(x=>x[1]);
 for(let mask=1;mask<32;mask++){const b=mask&-mask;ss[mask]=ss[mask^b]+up[31-Math.clz32(b)];}
 let best=0,g,lo,hi;
 for(let [a,b,c] of cand5){const [t,v]=interval(ss[a],ss[b],ss[c]+11);if(v<=t)continue;const I=objective(t,v);if(I>best){best=I;g=[a,b,c];lo=t;hi=v;}}
 const mult=multiplicity(ids),tag=mult>1?'repeat':i<3?'extra':'five';
 if(g){checkAndAdd(tag,bins,g,lo,hi,mult);continue;}
 // No nonempty first-group mask admitted any source interval.
 let v0=0,b0=0;
 for(let b=0;b<=31;b++){const [l,v]=interval(0,ss[b],ss[31^b]+11);if(v>2&&v>v0){v0=v;b0=b;}}
 if(v0>2)checkAndAdd('new'+tag,bins,[0,b0,31^b0],2,v0,mult);
}
function singletonMask(bins){
 const a=(1<<bins.length)-1,ss=new Int32Array(a+1);
 for(let q=1;q<=a;q++){const b=q&-q;ss[q]=ss[q^b]+bins[31-Math.clz32(b)][1];}
 let best=0,g=0;
 for(let b=0;b<=a;b++){const [l,v]=interval(0,ss[b],ss[a^b]+11);if(v>2&&v>best){best=v;g=b;}}
 return best>2?[[0,g,a^g],best]:null;
}
// Seven: exactly five small (<.05) and two larger labels (>=.05), or exactly six small and one larger.
function sevenA(start,arr){
 if(arr.length<5){for(let k=start;k<small.length;k++)sevenA(k,[...arr,k]);return}
 const low=arr.map(x=>small[x][0]),up=arr.map(x=>small[x][1]),el=low.reduce((a,b)=>a+b),eu=up.reduce((a,b)=>a+b);
 let ss=new Int32Array(32);
 for(let mask=1;mask<32;mask++){const b=mask&-mask;ss[mask]=ss[mask^b]+up[31-Math.clz32(b)];}
 for(let i=0;i<largeA.length;i++)for(let j=i;j<largeA.length;j++){
  const E=el+largeA[i][0]+largeA[j][0],U=eu+largeA[i][1]+largeA[j][1];if(E<5250||U+11>6000)continue;
  let best=0,g,lo,hi;
  for(let a=1;a<32;a++)for(let flip=0;flip<2;flip++){
   const b=31^a,ii=flip?j:i,jj=flip?i:j;
   const [l,v]=interval(ss[a],ss[b]+largeA[ii][1],largeA[jj][1]+11);if(v<=l)continue;
   const I=objective(l,v);if(I>best){best=I;g=[a,b|(flip?64:32),flip?32:64];lo=l;hi=v;}
  }
  const bins=[...arr.map(x=>small[x]),largeA[i],largeA[j]],mult=multiplicity(arr)*(i===j?2:1);
  if(g)checkAndAdd('sevenA',bins,g,lo,hi,mult);
  else {const r=singletonMask(bins);if(r)checkAndAdd('newSevenA',bins,r[0],2,r[1],mult);}
 }
}sevenA(0,[]);
function sevenB(start,arr){
 if(arr.length<6){for(let k=start;k<small.length;k++)sevenB(k,[...arr,k]);return}
 const low=arr.map(x=>small[x][0]),up=arr.map(x=>small[x][1]),el=low.reduce((a,b)=>a+b),eu=up.reduce((a,b)=>a+b);
 let ss=new Int32Array(64);
 for(let mask=1;mask<64;mask++){const b=mask&-mask;ss[mask]=ss[mask^b]+up[31-Math.clz32(b)];}
 for(let i=0;i<largeB.length;i++){
  const E=el+largeB[i][0],U=eu+largeB[i][1];if(E<5250||U+11>6000)continue;
  let best=0,g,lo,hi;
  for(let a=1;a<63;a++){
   const b=63^a,[l,v]=interval(ss[a],ss[b],largeB[i][1]+11);if(v<=l)continue;const I=objective(l,v);if(I>best){best=I;g=[a,b,64];lo=l;hi=v;}
  }
  const bins=[...arr.map(x=>small[x]),largeB[i]],mult=multiplicity(arr);
  if(g)checkAndAdd('sevenB',bins,g,lo,hi,mult);
  else {const r=singletonMask(bins);if(r)checkAndAdd('newSevenB',bins,r[0],2,r[1],mult);}
 }
}sevenB(0,[]);
const patterns=[[[990,1000],[1890,1900],[2990,3000]],[[100,110],[1690,1700],[3890,3900]],[[90,100],[1790,1800],[3890,3900]]];
const overlap=(a,I)=>a<=I[1]&&a+10>=I[0];
let excluded=0;
for(let a=20;a<3000;a+=10)for(let b=a+10;b<4000;b+=10)for(let c=b+10;c<4900;c+=10){
 if(a+b+c<5241)continue;const [l,v]=interval(a+10,b+10,c+21);if(v<=l)continue;
 if(patterns.some(P=>overlap(a,P[0])&&overlap(b,P[1])&&overlap(c,P[2]))){excluded++;continue}
 checkAndAdd('three',[[a,a+10],[b,b+10],[c,c+10]],[1,2,4],l,v);
}
const expected={three:[882889,'43124928923264117171479'],five:[313262,'93310903877060245252967'],extra:[196983,'70196605596038319966720'],repeat:[178521,'31599764217524370853060'],sevenA:[180771,'26504562648829469409551'],sevenB:[35581,'491803354059598072968'],newfive:[2263,'134976021970061310556'],newextra:[1189,'25285692559467467992'],newrepeat:[3313,'113002640129491219508'],newSevenA:[3724,'25954644897384974015'],newSevenB:[4489,'10450978249862293180']};
if(excluded!==81)throw Error('excluded');
let tot=0n;
for(const [tag,r] of Object.entries(states)){console.log(tag,r.count,r.pos.toString(),r.net.toString(),r.minSlack.join(','),r.minE,r.maxE,r.maxU,r.maxWidth,r.minNet.toString(),r.adds,r.maxSingle);if(r.count!==expected[tag][0]||(expected[tag][1]&&r.net.toString()!==expected[tag][1]))throw Error('receipt '+tag);tot+=r.net;}
console.log('all-source net total',tot.toString());if(tot!==265538238594582387991996n)throw Error('total receipt');
