'use strict';
// Exact integer micro-angle ticks and 10^-24 main-term ticks.
'use strict';
// Run in Node.js. Unit angular ticks: 10^-6; main-term integer ticks: 10^-24.
const E=1000000,b=249980,eta=5,Q=10n**24n,D0=499640;
const up=(a,b)=>(a+b-1n)/b;
const LW=(()=>{const Q=10n**24n,S=20000n,N=Number(15n*S);
const min=(...v)=>v.reduce((a,b)=>a<b?a:b),max=(...v)=>v.reduce((a,b)=>a>b?a:b),ce=(a,b)=>(a+b-1n)/b;
const vL=Array(N+1).fill(Q),vU=Array(N+1).fill(Q),rL=Array(N+1).fill(Q),rU=Array(N+1).fill(Q);
for(let i=Number(S+1n);i<=N;i++){const k=BigInt(i),j=k-S;rL[i]=max(0n,rL[i-1]-ce(rU[i-1-Number(S)],k-1n));rU[i]=rU[i-1]-rL[i-Number(S)]/k;
 if(i>Number(2n*S)){vL[i]=vL[i-1]+vL[i-1-Number(S)]/j;vU[i]=vU[i-1]+ce(vU[i-Number(S)],j-1n);}}
function fLow(n,d){const s=S*n/d;if(s<=2n*S)return 0n;if(s>15n*S)throw Error('delay overflow');return max(0n,S*(vL[Number(s)]-rU[Number(s-S)])/s);}
function FUp(n,d){const s=S*n/d;if(s<=S)throw Error('bad upper level');if(s<=3n*S)return ce(2n*Q*d,n);
if(s>15n*S)throw Error('delay overflow');return ce(S*(vU[Number(s)]+rU[Number(s-S)]),s);}

return {fLow,FUp,vU,S};})();

const V=x=>Number([BigInt(E+x)/2n,(32n*BigInt(E)-34n*BigInt(x))/39n,(57n*BigInt(E)-96n*BigInt(x))/64n].reduce((a,b)=>a<b?a:b));
const b2=BigInt(b)**2n,K=3391366285000000000000000n,qq=b2*100n;const f=n=>n<2?1n:BigInt(n)*f(n-1);
const mw=[10,12,13,15,16,18,20,22,24,26,28,30,33,35,38,41,44,100];
let H=0n,zt=0n,count=0,good=0; const rows=mw.map(()=>[0,0n,0n,0n]);
for(let x=130000;x<197900;x+=10){
 const X=Math.min(x+10,197900),D=Math.min(V(x),V(X))-30;
 if(2*X>=D||D-X<=X)throw Error('true marked singleton');
 const j=Math.min(17,Math.floor((x-80000)/5000)),m=BigInt(mw[j]),
 y=BigInt(x),Y=BigInt(X),wlo=m*b2-100n*Y**2n,whi=m*b2-100n*y**2n;
 if(wlo<=0n)continue;
 const rate=LW.fLow(BigInt(D-X),Y),dx=Y-y;
 const h=wlo*rate*dx*BigInt(E)/(qq*Y**2n);
 let z=0n;
 for(let r=5; r*x<E;r++){
  const a0=BigInt(E-r*x);
  z+=up(Q*whi*dx*BigInt(E)*a0**BigInt(r-2),qq*y**BigInt(r)*f(r-2)*f(r-1));
 }
 const cost=up(K*z,Q);if(h<=cost)continue;
 H+=h;zt+=cost;rows[j][0]++;rows[j][1]+=h;rows[j][2]+=cost;rows[j][3]+=z;
}
const coupon=H-zt, final=5085775890003953048841759n+coupon;
console.log(JSON.stringify([H,zt,coupon,final].map(String)));
console.log(JSON.stringify(rows.map(r=>r.map(String))));
const expectGlobal=["107354729071470014792794","5313710664519035845544","102041018406950978947250","5187816908410904027789009"],expectRows=[["0","0","0","0"],["0","0","0","0"],["0","0","0","0"],["0","0","0","0"],["0","0","0","0"],["0","0","0","0"],["0","0","0","0"],["0","0","0","0"],["0","0","0","0"],["0","0","0","0"],["223","322237882125323806227","285946116997451061875","84315904849968472743"],["190","213310946589983315579","140033927802608065238","41291301509358510693"],["359","694022920463956666939","319435147781314718106","94190695117237894558"],["288","411400131122719182644","138993003025280349749","40984367757633808524"],["409","751612060672687670117","176297997534090385758","51984357547533496681"],["500","1031756444083528888608","166061954770932724801","48966092369740216526"],["500","1185513628081324848984","128990160986851600575","38034865640250828973"],["3290","102744875058330490413696","3957952355620506939442","1167067200357128907940"]];
if(JSON.stringify([H,zt,coupon,final].map(String))!==JSON.stringify(expectGlobal)||JSON.stringify(rows.map(r=>r.map(String)))!==JSON.stringify(expectRows))throw Error('directed coupon mismatch');
