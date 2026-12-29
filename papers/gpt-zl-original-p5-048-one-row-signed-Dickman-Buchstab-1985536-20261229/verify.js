"use strict";
const J=24000,M=10n**24n,DD=125*J/12,W=125*J;
const ceil=(a,b)=>(a+b-1n)/b;
const SCALE=10n**18n;
const L=new BigUint64Array(DD+1),U=new BigUint64Array(DD+1);
for(let i=0;i<=J;i++)L[i]=U[i]=SCALE;
const rhoErr=ceil(SCALE,2n*BigInt(J)**3n);
for(let i=J+1;i<=DD;i++){
 const a=BigInt(i-1),b=BigInt(i),den=2n*a*b;
 const o=i-J;
 const dHi=ceil(U[o-1]*b+U[o]*a,den),dLo=(L[o-1]*b+L[o]*a)/den;
 L[i]=L[i-1]<=dHi?0n:L[i-1]-dHi;
 U[i]=dLo<=rhoErr?U[i-1]:U[i-1]-dLo+rhoErr;
 if(U[i]<L[i])throw Error("Dickman directed enclosure");
}
let gLo=0n,gHi=0n;
for(let i=1;i<=1024;i++){gLo+=M/BigInt(i);gHi+=ceil(M,BigInt(i));}
let lLo=0n,lHi=0n;
for(let k=0;k<30;k++){
 let n=BigInt(2*k+1),d=n*3n**n;lLo+=2n*M/d;lHi+=ceil(2n*M,d);
}
lHi+=ceil(18n*M,8n*61n*3n**61n);
const m=1024n;
gLo-=10n*lHi+ceil(M,2n*m)+ceil(M,120n*m**4n);
gLo+=M/(12n*m*m);
gHi-=10n*lLo+M/(2n*m)+M/(120n*m**4n);
gHi+=ceil(M,12n*m*m)+ceil(M,252n*m**6n);
if(gLo<=0n||gHi>=M||gLo>gHi)throw Error("Euler gamma bracket");
function expM(x,K,direction){
 let pow=1n,den=1n,ans=M;
 for(let k=1;k<=K;k++){
   pow*=x;den*=M*BigInt(k);
   const up=direction===1,sg=(k%2===0)?1n:-1n;
   ans+=sg*((up===(sg===1n))?ceil(M*pow,den):M*pow/den);
 }
 return ans;
}
const eLo=expM(gHi,31,-1),eHi=expM(gLo,30,1);
const D=BigInt(2*W),fden=D**4n;
let trLo=0n,trHi=0n;
for(let i=0;i<=DD;i++){
 let s=BigInt(W-12*i),s2=s*s;
 const f=60n*s2*D*D-240n*s2*s2;
 let t=(i===0||i===DD)?1n:2n;
 trLo+=t*L[i]*f;trHi+=t*U[i]*f;
}
const z=2n*BigInt(J)*fden*SCALE;
const trapErr=ceil(M*15n*BigInt(DD),12n*BigInt(J)**3n);
const aLo=M*trLo/z-trapErr,aHi=ceil(M*trHi,z)+trapErr;
let fact=1n;for(let j=2n;j<=19n;j++)fact*=j;
const omegaErr=ceil(2n*M*U[DD-J],SCALE)+ceil(M,fact);
const sLo=aLo*eLo/M-omegaErr,sHi=ceil(aHi*eHi,M)+omegaErr;
const sqLo=(sLo-M)**2n/M,sqHi=ceil((sHi-M)**2n,M);
const out={J,DD,scale:String(M),rhoErr:String(rhoErr),rhoEndUpper:String(U[DD-J]),gLo:String(gLo),gHi:String(gHi),eLo:String(eLo),eHi:String(eHi),aLo:String(aLo),aHi:String(aHi),omegaErr:String(omegaErr),sLo:String(sLo),sHi:String(sHi),sqLo:String(sqLo),sqHi:String(sqHi)};
const expected={J:24000,DD:250000,scale:"1000000000000000000000000",rhoErr:"36169",rhoEndUpper:"8572575982",gLo:"577215664901532860602409",gHi:"577215664901532860607157",eLo:"561459483566885169823766",eHi:"561459483566885169826461",aLo:"3536383948379774498598196",aHi:"3536384063563329710475274",omegaErr:"17145151972220636",sLo:"1985536288206378520558199",sHi:"1985536387167581889667312",sqLo:"971281775371605986190310",sqHi:"971281970431329869166795"};
for(const [k,v] of Object.entries(expected))if(out[k]!==v)throw Error("receipt "+k);
console.log(JSON.stringify(out));