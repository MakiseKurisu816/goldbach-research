'use strict';
// GPT and ZL. Run with node verify.js. Scale 10^18 unless noted.
function net(n=30000n){
 const D=58500n,T=17001n,Z=100000n,U=10n**17n;
 // for A>=B>0 and A/B<=3/2 
 function lg(A,B,up=false){
   if(A<B||A*2n>B*3n)throw Error();
   let a=A-B,b=A+B,x=a,y=b,r=0n;
   for(let j=1n;j<27n;j+=2n){r+=2n*U*x/(j*y);x*=a*a;y*=b*b}
   return up?r+14n:r;
 }
 let w=D-3n*T,P=0n;
 for(let j=1n;j<=n;j++)P+=1n+2n*Z*w*lg(n*T+j*w,n*T,true)/(D*(2n*n*T+j*w));
 let h=(x,z)=>x*128n<=25n*z?32n*(z-x):57n*z-160n*x;
 let Y=96n*Z*n,a=96n*T*n,K=19n*Z-96n*T,N=0n;
 for(let j=0n;j<n;j++){
   let x=a+j*K,y=x+K;
   N+=128n*K*Y*lg(h(y,Y)-64n*y,64n*y)/(y*h(x,Y));
 }
 let R=(3418803419n+14152632n+185211n+4050467n+2541074n+119278n)*(U/10n**9n)+P-N;
 return [P,N,R].map(String)
}
const rough=net();
console.log('Auxiliary rough cost, scale 10^17:',rough.join(' '));
if(BigInt(rough[2])>=341970000000000000n)throw Error('rough');
;(()=>{
const Q=10n**18n, A=11500n, B=29100n, H=100000n, M=50000n
const c=(n,d)=>(n+d-1n)/d, min=(a,b)=>a<b?a:b, max=(a,b)=>a>b?a:b
function ln(n,d,up=false){
 let x=n-d,y=n+d
 if(x<0n||2n*x>y) throw 'log'
 const f=up?c:((p,q)=>p/q)
 let r=f(Q*x,y),w=0n
 for(let j=1n;j<=65n;j+=2n){w+=f(2n*r,j);r=f(r*x*x,y*y)}
 return w+(up?1n:0n)
}
let C=[0n]
for(let i=1n;i<=M;i++)C.push(C.at(-1)+c(ln(i+M,M,true),2n*M+i))
let U=0n
function check(i,Y,d){
 // all arguments in 10^-5, h*3 stored at triple scale
 let l=2n*d-99994n
 let v=Y<25150n?178110n-2n*d:3n*(Y<=27300n?21305n:Y<=28000n?19180n:Y<=28500n?18250n:18050n)
 if(2n*v<9n*l||v<3n*11500n||v<min(6n*l,2n*(d-i)))throw 'prefix'
 if(3n*(d-Y)-v<3n*7045n||2n*d+v>178110n||d+Y>83300n||49000n-Y-l<8000n)throw 'HB'
}
for(let i=A;i<B;i++){
 let j=i+1n,Y=j+1n, d=min(49997n+i/2n,89059n-c(3n*j,2n))
 if(i>=21400n)d=min(min(57080n,83300n-Y),max(55500n,44520n+i/2n))
 if(i>=21400n)check(i,Y,d)
 let t=max(0n,d-i-3n*A), z=c(t*M,A)
 let v=min(i*(d-i),j*(d-j))
 let K=c(max(0n,4n*Y-H)**3n*H*Q,24n*Y**3n*(H-3n*Y))
 if(i<21400n&&K)throw 'K'
 let W=197n*(B-i)
 U+=c(2n*(Q+C[z])*W*H*(Q+K),200n*B*v*Q)

}
let D=0n,I=5n
for(let j=A;j<17200n;j+=I)
 for(let i=A;i<=j;i+=I){
  let r=194n*B-197n*(i+j+2n*I)
  if(r<=0n) continue
  let h=49997n+j/2n-i-j
  D+=2n*H*r*I*I*ln(h-2n*I-A,A)/(200n*B*h*(i+I)*(j+I)*(i==j?2n:1n))
}
const F=34197n*(84425n+22n)*10n**8n
const Z=998n*(4872795948527053631n-U+D-F)/1000n
console.log('Single, pair, reverse, S:',[U,D,F,Z].map(String).join(' '))
if(Z<=2911250000000000000n)throw Error('S')
})()