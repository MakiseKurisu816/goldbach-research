'use strict';
// R106 unrestricted numerical t charts, independent direct partition enumeration. Trim each legal connected component 20 ticks at both ends. Width is angular harmonic coverage only.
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
const ss=new Int32Array(32),groups=[];
for(let a=0;a<32;a++){const rem=31^a;for(let b=rem;b;b=(b-1)&rem)if(b!==rem)groups.push([a,b,rem^b]);}
let margins=[Infinity,Infinity,Infinity,Infinity], oldRetained=0,visited=0,highCount=0,maxMark=0;
function merged(bins){for(let m=1;m<32;m++){const t=m&(-m);ss[m]=ss[m^t]+bins[31-Math.clz32(t)][1];}let best=new Int32Array(32),wit=new Int32Array(32);for(let [a,b,c]of groups){let A=ss[a],B=ss[b],C=ss[c]+11,l=A+2;
 let v=Math.min(cap1,Math.floor((S-2-B-2*C)/2),Math.floor((32*(2*S-2-A-5*B-2*C)-7*S)/32),Math.floor((16*(2*S-2-A)-73*B-39*C)/23));
 if(v>l&&v>best[a]){best[a]=v;wit[a]=b;}}
 let marks=[];for(let a=0;a<32;a++)if(best[a]){let A=ss[a],B=ss[wit[a]],C=ss[31^a^wit[a]]+11,v=best[a],l=A+2,m=[l-A,S-2*v-B-2*C,32*(2*S-v-A-5*B-2*C)-7*S,16*(2*S-A)-23*v-73*B-39*C];if(m[0]<2||m[1]<2||m[2]<64||m[3]<32)throw Error('margin');margins=margins.map((x,i)=>Math.min(x,m[i]));marks.push([l,v]);}marks.sort((a,b)=>a[0]-b[0]);let U=[];for(let [l,v]of marks){if(U.length&&l<=U.at(-1)[1])U.at(-1)[1]=Math.max(U.at(-1)[1],v);else U.push([l,v]);}return U;}
let L2=0n,U2=0n,L3=0n,U3=0n,Hlo=0n,Hup=0n,bins=[];let minT=Infinity,intervals=0;
function walk(i,j,E,W,mult,rep){if(i===5){if(E<5250||W+11>6000)return;visited++;let U=merged(bins);if(clip(U,2,cap0).length)oldRetained++;let h=U.map(([l,v])=>[l+20,v-20]).filter(([l,v])=>v>l);if(!h.length)return;highCount++;intervals+=h.length;minT=Math.min(minT,h[0][0]);maxMark=Math.max(maxMark,h.at(-1)[1]);let[l,u]=harm(bins,mult),width=BigInt(h.reduce((s,[l,v])=>s+v-l,0));L2+=l*width/BS;U2+=ceil(u*width,BS);Hlo+=l;Hup+=u;return;}for(let k=j;k<grid.length;k++){let [l,v]=grid[k],left=5-i;if(E+left*l+11>6000)break;if(W+v+(left-1)*4500<5250)continue;bins.push(grid[k]);let z=i&&k===j?rep+1:1;walk(i+1,k,E+l,W+v,mult*z,z);bins.pop();}}
walk(0,0,0,0,1,0);
if(oldRetained!==695531)throw Error('old support receipt '+oldRetained);
const R={visited,oldRetained,boxes:highCount,intervals,minT,maxT:maxMark,margins,Hlo:Hlo.toString(),Hup:Hup.toString(),weightedWidth:[L2.toString(),U2.toString()],Q:Q.toString()};
if(R.boxes!==624352 || R.intervals!==3318869 || R.minT!==22 || R.maxT!==4518 || R.weightedWidth[0]!=="160367327715411433596159" || R.weightedWidth[1]!=="160368487641442326364157")throw Error('R106 t chart exact audit');
if(typeof text==='function')text(R);else console.log(JSON.stringify(R,null,2));