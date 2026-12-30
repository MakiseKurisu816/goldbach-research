"use strict";
// Directed ordinary F/f from the same actual product-sieve recurrence.
const J=96000,S=10n**16n,bi=BigInt;
const up=(a,b)=>(a+b-1n)/b, min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const RR=up(5n*S,12n*bi(J)**3n), OO=up(S,6n*bi(J)**3n);
let a0=new BigInt64Array(1200001),a1=new BigInt64Array(1200001),o0=new BigInt64Array(1200001),o1=new BigInt64Array(1200001),b0=S,b1=S;
for(let i=0;i<=1200000;i++){
 if(i<=J){a0[i]=a1[i]=S}else{
 let aa=a0[i-J-1]*bi(J)/bi(i-1),ab=a0[i-J]*bi(J)/bi(i),
     ba=up(a1[i-J-1]*bi(J),bi(i-1)),bb=up(a1[i-J]*bi(J),bi(i));
 a0[i]=max(0n,a0[i-1]-up(ba+bb,2n*bi(J))-RR);
 a1[i]=min(S,a1[i-1]-(aa+ab)/(2n*bi(J))+RR);
 }
 if(i<J){o0[i]=o1[i]=0n}else{
 if(i>2*J){b0=max(S,b0+(o0[i-J-1]+o0[i-J])/(2n*bi(J))-OO);
 b1+=up(o1[i-J-1]+o1[i-J],2n*bi(J))+OO;}
 o0[i]=b0*bi(J)/bi(i);o1[i]=min(S,up(b1*bi(J),bi(i)));
 }
}
const f=j=>max(0n,o0[j]-up(a1[j-J]*bi(J),bi(j)));
const F=j=>min(S,o1[j]+up(a1[j-J]*bi(J),bi(j)));
const U=10n**30n;
const SCALE=U;
const ZZ=1000000, OO0=499700;
function dec(s){let [a,b]=s.split(".");return BigInt(a)*U+BigInt(b.padEnd(30,"0"))}
const ILoMag=(2n*U-dec("1.985536387167581889667312")-dec("0.000000003058896096040845567881"))/2n;
const Eflo=f(1200000), Eceil=F(1200000);
if (!(Eflo<Eceil && Eflo*1000000n>S*561459n && Eceil*1000000n<S*561460n))throw Error("Euler center");
function C(r,k){let z=1;for(let j=0;j<k;j++)z=z*(r-j)/(j+1);return z}
function fac(n){let z=1;for(let i=2;i<=n;i++)z*=i;return z}
const hist=new Map(),records=[];let signs=[0n,0n,0n,0n];
for(const [r,E] of [[3,500],[5,125]]){
 const RF=BigInt(fac(r-1))*BigInt(E)**BigInt(r-1), nums=[];
 for(let k=1;k<r;k++){let z=0;for(let j=0;j<=k;j++)z+=(-1)**j*C(r,j)*(k-j)**(r-1);nums[k]=BigInt(z)}
 const minL=.048*E,d=[],counts=[0,0,0,0,0,0];let mx=0,PP=0n,NN=0n;
 if(!Number.isSafeInteger(minL))throw Error("bad fixed floor");
 

 function tmax(){
   let vv=new Set();
   for(let m=1;m<(1<<r)-1;m++){
    let l=0,w=0;
    for(let j=0;j<r;j++)if((m>>j)&1){l+=d[j];w++}
    const a=l*(ZZ/E),A=(l+w)*(ZZ/E),p=a-200;
    if(p>0&&A<500000)vv.add(A*1000000+p);
   }
   return [[...vv].sort((a,b)=>a-b),OO0];
 }
 function read(k,den){
   counts[0]++;
   let p=0n,n=0n,pl=0n,nl=0n,base=nums[k]*U;
   if(r===5){n=up(2880n*base,den);nl=2880n*base/den;}
   else{
    // 6*E^2 times linear density 1-2*v; symmetric cube-slice squared mean.
    let v0=d[0]**2+d[1]**2+d[2]**2, v1=(d[0]+1)**2+(d[1]+1)**2+(d[2]+1)**2, l=E*E-2*v1,h=E*E-2*v0;
    let w=6*E*E-12*v0-8*k*(E-k)-(k===1?6:18), Q=BigInt(6*E*E);
    if(!(6*l<=w&&w<=6*h))throw Error("cube slice mean");
    let z=60n*base; if(w>=0)pl=z*BigInt(w)/(den*Q);else nl=z*BigInt(-w)/(den*Q);
    if(l>=0){p=up(z*BigInt(w),den*Q);counts[1]++}
    else if(h<=0){n=up(z*BigInt(-w),den*Q);counts[2]++}
    else{
     p=up(z*BigInt(h)*BigInt(w-6*l),den*Q*BigInt(h-l));
     n=up(z*BigInt(-l)*BigInt(6*h-w),den*Q*BigInt(h-l));
     counts[3]++;
    }
   }
   if(!(p||n))return;
   const [z,cap]=tmax();const key=z.join(':');if(cap>OO0)counts[4]++;mx=Math.max(mx,cap);counts[5]+=Number(p>0n)+Number(n>0n);
   let v=hist.get(key);if(v===undefined){v=[0n,0n,0n,0n];hist.set(key,v)}
   v[0]+=p;v[1]+=n;v[2]+=pl;v[3]+=nl;PP+=p;NN+=n;signs[0]+=p;signs[1]+=n;signs[2]+=pl;signs[3]+=nl;
 }
 function rec(j,last,s,fac0,tie){
   if(j===r-1){
    for(let k=1;k<r;k++){
     let x=E-s-k;if(x<minL||x>last)continue;
     d[j]=x;read(k,RF*BigInt(fac0*(x===last?tie+1:1)));
    }
    return;
   }
   const low=Math.max(minL, Math.ceil((E-s-r+1)/(r-j))), high=Math.min(last, E-s-(r-j-1)*minL-1);
   for(let x=low;x<=high;x++){
     d[j]=x;const b=x===last?tie+1:1;rec(j+1,x,s+x,fac0*b,b)
   }
 }
 rec(0,E,0,1,0);
 records.push([r,E,counts,mx,String(PP),String(NN)]);
 console.log(JSON.stringify(records.at(-1)));
}

console.log(JSON.stringify({levels:hist.size,signs:signs.map(String)}));
const N0=499990, B=48000;
const E0=f(1000000), E1=F(1000000);
const f0=R=>R<2*B?0n:f(2*R), f1=R=>R<2*B?0n:min(S,o1[2*R]-a0[2*R-J]*bi(J)/bi(2*R));
const F0=R=>R<3*B? 2n*bi(B)*S/bi(R) : max(0n,o0[2*R]+a0[2*R-J]*bi(J)/bi(2*R));
const F1=R=>R<3*B?up(2n*bi(B)*S,bi(R)):F(2*R);
const M0=1000000n;
const CO=y=>{const e=500000n-bi(y);return (20n*e**3n*M0**2n-48n*e**5n)*U/M0**5n};
const CU=y=>{const e=500000n-bi(y);return up((20n*e**3n*M0**2n-48n*e**5n)*U,M0**5n)};
let base=up((signs[0]*max(0n,E1-f0(N0))+signs[1]*max(0n,F1(N0)-E0))*M0,S*bi(B));
const unit=base,DE=10;
for(let l=B;l<499980;l+=DE){
 const h=l+DE,R=N0-h,j=2*l,k=2*h;
 let p,b;
 if(h<=2*B){p=0n;b=up(S*bi(B),bi(l));}
 else{
   const w=o1[j]+up(S*bi(k-j),bi(J));
   const rhLo=a0[k-J]*bi(J)/bi(k),rhHi=up(a1[j-J]*bi(J),bi(j));
   p=up(w-rhLo,2n);b=up(w+rhHi,2n);
 }
 const e=max(0n,E1-f0(R)),g=max(0n,F1(R)-E0);
 base+=up(CU(l)*bi(DE)*M0*(signs[0]*(p*e+b*g)+signs[1]*(p*g+b*e)),U*(S*bi(B))**2n);
}
console.log(JSON.stringify({base:String(base),unit:String(unit),E0:String(E0),E1:String(E1)}));


const mono=[...hist].map(([k,[,,p,n]])=>[k?k.split(":").map(Number):[],p,n]);
const optics=new Map();
function groups(Q,step){
 const key=Q+"/"+step;
 if(optics.has(key))return optics.get(key);
 const q3=Q?Q+50:0, lo=Q?Q-step:0, m=new Map();
 function one(g,r,rl){
   const A=Math.floor(g/1000000),p=g%1000000;
   const q=Math.min(999900-2*A-2*r,Math.floor((1999900-218750-A-p-2*r)/5),Math.floor((31996800-23*A-16*p-39*r)/73));
   if(q<=50)return 0;
   const D=Math.floor((p+q+rl-22)/1000);
   if(!(2*A+q+2*r<=999900&&218750+A+p+5*q+2*r<=1999900&&23*A+16*p+73*q+39*r<=31996800&&p+q+r<=599800))throw Error('full third-slot walls');
   if(D<=499)return 0;
   return Math.floor(p/10000)*10000000+Math.floor(q/10000)*10000+D;
 }
 function tighten(g,r,rl,base){
   if(!base)return base;
   const a=g%1000000+200, A=Math.floor(g/1000000);
   const q=s=>Math.min(999900-2*s-2*r,Math.floor((1999900-218750-2*s+200-2*r)/5),Math.floor((31996800-39*s+3200-39*r)/73));
   const place=Math.floor(base/10000)%1000;
   if(Math.floor(q(A)/10000)<place)return base;
   const D=Math.floor((Math.min(a+q(a),A+q(A))-200+rl-22)/1000);
   return base-base%1000+Math.max(base%1000,D);
 }
 const order=(x,y)=>x%1000>y%1000;
 for(const [c,a,b] of mono){
   let u=0,v=0,ug=0,vg=0;for(const g of c){const i=one(g,0,0),j=one(g,q3,lo);if(order(i,u)){u=i;ug=g}if(order(j,v)){v=j;vg=g}}
   u=tighten(ug,0,0,u);v=tighten(vg,q3,lo,v);
   const A=Math.floor(c[0]/1000000),p=c[0]%1000000;
   const r2=q3;
   const Cp=579250-(A-200)-159050;
   const t=Cp>70?Math.floor(p/10000)*10000000+Math.floor(Cp/10000)*10000+579:0;
   const gamma=Math.min(Math.floor((999900-r2)/2),Math.floor((1999900-218750+200-5*r2)/2),Math.floor((31996800+3200-73*r2)/39));
   const c3=gamma-A, M0=Math.floor((gamma-200+lo-22)/1000);
   const tv=(Q&&c3>70&&M0>499)?Math.floor(p/10000)*10000000+Math.floor(c3/10000)*10000+M0:0;
   const k=u+':'+v+':'+t+':'+tv;
   const x=m.get(k)??[0n,0n];x[0]+=a;x[1]+=b;m.set(k,x);
 }
 const out=[...m].map(([k,x])=>[...k.split(':').map(Number),...x]);
 optics.set(key,out);return out;
}
const ZR=new Map();
function rate(R){
 if(ZR.has(R))return ZR.get(R);
 const z=[f0(R),f1(R),F0(R),F1(R)];ZR.set(R,z);return z;
}


let gain=0n,rows=[];
for(const [r,E] of [[0,125],[1,250],[2,125],[3,125],[4,125],[5,125],[6,125],[7,125],[8,125]]){
 const ds=[], step=1000000/E,bb=B*E/1000000+1,T=Math.floor(.498*E),L=8;
 const LB=bi(L), RB=bi(r);
 function cdf(k){if(!r)return k>0?1n:0n;let a=0n;for(let j=0;j<=r&&j*L<k;j++)a+=(j%2?-1n:1n)*bi(C(r,j))*bi(k-j*L)**RB;return a;}
 const W=[];for(let i=0;i<(r||1)*L;i++)W[i]=cdf(i+1)-cdf(i);
 const WD=r?bi(fac(r))*LB**RB:1n;
 if(W.reduce((a,b)=>a+b,0n)!==WD||W.some(x=>x<0n))throw Error("slice mass");
 const DB=WD*U*S*bi(B), C0=(LB*RB)**RB*M0;
 const pdp=new Uint16Array(E),tdp=new Uint16Array(E),m=new Int8Array(E),m1=new Int8Array(E),cache1=new Map();
 function dp(sum,buf,mv,exc){
  mv.fill(0);mv[0]=1;
  for(let j=0;j<r;j++)if(j!==exc)for(let h=sum-ds[j];h>=0;h--)if(mv[h])mv[h+ds[j]]=1;
  let last=0,key=0n;for(let h=0;h<=sum;h++){if(mv[h]){last=h;key|=1n<<bi(h);}buf[h]=last;}
  return key;
 }
 function supports(sum,buf,c){
  if(!c)return false;
  const q=Math.floor(c/10000)%1000*10000,p=Math.floor(c/10000000)*10000;
  const l=Math.max(0,sum-Math.floor((p-50)/step)),h=Math.min(sum,Math.floor((q-50)/step));
  return l<=h&&buf[h]>=l;
 }
 function safeDq2(sum,L,H){
  let best=N0;
  for(let m=1;m<(1<<r);m++){
   let ql=0,qh=0,l0=0,h0=0,zm=0;
   for(let j=0;j<r;j++){
    const hi=ds[j]*step, lo=(ds[j]-1)*step;
    if((m>>j)&1){ql+=lo;qh+=hi}
    else{l0+=lo; h0+=hi; zm=Math.max(zm,hi)}
   }
   const rr=Math.min(qh,H-l0)+50, rlo=Math.max(ql,L-h0);
   if(rr<rlo||rlo<0)continue;
   const gamma=Math.min(Math.floor((999900-rr)/2),Math.floor((1999900-218750+200-5*rr)/2),Math.floor((31996800+3200-73*rr)/39));
   if(gamma<333500)continue;
   const D=Math.floor((gamma-200+rlo-22)/1000)*1000;
   if(D>best&&D>=H+zm+40)best=D;
  }
  return best;
 }
 let g=0n,n=0;
 function row(sum,tie){
  const j=0,d=r?ds[0]:0;
  const k=dp(sum,pdp,m,-1)+"/"+dp(sum-d,tdp,m1,j)+"/"+d+"/"+sum+"/"+ds.join(":");
  let zz=cache1.get(k);
  if(!zz){
   const M=new Map();
   for(const [u,v,t,tv,p,q] of groups(d*step,step)){
    let D=N0;
    if(supports(sum,pdp,u))D=Math.max(D,1000*(u%1000));
    if(r&&supports(sum-d,tdp,v))D=Math.max(D,1000*(v%1000));
    if(supports(sum,pdp,t))D=Math.max(D,1000*(t%1000));
    if(r&&supports(sum-d,tdp,tv))D=Math.max(D,1000*(tv%1000));
    const x=M.get(D)??[0n,0n];x[0]+=p;x[1]+=q;M.set(D,x);
   }
   zz=[];
   for(let i=0;i<W.length;i++){
    const l=(sum-r)*step+(r?i*step/L:0),h=(sum-r)*step+(r?(i+1)*step/L:0);
    let t=0n;const Q2D=safeDq2(sum,l,h);
    const [,fL,Fl]=rate(N0-l),[,fH]=rate(N0-h);
    for(const [Dold,[p,q]] of M){
      const D=Math.max(Dold,Q2D);if(D<=N0)continue;
      const [x,,,y]=rate(D-l),[x1]=rate(D-h);
      const a=max(0n,min(x-fL,x1-fH)),b=max(0n,Fl-y);
      t+= r%2 ? p*b+q*a:p*a+q*b;
    }
    zz.push(t*CO(h)*W[i]);
   }
   cache1.set(k,zz);
  }
  const dz=DB*bi(tie);
  for(let i=0;i<zz.length;i++){
   let f=1n;
   for(let j=0;j<r;j++)f*=bi(L*r*(ds[j]-1)+i+1);
   g+=zz[i]*C0/(dz*f);
  }
  n++;
 }
 function rec(j,last,s,f,m){
  if(j===r){row(s,f);return;}
  const hi=Math.min(last,T-s-(r-j-1)*bb);
  for(let d=bb;d<=hi;d++){
   ds[j]=d;const k=d===last?m+1:1;rec(j+1,d,s+d,f*k,k)
  }
 }
 rec(0,T,0,1,0);gain+=g;rows.push([r,n,String(g),cache1.size]);console.log(JSON.stringify(rows.at(-1)));
}
const tail=dec("0.000002"),error=base-gain+tail;
console.log(JSON.stringify({target:"joint-endpoint-fixed-mid-three-live-and-Q2-marked-subset",levels:hist.size,base:String(base),gain:String(gain),tail:String(tail),error:String(error),rows}));

const islo=dec("1.985536288206378520558199"),ishi=dec("1.985536387167581889667312"),il=dec("0.000000003058896096040845567881");
const IL=up((2n*U-islo+il)*ishi,2n*U);
const A=[499700n,3000000n], bb=[48n,1000n], D=[499700n,1000000n];
const R=(n,d=1)=>[bi(n),bi(d)];
const ad=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]];
const ng=a=>[-a[0],a[1]];
const su=(a,b)=>ad(a,ng(b));
const mu=(a,b)=>[a[0]*b[0],a[1]*b[1]];
const iv=a=>[a[1],a[0]];
const sc=(a,n,d=1)=>mu(a,R(n,d));
const pc=(a,k)=>[a[0]**bi(k),a[1]**bi(k)];
const lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
const gt=(a,b)=>lt(b,a);
const summ=(...t)=>t.reduce(ad,R(0));
const h=a=>sc(mu(pc(a,2),mu(pc(su(R(1),a),2),su(R(2),sc(a,3)))),15);
const j=a=>sc(mu(a,pc(su(R(1),a),4)),45,4);
const hp=a=>summ(sc(a,60),sc(pc(a,2),-315,2),sc(pc(a,3),160),sc(pc(a,4),-225,4));
const jpDiff=(a,b)=>sc(summ(R(1244195,1000000),sc(su(a,b),-8),sc(su(pc(a,2),pc(b,2)),9),sc(su(pc(a,3),pc(b,3)),-16,3),sc(su(pc(a,4),pc(b,4)),5,4)),45,4);
const tcoef=R(11697073,1000000);
const KH=summ(mu(tcoef,h(bb)),sc(su(hp(A),hp(bb)),2,3),sc(mu(iv(D),su(R(20,27),h(A))),2));
const KJ=summ(mu(tcoef,j(bb)),sc(jpDiff(A,bb),2,3),sc(mu(iv(D),su(R(9216,10000),j(A))),2));
let ep=R(1),ep1=R(1);
for(let k=1;k<=14;k++){ep=mu(ep,R(1244195,1000000*k));ep1=ad(ep1,ep);}
if(!gt(ep1,mu(A,iv(bb)))||!lt(KH,R(4433,1000))||!lt(KJ,R(9020,1000)))throw Error('high layers');
if(!(F1(499700)*M0<dec("11.697073")*S*bi(B)/U))throw Error('ordinary layer upper');
const vp=dec("0.000283312527745586274296"),vn=dec("0.001301840794428403588543");
const V=up(4433n*vn+9020n*vp,1000n);
const obs=dec("0.084590934792810513914293045065");
const ol=IL+error, bu=ol+V-obs;
if(!lt(sc(pc(R(21,1000000),3),24*184756*20),R(2,1000000)))throw Error('terminal');
console.log(JSON.stringify({OidealLower:String(-IL),O_S_Lower:String(-ol),O_V_Lower:String(-V),O_B_Upper:String(bu),KH:String(up(KH[0]*U,KH[1])),KJ:String(up(KJ[0]*U,KJ[1]))}));


if(JSON.stringify(rows.map(x=>x[1]))!==JSON.stringify([1,112,625,2443,4185,3509,1513,328,30]))throw Error("full target histogram counts");

const receipts=["0","23766836348951856557725531241","73865597185086527116911912881","49125955374949288013176217132","12242423321604167727002356787","1184686867372824546561485233","39813711501659421902360776","340640807760616953398385","347447361553763609289"];
const oldgain=155182191031045230735028655831n;
const vh=6743127898561086709478487521n, anew=ol+vh-obs;
if(hist.size!==143532||base!==206809358647840846736296297928n||gain!==160225653797721445553996871724n||error!==46585704850119401182299426204n||ol!==60944820916764321854503381094n||V!==8326539241966301302161039000n||bu!==-15319574634079890757628624971n||anew!==-16902985977485105350311176450n||rows.some((x,i)=>x[2]!==receipts[i]))throw Error("same-ledger exact receipts");
if(!( 2*(579250+200)-159050===999850
  && 218750+2*579250+200+3*207150===1998900
  && 39*579250+23*200+34*207150<31996800))throw Error("three-live walls");
console.log(JSON.stringify({gainReplacement:String(gain-oldgain),newStrongOB:String(anew),positiveGenuineVminus:"0.741321[P,V_-]"}));
