// Exact directed numerical coefficient for the original sharp nongiant rough width.
const Q=10n**30n,J=360000,K=125*J/36;
const ce=(a,b)=>(a+b-1n)/b;
const ck=(name,a,b)=>{if(a!==b)throw Error(name+":"+a+" != "+b);};
let L=Array(J+1).fill(Q),U=Array(J+1).fill(Q),Slo=BigInt(J)*Q,Sup=Slo;
for(let i=J;i<K;i++){
 const cur=i%(J+1),next=(i+1)%(J+1),old=(i-J)%(J+1),oldNext=(i+1-J)%(J+1);
 let lo=L[cur]-ce(U[old],BigInt(i)),up=U[cur]-L[oldNext]/BigInt(i+1);
 if(lo<0n)lo=0n; if(up<0n)up=0n;
 if(lo>up)throw Error('crossing enclosure '+i);
 Slo+=lo;Sup+=U[cur];L[next]=lo;U[next]=up;
}
const ILo=Slo/BigInt(J),IUp=ce(Sup,BigInt(J));
const CUp=ce(Q*Q*125n,6n*ILo);
let H=0n,l2=0n,n=4096n;
for(let k=1n;k<=n;k++)H+=ce(Q,k);
for(let j=0n;j<50n;j++)l2+=2n*Q/((2n*j+1n)*3n**(2n*j+1n));
const gammaUp=H-12n*l2-Q/(2n*(n+1n));
if(gammaUp*10000000n>=Q*5772157n)throw Error('gamma upper');
let exp=0n,fac=1n,x=5772157n,D=10000000n;
for(let j=0n;j<=17n;j++){if(j)fac*=j;const a=Q*x**j,b=D**j*fac;exp+=(j%2n===0n?a/b:-ce(a,b));}
const fLo=125n*exp/6n-ce(4n*Q,362880n);
const width=ce(CUp-fLo,2n);
ck('gammaUp',gammaUp,577215689729527364934299950720n);
ck('expLo',exp,561459463860518281574954579421n);
ck('ILo',ILo,1773935742147164683227453386407n);
ck('IUp',IUp,1773942952375821090115895130581n);
ck('CUp',CUp,11744130769988742945563893909152n);
ck('fLo',fLo,11697061140833107938455292715009n);
ck('width',width,23534814577817503554300597072n);
if(width*1000000n>=23535n*Q)throw Error('final width');
console.log('Dickman integral',String(ILo),String(IUp),'rough upper/lower',String(CUp),String(fLo),'half width',String(width));
