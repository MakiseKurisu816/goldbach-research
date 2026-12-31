// GPT and ZL. Fixed-point outward enclosures for the signed odd-sector debit.
// All rational arguments and interval arithmetic use BigInt; no exp/log floats.
const S=10n**40n, up=(n,d)=>(n+d-1n)/d, mulU=(a,b)=>up(a*b,S), mulD=(a,b)=>a*b/S;
const K=[5,7,9,11,13], piL=333n*S/106n, piU=up(355n*S,113n);
const preU=up(2n*S*S,piL),preD=2n*S*S/piU;
const scaleU=(a,b,c)=>up(a*b,c), scaleD=(a,b,c)=>a*b/c;
function expLowerMinusOne(z){let h=S,ans=0n;for(let i=1n;i<=24n;i++){h=h*z/(S*i);ans+=h}return ans}
function terms(z,dir){let h=S, a=[0n,0n,0n,0n,0n],ex=S;
 if(z>=40n*S)throw Error("series limit");
 for(let i=1;i<=120;i++){h=dir?up(h*z,S*BigInt(i)):h*z/(S*BigInt(i));ex+=h;
  if(i===5)a[0]=h; if(i===7)a[1]=h; if(i===9)a[2]=h; if(i===11)a[3]=h;
  if(i>=13&&(i%2))a[4]+=h;
 }
 if(dir){ex+=2n*h; a[4]+=2n*h} // all terms after 120, ratio <40/121
 return [a,ex]}
let T=64n*S,t=T;
let hsU=S/64n, hsD=S/64n-up(S,3n*64n**3n), haU=hsU;
let AU=K.map(()=>0n), SU=K.map(()=>0n),SD=K.map(()=>0n), cells=0;
// Local integrals are t dt; H_s=atan(1/t), H_a=integral_t^infty coth(pi u/2)/(1+u^2)du.
while(t>10n**33n){ // stops once t<=1e-7
 const b=t,a=999n*b/1000n,w=b-a;
 const dsU=up(w*S*S,S*S+a*a), dsD=w*S*S/(S*S+b*b);
 const ep=expLowerMinusOne(mulD(piL,a));
 if(ep<=0n)throw Error("exp underflow");const cothU=S+up(2n*S*S,ep);
 const daU=mulU(dsU,cothU);
 const sl=terms(2n*hsD,0)[0];
 hsU+=dsU;hsD+=dsD;haU+=daU;
 const su=terms(2n*hsU,1)[0],au=terms(2n*haU,1)[0];
 for(let i=0;i<K.length;i++){AU[i]+=up((b*b-a*a)*au[i],2n*S*S);
  SU[i]+=up((b*b-a*a)*su[i],2n*S*S);SD[i]+=(b*b-a*a)*sl[i]/(2n*S*S);}
 t=a;cells++}
const ehalf=terms(2n*haU,1)[1];
const tinyA=up(t*t*ehalf*1000n,S*S*726n); // H_a(t')<=H_a(t)+.637 log(t/t')
const tinyS=up(24n*t*t,2n*S); // exp(pi)<24
for(let i=0;i<K.length;i++){let k=K[i],fac=1n;for(let j=1;j<=k;j++)fac*=BigInt(j);
 const large=up((i===4?2n:1n)*2n**BigInt(k)*S,fac*BigInt(k-2)*64n**BigInt(k-2));
 AU[i]=mulU(preU,AU[i]+tinyA+large);SU[i]=mulU(preU,SU[i]+tinyS+large);SD[i]=mulD(preD,SD[i]);}
const neg=[SU[0],up(AU[1]-SD[1],2n),up(AU[2]+SU[2],2n),up(AU[3]-SD[3],2n),up(AU[4]+SU[4],2n)];
const partial=neg.slice(0,4).reduce((x,y)=>x+y), Kp=3391366285n;
const C=4n*S+scaleU(partial,Kp,10n**9n)+4n*neg[4],backup=4n*S+4n*(partial+neg[4]);
function dec(x){return String(up(x*10n**12n,S))}
console.log("mesh cells",cells,"signed/absolute rank bounds at 1e12 upper ticks",JSON.stringify({AU:AU.map(dec),SU:SU.map(dec),negative:neg.map(dec)}));
console.log("WZS and ordinary fixed-target upper per 1e12",dec(C),dec(backup));
if(dec(C)!=="4872817129216"||dec(backup)!=="5023758758221") throw Error("receipt mismatch");
