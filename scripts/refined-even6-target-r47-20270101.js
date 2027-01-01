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

const edges=[];for(let x=2;x<=2499;x++)edges.push(x);
function capstate(){return {L:new Array(edges.length).fill(0n),U:new Array(edges.length).fill(0n),C:new Array(edges.length).fill(0)};}
const oddCap=capstate(),evenCap=capstate(),hlog=new Map();
function harm([l,v]){const key=l+','+v;if(hlog.has(key))return hlog.get(key);let h=BigInt(v-l),d=BigInt(v+l),L=0n,U=0n;for(let p=1n;p<=31n;p+=2n){L+=2n*Q*h**p/(p*d**p);U+=ceil(2n*Q*h**p,p*d**p);}U+=ceil(2n*Q*h**33n*d*d,33n*d**33n*(d*d-h*h));let r=[L,U];hlog.set(key,r);return r;}
function capHarm(bins,mult){let L=Q,U=Q;for(let b of bins){let [a,c]=harm(b);L=L*a/Q;U=ceil(U*c,Q);}return [L/BigInt(mult),ceil(U,BigInt(mult))];}
function lower(a,x){let l=0,r=a.length;while(l<r){let m=(l+r)>>1;if(a[m]<x)l=m+1;else r=m;}return l;}
function upper(a,x){let l=0,r=a.length;while(l<r){let m=(l+r)>>1;if(a[m]<=x)l=m+1;else r=m;}return l;}
function addCap(st,iv,L,U){for(let [l,v] of iv){let a=lower(edges,l),b=upper(edges,v)-1;if(b<=a)continue;st.L[a]+=L;st.L[b]-=L;st.U[a]+=U;st.U[b]-=U;st.C[a]++;st.C[b]--;}}
function rows(st){let L=0n,U=0n,C=0,out=[];for(let i=0;i<edges.length-1;i++){L+=st.L[i];U+=st.U[i];C+=st.C[i];if(L<0n||U<L||C<0)throw Error('capacity');out.push([edges[i],edges[i+1],C,L.toString(),U.toString()]);}return out;}
function naiveUnion(bins,cap=2499){
 let r=bins.length,all=(1<<r)-1,ss=new Int32Array(all+1),marks=[],singletonV=0;
 for(let q=1;q<=all;q++){let bb=q&-q;ss[q]=ss[q^bb]+bins[31-Math.clz32(bb)][1];}
 for(let a=0;a<=all;a++){
   let t1=ss[a],l=t1+2;if(l>=cap)continue;let rem=all^a,bestV=0,bbest=0;
   for(let b=rem;;b=(b-1)&rem){
     let c=rem^b,t2=ss[b],w=ss[c]+11;
     let v=Math.min(cap,Math.floor((9998-t2-2*w)/2),Math.floor((32*(19998-t1-5*t2-2*w)-70000)/32),Math.floor((16*(19998-t1)-73*t2-39*w)/23));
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
 U.singletonV=singletonV;return U;
}


const work=new Map(),fCache=new Map();
function union(bins,cap=2499){
 let k=bins.length,n=1<<k,all=n-1,ws=work.get(k);if(!ws){ws={ss:new Int32Array(n),best:new Int32Array(n),proper:new Int32Array(n),win:new Int32Array(n),pwin:new Int32Array(n)};work.set(k,ws);}
 const {ss,best,proper,win,pwin}=ws;let T=11;for(let z of bins)T+=z[1];
 let tab=fCache.get(T);if(!tab){tab=new Int32Array(T+1);for(let x=0;x<=T;x++)tab[x]=Math.min(Math.floor((9998-2*T+x)/2),Math.floor((32*(19998-2*T-3*x)-70000)/32),Math.floor((319968-39*T-34*x)/23));if(T<=6000)fCache.set(T,tab);}
 best[0]=proper[0]=-100000;win[0]=pwin[0]=0;
 for(let m=1;m<=all;m++){let bb=m&-m,sm=ss[m^bb]+bins[31-Math.clz32(bb)][1];ss[m]=sm;let mx=-100000,w=0;for(let r=m;r;r&=r-1){let rm=m^(r&-r);if(best[rm]>mx){mx=best[rm];w=win[rm];}}proper[m]=mx;pwin[m]=w;if(tab[sm]>mx){best[m]=tab[sm];win[m]=m;}else{best[m]=mx;win[m]=w;}}
 let marks=[];for(let a=0;a<=all;a++){let t1=ss[a],l=t1+2,rem=all^a;if(l>=cap||proper[rem]<=2)continue;let v=Math.min(cap,t1+proper[rem]);if(v<=l)continue;let b=pwin[rem],c=rem^b,t2=ss[b],w=ss[c]+11;if(!b||!c||l-t1<2||10000-2*v-t2-2*w<2||32*(20000-v-t1-5*t2-2*w)-70000<64||16*(20000-t1)-23*v-73*t2-39*w<32)throw Error('fast margin');marks.push([l,v]);}
 marks.sort((x,y)=>x[0]-y[0]||x[1]-y[1]);let U=[];for(let [l,v] of marks){if(U.length&&l<=U.at(-1)[1])U.at(-1)[1]=Math.max(v,U.at(-1)[1]);else U.push([l,v]);}return U;
}
const NEW=capstate(),EXT=capstate(),oldCounts={},stat={},exclPatterns=[[[1930,1940],[4000,4010]],[[1948,1949],[4021,4022]],[[1850,1860],[3890,3900]]],ov=(B,I)=>B[0]<=I[1]&&B[1]>=I[0];
function sub(U,V){let out=[];for(let [l,v] of U){let a=l;for(let [z,w] of V){if(w<=a)continue;if(z>=v)break;if(a<z)out.push([a,Math.min(v,z)]);a=Math.max(a,w);if(a>=v)break;}if(a<v)out.push([a,v]);}return out;}
function getgrid(k){let H=k===6?100:50,grid=k===2?[]:[[11,13],[13,16],[16,20],[20,30],[30,40],[40,50]];if(k===6)grid.push([50,100]);for(let x=H;x<4500;x+=H)grid.push([x,x+H]);return grid;}
function doK(k){
 let H=k===6?100:50,grid=getgrid(k),ids=[],oldk={};
 function parent(E,W){
  const bins=ids.map(i=>grid[i]),repeat=ids.some((x,i)=>i&&ids[i-1]===x),min=bins[0][0],tag=k===2?(repeat?'repeat':'distinct'):min<20?'micro':min<H?'low':repeat?'repeat':'distinct',key=k+tag;
  if(k===2&&!repeat&&exclPatterns.some(P=>ov(bins[0],P[0])&&ov(bins[1],P[1])))return;
  let v0=oldCounts[key]??=[0,0],oldU=[],oldvalid=E>=5250&&W+11<=6000;
  if(oldvalid){v0[0]++;if(!(k===2&&repeat)){oldU=union(bins,min>=H?2475:2499);if(oldU.length)v0[1]++;}}
  let runs=[];for(let i=0;i<ids.length;){let j=i+1;while(j<ids.length&&ids[j]===ids[i])j++;runs.push([grid[ids[i]],j-i]);i=j;}
  let child=[];
  function visit(r,e,w,mult){
   if(r===runs.length){if(e<5250||w+11>6000)return;
    let z=stat[key]??={fine:0,new:0,ext:0,boxes:0,maxWidth:0,maxComps:0};z.fine++;
    let U=union(child,2499);if(!U.length)return;
    if(oldU.length&&sub(oldU,U).length)throw Error('refined union not superset');
    let V=oldU.length?sub(U,oldU):U;if(!V.length)return;
    if(oldU.length)z.ext++;else z.new++;
    z.maxWidth=Math.max(z.maxWidth,V.reduce((q,[a,b])=>q+b-a,0));z.maxComps=Math.max(z.maxComps,V.length);
    let [L,R]=capHarm(child,mult);addCap(oldU.length?EXT:NEW,V,L,R);return;
   }
   let [[l,u],m]=runs[r],mid=r>=runs.length-2&&u-l>=10?Math.floor((l+u)/2):u;
   if(mid===u){for(let j=0;j<m;j++)child.push([l,u]);visit(r+1,e+l*m,w+u*m,mult*fac(m));child.splice(child.length-m,m);}
   else for(let j=0;j<=m;j++){for(let i=0;i<j;i++)child.push([l,mid]);for(let i=j;i<m;i++)child.push([mid,u]);visit(r+1,e+l*j+mid*(m-j),w+mid*j+u*(m-j),mult*fac(j)*fac(m-j));child.splice(child.length-m,m);}
  }visit(0,0,0,1);
 }
 function rec(pos,next,E,W){if(pos===k){if(W<5250||E+11>6000)return;parent(E,W);return;}
  let left=k-pos;for(let i=next;i<grid.length;i++){let [l,u]=grid[i];if(E+left*l+11>6000)break;if(W+u+(left-1)*4500<5250)continue;ids.push(i);rec(pos+1,i,E+l,W+u);ids.pop();}}
 rec(0,0,0,0);
}
function fac(k){let r=1;for(let i=2;i<=k;i++)r*=i;return r;}
let seed=12345678;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)|0;return seed>>>0;}for(let i=0;i<2000;){let k=6,cuts=[0,...Array.from({length:k-1},()=>rnd()%5350),5350].sort((a,b)=>a-b),bins=cuts.slice(1).map((v,j)=>{let x=v-cuts[j];return [x,x+1+rnd()%100]});if(bins.some(([l,v])=>l<11||v>4500)||bins.reduce((s,b)=>s+b[1],0)+11>6000)continue;if(JSON.stringify(naiveUnion(bins))!==JSON.stringify(union(bins)))throw Error('SOS replay '+i);i++;}
for(let k of KSET)doK(k);
const out={oldCounts,stat,N:rows(NEW),X:rows(EXT)};const ex={"6micro":[159239,89581],"6low":[80502,51366],"6repeat":[5557,3449],"6distinct":[1540,1316]};if(JSON.stringify(oldCounts)!==JSON.stringify(ex)||[out.N,out.X].map(rows=>rows.reduce((s,r)=>s+BigInt(r[3]),0n).toString()).join('/')!=='472094758025568864392856253/214037561835088532788853790')throw Error('R47 targeted k6 receipts');
return out;
