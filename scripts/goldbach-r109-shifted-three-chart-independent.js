'use strict';
// R109 shifted cofactor HB chart, independent SOS groups.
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
const hs=10,rects=[];for(let x of [600,650,700,750])for(let y of [770,820,870])rects.push([x,y]);
const maps=new Map(rects.map(([x,y])=>[x+':'+y,[0,0n,0n]]));
const no=(U,a,b)=>!U.some(([l,v])=>a<v&&l<b);
function merge(Z){Z=Z.filter(([l,v])=>v>l).sort((a,b)=>a[0]-b[0]);let t=[];for(let[l,v]of Z){if(t.length&&l<=t.at(-1)[1])t.at(-1)[1]=Math.max(t.at(-1)[1],v);else t.push([l,v]);}return t;}
function chart(U,T,x,y){let s0=x+y,s1=s0+2*hs,gmin=10000-s1,gmax=10000-s0;if(!no(U,x,x+hs)||!no(U,y,y+hs)||!no(U,s0,s1))return false;
 let W=merge(U.flatMap(([l,v])=>[[l+2,v-2],[l-x+2,v-x-hs-2],[l-y+2,v-y-hs-2],[l-s0+2,v-s1-2]]).map(([l,v])=>[Math.max(0,l),v]));
 return W.some(([l,v])=>{let L=Math.max(l,50);return v>=2*L+2&&3*v>=gmax+10&&2*(gmin-L)>=3*T+20;});}
let L2=0n,U2=0n,L3=0n,U3=0n,Hlo=0n,Hup=0n,excluded=0;
const patterns=[[[990,1000],[1890,1900],[2990,3000]],[[100,110],[1690,1700],[3890,3900]],[[90,100],[1790,1800],[3890,3900]]];
function ov(a,I){return a<=I[1]&&a+10>=I[0];}
for(let a=20;a<3000;a+=10)for(let b=a+10;b<4000;b+=10)for(let c=b+10;c<4900;c+=10){if(a+b+c<5241)continue;let A=a+10,B=b+10,C=c+21;
 let v=Math.min(cap0,Math.floor((S-2-B-2*C)/2),Math.floor((32*(2*S-2-A-5*B-2*C)-7*S)/32),Math.floor((16*(2*S-2-A)-73*B-39*C)/23));if(v<=A+2)continue;
 if(patterns.some(P=>ov(a,P[0])&&ov(b,P[1])&&ov(c,P[2]))){excluded++;continue;}
 let bins=[[a,a+10],[b,b+10],[c,c+10]];if(a+b+c<5250||a+b+c+41>6000)throw Error('physical support');visited++;let U=merged(bins);if(clip(U,2,cap0).length)oldRetained++;let count=0,[l,u]=harm(bins,1),T=a+b+c+41;for(let[x,y]of rects)if(chart(U,T,x,y)){count++;let z=maps.get(x+':'+y);z[0]++;z[1]+=l;z[2]+=u;}if(!count)continue;highCount++;Hlo+=l;Hup+=u;L3+=l*BigInt(count)*6n*BigInt(hs)**2n/B2;U3+=ceil(u*BigInt(count)*6n*BigInt(hs)**2n,B2);
}
if(oldRetained!==882889||excluded!==81)throw Error('old support receipt '+oldRetained+'/'+excluded);
const R={visited,excluded,oldRetained,highCount,maxMark,margins,Hlo:Hlo.toString(),Hup:Hup.toString(),L2:L2.toString(),U2:U2.toString(),L3:L3.toString(),U3:U3.toString(),L:(L2+L3).toString(),U:(U2+U3).toString(),Q:Q.toString()};
R.rects=Object.fromEntries([...maps].map(([k,v])=>[k,v.map(String)]));if(highCount!==298||L3!==642749454580829n||U3!==642749454581127n)throw Error('R109 shifted SOS chart receipt');
if(typeof text==='function')text(R);else console.log(JSON.stringify(R,null,2));