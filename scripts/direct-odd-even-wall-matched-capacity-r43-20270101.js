'use strict';
const Q=10n**24n,S=10000,J=[500,800],logs=new Map();
function loglo(a,h){const k=a+","+h;if(logs.has(k))return logs.get(k);let v=0n,d=BigInt(2*a+h),p=BigInt(h);for(let j=1n;j<=7n;j+=2n)v+=2n*Q*p**j/(j*d**j);logs.set(k,v);return v;}
function interval(t1,t2,w){return [t1+2,Math.min(2475,Math.floor((S-2-t2-2*w)/2),Math.floor((32*(2*S-2-t1-5*t2-2*w)-7*S)/32),Math.floor((16*(2*S-2-t1)-73*t2-39*w)/23))];}
function mk(k){let F=(1<<k)-1,out=[];for(let a=0;a<=F;a++)for(let b=0;b<=F;b++)if(!(a&b))out.push([a,b,F^(a|b)]);return out;}
function hasJ(xs,H,mp){let k=xs.length,F=(1<<k)-1,ss=new Int32Array(F+1),iv=[];for(let m=1;m<=F;m++){let bb=m&-m;ss[m]=ss[m^bb]+xs[31-Math.clz32(bb)]+H;}
 for(let [a,b,c] of mp){let t1=ss[a],t2=ss[b],w=ss[c]+11,[l,v]=interval(t1,t2,w);if(v<=l||v<J[0]||l>J[1])continue;
  if(l-t1<2||S-2*v-t2-2*w<2||32*(2*S-v-t1-5*t2-2*w)-7*S<64||16*(2*S-t1)-23*v-73*t2-39*w<32)throw Error('margin');
  iv.push([l,v]);}
 let U=[];for(let [l,v] of iv.sort((a,b)=>a[0]-b[0])){if(U.length&&l<=U.at(-1)[1])U.at(-1)[1]=Math.max(v,U.at(-1)[1]);else U.push([l,v]);}return U.some(([l,v])=>l<=J[0]&&v>=J[1]);}
let odd=0n,oddCount=0;const p3=mk(3),pat=[[[990,1000],[1890,1900],[2990,3000]],[[100,110],[1690,1700],[3890,3900]],[[90,100],[1790,1800],[3890,3900]]],overlap=(a,I)=>a<=I[1]&&a+10>=I[0];
for(let a=20;a<3000;a+=10)for(let b=a+10;b<4000;b+=10)for(let c=Math.max(b+10,10*Math.ceil((5241-a-b)/10));c<4900;c+=10){
 const [l,v]=interval(a+10,b+10,c+21);if(v<=l)continue;if(pat.some(P=>overlap(a,P[0])&&overlap(b,P[1])&&overlap(c,P[2])))continue;
 if(!hasJ([a,b,c],10,p3))continue;let p=Q;for(let x of [a,b,c])p=p*loglo(x,10)/Q;odd+=p;oddCount++;
}
console.log("odd",oddCount,odd.toString());if(oddCount!==54458||odd!==25090357551811493220293n)throw Error("odd receipt");
let even=0n;
for(let [k,H] of [[4,50],[6,100]]){let mp=mk(k),xs=[],cap=6000-k*H-11,tot=0n,count=0;function rec(pos,next,E){if(pos===k){if(E<5250||E>cap||!hasJ(xs,H,mp))return;let p=Q;for(let x of xs)p=p*loglo(x,H)/Q;tot+=p;count++;return;}let L=k-pos;for(let x=next;x<4500;x+=H){if(E+L*x+H*L*(L-1)/2>cap)break;if(E+x+(L-1)*(4500-H)-H*(L-1)*(L-2)/2<5250)continue;xs.push(x);rec(pos+1,x+H,E+x);xs.pop();}}
 rec(0,H,0);even+=tot;console.log("even",k,count,tot.toString());if((k===4&&(count!==5047||tot!==54456055032283385541432n))||(k===6&&(count!==0||tot!==0n)))throw Error("even receipt");}
console.log("matched capacity lower", (odd<even?odd:even).toString());