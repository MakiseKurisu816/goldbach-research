// GPT and ZL. Directed adjusted lower-sieve and unchanged direct ledger.
const Q=10n**24n,M=1000000n,up=(a,b)=>(a+b-1n)/b;
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
function ck(x,m){if(!x)throw Error(m);}
function loglo(a,b){
 ck(a>=b&&b>0n,"log arguments");const x=a-b,y=a+b;
 let r=x,s=y,t=0n;
 for(let j=1n;j<=103n;j+=2n){t+=2n*Q*r/(j*s);r*=x*x;s*=y*y;}
 return t;
}
function loghi(a,b){ck(2n*(a-b)<=a+b,"upper log tail");return loglo(a,b)+53n;}
function g(D){
 const A=135100n,z=max(0n,D-4n*A);
 return 2n*M*loglo(D-A,A)/D+Q*2n*M*z**3n*(4n*A-z)/(D*24n*A*A*(3n*A+z)*(2n*A+z));
}
const a=135200n;
function cell(start,end,fn){
 let result=0n;for(let s=start;s<end;){const h=min(s+10n,end);result+=fn(s,h);s=h;}return result;
}
function price(d,start,noOrdinaryB4=false){
 let prev=d,b4=0n,bx=0n,a6=0n;
 for(let C=start;C<=580600n;C+=100n){
  const D=C-10n,p=D-prev,v=2n*C-M+100n,u=(2n*M-218750n-2n*C-100n)/3n,w=u-v;
  const A=C<=578000n?u:min(u,C-a-up(3n*v,2n)-20n),W=A-v;
  ck(a<v&&v<A&&A<=u&&0n<p&&p<2n*w&&C-v>3n*a&&C-u>2n*a&&C-A>a+up(3n*v,2n),"cap reserves");
  ck(4n*a<571350n&&a+up(5n*v,2n)<571350n&&2n*u>3n*a&&u+a>2n*v&&w+a>v&&3n*u>C,"prior tests");
  ck(2n*C-v+1n<M&&218750n+2n*C+3n*u+1n<2n*M&&39n*C+34n*u+16n<32n*M,"spectral walls");
  ck(D<13n*w&&2n*D<12n*w+3n*u,"residual ratio");
  if(!noOrdinaryB4) b4+=cell(w,a/2n,(s,h)=>up(4n*p*(h-s)*M*loghi(a,2n*s)**3n,6n*s*(2n*s-p)**2n*Q**2n));
  b4+=cell(w,min(a/2n,v-u/2n),(s,h)=>up(4n*p*(h-s)*M*loghi(v-s,u-v+s)**3n,6n*s*(2n*s-p)**2n*Q**2n));
  bx+=cell(u-a,v/2n,(s,h)=>up(2n*p*(h-s)*M*loghi(v-s,s)*loghi(a,u-h)**2n,s*(2n*s-p)**2n*Q**2n));
  a6+=cell(w,v/2n,(s,h)=>up(4n*p*(h-s)*(h-W)*M*loghi(a,s)*loghi(v,2n*s)**3n,6n*s*(2n*s-p)**2n*(A-h-v/2n)*Q**3n));
  a6+=cell(w,up(v,3n),(s,h)=>up(4n*p*(h-s)*M*loghi(a,s)*loghi(v-2n*s,s)**4n,24n*s*(2n*s-p)**2n*Q**4n));
  prev=D;
 }
 return [g(prev)-b4-bx-a6,b4,bx,a6];
}
const [F,b4,bx,a6]=price(571350n,571500n), [Fc,cb4]=price(571350n,571500n,true);
let extra2=0n,extra3=0n,c2=0,c3=0;
const base=998n*2316585751251138383618545n*F/(1000n*Q);
const memo=new Map();
function diff(D){if(!D)return 0n;if(!memo.has(D))memo.set(D,max(0n,g(BigInt(D))-F));return memo.get(D);}
let R2=0n,R3=0n,n2=0,n3=0;
for(let i=300;i<=489;i++){
 const z=diff(Math.min(999500-1000*(i+1),356150+600*i));
 if(z){R2+=998n*z/BigInt((i+1)*(999-i));n2++;}
}
const old=i=>i>=960&&i+1<=1998?Math.min(999500-250*(i+1),356150+150*i):0;
const w=i=>197*Math.max(1164-i,0);
for(let r=1;r<=2;r++){const m=4000-r;
 for(let i=460;3*i<=m;i++)for(let j=Math.max(i,1146-i);2*j<=m-i;j++){
  const k=m-i-j,Z=Math.max(...[i,j,k,3999-i,3999-j,3999-k].map(old));
  const W=232800-w(i)-w(j)-w(k),f=i===k?6:i===j||j===k?2:1;
  const z=diff(Z);
  if(W>0&&[i,j,k].some(t=>(542<=t&&t<=932)||(1082<=t&&t<=1332))){
   const gap=max(0n,Fc-F-z); if(gap>0n){extra3+=gap*998n*4000n*BigInt(W)/(2000n*232800n*BigInt(f*(i+1)*(j+1)*(k+1)));c3++;}
  }
  if(W>0&&z){
   R3+=z*998n*4000n*BigInt(W)/(2000n*232800n*BigInt(f*(i+1)*(j+1)*(k+1)));
   n3++;
  }
 }
}
for(let i=1353;i<=3332;i++){
 if(2334<=i&&i<2705)continue;const W=2910000n-985n*BigInt(Math.max(2910-i,0));
 extra2+=998n*(Fc-F)*10000n*W/(1000n*2910000n*BigInt((i+1)*(10000-i)));c2++;
}
const rough=base+R2+R3+extra2+extra3;
const aug=7263234000000000000000000n+3621975000000000000000000n+1000000000000000000000n-rough;
const orig=aug+54923430137381626098055n;
ck(orig<1433n*Q/1000n,"original upper");
console.log([F,b4,bx,a6,Fc,cb4,base,R2,R3,n2,n3,extra2,extra3,c2,c3,rough,orig,aug].map(String).join(' '));