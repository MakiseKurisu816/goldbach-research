'use strict';
// Directed five macro bank, actual sorted distinct bins, no floating quadrature.
// Floating values merely select one legal partition per disjoint box; exact margins and downward BigInt receipts prove the bound.
function ordinaryBins(){
const S=10000,H=50,MAX=4500,Q=10n**24n,Sn=10000n,Hn=50n;
const logs={};for(let i=H;i<MAX;i+=H){let I=BigInt(i),acc=0n;for(let p of [1n,3n,5n,7n])acc+=2n*Q*Hn**p/(p*(2n*I+Hn)**p);logs[i]=acc;}
const masks=[];for(let a=1;a<31;a++)for(let b=1;b<31;b++)if(!(a&b)&&(a|b)!==31)masks.push([a,b,31^(a|b)]);
let count=0,floor=0n,mins=[Infinity,Infinity,Infinity,Infinity],minE=Infinity,maxE=0,maxp=0;
for(let i=50;i<MAX;i+=H)for(let j=i+H;j<MAX;j+=H)for(let k=j+H;k<MAX;k+=H)for(let l=k+H;l<MAX;l+=H)for(let m=l+H;m<MAX;m+=H){let E=i+j+k+l+m;if(E<5250||E+250+11>6000)continue;
let xs=[i,j,k,l,m],sums=[0];for(let a=1;a<32;a++){let b=a&-a;sums[a]=sums[a^b]+xs[31-Math.clz32(b)]+H;}
let best=0,lb=0,vb=0,slack;
for(let [a,b,c] of masks){let t1=sums[a],t2=sums[b],w=sums[c]+11,lo=t1+2,hi=Math.min(2475,Math.floor((S-2-t2-2*w)/2),Math.floor((32*(2*S-2-t1-5*t2-2*w)-7*S)/32),Math.floor((16*(2*S-2-t1)-73*t2-39*w)/23));if(hi<=lo)continue;let x=lo/S,y=hi/S;let I=(y-x)*6*(.495-.0001-y)+(y*y-x*x)-(y-x)-Math.log((1-y)/(1-x));if(I>best){best=I;lb=lo;vb=hi;slack=[lo-t1,S-(2*hi+t2+2*w),64*S-(7*S+32*(hi+t1+5*t2+2*w)),32*S-(23*hi+16*t1+73*t2+39*w)];}}
if(!lb)continue;
if(slack[0]<2||slack[1]<2||slack[2]<64||slack[3]<32||2*vb>4950)throw Error("invalid");
let x=BigInt(lb),y=BigInt(vb),I=Q*6n*(y-x)*(4950n-1n-y)/Sn**2n+Q*3n*(y**2n-x**2n)/(2n*Sn**2n);for(let p=3n;p<=5n;p++)I+=Q*(y**p-x**p)/(p*Sn**p);for(let x of xs)I=I*logs[x]/Q;floor+=I;count++;for(let u=0;u<4;u++)mins[u]=Math.min(mins[u],slack[u]);minE=Math.min(minE,E);maxE=Math.max(maxE,E+250+1);maxp=Math.max(maxp,m+50);
}
console.log(count,floor.toString(),mins,minE,maxE,maxp); if(count!==313262 || floor!==37295857768682719471542n || mins.join(',')!=='2,2,80,20922' || minE!==5250 || maxE!==5951 || maxp!==4350) throw Error('receipt mismatch');
return floor;
}
function extraSmallBins(){
const S=10000,H=50,MAX=4500,Q=10n**24n,Sn=10000n,Hn=50n;
const bins=[[20,30],[30,40],[40,50],...Array.from({length:89},(_,k)=>[50+k*50,100+k*50])];const logs={};for(let [i,j] of bins){let I=BigInt(i),Hn=BigInt(j-i),acc=0n;for(let p of [1n,3n,5n,7n])acc+=2n*Q*Hn**p/(p*BigInt(i+j)**p);logs[i]=acc;}
const masks=[];for(let a=1;a<31;a++)for(let b=1;b<31;b++)if(!(a&b)&&(a|b)!==31)masks.push([a,b,31^(a|b)]);
let count=0,floor=0n,mins=[Infinity,Infinity,Infinity,Infinity],minE=Infinity,maxE=0,maxp=0;
for(let i=0;i<3;i++)for(let j=i+1;j<bins.length;j++)for(let k=j+1;k<bins.length;k++)for(let l=k+1;l<bins.length;l++)for(let m=l+1;m<bins.length;m++){let is=[i,j,k,l,m],xs=is.map(k=>bins[k][0]),ys=is.map(k=>bins[k][1]),E=xs.reduce((a,b)=>a+b,0),upper=ys.reduce((a,b)=>a+b,0);if(E<5250||upper+11>6000)continue;let sums=[0];for(let a=1;a<32;a++){let b=a&-a;sums[a]=sums[a^b]+ys[31-Math.clz32(b)];}
let best=0,lb=0,vb=0,slack;
for(let [a,b,c] of masks){let t1=sums[a],t2=sums[b],w=sums[c]+11,lo=t1+2,hi=Math.min(2475,Math.floor((S-2-t2-2*w)/2),Math.floor((32*(2*S-2-t1-5*t2-2*w)-7*S)/32),Math.floor((16*(2*S-2-t1)-73*t2-39*w)/23));if(hi<=lo)continue;let x=lo/S,y=hi/S;let I=(y-x)*6*(.495-.0001-y)+(y*y-x*x)-(y-x)-Math.log((1-y)/(1-x));if(I>best){best=I;lb=lo;vb=hi;slack=[lo-t1,S-(2*hi+t2+2*w),64*S-(7*S+32*(hi+t1+5*t2+2*w)),32*S-(23*hi+16*t1+73*t2+39*w)];}}
if(!lb)continue;
if(slack[0]<2||slack[1]<2||slack[2]<64||slack[3]<32||2*vb>4950)throw Error("invalid");
let x=BigInt(lb),y=BigInt(vb),I=Q*6n*(y-x)*(4950n-1n-y)/Sn**2n+Q*3n*(y**2n-x**2n)/(2n*Sn**2n);for(let p=3n;p<=5n;p++)I+=Q*(y**p-x**p)/(p*Sn**p);for(let x of xs)I=I*logs[x]/Q;floor+=I;count++;for(let u=0;u<4;u++)mins[u]=Math.min(mins[u],slack[u]);minE=Math.min(minE,E);maxE=Math.max(maxE,upper+1);maxp=Math.max(maxp,ys[4]);
}
console.log(count,floor.toString(),mins,minE,maxE,maxp); if(count!==196983 || floor!==41109908834582794764795n || mins.join(',')!=='2,2,80,20837' || minE!==5250 || maxE!==5951 || maxp!==4500) throw Error('receipt mismatch');
return floor;
}
const total=ordinaryBins()+extraSmallBins(); console.log('total',total.toString());if(total!==78405766603265514236337n)throw Error('combined receipt mismatch');
