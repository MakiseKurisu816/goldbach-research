// Directed reverse six-atom barrier through selected cap .597.
"use strict";
const l=82,h=401,G=1000n,S=10n**15n,Tnum=146n,Tden=5n;
const fact=n=>{let z=1n;while(n>1)z*=BigInt(n--);return z},ceil=(a,b)=>a<=0n?0n:(a+b-1n)/b,assert=(x,m)=>{if(!x)throw Error(m)};
const cache=new Map();
function F(k,a,b){const key=k+":"+a+":"+b; if(cache.has(key))return cache.get(key);
 if(k===1)return a<=h&&b>=l?S:0n;
 let ts=[];for(let i=0;i<=k;i++)ts.push([k*l+i*(h-l),(-1n)**BigInt(i)*fact(k)/(fact(i)*fact(k-i))]);
 let den=fact(k-1)*1000n**BigInt(k-1),val=(x,y=1)=>ts.reduce((s,[z,c])=>s+c*BigInt(Math.max(0,x-z*y))**BigInt(k-1),0n);
 let mx=0n;
 if(k<=3){
  let pts=[a,b,...ts.map(t=>t[0]).filter(x=>a<x&&x<b)].sort((a,b)=>a-b);
  for(let i=0;i<pts.length;i++){
   let z=ceil(S*val(pts[i]),den);if(z>mx)mx=z;
   if(k===3&&i+1<pts.length){let x2=pts[i]+pts[i+1],A=0,B=0;for(let [u,c]of ts)if(2*u<x2){A+=Number(c);B-=Number(c)*u}
    if(A<0){let n=B,d=-A;if(n>pts[i]*d&&n<pts[i+1]*d){let w=ceil(S*val(n,d),den*BigInt(d)**2n);if(w>mx)mx=w}}
   }
  }
 }else{let z=ts.reduce((s,[u,c])=>s+c*BigInt(Math.max(0,(c>0n?b:a)-u))**BigInt(k-1),0n);mx=ceil(S*z,den)}
 cache.set(key,mx);return mx;
}
let cells=0,max3=0n,den3=Tden*G**3n*S**3n*72n;
for(let i=l;i<=836;i++)for(let j=l;j<=918-i;j++){
 let za=Math.max(l,998-i-j),zb=Math.min(836,1000-i-j);if(za>zb)continue;cells++;
 let lo=[i,j,za],hi=[i+1,j+1,zb],v=lo.map((a,k)=>Array.from({length:7},(_,s)=>s?F(s,a,hi[k]):0n));let z=0n,C=72n;
 for(let a=1;a<5;a++)for(let b=1;b<6-a;b++){let c=6-a-b;z+=C/BigInt(a*b*c)*v[0][a]*v[1][b]*v[2][c];}
 let num=Tnum*720n*BigInt(hi[0]*hi[1]*hi[2])*z;assert(num<=den3,"rank3");if(num>max3)max3=num;
}
assert(cells===285390,"rank3 grid cells");
let max5n=0n,max5d=1n;
for(let r=1;r<5;r++)for(let i=Math.max(r*2*l,1000-(5-r)*2*l);i<=1000-(5-r)*l;i++){
 let hi=Math.min(i+1,1000-(5-r)*l),lo=i;
 let num=360n*Tnum*BigInt(hi)**BigInt(r)*BigInt(1000-lo)**BigInt(5-r)*BigInt(hi-2*l*r);
 let den=Tden*1000n**6n*BigInt(r)**BigInt(r)*BigInt(5-r)**BigInt(5-r);
 assert(num<=den,"rank5");if(num*max5d>max5n*den){max5n=num;max5d=den}
}
let n5=360n*Tnum*BigInt(1000-10*l),d5=Tden*5n**5n*1000n;assert(n5<=d5,"rank5 all active");
if(n5*max5d>max5n*d5){max5n=n5;max5d=d5}
let Dnum=Tnum*(508n**5n-6n*189n**5n),Dden=Tden*1000n**5n;
assert(Dnum*1000000n>Dden*945621n&&Dnum<Dden,"prime decrement");
console.log({cells,rank3Max:String(max3),rank3Den:String(den3),ratio3:Number(max3)/Number(den3),rank5Max:String(max5n),rank5Den:String(max5d),ratio5:Number(max5n)/Number(max5d),primeDebitNum:String(Dnum),primeDebitDen:String(Dden),primeMass:1-Number(Dnum)/Number(Dden)});
