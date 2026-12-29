"use strict";
const Q=10n**24n,E=1000000n,b=48000n,J=20000,mesh=4000,ib=13,O=112;
const min=(...z)=>z.reduce((a,b)=>a<b?a:b),max=(...z)=>z.reduce((a,b)=>a>b?a:b);
const fl=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ce=(a,b)=>-fl(-a,b);
const add=(x,y)=>[x[0]+y[0],x[1]+y[1]],neg=x=>[-x[1],-x[0]],sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>{let z=[x[0]*y[0],x[0]*y[1],x[1]*y[0],x[1]*y[1]];return [fl(min(...z),Q),ce(max(...z),Q)]},times=(x,n)=>n>=0n?[x[0]*n,x[1]*n]:[x[1]*n,x[0]*n],divint=(x,n)=>[fl(x[0],n),ce(x[1],n)];
function div(x,y){if(y[0]<=0n)throw Error("nonpositive interval divisor");return mul(x,[fl(Q*Q,y[1]),ce(Q*Q,y[0])])}
const one=[Q,Q],zero=[0n,0n];
function ln(a,b){a=BigInt(a);b=BigInt(b);if(a===b)return zero;if(a<b)throw Error("negative log argument");let x=a-b,y=a+b,l=0n,u=0n;for(let j=0;j<30;j++){let k=BigInt(2*j+1),N=2n*Q*x**k,D=k*y**k;l+=fl(N,D);u+=ce(N,D)}let k=61n;u+=ce(2n*Q*x**k*y*y,k*y**k*(y*y-x*x));return [l,u]}
function rootceil(x){if(x<0n)throw Error("negative root");let l=0n,u=1n;while(u*u<x)u*=2n;while(u-l>1n){let m=(u+l)>>1n;if(m*m>=x)u=m;else l=m}return x===0n?0n:u}
function Hroot(x){x=BigInt(x);let n=30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;return rootceil(ce(n*Q*Q,E**5n))}
function eMinusGamma(){let n=65536n,HL=0n,HU=0n;for(let i=1n;i<=n;i++){HL+=fl(Q,i);HU+=ce(Q,i)}let L=ln(2,1),gl=HL-16n*L[1]-ce(Q,2n*n),gu=HU-16n*L[0]-fl(Q,2n*n)+ce(Q,12n*n*n);if(gl<=0n||gu>=Q)throw Error("gamma");function expTrunc(x,k){let r=one,t=one;for(let j=1n;j<=BigInt(k);j++){t=divint(mul(t,[x,x]),j);r=j%2n?sub(r,t):add(r,t)}return r}return [expTrunc(gu,31)[0],expTrunc(gl,30)[1]]}
const emg=eMinusGamma(),V=[fl(emg[0]*E,b),ce(emg[1]*E,b)];
// A rigorous positive Rosen/DHR profile table (normalization F=omega+rho(s-1)/s etc).
const Rl=[],Ru=[],Sl=[0n],Su=[0n],Bl=[],Bu=[];
for(let i=0;i<=16*J;i++){let z=BigInt(i),j=BigInt(J);
 Ru[i]=i<=J?Q:ce(Su[i]-Su[i-J],z);Rl[i]=i<=J?Q:max(0n,fl(Sl[i]-Sl[i-J+1],z-1n));
 Su[i+1]=Su[i]+Ru[i];Sl[i+1]=Sl[i]+Rl[i];
 if(i<=2*J){Bl[i]=Q;Bu[i]=Q}
 else {Bl[i]=Bl[i-1]+fl(Bl[i-J-1],z-j);Bu[i]=Bu[i-1]+ce(Bu[i-J],z-j-1n)}
}
const pcache=new Map();
function prof(R){if(pcache.has(R))return pcache.get(R);if(R<=0)throw Error("ineligible physical residual");let r=BigInt(R),U,L=0n;
 if(r<=3n*b)U=ce(2n*Q*E,r);
 else{let i=Number(fl(r*BigInt(J),b)),j=Number(ce(r*BigInt(J),b));
   U=ce((Bu[j]+Ru[i-J])*E,r); // B(s)=s omega(s), and rho(s-1); normalized remaining /b.
 }
 if(r>2n*b){let i=Number(fl(r*BigInt(J),b)),j=Number(ce(r*BigInt(J),b));
  L=max(0n,fl((Bl[i]-Ru[i-J])*E,r)); // B_l at floor, rho_U at floor for lower.
 }
 let row=[U,L];pcache.set(R,row);return row
}
// Exact finite divisor support. d itself uses the real rounded log-prime labels.
// No unrough source nor growing-rank ideal identity.
const ell=Array.from({length:O+1},(_,i)=>i>=ib?ln(i,i-1):zero),records=[],cnt=new Int16Array(O+1),arr=[];
let G=zero,M=Array.from({length:O+1},()=>zero),Mat=Array.from({length:O+1},()=>Array.from({length:O+1},()=>zero));
function rec(k,t,p){
 records.push({arr:arr.slice(),p});G=add(G,p);for(let i of arr){M[i]=add(M[i],p);for(let j of arr)Mat[i][j]=add(Mat[i][j],p)}
 for(let j=k;j<=O-t;j++){cnt[j]++;arr.push(j);rec(j,t+j,divint(mul(p,ell[j]),BigInt(cnt[j])));arr.pop();cnt[j]--}
}
rec(ib,0,one);


const vc=[[0,0,0],[1,13,-5022],[1,14,-133],[1,15,-1],[1,16,0],[1,17,0],[1,18,1],[1,19,0],[1,20,1819],[1,21,1811],[1,22,2245],[1,23,2486],[1,24,2391],[1,25,814],[1,26,1633],[1,27,2059],[1,28,17],[1,29,2],[1,30,3],[1,31,9],[1,32,0],[1,33,2],[1,34,0],[1,35,0],[1,36,0],[1,37,0],[1,38,0],[1,39,0],[1,40,3],[1,41,0],[1,42,1],[1,43,0],[1,44,0],[1,45,0],[1,46,1],[1,47,3],[1,48,0],[1,49,-1],[1,50,2],[1,51,0],[1,52,176],[1,53,19],[1,54,1],[1,55,0],[1,56,17],[1,57,156],[1,58,1],[1,59,1],[1,60,13],[1,61,-1],[1,62,1814],[1,63,2],[1,64,5],[1,65,932],[1,66,2],[1,67,0],[1,68,9070],[1,69,12804],[1,70,43],[1,71,9456],[1,72,20671],[1,73,16301],[1,74,15412],[1,75,36550],[1,76,13908],[1,77,47168],[1,78,55380],[1,79,53627],[1,80,2282],[1,81,44062],[1,82,54639],[1,83,21745],[1,84,326],[1,85,44090],[1,86,18858],[1,87,2],[1,88,348],[1,89,0],[1,90,6],[1,91,1],[1,92,1],[1,93,0],[1,94,0],[1,95,0],[1,96,0],[1,97,0],[1,98,0],[1,99,0],[1,100,0],[1,101,0],[1,102,0],[1,103,0],[1,104,0],[1,105,0],[1,106,0],[1,107,0],[1,108,0],[1,109,0],[1,110,0],[1,111,0],[1,112,0],[2,26,90584],[2,27,73797],[2,28,83991],[2,29,95846],[2,30,99098],[2,31,100386],[2,32,104947],[2,33,112316],[2,34,111486],[2,35,118512],[2,36,120747],[2,37,120983],[2,38,127134],[2,39,127104],[2,40,129543],[2,41,132169],[2,42,138880],[2,43,138578],[2,44,141523],[2,45,144994],[2,46,145899],[2,47,147569],[2,48,148801],[2,49,148048],[2,50,148384],[2,51,149294],[2,52,149952],[2,53,151890],[2,54,149909],[2,55,147904],[2,56,147593],[2,57,146072],[2,58,146191],[2,59,142589],[2,60,141827],[2,61,140494],[2,62,133774],[2,63,132328],[2,64,136506],[2,65,132297],[2,66,123809],[2,67,116979],[2,68,117058],[2,69,109811],[2,70,107216],[2,71,108614],[2,72,100381],[2,73,100643],[2,74,93263],[2,75,89102],[2,76,88076],[2,77,85484],[2,78,76983],[2,79,82498],[2,80,78846],[2,81,74891],[2,82,68627],[2,83,69231],[2,84,61268],[2,85,57824],[2,86,52088],[2,87,51823],[2,88,35086],[2,89,37801],[2,90,21396],[2,91,17604],[2,92,4368],[2,93,8049],[2,94,1068],[2,95,3],[2,96,0],[2,97,1],[2,98,0],[2,99,0],[2,100,0],[2,101,0],[2,102,0],[2,103,0],[2,104,0],[2,105,0],[2,106,0],[2,107,0],[2,108,0],[2,109,0],[2,110,0],[2,111,0],[2,112,0],[3,39,-74568],[3,40,-34186],[3,41,-55860],[3,42,-78861],[3,43,-162930],[3,44,-162869],[3,45,-155530],[3,46,-171147],[3,47,-182831],[3,48,-174750],[3,49,-190998],[3,50,-202865],[3,51,-196503],[3,52,-213435],[3,53,-213792],[3,54,-209676],[3,55,-225228],[3,56,-230887],[3,57,-229038],[3,58,-233437],[3,59,-236321],[3,60,-233012],[3,61,-248760],[3,62,-242384],[3,63,-248083],[3,64,-244090],[3,65,-244570],[3,66,-247102],[3,67,-245089],[3,68,-231114],[3,69,-241011],[3,70,-242045],[3,71,-237689],[3,72,-234991],[3,73,-231170],[3,74,-226732],[3,75,-224101],[3,76,-218052],[3,77,-214648],[3,78,-207172],[3,79,-202091],[3,80,-194152],[3,81,-190367],[3,82,-182759],[3,83,-175047],[3,84,-167573],[3,85,-159092],[3,86,-155419],[3,87,-146588],[3,88,-139470],[3,89,-131525],[3,90,-123065],[3,91,-115926],[3,92,-106745],[3,93,-101893],[3,94,-93997],[3,95,-84910],[3,96,-75534],[3,97,-71039],[3,98,-68405],[3,99,-71982],[3,100,-58729],[3,101,-40454],[3,102,-33237],[3,103,-31212],[3,104,-23230],[3,105,-16669],[3,106,-3994],[3,107,-93],[3,108,0],[3,109,0],[3,110,0],[3,111,0],[3,112,0],[4,52,50122],[4,53,48809],[4,54,48093],[4,55,45870],[4,56,27858],[4,57,28416],[4,58,61598],[4,59,48199],[4,60,52971],[4,61,57842],[4,62,69890],[4,63,79805],[4,64,110659],[4,65,109346],[4,66,128928],[4,67,136756],[4,68,139926],[4,69,164133],[4,70,167674],[4,71,184638],[4,72,189641],[4,73,194569],[4,74,202775],[4,75,202915],[4,76,211098],[4,77,216885],[4,78,218690],[4,79,219568],[4,80,230390],[4,81,220542],[4,82,226449],[4,83,225429],[4,84,226989],[4,85,221777],[4,86,222688],[4,87,222541],[4,88,209538],[4,89,223042],[4,90,213278],[4,91,195204],[4,92,196612],[4,93,198694],[4,94,185565],[4,95,188800],[4,96,165197],[4,97,160105],[4,98,152688],[4,99,133465],[4,100,127254],[4,101,116939],[4,102,114740],[4,103,103117],[4,104,96039],[4,105,88779],[4,106,83949],[4,107,66794],[4,108,71029],[4,109,51435],[4,110,45700],[4,111,34824],[4,112,21432],[5,65,-50019],[5,66,-50118],[5,67,-50345],[5,68,-50719],[5,69,-50929],[5,70,-51002],[5,71,-51571],[5,72,-50670],[5,73,-49720],[5,74,-50830],[5,75,-50375],[5,76,-46446],[5,77,-45143],[5,78,-42443],[5,79,-41731],[5,80,-40983],[5,81,-36924],[5,82,-42358],[5,83,-34616],[5,84,-37226],[5,85,-40185],[5,86,-41394],[5,87,-44559],[5,88,-47970],[5,89,-50671],[5,90,-57549],[5,91,-62265],[5,92,-69091],[5,93,-76081],[5,94,-83262],[5,95,-89877],[5,96,-95897],[5,97,-102415],[5,98,-109216],[5,99,-114495],[5,100,-119927],[5,101,-124679],[5,102,-129501],[5,103,-137093],[5,104,-141014],[5,105,-145157],[5,106,-149979],[5,107,-152667],[5,108,-155349],[5,109,-156448],[5,110,-160192],[5,111,-162935],[5,112,-165660],[6,78,49999],[6,79,49994],[6,80,49981],[6,81,49954],[6,82,49920],[6,83,49884],[6,84,49839],[6,85,49804],[6,86,49796],[6,87,49821],[6,88,49889],[6,89,49994],[6,90,50098],[6,91,50229],[6,92,50365],[6,93,50478],[6,94,50590],[6,95,50636],[6,96,50524],[6,97,50217],[6,98,49737],[6,99,48956],[6,100,47942],[6,101,46741],[6,102,45196],[6,103,42852],[6,104,41178],[6,105,38695],[6,106,35874],[6,107,32772],[6,108,29317],[6,109,25544],[6,110,21575],[6,111,17371],[6,112,12964],[7,91,-50000],[7,92,-50000],[7,93,-50000],[7,94,-50001],[7,95,-50003],[7,96,-50005],[7,97,-50008],[7,98,-50013],[7,99,-50016],[7,100,-50020],[7,101,-50022],[7,102,-50023],[7,103,-50022],[7,104,-50022],[7,105,-50021],[7,106,-50024],[7,107,-50030],[7,108,-50043],[7,109,-50069],[7,110,-50114],[7,111,-50184],[7,112,-50287],[8,104,50000],[8,105,50000],[8,106,50000],[8,107,50000],[8,108,50000],[8,109,50000],[8,110,50000],[8,111,49999],[8,112,49999]];
const A=new Map(vc.map(([k,s,c])=>[k*200+s,BigInt(c)]));
if(A.get(0)!==0n)throw Error("true prime unit is zero");
const qmap=new Map();
for(let d of records){
 let k=d.arr.length,s=d.arr.reduce((a,b)=>a+b,0),a=A.get(k*200+s);
 if(a===undefined)throw Error("all grouped coefficients");
 qmap.set(d.arr.join(","),divint(times(d.p,a),E));
}
function vcap(x){let a=Math.floor((1000000+x)/2),b=Math.floor((32000000-34*x)/39),c=Math.floor((57000000-96*x)/64);return Math.min(a,b,c)}
function cap(x){
 let t=x.reduce((a,b)=>a+b,0),best=499980-t,full=0,p=0,n=x.length;
 for(let i=n-1;i>=0;i--){full=Math.max(full,p+2*x[i]);p+=x[i]}
 for(let mask=1;mask<(1<<n);mask++){
  let hi=0,lo=0,c=0,comp=0;for(let i=n-1;i>=0;i--){let z=x[i];if(mask>>i&1){hi+=z;lo+=z-mesh}else{comp=Math.max(comp,c+2*z);c+=z}}
  let d=Math.min(vcap(lo),vcap(hi))-51;if(d>full&&d>hi+comp)best=Math.max(best,d-t-10);
 }
 return best
}



let U0=0n,L0=0n;
for(const [k,s] of qmap){
 const x=k?k.split(",").map(Number):[],[U,L]=prof(cap(x.map(a=>a*mesh)));
 U0+=s[1]>=0n?ce(s[1]*U,Q):ce(s[1]*L,Q);
 L0+=s[0]>=0n?fl(s[0]*L,Q):fl(s[0]*U,Q);
}
const headReceipt={histograms:qmap.size,primeUnit:String(A.get(0)),genericUpper:String(U0),genericLower:String(L0)};console.log(JSON.stringify(headReceipt));
const J0=8000,I0=22*J0+2,j0=BigInt(J0);
let tailsL=Array.from({length:9},()=>Array(I0+1).fill(0n)),tailsU=Array.from({length:9},()=>Array(I0+1).fill(0n));
let prevL=[],prevU=[];
for(let r=1;r<=20;r++){
 let B0L=[],B0U=[],P0L=[0n],P0U=[0n];
 for(let i=0;i<=I0;i++){
   if(r===1){B0L[i]=B0U[i]=i>=J0?Q:0n}
   else if(i<r*J0){B0L[i]=B0U[i]=0n}
   else{B0L[i]=fl(prevL[i-J0],j0);B0U[i]=ce(prevU[i-J0],j0);}
   for(let c=1;c<=Math.min(r,8);c++){tailsL[c][i]+=B0L[i];tailsU[c][i]+=B0U[i];}
 }
 for(let i=0;i<I0;i++){
   let l=0n,u=0n;if(i>=r*J0){l=fl(B0L[i]*j0,BigInt(i+1));u=ce(B0U[i+1]*j0,BigInt(i));}
   P0L[i+1]=P0L[i]+l;P0U[i+1]=P0U[i]+u;
 }prevL=P0L;prevU=P0U;
}

const means=Array.from({length:O+1},(_,i)=>i<ib?zero:[fl(Q*Q*BigInt(mesh),E*ell[i][1]),ce(Q*Q*BigInt(mesh),E*ell[i][0])]);
function densityU(c,l,u){l=max(l,BigInt(c)*b);if(u<l)return 0n;let j=Number(ce(u*j0,b));if(l<=0n)throw Error("bad residual T");return ce(tailsU[c][j]*E,l)}
function atMean(c,l,u){let i=Number(fl(l*j0*E,Q*b)),j=Number(ce(u*j0*E,Q*b));return [fl(tailsL[c][i]*Q,u),ce(tailsU[c][j]*Q,l)]}

const HS=10n**40n, z0=[0n,0n], h1=[HS,HS], f0=(a,b)=>fl(a,b),f1=(a,b)=>ce(a,b);
const hm=(x,y)=>{let z=[x[0]*y[0],x[0]*y[1],x[1]*y[0],x[1]*y[1]];return [fl(min(...z),HS),ce(max(...z),HS)]};
function hln(a,b){let x=BigInt(a-b),y=BigInt(a+b),l=0n,u=0n;for(let j=0;j<30;j++){let k=BigInt(2*j+1),N=2n*HS*x**k,D=k*y**k;l+=fl(N,D);u+=ce(N,D)}let k=61n;u+=ce(2n*HS*x**k*y*y,k*y**k*(y*y-x*x));return [l,u]}
let bin=[];
for(let j=13;j<=112;j++){
 let p0=hln(j,j-1),m=BigInt(2*j-1),p1=sub([HS/250n,HS/250n],divint(times(p0,m),500n));
 let p2=sub(divint(times(p0,m*m),250000n),[HS*m/125000n,HS*m/125000n]);
 if(p1[1]>0n||p2[0]<0n)throw Error("real reciprocal centered bin moments");
 bin[j]=[p0,p1,p2];
}
const mix=(x,y)=>[hm(x[0],y[0]),add(hm(x[0],y[1]),hm(x[1],y[0])),add(add(hm(x[0],y[2]),hm(x[2],y[0])),times(hm(x[1],y[1]),2n))];
const mz=()=>[z0,z0,z0],plus=(x,y)=>x.map((z,i)=>add(z,y[i]));
let groups=[{k:0,s:0,v:[h1,z0,z0]}],prev=Array(113).fill(null);prev[0]=[h1,z0,z0];
for(let k=1;k<=8;k++){
 let next=Array(113).fill(null);
 for(let s=13*k;s<=112;s++){let p=mz();for(let j=13;j<=s;j++){let w=prev[s-j];if(w)p=plus(p,mix(w,bin[j]));}p=p.map(x=>divint(x,BigInt(k)));
 if(p[0][0]<=0n)throw Error("true nonempty harmonic");
 next[s]=p;groups.push({k,s,v:p});
 }prev=next;
}
let M1=new Map,M2=new Map;
function ins(map,k,s,v,c,den){
 if(!c)return;let p=map.get(k*300+s)||mz();
 p[0]=add(p[0],divint(times(v[0],c),den));p[1]=add(p[1],divint(times(v[1],c),den));
 p[2]=add(p[2],divint(times(v[2],c<0n?-c:c),den));map.set(k*300+s,p);
}
let triples=0;
for(let g of groups){
 let a=A.get(g.k*200+g.s);if(a===undefined)throw Error("true group mark");ins(M1,g.k,g.s,g.v,a,E);
 let list=[];for(let l of groups){if(g.s+l.s>112)continue;let c=A.get((g.k+l.k)*200+g.s+l.s);if(c===undefined)throw Error("real union coefficients");if(c!==0n)list.push({l,c,v:mix(g.v,l.v)});}
 for(let i=0;i<list.length;i++)for(let j=i;j<list.length;j++){
 let x=list[i],y=list[j],k=g.k+x.l.k+y.l.k,s=g.s+x.l.s+y.l.s;
 let c=x.c*y.c*(i===j?1n:2n);
 ins(M2,k,s,mix(x.v,y.l.v),c,E*E);triples++;
 }
}
function scale(x){return [fl(x[0]*Q,HS),ce(x[1]*Q,HS)]}
function moment(map,rank){
 let sum=zero,errsum=0n,terms=0;
 for(let [key,v] of map){
  let k=Math.floor(key/300),s=key%300,c=Math.max(1,rank-k),tl=E-BigInt(s*mesh),tu=tl+BigInt(k*mesh),t0=tl+BigInt(k*mesh/2);
  if(tl<104000n)throw Error("real residual .104 floor");
  let d0=atMean(c,t0*Q/E,t0*Q/E),d1=atMean(Math.max(1,c-1),(t0-b)*Q/E,(t0-b)*Q/E);
  let dp=divint(times(sub(d1,d0),E),t0);
  const C0=densityU(c,tl,tu),C1=densityU(Math.max(1,c-1),tl-b,tu-b),C2=densityU(Math.max(1,c-2),tl-2n*b,tu-2n*b);
  const G2=ce((C1+C2)*E*E,tl*(tl-b))+ce(2n*(C0+C1)*E*E,tl*tl);
  let val=sub(mul(scale(v[0]),d0),mul(scale(v[1]),dp)),err=ce(scale(v[2])[1]*G2,2n*Q);if(err<0n)throw Error("positive ordinary second moment");
  sum=add(sum,[val[0]-err,val[1]+err]);errsum+=err;terms++;
 }return {sum,errsum,terms}
}

const qReceipts=[];
function report(rank){
 let L1=moment(M1,rank),L2=moment(M2,rank),U1=atMean(rank,Q,Q);
 if(L2.sum[1]<0n)throw Error("true ordinary second moment");
 const info={rank,first:L1.sum.map(String),second:L2.sum.map(String),U:U1.map(String),err1:String(L1.errsum),err2:String(L2.errsum)};
 qReceipts.push(info);console.log(JSON.stringify(info));return [L1.sum,L2.sum,U1];
}
const s7=report(7),s8=report(8),i7=s7.map((z,i)=>sub(z,s8[i]));
const oneUpper=(a)=>max(0n,ce(a[0][1]+rootceil(max(0n,a[1][1])*max(0n,a[2][1])),2n));
const lastReceipt={groups:groups.length,triples,E7plusUp:String(oneUpper(s7)),rank7Only:i7.map(x=>x.map(String)),E7OnlyUp:String(oneUpper(i7)),E8plusUp:String(oneUpper(s8))};
console.log(JSON.stringify(lastReceipt));
if(JSON.stringify([headReceipt,...qReceipts,lastReceipt])!=="[{\"histograms\":98183,\"primeUnit\":\"0\",\"genericUpper\":\"1060737951756617923045834\",\"genericLower\":\"988644556642166918083884\"},{\"rank\":7,\"first\":[\"-6378276125232100483004\",\"-6196369324509638725898\"],\"second\":[\"5008251051146365698796\",\"5969529101432665637167\"],\"U\":[\"71972625095381309001683\",\"72013125238321323572333\"],\"err1\":\"25712171977867028951\",\"err2\":\"458674833624256648226\"},{\"rank\":8,\"first\":[\"-3725904747821559721902\",\"-3651929051690438298842\"],\"second\":[\"2145440838002416573690\",\"2874784920398938690499\"],\"U\":[\"9569419339574507191408\",\"9576512665001392054259\"],\"err1\":\"11851888805685139769\",\"err2\":\"353385243481902231493\"},{\"groups\":437,\"triples\":1765774,\"E7plusUp\":\"7268642803214960343044\",\"rank7Only\":[[\"-2726347073541662184162\",\"-2470464576688079003996\"],[\"2133466130747427008297\",\"3824088263430249063477\"],[\"62396112430379916947424\",\"62443705898746816380925\"]],\"E7OnlyUp\":\"6491187368464796960963\",\"E8plusUp\":\"797507133967187470906\"}]")throw Error('complete directed ordinary/generic q receipts');
