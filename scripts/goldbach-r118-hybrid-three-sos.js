'use strict';
// R103 three macro high legal mark, no old legal mark, native giant rank2/3.
const S=10000,Q=10n**24n,BS=10000n,B2=BS**2n,B5=BS**5n,A0=4950,xi=1,cap0=2475,cap1=4949;
const ceil=(a,b)=>(a+b-1n)/b,floor=(a,b)=>a>=0n?a/b:-ceil(-a,b),p2=x=>x>0?x*x:0;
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
function twiceArea(F){let t=0;for(let[a,b]of F)for(let[c,d]of F){t+=2*(d-c)*Math.max(0,Math.min(b,A0-d)-a);let l=Math.max(a,A0-d),u=Math.min(b,A0-c);if(l<u)t+=(u-l)*(2*(A0-c)-l-u);}return t;}

const ss=new Int32Array(8),best=new Int32Array(8),proper=new Int32Array(8),winner=new Int32Array(8),pwinner=new Int32Array(8);
let margins=[Infinity,Infinity,Infinity,Infinity], oldRetained=0,visited=0,highCount=0,maxMark=0;
const tabs=new Map;
function merged(bins){let T=11;for(let b of bins)T+=b[1];let tab=tabs.get(T);if(!tab){tab=new Int32Array(T+1);for(let x=0;x<=T;x++)tab[x]=Math.min(Math.floor((9998-2*T+x)/2),Math.floor((32*(19998-2*T-3*x)-70000)/32),Math.floor((319968-39*T-34*x)/23));tabs.set(T,tab);}
 best[0]=proper[0]=-100000;winner[0]=pwinner[0]=0;for(let m=1;m<8;m++){let t=m&(-m);ss[m]=ss[m^t]+bins[31-Math.clz32(t)][1];let v=-100000,w=0;for(let q=m;q;q&=q-1){let j=m^(q&(-q));if(best[j]>v){v=best[j];w=winner[j];}}proper[m]=v;pwinner[m]=w;if(tab[ss[m]]>v){best[m]=tab[ss[m]];winner[m]=m;}else{best[m]=v;winner[m]=w;}}
 let marks=[];for(let a=0;a<8;a++){let A=ss[a],r=7^a,b=pwinner[r],v=Math.min(cap1,A+proper[r]),l=A+2;if(v<=l)continue;let B=ss[b],C=ss[r^b]+11,m=[l-A,S-2*v-B-2*C,32*(2*S-v-A-5*B-2*C)-7*S,16*(2*S-A)-23*v-73*B-39*C];if(!b||b===r||m[0]<2||m[1]<2||m[2]<64||m[3]<32)throw Error('SOS margin');margins=margins.map((x,i)=>Math.min(x,m[i]));marks.push([l,v]);}marks.sort((a,b)=>a[0]-b[0]);let U=[];for(let [l,v]of marks){if(U.length&&l<=U.at(-1)[1])U.at(-1)[1]=Math.max(U.at(-1)[1],v);else U.push([l,v]);}return U;}

// R115: after a low interval, conservatively enumerate every multiset of gap cells for the unweighted long factors.
function certificate(U,T,skipTwo=true) {
 const VU=U.map(([l,v])=>[l+2,v-2]).filter(([l,v])=>v>l);
 if(U.some(([l,v])=>{const L=Math.max(l+2,100),V=v-2;return V>=3336&&V>=2*L+2&&3*T+2*L<=19980}))return null;
 if(skipTwo&&U.some(([l,v])=>{let L=Math.max(l+2,100),V=v-2;if(V<2503||V>=3336||V<2*L+2||3*T+2*L>19980)return false;
  const lo=Math.floor((10000-L-2)/3)-2,hi=10000-2*V+2;return lo<=hi&&VU.some(([a,b])=>a<=lo&&hi<=b)}))return null;
 for(let [l,v] of VU){
  l=Math.max(l,100);if(v<1500||v<2*l+2||3*T+2*l>19980)continue;
  const low=10000-l-2,high=10001, maxLong=T+10;let gaps=[],end=v;
  for(const [a,b] of VU){if(b<=v)continue;if(a>end)gaps.push([end,a]);end=Math.max(end,b);}
  if(end<maxLong)gaps.push([end,maxLong]);
  gaps=gaps.map(([a,b])=>[a,Math.min(b,maxLong)]).filter(([a,b])=>a<=b);
  let bad=false,accepted=0,forced=0;
  for(let k=3;k*v<=high;k++){
   function walk(i,left,sl,sh,as) {
    if(bad)return;
    if(left===0){
     if(sl>high||sh<low)return;accepted++;
     for(let m=1;m<(1<<as.length)-1;m++){
       let a=0,b=0,c=0,d=0;
       for(let z=0;z<as.length;z++){const [x,y]=gaps[as[z]];if((m>>z)&1){a+=x;b+=y}else{c+=x;d+=y}}
       const asmall=Math.max(a,9998-d),bsmall=Math.min(b+l,high-c);
       a=Math.max(a,low-d);b=Math.min(b,high-c);
       if(a>b||asmall>bsmall||VU.some(([x,y])=>(x<=a&&b<=y)||(x<=asmall&&bsmall<=y))){forced++;return;}
     }
     bad=true;return;
    }
    for(let j=i;j<gaps.length;j++){const[a,b]=gaps[j];if(sl+left*a>high)break;
     walk(j,left-1,sl+a,sh+b,as.concat(j));if(bad)return;
    }
   }walk(0,k,0,0,[]);if(bad)break;
  }
  if(!bad)return [l,v,accepted,forced];
 }return null;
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
 const VU=U.map(([l,v])=>[l+2,v-2]).filter(([l,v])=>v>l);
 if(U.some(([l,v])=>{const L=Math.max(l+2,100),V=v-2;return V>=3336&&V>=2*L+2&&3*T+2*L<=19980}))return null;
 if(skipTwo&&U.some(([l,v])=>{let L=Math.max(l+2,100),V=v-2;if(V<2503||V>=3336||V<2*L+2||3*T+2*L>19980)return false;
  const lo=Math.floor((10000-L-2)/3)-2,hi=10000-2*V+2;return lo<=hi&&VU.some(([a,b])=>a<=lo&&hi<=b)}))return null;
 const D=Math.max(0,T-5000),S=bins.reduce((s,[a])=>s+a,0);let max2=-1;
 for(let m=1;m<(1<<bins.length)-1;m++){let r=0;for(let j=0;j<bins.length;j++)if((m>>j)&1)r+=bins[j][0];let q=S-r;max2=Math.max(max2,Math.min(2*(r-4*D),q-4*D));}
 for(let [l,v] of VU){
  l=Math.max(l,100);if(v<1500||v<2*l+2||3*T+2*l>19980)continue;
  const tern=max2>=2*l+20,low=9998-l,high=10001,maxLong=T+10;let gaps=[],end=v;
  for(const [a,b] of VU){if(b<=v)continue;if(a>end)gaps.push([end,a]);end=Math.max(end,b);}
  if(end<maxLong)gaps.push([end,maxLong]);
  gaps=gaps.map(([a,b])=>[a,Math.min(b,maxLong)]).filter(([a,b])=>a<=b);
  let protectedGap=gaps.map(([a,b])=>VU.some(([x,y])=>x===b&&y-x>=l)),bad=false,accepted=0,forced=0;
  for(let k=tern?4:3;k*v<=high;k++){
   function walk(i,left,sl,sh,as) {
    if(bad)return;
    if(left===0){
     if(sl>high||sh<low)return;accepted++;
     if(sh<9998&&as.some(i=>protectedGap[i])){forced++;return;}
     for(let m=1;m<(1<<as.length)-1;m++){
       let a=0,b=0,c=0,d=0,n=0;
       for(let z=0;z<as.length;z++){const [x,y]=gaps[as[z]];if((m>>z)&1){a+=x;b+=y;n++}else{c+=x;d+=y}}
       const asmall=Math.max(a,9998-d),bsmall=Math.min(b+l,high-c);
       a=Math.max(a,low-d);b=Math.min(b,high-c);
       if(a>b||asmall>bsmall||(n===2&&2*a>=3*T+10)||VU.some(([x,y])=>(x<=a&&b<=y)||(x<=asmall&&bsmall<=y))){forced++;return;}
     }
     bad=true;return;
    }
    for(let j=i;j<gaps.length;j++){const[a,b]=gaps[j];if(sl+left*a>high)break;
     walk(j,left-1,sl+a,sh+b,as.concat(j));if(bad)return;
    }
   }walk(0,k,0,0,[]);if(bad)break;
  }
  if(!bad){if(certificate(U,T,skipTwo)||ternaryWitness(U,T,bins,skipTwo))return null;return [l,v,accepted,forced,tern?1:0,max2];}
 }return null;
}

let L2=0n,U2=0n,L3=0n,U3=0n,Hlo=0n,Hup=0n,excluded=0;let minT=Infinity,intervals=0;
const patterns=[[[990,1000],[1890,1900],[2990,3000]],[[100,110],[1690,1700],[3890,3900]],[[90,100],[1790,1800],[3890,3900]]];
function ov(a,I){return a<=I[1]&&a+10>=I[0];}
for(let a=20;a<3000;a+=10)for(let b=a+10;b<4000;b+=10)for(let c=b+10;c<4900;c+=10){if(a+b+c<5241)continue;let A=a+10,B=b+10,C=c+21;
 let v=Math.min(cap0,Math.floor((S-2-B-2*C)/2),Math.floor((32*(2*S-2-A-5*B-2*C)-7*S)/32),Math.floor((16*(2*S-2-A)-73*B-39*C)/23));if(v<=A+2)continue;
 if(patterns.some(P=>ov(a,P[0])&&ov(b,P[1])&&ov(c,P[2]))){excluded++;continue;}
 let bins=[[a,a+10],[b,b+10],[c,c+10]];if(a+b+c<5250||a+b+c+41>6000)throw Error('physical support');visited++;let U=merged(bins);if(clip(U,2,cap0).length)oldRetained++;let T=bins.reduce((s,bb)=>s+bb[1],11),wit=hybrid(U,T,bins,true);if(!wit)continue;if(highCount<3 && typeof text==="function")text({variant:"three-sos",bins:bins.map(x=>x.slice()),U,wit,T});highCount++;minT=Math.min(minT,wit[0]);maxMark=Math.max(maxMark,wit[1]);let[l,u]=harm(bins,1);Hlo+=l;Hup+=u;}
if(oldRetained!==882889||excluded!==81)throw Error('old support receipt '+oldRetained+'/'+excluded);
const R={visited,oldRetained,excluded,boxes:highCount,minL:(isFinite(minT)?minT:null),maxV:maxMark,margins,Hlo:Hlo.toString(),Hup:Hup.toString(),Q:Q.toString()};


if(JSON.stringify(R)!==JSON.stringify({"visited":882889,"oldRetained":882889,"excluded":81,"boxes":0,"minL":null,"maxV":0,"margins":[2,2,80,20627],"Hlo":"0","Hup":"0","Q":"1000000000000000000000000"}))throw Error('R118 exact hybrid receipt mismatch');
if(typeof text==='function')text(R);else console.log(JSON.stringify(R,null,2));