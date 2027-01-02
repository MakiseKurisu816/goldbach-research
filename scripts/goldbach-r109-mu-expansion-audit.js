// R109 finite exact truncated Möbius convolution identity and subset dichotomy.
// Independent direct μ from prime factorization vs repeated dense convolution.
'use strict';
function mu(n){let m=n,k=0;for(let p=2;p*p<=m;p++)if(m%p===0){m/=p;k++;if(m%p===0)return 0;}if(m>1)k++;return k%2?-1:1}
function conv(a,b,N){const c=Array(N+1).fill(0n);for(let i=1;i<=N;i++)if(a[i])for(let j=1;j*i<=N;j++)if(b[j])c[i*j]+=a[i]*b[j];return c}
function bin(k,j){let a=1n;for(let i=1;i<=j;i++)a=a*BigInt(k+1-i)/BigInt(i);return a}
let cases=0;
for(let y=2;y<=6;y++)for(let k=2;k<=5;k++){const N=Math.min(y**k,4000),unit=Array(N+1).fill(1n),d=Array(N+1).fill(0n),m=Array(N+1).fill(0n),ans=Array(N+1).fill(0n);d[1]=1n;unit[0]=0n;for(let i=1;i<=y;i++)m[i]=BigInt(mu(i));
 let mp=d,up=d;for(let j=1;j<=k;j++){mp=conv(mp,m,N);let term=conv(mp,up,N),c=(j%2?1n:-1n)*bin(k,j);for(let i=1;i<=N;i++)ans[i]+=c*term[i];up=conv(up,unit,N)}
 for(let n=1;n<=N;n++){if(ans[n]!==BigInt(mu(n)))throw Error('mu identity');cases++;}
}
// Exact greedy dichotomy fixture on positive integer angular ticks sum≤10000.
let seed=119;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};
let tests=0,noSubset=0;for(let i=0;i<20000;i++){let r=2+rng()%10,tot=9998-rng()%10,x=[];for(let k=1;k<r;k++){let a=1+rng()%(tot-(r-k));x.push(a);tot-=a}x.push(tot);
 const l=100+rng()%1200,v=Math.max(3336,2*l+2)+rng()%600;
 let reach=new Uint8Array(10001);reach[0]=1;for(const a of x)for(let n=10000;n>=a;n--)if(reach[n-a])reach[n]=1;
 let legal=false;for(let s=l;s<=v;s++)if(reach[s]){legal=true;break}tests++;
 if(!legal){noSubset++;let small=0,large=[];for(const a of x){if(a<l)small+=a;else if(a>v)large.push(a);else throw Error('singleton')};if(small>=l||large.length>2)throw Error('greedy failure')}
}
const result={identityCases:cases,greedyTests:tests,noSubset,failures:0};if(typeof text==='function')text(result);else console.log(JSON.stringify(result));
