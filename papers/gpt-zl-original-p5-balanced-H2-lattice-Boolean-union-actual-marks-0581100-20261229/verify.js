// Exact finite lattice Boolean-union certificate. All exponents are 10^-6 ticks.
// All candidate/score/gate arithmetic is exact integer arithmetic.
function candidates(qlo,qcap){
 const s=new Set();
 for(let T=10000;T<=24000;T+=100)s.add(T);
 for(let m=3;m<=17;m++)for(const k of [0,5,15,30,60,100]){
  let T=Math.ceil(qlo/m)+k;if(T>=10000&&T<=24000)s.add(T);
  T=Math.floor(qcap/m)-k;if(T>=10000&&T<=24000)s.add(T);
 }
 return [...s].sort((a,b)=>a-b);
}
const cache=new Map();
function dp(tau,Qcap){
 const key=tau+'/'+Qcap;
 if(cache.has(key))return cache.get(key);
 const kmin=Math.ceil(30000/tau),mmax=Math.floor(Qcap/tau);
 const table=Array.from({length:7},()=>new Int32Array(mmax+1));table[0][0]=1;
 for(let k=kmin;k<=mmax;k++)
  for(let j=6;j>=1;j--)
   for(let m=mmax;m>=k;m--)table[j][m]+=table[j-1][m-k];
 const out={kmin,mmax,table};cache.set(key,out);return out;
}
function evaluate(D,Qcap,Rcap,tau){
 const mD=Math.floor(D/tau),rem=D-mD*tau;
 if((mD+1)*tau<D+120)return null;
 const wMax=Math.min(800,Math.floor((rem-20)/19));
 if(wMax<10)return null;
 const qlo=D+100-Rcap,{mmax,table}=dp(tau,Qcap),mlo=Math.ceil(qlo/tau);
 const widths=new Set([wMax]);
 for(let j=1;j<=6;j++)for(let m=mlo;m<=mmax;m++)if(table[j][m]){
  const w=Math.min(wMax,Math.floor((Qcap-m*tau)/j));
  if(w>=10)widths.add(w);
 }
 let best=null;
 for(const w of widths){
  const cnt=Array(7).fill(0);
  for(let j=1;j<=6;j++)for(let m=mlo;m<=mmax;m++)
   if(m*tau+j*w<=Qcap)cnt[j]+=table[j][m];
  if(cnt.slice(2).reduce((a,b)=>a+b,0)===0)continue;
  let sc=0;for(let j=2;j<=6;j++)sc+=cnt[j]*(60/(j-1));
  const score=sc*w*w;
  if(!Number.isSafeInteger(score))throw Error('Integer score failed');
  if(!best||score>best.score||score===best.score&&w>best.w)
   best={tau,w,cnt,score};
 }
 return best;
}
let rows=[];
const stats={minw:Infinity,maxw:0,widthsum:0,subsets:0,
 rankCounts:[0,0,0,0,0,0,0],maxsub:0,minsub:Infinity,wide:0,
 single:0,atleast10:0,maxbands:0};
let hash=2166136261,area=0n;
for(let a=401000;a<449000;a+=1000){
 if(a===437000)continue;
 const ah=a+1100,Rcap=a-250,
 Qcap=Math.min(1000000-2*ah,166666,Math.floor((82000000-100*ah)/242))-150;
 const end=Math.min(583000,Math.floor((Rcap+Qcap-300)/100)*100);
 for(let D=543000;D<end;D+=100){
  let best=null;
  for(const tau of candidates(D+100-Rcap,Qcap)){
   const e=evaluate(D,Qcap,Rcap,tau);
   if(e&&(!best||e.score>best.score||e.score===best.score&&e.w>best.w))best=e;
  }
  if(!best)throw Error('Empty cell');
  const {tau,w,cnt}=best,mD=Math.floor(D/tau);
  if(mD*tau+19*w>D-20||(mD+1)*tau<D+120)throw Error('Nonresonance fails');
  const n=cnt.reduce((a,b)=>a+b,0);
  const nb=Math.floor(Qcap/tau)-Math.ceil(30000/tau)+1;
  stats.minw=Math.min(stats.minw,w);stats.maxw=Math.max(stats.maxw,w);
  stats.widthsum+=w;stats.subsets+=n;
  for(let j=1;j<=6;j++)stats.rankCounts[j]+=cnt[j];
  stats.maxsub=Math.max(stats.maxsub,n);stats.minsub=Math.min(stats.minsub,n);
  if(w>=100)stats.wide++;if(cnt[1])stats.single++;
  if(n>=10)stats.atleast10++;stats.maxbands=Math.max(stats.maxbands,nb);
  const row=[a,D,tau,w,...cnt.slice(1)];rows.push(row);
  for(const v of row)for(let k=0;k<4;k++)
   hash=Math.imul(hash^((v>>>(8*k))&255),16777619)>>>0;
  // Independent enumeration of all distinct band subsets, to verify the DP
  // and count the genuine singleton-angle intervals geometrically.
  const ks=[];for(let k=Math.ceil(30000/tau);k<=Math.floor(Qcap/tau);k++)ks.push(k);
  const actual=Array(7).fill(0);
  function comb(s,sum,j){
   if(sum*tau+j*w>Qcap)return;
   if(j>0&&sum*tau>=D+100-Rcap){
    actual[j]++;
    if(j===1)area+=BigInt(w)*10n**18n/BigInt(sum*tau+w);
   }
   if(j===6)return;
   for(let i=s;i<ks.length;i++)comb(i+1,sum+ks[i],j+1);
  }
  comb(0,0,0);
  if(actual.some((v,j)=>v!==cnt[j]))throw Error('DP vs direct subsets');
 }
}
if(rows.length!==11757||stats.minw!==145||stats.maxw!==800||
 stats.widthsum!==7793534||stats.subsets!==116380||
 stats.rankCounts.join(',')!=='0,20281,70748,25351,0,0,0'||
 stats.maxsub!==32||stats.minsub!==2||stats.wide!==11757||
 stats.single!==11757||stats.atleast10!==4954||stats.maxbands!==14||
 hash!==0x7ce7f0cf||area!==89738252346267056364n)
 throw Error('Exact replay receipt differs');
console.log(JSON.stringify({cells:rows.length,stats,hash:hash.toString(16),
 singletonAngularLowerTicks:area.toString()}));
