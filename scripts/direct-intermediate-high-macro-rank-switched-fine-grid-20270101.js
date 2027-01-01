
"use strict";
const SCALE=10n**18n,G=10000,H=10000,MAX=210000;
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
class R{constructor(n,d=1n){if(d<0n){n=-n;d=-d}let g=gcd(n,d);this.n=n/g;this.d=d/g}add(y){return new R(this.n*y.d+y.n*this.d,this.d*y.d)}sub(y){return this.add(new R(-y.n,y.d))}mul(y){return new R(this.n*y.n,this.d*y.d)}div(y){return new R(this.n*y.d,this.d*y.n)}pow(k){return new R(this.n**BigInt(k),this.d**BigInt(k))}lt(y){return this.n*y.d<y.n*this.d}}
const r=(n,d=1)=>new R(BigInt(n),BigInt(d)),zero=r(0),one=r(1),sig=r(48,1000),max=(x,y)=>x.lt(y)?y:x,pos=x=>max(x,zero),ceil=(a,b)=>(a+b-1n)/b,up=x=>ceil(x.n*SCALE,x.d),bin=(n,k)=>{let z=1n;for(let j=1;j<=k;j++)z=z*BigInt(n-j+1)/BigInt(j);return z};
const hi=Array.from({length:21},()=>new BigInt64Array(MAX+1));
for(let i=G;i<=MAX;i++)hi[1][i]=SCALE;
for(let k=2;k<=20;k++)for(let i=k*G+1;i<=MAX;i++){let v=hi[k][i-1]+ceil(hi[k-1][i-G],BigInt(i-G-1));if(v>=2n**63n)throw Error("overflow");hi[k][i]=v}
const m=Array.from({length:21},()=>Array(H+1).fill(0n));
for(let k=1;k<=20;k++)for(let j=k*480;j<H;j++){
 let l=r(j,H),h=r(j+1,H),ratio=h.div(sig),ix=Number(ceil(ratio.n*BigInt(G),ratio.d));
 m[k][j+1]=m[k][j]+up(new R(hi[k][ix],SCALE).div(l).div(r(H)));
}
let out=[];
for(const [k0,mode] of [[6,2],[8,2],[10,2],[9,1],[11,1],[10,0],[12,0]]){
let upper=0n,detail=[];
for(let K=k0;K<=20;K++){let total=0n;for(let j=0;j<4;j++){
let beta=max(sig,one.sub(sig.mul(r(j))).div(r(K))),A=one.sub(beta),ix=Number(ceil(A.n*BigInt(H),A.d)),co=zero;
for(let k=k0;k<=Math.min(K,17);k++){if(mode===2&&k%2===1||mode===1&&k%2===0)continue;let lo=sig.mul(r(k)),w=zero;
if(k%2===1){if(j===0)w=one.sub(lo.pow(2).mul(r(3))).add(lo.pow(3).mul(r(2)));if(j===1)w=sig.mul(r(3,2));if(j===2)w=sig.pow(2).mul(r(3))}
else{if(j===2)w=pos(one.sub(lo.mul(r(2)))).mul(sig.pow(2)).mul(r(3));if(j===3)w=sig.pow(3).mul(r(2))}
co=co.add(w.mul(r(bin(K,k))))}
let weighted=0n;for(let cell=(K-1)*480;cell<ix;cell++){let h=r(cell+1,H),bet=max(beta,one.sub(h).sub(sig.mul(r(j))));weighted+=up(r(4).div(bet.pow(2)).mul(new R(m[K-1][cell+1]-m[K-1][cell],SCALE)).mul(co))}total+=weighted}
upper+=total;detail.push(total.toString())}
let refmass=0n;for(let k=k0;k<=17;k++)if(mode===0||mode===1&&k%2===1||mode===2&&k%2===0)refmass+=m[k][8600];let absT=r(13);let ref=up(new R(refmass,SCALE).mul(absT));
out.push([k0,mode,upper.toString(),refmass.toString(),ref.toString(),(upper+ref).toString(),detail])
}
console.log(JSON.stringify(out))
