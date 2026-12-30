'use strict';
const got=(()=>{
'use strict';
// Exact directed arithmetic for the physically supported weighted upper sieve.
const S=10n**30n, Q=1500, Q3=3*Q, q=BigInt(Q), q3=BigInt(Q3);
const cd=(x,y)=>(x+y-1n)/y, mulL=(a,b)=>a*b/S,mulU=(a,b)=>cd(a*b,S);
const divL=(a,b)=>a*S/b,divU=(a,b)=>cd(a*S,b);
const ratL=(a,b)=>BigInt(a)*S/BigInt(b),ratU=(a,b)=>cd(BigInt(a)*S,BigInt(b));
const D=ratL(570850,1000000), zL=D/3n,zU=cd(D,3n);
const v=ratL(141760,1000000), U=ratL(213150,1000000), h=ratL(71350,1000000),cap=ratL(1072725,10000000);
function expPlus(x) {if(x<0n||x>3n*S)throw Error('exp domain');let l=S,u=S,a=S,b=S;
  for(let j=1n;j<=56n;j++){a=a*x/(S*j);b=cd(b*x,S*j);l+=a;u+=b;}
  // At subsequent indices, the ratio is at most 3/57 <1/16.
  return [l,u+cd(b,15n)];
}
const invExp=(xL,xU)=>[divL(S,expPlus(xU)[1]),divU(S,expPlus(xL)[0])];
function log2(){let l=0n,u=0n,p=3n;for(let j=0n;j<44n;j++){l+=2n*S/(p*(2n*j+1n));u+=cd(2n*S,p*(2n*j+1n));p*=9n;}u+=cd(18n*S,8n*89n*p);return[l,u];}
let hl=0n,hu=0n;
for(let k=1n;k<=128n;k++){hl+=S/k;hu+=cd(S,k);}
const [l2,u2]=log2(),n=128n;
const gammaL=hl-7n*u2-S/(2n*n)+S/(12n*n*n)-2n*cd(S,120n*n**4n);
const gammaU=hu-7n*l2-S/(2n*n)+cd(S,12n*n*n);
const [cL,cU]=invExp(gammaL,gammaU);
function fL(tL,tU) {return 6n*mulL(tL,mulL(S-tU,S-tU));}
function GL(tL){return 6n*tL-6n*mulU(tL,tL)+2n*mulL(tL,mulL(tL,tL));}
function GU(tU){return 6n*tU-6n*mulL(tU,tU)+2n*mulU(tU,mulU(tU,tU));}
function weight(i,m,inner){
  const iB=BigInt(i),mB=BigInt(m),L=zL*iB/mB,R=cd(zU*iB,mB);
  const g=S-fL(L,R);
  return inner ? cd(mulU(g,expPlus(GU(R))[1])*mB,iB*iB)
               : cd(g*mB,iB);
}
const F=Array(Q),C=Array(Q3+1).fill(0n);
for(let i=Q/2;i<Q;i++)F[i]=weight(i,Q,false);
// C increments already include the actual inner width 1/(3Q).
for(let i=Q;i<Q3;i++)C[i+1]=C[i]+weight(i,Q3,true);
let pure=0n,soft=0n,extra=0n,np=0,ns=0,ne=0;
const iHv=Number(cd(v*q,zL)); // extra can meet only boxes with lower first <v/z.
const lh=Number(h*q3/zU); // all nontrivial inner lower endpoints above Q.
if(lh<Q) throw Error('unsupported extra inner endpoint');
for(let i=Q/2;i<Q;i++)for(let j=Q/2;j<=i;j++){
  let l=3*Q-i-j,hH=3*j;
  if(j<i && l<hH){
    pure+=q3*BigInt(hH-l)*S/(BigInt(l)*BigInt(hH)*BigInt(i+1)*BigInt(j+1));np++;
  }
  l-=2; hH+=3;
  if(l<hH){soft+=cd(F[i]*F[j]*(C[hH]-C[l]),S*S*q*q);ns++;}
  if(i<iHv){
    let lE=Math.max(lh,Number(U*q3/zU)-3*(j+1));
    let hE=Math.min(hH,l+2);
    if(lE<hE){extra+=cd(F[i]*F[j]*(C[hE]-C[lE]),S*S*q*q);ne++;}
  }
}
const A=divL(cL,zU),AB=divU(cU,zL);
const base=mulU(AB,expPlus(GU(zU))[1]);
const pure3=mulL(A,pure), soft3=mulU(AB,soft),other3=mulU(AB,extra);
const pureTail=divU(2n*S,D)-A-pure3;
const attenuation=invExp(mulL(6n*S+6n*cap,D-2n*cap)-GU(cap),
                         mulU(6n*S+6n*cap,D-2n*cap)-GL(cap))[1];
const tail=mulU(attenuation,pureTail), K=base+soft3+other3+tail;
const out={np,ns,ne,cL,cU,base,pure3,soft3,other3,pureTail,attenuation,tail,K};
const oldK=8062913893037779725918562085750n;
if(K>=oldK || K>=7619n*S/1000n)throw Error('no improvement');

function atan(inv) {
  let l=0n,u=0n,p=inv; 
  for(let i=0n;i<48n;i++){const d=(2n*i+1n)*p,a=S/d,b=cd(S,d);if(i%2n===0n){l+=a;u+=b;}else{l-=b;u-=a;}p*=inv*inv;}
  return [l,u+cd(S,97n*p)];
}
const [a,b]=atan(5n),[c,d]=atan(239n),piL=16n*a-4n*d,piU=16n*b-4n*c;
const i6L=ratL(21787,1944)+7n*piL**4n/(180n*S**3n)-cd(499n*piU**2n,324n*S);
const i6U=ratU(21787,1944)+cd(7n*piU**4n,180n*S**3n)-499n*piL**2n/(324n*S);
const km=3470451949765296265504977164801n,
      p6=103895121666362766058500000000n,d6=698591075200000000000000000n;
const seam=mulU(K,d6), costs=mulU(K-km,p6)+seam;
const r6L=-mulU(K,-i6L)-costs,r6U=-mulL(km,-i6U)+costs;
const outAll={...out,i6L,i6U,seam,r6L,r6U,
  lowerGain:r6L+2135449967708600887353799616449n,
  upperGain:-228583272738238542123139329263n-r6U};
return Object.fromEntries(Object.entries(outAll).map(([k,v])=>[k,v.toString()]));
})();
const expected={
  "np": "224251",
  "ns": "225600",
  "ne": "38781",
  "cL": "561459483549455679991050531884",
  "cU": "561459483584315672776236460064",
  "base": "7540273122845758176300047116858",
  "pure3": "287192105433089269723749732043",
  "soft3": "28258892324104230611813442846",
  "other3": "4301573728336430812077000292",
  "pureTail": "265705414671374179565640483170",
  "attenuation": "166943332351817994109725861616",
  "tail": "44357747349160836569230123614",
  "K": "7617191336247359674293167683610",
  "i6L": "-204973402618804243680852322703",
  "i6U": "-204973402618804243680852309186",
  "seam": "5321301885593167728025585813",
  "r6L": "-1997468921551943187370032942936",
  "r6U": "-275203049805610633470041684851",
  "lowerGain": "137981046156657699983766673513",
  "upperGain": "46619777067372091346902355588"
};
for(const k of Object.keys(expected))if(got[k]!==expected[k])throw Error(k+': '+got[k]+' != '+expected[k]);
console.log(JSON.stringify(got,null,2));
