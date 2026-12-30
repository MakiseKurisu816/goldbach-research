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
// Exact ordinary source mass lower on the actual ordered simplex cells.
const MS=10n**18n;const G=bands.map(b=>b.g.map(BigInt)),types=4;
function pre(n,r){let t=Array.from({length:r},()=>Array.from({length:n+1},()=>[-1,-1,-1,-1]));
 for(let k=1;k<r;k++)for(let i=0;i+k<=n;i++)for(let c=0;c<bands.length;c++){
 let b=bands[c],ok=(1000*i>=b.l*n&&1000*(i+k)<=b.h*n)||(1000*(n-i-k)>=b.l*n&&1000*(n-i)<=b.h*n); if(!ok)continue;
 for(let j=0;j<4;j++)if(t[k][i][j]<0||G[c][j]>G[t[k][i][j]][j])t[k][i][j]=c;}
 return t;}
function pick(t,inds){let best=[-1,-1,-1,-1],rs=inds.length;
 for(let i=1;i<1<<rs;i++){let x=0,k=0;for(let j=0;j<rs;j++)if(i>>j&1){x+=inds[j];k++;}
 let p=t[k][x];for(let j=0;j<4;j++)if(p[j]>=0&&(best[j]<0||G[p[j]][j]>G[best[j]][j]))best[j]=p[j];}
 return best;}
const groups=['p2','p4','n4','n6'],sum=Object.fromEntries(groups.map(x=>[x,0n])),counts=Object.fromEntries(groups.map(x=>[x,0])),okc=Object.fromEntries(groups.map(x=>[x,0]));
const mss=Object.fromEntries(groups.map(x=>[x,Array.from({length:4},()=>Array(bands.length).fill(0n))]));
function add(group,t,inds,m){if(m<=0n)return;sum[group]+=m;counts[group]++;let p=pick(t,inds);if(p.some(x=>x>=0))okc[group]++;for(let j=0;j<4;j++)if(p[j]>=0)mss[group][j][p[j]]+=m;}
function cdf(a,ls){let sum=ls[0]+ls[1]+ls[2],num=6*ls[0]*ls[1]*ls[2],t=a+sum/2;if(t<=0)return 0;if(t>=sum)return num;
 let out=0;for(let i=0;i<8;i++){let q=t,z=0;for(let j=0;j<3;j++)if(i>>j&1){q-=ls[j];z^=1;}if(q>0)out+=(z?-1:1)*q*q*q;}
 if(!Number.isSafeInteger(out)||out<0||out>num)throw Error('CDF');return out;}
function interval(lo,hi,ls){return hi>lo?cdf(hi,ls)-cdf(lo,ls):0;}
function factties(inds){let z=1,r=1;for(let i=1;i<inds.length;i++)if(inds[i]===inds[i-1]){r++;z*=r;}else r=1;return z;}
const n2=1000,n4=512,n6=256;
{let t=pre(n2,2);for(let i=0;i<n2/2;i++){let m=2n*BigInt(i)*BigInt(n2-2*i-2)**2n*MS/(BigInt(n2)**3n*BigInt(n2-i));add('p2',t,[i],m);}}
{let t=pre(n4,4),N=BigInt(n4);
for(let i=0;i<n4;i++)for(let j=i;j<n4;j++)for(let k=j;k<n4;k++){
 let s=i+j+k,wmin=n4-s-3,wmax=n4-s;if(wmin<k+1)break;
 const ind=[i,j,k],f=BigInt(factties(ind));if(wmin>n4/2){
  let m=48n*BigInt(2*wmin-n4)*MS/(BigInt(wmin)*f*N**3n);add('n4',t,ind,m);
 }else if(wmax<=n4/2){
 let ls=[4*i+2,4*j+2,4*k+2],den=6*ls[0]*ls[1]*ls[2],rad=2*wmin-3;
 let num=interval(-rad,rad,ls);let diff=BigInt(n4)*BigInt(num)-2n*BigInt(wmax)*BigInt(den);
 if(diff>0n){let m=48n*diff*MS/(BigInt(wmax)*BigInt(den)*f*N**3n);add('p4',t,ind,m);}
 }
}} 
{let t=pre(n6,6),N=BigInt(n6);
for(let i=0;i<n6;i++)for(let j=i;j<n6;j++)for(let k=j;k<n6;k++)for(let l=k;l<n6;l++)for(let m=l;m<n6;m++){
 let s=i+j+k+l+m,bmin=n6-s-5,bmax=n6-s;if(bmin<m+1)break;if(bmax>n6/2)continue;
 let ind=[i,j,k,l,m],ls=[4*i+2,4*j+2,4*k+2],den=6*ls[0]*ls[1]*ls[2];
 let Dmin=2*(bmin-m-1),Dmax=2*(bmax-m),Cmin=2*(n6-i-j-k-l-4),Cmax=2*(n6-i-j-k-l);
 let a=interval(Dmax-2*l+3,Dmin+2*l-3,ls),b=interval(Cmin-2*(l+1)-3,Cmax+2*(l+1)+3,ls),diff=a-b;
 if(diff<=0)continue;
 let f=BigInt(factties(ind)),x=96n*BigInt(diff)*MS/(BigInt(den)*BigInt(l+1)*BigInt(m+1)*BigInt(bmax)*N*N*f);
 add('n6',t,ind,x);
}}
const res={};for(let g of groups){
 let gain=mss[g].map((z,j)=>z.reduce((p,v,c)=>p+v*G[c][j],0n)/MS);
 let used=mss[g].map(z=>z.reduce((p,v)=>p+v,0n));
 res[g]={sum:String(sum[g]),count:counts[g],ok:okc[g],used:used.map(String),gain:gain.map(String)};}

// Reproduce the complete genuine source masks and the new exact rates.
const expected={
p2:{sum:"52507581743563428",count:498,ok:155,used:"8881590122982821",gain:["262221705255959081294","1029334188778515847089","144592457925692447353","1739015451211253166040"]},
p4:{sum:"38886083849936818",count:452120,ok:444433,used:"38691969626964100",gain:["1880534324834484740564","6656380427815343117547","962425548810038251779","11354776436502420187832"]},
n4:{sum:"59420208504380697",count:463282,ok:332449,used:"29598376280034179",gain:["1085536573097484998763","4082097942690991774769","582422157444777919319","6957314947013703793669"]},
n6:{sum:"30743825817348238",count:10646034,ok:10637810,used:"30736348789863149",gain:["1695410978471726944075","5922238387356302347389","868028000751755753217","10272449756166130234797"]}};
for(let g of groups){let a=res[g],b=expected[g];if(a.sum!==b.sum||a.count!==b.count||a.ok!==b.ok||!a.used.every(v=>v===b.used)||JSON.stringify(a.gain)!==JSON.stringify(b.gain))throw Error('source receipt '+g)}
if(g6u!==19449407872128000000000n||ct6u!==9761||Hd[12*JM]!==6738917732279956001091853n||hash6.toString(16)!=='4cd8df9091bcbe8b'||hextra.toString(16)!=='4868004b8fb22599')throw Error('new receiver receipt');
console.log(JSON.stringify({n2,n4,n6,res}));
const [p2,p4,n4g,n6g]=groups.map(g=>res[g].gain.map(BigInt));
const dp=p2[0]+2n*p4[0]+p4[1],dm=n4g[2]+2n*n6g[2]+n6g[3],da=2n*(p2[2]+p4[2]+n6g[0]+n6g[1]);
// g0=(2/3)log(25/24) = 4/3 times artanh(1/49); all positive terms.
let g0=0n;for(let j=1n;j<=23n;j+=2n)g0+=4n*S/(3n*j*49n**j);
const P2=52961027786557285501311n,P4=44455133272132143324952n,N4=60744611093552095664450n,N6=39215545509305544458882n,PH=4766314837506817781922n,NH=2222319293326606763602n;
const gainN=g0*(N4+2n*N6+2n*NH)/S,gainA=2n*g0*(P2+P4+PH)/S;
const gain6N=g6u*(N6+2n*NH)/S,gain6A=2n*g6u*PH/S;
const pp=119556755577942436594774n-dp,nn=117691942715262760521835n-dm-gainN-gain6N,aa=225020392445794558525412n-da-gainA-gain6A;
const final=[g0,g6u,dp,dm,da,gainN,gainA,gain6N,gain6A,pp,nn,aa,pp+nn+aa,36n*S+pp+nn,36n*S-aa];
const ex=[27214663013503419703048n,19449407872128000000000n,10679670782740271679969n,12590927915114419660550n,17449334745127519981192n,3908579174002838511772n,5561723294800833383259n,849164728254497974526n,185404002643291181841n,108877084795202164914805n,100343270897891004374987n,201823930403222913979120n,411044286096316083268912n,36209220355693093169289792n,35798176069596777086020880n];
if(!final.every((v,i)=>v===ex[i]))throw Error('final receipt');
console.log(JSON.stringify(final.map(String)));
