// GPT and ZL. Directed replay for the two-variate fixed-even criterion.
const Q=10n**18n, xi=998n;
const fl=(a,b)=>a<0n?-((-a+b-1n)/b):a/b, ce=(a,b)=>-fl(-a,b);
const chk=(b,m)=>{if(!b) throw Error(m);};
function logs(a,b){
 chk(a>=b&&b>0n,"log domain");
 const r=a-b,s=a+b,r2=r*r,s2=s*s;
 let rn=r,sn=s,t=0n;
 for(let i=1n;i<=65n;i+=2n){t+=2n*Q*rn/(i*sn);rn*=r2;sn*=s2;}
 return [t,t+33n+ce(2n*Q*rn,67n*(sn/s2)*(s2-r2))];
}
const L=(a,b)=>logs(a,b)[0], U=(a,b)=>logs(a,b)[1];
let ml=0n,mh=0n;
{
const N=100000n,B=29100n,c=985n,g=1000n;
for(let i=21100n;i<B;i++){
 const j=i+1n,T=N-i,t=N-j,W0=g*B-c*(B-i),W1=g*B-c*(B-j);
 const A0=W0-c*B,A1=W1-c*B;
 const l0=L(N-2n*j,j),u0=U(N-2n*i,i),l1=L(t-B,B),u1=U(T-B,B);
 const l2=L(N-2n*j,t-B),u2=U(N-2n*i,T-B);
 const C0=fl(Q*W0*N,g*B*T)+fl(N*A0*(A0<0n?u0:l0),g*B*(A0<0n?t:T))
     +fl(c*N*l1,g*T)+fl(c*N*l2,g*B);
 const C1=ce(Q*W1*N,g*B*t)+ce(N*A1*(A1<0n?l0:u0),g*B*(A1<0n?T:t))
     +ce(c*N*u1,g*t)+ce(c*N*u2,g*B);
 ml+=fl(C0,j); mh+=ce(C1,i);
}
const [rlo,rhi]=logs(49000n*70900n,51000n*29100n);
ml+=rlo;mh+=rhi;
for(let i=B;3n*i<N;i++){
 const j=i+1n;
 mh+=ce(N*U(N-2n*i,i),i*(N-i));
 if(3n*j<=N)ml+=fl(N*L(N-2n*j,j),j*(N-j));
}
ml=fl(xi*ml,1000n);mh=ce(xi*mh,1000n);
}
let nl,nh;
{
const x=211n,h=1000n-4n*x,W0=1000n*291n-3n*985n*(291n-x),W1=1000n*291n-985n*(4n*291n-1000n);
nl=fl(xi*Q*h**3n*256n*W0,1000n*144n*1000n**3n*1000n*291n);
nh=ce(xi*Q*h**3n*1000n*W1,1000n*144n*x**3n*(1000n-3n*x)*1000n*291n);
}
let MD, R, single=0n,pair=0n,trim;
{
const N=200000n,A=23000n,b=58200n,G=100000n,g=Number(G),size=Number(ce(G*N,A))+1;
const x=Array(size).fill(0n),y=Array(size).fill(0n);
for(let j=g;j<=2*g;j++)x[j]=y[j]=Q;
for(let j=2*g+1;j<size;j++){
 const k=BigInt(j-g);
 x[j]=x[j-1]+fl(x[j-g-1],k);
 y[j]=y[j-1]+ce(y[j-g],k-1n);
}
const Olo=n=>x[Number(fl(G*n,A))], Ohi=n=>y[Number(ce(G*n,A))];
R=Ohi(N)-Q;
for(let i=A;i<b;i++){
 const j=i+1n;
 single+=fl(985n*(b-j)*N*Olo(N-j),1000n*b*j*(N-j));
}
for(let i=2n*A;i<73600n;i++){
 const j=i+1n;
 pair+=ce(2n*(73600n-i)*Ohi(N-i)*U(j-A,A),Q*i*(N-i));
}
trim=L(5001n,4999n);
MD=ce(xi*(R-single+pair+15415524081482467n-trim),1000n);
}
const MA=2312415900000000000n, S=2918968820000000000n, SD=3248696090000000000n, g=5000000000000000n;
const e=ce(24197n*nh,10000n),a=S-MA-g,d=SD-MD-g,z=d-e;
const m=mh,n=mh+nh,p=MA-ml,q=MD-ml-nl;
const C0=fl(a*a,p)+fl(z*z,q)+fl(e*e,n);
const B0=ce(Q*a,p)+ce(Q*z,q)-fl(Q*e,n);
const H0=fl(Q*Q,m)+fl(Q*Q,n)+fl(Q*Q,p)+fl(Q*Q,q);
const val=C0-ce(B0*B0,H0);
chk(0n<B0&&H0>0n,"quadratic signs");
chk(fl(d*n,n+q)-ce(a*m,m+p)>e,"active constraint");
chk(fl(a*a,m)+fl(d*d,n+q)>Q/2n&&fl(d*d,n)+fl(a*a,m+p)>Q/2n,"clipped alternatives");
chk(val>432n*Q/1000n,"joint variance");
chk(xi*34197n*U(5001n,4999n)<13660n*Q,"trim debit");
console.log([ml,mh,nl,nh,R,single,pair,trim,MD,e,C0,B0,H0,val].map(String).join(" "));

// Separate literal least-label bands, plus the exactly common upper sector.
const bands=[];
{
 const N=100000n,B=29100n,c=985n,g=1000n;
 let mTotal=0n;
 function localLo(i){
  const j=i+1n,T=N-i,t=N-j,W=g*B-c*(B-i),z=W-c*B;
  const l0=L(N-2n*j,j),u0=U(N-2n*i,i),l1=L(t-B,B),l2=L(N-2n*j,t-B);
  return fl(fl(Q*W*N,g*B*T)+fl(N*z*(z<0n?u0:l0),g*B*(z<0n?t:T))
      +fl(c*N*l1,g*T)+fl(c*N*l2,g*B),j);
 }
 function clipHi(i,j){
   const H=N-4n*i,h=N-4n*j,Jo=N-B-3n*i>0n?N-B-3n*i:0n,jo=N-B-3n*j>0n?N-B-3n*j:0n;
   const J=Jo>0n?Jo:1n,W=1000n*B-985n*(4n*B-N),K=Jo>0n?(985n*Jo<W?985n*Jo:W):0n;
   return ce(xi*Q*N*(W*(H**3n-h**3n)*J-K*(Jo**4n-jo**4n)),1000n*144n*1000n*B*J*i**3n*(N-3n*i));
 }
 for(let i=18400n;i<25000n;i+=100n){
   const j=i+100n;
   let m=0n;for(let t=i;t<j;t++)m+=localLo(t);
   bands.push([fl(xi*m,1000n),clipHi(i,j)]);
 }
 for(let i=25000n;i<B;i++)mTotal+=localLo(i);
 mTotal+=L(49000n*70900n,51000n*29100n);
 for(let i=B;3n*(i+1n)<=N;i++){
   const j=i+1n;mTotal+=fl(N*L(N-2n*j,j),j*(N-j));
 }
 bands.push([fl(xi*mTotal,1000n),0n]);
}
const den=1000000n, A0=184500n,D0=401750n;
let credits=0n;
for(const [m,v] of bands){
 const X=(D0-A0)*m+(D0-2419700n)*v,term=2n*m+v;
 chk(term>0n,"nonempty band");
 const z=X>0n?fl(X,term):0n;
 chk(z<=D0-A0,"adverse monotone coefficient");
 credits+=fl(2n*z*X-z*z*term,den*den);
}
const base=delta=>fl(2n*A0*den*(S-delta-MA)+2n*D0*den*(SD-delta-MD)-A0*A0*MA-D0*D0*MD,den*den);
const x065=base(6650000000000000n)+credits,x005=base(5000000000000000n)+credits;
chk(x065>432000000000000000n&&x005>433970000000000000n,"band certificates");
console.log([credits,x065,x005].map(String).join(" "));
