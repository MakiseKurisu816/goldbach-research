
"use strict";
const S=10n**18n,A=1000000,G=10000,MAX=210000,sig=48000,step=2500;
const ceil=(a,b)=>(a+b-1n)/b;
const hi=Array.from({length:21},()=>new BigInt64Array(MAX+1));
for(let i=G;i<=MAX;i++)hi[1][i]=S;
for(let k=2;k<=20;k++)for(let i=k*G+1;i<=MAX;i++){let v=hi[k][i-1]+ceil(hi[k-1][i-G],BigInt(i-G-1));if(v>=2n**63n)throw Error("overflow");hi[k][i]=v}
const mass=(k,l,h)=>ceil(hi[k][Number(ceil(BigInt(h*G),BigInt(sig)))]*BigInt(h-l),BigInt(l));
const M=Array.from({length:21},()=>[]);M[0]=[{l:0,h:0,m:S}];
for(let k=1;k<=20;k++)for(let i=0;i<A/step;i++){let l=Math.max(i*step,k*sig),h=(i+1)*step;if(h<=l)continue;let m=mass(k,l,h);if(m)M[k].push({l,h,m})}
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
class R{constructor(n,d=1n){if(d<0n){n=-n;d=-d}let g=gcd(n,d);this.n=n/g;this.d=d/g}add(y){return new R(this.n*y.d+y.n*this.d,this.d*y.d)}sub(y){return this.add(new R(-y.n,y.d))}mul(y){return new R(this.n*y.n,this.d*y.d)}div(y){return new R(this.n*y.d,this.d*y.n)}pow(k){return new R(this.n**BigInt(k),this.d**BigInt(k))}}
const r=(n,d=1)=>new R(BigInt(n),BigInt(d)),one=r(1),s=r(sig,A),up=x=>ceil(x.n*S,x.d);
let out=[];
for(const B of [500000,600000,650000,700000,750000,800000]){
let det=[];
for(let k=2;k<=16;k+=2){let val=0n;
for(let K=k;K<=20;K++){let beta0=Math.max(sig,Math.floor((A-3*sig)/K));
for(let inQ of [true,false]){let ka=k-(inQ?1:0),kb=K-k-(inQ?0:1);if(kb<0)continue;
for(const Y of M[ka])for(const Z of M[kb]){
if(inQ?(Z.l>A-B||Z.h<140000-3*sig):(Y.h<B||Y.l>860000))continue;
let beta=Math.max(beta0,A-Y.h-Z.h-3*sig,ka?Math.floor(Y.l/ka):0,kb?Math.floor(Z.l/kb):0,inQ?B-Y.h:0);
if(beta>A-Y.l-Z.l)continue;
val+=ceil(8n*BigInt(sig)**3n*Y.m*Z.m,BigInt(A)*BigInt(beta)**2n*S)
}}}
let ref=0n;for(let i=B/step;i<860000/step;i++){let l=Math.max(i*step,k*sig),h=(i+1)*step;if(h<=l)continue;let x=r(l,A),y=r(h,A),j=one.sub(x.pow(2).mul(r(3))).add(x.pow(3).mul(r(2))).add(x.mul(one.sub(x)).mul(s).mul(r(6))).add(y.mul(r(12)).sub(r(6)).mul(s.pow(2)).div(r(4))).add(s.pow(3).div(r(3)));let u=r(562,1000).div(s).mul(j).add(r(75,1000));ref+=up(u.mul(r(mass(k,l,h),S)))}
det.push([k,val.toString(),ref.toString(),(val+ref).toString()])
}
out.push([B,det])
}
console.log(JSON.stringify(out))
