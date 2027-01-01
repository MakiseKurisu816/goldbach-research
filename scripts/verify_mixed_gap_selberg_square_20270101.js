// Directed Buchstab and Selberg-square constants on four genuine mixed slabs.
"use strict";
const B=100000n,C=10n**15n;
const cases=[
 {name:"first existing floors",R:24895n,y:7000n,Gfloor:255642,Gceil:255643,first:617285,last:1328571,Gmin:255833n,abs:4499n,target:3138n},
 {name:"second existing floors",R:24345n,y:6600n,Gfloor:268863,Gceil:268864,first:677424,last:1415151,Gmin:263250n,abs:5019n,target:3234n},
 {name:"first adjusted floors",R:24930n,y:7150n,Gfloor:248671,Gceil:248672,first:601258,last:1298601,Gmin:251924n,abs:4239n,target:3119n},
 {name:"second adjusted floors",R:24380n,y:6680n,Gfloor:264970,Gceil:264971,first:667065,last:1397005,Gmin:261066n,abs:4862n,target:3222n}
];
const ceil=(a,b)=>(a+b-1n)/b,assert=(p,m)=>{if(!p)throw Error(m)};
for(const d of cases){d.gl=0n;d.gu=0n;d.mn=10n**30n;d.mx=0n;
 assert(d.Gfloor===Number(B*(d.R-d.y)/d.y)&&d.Gceil===Number(ceil(B*(d.R-d.y),d.y)),"G indices");
 assert(d.first===Number(B*(100000n-2n*d.R-d.y)/d.y)&&d.last===Number(B*(100000n-d.y)/d.y),"residual indices");
 assert(d.R**3n*100n<=d.abs*d.y**3n,"abs Euler");
}
const cap=100002,lo=Array(cap).fill(0n),hi=Array(cap).fill(0n);let ls=0n,us=0n;
const end=Math.max(...cases.map(d=>d.last));
for(let i=0;i<=end;i++){
 const j=BigInt(i)+B;let l,u;
 if(i<100000){l=B*C/(j+1n);u=ceil(B*C,j);}
 else{if(i>=100001)ls+=lo[(i-100001)%cap];us+=hi[(i-100000)%cap];l=(B*C+ls)/(j+1n);u=ceil(B*C+us,j);}
 lo[i%cap]=l;hi[i%cap]=u;
 for(const d of cases){
 if(i<d.Gfloor)d.gl+=l;if(i<d.Gceil)d.gu+=u;
 if(i>=d.first&&i<=d.last){if(l<d.mn)d.mn=l;if(u>d.mx)d.mx=u;}
 }
}
for(const d of cases){
 let Glo=B*C+d.gl,Ghi=B*C+d.gu, Gden=B*C;
 assert(Glo*100000n>=d.Gmin*Gden,"G lower");
 // all four residual intervals have |omega-.5614595|<.0000029
 assert(d.mn>=561456600000000n&&d.mx<=561462400000000n,"omega interval");
 const a=5614595n,b=10000000n,er=29n,ed=10000000n;
 // upper center / (y Gmin) + err * abs / y.
 let n1=a*100000n*100000n, d1=b*d.y*d.Gmin;
 let n2=er*d.abs*100000n,d2=ed*100n*d.y;
 let num=n1*d2+n2*d1,den=d1*d2;
 assert(num*1000n<d.target*den,"prime upper");
 console.log(d.name,{Glo:String(Glo),Ghi:String(Ghi),Gden:String(Gden),omegaLo:String(d.mn),omegaHi:String(d.mx),upper:Number(num)/Number(den),target:Number(d.target)/1000})
}
