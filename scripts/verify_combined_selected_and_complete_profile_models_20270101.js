// Exact combined-bank angular null models: avoid every half-group subset.
"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
function C(n,k){let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
const pos=x=>x>0n?x:0n;
function B(s,i,l,h){const d=s-1,dd=h-l;let max=0n;for(let j=0;j<=d;j++){let z=0n;for(let v=0;v<=s;v++){let br=s*l+v*dd;if(i+1<=br)continue;let q=pos(BigInt(i-br))**BigInt(d-j)*pos(BigInt(i+1-br))**BigInt(j);z+=(v%2?-1n:1n)*C(s,v)*q;}if(z>max)max=z;}return max;}
function one(i,l,h){return i>=l&&i+1<=h?1n:0n;}
// k4 positive orientation, uniform atom density 19/2.
let max4=0n;
for(let i=120;i<500;i++){let j=999-i;let z=2n*one(i,120,402)*B(3,j,120,402)+3n*B(2,i,120,402)*B(2,j,120,402);let n=19n*BigInt((i+1)*(j+1))*z;if(n>max4)max4=n;}
assert(max4===980722575996n&&max4<10n**12n,"k4 rank2");
assert(24n*19n<2n*256n,"k4 rank4");
// uplift 19/2 * (.52^3 -4*.238^3) -6*(19/2)*3*.016*.26^2.
let uplift4=19n*(520n**3n-4n*238n**3n)-6n*19n*3n*16n*260n**2n;
let den4=2n*1000n**3n;assert(uplift4*10000n>6385n*den4,"uplift");
// k5 reverse orientation, uniform atom density 17/2.
let max5=0n,ct=0;const l=82,h=401;
let b2=[],b3=[],f1=[];for(let i=l;i<=836;i++){b2[i]=B(2,i,l,h);b3[i]=B(3,i,l,h);f1[i]=one(i,l,h);}
for(let sum of [998,999])for(let i=l;3*i<=sum;i++)for(let j=i;j<=sum-i-j;j++){
 let k=sum-i-j;if(k>836)continue;
 let z=2n*(b3[i]*f1[j]*f1[k]+b3[j]*f1[i]*f1[k]+b3[k]*f1[i]*f1[j])
 +3n*(f1[i]*b2[j]*b2[k]+f1[j]*b2[i]*b2[k]+f1[k]*b2[i]*b2[j]);
 let n=85n*BigInt((i+1)*(j+1)*(k+1))*z;if(n>max5)max5=n;ct++;
}
assert(max5===970911131249760n&&max5<10n**15n,"k5 rank3");
assert(120n*17n<2n*5n**5n,"k5 rank5");
// reverse prime debit at least 17/2*(590^4-5*271^4)/1000^4
// minus (24*17/2)*10*(16/1000)*(310/1000)*(262/1000)^2/2
let debit5=17n*(590n**4n-5n*271n**4n)-12n*17n*10n*16n*310n*262n**2n;
let den5=2n*1000n**4n;assert(debit5*10000n>4534n*den5,"debit");
console.log({max4:String(max4),primeUpperModelAtLeast:1+Number(uplift4)/Number(den4),ct,max5:String(max5),primeLowerModelAtMost:1-Number(debit5)/Number(den5)});
