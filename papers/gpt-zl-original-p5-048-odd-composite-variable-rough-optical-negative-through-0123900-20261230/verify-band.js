"use strict";
// Directed ordinary F/f from the same actual product-sieve recurrence.
const J=96000,S=10n**20n,bi=BigInt;
const up=(a,b)=>(a+b-1n)/b, min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const RR=up(5n*S,12n*bi(J)**3n), OO=up(S,6n*bi(J)**3n);
let a0=[],a1=[],o0=[],o1=[],b0=S,b1=S;
for(let i=0;i<=1200000;i++){
 if(i<=J){a0[i]=a1[i]=S}else{
 let aa=a0[i-J-1]*bi(J)/bi(i-1),ab=a0[i-J]*bi(J)/bi(i),
     ba=up(a1[i-J-1]*bi(J),bi(i-1)),bb=up(a1[i-J]*bi(J),bi(i));
 a0[i]=max(0n,a0[i-1]-up(ba+bb,2n*bi(J))-RR);
 a1[i]=min(S,a1[i-1]-(aa+ab)/(2n*bi(J))+RR);
 }
 if(i<J){o0[i]=o1[i]=0n}else{
 if(i>2*J){b0=max(S,b0+(o0[i-J-1]+o0[i-J])/(2n*bi(J))-OO);
 b1+=up(o1[i-J-1]+o1[i-J],2n*bi(J))+OO;}
 o0[i]=b0*bi(J)/bi(i);o1[i]=min(S,up(b1*bi(J),bi(i)));
 }
}
const f=j=>max(0n,o0[j]-up(a1[j-J]*bi(J),bi(j)));
const F=j=>min(S,o1[j]+up(a1[j-J]*bi(J),bi(j)));
const U=10n**30n;
const SCALE=U;
const ZZ=1000000, OO0=499700;
function dec(s){let [a,b]=s.split(".");return BigInt(a)*U+BigInt(b.padEnd(30,"0"))}
const ILoMag=(2n*U-dec("1.985536387167581889667312")-dec("0.000000003058896096040845567881"))/2n;
const Eflo=f(1200000), Eceil=F(1200000);
if (!(Eflo<Eceil && Eflo*1000000n>S*561459n && Eceil*1000000n<S*561460n))throw Error("Euler center");
function C(r,k){let z=1;for(let j=0;j<k;j++)z=z*(r-j)/(j+1);return z}
function fac(n){let z=1;for(let i=2;i<=n;i++)z*=i;return z}
const hist=new Map(),records=[];
for(const [r,E] of [[3,1000],[5,250]]){
 const RF=BigInt(fac(r-1))*BigInt(E)**BigInt(r-1), nums=[];
 for(let k=1;k<r;k++){let z=0;for(let j=0;j<=k;j++)z+=(-1)**j*C(r,j)*(k-j)**(r-1);nums[k]=BigInt(z)}
 const minL=.048*E,d=[],counts=[0,0,0,0,0,0];let mx=0,PP=0n,NN=0n;
 if(!Number.isSafeInteger(minL))throw Error("bad fixed floor");
 function tmax(){
  let cap=OO0;
  for(let m=1;m<(1<<r)-1;m++){
   let l=0,w=0;
   for(let j=0;j<r;j++)if((m>>j)&1){l+=d[j];w++}
   const a=l*(ZZ/E),A=(l+w)*(ZZ/E);
   const p=a-200;if(p<=0||A>=500000)continue;
   const q=Math.min(999900-2*A,Math.floor((1999900-218750-A-p)/5),Math.floor((31996800-23*A-16*p)/73));
   if(q<=0 || p+q-22<=cap)continue;
   if(!(a>p&&2*A+q<=999900&&218750+A+p+5*q<=1999900&&23*A+16*p+73*q<=31996800))throw Error("actual walls");
   cap=p+q-22;
  }
  return cap;
 }
 function read(k,den){
   counts[0]++;
   let p=0n,n=0n,base=nums[k]*U;
   if(r===5)n=up(2880n*base,den);
   else{
    // 6*E^2 times linear density 1-2*v; symmetric cube-slice squared mean.
    let v0=d[0]**2+d[1]**2+d[2]**2, v1=(d[0]+1)**2+(d[1]+1)**2+(d[2]+1)**2, l=E*E-2*v1,h=E*E-2*v0;
    let w=6*E*E-12*v0-8*k*(E-k)-(k===1?6:18), Q=BigInt(6*E*E);
    if(!(6*l<=w&&w<=6*h))throw Error("cube slice mean");
    let z=60n*base;
    if(l>=0){p=up(z*BigInt(w),den*Q);counts[1]++}
    else if(h<=0){n=up(z*BigInt(-w),den*Q);counts[2]++}
    else{
     p=up(z*BigInt(h)*BigInt(w-6*l),den*Q*BigInt(h-l));
     n=up(z*BigInt(-l)*BigInt(6*h-w),den*Q*BigInt(h-l));
     counts[3]++;
    }
   }
   if(!(p||n))return;
   const cap=tmax();if(cap>OO0)counts[4]++;mx=Math.max(mx,cap);counts[5]+=Number(p>0n)+Number(n>0n);
   let v=hist.get(cap);if(v===undefined){v=[0n,0n];hist.set(cap,v)}
   v[0]+=p;v[1]+=n;PP+=p;NN+=n;
 }
 function rec(j,last,s,fac0,tie){
   if(j===r-1){
    for(let k=1;k<r;k++){
     let x=E-s-k;if(x<minL||x>last)continue;
     d[j]=x;read(k,RF*BigInt(fac0*(x===last?tie+1:1)));
    }
    return;
   }
   const low=Math.max(minL, Math.ceil((E-s-r+1)/(r-j))), high=Math.min(last, E-s-(r-j-1)*minL-1);
   for(let x=low;x<=high;x++){
     d[j]=x;const b=x===last?tie+1:1;rec(j+1,x,s+x,fac0*b,b)
   }
 }
 rec(0,E,0,1,0);
 records.push([r,E,counts,mx,String(PP),String(NN)]);
 console.log(JSON.stringify(records.at(-1)));
}
const center=ILoMag*Eflo/S;
const caps=[120000,122000,123000,123400,123500,123600,123700,123800,123900,124000];
const result=[];
const LUpMag=up(2n*U-dec("1.985536288206378520558199"),2n);
const centerL=up(LUpMag*Eceil,S);
const band=[];
for(const t of caps){
 let pos=0n,neg=0n,op=0n,on=0n,posL=0n,negL=0n;
 for(const [D,[p,n]] of hist){
  let i=Math.floor(D*J/t);
  if (!(J<i && i<=1200000))throw Error("unmarked price");
  pos+=up(p*max(0n,F(i)-Eflo),S);
  neg+=up(n*max(0n,Eceil-f(i)),S);
  posL+=up(p*max(0n,Eceil-f(i)),S);negL+=up(n*max(0n,F(i)-Eflo),S);
  let j=Math.floor(OO0*J/t);
  op+=up(p*max(0n,F(j)-Eflo),S);
  on+=up(n*max(0n,Eceil-f(j)),S);
 }
 const bal=pos+neg-center,A=op+on-center;
 const bound=bal<=0n?bal*1000000n/BigInt(t):up(bal*1000000n,BigInt(t));
 result.push([t,String(pos),String(neg),String(bal),String(bound),String(A)]);
 const minus=up((centerL+posL+negL)*1000000n,BigInt(t));
 const oldUp=-dec("0.084590934792810513914293045065"),oldLo=-dec("0.084591572973375297887009518187");
 band.push([t,String(posL),String(negL),String(-minus),String(oldLo-bound),String(oldUp+minus)]);
}
console.log(JSON.stringify({LUpMag:String(LUpMag),centerL:String(centerL),band}));
console.log(JSON.stringify({ILoMag:String(ILoMag),Eflo:String(Eflo),Eceil:String(Eceil),center:String(center),caps:hist.size,result}));

const assert=(x,y)=>{if(String(x)!==String(y))throw Error("receipt "+x+" expected "+y)};
assert(JSON.stringify(records),JSON.stringify([[3,1000,[122551,91079,30889,583,111893,123134],596448,"493287169133686625921656480698","166897245293686625921656480698"],[5,250,[2007139,0,0,0,2006363,2007139],592848,"0","333621760000000000000000000000"]]));
assert(hist.size,428);assert(ILoMag,7231804886761007145921216059n);assert(Eflo,56145948347733331564n);assert(Eceil,56145948365961326295n);assert(center,4060365436329690021367417808n);
const CHECK=[
[120000,"1132249668397938192105317127","1711198236756863794052409658","-1216917531174888035209691023","-10140979426457400293414091858"],
[122000,"1375853897330801167124480008","2045996915722247321037292547","-638514623276641533205645253","-5233726420300340436111846336"],
[123000,"1511926913318513818914984706","2231745730028081756386306697","-316692792983094446066126405","-2574738154334101187529482967"],
[123900,"1643006286212891804097105677","2410076207204531005810793996","-7282942912267211459518135","-58780814465433506533641121"]
];
for(const c of CHECK){const l=result.find(x=>x[0]===c[0]);assert(JSON.stringify(l.slice(0,5)),JSON.stringify(c));}
console.log("ALL EXACT ASSERTIONS PASSED");

const FS=[];const fs=[];let FP=0n,fP=0n;
for(let i=J;i<=1200000;i++){
 FS[i]=FP;fs[i]=fP;FP+=max(0n,F(i)-Eflo);fP+=max(0n,Eceil-f(i));
}
const BR=48000n;const direct=[];
for(const t of [120000,123900,126000,128000,130000]){
 let pp=0n,nn=0n;
 for(const [D,[p,n]] of hist){
    const l=Math.floor(J*(D-t)/t),h=Math.ceil(J*(D-48000)/48000);
    if (!(J<=l && l<h && h<=1200000))throw Error("marked integral endpoints");
    const B=BigInt(D)*BigInt(J)*S;
    pp+=up(p*(FS[h]-FS[l])*1000000n,B);
    nn+=up(n*(fs[h]-fs[l])*1000000n,B);
 }
 const tB=BigInt(t);const negative=ILoMag*Eflo*(tB-BR)*1000000n/(S*tB*BR);
 direct.push([t,String(pp),String(nn),String(negative),String(pp+nn-negative)]);
}
console.log(JSON.stringify({direct}));

assert(LUpMag,7231855896810739720900500000n);
assert(centerL,4060394077724087337823889551n);
assert(JSON.stringify(band.find(x=>x[0]===123900)),JSON.stringify([123900,"1621664592926923287606339650","2425183790750844990036793113","-65433756750620303595375482761","-84532792158909864380475877066","-19157178042190210318917562304"]));
assert(JSON.stringify(direct[4]),JSON.stringify([130000,"21022603736338042522211077004","30084949229563176074933703860","53357366310742721434635939149","-2249813344841502837491158285"]));
console.log("ALL PRIME-FREE BAND ASSERTIONS PASSED");
