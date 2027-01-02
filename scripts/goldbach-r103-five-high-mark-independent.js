'use strict';
// R103 five macro high legal mark, no old legal mark, native giant rank2/3.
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

const ss=new Int32Array(32),best=new Int32Array(32),proper=new Int32Array(32),winner=new Int32Array(32),pwinner=new Int32Array(32);
let margins=[Infinity,Infinity,Infinity,Infinity], oldRetained=0,visited=0,highCount=0,maxMark=0;
const tabs=new Map;
function merged(bins){let T=11;for(let b of bins)T+=b[1];let tab=tabs.get(T);if(!tab){tab=new Int32Array(T+1);for(let x=0;x<=T;x++)tab[x]=Math.min(Math.floor((9998-2*T+x)/2),Math.floor((32*(19998-2*T-3*x)-70000)/32),Math.floor((319968-39*T-34*x)/23));tabs.set(T,tab);}
 best[0]=proper[0]=-100000;winner[0]=pwinner[0]=0;for(let m=1;m<32;m++){let t=m&(-m);ss[m]=ss[m^t]+bins[31-Math.clz32(t)][1];let v=-100000,w=0;for(let q=m;q;q&=q-1){let j=m^(q&(-q));if(best[j]>v){v=best[j];w=winner[j];}}proper[m]=v;pwinner[m]=w;if(tab[ss[m]]>v){best[m]=tab[ss[m]];winner[m]=m;}else{best[m]=v;winner[m]=w;}}
 let marks=[];for(let a=0;a<32;a++){let A=ss[a],r=31^a,b=pwinner[r],v=Math.min(cap1,A+proper[r]),l=A+2;if(v<=l)continue;let B=ss[b],C=ss[r^b]+11,m=[l-A,S-2*v-B-2*C,32*(2*S-v-A-5*B-2*C)-7*S,16*(2*S-A)-23*v-73*B-39*C];if(!b||b===r||m[0]<2||m[1]<2||m[2]<64||m[3]<32)throw Error('SOS margin');margins=margins.map((x,i)=>Math.min(x,m[i]));marks.push([l,v]);}marks.sort((a,b)=>a[0]-b[0]);let U=[];for(let [l,v]of marks){if(U.length&&l<=U.at(-1)[1])U.at(-1)[1]=Math.max(U.at(-1)[1],v);else U.push([l,v]);}return U;}
const cache=new Map;
function sourcePrices(U){let key=U.flat().join(',');if(cache.has(key))return cache.get(key);
 const old=clip(U,2,cap0),high=clip(U,cap0,cap1);
 if(!high.length)return [0n,0n,0n,0n];
 const F=sub([[xi,A0-xi]],old),G=sub(F,high),P=high;
 let L2=0n,U2=0n;
 for(let [a0,b0]of P){let a=BigInt(a0),b=BigInt(b0),h=b-a,d=2n*BS-a-b,num=(b*b-a*a)-BS*(b-a);let lnL=0n,lnU=0n;for(let p=1n;p<=15n;p+=2n){lnL+=2n*Q*h**p/(p*d**p);lnU+=ceil(2n*Q*h**p,p*d**p);}lnU+=ceil(2n*Q*h**17n,17n*d**15n*(d*d-h*h));L2+=lnL+floor(Q*num,B2);U2+=lnU-floor(-Q*num,B2);}
const area2=twiceArea(F)-twiceArea(G);if(area2<0)throw Error('area');let n=3n*Q*BigInt(area2),d=2n*B2;
 let R=[L2,U2,n/d,ceil(n,d)];if(cache.size<200000)cache.set(key,R);return R;}
let L2=0n,U2=0n,L3=0n,U3=0n,Hlo=0n,Hup=0n,bins=[];
function walk(i,j,E,W,mult,rep){if(i===5){if(E<5250||W+11>6000)return;visited++;let U=merged(bins);if(clip(U,2,cap0).length)oldRetained++;let h=clip(U,cap0,cap1);if(!h.length)return;highCount++;maxMark=Math.max(maxMark,h.at(-1)[1]);let[l,u]=harm(bins,mult),[l2,u2,l3,u3]=sourcePrices(U);L2+=l*l2/Q;U2+=ceil(u*u2,Q);L3+=l*l3/Q;U3+=ceil(u*u3,Q);Hlo+=l;Hup+=u;return;}for(let k=j;k<grid.length;k++){let [l,v]=grid[k],left=5-i;if(E+left*l+11>6000)break;if(W+v+(left-1)*4500<5250)continue;bins.push(grid[k]);let z=i&&k===j?rep+1:1;walk(i+1,k,E+l,W+v,mult*z,z);bins.pop();}}
walk(0,0,0,0,1,0);
if(oldRetained!==695531)throw Error('old support receipt '+oldRetained);
const R={visited,oldRetained,highCount,maxMark,margins,Hlo:Hlo.toString(),Hup:Hup.toString(),L2:L2.toString(),U2:U2.toString(),L3:L3.toString(),U3:U3.toString(),L:(L2+L3).toString(),U:(U2+U3).toString(),Q:Q.toString()};
if(visited!==895024||highCount!==685586||L2+L3!==127308673919051364295046n||U2+U3!==127309646954327895173448n)throw Error('R103 high mark SOS exact integral receipt');
if(typeof text==='function')text(R);else console.log(JSON.stringify(R,null,2));