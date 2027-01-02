'use strict';
// R109 shifted lower five-macro true oldsum<5250 full raw μ-expansion geometry, independent direct partition enumeration. Test legal component [l,v] after two-tick inward trim, l≥100, v≥3336, v≥2l+2, 3T+2l≤19980. Width is angular harmonic coverage only.
const S=10000,Q=10n**24n,BS=10000n,B2=BS**2n,B5=BS**5n,A0=4950,xi=1,cap0=2475,cap1=4949;
const ceil=(a,b)=>(a+b-1n)/b,p2=x=>x>0?x*x:0;
const grid=[];for(let i=20;i+50<=4900;i+=50)grid.push([i,i+50]);
const facts=[1n];for(let i=1;i<=6;i++)facts[i]=facts[i-1]*BigInt(i);
const logsOld=new Map, tab=new Map;
const updiv=(n,d)=>(n+d-1n)/d;
function LogData(a,b){let key=a+':'+b;if(logsOld.has(key))return logsOld.get(key);let h=BigInt(b-a),d=BigInt(b+a);
let n=2n*h*(15n*d**4n+5n*h*h*d*d+3n*h**4n),v=15n*d**5n;
let L=Q*n/v,U=updiv(Q*n,v)+updiv(2n*Q*h**7n,7n*d**5n*(d*d-h*h));let z=[L,U];logsOld.set(key,z);return z;}
function comps(x){return x===20?[[20,30,20],[30,40,30],[40,50,40],[50,70,50]]:[[x,x+30,x-20],[x+30,x+50,x+30]]}
function group(x,m){let key=x+':'+m;if(tab.has(key))return tab.get(key);let c=comps(x),D=[];function rec(j,left,old,low,vl,vu,fac){
 if(j===c.length){if(left)return;const d=Q**BigInt(m-1)*fac;D.push([old,low,vl/d,updiv(vu,d)]);return;}
 let [a,b,t]=c[j],[l,u]=LogData(a,b);for(let k=0;k<=left;k++)rec(j+1,left-k,old+t*k,low+a*k,vl*l**BigInt(k),vu*u**BigInt(k),fac*facts[k]);}rec(0,m,0,0,1n,1n,1n);tab.set(key,D);return D;}
function Cdisjoint(xs){let gs=[];for(let i=0;i<xs.length;){let j=i+1;while(j<xs.length&&xs[j]===xs[i])j++;gs.push(group(xs[i],j-i));i=j;}let L=0n,U=0n,Lstrict=0n,Ustrict=0n;function walk(i,z,a,vl,vu){if(i===gs.length){L+=vl;U+=vu;if(a>=5241){Lstrict+=vl;Ustrict+=vu;}return;}for(let [t,w,l,u]of gs[i])if(z+t<5250)walk(i+1,z+t,a+w,vl*l/Q,updiv(vu*u,Q));}walk(0,0,0,Q,Q);return [L,U,Lstrict,Ustrict];}

let logcache=new Map;
function logData([a,b]){let key=a+':'+b,r=logcache.get(key);if(r)return r;
 let h=BigInt(b-a),d=BigInt(b+a),L=0n,U=0n;
 for(let p=1n;p<=7n;p+=2n){L+=2n*Q*h**p/(p*d**p);U+=ceil(2n*Q*h**p,p*d**p);}
 U+=ceil(2n*Q*h**9n,9n*d**7n*(d*d-h*h));r=[L,U];logcache.set(key,r);return r;}
function harm(bins,mult){let L=Q,U=Q;for(let b of bins){let[l,u]=logData(b);L=L*l/Q;U=ceil(U*u,Q);}return [L/BigInt(mult),ceil(U,BigInt(mult))];}
function sub(X,Y){let R=[];for(let [a,b]of X){for(let[l,v]of Y){if(v<=a)continue;if(l>=b)break;if(a<l)R.push([a,Math.min(l,b)]);a=Math.max(a,v);if(a>=b)break;}if(a<b)R.push([a,b]);}return R;}
function clip(X,a,b){return X.map(([l,v])=>[Math.max(l,a),Math.min(v,b)]).filter(([l,v])=>v>l);}
function twiceArea(F){let t=0;for(let[a,b]of F)for(let[c,d]of F)t+=p2(A0-a-c)-p2(A0-b-c)-p2(A0-a-d)+p2(A0-b-d);return t;}
const ss=new Int32Array(32),groups=[];
for(let a=0;a<32;a++){const rem=31^a;for(let b=rem;b;b=(b-1)&rem)if(b!==rem)groups.push([a,b,rem^b]);}
let margins=[Infinity,Infinity,Infinity,Infinity], oldRetained=0,visited=0,highCount=0,maxMark=0;
function merged(bins){for(let m=1;m<32;m++){const t=m&(-m);ss[m]=ss[m^t]+bins[31-Math.clz32(t)][1];}let best=new Int32Array(32),wit=new Int32Array(32);for(let [a,b,c]of groups){let A=ss[a],B=ss[b],C=ss[c]+11,l=A+2;
 let v=Math.min(cap1,Math.floor((S-2-B-2*C)/2),Math.floor((32*(2*S-2-A-5*B-2*C)-7*S)/32),Math.floor((16*(2*S-2-A)-73*B-39*C)/23));
 if(v>l&&v>best[a]){best[a]=v;wit[a]=b;}}
 let marks=[];for(let a=0;a<32;a++)if(best[a]){let A=ss[a],B=ss[wit[a]],C=ss[31^a^wit[a]]+11,v=best[a],l=A+2,m=[l-A,S-2*v-B-2*C,32*(2*S-v-A-5*B-2*C)-7*S,16*(2*S-A)-23*v-73*B-39*C];if(m[0]<2||m[1]<2||m[2]<64||m[3]<32)throw Error('margin');margins=margins.map((x,i)=>Math.min(x,m[i]));marks.push([l,v]);}marks.sort((a,b)=>a[0]-b[0]);let U=[];for(let [l,v]of marks){if(U.length&&l<=U.at(-1)[1])U.at(-1)[1]=Math.max(U.at(-1)[1],v);else U.push([l,v]);}return U;}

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

let L2=0n,U2=0n,L3=0n,U3=0n,Hlo=0n,Hup=0n,bins=[];let minT=Infinity,intervals=0,bySum={};
function walk(i,j,E,W,mult,rep){if(i===5){if(E<5000||E>=5350||W+11>6000)return;visited++;let U=merged(bins);if(clip(U,2,cap0).length)oldRetained++;let T=bins.reduce((s,bb)=>s+bb[1],11),wit=hybrid(U,T,bins,false);if(!wit)return;let [dl,du,sl,su]=Cdisjoint(bins.map(x=>x[0]));if(dl===0n)return;let row=bySum[E]??=[0,0n,0n];row[0]++;row[1]+=dl;row[2]+=du;highCount++;minT=Math.min(minT,wit[0]);maxMark=Math.max(maxMark,wit[1]);Hlo+=dl;Hup+=du;return;}for(let k=j;k<grid.length;k++){let [l,v]=grid[k],left=5-i;if(E+left*l>=5350||E+left*l+11>6000)break;if(W+v+(left-1)*4900<5000)continue;bins.push(grid[k]);let z=i&&k===j?rep+1:1;walk(i+1,k,E+l,W+v,mult*z,z);bins.pop();}}
walk(0,0,0,0,1,0);

const R={visited,oldRetained,boxes:highCount,minL:(isFinite(minT)?minT:null),maxV:maxMark,margins,Hlo:Hlo.toString(),Hup:Hup.toString(),Q:Q.toString(),bySum:Object.fromEntries(Object.entries(bySum).map(([k,v])=>[k,v.map(String)]))};


if(JSON.stringify(R)!==JSON.stringify({"visited":336634,"oldRetained":334244,"boxes":9794,"minL":100,"maxV":2366,"margins":[2,2,80,21862],"Hlo":"17760849445695554072279","Hup":"17760892209871623693403","Q":"1000000000000000000000000","bySum":{"5000":["2090","5325101167122907240222","5325116250736670153545"],"5050":["2249","4862955263184753758879","4862967540631646046899"],"5100":["2177","3920655179714259319573","3920663861945452528964"],"5150":["1763","2593422445820435153037","2593427568309223110438"],"5200":["1002","887815035078081605962","887816425572376046753"],"5250":["431","164575296925836779998","164575501700251026595"],"5300":["82","6325057849280214608","6325060976004780209"]}}))throw Error('R118 exact hybrid receipt mismatch');
if(typeof text==='function')text(R);else console.log(JSON.stringify(R,null,2));