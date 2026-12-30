// GPT and ZL -- same-book actual source-adaptive low receiver director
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

const expected={
p2:{sum:"52507581743563428",count:498,ok:155,used:"8881590122982821",gain:["262221705255959081294","1029334188778515847089","116099563641503358700","1720080039146173174575"]},
p4:{sum:"38886083849936818",count:452120,ok:444433,used:"38691969626964100",gain:["1880534324834484740564","6656380427815343117547","773926797191358639663","11213647618050559832321"]},
n4:{sum:"59420208504380697",count:463282,ok:332449,used:"29598376280034179",gain:["1085536573097484998763","4082097942690991774769","468022453524571680291","6876726946320436528029"]},
n6:{sum:"30743825817348238",count:10646034,ok:10637810,used:"30736348789863149",gain:["1695410978471726944075","5922238387356302347389","698023404044913434673","10139184812040548458421"]}};
for(let g of groups){let a=res[g],b=expected[g];if(a.sum!==b.sum||a.count!==b.count||a.ok!==b.ok||!a.used.every(v=>v===b.used)||JSON.stringify(a.gain)!==JSON.stringify(b.gain))throw Error('source receipt '+g)}
console.log(JSON.stringify({n2,n4,n6,res}));
const [p2,p4,n4g,n6g]=groups.map(g=>res[g].gain.map(BigInt));
const dp=p2[0]+2n*p4[0]+p4[1],dm=n4g[2]+2n*n6g[2]+n6g[3],da=2n*(p2[2]+p4[2]+n6g[0]+n6g[1]);
const P=119556755577942436594774n-dp,N=117691942715262760521835n-dm,A=225020392445794558525412n-da;
const final=[dp,dm,da,dp+dm+da,P,N,A,P+N+A,36n*S+P+N,36n*S-A];
const ex=[10679670782740271679969n,12003254073654947008058n,17015351453321782579654n,39698276309717001267681n,108877084795202164914805n,105688688641607813513777n,208005040992472775945758n,422570814429282754374340n,36214565773436809978428582n,35791994959007527224054242n];
if(!final.every((v,i)=>v===ex[i]))throw Error('final receipt');
console.log(JSON.stringify(final.map(String)));