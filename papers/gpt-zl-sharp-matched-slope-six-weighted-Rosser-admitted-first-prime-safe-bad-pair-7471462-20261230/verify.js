'use strict';
const S=10n**30n, CD=(a,b)=>(a+b-1n)/b;
const R=(a,b)=>a*S/b, RU=(a,b)=>CD(a*S,b), ML=(a,b)=>a*b/S,MU=(a,b)=>CD(a*b,S);
const DL=(a,b)=>a*S/b,DU=(a,b)=>CD(a*S,b);
const cl=561459483549455679991050531884n,
      cu=561459483584315672776236460064n;
const D=R(570850n,1000000n), Db=R(499800n,1000000n);
const nz=1000n,nq=256n, ZD=3000000n*nz, Zd1=570850n*nz,step=68570n;
// z=570850/(3e6); z'=639420/(3e6)=.213140.
function ee(t){
   if(t<0n||t>S)throw Error('exponential domain');
   let lo=S,up=S,a=S,b=S;
   for(let i=1n;i<=34n;i++){a=a*t/(S*i);b=CD(b*t,S*i);lo+=a;up+=b;}
   return [lo,up+CD(b,34n)];
}
const GL=t=>6n*t-6n*MU(t,t)+2n*ML(t,ML(t,t)),
      GU=t=>6n*t-6n*ML(t,t)+2n*MU(t,MU(t,t)),
      FL=t=>{const a=6n*ML(t,ML(S-t,S-t)),b=693n*ML(t,3n*S/4n-t)/100n;return a>b?a:b;},
      FU=t=>{const a=6n*MU(t,MU(S-t,S-t)),b=CD(693n*MU(t,3n*S/4n-t),100n);return a>b?a:b;},
      gL=t=>DL(S-FU(t),t),gU=t=>DU(S-FL(t),t);
function lower(tL,tU){
 const qL=(D-tU)/2n,qU=CD(D-tL,2n),m=qL/2n;
 const rho=DU(S,ee(6n*m+18n*ML(m,m)-2n*MU(m,MU(m,m)))[0]);
 const n=ee(GL(qL))[0]-rho;
 if(n<=0n)throw Error('negative lower');
 return ML(gL(tU),ML(DL(cl,qU),n));
}
// F(t,v)=(D-t)(1-v)/2+t v. It is bilinear.
function qq(t,j){
 const w=t*(3n*j-nq)+D*(nq-j);
 return [w/(2n*nq),CD(w,2n*nq)];
}
function bad(tL,tU,j){
 const a=qq(tL,j),b=qq(tL,j+1n),c=qq(tU,j),e=qq(tU,j+1n);
 const qL=[a[0],b[0],c[0],e[0]].reduce((x,y)=>x<y?x:y);
 const qU=[a[1],b[1],c[1],e[1]].reduce((x,y)=>x>y?x:y);
 const d=Db-tU-qU;
 if(d<=0n)throw Error('nonpositive residual');
 // H(d)=2 exp(G(d/3))/d decreasing in d.
 const h=DU(2n*ee(GU(CD(d,3n)))[1],d);
 return MU(gU(tL),MU(tU-(D-tU)/2n,MU(gU(qL),h)));
}
let C=0n,J=0n;
for(let i=0n;i<nz;i++){
 const a=Zd1+i*step,b=a+step,tL=R(a,ZD),tU=RU(b,ZD);
 C+=lower(tL,tU)*step/ZD;
 for(let j=0n;j<nq;j++)J+=CD(bad(tL,tU,j)*step,ZD*nq);
}
const Kold=7617191336247359674293167683610n, K=Kold-C+J;
const km=3470451949765296265504977164801n,
p6=103895121666362766058500000000n, d6=698591075200000000000000000n,
I6L=-204973402618804243680852322703n,I6U=-204973402618804243680852309186n;
const seam=MU(K,d6),debit=MU(K-km,p6)+seam;
const lower6=-MU(K,-I6L)-debit, upper6=-ML(km,-I6U)+debit;
const r={lead:C,bad:J,K,lower6,upper6,seam,margin:Kold-K,cells:nz*nq};
const exact={lead:'158697871698114447142486391367',bad:'12968643819851821498580582294',K:'7471462108369097048649261874537',lower6:'-1952355944853975849055009842652',upper6:'-290445410804359374917978087379',seam:'5219496747601626425669034561',margin:'145729227878262625643905809073',cells:'256000'};
for (const [k,v] of Object.entries(exact)) if (r[k].toString()!==v) throw Error(k+': '+r[k]);
if(!(K<Kold && upper6<0)) throw Error('missing certified improvements');
console.log(JSON.stringify(Object.fromEntries(Object.entries(r).map(([k,v])=>[k,v.toString()])),null,2));
