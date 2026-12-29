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


const vc=[[0,0,0],[1,13,-15125],[1,14,-6532],[1,15,1492],[1,16,8221],[1,17,14236],[1,18,19401],[1,19,24615],[1,20,29733],[1,21,33305],[1,22,38156],[1,23,42959],[1,24,46504],[1,25,51902],[1,26,54416],[1,27,57100],[1,28,61079],[1,29,62630],[1,30,65415],[1,31,67832],[1,32,69387],[1,33,72783],[1,34,74526],[1,35,77996],[1,36,75261],[1,37,79685],[1,38,81116],[1,39,83480],[1,40,85257],[1,41,88023],[1,42,87344],[1,43,92135],[1,44,92664],[1,45,94555],[1,46,95852],[1,47,98911],[1,48,100509],[1,49,100395],[1,50,105177],[1,51,104229],[1,52,108670],[1,53,109794],[1,54,114237],[1,55,110868],[1,56,119597],[1,57,115393],[1,58,119349],[1,59,120287],[1,60,123579],[1,61,121586],[1,62,121205],[1,63,120221],[1,64,114335],[1,65,111918],[1,66,115656],[1,67,111439],[1,68,110791],[1,69,107893],[1,70,106495],[1,71,104590],[1,72,100355],[1,73,94319],[1,74,89245],[1,75,85196],[1,76,77207],[1,77,77727],[1,78,70552],[1,79,68954],[1,80,63109],[1,81,57747],[1,82,53278],[1,83,48636],[1,84,46101],[1,85,45855],[1,86,43373],[1,87,42113],[1,88,36446],[1,89,35777],[1,90,36179],[1,91,34317],[1,92,30805],[1,93,28326],[1,94,22887],[1,95,20269],[1,96,13955],[1,97,10231],[1,98,5798],[1,99,592],[1,100,293],[1,101,68],[1,102,347],[1,103,119],[1,104,219],[1,105,275],[1,106,17],[1,107,109],[1,108,334],[1,109,287],[1,110,122],[1,111,782],[1,112,815],[2,26,78072],[2,27,84418],[2,28,86901],[2,29,88524],[2,30,90517],[2,31,91048],[2,32,87040],[2,33,90692],[2,34,88611],[2,35,89424],[2,36,86440],[2,37,86125],[2,38,84087],[2,39,81622],[2,40,80444],[2,41,79577],[2,42,77828],[2,43,79337],[2,44,76917],[2,45,75420],[2,46,74080],[2,47,71514],[2,48,70376],[2,49,68471],[2,50,66282],[2,51,66188],[2,52,62067],[2,53,59896],[2,54,57876],[2,55,52681],[2,56,52337],[2,57,48387],[2,58,45435],[2,59,43171],[2,60,39865],[2,61,35111],[2,62,33226],[2,63,26621],[2,64,24693],[2,65,21015],[2,66,17379],[2,67,9358],[2,68,7766],[2,69,2533],[2,70,-851],[2,71,-5007],[2,72,-9577],[2,73,-11753],[2,74,-16671],[2,75,-19064],[2,76,-23453],[2,77,-23694],[2,78,-27761],[2,79,-29045],[2,80,-31326],[2,81,-31550],[2,82,-34216],[2,83,-30844],[2,84,-34890],[2,85,-32220],[2,86,-32332],[2,87,-27063],[2,88,-26770],[2,89,-23430],[2,90,-22439],[2,91,-19602],[2,92,-18489],[2,93,-13686],[2,94,-9785],[2,95,-9156],[2,96,-4810],[2,97,-865],[2,98,-29],[2,99,-146],[2,100,-43],[2,101,-5],[2,102,6],[2,103,-74],[2,104,-7],[2,105,-7],[2,106,0],[2,107,9],[2,108,10],[2,109,17],[2,110,3],[2,111,40],[2,112,-7],[3,39,-59688],[3,40,-8749],[3,41,-33489],[3,42,-90139],[3,43,-94687],[3,44,-134978],[3,45,-141005],[3,46,-169111],[3,47,-179445],[3,48,-176664],[3,49,-185163],[3,50,-187939],[3,51,-183962],[3,52,-190537],[3,53,-189132],[3,54,-189442],[3,55,-191783],[3,56,-192009],[3,57,-191903],[3,58,-192059],[3,59,-189974],[3,60,-186850],[3,61,-186199],[3,62,-184917],[3,63,-181942],[3,64,-178241],[3,65,-173969],[3,66,-171238],[3,67,-167528],[3,68,-162278],[3,69,-158991],[3,70,-153582],[3,71,-148610],[3,72,-143928],[3,73,-139447],[3,74,-133979],[3,75,-129504],[3,76,-122633],[3,77,-117294],[3,78,-111151],[3,79,-104633],[3,80,-98849],[3,81,-92114],[3,82,-84847],[3,83,-78093],[3,84,-70904],[3,85,-66365],[3,86,-59232],[3,87,-54300],[3,88,-48995],[3,89,-43391],[3,90,-37115],[3,91,-31634],[3,92,-27035],[3,93,-23371],[3,94,-18300],[3,95,-14844],[3,96,-10884],[3,97,-7252],[3,98,-4873],[3,99,-1100],[3,100,-1662],[3,101,-814],[3,102,-22],[3,103,-98],[3,104,26],[3,105,-41],[3,106,-8],[3,107,-5],[3,108,-4],[3,109,-5],[3,110,4],[3,111,2],[3,112,-2],[4,52,2295],[4,53,-290],[4,54,-5164],[4,55,-5840],[4,56,-54611],[4,57,-273],[4,58,15099],[4,59,34177],[4,60,31888],[4,61,68403],[4,62,74674],[4,63,93186],[4,64,114441],[4,65,117769],[4,66,130573],[4,67,136065],[4,68,147197],[4,69,154410],[4,70,162918],[4,71,170286],[4,72,178144],[4,73,181763],[4,74,188493],[4,75,192959],[4,76,190507],[4,77,200304],[4,78,198053],[4,79,198179],[4,80,200425],[4,81,196155],[4,82,191108],[4,83,190614],[4,84,186681],[4,85,179105],[4,86,177424],[4,87,168680],[4,88,161914],[4,89,161626],[4,90,154123],[4,91,143943],[4,92,140330],[4,93,131985],[4,94,119476],[4,95,115504],[4,96,100731],[4,97,93687],[4,98,84039],[4,99,69807],[4,100,60482],[4,101,55519],[4,102,51112],[4,103,45353],[4,104,44608],[4,105,37103],[4,106,33889],[4,107,27042],[4,108,24393],[4,109,17475],[4,110,12161],[4,111,6876],[4,112,9418],[5,65,-2004],[5,66,-2220],[5,67,-2818],[5,68,-3247],[5,69,-3059],[5,70,-3158],[5,71,-3143],[5,72,-2808],[5,73,-414],[5,74,362],[5,75,2785],[5,76,4039],[5,77,4364],[5,78,6370],[5,79,6203],[5,80,7239],[5,81,7336],[5,82,5398],[5,83,2513],[5,84,-1036],[5,85,-8173],[5,86,-14746],[5,87,-20565],[5,88,-25652],[5,89,-31425],[5,90,-38674],[5,91,-44749],[5,92,-53572],[5,93,-61484],[5,94,-69044],[5,95,-77027],[5,96,-85169],[5,97,-92683],[5,98,-101041],[5,99,-110029],[5,100,-116014],[5,101,-116826],[5,102,-118690],[5,103,-119437],[5,104,-118326],[5,105,-117859],[5,106,-115679],[5,107,-114933],[5,108,-112962],[5,109,-109472],[5,110,-105893],[5,111,-104447],[5,112,-99812],[6,78,2000],[6,79,1993],[6,80,1968],[6,81,1930],[6,82,1910],[6,83,1885],[6,84,1857],[6,85,1827],[6,86,1867],[6,87,1887],[6,88,1941],[6,89,1996],[6,90,1916],[6,91,1799],[6,92,1559],[6,93,1199],[6,94,655],[6,95,-135],[6,96,-1312],[6,97,-2821],[6,98,-4836],[6,99,-7244],[6,100,-10074],[6,101,-13163],[6,102,-16695],[6,103,-20588],[6,104,-24798],[6,105,-29478],[6,106,-34449],[6,107,-39723],[6,108,-45245],[6,109,-51094],[6,110,-56964],[6,111,-63091],[6,112,-69494],[7,91,-2000],[7,92,-2000],[7,93,-2001],[7,94,-2002],[7,95,-2004],[7,96,-2006],[7,97,-2008],[7,98,-2011],[7,99,-2013],[7,100,-2016],[7,101,-2020],[7,102,-2026],[7,103,-2039],[7,104,-2061],[7,105,-2098],[7,106,-2155],[7,107,-2237],[7,108,-2353],[7,109,-2514],[7,110,-2730],[7,111,-3012],[7,112,-3369],[8,104,2000],[8,105,2000],[8,106,2000],[8,107,2000],[8,108,2000],[8,109,2000],[8,110,2000],[8,111,2000],[8,112,1999]];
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
let tailsL=Array.from({length:13},()=>Array(I0+1).fill(0n)),tailsU=Array.from({length:13},()=>Array(I0+1).fill(0n));
let prevL=[],prevU=[];
for(let r=1;r<=20;r++){
 let B0L=[],B0U=[],P0L=[0n],P0U=[0n];
 for(let i=0;i<=I0;i++){
   if(r===1){B0L[i]=B0U[i]=i>=J0?Q:0n}
   else if(i<r*J0){B0L[i]=B0U[i]=0n}
   else{B0L[i]=fl(prevL[i-J0],j0);B0U[i]=ce(prevU[i-J0],j0);}
   for(let c=1;c<=Math.min(r,12);c++){tailsL[c][i]+=B0L[i];tailsU[c][i]+=B0U[i];}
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
const s7=report(7),s8=report(12),i7=s7.map((z,i)=>sub(z,s8[i]));
const oneUpper=(a)=>max(0n,ce(a[0][1]+rootceil(max(0n,a[1][1])*max(0n,a[2][1])),2n));
const lastReceipt={groups:groups.length,triples,E7plusUp:String(oneUpper(s7)),rank7Through11:i7.map(x=>x.map(String)),E7Through11Up:String(oneUpper(i7)),E12plusUp:String(oneUpper(s8))};
console.log(JSON.stringify(lastReceipt));

const expected=[{"histograms":98183,"primeUnit":"0","genericUpper":"1509372683350436852506695","genericLower":"1449988793791031844212492"},{"rank":7,"first":["-3811239060933410327937","-3699783327625905844871"],"second":["1230521408518830095398","1598236957918104955044"],"U":["71972625095381309001683","72013125238321323572333"],"err1":"14556671042075686075","err2":"169622854428618979858"},{"rank":12,"first":["-787990400642328628","-750321354364816115"],"second":["5297070873519599409","11981949203639927044"],"U":["84135876543415497","84309017612102653"],"err1":"11149840498573316","err2":"3325882973624747285"},{"groups":437,"triples":2022725,"E7plusUp":"3514202812682361824399","rank7Through11":[["-3810488739579045511822","-3698995337225263516243"],["1218539459315190168354","1592939887044585355635"],["71972540786363696899030","72013041102444780156836"]],"E7Through11Up":"3505697135487996628624","E12plusUp":"127379462119170013"}];
if(JSON.stringify([headReceipt,...qReceipts,lastReceipt])!==JSON.stringify(expected))throw Error('complete exact generic and high receipts');
