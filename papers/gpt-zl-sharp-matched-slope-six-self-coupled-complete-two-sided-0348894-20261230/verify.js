// GPT and ZL -- same-book genuine third-mark and delay source-adaptive receiver director
const n=1000,BS=100000,RS=1000000,S=10n**24n;
function fl(a,b){if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||b<=0)throw Error('unsafe');let q=Math.floor(a/b);while((q+1)*b<=a)q++;while(q*b>a)q--;return q}
const ce=(a,b)=>-fl(-a,b),cb=(a,b)=>(a+b-1n)/b;
let bands=[];
for(let l=310;l<490;l+=5)for(let w of [20,30,40]){let h=l+w;if(h>=500)continue;
let Q=Math.min(n-2*h,fl(57*n-50*h,217))-1,R=l-1,D=Q+R;if(D<=n/2||Q<=0)continue;
bands.push({l,h,Q,R,D});}
function length6(i,j,Q,R){let lo=Math.max(0,2*(i+1)-4*j),hi=i-j-1;if(hi<=lo)return 0;
if(i+1<=R||(j+1<=Q&&i+1-j<=R)||(i+1-j<=Q&&j+1<=R))return hi-lo;
let arr=[[2*(i+1-R),2*Q],[2*(i+1-j-Q),2*(R-j-1)],[2*(i+1-j-R),2*(Q-j-1)],[2*(i+1-Q),2*R]];
arr=arr.map(([a,b])=>[Math.max(lo,a),Math.min(hi,b)]).filter(([a,b])=>b>a).sort((a,b)=>a[0]-b[0]);
let prev=lo,len=0;for(let[a,b]of arr){a=Math.max(a,prev);if(b>a)len+=b-a;prev=Math.max(prev,b);}return len;}
function gRate(i,j,Q,R,D,oldRough){
 let o=fl(4*n*RS,n-2*i);if(oldRough>0)o=Math.max(o,fl(2*n*RS,3*oldRough));
 let a=ce(2*n*RS,D-i-1),b=ce(4*n*RS,3*Math.max(2*j,n-2*i-2)); // for 4+ remaining rough >=max(y,Rold_min)
 return Math.max(0,o-Math.max(a,b));}
for(let b of bands){let{Q,R,D}=b,g2=0n,gp=0n,gm=0n,g6=0n;
for(let i=0;i<R;i++)if(i<n/2){let a=4n*BigInt(i)*BigInt(n-2*i-2)*BigInt(2*D-n),z=BigInt(n)**3n*BigInt(D-i);if(a>0n)g2+=S*a/z;}
for(let i=0;i<n/2;i++){let v1=i+1;
 let jy0=ce(v1,2),jy1=Math.min(i,fl(n-v1,2))-1;
 for(let j=jy0;j<=jy1;j++){
 if(!(v1<=R||(j+1<=R&&v1-j<=Q)))continue;
 let num=(32*i*n-24*i*i-16*(j+1)*n)*j-4*v1*v1*n;
 if(num<=0||j===0)continue;
 let score=fl(num*BS,n*n*j),og=fl(4*n*RS,n-2*i),ng=Math.max(ce(2*n*RS,D-v1),ce(4*n*RS,3*Math.max(2*j,n-2*v1)));
 let gain=Math.max(0,og-ng);if(gain&&score)gp+=BigInt(gain)*BigInt(score);
 }
 // rank4 negative base of positive layer: score96*y*(.5-v-y); true y<=min(v,Rold).
 let j2=Math.min(i,fl(n-2*v1,2))-1;
 for(let j=jy0;j<=j2;j++){
 if(!(v1<=R||(j+1<=R&&v1-j<=Q)))continue;
 let g=fl(j*(n-2*v1-2*(j+1))*BS,2*n*n);if(g<=0)continue;
 let ou=Math.max(fl(4*n*RS,n-2*i),fl(2*n*RS,3*(j+1))),nu=Math.max(ce(2*n*RS,D-v1),ce(2*n*RS,3*j)),gain=Math.max(0,ou-nu);
 if(gain)gm+=96n*BigInt(g)*BigInt(gain);
 }
 // rank6: true ordered three-mark x intervals selected by complete literal subset.
 let z0=ce(v1,3),z1=Math.min(i,fl(n-v1,3))-1;
 let Btick=v1<=n/4?BS:fl((16*v1**3-(4*v1-n)**3)*BS,16*v1**3);
 for(let j=z0;j<=z1;j++){
 let len=length6(i,j,Q,R);if(!len||!Btick)continue;
 let ou=Math.max(fl(4*n*RS,n-2*i),fl(2*n*RS,3*(j+1))),nu=Math.max(ce(2*n*RS,D-v1),ce(2*n*RS,3*j)),gain=Math.max(0,ou-nu);
 if(gain)g6+=96n*BigInt(Btick)*BigInt(gain)*BigInt(len);
 }
}
const den=BigInt(n*n)*BigInt(BS)*BigInt(RS),den6=den*BigInt(n)*2n;
b.g=[g2,gp*S/den,gm*S/den,g6*S/den6].map(String);
}
let hash=14695981039346656037n;for(let c of JSON.stringify(bands))hash=BigInt.asUintN(64,(hash^BigInt(c.charCodeAt(0)))*1099511628211n);
if(bands.length!==70||hash.toString(16)!=='9a9156ff8269ca11')throw Error('receiver table');console.log(JSON.stringify({bands:bands.length,hash:hash.toString(16)}));
// True delay gain in the same rank-six receiver (full source and adaptive).
// H(s)=s*e^(-gamma) F_1(s), K(s)=s*e^(-gamma) f_1(s), mesh at 1/JM.
const JM=2000,Hd=[2n*S],Kd=[0n];
for(let j=1;j<=12*JM;j++){const p=j-JM;
 Hd[j]=Hd[j-1]+(j<=3*JM?0n:cb(Kd[p],BigInt(p-1)));
 Kd[j]=Kd[j-1]+(j<=2*JM?0n:cb(Hd[p],BigInt(p-1)));
}
function fup(si){if(si<=3*JM)throw Error('not a delay index');si=Math.min(si,12*JM);
 return Number(cb(Hd[si]*BigInt(JM)*BigInt(RS),BigInt(si)*S));}
function dgOrd(i,j){const si=fl(JM*(n-2*i-2),2*(j+1));if(si<=3*JM)return 0;
 const Fu=fup(si);return Math.max(0,fl(n*(2*RS-3*Fu),3*(j+1)));}
function Bt6(v1){return v1<=n/4?BS:fl((16*v1**3-(4*v1-n)**3)*BS,16*v1**3);}
let g6u0=0n,ct6u=0;
for(let i=0;i<n/2;i++){let v1=i+1,z0=ce(v1,3),z1=Math.min(i,fl(n-v1,3))-1,Btick=Bt6(v1);
 for(let j=z0;j<=z1;j++){const len=Math.max(0,i-j-1-Math.max(0,2*v1-4*j)),g=dgOrd(i,j);if(!len||!g||!Btick)continue;
 g6u0+=96n*BigInt(Btick)*BigInt(g)*BigInt(len);ct6u++;}
}
const g6u=g6u0*S/(2n*BigInt(n)**3n*BigInt(BS)*BigInt(RS));
const ex6=[];
for(let b of bands){const {Q,R,D}=b;let gain=0n,ct=0;
 for(let i=0;i<n/2;i++){let v1=i+1,z0=ce(v1,3),z1=Math.min(i,fl(n-v1,3))-1,Btick=Bt6(v1);
  for(let j=z0;j<=z1;j++){
   if(j<=0)continue;const len=length6(i,j,Q,R);if(!len||!Btick)continue;
   const si=fl(JM*(D-v1),j+1);if(si<=3*JM)continue;
   const ou=Math.max(fl(4*n*RS,n-2*i),fl(2*n*RS,3*(j+1))),nu=Math.max(ce(2*n*RS,D-v1),ce(2*n*RS,3*j)),oldg=Math.max(0,ou-nu),unig=dgOrd(i,j);
   const ND=ce(n*fup(si),j),extra=Math.max(0,ou-ND-oldg-unig);
   if(extra){gain+=96n*BigInt(Btick)*BigInt(extra)*BigInt(len);ct++;}
  }
 }
 const a=gain*S/(2n*BigInt(n)**3n*BigInt(BS)*BigInt(RS));ex6.push({l:b.l,h:b.h,add:String(a),ct});
 b.g[3]=String(BigInt(b.g[3])+a);
}
let hash6=14695981039346656037n;for(let c of JSON.stringify(ex6))hash6=BigInt.asUintN(64,(hash6^BigInt(c.charCodeAt(0)))*1099511628211n);
console.log(JSON.stringify({g6u:String(g6u),ct6u,delayH12:String(Hd[12*JM]),extra6Hash:hash6.toString(16),example6:ex6[35]}));
// Additional actual rank-four negative gain, disjoint from the original base layer.
const extraTable=[];
for(let b of bands){
 const {Q,R,D}=b;let der=0n,small=0n,cder=0,csmall=0;
 for(let i=0;i<n/2;i++){
  const v1=i+1,rmin=n-2*v1;
  if(rmin<=0)continue;
  const tail=Array(n/2+1).fill(0);
  for(let k=n/2-1;k>=ce(n,3);k--){
   const tau=Math.min(fl(RS*(2*D-n),2*(D-i)),fl(RS*(3*k-n),3*k));
   tail[k]=tail[k+1]+(n-2*k-1)*tau;
   if(!Number.isSafeInteger(tail[k]))throw Error('tail');
  }
  // For k below the exact onset R/3 use the same first complete cell.
  const jy0=ce(v1,2),jy2=Math.min(i,fl(rmin,2))-1;
  for(let j=jy0;j<=jy2;j++){
   if(!(v1<=R||(j+1<=R&&v1-j<=Q)))continue;
   const a=96n*BigInt(rmin),k=Math.max(ce(n,3),ce(2*n*(j+1),rmin));
   if(k<n/2&&tail[k]>0){der+=a*BigInt(tail[k]);cder++;}
   const l=rmin-8*(j+1);
   if(l>0){
    // Entire z in [y,R_old/4] has total marked <=.25, so fits R for all bands.
    if(4*R<=n)throw Error('short true three marks not packed');
    const num=12n*BigInt(l)*BigInt(2*D-n),den=BigInt(n)**3n*BigInt(D-i-j);
    small+=S*num/den;csmall++;
   }
  }
 }
 const d=S*der/(BigInt(n)**5n*BigInt(RS));
 extraTable.push({l:b.l,h:b.h,der:String(d),small:String(small),cder,csmall});
 b.g[2]=String(BigInt(b.g[2])+d+small);
}
let hextra=14695981039346656037n;for(let c of JSON.stringify(extraTable))hextra=BigInt.asUintN(64,(hextra^BigInt(c.charCodeAt(0)))*1099511628211n);
console.log(JSON.stringify({extra:extraTable.length,extraHash:hextra.toString(16),example:extraTable[35],gain4:bands[35].g[2]}));

// A genuine rank-two/rank-four pointwise split by kappa C_e.
const ka=7n,kb=200n;
const clamp=x=>x>0n?x:0n;
function h2(n,i,upper){n=BigInt(n);i=BigInt(i);
 let a=i+(upper?1n:0n),t=i+(upper?0n:1n),p=6n*n**3n-14n*a*n*n+16n*a*a*n-8n*a**3n;
 return [clamp(kb*2n*a*(n-2n*t)**2n-ka*p),kb*n**3n];
}
const NS=100000n,PS=10n**18n;
let I2=0n,K2=0n,c2=0;
for(let i=0n;i<NS/2n;i++){let[a,b]=h2(NS,i,true);if(!a)continue;c2++;
 if(NS-2n*i-2n<=0n)throw Error('rank2 high seam');
 I2+=cb(S*a,b*(NS-i-1n));K2+=cb(4n*S*a,b*(NS-2n*i-2n));}
// Compact exact directed H4 receiver; integrate y via its true interval.
const V=3000n,T=800n,Z=2n*V*T,BS4=10n**8n,bd=kb*V*V;
let K4=0n,c4=0;
for(let i=0n;i<V/2n;i++){
 let v=i+1n,baseNum=BS4*(kb*(32n*v*V-24n*v*v)-24n*ka*(V-v)**2n),base=baseNum>=0n?cb(baseNum,bd):baseNum/bd;
 let a0=0n;
 function y(a,b){return v<=V/3n?a*(T+b):a*T+(V-2n*a)*b;}
 for(let j=0n;j<T;j++){
  let ys=[y(i,j),y(i,j+1n),y(v,j),y(v,j+1n)],lo=ys.reduce((a,b)=>a<b?a:b),hi=ys.reduce((a,b)=>a>b?a:b);
  if(hi<=0n)throw Error('empty nonzero box');
  let val=base-16n*BS4*lo/Z-4n*BS4*i*i*Z/(V*V*hi);
  if(val<=0n)continue;a0+=val;c4++;
 }
 if(v<=V/3n) K4+=cb(S*a0*2n*v,BS4*V*T*(V-2n*v));
 else K4+=cb(2n*S*a0,BS4*V*T);
}
console.log(JSON.stringify({I2:String(I2),K2:String(K2),c2,K4:String(K4),c4}));
// Same physical bands, but each of our new receiver gains is repriced from its own envelope.
let newtab=[];
for(let b of bands){const{R,Q,D}=b;let h2g=0n,h4g=0n,c22=0,c44=0;
 for(let i=0;i<R&&i<n/2;i++){
  let [a,den]=h2(n,i,false);if(!a)continue;
  let gain=S*a*2n*BigInt(2*D-n)/(den*BigInt(n-2*i)*BigInt(D-i));
  if(gain){h2g+=gain;c22++;}
 }
 for(let i=0;i<n/2;i++){let v1=i+1,j0=ce(v1,2),j1=Math.min(i,fl(n-v1,2))-1;
  for(let j=j0;j<=j1;j++){
   if(!(v1<=R||(j+1<=R&&v1-j<=Q))||j<=0)continue;
   const scoreNum=(32*i*n-24*i*i-16*(j+1)*n)*j-4*v1*v1*n;
   const score=fl(scoreNum*BS,n*n*j)-ce(168*(n-i)**2*BS,200*n*n);
   if(score<=0)continue;
   const ou=fl(4*n*RS,n-2*i),nu=Math.max(ce(2*n*RS,D-v1),ce(4*n*RS,3*Math.max(2*j,n-2*v1)));
   if(ou>nu){h4g+=BigInt(score)*BigInt(ou-nu);c44++;}
  }
 }
 h4g=h4g*S/(BigInt(n*n)*BigInt(BS)*BigInt(RS));
 newtab.push({l:b.l,h:b.h,g:[String(b.g[2]),String(h2g),String(h4g)],c22,c44});
}
let hsh=14695981039346656037n;for(let c of JSON.stringify(newtab))hsh=BigInt.asUintN(64,(hsh^BigInt(c.charCodeAt(0)))*1099511628211n);
console.log(JSON.stringify({newtabHash:hsh.toString(16),example:newtab[35]}));
const G=newtab.map(b=>b.g.map(BigInt)),MS=10n**18n;
function pre(n,r){let t=Array.from({length:r},()=>Array.from({length:n+1},()=>[-1,-1,-1]));
 for(let k=1;k<r;k++)for(let i=0;i+k<=n;i++)for(let c=0;c<bands.length;c++){
 let b=bands[c],ok=(1000*i>=b.l*n&&1000*(i+k)<=b.h*n)||(1000*(n-i-k)>=b.l*n&&1000*(n-i)<=b.h*n);if(!ok)continue;
 for(let j=0;j<3;j++)if(t[k][i][j]<0||G[c][j]>G[t[k][i][j]][j])t[k][i][j]=c;}return t;}
function pick(t,inds,j){let best=-1,rs=inds.length;
 for(let i=1;i<1<<rs;i++){let x=0,k=0;for(let z=0;z<rs;z++)if(i>>z&1){x+=inds[z];k++;}
 let p=t[k][x][j];if(p>=0&&(best<0||G[p][j]>G[best][j]))best=p;}return best;}
function cdf(a,ls){let sum=ls[0]+ls[1]+ls[2],num=6*ls[0]*ls[1]*ls[2],t=a+sum/2;if(t<=0)return 0;if(t>=sum)return num;
 let out=0;for(let i=0;i<8;i++){let q=t,z=0;for(let j=0;j<3;j++)if(i>>j&1){q-=ls[j];z^=1;}if(q>0)out+=(z?-1:1)*q*q*q;}
 if(!Number.isSafeInteger(out)||out<0||out>num)throw Error('CDF');return out;}
function interval(lo,hi,ls){return hi>lo?cdf(hi,ls)-cdf(lo,ls):0;}
function factties(inds){let z=1,r=1;for(let i=1;i<inds.length;i++)if(inds[i]===inds[i-1]){r++;z*=r;}else r=1;return z;}
let p2Mass=0n,p2g=0n,p2count=0,p4Mass=0n,p4g=0n,p4count=0,credit=0n,creditCount=0;
const mm=1000;
{let t=pre(mm,2),mass=Array(bands.length).fill(0n);
 for(let i=0;i<mm/2;i++){let[a,b]=h2(mm,i,false),m=MS*a/(b*BigInt(mm-i));if(!m)continue;
  p2Mass+=m;p2count++;let p=pick(t,[i],0);if(p>=0)mass[p]+=m;
 }
 p2g=mass.reduce((a,b,i)=>a+b*G[i][0],0n)/MS;
}
{const n4=512,N=BigInt(n4),t=pre(n4,4),mass=Array(bands.length).fill(0n);
 for(let i=0;i<n4;i++)for(let j=i;j<n4;j++)for(let k=j;k<n4;k++){
 let wmin=n4-i-j-k-3,wmax=n4-i-j-k;if(wmin<k+1)break;if(wmax>n4/2)continue;
 let ind=[i,j,k],f=BigInt(factties(ind)),ls=[4*i+2,4*j+2,4*k+2],den=6*ls[0]*ls[1]*ls[2],rad=2*wmin-3;
 let num=interval(-rad,rad,ls),diff=BigInt(n4)*BigInt(num)-2n*BigInt(wmax)*BigInt(den);if(diff<=0n)continue;
 let A=48n*diff*kb,B=BigInt(wmax)*BigInt(den)*kb,C=96n*ka*BigInt(wmax)*BigInt(den);
 credit+=S*(A<C?A:C)/(B*f*N**3n);creditCount++;
 if(A<=C)continue;let m=MS*(A-C)/(B*f*N**3n);if(!m)continue;
 p4Mass+=m;p4count++;let p=pick(t,ind,0);if(p>=0)mass[p]+=m;
 }
 p4g=mass.reduce((a,b,i)=>a+b*G[i][0],0n)/MS;
}
const P4=44455133272132143324952n,I4=P4-credit;
console.log(JSON.stringify({p2Mass:String(p2Mass),p2count,p2g:String(p2g),p4Mass:String(p4Mass),p4count,p4g:String(p4g),credit:String(credit),creditCount,I4:String(I4)}));
let n6Mass=0n,n6g=[0n,0n],n6count=0;
{let n6=256,t=pre(n6,6),N=BigInt(n6),mass=Array.from({length:2},()=>Array(bands.length).fill(0n));
for(let i=0;i<n6;i++)for(let j=i;j<n6;j++)for(let k=j;k<n6;k++)for(let l=k;l<n6;l++)for(let m=l;m<n6;m++){
 let bmin=n6-i-j-k-l-m-5,bmax=bmin+5;if(bmin<m+1)break;if(bmax>n6/2)continue;
 let ind=[i,j,k,l,m],ls=[4*i+2,4*j+2,4*k+2],den=6*ls[0]*ls[1]*ls[2];
 let Dmin=2*(bmin-m-1),Dmax=2*(bmax-m),Cmin=2*(n6-i-j-k-l-4),Cmax=2*(n6-i-j-k-l);
 let a=interval(Dmax-2*l+3,Dmin+2*l-3,ls),b=interval(Cmin-2*(l+1)-3,Cmax+2*(l+1)+3,ls),diff=a-b;
 if(diff<=0)continue;let f=BigInt(factties(ind)),x=96n*BigInt(diff)*MS/(BigInt(den)*BigInt(l+1)*BigInt(m+1)*BigInt(bmax)*N*N*f);
 if(!x)continue;n6Mass+=x;n6count++;for(let j=0;j<2;j++){let p=pick(t,ind,j+1);if(p>=0)mass[j][p]+=x;}
}
for(let j=0;j<2;j++)n6g[j]=mass[j].reduce((a,b,i)=>a+b*G[i][j+1],0n)/MS;
}
console.log(JSON.stringify({n6Mass:String(n6Mass),n6count,n6g:n6g.map(String)}));
const P2=52961027786557285501311n,N4=60744611093552095664450n,N6=39215545509305544458882n,PH=4766314837506817781922n,NH=2222319293326606763602n;
const K4m=358145320363408854691664n-27214663013503419703048n,K6=1450668245077233483132512n-19449407872128000000000n,KhM=937262112246565941109904n+376026734911399277467751n;
const prod=(a,b)=>cb(a*b,S);
const debit1=prod(K4m,I2+I4+PH),debit2=prod(K2+K4,N6+NH),debit3=prod(K6+KhM,PH);
const gains=p2g+p4g+n6g[0]+n6g[1],Vnet=debit1+debit2+debit3-gains;
const P=P2+P4+PH,N=N4+N6+NH;
const K2old=cb(S,3n),K4po=1514077312076892125172553n-S/3n,KhP=1121003346570487944871190n;
const ws=[prod(K2,P),prod(K2old,I4+PH),prod(K4po,I4),prod(K4,PH),prod(K4po,PH),prod(KhP,PH)],Wnet=ws.reduce((a,b)=>a+b,0n);
const Eneg=cb(2n*(6n*ka*N+kb*Vnet),kb+ka);
const PP=cb(6n*ka*P+kb*Wnet,kb+ka),Epos=PP+100343270897891004374987n;
const Bup=36n*S+Epos,goal=36n*S-Eneg,gap=Bup-goal;
function check(a,b){if(a!==b)throw Error('receipt '+a+' != '+b);}
check(g6u,19449407872128000000000n);check(ct6u,9761);check(Hd[12*JM],6738917732279956001091853n);
check(hash6.toString(16),'4cd8df9091bcbe8b');check(hextra.toString(16),'4868004b8fb22599');
check(I2,1235988465999392773625n);check(K2,6805638761704657325402n);check(c2,12139);
check(K4,985714992577194106691954n);check(c4,1063520);check(hsh.toString(16),'5bd4ba856803713');
check(p2Mass,1089350324559475n);check(p2count,116);check(p2g,0n);
check(p4Mass,28309265049506856n);check(p4count,399034);check(p4g,707766093557343098297n);
check(credit,10576818800456098923303n);check(creditCount,452120);check(I4,33878314471676044401649n);
check(n6Mass,30743825817348238n);check(n6count,10646034);
check(n6g[0],30488361589675897179n);check(n6g[1],4854570399327604310189n);
check(debit1,13197719055861386837967n);check(debit2,41127935735244394357358n);check(debit3,13081187697631182077498n);
check(gains,5592824854474623305665n);check(Vnet,61814017634262339967158n);
[695417018726105018548n,12881543103060954061191n,40001615822412259572217n,4698227994673603024701n,5627797545182258932050n,5343054883653714187606n].forEach((v,i)=>check(ws[i],v));
check(Wnet,69247656367708894796313n);check(Eneg,160912729608620351330269n);check(PP,87638624450154692351722n);check(Epos,187981895348045696726709n);
check(Bup,36187981895348045696726709n);check(goal,35839087270391379648669731n);check(gap,348894624956666048056978n);
console.log(JSON.stringify({Vnet:String(Vnet),Wnet:String(Wnet),Eneg:String(Eneg),Epos:String(Epos),Bup:String(Bup),goal:String(goal),gap:String(gap),ws:ws.map(String)}));
