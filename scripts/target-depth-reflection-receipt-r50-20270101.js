"use strict";
const S=10n**24n,N=1000n;
const cd=(n,d)=>(n+d-1n)/d;
function sqrt(n){let l=0n,h=1n;while(h*h<n)h*=2n;while(h-l>1n){let m=(h+l)/2n;if(m*m>=n)h=m;else l=m;}return n===0n?0n:h}
function expHi(n,d){if(n<0n)throw Error("negative exponent");let z=S,p=1n,q=1n;for(let k=1n;k<=30n;k++){p*=n;q*=d*k;z+=S*p/q;}return cd(S*S,z)}
function cap(qn,qd,theta,K){return [2n*K*qn*1000n,K*qn*1000n-theta*qd]}
function tauHi(p,k,s){const pk=p**k,phi=pk-pk/p;let z=sqrt(cd(s*pk*S*S,phi*phi));return z>S?S:z}
function rec(p,k,s,theta,mode,Tn,K){
 let tt=theta+1n,sum=0n;let [n,d]=cap(1n,1n,tt,K),P=sqrt(cd((n-d)*S*S,d));
 for(let i=0n;i<N;i++){let [a,b]=cap(2n*N-i-1n,2n*N,tt,K);sum+=sqrt(cd((a-b)*S*S,b))}
 let I=cd(sum,N),tau=tauHi(p,k,s),R=P+cd(tau*I,S);
 let cnum=125000n-64n*Tn*Tn,cden=125000n;
 let En=expHi(44n*(200000n-(mode===1?972n:486n)*theta),10000n*theta);
 let num=En*cden,den=cnum;
 if(mode===1){num*=255n*(129600n+625n*Tn*Tn);den*=1000n*129600n}
 let E=cd(num,den),v=cd(R*sqrt(E*S),2n*S);
 return [p,k,s,theta,mode,Tn,K,tau,R,v,cd(v,10n**18n)].map(String)
}
const cases=[
[2n,6n,1n,140n,0,5n,4n],[2n,6n,1n,123n,1,5n,4n],
[3n,4n,1n,143n,0,5n,4n],[3n,4n,1n,125n,1,5n,4n],
[17n,2n,1n,147n,0,5n,3n],[17n,2n,1n,128n,1,5n,3n],
[17n,2n,1n,147n,0,5n,4n],[17n,2n,1n,128n,1,5n,4n],
[101n,2n,1n,150n,0,5n,4n],[101n,2n,1n,130n,1,5n,4n],
[17n,2n,16n,140n,0,5n,4n],[17n,2n,16n,123n,1,5n,4n],
[101n,2n,100n,146n,0,5n,4n],[101n,2n,100n,127n,1,5n,4n]
];
let out=cases.map(c=>rec(...c));
const expected=[["2","6","1","140","0","5","4","250000000000000000000000","1298442942728045440159336","82150922898186383598379","82151"],["2","6","1","123","1","5","4","250000000000000000000000","1292495450804255657868391","82471956946433118928220","82472"],["3","4","1","143","0","5","4","166666666666666666666667","1211887775076413684913640","81900543170309166665830","81901"],["3","4","1","125","1","5","4","166666666666666666666667","1206133096841928399322046","81494761234164475546809","81495"],["17","2","1","147","0","5","3","62500000000000000000000","1117552739407900125851299","82120967442400477247954","82121"],["17","2","1","128","1","5","3","62500000000000000000000","1110316116693315151195782","81472378525024401907141","81473"],["17","2","1","147","0","5","4","62500000000000000000000","1103508117549652140389812","81088928511537063118760","81089"],["17","2","1","128","1","5","4","62500000000000000000000","1098150804839120391012922","80579716626887073646811","80580"],["101","2","1","150","0","5","4","10000000000000000000000","1049028842540195147297013","81841209658893964987783","81842"],["101","2","1","130","1","5","4","10000000000000000000000","1043769748038793389064267","80748777047969952842386","80749"],["17","2","16","140","0","5","4","250000000000000000000000","1298442942728045440159336","82150922898186383598379","82151"],["17","2","16","123","1","5","4","250000000000000000000000","1292495450804255657868391","82471956946433118928220","82472"],["101","2","100","146","0","5","4","100000000000000000000000","1142690228392507944510558","82264207723067201109690","82265"],["101","2","100","127","1","5","4","100000000000000000000000","1137074123961955261131353","81207756052524950563179","81208"]];
if(JSON.stringify(out)!==JSON.stringify(expected))throw Error('receipt mismatch');
function gcd(a,b){while(b){let z=a%b;a=b;b=z}return a}
function mod(a,n){return ((a%n)+n)%n}
function trim(a){while(a.length>1&&a[a.length-1]===0)a.pop();return a}
function divrem(a,b){a=a.slice();let q=Array(Math.max(1,a.length-b.length+1)).fill(0);for(let i=a.length-b.length;i>=0;i--){let u=a[i+b.length-1]/b[b.length-1];if(!Number.isInteger(u))throw Error("noninteger polynomial division");q[i]=u;for(let j=0;j<b.length;j++)a[i+j]-=u*b[j]}return [trim(q),trim(a)]}
let memo={};
function cyclo(n){if(memo[n])return memo[n];let a=Array(n+1).fill(0);a[0]=-1;a[n]=1;for(let d=1;d<n;d++)if(n%d===0){let q,r;[q,r]=divrem(a,cyclo(d));if(r.some(x=>x))throw Error("cyclo");a=q}return memo[n]=a}
function test(p,h,v,Nu){
 const q=p**h, Nq=p**v*Nu, phi=q-q/p,k=h-v,pk=p**k,phik=pk-pk/p;
 const units=[];for(let a=1;a<q;a++)if(gcd(a,q)===1)units.push(a);
 let chars=[],src,ord,ev;
 if(p!==2){
  let g,idx;for(let a of units){let arr=new Map(),z=1;while(!arr.has(z)){arr.set(z,arr.size);z=z*a%q}if(arr.size===phi){g=a;idx=arr;break}}
  if(!g)throw Error("primitive root");ord=phi;chars=Array.from({length:ord},(_,i)=>i);src=1;ev=(ch,a)=>mod(ch*idx.get(a),ord)
 } else {
  if(h<3)throw Error("test h>=3");ord=2**(h-2);let idx=new Map(),z=1;for(let j=0;j<ord;j++){idx.set(z,[0,j]);idx.set(q-z,[1,j]);z=z*5%q}
  chars=Array.from({length:2*ord},(_,i)=>i);src=ord+1;ev=(ch,a)=>{let [s,j]=idx.get(a);return mod(Math.floor(ch/ord)*s*(ord/2)+(ch%ord)*j,ord)}
 }
 const pol=cyclo(ord);
 let support=0,zero=0,exact=0;
 for(let ch of chars){
   let amp=Array(ord).fill(0);
   for(let a of units)amp[mod(ev(ch,mod(Nq-a,q))-ev(src,a),ord)]++;
   let sq=Array(ord).fill(0);
   for(let i=0;i<ord;i++)if(amp[i])for(let j=0;j<ord;j++)if(amp[j])sq[mod(i-j,ord)]+=amp[i]*amp[j];
   let same=true,primitive=false;
   for(let a of units)if(a%pk===1&&ev(ch,a)!==ev(src,a))same=false;
   if(k>=2){for(let a of units)if(a%(pk/p)===1&&ev(ch,a)!==ev(src,a))primitive=true}
   else {for(let a of units)if(ev(ch,a)!==ev(src,a))primitive=true}
   let target=same?(k>=2?(primitive?pk:0):(primitive?pk:1))*((phi/phik)**2):0;
   let rem=divrem(sq,pol)[1];if(rem.length!==1||rem[0]!==target)throw Error("matrix mismatch "+[p,h,v,ch,rem,target]);
   if(target)support++;else zero++;exact++;
 }
 if(k>=2&&support!==p**(k-2)*(p-1)**2)throw Error("support");
 return [p,h,v,k,q,ord,support,zero,exact]
}
let data=[[2,7,1,3],[2,6,3,1],[3,5,1,2],[3,5,2,1],[5,3,1,2],[3,3,2,1],[2,4,3,1]].map(x=>test(...x));
if(JSON.stringify(data)!==JSON.stringify([[2,7,1,6,128,32,16,48,64],[2,6,3,3,64,16,2,30,32],[3,5,1,4,243,162,36,126,162],[3,5,2,3,243,162,12,150,162],[5,3,1,2,125,100,16,84,100],[3,3,2,1,27,18,2,16,18],[2,4,3,1,16,4,1,7,8]]))throw Error('local matrix exact receipt mismatch');
for(const r of out)console.log(r.join('\t'));for(const r of data)console.log('local',...r);
