"use strict";
// Exact receiver for the fixed-even signed lambda rough diagonal and the
// two positive same-Z0 lower bounds. The README identifies the common grid.
const J=96000,S=10n**20n,bi=BigInt;
const up=(a,b)=>(a+b-1n)/b, min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const RR=up(5n*S,12n*bi(J)**3n), OO=up(S,6n*bi(J)**3n);
let a0=[],a1=[],o0=[],o1=[],b0=S,b1=S;
for(let i=0;i<=999600;i++){
 if(i<=J){a0[i]=a1[i]=S}else{
 let aa=a0[i-J-1]*bi(J)/bi(i-1),ab=a0[i-J]*bi(J)/bi(i),
     ba=up(a1[i-J-1]*bi(J),bi(i-1)),bb=up(a1[i-J]*bi(J),bi(i));
 a0[i]=max(0n,a0[i-1]-up(ba+bb,2n*bi(J))-RR);
 a1[i]=min(S,a1[i-1]-(aa+ab)/(2n*bi(J))+RR);
 }
 if(i<J){o0[i]=o1[i]=0n}else{
 if(i>2*J){b0=max(S,b0+(o0[i-J-1]+o0[i-J])/(2n*bi(J))-OO);
 b1+=up(o1[i-J-1]+o1[i-J],2n*bi(J))+OO;}
 o0[i]=b0*bi(J)/bi(i);o1[i]=min(S,up(b1*bi(J),bi(i)));
 }
}
const f=j=>max(0n,o0[j]-up(a1[j-J]*bi(J),bi(j)));
const F=j=>min(S,o1[j]+up(a1[j-J]*bi(J),bi(j)));
const T=10n**30n;
const j=(x)=>Number(x*BigInt(J)/48000n);
const xl=340300n, yr=329550n, tiny=20n;
if(xl+tiny+2n*(yr+tiny)>=1000000n||2n*(499800n+tiny)>=1000000n
  ||499640n+tiny>=499800n)throw Error("physical margin");
const jl=j(xl), jr=j(yr), jj=j(499800n),jp=j(499640n);
if(jl!==680600||jr!==659100||jj!==999600||jp!==999280)throw Error("dyadic indices");
const FL=F(jl),FR=F(jr),fl=f(jl),fr=f(jr),Fb=F(jj),fb=f(jj),FP=F(jp);
const width=up(((FL-fl)*FR+FL*(FR-fr))*1000000n*T,2n*48n**2n*S**2n);
const pair=(fb**2n-(Fb-fb)**2n)*1000000n*T/(48n**2n*S**2n);
const rate=up(FP*1000n*T,48n*S);
const IZ=3211815197973306753877877816268n;
const pre=up(rate*(T+IZ),T);
const both=(pair-width)/2n-pre;
const odd=both-rate;
const receipts={inds:[jl,jr,jj,jp],rows:[FL,FR,fl,fr,Fb,fb,FP].map(String),width:String(width),pair:String(pair),rate:String(rate),pre:String(pre),both:String(both),odd:String(odd),scale:"1e30"};
const expected={inds:[680600,659100,999600,999280],rows:["56146159778772008490","56146375515980792516","56145736779809630449","56145519601566042828","56145948367694983392","56145948346000173801","56145948367720872308"],width:"1558293534549432228975513619",pair:"136821506756585054326791328260957",rate:"11697072576608515064166666666667",pre:"49265908049956530206273374887039",both:"19144066181568722241007801486630",odd:"7446993604960207176841134819963",scale:"1e30"};
if(JSON.stringify(receipts)!==JSON.stringify(expected))throw Error("directed receipts");
if(typeof console!=="undefined")console.log(JSON.stringify(receipts)); receipts;