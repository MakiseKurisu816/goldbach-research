"use strict";
const S=10n**32n, N=4096, n=BigInt(N), den=3n*n;
const fl=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b), ce=(a,b)=>-fl(-a,b);
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]], sub=(a,b)=>plus(a,neg(b));
const rat=(a,b)=>[fl(a*S,b),ce(a*S,b)];
const scale=(p,q,a)=>p>=0n?[fl(p*a[0],q),ce(p*a[1],q)]:neg(scale(-p,q,a));
// 0<=z=(a-b)/(a+b)<=1/3. Positive atanh logarithm series with interval remainder.
function core(a,b){const z=rat(a-b,a+b),z2=[fl(z[0]*z[0],S),ce(z[1]*z[1],S)];let h=z.slice(), ans=[0n,0n];for(let j=0;j<40;j++){ans=plus(ans,scale(1n,BigInt(2*j+1),h));h=[fl(h[0]*z2[0],S),ce(h[1]*z2[1],S)];}return [2n*ans[0],2n*(ans[1]+ce(h[1]*S,81n*(S-z2[1])))];}
const LOG2=core(2n,1n);
function log(a,b){if(a<b)return neg(log(b,a));let k=0n;while(a>2n*b){b*=2n;k++}return plus(scale(k,1n,LOG2),core(a,b));}
const LOG32=log(3n,2n);
function capCDF(i){
 if(!i)return [0n,0n];let x=BigInt(i),d=den, d2=d*d,U;
 if(6n*x<=d){
  U=plus(rat(3n*x,4n*d),rat(x*x,2n*d2));
  U=plus(U,scale(2n*d*x-x*x,2n*d2,log(d-2n*x,4n*x)));
  U=plus(U,scale(1n,2n,log(d,d-2n*x)));
 }else{
  U=plus(rat(3n*x,4n*d),rat(-x*x,4n*d2));
  U=plus(U,scale(1n,8n,log(d,d-2n*x)));U=plus(U,rat(1n,48n)); U=plus(U,scale(3n,8n,LOG32));
 }
 return scale(12n,1n,U);
}
// Primitive for all rows and for the two-mark branch, for x<=1/8.
const OLD=capCDF;function NEW(x,l){const d=den,d2=d*d;const C=scale;if(l){return scale(12n,1n,[rat(x,3n*d),rat(-4n*x*x,3n*d2),C(x,d,LOG32),C(d-4n*x,4n*d,log(d,d-4n*x)),C(-(d-2n*x),2n*d,log(d,d-2n*x))].reduce(plus));}return scale(12n,1n,[rat(x,d),rat(-3n*x*x,2n*d2),C(4n*d*x-x*x,2n*d2,LOG32),C(d-4n*x,4n*d,log(d,d-4n*x)),C(-3n*d+8n*x,8n*d,log(d,d-2n*x))].reduce(plus));}
const fi=3*N/8,cut=den/8n, shift=sub(NEW(cut,false),OLD(fi));function Kcdf(i,l){let x=BigInt(i);if(x*8n<=den)return NEW(x,l);return l?NEW(cut,true):plus(OLD(i),shift)}
const rows=[];let prev=[0n,0n],Ksum=0n;
let pl=[0n,0n];for(let i=1;i<=N;i++){const j=BigInt(i),q=Kcdf(i,false),cl=Kcdf(i,true),cin=sub(cl,pl),cout=sub(sub(q,prev),cin);
const dec=i<=fi?6n*n-16n*j+8n:0n, FT=9n*(2n*n-2n*j+1n); if(dec>0n){rows.push({c:cin[1],f:dec})} rows.push({c:cout[1],f:FT-dec}); Ksum+=(dec>0n?cin[1]:0n)+cout[1];prev=q;pl=cl;}
if(rows.some(e=>e.c<0n||e.f<=0n))throw Error("nonpositive row");
// Compare two oriented physical upper bounds in each pair of cells.
rows.sort((a,b)=>a.c*b.f<b.c*a.f?-1:a.c*b.f>b.c*a.f?1:0);
let suffix=9n*n*n,net=0n;for(let {c,f} of rows){suffix-=f;net+=c*(f+2n*suffix);}if(suffix!==0n)throw Error("ordinary mass");
const out=10n**15n, up=ce(net*out,9n*S*n*n), oneside=ce(Ksum*out,S);
if(up!==4225631964914710n || oneside!==5447957867091708n) throw Error("check");
console.log("grid",N,"one-sided upper",String(oneside),"two-sided upper",String(up),"per 1e15");
