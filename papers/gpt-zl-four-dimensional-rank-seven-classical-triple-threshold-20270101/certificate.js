"use strict";
// GPT and ZL. Exact four-dimensional rank-seven upper, January 1, 2027.
function calc(N,R,S0,S1) {
 const S=N**4,Q=1000000000n,par=[1,-1,-1,1,-1,1,1,-1,-1,1,1,-1,1,-1,-1,1,-1,1,1,-1,1,-1,-1,1,1,-1,-1,1,-1,1,1,-1];let sm=0n,nv=0;
 let Z=new Int32Array(5),K=new Int32Array(32),tags=new Uint32Array(34),Lo=new Int32Array(4),Hi=new Int32Array(4);Z[4]=S;
 for(let i=S0;i<S1;i++)for(let j=1;j<=N;j++)for(let k=1;k<=N;k++)for(let l=1;l<=N;l++){
 const X=[i,j,k,l];if(i===0)continue;let B=S,bmin=S,zlo=S,zhi=S;for(let p=3;p>=0;p--){Z[p]=Z[p+1]/N*X[p];B+=Z[p];zlo=zlo/N*(X[p]-1);bmin+=zlo;zhi=zhi/N*Math.min(N,X[p]+1);}
 const cutoff=S-zhi,mesh=Math.max(1,Math.floor(S/R));let count=0;for(let c=0;c<32;c++){let A=B;for(let p=0;p<5;p++)if(c>>p&1)A-=2*Z[p];K[c]=A;if(A>cutoff)tags[count++]=A*32+c;}
 if(!count)continue;
 // Increasing knots; use signed sum of (k-r)_+ between knots.
 for(let m=1;m<count;m++){let v=tags[m],f=m;while(f>0&&tags[f-1]>v){tags[f]=tags[f-1];f--;}tags[f]=v}
 let slope=0,val=0;for(let q=0;q<count;q++){let c=tags[q]%32;val+=par[c]*(K[c]-cutoff);slope-=par[c];}
 let r=cutoff,price=0n;for(let q=0;q<count;q++){let c=tags[q]%32,top=K[c];while(r<top){let x=Math.min(top,r+mesh),u=val+(x-r)*slope;
 if(val>0||u>0){
 // trapezoid for 16F, F=0.5*val/S. dr=(x-r)/S and denominator=max(1,r/S-zhi/S)*((r+bmin)/S)^2
 const den=BigInt(Math.max(S,r-zhi))*BigInt(r+bmin)**2n;
 const num=4n*Q*BigInt(S)*BigInt(Math.max(0,val)+Math.max(0,u))*BigInt(x-r);
 price+=(num+den-1n)/den;
 }
 val=u;r=x;
 }slope+=par[c]}
 if(val!==0||slope!==0)throw Error("scan");
 // 4d trap weight expressed in 1/16 units. Conditionally omit lower-bound zero vertices.
 let mult=1;for(let p=0;p<4;p++)if(X[p]<N)mult*=2;
 sm+=price*BigInt(mult); nv++;
 }
 return {ticks:String(sm),nv};
}
const N=56,R=48,n=BigInt(N),rho=6n*n*n,Q=1000000000n,T=10n**12n,up=(a,b)=>(a+b-1n)/b;
let total=0n,vertices=0;
for(let i=0;i<=N;i+=8){const c=calc(N,R,i,Math.min(i+8,N+1));total+=BigInt(c.ticks);vertices+=c.nv;}
let gapNumerator=0n;
for(let j=1n;j<=4n;j++){gapNumerator+=16n*((2n*n*n+1n)**j-(2n*n*n)**j)*rho**(4n-j);}
const vden=16n*n**4n*Q,dden=rho**4n,b7=up(T*(total*dden+gapNumerator*vden),vden*dden);
const low=143449688780n+b7+29432375449n+11598221608n,tail=7938921137n;
const classical=4n*T+4n*(low+tail),wzs=4n*T+up(3391366285n*low,10n**9n)+4n*tail;
console.log("vertices",vertices,"trapezoidal ticks",String(total),"over",String(vden));
console.log("Jensen numerator/denominator",String(gapNumerator),String(dden));
console.log("b7 upper, complete WZS upper and classical upper in 1e-12",String(b7),String(wzs),String(classical));
console.log("conditional t>=1 mixed margins WZS and classical, in 1e-12",String(849928302116n-(wzs-4n*T)),String(831214489095n-(classical-4n*T)));
{// All printed endpoints are outward integer ticks in units of 10^-12.
const D=10n**42n, q=10n**12n, tick=D/q;
const ceil=(n,d)=>(n+d-1n)/d;
function J(y,K){ // y=1-Z in [0,1/2] in fixed units; J=4K sum_{k>=2} y^k/k
  let pl=D,ph=D,a=0n,b=0n;
  for(let k=1n;k<=180n;k++){pl=pl*y/D;ph=ceil(ph*y,D);if(k>=2n){a+=pl/k;b+=ceil(ph,k);}}
  b+=ceil(ph*y,181n*(D-y)); // bound tail by y^181 / (181(1-y))
  return [4n*K*a/q,ceil(4n*K*b,q)];
}
function bounds(fn,target){let a=0n,b=D/2n;while(b-a>1n){let m=(a+b)/2n,v=fn(m);if(v[1]<target)a=m;else if(v[0]>target)b=m;else { // precision meets interval ambiguity: use a much wider enclosing step and verify
  let e=100000n; a=m-e;b=m+e;if(!(fn(a)[1]<target&&fn(b)[0]>target))throw 'width';break;}}
 return [a,b];}
function T(y,K){const n=3n*K*y*y,d=q*D;return [n/d,ceil(n,d)];}
for(const [K,debt] of [[3391366285000n,wzs-4n*10n**12n],[4000000000000n,classical-4n*10n**12n]]){
  const [a,b]=bounds(y=>J(y,K),debt*tick);const [c,d]=bounds(y=>T(y,K),D);
  console.log(String(K),String(T(a,K)[0]/tick),String(ceil(T(b,K)[1],tick)),String(J(c,K)[0]/tick),String(ceil(J(d,K)[1],tick)));
}
}
if(total!==1994097820830772n||vertices!==9834496||b7!==14499629260n||classical!==4827675344936n||wzs!==4706569460001n)throw Error("full receipt mismatch");
