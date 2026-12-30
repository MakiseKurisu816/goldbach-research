'use strict';
const Q=10n**24n,N=400,A=3*N/10, h=BigInt(N), half=N/2;
function flog(a,b) {
  if(a<b)throw Error('nonpositive');
  let u=a-b,v=a+b,U=u,V=v,r=0n;
  for(let j=0n;j<32n;j++,U*=u*u,V*=v*v)r+=2n*Q*U/((2n*j+1n)*V);
  return r;
}
function dp(k) {return Math.min(6*k+N,6*(N-k));}
let f=[];
for(let i=140;i<196;i++){
 let l=BigInt(Math.min(dp(i),dp(i+1))), u=BigInt((6*i<=5*N/2&&6*(i+1)>=5*N/2)?7*N/2:Math.max(dp(i),dp(i+1)));
 let b=6n*h; if(l*100n<51n*b||u*12n>7n*b)throw Error('D bounds');
 let v=2n*b*flog(6n*l-b,2n*b)/u + (6n*l-2n*b)*flog(6n*u-b,6n*u-2n*b)/l;
 f[i]=8n*v/9n;
}
function s(t){return t<=0?0:t*t;}
function cdf(t,x,y){return s(t)-s(t-x)-s(t-y)+s(t-x-y);}
let mass=0n,bank=0n,ct=0,geometry=0;
for(let z=1;z<68;z++)for(let y=1;y<=z;y++)for(let x=1;x<=y;x++){
 const alo=x+y+z,ahi=alo+3;
 if(ahi>A)continue;
 const u0=half-ahi, zu=z+1;
 const sym=x===z?6:(x===y||y===z?2:1);
 const cl=2*(x+1)*(y+1),cu=2*x*y;
 for(let i=140;i<196;i++){
  const tlo=N-ahi-i-1,thi=N-alo-i;
  const g=i-2*Math.max(zu,i+1-u0),j=tlo-2*Math.max(zu,thi-u0);
  if(g<=0||j<=0)continue;
  geometry++;
  const wn=cdf(half-i-1,x+1,y+1)*cu-cdf(half-i-z,x,y)*cl;
  if(wn<=0)continue;
  ct++;
  const den=h*BigInt(sym)*BigInt(zu)*BigInt(cl)*BigInt(cu)*BigInt(i+1)**2n*BigInt(thi)**2n;
  const num=32n*BigInt(wn)*BigInt(g)*BigInt(j);
  mass+=Q*num/den;
  bank+=f[i]*num/den;
 }
}
console.log(JSON.stringify({geometry,ct,mass:mass.toString(),bank:bank.toString()}));
const upper=28416010126222583216772228933892n-bank*10n**6n;
const gap=upper-23224035570282504152234574000000n;
if(geometry!==1629758||ct!==1533815||mass!==10523030390014205294312n||bank!==17363103380442415217962n||upper!==28398647022842140801554266933892n||gap!==5174611452559636649319692933892n)throw Error('exact receipt mismatch');
console.log(JSON.stringify({upper:upper.toString(),gap:gap.toString(),scale:'1e30'}));
