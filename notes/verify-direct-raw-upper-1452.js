// Directed replay of the original right angular mass and direct normalized ledger.
const Q=10n**24n;
const fl=(a,b)=>a<0n?-((-a+b-1n)/b):a/b,ce=(a,b)=>-fl(-a,b);
const ck=(x,m)=>{if(!x)throw Error(m);};
function logs(a,b){
 ck(a>=b&&b>0n,"log domain");
 const r=a-b,s=a+b,rr=r*r,ss=s*s;
 let n=r,d=s,u=0n;
 for(let i=1n;i<=101n;i+=2n){u+=fl(2n*Q*n,i*d);n*=rr;d*=ss;}
 return [u,u+51n+ce(2n*Q*n,103n*(d/ss)*(ss-rr))];
}
const L=(a,b)=>logs(a,b)[0],U=(a,b)=>logs(a,b)[1];
const c2lo=L(49n*885n,51n*115n)-ce(985n*U(291n,115n),1000n)+fl(985n*709n*L(885n,709n),291000n);
const c2hi=U(49n*885n,51n*115n)-fl(985n*L(291n,115n),1000n)+ce(985n*709n*U(885n,709n),291000n);
const N=10000n,A=1150n,b=2910n;
function trap(start,end,marked){
 const acc=[0n,0n];
 for(let i=start;i<=end;i++){
   const coef=i==start||i==end?1n:2n;
   const [l,u]=logs(N-A-i,A);
   const m=marked?985n*(b-i):1n, d=marked?1000n*b:1n;
   acc[0]+=coef*fl(N*N*m*l,d*i*(N-i));
   acc[1]+=coef*ce(N*N*m*u,d*i*(N-i));
 }
 return [fl(acc[0],2n*N),ce(acc[1],2n*N)];
}
const [p0,p1]=trap(A,N-2n*A,false),[q0,q1]=trap(A,b,true);
const tmp=[0n,0n],M=197000000n,a=22655000n,s0=56454000n,V=11144n;
for(let j=0n;j<=1000n;j++){
 const i=45310000n+j*V,coef=j==0n||j==1000n?1n:2n;
 const [l,u]=logs(i-a,a);
 const n=985n*M*(s0-i),d=291n*i*(M-i);
 tmp[0]+=coef*fl(n*l,d);tmp[1]+=coef*ce(n*u,d);
}
const clip0=fl(tmp[0]*V,2n*M),clip1=ce(tmp[1]*V,2n*M);
const e0=3275n*10n**15n,e1=880n*10n**15n,e2=9414n*10n**12n;
const c0=c2lo+fl(p0-e0,3n)-(q1+e1)+clip0-e2;
const c1=c2hi+ce(p1+e0,3n)-(q0-e1)+clip1+e2;
const D=571350n,A0=135100n,z=D-4n*A0;
const G0=fl(2000000n*L(D-A0,A0),D)
  +fl(Q*2000000n*z**3n*(4n*A0-z),D*24n*A0*A0*(3n*A0+z)*(2n*A0+z));
ck(G0>=4104183693209604374385091n,"uniform sieve coefficient");
const uniform=fl(998n*c0*G0,1000n*Q);
const rough=uniform+2893145468514116026933n+3565014448677184093342n;
const aug=7263234000000000000000000n-rough+3627465000000000000000000n+1000000000000000000000n;
const orig=aug+54923430137381626098055n;
ck(c0>2316585751251138000000000n&&c1<2316590000000000000000000n,"angular mass");
ck(orig<1452n*Q/1000n&&aug<1397n*Q/1000n,"direct ledger");
console.log([c0,c1,uniform,rough,orig,aug].map(String).join(" "));
