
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
 let h=(x,z)=>x*5000n<=881n*z?32n*(z-x):64n*(5881n*z/10000n-x);
 let Y=30000n*Z*n,a=30000n*T*n,K=5881n*Z-30000n*T,N=0n;
 for(let j=0n;j<n;j++){
   let x=a+j*K,y=x+K;
   N+=128n*K*Y*lg(h(y,Y)-64n*y,64n*y)/(y*h(x,Y));
 }
 let R=(3418803419n+14152632n+185211n+4050467n+2541074n+119278n)*(U/10n**9n)+P-N;
 return [P,N,R].map(String)
}
console.log(net());

function one(){
const S=10n**18n,M=100000n,H=100000n,A=11500n,B=29100n,D=55500n,cc=200n,c=197n;
const min=(x,y)=>x<y?x:y, max=(x,y)=>x>y?x:y, ceil=(x,y)=>(x+y-1n)/y;
function LB(n,d){
 let x=n-d,y=n+d;
 if(x<0n||x*2n>y)throw Error('range');
 let v=S*x/y,u=ceil(S*x,y),w=0n,p=0n;
 for(let k=1n;k<=65n;k+=2n){
   w+=2n*v/k;p+=ceil(2n*u,k);
   u=ceil(u*x*x,y*y);v=v*x*x/(y*y)
 }
 return [w,p+1n]
}
let t=D-3n*A,C=0n;
for(let i=1n;i<=M;i++) C+=ceil(t*LB(A*M+t*i,A*M)[1],2n*A*M+t*i);
let F=ceil(2n*H*(S+C),D),Q=0n;

for(let i=A;i<B;i++){
 let j=i+1n, Y=j+1n, d0=i>=25430n?49990n:min(49997n+i/2n,89059n-ceil(3n*j,2n));
 let d=i<21400n?d0:min(57080n,83300n-Y);
 let f=2n*H*LB(d-j-A,A)[0]/(d-i),u=ceil(2n*H*S,49990n-j);
 let K=ceil(max(4n*Y-H,0n)**3n*H*S,24n*Y**3n*(H-3n*Y));
 let J=f-ceil(K*(u-f),S);
 if(J<=0n||u<f)throw Error('sign')
 let q=c*(B-j)*J/(cc*B*j);
 Q+=q;
}

return [F,Q];}
function two(){
const S=10n**18n,H=100000n,R=5n;
const min=(x,y)=>x<y?x:y,ceil=(x,y)=>(x+y-1n)/y;
let V=0n;
for(let i=11500n;i<25300n;i+=R){
 const d=min(49997n+i/2n,89059n-ceil(3n*(i+R),2n));
 for(let j=11500n;j<=i && j+i<36800n;j+=R)
 V+=ceil(S*4n*(36800n-i-j)*R*R,i*j*(d-i-j-2n*R));
}
return V
}
function three(){
const S=10n**20n,G=2000,a=115*G/1000,T=184*G/1000,C=291*G/1000,B=291*G/1000;
const up=(x,y)=>(x+y-1n)/y;
function conv(lo,hi){
  const m=Array.from({length:9},()=>Array(G+1).fill(0n));m[0][0]=S;
  for(let j=1;j<=8;j++)for(let k=(j-1)*lo;k<=G-lo;k++)if(m[j-1][k]){
    for(let i=lo;i<=Math.min(hi,G-k);i++)m[j][k+i]+=up(m[j-1][k],BigInt(i));
  }
  return m;
}
const L=conv(a,T-1),M=conv(T,C-1),H=conv(C,G);
const fac=[1];for(let j=1;j<=8;j++)fac.push(j*fac[j-1]);
const E=[[1],[1]];for(let j=2;j<=7;j++){
  E[j]=[];for(let i=0;i<j;i++)E[j][i]=(j-i)*(E[j-1][i-1]||0)+(i+1)*(E[j-1][i]||0);
}
function cap(l,m,h,J,K,r){
  let w=Infinity;
  for(let d=0;d<=1;d++){
    let v=(197*((l+m)*B-J-K)-200*B)*G
       -400*B*((l-1)*(l*T-J)+d*(2*l*m*T-m*J-l*K));
    const x=400*B*(l-1+d*m)-197*G,y=400*B*d*l-197*G;
    const pair=[[x,l],[y,m],[0,h]].sort((A,B)=>B[0]-A[0]);
    let n=r;
    for(const [price,z]of pair){const k=Math.min(n,z);v+=k*price;n-=k;}
    w=Math.min(w,v);
  }
  return Math.max(0,w);
}
let total=0n;
for(let k=4;k<=8;k++){
 let t=0n;
 for(let l=0;l<=k;l++)for(let m=0;m<=k-l;m++){
   const h=k-l-m,perm=fac[k]/(fac[l]*fac[m]*fac[h]);
   for(let r=1;r<k;r++){
    const once=BigInt(perm*E[k-1][r-1]);
    for(let J=l*a;J<=Math.min(l*(T-1),G-r-m*T-h*C);J++){
     const weight=once*L[l][J];
     for(let K=Math.max(m*T,G-r-J-h*G);K<=Math.min(m*(C-1),G-r-J-h*C);K++){
       const W=cap(l,m,h,J,K,r);if(W>0)t+=weight*M[m][K]*H[h][G-r-J-K]*BigInt(W);
     }
    }
   }
 }
 const R=up(t,BigInt(200*B)*BigInt(fac[k]*fac[k-1])*S*S);
 total+=R;console.log([k,String(R)]);
}
return total;
}
const [F,Q]=one(),V=two(),E=three();const up=(n,d)=>(n+d-1n)/d;const S=up(998n*(F-Q+V+up(34197n*E,10n**6n)),1000n);
console.log([F,Q,V,E,S].map(String));