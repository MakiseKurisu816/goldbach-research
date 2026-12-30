"use strict";
const t=[0,48000,60000,72000,84000,96000,108000,120000,132000,144000,156000,168000,249980];
const u=[0,241609,295187,346140,394496,440282,483527,524259,562507,598299,631664,662632,861000];
const Q=1000000n,B=BigInt,A=861000n, up=(a,b)=>(a+b-1n)/b,S=10n**30n;
let last=null,energy=0n;
for(let i=1;i<t.length;i++){
 const dx=B(t[i]-t[i-1]),du=B(u[i]-u[i-1]);
 if(!(du>0n&&10n*du<51n*dx&&(!last||last[0]*dx>du*last[1])))throw Error('slope/concavity');
 last=[du,dx];energy+=up(du*du*S,dx*Q);
}
if(27n*A*A<=20n*Q*Q||320n*47n*4n<=241n**2n)throw Error('two-short quartic and prime atom');
let min=null,k=1,n=0;
for(let x=48000;x<249990;x+=10){
 while(k<t.length-1&&x>t[k])k++;
 const y=B(x+10), dx=B(t[k]-t[k-1]),du=B(u[k]-u[k-1]);
 let l=x>t.at(-1)?A:B(u[k-1])+du*B(x-t[k-1])/dx;
 l-=51n;
 if(l<=0n)throw Error('positive obstacle');
 const m=l*l*Q**3n-15n*y*y*(Q-y)**2n*(2n*Q-3n*y);
 if(m<=0n)throw Error('directed obstacle');
 if(!min||m<min[0])min=[m,x];n++;
}
if(n!==20199)throw Error("fixed count");
console.log(JSON.stringify({n,energy:String(energy),squaredMargin:String(min[0]),at:min[1]}));

const vp=283312527745586274296n,vn=1301840794428403588543n;
const ov=up(energy*vn+(902n*S/100n)*vp,10n**24n);
const ob=65988283683440536673471596987n+ov-84590934792810513914293045065n;
if(energy!==3216713530731352159063186142968n||ov!==6743127898561086709478487521n||ob!==-11859523210808890531342960557n)throw Error("high replacement exact ledger");
console.log(JSON.stringify({O_V_Lower:String(-ov),O_B_Upper:String(ob),PrimeCoefficient:"741321/1000000"}));
