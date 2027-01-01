'use strict';
const S=10000,Q=10n**24n,ceil=(a,b)=>(a+b-1n)/b;
function cap(t2,w){return Math.min(2475,Math.floor((S-2-t2-2*w)/2),Math.floor((32*(2*S-2-5*t2-2*w)-7*S)/32),Math.floor((16*(2*S-2)-73*t2-39*w)/23));}
function bank(k,H){let all=(1<<k)-1,cuts=[300,350,400,450,500,550,580],counts=cuts.map(()=>0),mass=cuts.map(()=>0n),massUpper=cuts.map(()=>0n),maxv=0;
const patterns=[[[1930,1940],[4000,4010]],[[1948,1949],[4021,4022]],[[1850,1860],[3890,3900]]],overlap=(a,I)=>a<=I[1]&&a+H>=I[0];
const log=x=>{let L=0n;for(let p of [1n,3n,5n,7n])L+=2n*Q*BigInt(H)**p/(p*BigInt(2*x+H)**p);return L;};
function rec(xs,E){if(xs.length<k){for(let i=xs.length?xs.at(-1)+H:H;i<4500;i+=H){if(E+i+(k-xs.length)*H+11>6000)break;rec([...xs,i],E+i);}return;}if(E<5250||E+k*H+11>6000)return;
if(k===2&&patterns.some(P=>overlap(xs[0],P[0])&&overlap(xs[1],P[1])))return;
let ss=[0];for(let a=1;a<=all;a++){let p=a&-a;ss[a]=ss[a^p]+xs[31-Math.clz32(p)]+H;}
let best=0;for(let a=1;a<all;a++){let t2=ss[a],w=ss[all^a]+11,v=cap(t2,w);if(v>best){if(v>0&&(S-2*v-t2-2*w<2||32*(2*S-v-5*t2-2*w)-7*S<64||16*2*S-23*v-73*t2-39*w<32))throw Error("margin");best=v;}}
maxv=Math.max(maxv,best);
let C=Q,CU=Q;for(let x of xs){C=C*log(x)/Q;CU=ceil(CU*ceil(Q*BigInt(H),BigInt(x)),Q);}
for(let j=0;j<cuts.length;j++)if(best>=cuts[j]){counts[j]++;mass[j]+=C;massUpper[j]+=CU;}
}
rec([],0);console.log({k,H,counts,mass:mass.map(String),massUpper:massUpper.map(String),maxv});const expected={2:[75,58,44,32,21,13,10],4:[24493,18340,13474,8621,4247,1841,959],6:[0,0,0,0,0,0,0]};
if(counts.join("/")!==expected[k].join("/"))throw Error("singleton counts");
return massUpper;}

const a=bank(2,50),b=bank(4,50),c=bank(6,100),Blist=[300,350,400,450,500,550,580];
const T=10n**80n,Sb=10000n;
function initialUpper(B){B=BigInt(B);let I=0n;
 for(let t=B+1n;t<=5000n;t++){
   const u=Sb-t-B,k=u/B;let prod=1n;for(let j=0n;j<k;j++)prod*=u-j*B;
   // true right-endpoint F(t)/(1-t), h_b<=1/b, dt=1/S.
   const fn=t*t*(3n*Sb-2n*t),fd=Sb*Sb*(Sb-t);
   I+=ceil(T*fn*B**k,fd*B*prod);
 }
 return I+1n; // baseline I_xi negligible, verified factorial bound below
}
let fac=1n;for(let j=1n;j<=4999n;j++)fac*=j;
if(T*3n*Sb*2n>=32n*fac)throw Error("baseline");
const result=Blist.map((B,j)=>{let mass=a[j]+b[j]+c[j],I=initialUpper(B),raw=ceil(mass*I,Q);return {B,massUpper:mass.toString(),Iupper:I.toString(),rawUpper:raw.toString()};});
console.log("singleton full initial raw upper Q=1e80",result);


const expRaw=["1314755039674477068389431966918760373811201855605415976235480229108","624910257276492384113782390478697922200438517579064988386585346903498","46769221638462389922709926619714188325261089661615265371465264422548483","904107023515716568087265979595160453511183291164937617648207590580609815","6390595911966373642907677906240441466167423908300191927575496488055206589","22954210501702957791912208080359276081856727973859667001221887176845407147","35667242302515873238833844698635503323492664327214629959847611780038946897"];
if(result.map(x=>x.rawUpper).join("/")!==expRaw.join("/"))throw Error("raw receipt mismatch");