
'use strict';
const S=10000,A=4999,cap=2499,Q=10n**24n,FQ=10n**12n,s=10000n,ceil=(a,b)=>(a+b-1n)/b;
const small=[[20,30],[30,40],[40,50],[50,100],[100,200],[200,300],[300,400],[400,500]],largeA=[],largeB=[];
for(let i=500;i<4500;i+=100)largeA.push([i,i+100]);for(let i=500;i<4500;i+=50)largeB.push([i,i+50]);

const edges=[];for(let x=2;x<=2499;x++)edges.push(x);
function capstate(){return {L:new Array(edges.length).fill(0n),U:new Array(edges.length).fill(0n),C:new Array(edges.length).fill(0)};}
const oddCap=capstate(),evenCap=capstate(),hlog=new Map();
function harm([l,v]){const key=l+','+v;if(hlog.has(key))return hlog.get(key);let h=BigInt(v-l),d=BigInt(v+l),L=0n,U=0n;for(let p=1n;p<=31n;p+=2n){L+=2n*Q*h**p/(p*d**p);U+=ceil(2n*Q*h**p,p*d**p);}U+=ceil(2n*Q*h**33n*d*d,33n*d**33n*(d*d-h*h));let r=[L,U];hlog.set(key,r);return r;}
function capHarm(bins,mult){let L=Q,U=Q;for(let b of bins){let [a,c]=harm(b);L=L*a/Q;U=ceil(U*c,Q);}return [L/BigInt(mult),ceil(U,BigInt(mult))];}
function lower(a,x){let l=0,r=a.length;while(l<r){let m=(l+r)>>1;if(a[m]<x)l=m+1;else r=m;}return l;}
function upper(a,x){let l=0,r=a.length;while(l<r){let m=(l+r)>>1;if(a[m]<=x)l=m+1;else r=m;}return l;}
function addCap(st,iv,L,U){for(let [l,v] of iv){let a=lower(edges,l),b=upper(edges,v)-1;if(b<=a)continue;st.L[a]+=L;st.L[b]-=L;st.U[a]+=U;st.U[b]-=U;st.C[a]++;st.C[b]--;}}
function rows(st){let L=0n,U=0n,C=0,out=[];for(let i=0;i<edges.length-1;i++){L+=st.L[i];U+=st.U[i];C+=st.C[i];if(L<0n||U<L||C<0)throw Error('capacity');out.push([edges[i],edges[i+1],C,L.toString(),U.toString()]);}return out;}
function masksForSmall(arr){let pairs=new Set([0]),hi=arr.reduce((a,b)=>a+small[b][1],0),base=hi+1;
 for(let id of arr){let w=small[id][1],next=new Set();for(let val of pairs){next.add(val);next.add(val+w*base);next.add(val+w);}pairs=next;}
 return [...pairs].map(v=>[Math.floor(v/base),v%base]);
}
function multiplicity(arr){let out=1,c=1;for(let i=1;i<arr.length;i++){if(arr[i]===arr[i-1])out*=++c;else c=1;}return BigInt(out);}
function state(){return {valid:0,retained:0,maxW:0,maxComp:0};}const outA=state(),outB=state();
function check(st,bs,alloc,large1,large2,mult,E,U){st.valid++;let map=new Map(); // preserve historical refined9 retained support
function add(t1,t2,w){const lo=t1+2,hi=Math.min(2499,Math.floor((S-2-t2-2*w)/2),Math.floor((32*(2*S-2-t1-5*t2-2*w)-7*S)/32),Math.floor((16*(2*S-2-t1)-73*t2-39*w)/23));if(hi<=lo)return;
if(lo-t1<2||S-2*hi-t2-2*w<2||32*(2*S-hi-t1-5*t2-2*w)-7*S<64||16*(2*S-t1)-23*hi-73*t2-39*w<32)throw Error("power margin");
if(hi>(map.get(lo)||0))map.set(lo,hi);}
for(let [t1,t2] of alloc)for(let flip=0;flip<(large2===null?1:2);flip++){let b=t2+(large2===null?0:(flip?large2[1]:large1[1]));add(t1,b,U-t1-b+11);}
if(!map.size)return;
st.retained++;
// Expand complete allowed grouping of all large labels too, respecting actual sums.
for(let [x,y] of alloc)for(let i=0;i<3;i++)for(let j=0;j<(large2===null?1:3);j++){let t1=x+(i===0?large1[1]:0)+(large2!==null&&j===0?large2[1]:0),t2=y+(i===1?large1[1]:0)+(large2!==null&&j===1?large2[1]:0);let w=U-t1-t2+11;add(t1,t2,w);}
let u=[];for(let [l,v] of [...map].sort((a,b)=>a[0]-b[0])){if(u.length&&l<=u.at(-1)[1])u.at(-1)[1]=Math.max(v,u.at(-1)[1]);else u.push([l,v]);}
let [L,V]=capHarm(bs,mult);addCap(oddCap,u,L,V);st.maxW=Math.max(st.maxW,u.reduce((s,[a,b])=>s+b-a,0));st.maxComp=Math.max(st.maxComp,u.length);}
function rec(k,start,arr){
 if(arr.length<k){for(let id=start;id<small.length;id++)rec(k,id,[...arr,id]);return;}
 const bs=arr.map(id=>small[id]),el=bs.reduce((a,b)=>a+b[0],0),eu=bs.reduce((a,b)=>a+b[1],0),mult=multiplicity(arr),alloc=masksForSmall(arr);
 if(k===7){for(let i=0;i<largeA.length;i++)for(let j=i;j<largeA.length;j++){let E=el+largeA[i][0]+largeA[j][0],U=eu+largeA[i][1]+largeA[j][1];if(E<5250||U+11>6000)continue;check(outA,[...bs,largeA[i],largeA[j]],alloc,largeA[i],largeA[j],mult*BigInt(i===j?2:1),E,U);}}
 else {for(let i=0;i<largeB.length;i++){let E=el+largeB[i][0],U=eu+largeB[i][1];if(E<5250||U+11>6000)continue;check(outB,[...bs,largeB[i]],alloc,largeB[i],null,mult,E,U);}}
}
rec(7,0,[]);rec(8,0,[]);return {outA,outB,rows:rows(oddCap)};