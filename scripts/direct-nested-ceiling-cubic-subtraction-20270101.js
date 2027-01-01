
"use strict";
const SCALE=10n**18n,G=100000,RM=1000000;
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
class R{constructor(n,d=1n){if(d<0n){n=-n;d=-d}let g=gcd(n,d);this.n=n/g;this.d=d/g}add(y){return new R(this.n*y.d+y.n*this.d,this.d*y.d)}sub(y){return this.add(new R(-y.n,y.d))}mul(y){return new R(this.n*y.n,this.d*y.d)}div(y){return new R(this.n*y.d,this.d*y.n)}pow(k){return new R(this.n**BigInt(k),this.d**BigInt(k))}lt(y){return this.n*y.d<y.n*this.d}}
const r=(n,d=1)=>new R(BigInt(n),BigInt(d)),zero=r(0),one=r(1),sig=r(48,1000),th=r(4992,10000),B=r(3,10),min=(x,y)=>x.lt(y)?x:y,fac=n=>n<=1n?1n:n*fac(n-1n),ceil=(a,b)=>(a+b-1n)/b,up=x=>ceil(x.n*SCALE,x.d);
const rho=new BigInt64Array(RM+1);for(let i=0;i<=G;i++)rho[i]=SCALE;let W=BigInt(G)*SCALE;for(let i=G+1;i<=RM;i++){let v=ceil(W,BigInt(i));rho[i]=v<rho[i-1]?v:rho[i-1];W+=rho[i]-rho[i-G]};
function logU(x){if(x.lt(one))throw Error("ratio");let v=x.sub(one).div(x.add(one)),z=zero;for(let k=0;k<40;k++)z=z.add(v.pow(2*k+1).div(r(2*k+1)));return z.mul(r(2)).add(v.pow(81).mul(r(2)).div(r(81).mul(one.sub(v.pow(2)))))}
function bill(s,l,h){const J=[one.sub(l.pow(2).mul(r(3))).add(l.pow(3).mul(r(2))),h.mul(one.sub(h)).mul(s).mul(r(6)).add(one.sub(l.mul(r(2))).mul(s.pow(2)).mul(r(3,2))).sub(s.pow(3).mul(r(2,3))),s.pow(2).mul(r(3)).mul(one.sub(l.mul(r(2))).sub(s)),s.pow(3).mul(r(2))];
let sum=zero;
for(let k=0;k<4;k++){const lv=th.sub(h).div(s).sub(r(k)),z=lv.sub(one),ri=Number(z.n*BigInt(G)/z.d);if(z.lt(zero)||ri>RM)throw Error("bad sieve");sum=sum.add(J[k].mul(r(2)).div(s.mul(lv)).mul(new R(rho[ri],SCALE)))}
let v=one.sub(h).div(s),n=v.n/v.d,t=h.add(s.mul(r(n+1n)));if(2n*(n+2n)**3n>=(n+1n)**4n)throw Error("tail ratio");
let tail=r(2).div(s).mul(t.pow(2).mul(r(3)).add(t.pow(3).mul(r(2)))).div(r(fac(n)));
return sum.add(tail)}
let out=[];
for(const [T,C] of [[55,0],[60,0],[64,0],[72,0],[80,0],[90,0],[100,0],[55,120],[55,150],[55,180],[60,120],[60,150],[64,120],[68,120],[72,100],[80,100]]){
let tau=r(T,1000),cap=r(C,1000),m=logU(tau.div(sig)),h=C?logU(cap.div(tau)):zero,nb=0n,lb=0n,rank=Number(cap.div(tau).n/cap.div(tau).d);
for(let j=0;j<=rank;j++){let mass=h.pow(j).div(r(fac(BigInt(j)))),lo=tau.mul(r(j)),hi=j?cap:zero;nb+=up(mass.mul(bill(tau,lo,hi)));
for(let k=0;!B.lt(lo.add(sig.mul(r(k))));k++){let l=lo.add(sig.mul(r(k))),u=min(B,hi.add(tau.mul(r(k))));lb+=up(mass.mul(m.pow(k)).div(r(fac(BigInt(k)))).mul(bill(sig,l,u)))}
}
let need=r(86,100).sub(cap).div(tau),K=need.n/need.d+1n;let rare=m.pow(Number(K)).div(r(fac(K))).div(one.sub(m.div(r(K+1n)))).mul(C?cap.div(tau):one).mul(r(5)); 
out.push([T,C,nb.toString(),lb.toString(),(nb+lb).toString(),K.toString(),up(rare).toString()])
}
console.log(JSON.stringify(out))
