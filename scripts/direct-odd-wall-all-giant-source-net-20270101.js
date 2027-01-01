'use strict';
// GPT and ZL. Directed fixed-even reciprocal wall bank, all giant source ranks.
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
function volumeNumerator(t,l,v){
  const d1=cube(t-l-2)-cube(t-v-2);
  const d2=cube(t-2*l-1)-2n*cube(t-l-v-1)+cube(t-2*v-1);
  const d3=cube(t-3*l)-3n*cube(t-2*l-v)+3n*cube(t-l-2*v)-cube(t-3*v);
  return 3n*d1-3n*d2+d3;
}
function tariff(l,v){
  const key=l+','+v; if(cache.has(key))return cache.get(key);
  let x=BigInt(l),y=BigInt(v);
  let I=Q*6n*(y-x)*(4950n-1n-y)/SB**2n+Q*3n*(y**2n-x**2n)/(2n*SB**2n);
  for(let p=3n;p<=5n;p++)I+=Q*(y**p-x**p)/(p*SB**p);
  let J=0n,old=0n;
  for(let t=50;t<=4950;t+=50){
    let now=volumeNumerator(t,l,v);
    if(now<old)throw Error('nonmonotone volume');
    J+=ceil(2n*Q*(now-old),6n*SB*SB*BigInt(S-t));old=now;
  }
  if(I<=J)throw Error('nonpositive net source');
  const res=[I,I-J]; cache.set(key,res);return res;
}
function logLower(i,j){
  const key=i+','+j;if(logs.has(key))return logs.get(key);
  const h=BigInt(j-i),d=BigInt(i+j);let ans=0n;
  for(let p=1n;p<=7n;p+=2n)ans+=2n*Q*h**p/(p*d**p);
  logs.set(key,ans);return ans;
}
function outState(){return {count:0,pos:0n,net:0n,minSlack:[1e9,1e9,1e9,1e9],minE:1e9,maxE:0};}
const states=Object.fromEntries(['three','five','extra','repeat','sevenA','sevenB'].map(t=>[t,outState()]));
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
  if(!(a&&b&&c)||(a&b)||(a&c)||(b&c)||(a|b|c)!==(1<<bins.length)-1)throw Error('bad partition');
  const t1=sumMask(up,a),t2=sumMask(up,b),w=sumMask(up,c)+11;
  const E=low.reduce((a,b)=>a+b),U=up.reduce((a,b)=>a+b);
  if(E<5250||U+11>6000||v<=l||v>2475||bins.some(x=>x[0]<20||x[1]>4900))throw Error('bad support');
  const margin=[l-t1,S-2*v-t2-2*w,32*(2*S-v-t1-5*t2-2*w)-7*S,16*(2*S-t1)-23*v-73*t2-39*w];
  if(margin[0]<2||margin[1]<2||margin[2]<64||margin[3]<32)throw Error('power margin');
  for(let j=0;j<4;j++)r.minSlack[j]=Math.min(r.minSlack[j],margin[j]);
  let [I,net]=tariff(l,v);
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
 const ids=[i,j,k,l,m],bins=ids.map(x=>all[x]),E=bins.reduce((a,b)=>a+b[0],0),U=bins.reduce((a,b)=>a+b[1],0);if(E<5250||U+11>6000)continue;
 const up=bins.map(x=>x[1]);
 for(let mask=1;mask<32;mask++){const b=mask&-mask;ss[mask]=ss[mask^b]+up[31-Math.clz32(b)];}
 let best=0,g,lo,hi;
 for(let [a,b,c] of cand5){const [t,v]=interval(ss[a],ss[b],ss[c]+11);if(v<=t)continue;const I=objective(t,v);if(I>best){best=I;g=[a,b,c];lo=t;hi=v;}}
 if(!g)continue;
 const mult=multiplicity(ids),tag=mult>1?'repeat':i<3?'extra':'five';
 checkAndAdd(tag,bins,g,lo,hi,mult);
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
  if(g)checkAndAdd('sevenA',[...arr.map(x=>small[x]),largeA[i],largeA[j]],g,lo,hi,multiplicity(arr)*(i===j?2:1));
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
  if(g)checkAndAdd('sevenB',[...arr.map(x=>small[x]),largeB[i]],g,lo,hi,multiplicity(arr));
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
const expected={three:[882889,'23717096248125910343486'],five:[313262,'26058809792384015419771'],extra:[196983,'27816806698526888354170'],repeat:[178521,'12206753868862925309609'],sevenA:[180771,'7428920935189962343517'],sevenB:[35581,'215125705251792197017']};
if(excluded!==81)throw Error('excluded');
let tot=0n;
for(const [tag,r] of Object.entries(states)){console.log(tag,r.count,r.pos.toString(),r.net.toString(),r.minSlack.join(','),r.minE,r.maxE);if(r.count!==expected[tag][0]||r.net.toString()!==expected[tag][1])throw Error('receipt '+tag);tot+=r.net;}
console.log('all-source net total',tot.toString());
