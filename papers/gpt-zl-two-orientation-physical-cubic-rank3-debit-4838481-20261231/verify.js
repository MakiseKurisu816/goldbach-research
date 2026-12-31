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
const rows=[];let prev=[0n,0n],Ksum=0n;
for(let i=1;i<=N;i++){const q=capCDF(i),c=q[1]-prev[0],f=2n*n-2n*BigInt(i)+1n;if(c<=0n||f<=0n)throw Error("empty cell");rows.push({c,f});Ksum+=c;prev=q;}
rows.sort((a,b)=>a.c*b.f<b.c*a.f?-1:a.c*b.f>b.c*a.f?1:0);
let suffix=n*n,net=0n;for(let {c,f} of rows){suffix-=f;net+=c*(f+2n*suffix);}if(suffix!==0n)throw Error("ordinary mass");
const out=10n**15n, up=ce(net*out,S*n*n), oneside=ce(Ksum*out,S);
console.log("grid",N,"one-sided upper",String(oneside),"two-sided upper",String(up),"per 1e15");
if(up!==4838481576673387n||oneside!==6389178086155571n)throw Error("receipt mismatch");
