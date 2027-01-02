// R109 exact finite arithmetic audit of canonical rough band blocks.
// Not a numerical test of asymptotic AP estimates.
'use strict';
const MAX=1200, band=p=>p<5?0:p<11?1:p<23?2:3;
const fac=Array.from({length:MAX+1},()=>[]), mu=Array(MAX+1).fill(1), divs=Array.from({length:MAX+1},()=>[]);
for(let n=1;n<=MAX;n++){let m=n;for(let p=2;p*p<=m;p++){if(m%p)continue;let a=0;while(m%p===0){m/=p;a++}fac[n].push([p,a]);}if(m>1)fac[n].push([m,1]);mu[n]=fac[n].some(x=>x[1]>1)?0:(fac[n].length%2?-1:1);for(let d=1;d*d<=n;d++)if(n%d===0){divs[n].push(d);if(d*d!==n)divs[n].push(n/d)}}
const blocks=n=>{let b=[1,1,1,1];for(let[p,e]of fac[n])b[band(p)]*=p**e;return b};
const B=Array.from({length:MAX+1},(_,n)=>n?blocks(n):[0,0,0,0]);
const roughSF=n=>!fac[n].some(([p,e])=>p>=5&&e>1);
const rank=n=>fac[n].filter(([p])=>p>=5).length;
const chosen=(mask,j,type)=>!!(mask&(1<<(2*(j-1)+type)));
const select=(mask,d,t)=>{
 let s=1;for(let j=1;j<=3;j++){if(chosen(mask,j,0))s*=B[d][j];if(chosen(mask,j,1))s*=B[t][j]}return s
};
const maskGood=(mask,d,t,short)=>{
 if(short&&(B[d][0]!==1||B[t][0]!==1))return false;
 for(let j=1;j<=3;j++)for(let ty=0;ty<=1;ty++){
  const x=(ty===0?B[d]:B[t])[j];
  if(chosen(mask,j,ty)!==short&&x!==1)return false;
 }
 return true;
};
// Fixed block conditions, artificial but test exact independent allocation and clips.
const chart=(d,t)=>B[d][1]<=143&&B[t][1]<=77&&B[d][2]<=221&&B[t][2]<=323&&B[d][3]<=529&&B[t][3]<=667;
let fibers=0, comparisons=0, peeled=0, bounds=0, masks=0;
for(let mask=1;mask<64;mask++){
 masks++;const alpha=Array(MAX+1).fill(0),beta=Array(MAX+1).fill(0);
 for(let s=1;s<=MAX;s++){
  if(!roughSF(s)||rank(s)>4||B[s][0]!==1)continue;
  for(let d of divs[s]){const t=s/d;if(maskGood(mask,d,t,true)&&chart(d,t))alpha[s]+=mu[d]}
  if(Math.abs(alpha[s])>2**rank(s))throw Error('short rank envelope');bounds++;
  if(s===1)continue;
  const p=fac[s].at(-1)[0],r=s/p,j=band(p);let x=0;
  for(let d of divs[r]){const t=r/d;if(!maskGood(mask,d,t,true))continue;
   if(chosen(mask,j,0)&&chart(d*p,t))x+=mu[d*p];
   if(chosen(mask,j,1)&&chart(d,t*p))x+=mu[d];
  }
  if(x!==alpha[s])throw Error('largest-prime allocation');peeled++;
 }
 for(let k=1;k<=MAX;k++)for(let d of divs[k]){let t=k/d;if(maskGood(mask,d,t,false)&&chart(d,t))beta[k]+=mu[d]}
 for(let n=1;n<=MAX;n++){if(!roughSF(n))continue;let raw=0,conv=0;
  for(let d of divs[n]){let t=n/d,s=select(mask,d,t);if(s>=20&&s<=200&&rank(s)<=4&&chart(d,t))raw+=mu[d]}
  for(let s of divs[n])if(s>=20&&s<=200)conv+=alpha[s]*beta[n/s];
  if(raw!==conv)throw Error('exact canonical dyad regrouping');comparisons++;if(raw!==0)fibers++;
 }
}
const out={MAX,masks,bounds,peeled,comparisons,nonzeroFibers:fibers,failed:0};if(typeof text==='function')text(out);else console.log(JSON.stringify(out));
