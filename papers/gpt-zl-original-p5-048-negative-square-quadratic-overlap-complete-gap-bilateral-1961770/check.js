
"use strict";
// GPT and ZL. Directed true sorted rank-three/four intensity of the original quadratic overlap gap.
const T=10n**24n,E=1000000n,D=249980n,eta=5n,b=48000,B=249985;
const ce=(n,d)=>(n+d-1n)/d,pos=n=>n>0n?n:0n,small=(a,b)=>a<b?a:b,big=(a,b)=>a>b?a:b;
const den=5n*D*D,C0=den+2n*eta*eta,cl=[],cu=[];
function poly(x){return x>=D?0n:(D-x)*(5n*D-2n*x);}
function chiLo(x){if(x>=B)return 0n;if(cl[x]===undefined)cl[x]=T*poly(BigInt(x)+eta)/C0;return cl[x];}
function chiUp(x){if(x>=B)return 0n;if(cu[x]===undefined)cu[x]=small(T,ce(T*poly(BigInt(x)-eta),den));return cu[x];}
function submask(r){
 let q=[];
 for(let m=1;m<1<<r;m++){
  let s=Array.from({length:r},(_,k)=>k).filter(k=>(m>>k)&1);
  q.push([s,s.length&1]);
 }return q;
}
function director(r,h){
 const lg=Array(r),ug=Array(r),co=submask(r),one=BigInt(h)**BigInt(r-1)*E;
 let ans=0n,seen=0,kept=0,capped=0,ms=0n;
 function score(){
  seen++;
  let al=T,au=T;
  for(const [s,odd] of co){
   let l=0,u=0;
   for(const i of s){l+=lg[i];u+=ug[i];}
   if(l>=B)continue;
   const L=chiLo(u),U=chiUp(l);
   if(odd){al-=U;au-=L;}else{al+=L;au+=U;}
  }
  const abs=big(0n,big(al,-au));if(!abs)return;
  let z=abs*abs/T,den=1n,sumL2=0n;
  for(let i=0;i<r;i++){
   den*=BigInt(ug[i]);if(r===3)sumL2+=BigInt(lg[i])**2n;
  }
  if(r===3)z=pos(z-ce(133n*60n*T*den*pos(E*E-2n*sumL2),100n*E**5n));
  if(!z)return;
  if(z>T){z=T;capped++;}
  if(z>ms)ms=z;
  const lo=z*one/den;
  if(lo>0n){ans+=lo;kept++;}
 }
 function dfs(i,last,ss,SS){
  if(i===r-1){const l=1000000-SS,u=1000000-ss;if(l<last)throw Error("nonordered terminal");lg[i]=l;ug[i]=u;score();return;}
  for(let v=last;SS+(r-i)*(v+h)<=1000000;v+=h){lg[i]=v;ug[i]=v+h;dfs(i+1,v+h,ss+v,SS+v+h);}
 }
 dfs(0,b,0,0);
 return [ans,seen,kept,capped,ms];
}
const a=director(3,500),d=director(4,1250);
console.log(JSON.stringify({rank3:a.map(String),rank4:d.map(String),sum:String(a[0]+d[0])}));
const gap=104857339980863800000000n,tau=9000000000000000000n;
const Db=BigInt(b),dt=2649n;
// Sharp terminal bound: 2/b² times the square of the true short-label tail mass.
const term=ce(T*2n*E*E*(565000n*(3n*D+2n*dt)*E*dt**2n)**2n,
              Db**2n*(Db*5n*D*D*2n*E*E)**2n);
if(term>=tau)throw Error("true terminal bound");
const one=gap*(a[0]+d[0])/T-tau,paired=2n*one;
const diff128=paired*10000n/16384n,diff133=paired*10000n/17689n;
const fin128=189273115136925131803971451n+100n*diff128,
      fin133=190712826855213537131248175n+100n*diff133;
const exact=["319538371746793516956279","141440821584393560792314","460979193331187077748593",
 "48328051999232625975666","96656103998465251951332","58994204100625764130451","54641926620196309543406",
 "195172535546987708217016551","196177019517233168085588775"];
const receipts=[a[0],d[0],a[0]+d[0],one,paired,diff128,diff133,fin128,fin133].map(String);
if(JSON.stringify(receipts)!==JSON.stringify(exact)||a[1]!==243675||a[2]!==214545||d[1]!==1837511||d[2]!==1791722)throw Error("directed receipt mismatch");
console.log(JSON.stringify({term:String(term),receipts}));
