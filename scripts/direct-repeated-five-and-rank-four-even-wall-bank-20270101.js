'use strict';
// Directed actual repeated intervals and even macro rank-four negative bank. All arithmetic on signed integrals exact before downward rounding.
{
const S=10000,H=50,MAX=4500,Q=10n**24n,Sn=10000n,Hn=50n;
const bins=[[20,30],[30,40],[40,50],...Array.from({length:89},(_,k)=>[50+k*50,100+k*50])];const logs={};for(let [i,j] of bins){let I=BigInt(i),Hn=BigInt(j-i),acc=0n;for(let p of [1n,3n,5n,7n])acc+=2n*Q*Hn**p/(p*BigInt(i+j)**p);logs[i]=acc;}
const masks=[];for(let a=1;a<31;a++)for(let b=1;b<31;b++)if(!(a&b)&&(a|b)!==31)masks.push([a,b,31^(a|b)]);
let count=0,floor=0n,mins=[Infinity,Infinity,Infinity,Infinity],minE=Infinity,maxE=0,maxp=0;
for(let i=0;i<bins.length;i++)for(let j=i;j<bins.length;j++)for(let k=j;k<bins.length;k++)for(let l=k;l<bins.length;l++)for(let m=l;m<bins.length;m++){if(i<j&&j<k&&k<l&&l<m)continue;let is=[i,j,k,l,m],xs=is.map(k=>bins[k][0]),ys=is.map(k=>bins[k][1]),E=xs.reduce((a,b)=>a+b,0),upper=ys.reduce((a,b)=>a+b,0);if(E<5250||upper+11>6000)continue;let sums=[0];for(let a=1;a<32;a++){let b=a&-a;sums[a]=sums[a^b]+ys[31-Math.clz32(b)];}
let best=0,lb=0,vb=0,slack;
for(let [a,b,c] of masks){let t1=sums[a],t2=sums[b],w=sums[c]+11,lo=t1+2,hi=Math.min(2475,Math.floor((S-2-t2-2*w)/2),Math.floor((32*(2*S-2-t1-5*t2-2*w)-7*S)/32),Math.floor((16*(2*S-2-t1)-73*t2-39*w)/23));if(hi<=lo)continue;let x=lo/S,y=hi/S;let I=(y-x)*6*(.495-.0001-y)+(y*y-x*x)-(y-x)-Math.log((1-y)/(1-x));if(I>best){best=I;lb=lo;vb=hi;slack=[lo-t1,S-(2*hi+t2+2*w),64*S-(7*S+32*(hi+t1+5*t2+2*w)),32*S-(23*hi+16*t1+73*t2+39*w)];}}
if(!lb)continue;
if(slack[0]<2||slack[1]<2||slack[2]<64||slack[3]<32||2*vb>4950)throw Error("invalid");
let x=BigInt(lb),y=BigInt(vb),I=Q*6n*(y-x)*(4950n-1n-y)/Sn**2n+Q*3n*(y**2n-x**2n)/(2n*Sn**2n);for(let p=3n;p<=5n;p++)I+=Q*(y**p-x**p)/(p*Sn**p);for(let x of xs)I=I*logs[x]/Q;let fac=1n,n=1n;for(let a=1;a<is.length;a++){n=is[a]===is[a-1]?n+1n:1n;fac*=n;}floor+=I/fac;count++;for(let u=0;u<4;u++)mins[u]=Math.min(mins[u],slack[u]);minE=Math.min(minE,E);maxE=Math.max(maxE,upper+1);maxp=Math.max(maxp,ys[4]);
}
console.log({count,floor:floor.toString(),mins,minE,maxE,maxp});if(count!==178521||floor!==17819620938967787782426n||mins.join(',')!=='2,2,80,20627'||minE!==5250||maxE!==5961||maxp!==4500)throw Error('receipt mismatch');
}
{
const S=10000,Q=10n**24n,SB=BigInt(S),choose=[[1],[1,1],[1,2,1],[1,3,3,1]];
function intensity(lo,hi){let n=0n;for(let k=1;k<=3;k++)for(let j=0;j<=k;j++){let B=k*lo+(3-k)+j*(hi-lo),T=4950-B;if(T<=0)continue;let b=BigInt(B),t=BigInt(T),s=SB,term=20n*(s*s+b*s+b*b)*t**3n+15n*(s+2n*b)*t**4n+12n*t**5n;n+=BigInt(((k+j)%2===1?1:-1)*choose[3][k]*choose[k][j])*term;}if(n<=0n)throw Error("bad union");return Q*n/(60n*SB**5n);}
function bank(k,H){let max=4500,logs=[],all=(1<<k)-1,masks=[];for(let a=0;a<=all;a++)for(let b=0;b<=all;b++)if(!(a&b))masks.push([a,b,all^(a|b)]);for(let i=H;i<max;i+=H){let log=0n;for(let p of [1n,3n,5n,7n])log+=2n*Q*BigInt(H)**p/(p*BigInt(2*i+H)**p);logs[i]=log;}
let count=0,total=0n,initial=0,excluded=0,mins=[Infinity,Infinity,Infinity,Infinity],minE=Infinity,maxE=0,maxp=0;const patterns=[[[1930,1940],[4000,4010]],[[1948,1949],[4021,4022]],[[1850,1860],[3890,3900]]];const overlap=(a,I)=>a<=I[1]&&a+H>=I[0];
function rec(xs,E){if(xs.length<k){for(let i=xs.length?xs.at(-1)+H:H;i<max;i+=H){if(E+i+(k-xs.length)*H+11>6000)break;rec([...xs,i],E+i);}return;}if(E<5250||E+k*H+11>6000)return;initial++;
let sums=[0];for(let a=1;a<=all;a++){let b=a&-a;sums[a]=sums[a^b]+xs[31-Math.clz32(b)]+H;}
let best=0,lb=0,vb=0,slack;
for(let [a,b,c] of masks){let t1=sums[a],t2=sums[b],w=sums[c]+11,lo=t1+2,hi=Math.min(2475,Math.floor((S-2-t2-2*w)/2),Math.floor((32*(2*S-2-t1-5*t2-2*w)-7*S)/32),Math.floor((16*(2*S-2-t1)-73*t2-39*w)/23));if(hi-lo>best){best=hi-lo;lb=lo;vb=hi;slack=[lo-t1,S-(2*hi+t2+2*w),64*S-(7*S+32*(hi+t1+5*t2+2*w)),32*S-(23*hi+16*t1+73*t2+39*w)];}}
if(!lb)return;if(k===2&&patterns.some(P=>overlap(xs[0],P[0])&&overlap(xs[1],P[1]))){excluded++;return;}if(slack[0]<2||slack[1]<2||slack[2]<64||slack[3]<32||2*vb>4950)throw Error("invalid");
let I=intensity(lb,vb);for(let x of xs)I=I*logs[x]/Q;total+=I;count++;for(let u=0;u<4;u++)mins[u]=Math.min(mins[u],slack[u]);minE=Math.min(minE,E);maxE=Math.max(maxE,E+k*H+1);maxp=Math.max(maxp,xs[k-1]+H);
}
rec([],0);console.log({k,initial,excluded,count,total:total.toString(),mins,minE,maxE,maxp});const receipts={2:[439,5,209,'1794440956027738623211','2,2,80,21047',5250,5901,4500],4:[86829,0,64173,'13816156261730882290352','2,2,80,20922',5250,5951,4500],6:[1540,0,1316,'53678326842700668532','2,2,8080,23997',5300,5901,3800]};if([initial,excluded,count,total.toString(),mins.join(','),minE,maxE,maxp].join('/')!==receipts[k].join('/'))throw Error('receipt mismatch');return total}
const total=bank(2,50)+bank(4,50)+bank(6,100);console.log(total.toString());if(total!==15664275544601321582095n)throw Error('total mismatch');
}
