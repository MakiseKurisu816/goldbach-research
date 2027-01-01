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
function union(bins){
 let r=bins.length,all=(1<<r)-1,ss=new Int32Array(all+1),marks=[],singletonV=0;
 for(let q=1;q<=all;q++){let bb=q&-q;ss[q]=ss[q^bb]+bins[31-Math.clz32(bb)][1];}
 for(let a=0;a<=all;a++){
   let t1=ss[a],l=t1+2;if(l>=2499)continue;let rem=all^a,bestV=0,bbest=0;
   for(let b=rem;;b=(b-1)&rem){
     let c=rem^b,t2=ss[b],w=ss[c]+11;
     let v=Math.min(2499,Math.floor((9998-t2-2*w)/2),Math.floor((32*(19998-t1-5*t2-2*w)-70000)/32),Math.floor((16*(19998-t1)-73*t2-39*w)/23));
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
const receipts=[];for(let [k,H] of [[4,50],[6,100]]){let xs=[],count=0,valid=0,nonempty=0,maxW=0,maxU=0,grid=[[11,13],[13,16],[16,20],[20,30],[30,40],[40,50]];
if(H===100)grid.push([50,100]);for(let x=H;x<4500;x+=H)grid.push([x,x+H]);
function rec(pos,next,E,W,mult,run){if(pos===k){if(E<5250||W+11>6000)return;valid++;let bins=xs.map(i=>grid[i]),U=union(bins);if(!U.length)return;nonempty++;let [L,V]=capHarm(bins,mult);addCap(evenCap,U,L,V);maxW=Math.max(maxW,U.reduce((s,[a,b])=>s+b-a,0));maxU=Math.max(maxU,U.length);return;}
let left=k-pos;for(let i=next;i<grid.length;i++){let [l,u]=grid[i];if(pos===0&&l>=20)break;if(W+left*u+11>6000)break;if(E+l+(left-1)*(4500-H)<5250)continue;let again=pos>0&&i===xs.at(-1),nextRun=again?run+1:1;xs.push(i);rec(pos+1,i,E+l,W+u,mult*nextRun,nextRun);xs.pop();}}
rec(0,0,0,0,1,0);receipts.push({k,H,valid,nonempty,maxW,maxU});}return {receipts,rows:rows(evenCap)};