'use strict';
// R103 three macro high legal mark, no old legal mark, native giant rank2/3.
const S=10000,Q=10n**24n,BS=10000n,B2=BS**2n,B5=BS**5n,A0=4950,xi=1,cap0=2475,cap1=4949;
const ceil=(a,b)=>(a+b-1n)/b,p2=x=>x>0?x*x:0;
const grid=[[20,30],[30,40],[40,50]];
for(let i=50;i<4500;i+=50)grid.push([i,i+50]);
let logcache=new Map;
function logData([a,b]){let key=a+':'+b,r=logcache.get(key);if(r)return r;
 let h=BigInt(b-a),d=BigInt(b+a),L=0n,U=0n;
 for(let p=1n;p<=7n;p+=2n){L+=2n*Q*h**p/(p*d**p);U+=ceil(2n*Q*h**p,p*d**p);}
 U+=ceil(2n*Q*h**9n,9n*d**7n*(d*d-h*h));r=[L,U];logcache.set(key,r);return r;}
function harm(bins,mult){let L=Q,U=Q;for(let b of bins){let[l,u]=logData(b);L=L*l/Q;U=ceil(U*u,Q);}return [L/BigInt(mult),ceil(U,BigInt(mult))];}
function sub(X,Y){let R=[];for(let [a,b]of X){for(let[l,v]of Y){if(v<=a)continue;if(l>=b)break;if(a<l)R.push([a,Math.min(l,b)]);a=Math.max(a,v);if(a>=b)break;}if(a<b)R.push([a,b]);}return R;}
function clip(X,a,b){return X.map(([l,v])=>[Math.max(l,a),Math.min(v,b)]).filter(([l,v])=>v>l);}
function twiceArea(F){let t=0;for(let[a,b]of F)for(let[c,d]of F)t+=p2(A0-a-c)-p2(A0-b-c)-p2(A0-a-d)+p2(A0-b-d);return t;}
const ss=new Int32Array(8),groups=[];
for(let a=0;a<8;a++){const rem=7^a;for(let b=rem;b;b=(b-1)&rem)if(b!==rem)groups.push([a,b,rem^b]);}
let margins=[Infinity,Infinity,Infinity,Infinity], oldRetained=0,visited=0,highCount=0,maxMark=0;
function merged(bins){for(let m=1;m<8;m++){const t=m&(-m);ss[m]=ss[m^t]+bins[31-Math.clz32(t)][1];}let best=new Int32Array(8),wit=new Int32Array(8);for(let [a,b,c]of groups){let A=ss[a],B=ss[b],C=ss[c]+11,l=A+2;
 let v=Math.min(cap1,Math.floor((S-2-B-2*C)/2),Math.floor((32*(2*S-2-A-5*B-2*C)-7*S)/32),Math.floor((16*(2*S-2-A)-73*B-39*C)/23));
 if(v>l&&v>best[a]){best[a]=v;wit[a]=b;}}
 let marks=[];for(let a=0;a<8;a++)if(best[a]){let A=ss[a],B=ss[wit[a]],C=ss[7^a^wit[a]]+11,v=best[a],l=A+2,m=[l-A,S-2*v-B-2*C,32*(2*S-v-A-5*B-2*C)-7*S,16*(2*S-A)-23*v-73*B-39*C];if(m[0]<2||m[1]<2||m[2]<64||m[3]<32)throw Error('margin');margins=margins.map((x,i)=>Math.min(x,m[i]));marks.push([l,v]);}marks.sort((a,b)=>a[0]-b[0]);let U=[];for(let [l,v]of marks){if(U.length&&l<=U.at(-1)[1])U.at(-1)[1]=Math.max(U.at(-1)[1],v);else U.push([l,v]);}return U;}

function certificate(U,T,skipTwo=true) {
 const VU=U.map(([a,b])=>[a+2,b-2]).filter(([a,b])=>b>a);
 for(const [a,b] of U){const L=Math.max(100,a+2),V=b-2;if(V>=3336&&V>=2*L+2&&3*T+2*L<=19980)return null;}
 if(skipTwo)for(const [a,b] of U){const L=Math.max(100,a+2),V=b-2,lo=Math.floor((10000-L-2)/3)-2,hi=10000-2*V+2;
  if(V>=2503&&V<3336&&V>=2*L+2&&3*T+2*L<=19980&&lo<=hi&&VU.some(([x,y])=>x<=lo&&hi<=y))return null;}
 for(const [a,b] of VU){
  const L=Math.max(100,a),V=b;if(V<1500||V<2*L+2||3*T+2*L>19980)continue;
  const low=9998-L,high=10001,M=T+10;
  // Closed complement cells, by adjacent endpoints.
  const endpoints=[V,...VU.filter(([x,y])=>y>V).flat(),M];
  let G=[];for(let j=0;j+1<endpoints.length;j+=2){const x=endpoints[j],y=Math.min(M,endpoints[j+1]);if(x<=y)G.push([x,y]);}
  let fail=false,accepted=0,forced=0;
  for(let k=3;k*V<=high;k++){
   const c=Array(G.length).fill(0);
   function compositions(j,left,SL,SH){
    if(fail)return;
    if(j===G.length){if(left||SL>high||SH<low)return;accepted++;
     function subcounts(i,count,sl,sh){
      if(i===G.length){if(!count||count===k)return false;
       let x=Math.max(sl,low-SH+sh),y=Math.min(sh,high-SL+sl);
       let xS=Math.max(sl,9998-SH+sh),yS=Math.min(sh+L,high-SL+sl);
       return x>y||xS>yS||VU.some(([a,b])=>(a<=x&&y<=b)||(a<=xS&&yS<=b));
      }
      for(let r=0;r<=c[i];r++)if(subcounts(i+1,count+r,sl+r*G[i][0],sh+r*G[i][1]))return true;
      return false;
     }
     if(subcounts(0,0,0,0))forced++;else fail=true;return;
    }
    for(let r=0;r<=left;r++){c[j]=r;compositions(j+1,left-r,SL+r*G[j][0],SH+r*G[j][1]);if(fail)return;}
   }
   compositions(0,k,0,0);if(fail)break;
  }
  if(!fail)return [L,V,accepted,forced];
 }
 return null;
}

function ternaryWitness(U,T,bins,skipTwo) {
 // Exclude already paid R109 and R115 complement-gap charts.
 if(U.some(([l,v])=>{const L=Math.max(l+2,100),V=v-2;return V>=3336&&V>=2*L+2&&3*T+2*L<=19980}))return null;
 if(skipTwo&&U.some(([l,v])=>{const L=Math.max(l+2,100),V=v-2;if(V<2503||V>=3336||V<2*L+2||3*T+2*L>19980)return false;const lo=Math.floor((10000-L-2)/3)-2,hi=10000-2*V+2;return lo<=hi&&U.some(([a,b])=>a+2<=lo&&hi<=b-2)}))return null;
 const D=Math.max(0,T-5000),S=bins.reduce((s,[a])=>s+a,0);
 let max2=-1;
 for(let m=1;m<(1<<bins.length)-1;m++){
   let r=0;for(let j=0;j<bins.length;j++)if((m>>j)&1)r+=bins[j][0];
   const q=S-r;max2=Math.max(max2,Math.min(2*(r-4*D),q-4*D));
 }
 for(const [l,v] of U){
   let L=Math.max(l+2,100),V=v-2;
   if(V>=2503&&V>=2*L+2&&3*T+2*L<=19980&&max2>=2*L+20){
      if(certificate(U,T,skipTwo))return null;
      return [L,V,max2];
   }
 }
 return null;
}


function hybrid(U,T,bins,skipTwo=true){
 const VU=U.map(([a,b])=>[a+2,b-2]).filter(([a,b])=>b>a);
 for(const [a,b] of U){const L=Math.max(100,a+2),V=b-2;if(V>=3336&&V>=2*L+2&&3*T+2*L<=19980)return null;}
 if(skipTwo)for(const [a,b] of U){const L=Math.max(100,a+2),V=b-2,lo=Math.floor((10000-L-2)/3)-2,hi=10000-2*V+2;
  if(V>=2503&&V<3336&&V>=2*L+2&&3*T+2*L<=19980&&lo<=hi&&VU.some(([x,y])=>x<=lo&&hi<=y))return null;}
 const D=Math.max(0,T-5000);let max2=-1;
 function split(i,R,Q){if(i===bins.length){if(R>0&&Q>0)max2=Math.max(max2,Math.min(2*(R-4*D),Q-4*D));return}split(i+1,R+bins[i][0],Q);split(i+1,R,Q+bins[i][0]);}
 split(0,0,0);
 for(const [a,b] of VU){
  const L=Math.max(100,a),V=b;if(V<1500||V<2*L+2||3*T+2*L>19980)continue;
  const tern=max2>=2*L+20,low=9998-L,high=10001,M=T+10;
  const endpoints=[V,...VU.filter(([x,y])=>y>V).flat(),M];
  let G=[];for(let j=0;j+1<endpoints.length;j+=2){const x=endpoints[j],y=Math.min(M,endpoints[j+1]);if(x<=y)G.push([x,y]);}
  let protect=G.map(([a,b])=>VU.some(([x,y])=>x===b&&y-x>=L));
  let fail=false,accepted=0,forced=0;
  for(let k=tern?4:3;k*V<=high;k++){
   const c=Array(G.length).fill(0);
   function compositions(j,left,SL,SH){
    if(fail)return;
    if(j===G.length){if(left||SL>high||SH<low)return;accepted++;
     if(SH<9998&&c.some((n,i)=>n>0&&protect[i])){forced++;return}
     function subcounts(i,count,sl,sh){
      if(i===G.length){if(!count||count===k)return false;
       let x=Math.max(sl,low-SH+sh),y=Math.min(sh,high-SL+sl);
       let xS=Math.max(sl,9998-SH+sh),yS=Math.min(sh+L,high-SL+sl);
       return x>y||xS>yS||(count===2&&2*x>=3*T+10)||VU.some(([a,b])=>(a<=x&&y<=b)||(a<=xS&&yS<=b));
      }
      for(let r=0;r<=c[i];r++)if(subcounts(i+1,count+r,sl+r*G[i][0],sh+r*G[i][1]))return true;
      return false;
     }
     if(subcounts(0,0,0,0))forced++;else fail=true;return;
    }
    for(let r=0;r<=left;r++){c[j]=r;compositions(j+1,left-r,SL+r*G[j][0],SH+r*G[j][1]);if(fail)return;}
   }
   compositions(0,k,0,0);if(fail)break;
  }
  if(!fail){if(certificate(U,T,skipTwo)||ternaryWitness(U,T,bins,skipTwo))return null;return [L,V,accepted,forced,tern?1:0,max2]}
 }
 return null;
}

let L2=0n,U2=0n,L3=0n,U3=0n,Hlo=0n,Hup=0n,excluded=0;let minT=Infinity,intervals=0;
const patterns=[[[990,1000],[1890,1900],[2990,3000]],[[100,110],[1690,1700],[3890,3900]],[[90,100],[1790,1800],[3890,3900]]];
function ov(a,I){return a<=I[1]&&a+10>=I[0];}
for(let a=20;a<3000;a+=10)for(let b=a+10;b<4000;b+=10)for(let c=b+10;c<4900;c+=10){if(a+b+c<5241)continue;let A=a+10,B=b+10,C=c+21;
 let v=Math.min(cap0,Math.floor((S-2-B-2*C)/2),Math.floor((32*(2*S-2-A-5*B-2*C)-7*S)/32),Math.floor((16*(2*S-2-A)-73*B-39*C)/23));if(v<=A+2)continue;
 if(patterns.some(P=>ov(a,P[0])&&ov(b,P[1])&&ov(c,P[2]))){excluded++;continue;}
 let bins=[[a,a+10],[b,b+10],[c,c+10]];if(a+b+c<5250||a+b+c+41>6000)throw Error('physical support');visited++;let U=merged(bins);if(clip(U,2,cap0).length)oldRetained++;let T=bins.reduce((s,bb)=>s+bb[1],11),wit=hybrid(U,T,bins,true);if(!wit)continue;highCount++;minT=Math.min(minT,wit[0]);maxMark=Math.max(maxMark,wit[1]);let[l,u]=harm(bins,1);Hlo+=l;Hup+=u;}
if(oldRetained!==882889||excluded!==81)throw Error('old support receipt '+oldRetained+'/'+excluded);
const R={visited,oldRetained,excluded,boxes:highCount,minL:(isFinite(minT)?minT:null),maxV:maxMark,margins,Hlo:Hlo.toString(),Hup:Hup.toString(),Q:Q.toString()};


if(JSON.stringify(R)!==JSON.stringify({"visited":882889,"oldRetained":882889,"excluded":81,"boxes":0,"minL":null,"maxV":0,"margins":[2,2,80,20627],"Hlo":"0","Hup":"0","Q":"1000000000000000000000000"}))throw Error('R118 exact hybrid receipt mismatch');
if(typeof text==='function')text(R);else console.log(JSON.stringify(R,null,2));