"use strict";
// Exact directed four-mark ordinary even high positive/negative masses.
// All Number operations are small integer arithmetic; large sums BigInt.
const N=128,m=N*16,S=30_000_000,JS=100_000_000,KS=500_000,T=32,imax=(T+5)*m;
function ceil(a,b){if(!(Number.isSafeInteger(a)&&Number.isSafeInteger(b)&&a>=0&&b>0&&a+b<Number.MAX_SAFE_INTEGER))throw Error("unsafe "+a+" "+b);let q=Math.floor(a/b);if(q*b<a)q++;if((q-1)*b>=a)q--;return q}
const E=new Float64Array(imax+1),O3=E.slice();
for(let i=2*m+1;i<=imax;i++){let j=i-m;E[i]=E[i-1]+ceil(S+O3[j],j-1);O3[i]=O3[i-1]+ceil(E[j],j-1)}
const mul=(a,b)=>ceil(a*b,S);
function den(arr,l,h,start,cap){if(h<=start*N)return 0;l=Math.max(l,start*N);return Math.min(cap,ceil(arr[h*m/N]*N,l))}
function odd(l,h){let p1=ceil(S*N,l),o3=den(O3,l,h,3,S);return [p1,o3,Math.min(S,p1+o3)]}
const H=2*N,Acount=3*N,JP=new Uint32Array(H*Acount),JN=JP.slice();
const xbins=[];for(let x=N;x<T*N;){let y=x+(x<8*N?1:4);xbins.push([x,y]);x=y}
const tailP=ceil(S*284*284,1000*1000),tailN=Number((BigInt(S)*288625n**2n+999999999999n)/1000000000000n);
const Ccount=8*N,Wtabs=[];
for(let C=N;C<Ccount;C++){let w=new Uint32Array(xbins.length),B=BigInt(JS)*BigInt(N)**2n;for(let k=0;k<xbins.length;k++){let [x,y]=xbins[k],U=BigInt(2*x+C),V=BigInt(2*y+C),D=2n*U**2n*V**2n;{let xq=(B*(V**2n-U**2n)+D-1n)/D;if(xq<0n||xq>=2n**32n)throw Error('integral unsafe');w[k]=Number(xq)}}Wtabs[C]=w;}
let maxP=0,maxN=0;
for(let h=0;h<H;h++){
 const pp=xbins.map(([x,y])=>{let l=x+2*h,r=y+2*(h+1);
 let e1=den(E,x,y,2,284*S/1000),e2=den(E,l,r,2,284*S/1000),[a,b,c]=odd(x,y),[d,f,g]=odd(l,r);
 return [mul(e1,e2),Math.min(mul(c,g),mul(b,g)+mul(a,f))]});
 for(let ai=0;ai<Acount;ai++){let C=N+ai+2*h,B0=2*T*N+C;
 let p=mul(tailP,ceil(JS*N*N,2*B0*B0)),n=mul(tailN,ceil(JS*N*N,2*B0*B0));
 for(let k=0;k<xbins.length;k++){let [x,y]=xbins[k],[a,b]=pp[k],U=2*x+C,V=2*y+C;
 let w=Wtabs[C][k];
 p+=mul(a,w);n+=mul(b,w);}
 if(![p,n].every(Number.isSafeInteger)||p>=2**32||n>=2**32)throw Error("J unsafe");
 JP[h*Acount+ai]=p;JN[h*Acount+ai]=n;maxP=Math.max(maxP,p);maxN=Math.max(maxN,n);}
}
const q4=t=>t>0?t*t*t*t:0;
function primitive(q,u,v,s){let t=q+(u+v+s)/2;return q4(t)-q4(t-u)-q4(t-v)-q4(t-s)+q4(t-u-v)+q4(t-u-s)+q4(t-v-s)-q4(t-u-v-s)}
let SumP=0n,SumN=0n,cells=0,markBoxes=0;
for(let k=0;k<N;k++)for(let j=0;j<=k;j++)for(let i=0;i<=j;i++){
 let ai=i+j+k,u=4*i+2,v=4*j+2,s=4*k+2,r=2*N+3,de=96*u*v*s,lim=Math.min(H,Math.ceil((N+i+j+k+3)/2)),p=0,n=0;
 for(let h=0;h<lim;h++){
 let lo=4*h,hi=lo+4;
 let w=primitive(hi+r,u,v,s)-primitive(lo+r,u,v,s)-primitive(hi-r,u,v,s)+primitive(lo-r,u,v,s);
 if(!Number.isSafeInteger(w)||w<0||w>de)throw Error("kernel "+[i,j,k,h,w,de]);
 let a=ceil(KS*w,de);p+=a*JP[h*Acount+ai];n+=a*JN[h*Acount+ai];cells++;
 }
 if(![p,n].every(Number.isSafeInteger))throw Error("cell sum unsafe");
 let rep=i===k?1:i===j||j===k?3:6;SumP+=BigInt(rep)*BigInt(p);SumN+=BigInt(rep)*BigInt(n);markBoxes++;
}
const P=10n**24n,up=(a,b)=>(a+b-1n)/b,denom=6n*BigInt(N)**4n*BigInt(JS)*BigInt(KS),rawP=up(96n*SumP*P,denom),mn=up(96n*SumN*P,denom);
const p2=52961027786557285501311n,p4=44455133272132143324952n,n4=60744611093552095664450n,n6=39215545509305544458882n;
// Low mass upper and lower receipts from immutable verify-lower.js
const p2Lower=52961027786557285501108n,p4Lower=44455133272120143603904n;
const delta=n4+n6-p2Lower-p4Lower,mp=rawP<mn+delta?rawP:mn+delta;
const K2=up(P,3n),Klo=1514077312076892125172553n,K4p=Klo-P/3n,K4n=358145320363408854691664n,K6=1620469442043629351497163n,Kpos=3787554936157943354081543n,Kn=4951963810952088902295457n;
const bill=(k,i)=>up(k*i,P);
const pos=bill(K2,p2+2n*p4+2n*mp)+bill(K4p,p4+2n*mp)+bill(Kpos,mp);
const neg=bill(K4n,n4+2n*n6+2n*mn)+bill(K6,n6+2n*mn)+bill(Kn,mn);
const adverse=2n*(bill(K4n,p2+p4+mp)+bill(Klo,n6+mn)+bill(K6+Kn,mp));
const total=36n*P+pos+neg,goal=36n*P-adverse;
const out={N,maxP,maxN,tailP,tailN,xbins:xbins.length,markBoxes,cells,SumP,SumN,rawP,mp,mn,delta,pos,neg,adverse,total,goal,gap:total-goal};
const expected={N:128,maxP:97804,maxN:65948,tailP:2419680,tailN:2499132,xbins:1664,markBoxes:357760,cells:57599360,SumP:4054783091992317060n,SumN:1864216540255392011n,rawP:4833678116789242100716n,mp:4766314837506817781922n,mn:2222319293326606763602n,delta:2543995544180211018320n,pos:132266379984370515782784n,neg:133191791808713931313001n,adverse:261325185312442288495850n,total:36265458171793084447095785n,goal:35738674814687557711504150n,gap:526783357105526735591635n};
for(const k in expected)if(out[k]!==expected[k])throw Error("receipt "+k);
console.log(JSON.stringify(out,(k,v)=>typeof v==="bigint"?String(v):v));
