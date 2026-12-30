
const Q=10n**30n,D=4096n,N=Number(18n*D);
const fd=(n,d)=>n>=0n?n/d:-((-n+d-1n)/d), cd=(n,d)=>-fd(-n,d);
const ml=(a,b)=>fd(a*b,Q),mu=(a,b)=>cd(a*b,Q);
const cbL=x=>ml(ml(x,x),x), cbU=x=>mu(mu(x,x),x);
const PScale=10n**36n;
function atan(q,n){
 let l=0n,u=0n;
 for(let k=0n;k<n;k++){
  const d=(2n*k+1n)*q**(2n*k+1n);
  if(k%2n){l-=cd(PScale,d);u-=fd(PScale,d);}else{l+=fd(PScale,d);u+=cd(PScale,d);}
 }
 const d=(2n*n+1n)*q**(2n*n+1n);
 if(n%2n)l-=cd(PScale,d);else u+=cd(PScale,d);
 return [l,u];
}
const [l5,u5]=atan(5n,60n),[l239,u239]=atan(239n,30n);
const P1=16n*l5-4n*u239,P2=16n*u5-4n*l239;
if(P1!==3141592653589793238462643383279502364n||P2!==3141592653589793238462643383279503416n)throw Error('pi');
const PI2L=fd(Q*P1*P1,PScale**2n),PI2U=cd(Q*P2*P2,PScale**2n);
const hs=[[1n,1n,1n,1n,-2n],[3n,2n,9n,8n,8n],[11n,6n,251n,216n,-8n]].map(([x,y,z,w,c])=>[fd(Q*x,y),cd(Q*x,y),fd(Q*z,w),cd(Q*z,w),c]);
let fac=1n;for(let k=1n;k<=12n;k++)fac*=k;
let num=0n,t=1n;for(let k=0n;k<=12n;k++){if(k)t*=k;num+=D**(12n-k)*(fac/t);}
const den=D**12n*fac,EFacL=fd(Q*num,den),EFacU=cd(Q*num,den)+1n;
if(Q*D>=D**13n*(D-1n)*13n*fac)throw Error('exponential tail');
let eL=Q,eU=Q,lo=0n,hi=0n;
const st=Date.now();
for(let i=0;i<N;i++){
  const v0=BigInt(i)*Q/D,v1=v0+Q/D;
  const EL=ml(eL,EFacL),EU=mu(eU,EFacU);
  const tL=fd(Q*Q,Q+EU),tU=cd(Q*Q,Q+eL);
  let tP_L=tL, tP_U=tU;
  for(const [hL,hU,sL,sU,c] of hs){
    tP_L=ml(tP_L,tL);tP_U=mu(tP_U,tU);
    const pL=fd(cbL(v0)+cbL(v0+2n*hL),6n)+fd(2n*sL,3n)-cd(mu(PI2U,v1+hU),3n);
    const pU=cd(cbU(v1)+cbU(v1+2n*hU),6n)+cd(2n*sU,3n)-fd(ml(PI2L,v0+hL),3n);
    const a=ml(pL,pL<0n?tP_U:tP_L),b=mu(pU,pU>=0n?tP_U:tP_L);
    if(c<0n){lo+=c*b;hi+=c*a;}else{lo+=c*a;hi+=c*b;}
  }
  eL=EL;eU=EU;
}
if(eL<65000000n*Q)throw Error('tail base large');
if(456894n*10n**11n>=16n*65000000n**2n)throw Error('tail constant');
const tail=2n*10n**19n; // 2e-11
lo=fd(lo,D)-tail;hi=cd(hi,D)+tail;
if(lo!==238360809936595926812992372708n||hi!==242277469118783179868594335025n||N!==73728)throw Error('signed ordinary');
const Bmin=3470451949765296265504977164801n,Bmax=8093354927222295538109283480777n;
const Nneg=98025828839643n,Dneg=(2n**22n)*(128n**4n);
const bank=fd(Bmin*lo*Dneg-(Bmax-Bmin)*Nneg*Q,Dneg*Q);
const low4=327540001984203479977880418024n,cap=450040784891589117050824000000n;
const low5=low4+bank,remaining=cap-low5;
if(bank!==424729344568358245494343030598n||low5!==752269346552561725472223448622n||remaining!==-302228561660972608421399448622n)throw Error('paired arithmetic');
console.log(JSON.stringify({N,lo:String(lo),hi:String(hi),bank:String(bank),low5:String(low5),remaining:String(remaining),ms:Date.now()-st}));
