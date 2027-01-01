
"use strict";
const C=10n**18n,G=100000,Hb=10000n,CM=630000,RM=1000000;
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a}
class R{constructor(n,d=1n){if(d<0n){n=-n;d=-d}let g=gcd(n,d);this.n=n/g;this.d=d/g}add(y){return new R(this.n*y.d+y.n*this.d,this.d*y.d)}sub(y){return this.add(new R(-y.n,y.d))}mul(y){return new R(this.n*y.n,this.d*y.d)}div(y){return new R(this.n*y.d,this.d*y.n)}pow(k){return new R(this.n**BigInt(k),this.d**BigInt(k))}lt(y){return this.n*y.d<y.n*this.d}}
const r=(n,d=1)=>new R(BigInt(n),BigInt(d)),zero=r(0),one=r(1),s=r(48,1000),th=r(4992,10000),fac=n=>n<=1n?1n:n*fac(n-1n),ceil=(a,b)=>(a+b-1n)/b,up=x=>ceil(x.n*C,x.d);
const hi=Array.from({length:7},()=>new BigInt64Array(CM+1));
for(let i=G;i<=CM;i++)hi[1][i]=C;
for(let k=2;k<=6;k++)for(let i=k*G+1;i<=CM;i++){let x=hi[k][i-1]+ceil(hi[k-1][i-G],BigInt(i-G-1));if(x>=2n**63n)throw Error("overflow");hi[k][i]=x}
const rho=new BigInt64Array(RM+1);for(let i=0;i<=G;i++)rho[i]=C;
let W=BigInt(G)*C;
for(let i=G+1;i<=RM;i++){let v=ceil(W,BigInt(i));rho[i]=v<rho[i-1]?v:rho[i-1];W+=rho[i]-rho[i-G]}
let bill=0n,mass=0n,result=[];
for(let j=480;j<3000;j++){
let l=r(j,Hb),h=r(j+1,Hb),ratio=h.div(s),ix=Number(ceil(ratio.n*BigInt(G),ratio.d)),num=0n;
for(let k=1;k<=6;k++)num+=hi[k][ix];
const m=new R(num,C).div(l).div(r(Hb));mass+=up(m);
const J=[one.sub(l.pow(2).mul(r(3))).add(l.pow(3).mul(r(2))),h.mul(one.sub(h)).mul(s).mul(r(6)).add(one.sub(l.mul(r(2))).mul(s.pow(2)).mul(r(3,2))).sub(s.pow(3).mul(r(2,3))),s.pow(2).mul(r(3)).mul(one.sub(l.mul(r(2))).sub(s)),s.pow(3).mul(r(2))];
let sum=zero;
for(let k=0;k<4;k++){let lv=th.sub(h).div(s).sub(r(k)),z=lv.sub(one),ri=Number(z.n*BigInt(G)/z.d);if(ri<0||ri>RM)throw Error("rho range");sum=sum.add(J[k].mul(r(2)).div(s.mul(lv)).mul(new R(rho[ri],C)))}
bill+=up(m.mul(sum));
if([1900,2000,2200,2400,2600,2800,3000].includes(j+1)){
let v=one.sub(h).div(s),n=v.n/v.d,t=h.add(s.mul(r(n+1n)));if(2n*(n+2n)**3n>=(n+1n)**4n)throw Error("tail ratio");
let tail=s.div(r(2));tail=r(2).div(s).mul(t.pow(2).mul(r(3)).add(t.pow(3).mul(r(2)))).div(r(fac(n)));
let T=up(new R(mass,C).mul(tail));result.push([j+1,mass.toString(),bill.toString(),T.toString(),(bill+T).toString()]);
}
}
console.log(JSON.stringify(result))
