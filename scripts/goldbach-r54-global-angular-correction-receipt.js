"use strict";
// Exact arbitrary-rank native angular score alternating long-subset correction audit.
// Odd integer total excludes half ties. Tests include concentrated giant and random profiles.
let S=1000003n,seed=12345679n;function rng(){seed=(1103515245n*seed+12345n)%2147483648n;return seed;}
function choose(n,k){let z=1n;for(let j=1;j<=k;j++)z=z*BigInt(n-j+1)/BigInt(j);return z;}
let zo=0,ze=0,giants=0;
for(let n=4;n<=18;n++){
 let m=n>>1;
 for(let z=0;z<8;z++){
  let raw=Array.from({length:n},()=>rng()%100000n+1n);if(z===0)raw[0]*=100n;
  let R=S-BigInt(n),sum=raw.reduce((s,x)=>s+x,0n),x=raw.map(v=>1n+R*v/sum);x[n-1]+=S-x.reduce((s,v)=>s+v,0n);if(x.some(v=>2n*v>S))giants++;
  let ss=[0n],pc=[0],X=0n,base=0n,T=Array(m+1).fill(0n),W=Array(m+1).fill(0n);
  for(let mask=1;mask<1<<n;mask++){
   let b=mask&-mask,p=mask^b,k=31-Math.clz32(b),j=pc[p]+1,s=ss[p]+x[k];ss.push(s);pc.push(j);
   let phi=3n*S*s*s-2n*s**3n,short=2n*s<S,sign=j%2?1n:-1n;
   if(short)X+=(n%2?-sign:sign)*phi;
   if(j<m||j===m&&short)base+=sign*phi;
   if(!short&&j<=m){T[j]++;W[j]+=2n*phi-S**3n;}
  }
  for(let j=1;j<m;j++)if(T[j+1]<T[j]||W[j+1]<W[j])throw Error('monotonicity');
  if(n%2){
   let h=choose(2*m,m)/2n,eps=m%2?-1n:1n,c=0n;
   for(let j=1;j<=m;j++)c+=(j%2?1n:-1n)*T[j];
   let M=choose(2*m,m-1);
   if(X!==(eps*h+c)*S**3n||eps*c>0n||eps*c<-T[m]||T[m]>M||X>h*S**3n||X<-h*S**3n)throw Error('odd correction');
   zo++;
  }else{
   let eps=m%2?-1n:1n,c=0n;
   for(let j=1;j<m;j++)c+=(j%2?-1n:1n)*W[j];
   let h=choose(2*m,m)/2n,D=2n*BigInt(2*m-1)*BigInt(2*m-3),M=BigInt(m);
   if(X!==base+c||eps*c>0n||eps*c<-W[m-1]||X>h*S**3n||X<-h*S**3n||eps*X*D*(M+1n)<-h*S**3n*((M-1n)*D+3n*(M-1n)*(M+1n))||2n*D*eps*X>h*S**3n*(D+2n*(3n-2n*M)))throw Error('even correction');
   ze++;
  }
 }
}
if(zo!==56||ze!==64)throw Error('count');
console.log(JSON.stringify({odd:zo,even:ze,giants}));
