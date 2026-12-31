"use strict";
// Directed fixed-point verification; 10^-42 scaled units.
const Q=10n**42n,Z=48n*Q/1000n,Half=Q/2n,K=3391366285n*Q/1000000000n;
const ceil=(n,d)=>(n+d-1n)/d, mul=(a,b)=>ceil(a*b,Q);
const fac=n=>n>1?BigInt(n)*fac(n-1):1n;
function fmt(x){const t=x.toString().padStart(43,"0");return t.slice(0,-42)+"."+t.slice(-42)}
const J=10000n, end=Number(11n*J+2n), w=new Array(end);
for(let i=Number(J);i<=2*Number(J);i++)w[i]=Q; // w upper for F(v)=v omega(v)
for(let i=2*Number(J);i<end-1;i++){
 // F nondecreasing; contribution interval length 1/J, F((i+1)/J-1) known.
 w[i+1]=w[i]+ceil(w[i-Number(J)+1],BigInt(i)-J);
}
const ks=["0.000006877218406327264294999004864500565716","0.000000006950640716384648623753567930271491","0.000000000006950588593109328613985122973122"].map(x=>BigInt(x.replace(".","")));
for(const [idx,d] of [Q/1000n,Q/1000000n,Q/1000000000n].entries()){
 const lower=Half-d, upper=Half+d, umax=Number(upper*J/Z), umin=Number(lower*J/Z);
 let U=0n;for(let i=umin;i<=umax;i++){let ur=ceil(w[i+1]*J*Q,BigInt(i)*Z);if(ur>U)U=ur;}
 // rho(v/b-1) <= 1/floor(v/b-1)! from u rho(u)=integral rho(u-x) dx.
 const E=ceil(Q*Q,fac(Number(lower/Z-1n))*lower), V=3n*d/4n;
 const B=[0n];for(let j=1;j<=Number(upper/Z);j++){
  let jj=BigInt(j);let h=upper-jj*Z;
  B[j]=ceil(Q*Q*h**(jj-1n),fac(j)*fac(j-1)*Z**(jj-1n)*(lower-(jj-1n)*Z));
 }
 let Tail=0n, EOTail=0n;for(let j=1;j<B.length;j+=2)for(let k=1;k<B.length;k++){if(j+k<=11)continue;let t=mul(B[j],B[k]);Tail+=t;if(k%2)EOTail+=t;}
 const H=ceil(mul(K,mul(U,U))+mul(K-2n*Q,mul(U,E)),2n)+mul(4n*Q-K,Tail);
 const EV=ceil(mul(U,U)+mul(K-Q,mul(U+E,U+E)),4n)+mul(4n*Q-K,EOTail);
 console.log("d=1/"+(Q/d)+"; B upper "+fmt(U)+"; abs signed B upper "+fmt(E)+"; high-rank Y_o density upper "+fmt(Tail)+"; rough all-parity correction before coupon "+fmt(mul(V,H))+"; after coupon "+fmt(mul(V,H)-ks[idx])+"; rough all-even actual residual "+fmt(mul(V,EV)));
}