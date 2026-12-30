"use strict";
const k=120n, S=10n**9n, Q=10n**30n, h=7, aw=49, av=30, A=665120776n;
const w=[360233888,339238987,321429380,304393674,288267257,269868736,252773723,235798150,220285773,206013518,192528865,180722915,170504928,161905797,154469880,147752651,141910866,136110322,130309778,124509233,118708689,112908145,107107601,101808476,82266876,74830860,67394943,61033319,56528175,51839205,47853476,44230709,40970906,38337010,35498947,32411347,29028840,25306055,21197622,16658170,11642329,6104729,0].map(BigInt);
const pos=[19925128,21064105,22062931,22633343,22956100,19895179,17071562,13346552,10109275,7182028,4157659,1972642,581607,0,0,0,0,0,0,0,0,0,0,0].map(BigInt);
const gw=i=>w[i-h]||0n, gp=i=>pos[i-h]||0n;
const ceil=(a,b)=>(a+b-1n)/b;
for(let i=1;i<w.length;i++)if(w[i]>w[i-1])throw Error("not decreasing");
if(k!==120n||w.length!==aw-h+1||pos.length!==av-h+1||gw(aw)!==0n||gp(av)!==0n)throw Error("bad profile");
let cnt=Array(18).fill(0), margin=null;
function dfs(r,rem,m,x,sw,sp,np,pr){
  if(r===1){
    if(rem<m)return;
    const rank=x.length+1,u=pr*BigInt(rem);
    const val=rank===2?6n*u*k*k-8n*u*u:rank===3?24n*u*k:rank===4?96n*u:0n;
    const supr=np+(rem<=av?1:0);
    const expr=A-(sw+gw(rem))+BigInt(Math.max(0,supr-1))*(sp+gp(rem));
    const gap=val*S-k**4n*expr;
    if(gap<0n)throw Error("vertex "+[...x,rem]+" "+gap);
    if(margin===null||gap<margin)margin=gap;
    cnt[rank]++;
    return;
  }
  for(let j=m;j*r<=rem;j++)dfs(r-1,rem-j,j,[...x,j],sw+gw(j),sp+gp(j),np+(j<=av?1:0),pr*BigInt(j));
}
for(let i=2;i<=Math.floor(120/h);i++)dfs(i,120,h,[],0n,0n,0,1n);
const H=24000, T=1200000n,Hn=BigInt(H), C=BigInt(h)*(T/k), D=685020n,Dold=599760n;
const lim=Number(ceil(D*Hn,C))+5;
const opt0=Array(lim).fill(0n),opt1=Array(lim).fill(0n),r0=Array(lim).fill(Q),r1=Array(lim).fill(Q);
for(let i=H;i<=2*H;i++)opt0[i]=opt1[i]=Q;
for(let i=H;i+1<lim;i++){
  const j=BigInt(i);
  if(i>=2*H){
   opt0[i+1]=opt0[i]+opt0[i-H]/(j+1n-Hn);
   opt1[i+1]=opt1[i]+ceil(opt1[i+1-H],j-Hn);
  }
  const low=r0[i]-ceil(r1[i-H],j);
  r0[i+1]=low>0n?low:0n;
  const hi=r1[i]-r0[i+1-H]/(j+1n);
  r1[i+1]=hi>Q?Q:hi;
  if(r1[i+1]<r0[i+1])throw Error("Dickman enclosure");
}
function fLowNumerator(R,C){
  if(R<=2n*C)return 0n;
  const i=Number(R*Hn/C);
  const v=opt0[i]-r1[i-H];
  return v>0n?v:0n;
}
function FUpNumerator(R,C){
  const i=Number(ceil(R*Hn,C));
  return opt1[i]+r1[i-H];
}
const base=fLowNumerator(D,C)*T/D;
const aEnd=255780n,bEnd=305280n, Delta=T/k;
let debit=0n;
for(let x=BigInt(h)*Delta;x<BigInt(aw)*Delta;x++){
 const band=x<aEnd?0:x<bEnd?1:2;
 const den=i=>band===0?2n*D-2n*i:band===1?2n*(1068750n-60n)-5n*i:2n*Dold-2n*i;
 const d=den(x), e=den(x+1n), u=x*d, v=(x+1n)*e, m=u<v?u:v;
 const j=Number(x/Delta), k=x%Delta; const w=gw(j)*(Delta-k)+gw(j+1)*k;
 if(e<=2n*C)throw Error("upper index below1");
 debit+=ceil(2n*T*w*FUpNumerator(d,2n*C),S*Delta*m);
}
const T2=12000n, d2=T2/k, C2=C/10n, D2=D/10n, L2=10n*T2;
let pair=0n;
for(let x=BigInt(h)*d2;x<BigInt(av)*d2;x++){
 const j=Number(x/d2),a=x%d2;
 const w0=gp(j)*(d2-a)+gp(j+1)*a, w1=gp(j)*(d2-a-1n)+gp(j+1)*(a+1n), w=w0<w1?w0:w1;
 if(w===0n)continue;
 for(let y=BigInt(h)*d2;y<BigInt(av)*d2;y++){
   const upper=(x>y?x+1n:y+1n)*10n,loUpper=(x>y?y+1n:x+1n)*10n;
   const cap=upper<=25578n?D2:106875n-6n-3n*upper/2n;
   const use=upper+2n*loUpper+24n<=cap?cap:Dold/10n;
   const R=use-10n*x-10n*y;
   const f=fLowNumerator(R-20n,C2);
   if(f===0n)continue;
   pair+=L2*w*f/(S*d2*(x+1n)*(y+1n)*R);
 }
}
const b=A*base/S-debit+pair, c=b-ceil(A*3391366285n*10n**21n,S);
console.log("vertex",cnt.join(","),String(margin),String(A));
console.log("main",String(base),"mark",String(debit),"pair",String(pair));
console.log("B",String(b),"C",String(c),"primeCredit",String(S-A));

function same(a,b){if(a!==b)throw Error("exact receipt "+a+" != "+b);}
same(cnt.join(","),"0,0,54,867,6336,25337,62239,101423,116263,97922,62740,31316,12384,3882,957,176,22,1");
same(margin,408706560000n);
same(base,9624781266051176434824277614657n);
same(debit,3462877285832981311780993270182n);
same(pair,225370355155746519973168568677n);
same(b,3164135053828986134235412249195n);
same(c,908466878649548974235412249195n);
