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


const vc=[[0,0,0],[1,13,-7471],[1,14,-5216],[1,15,-2199],[1,16,-413],[1,17,-33],[1,18,0],[1,19,0],[1,20,0],[1,21,0],[1,22,0],[1,23,0],[1,24,0],[1,25,0],[1,26,0],[1,27,0],[1,28,0],[1,29,0],[1,30,0],[1,31,0],[1,32,0],[1,33,0],[1,34,0],[1,35,0],[1,36,0],[1,37,0],[1,38,0],[1,39,0],[1,40,0],[1,41,0],[1,42,0],[1,43,-1],[1,44,0],[1,45,-1],[1,46,0],[1,47,-12],[1,48,-5],[1,49,-17],[1,50,0],[1,51,-1],[1,52,0],[1,53,0],[1,54,2],[1,55,0],[1,56,0],[1,57,0],[1,58,0],[1,59,0],[1,60,0],[1,61,0],[1,62,0],[1,63,0],[1,64,0],[1,65,0],[1,66,0],[1,67,0],[1,68,-1],[1,69,0],[1,70,0],[1,71,0],[1,72,0],[1,73,0],[1,74,0],[1,75,0],[1,76,0],[1,77,0],[1,78,0],[1,79,0],[1,80,0],[1,81,0],[1,82,0],[1,83,0],[1,84,0],[1,85,0],[1,86,0],[1,87,0],[1,88,0],[1,89,0],[1,90,0],[1,91,0],[1,92,0],[1,93,0],[1,94,0],[1,95,0],[1,96,0],[1,97,0],[1,98,0],[1,99,0],[1,100,0],[1,101,0],[1,102,0],[1,103,0],[1,104,0],[1,105,0],[1,106,0],[1,107,0],[1,108,0],[1,109,0],[1,110,0],[1,111,0],[1,112,0],[2,26,86348],[2,27,91515],[2,28,94109],[2,29,98167],[2,30,104271],[2,31,105624],[2,32,110910],[2,33,113983],[2,34,116596],[2,35,119630],[2,36,123200],[2,37,126436],[2,38,129950],[2,39,130528],[2,40,132432],[2,41,135307],[2,42,136834],[2,43,138555],[2,44,141924],[2,45,141990],[2,46,142960],[2,47,143329],[2,48,143512],[2,49,144190],[2,50,143122],[2,51,143682],[2,52,142679],[2,53,141627],[2,54,141085],[2,55,139118],[2,56,139047],[2,57,137034],[2,58,135293],[2,59,134192],[2,60,131306],[2,61,129510],[2,62,127108],[2,63,124220],[2,64,121900],[2,65,118168],[2,66,115345],[2,67,111317],[2,68,107437],[2,69,103795],[2,70,99228],[2,71,94682],[2,72,89594],[2,73,85119],[2,74,79487],[2,75,74337],[2,76,68887],[2,77,64283],[2,78,58729],[2,79,54537],[2,80,50073],[2,81,45060],[2,82,41329],[2,83,38076],[2,84,33767],[2,85,29196],[2,86,24300],[2,87,21612],[2,88,16136],[2,89,10914],[2,90,8148],[2,91,4672],[2,92,1738],[2,93,6],[2,94,145],[2,95,36],[2,96,5],[2,97,38],[2,98,0],[2,99,0],[2,100,0],[2,101,0],[2,102,0],[2,103,0],[2,104,0],[2,105,0],[2,106,0],[2,107,0],[2,108,0],[2,109,0],[2,110,0],[2,111,0],[2,112,0],[3,39,-67938],[3,40,-39216],[3,41,-59951],[3,42,-86293],[3,43,-172241],[3,44,-175793],[3,45,-194778],[3,46,-190672],[3,47,-204398],[3,48,-203626],[3,49,-213565],[3,50,-217076],[3,51,-221560],[3,52,-223307],[3,53,-229329],[3,54,-225253],[3,55,-240657],[3,56,-236534],[3,57,-242754],[3,58,-245383],[3,59,-248653],[3,60,-250900],[3,61,-251259],[3,62,-249700],[3,63,-248866],[3,64,-248286],[3,65,-246294],[3,66,-244608],[3,67,-242462],[3,68,-238949],[3,69,-236199],[3,70,-233293],[3,71,-229570],[3,72,-225521],[3,73,-221645],[3,74,-217315],[3,75,-213338],[3,76,-207680],[3,77,-202803],[3,78,-197504],[3,79,-192299],[3,80,-185865],[3,81,-179764],[3,82,-173451],[3,83,-167245],[3,84,-160692],[3,85,-153977],[3,86,-148054],[3,87,-139808],[3,88,-132507],[3,89,-125103],[3,90,-116364],[3,91,-109199],[3,92,-100915],[3,93,-92548],[3,94,-84741],[3,95,-77151],[3,96,-69648],[3,97,-62089],[3,98,-55353],[3,99,-46437],[3,100,-39056],[3,101,-32933],[3,102,-25708],[3,103,-18623],[3,104,-12375],[3,105,-3291],[3,106,-8],[3,107,-59],[3,108,0],[3,109,0],[3,110,0],[3,111,0],[3,112,0],[4,52,50167],[4,53,49059],[4,54,49309],[4,55,47523],[4,56,34787],[4,57,26986],[4,58,56790],[4,59,39114],[4,60,40755],[4,61,43716],[4,62,54055],[4,63,62151],[4,64,94421],[4,65,93208],[4,66,113743],[4,67,125467],[4,68,128140],[4,69,157075],[4,70,162487],[4,71,186464],[4,72,190975],[4,73,206016],[4,74,210774],[4,75,222950],[4,76,229687],[4,77,238328],[4,78,240078],[4,79,244323],[4,80,242982],[4,81,242571],[4,82,239075],[4,83,238162],[4,84,234777],[4,85,232207],[4,86,226759],[4,87,223281],[4,88,217649],[4,89,214377],[4,90,209510],[4,91,203261],[4,92,198089],[4,93,190007],[4,94,183379],[4,95,176981],[4,96,167321],[4,97,160575],[4,98,150402],[4,99,140698],[4,100,132153],[4,101,126092],[4,102,120983],[4,103,113924],[4,104,106064],[4,105,97564],[4,106,87708],[4,107,78956],[4,108,69710],[4,109,59056],[4,110,50565],[4,111,44950],[4,112,36897],[5,65,-50013],[5,66,-50079],[5,67,-50244],[5,68,-50542],[5,69,-50816],[5,70,-51096],[5,71,-51409],[5,72,-51431],[5,73,-51055],[5,74,-52818],[5,75,-53014],[5,76,-49694],[5,77,-48576],[5,78,-46081],[5,79,-45211],[5,80,-43981],[5,81,-39306],[5,82,-43598],[5,83,-34145],[5,84,-34637],[5,85,-35414],[5,86,-33427],[5,87,-34533],[5,88,-34893],[5,89,-34000],[5,90,-38031],[5,91,-41135],[5,92,-45461],[5,93,-50543],[5,94,-56413],[5,95,-61781],[5,96,-66561],[5,97,-74045],[5,98,-80508],[5,99,-86832],[5,100,-93037],[5,101,-99181],[5,102,-106065],[5,103,-115155],[5,104,-121613],[5,105,-128105],[5,106,-134656],[5,107,-139458],[5,108,-143619],[5,109,-146477],[5,110,-151546],[5,111,-155135],[5,112,-158442],[6,78,49999],[6,79,49996],[6,80,49986],[6,81,49965],[6,82,49933],[6,83,49888],[6,84,49825],[6,85,49754],[6,86,49684],[6,87,49621],[6,88,49575],[6,89,49546],[6,90,49520],[6,91,49524],[6,92,49552],[6,93,49593],[6,94,49676],[6,95,49750],[6,96,49774],[6,97,49710],[6,98,49574],[6,99,49269],[6,100,48842],[6,101,48315],[6,102,47559],[6,103,46568],[6,104,45343],[6,105,43833],[6,106,41999],[6,107,39857],[6,108,37320],[6,109,34407],[6,110,31193],[6,111,27614],[6,112,23694],[7,91,-50000],[7,92,-50000],[7,93,-50000],[7,94,-50001],[7,95,-50003],[7,96,-50005],[7,97,-50009],[7,98,-50015],[7,99,-50022],[7,100,-50031],[7,101,-50042],[7,102,-50054],[7,103,-50068],[7,104,-50084],[7,105,-50101],[7,106,-50121],[7,107,-50144],[7,108,-50170],[7,109,-50202],[7,110,-50245],[7,111,-50300],[7,112,-50373],[8,104,50000],[8,105,50000],[8,106,50000],[8,107,50000],[8,108,50000],[8,109,50000],[8,110,50000],[8,111,49999],[8,112,49999]];
const A=new Map(vc.map(([k,s,c])=>[k*200+s,BigInt(c)]));
if(A.get(0)!==0n)throw Error("exact zero unit");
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


const hlist=[[0,10000]];for(let h=10000;h<334000;h+=10000)hlist.push([h,Math.min(h+10000,334000)]);
const W=[[1,0,0],[0,1,2],[1,5,2],[16,73,39],[1,1,1]],P=[[0,1],[0,2],[1,2]].map(([i,j])=>{const vx=W.map(r=>r[i]),vy=W.map(r=>r[j]),vs=[];for(let r=0;r<W.length;r++)for(let s=r+1;s<W.length;s++){let det=vx[r]*vy[s]-vx[s]*vy[r];if(det)vs.push([r,s,det])}return {i,j,vx,vy,vs}});
function asgn(x){let z=new Set;function go(i,a,c,d){if(i===x.length){z.add((a*130+c)*130+d);return}let q=x[i];go(i+1,a+q,c,d);go(i+1,a,c+q,d);go(i+1,a,c,d+q)}go(0,0,0,0);return [...z]}
let boxes=[],calls=0,skips=[],stats=[],example=[],wallMax=[0,0,0],maxTotal=0,maxE=0,minFirst=Infinity,firstBandChecks=0;
for(let [k,s] of qmap){let x=k?k.split(",").map(Number):[],n=x.length;if(n>4)continue;let R=cap(x.map(a=>a*mesh));boxes.push({k,s,R,A:asgn(x),E:600000,fail:false})}
function band(h,H){
 let cache=new Map(),first=h===0?0:h-1000;
 function get(key){if(cache.has(key))return cache.get(key);calls++;
   let d=(key%130)*mesh,c=(Math.floor(key/130)%130)*mesh,a=Math.floor(key/16900)*mesh,tot=a+c+d;
   let C=[first-a,998000-2*H-c-2*d,1996000-218750-H-a-5*c-2*d,16*1996000-23*H-16*a-73*c-39*d,599000-tot];
   if(C.some(x=>x<0)){cache.set(key,0);return 0}
   let best=0,bestQ;
   for(let {i,j,vx,vy,vs} of P){
     if(h===0&&(i===0||j===0))continue; // first medium band keeps actual q1 bare unit, both live in q2,q3.
     let x0=Infinity,y0=Infinity;
     for(let k=0;k<W.length;k++){if(vx[k])x0=Math.min(x0,Math.floor(C[k]/vx[k]));if(vy[k])y0=Math.min(y0,Math.floor(C[k]/vy[k]));}
     if(x0+y0<=best)continue;
     function accept(x,y){if(x<0||y<0||!Number.isSafeInteger(x)||!Number.isSafeInteger(y)||x+y<=best)return;for(let k=0;k<W.length;k++)if(vx[k]*x+vy[k]*y>C[k])return;
       let q=[a,c,d];q[i]+=x;q[j]+=y;
       if(q[0]>first||2*H+q[1]+2*q[2]>998000||218750+H+q[0]+5*q[1]+2*q[2]>1996000||23*H+16*q[0]+73*q[1]+39*q[2]>16*1996000||q.reduce((s,z)=>s+z,0)>599000)throw Error("HB true wall");
       best=x+y;bestQ=q;
     }
     accept(x0,0);accept(0,y0);for(let [r,s,det] of vs)accept(Math.floor((C[r]*vy[s]-C[s]*vy[r])/det),Math.floor((vx[r]*C[s]-C[r]*vx[s])/det))
   }
   if(bestQ){
      wallMax[0]=Math.max(wallMax[0],2*H+bestQ[1]+2*bestQ[2]);wallMax[1]=Math.max(wallMax[1],218750+H+bestQ[0]+5*bestQ[1]+2*bestQ[2]);wallMax[2]=Math.max(wallMax[2],23*H+16*bestQ[0]+73*bestQ[1]+39*bestQ[2]);if(h===0){if(bestQ[0]!==0)throw Error("first actual unit");firstBandChecks++}else minFirst=Math.min(minFirst,h-bestQ[0]);maxTotal=Math.max(maxTotal,bestQ.reduce((s,z)=>s+z,0));maxE=Math.max(maxE,best-10);
   }
   let E=Math.max(0,best-10);cache.set(key,E);return E
 }
 let live=0,fail=0,minE=600000,maxBandE=0;
 for(let x of boxes){if(x.fail)continue;let best=0;for(let key of x.A)best=Math.max(best,get(key));if(x.k==='49,50')example.push([h,H,best]);x.E=Math.min(x.E,best);if(x.E<=x.R||x.E<48000){x.fail=true;fail++;continue}live++;minE=Math.min(minE,x.E);maxBandE=Math.max(maxBandE,x.E)}
 stats.push([h,H,live,fail,minE,maxBandE,cache.size]);
}
for(let [h,H] of hlist)band(h,H);
let upperGain=0n,lowerGain=0n,by=Array.from({length:5},()=>[0,0n,0n]),changed=0,maxMin=0,emin=600000,book=[];
const SW=ce(Q*3391366285n*561462n,1000000000n*48000n);function upper(s,R){let [U,L]=prof(R);U=min(U,SW);return s[1]>=0n?ce(s[1]*U,Q):ce(s[1]*L,Q)}
function lower(s,R){let [U,L]=prof(R);U=min(U,SW);return s[0]>=0n?fl(s[0]*L,Q):fl(s[0]*U,Q)}
for(let x of boxes){if(x.fail)continue;let n=x.k?x.k.split(",").length:0,a=max(0n,upper(x.s,x.R)-upper(x.s,x.E)),b=max(0n,lower(x.s,x.E)-lower(x.s,x.R));upperGain+=a;lowerGain+=b;by[n][0]++;by[n][1]+=a;by[n][2]+=b;changed++;maxMin=Math.max(maxMin,x.E);emin=Math.min(emin,x.E);book.push([x.k,x.R,x.E])}

let U0=0n,L0=0n,ab=0n,iq=zero;for(let[k,s]of qmap){let x=k?k.split(",").map(Number):[],r=cap(x.map(a=>a*mesh));U0+=upper(s,r);L0+=lower(s,r);iq=add(iq,s);ab+=max(s[1],-s[0])}
const qUpper=U0-upperGain,qLower=L0+lowerGain;

const out={histograms:qmap.size,boxes:boxes.length,changed,calls,oldUpper:String(U0),oldLower:String(L0),upperGain:String(upperGain),lowerGain:String(lowerGain),qUpper:String(qUpper),qLower:String(qLower),wallMax,maxTotal,maxE,emin,minFirst,firstBandChecks,maxMin};console.log(JSON.stringify(out));if(JSON.stringify(out)!==JSON.stringify({"histograms":98183,"boxes":46306,"changed":222,"calls":767508,"oldUpper":"839072456201880769828454","oldLower":"790623311366969591985532","upperGain":"522291421858125974","lowerGain":"578239689538642928","qUpper":"839071933910458911702480","qLower":"790623889606659130628460","wallMax":[998000,1996000,29867653],"maxTotal":592000,"maxE":587645,"emin":55240,"minFirst":1000,"firstBandChecks":3773,"maxMin":187115}))throw Error("complete q receipts");const J0=4000,I0=22*J0+2,j0=BigInt(J0);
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
function moment(map){
 let sum=zero,errsum=0n,terms=0;
 for(let [key,v] of map){
  let k=Math.floor(key/300),s=key%300,c=Math.max(1,7-k),tl=E-BigInt(s*mesh),tu=tl+BigInt(k*mesh),t0=tl+BigInt(k*mesh/2);
  if(tl<104000n)throw Error("real residual .104 floor");
  let d0=atMean(c,t0*Q/E,t0*Q/E),d1=atMean(Math.max(1,c-1),(t0-b)*Q/E,(t0-b)*Q/E);
  let dp=divint(times(sub(d1,d0),E),t0);
  const C0=densityU(c,tl,tu),C1=densityU(Math.max(1,c-1),tl-b,tu-b),C2=densityU(Math.max(1,c-2),tl-2n*b,tu-2n*b);
  const G2=ce((C1+C2)*E*E,tl*(tl-b))+ce(2n*(C0+C1)*E*E,tl*tl);
  let val=sub(mul(scale(v[0]),d0),mul(scale(v[1]),dp)),err=ce(scale(v[2])[1]*G2,2n*Q);if(err<0n)throw Error("positive ordinary second moment");
  sum=add(sum,[val[0]-err,val[1]+err]);errsum+=err;terms++;
 }return {sum,errsum,terms}
}
let L1=moment(M1),L2=moment(M2),U1=atMean(7,Q,Q);if(L2.sum[1]<0n)throw Error("ordinary variance upper");
let Eh=max(0n,ce(L1.sum[1]+rootceil(L2.sum[1]*U1[1]),2n));
const o={groups:groups.length,triples,first:L1.sum.map(String),second:L2.sum.map(String),U:U1.map(String),err1:String(L1.errsum),err2:String(L2.errsum),terms1:L1.terms,terms2:L2.terms,Eh:String(Eh)};
console.log(JSON.stringify(o));if(JSON.stringify(o)!==JSON.stringify({"groups":437,"triples":1754431,"first":["-6395226792907388623360","-6096046134156540394060"],"second":["4004493435117742825861","4929513592206817394987"],"U":["71953403688869395013547","72034404915081614902051"],"err1":"24679468240902133645","err2":"428071113575717183524","terms1":329,"terms2":1414,"Eh":"6373953611615861372612"}))throw Error("ordinary high moments");
