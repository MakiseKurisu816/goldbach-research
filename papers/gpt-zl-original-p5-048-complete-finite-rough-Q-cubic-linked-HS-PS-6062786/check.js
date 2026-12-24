
"use strict";
// GPT and ZL. Directed arithmetic for the exact original rough-Q/cubic mixed word.
// Closures are the independently verified finite Selberg, DHR and cubic moment constructions.
const LEFT=(()=>{
"use strict";
const Q=10n**24n,E=1000000n,b=48000n,J=20000,mesh=4000,ib=13,O=62;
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
const mean=M.map(x=>div(x,G)),Cov=Mat.map((row,i)=>row.map((x,j)=>sub(div(x,G),mul(mean[i],mean[j]))));
const target=Array.from({length:O+1},(_,i)=>i>=ib?Hroot(i*mesh)+ce(5n*Q,10000n):0n);
const def=Array.from({length:O+1},(_,i)=>i>=ib?mean[i][1]-fl(ell[i][0]*(Q-target[i]),Q):0n);
// The real tilt proposal is now frozen; every following inequality is exact.
const ct=[0,0,0,0,0,0,0,0,0,0,0,0,0,185344,198543,211797,225076,238355,251616,264842,278014,291118,304138,317055,329852,342505,354991,367312,379474,391483,403349,415084,426705,438238,449714,461178,472689,484328,496198,507318,517590,526888,535059,541904,547167,550513,551489,549473,543584,532531,514350,545325,575565,605077,633867,661941,689308,715973,741944,767227,791829,815758,839021].map(BigInt),c=ct.map(x=>x*Q/E);
let CM=zero,variance=zero,margin=Q;
for(let i=ib;i<=O;i++){CM=add(CM,mul([c[i],c[i]],mean[i]));let z=0n;
 for(let j=ib;j<=O;j++){z+=fl(c[j]*Cov[i][j][0],Q);variance=add(variance,mul(mul([c[i],c[i]],[c[j],c[j]]),Cov[i][j]))}
 margin=min(margin,z-def[i])
}
if(margin<0n)throw Error("actual tilt obstacle");
const ideal=mul(V,div(add(one,variance),G));
const LAM=new Map(),subarr=[];
for(let rec of records){
 let a=rec.arr,w=add(one,CM);for(let i of a)w=sub(w,[c[i],c[i]]);
 let v=div(mul(rec.p,w),G);
 function sb(k,z){
  if(k===a.length){let key=subarr.join(","),oo=LAM.get(key)||zero;LAM.set(key,add(oo,mul(v,z)));return}
  let j=a[k],end=k+1;while(end<a.length&&a[end]===j)end++;
  sb(end,z);let p=one;
  for(let l=1;l<=end-k;l++){subarr.push(j);p=div(times(p,BigInt(end-k+1-l)),ell[j]);sb(end,mul(z,p))}
  subarr.length-=end-k
 }sb(0,one)
}
let lamUnit=LAM.get("");if(lamUnit[0]>Q||lamUnit[1]<Q)throw Error("unit");LAM.set("",one);
let minA=Q;
for(let i=ib;i<=O;i++){let A=Q-LAM.get(String(i))[1],g=A-Hroot(i*mesh);minA=min(minA,g);if(g<ce(4n*Q,10000n))throw Error("true singleton obstacle");}
for(let rec of records)rec.w=times(LAM.get(rec.arr.join(",")),rec.arr.length%2?-1n:1n);
// Full signed reciprocal lcm book, grouped before the one-sided price.
const qmap=new Map(),qq=[],N=records.length;
for(let ii=0;ii<N;ii++)for(let jj=ii;jj<N;jj++){
 let a=records[ii],b=records[jj],s=times(mul(mul(a.w,b.w),mul(a.p,b.p)),ii===jj?1n:2n),i=0,j=0,grp=[];
 while(i<a.arr.length||j<b.arr.length){let k=Math.min(a.arr[i]||999,b.arr[j]||999),u=0,v=0;while(a.arr[i]===k){i++;u++}while(b.arr[j]===k){j++;v++}grp.push([k,u,v])}
 function qp(k,p){if(k===grp.length){let key=qq.join(","),o=qmap.get(key)||zero;qmap.set(key,add(o,mul(s,p)));return}
  let [z,u,v]=grp[k],m=Math.min(u,v),r=one;for(let l=0;l<u+v;l++)qq.push(z);
  for(let l=0;l<=m;l++){qp(k+1,mul(p,r));if(l<m){qq.pop();r=divint(div(times(r,BigInt((u-l)*(v-l))),ell[z]),BigInt(l+1))}}
  qq.length-=u+v-m
 }qp(0,one)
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

return {qmap,records,Q};
})();
const DHR=(()=>{
const T=10n**29n,P=10n**20n,J=20000n,jn=Number(J),ce=(a,b)=>(a+b-1n)/b,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const A0=[535772744559446184226n,535772744559446184228n],
B0=[426645028414864191640n,426645028414864191642n];
const cL=56145948356688516982n,cU=56145948356688516983n,ceg=10n**20n;
const sl=[],su=[],al=[],au=[],F=[],G=[],aF=[],aG=[],Z=[];
const padS=ce(T,3n*J**3n),padA=ce(T,8n*J**2n),padF=ce(2000n*T,12n*J**3n);
function initbr(a,l,u){
 const i=Number(a[0]*J/P);
 if(a[1]*J/P!==BigInt(i))throw Error("gate");
 const lin=(t,x,q,d)=>q((P-x)*t[i]+x*t[i+1],d);
 const v=lin(l,a[1]*J-BigInt(i)*P,(a,b)=>a/b,P)-padA,
       w=lin(u,a[0]*J-BigInt(i)*P,ce,P)+padA;
 return [T*T/w,ce(T*T,v)];
}
for(let i=0;i<=6*jn;i++){
 const z=BigInt(i);
 if(i<=2*jn){al[i]=T*cL*cL/(8n*ceg*ceg);au[i]=ce(T*cU*cU,8n*ceg*ceg);}
 else{
 al[i]=al[i-1]-ce(J**2n*su[i-2*jn-1],(z-1n)**3n)-ce(J**2n*su[i-2*jn],z**3n)-padS;
 au[i]=au[i-1]-J**2n*sl[i-2*jn-1]/(z-1n)**3n-J**2n*sl[i-2*jn]/z**3n+padS;
 }
 sl[i]=al[i]*z*z/(J*J);su[i]=ce(au[i]*z*z,J*J);
}
const agate=initbr(A0,al,au);
const cross=(z,gate)=> (z-1n)*P<(gate[1]+P)*J&&z*P>(gate[0]+P)*J;
function step(z,old,prev,cur,inc,gate){
 if(cross(z,gate)){
  const l=inc?prev[0]:cur[0],u=inc?cur[1]:prev[1];
  return [old[0]+2n*(z-1n)*l/(J*J),old[1]+ce(2n*z*u,J*J)];
 }
 return [old[0]+((z-1n)*prev[0]+z*cur[0])/(J*J)-padF,
         old[1]+ce((z-1n)*prev[1]+z*cur[1],J*J)+padF];
}
for(let i=0;i<=15*jn;i++){
 const z=BigInt(i);
 if(z*P<=A0[0]*J)aF[i]=[T*T/au[i],ce(T*T,al[i])];
 else if((z-1n)*P<=A0[1]*J){
  aF[i]=[agate[0]+2n*(z-1n)*(z*P-A0[1]*J)*G[i-jn-1][0]/(J*J*P),
         agate[1]+ce(2n*z*(z*P-A0[0]*J)*G[i-jn][1],J*J*P)];
 }else aF[i]=step(z,aF[i-1],G[i-jn-1],G[i-jn],true,B0);
 F[i]=i?[aF[i][0]*J*J/(z*z),ce(aF[i][1]*J*J,z*z)]:[0n,0n];
 if(z*P<=B0[0]*J)aG[i]=[0n,0n];
 else if((z-1n)*P<=B0[1]*J){
  aG[i]=[2n*(z-1n)*(z*P-B0[1]*J)*F[i-jn][0]/(J*J*P),
         ce(2n*z*(z*P-B0[0]*J)*F[i-jn-1][1],J*J*P)];
 }else aG[i]=step(z,aG[i-1],F[i-jn-1],F[i-jn],false,A0);
 G[i]=i?[aG[i][0]*J*J/(z*z),ce(aG[i][1]*J*J,z*z)]:[0n,0n];
 if(i>=5*jn)Z[i]=max(F[i][1]-T,T-G[i][0]);
}

return {T,J,Z,F,G};})();
const RIGHT=(()=>{
const E=1000000, B=500000, b=48000, Q=10n**22n, eb=BigInt(E), S=20000, step=1000;
const ceil=(a,b)=>(a+b-1n)/b;
const min=(a,b)=>a<b?a:b, max=(a,b)=>a>b?a:b;
const pL=(a,b)=>a*b/Q,pU=(a,b)=>ceil(a*b,Q);
function lg(l,u){
 let m=BigInt(u-l),n=BigInt(u+l),m2=m*m,n2=n*n,M=m,N=n,L=0n,U=0n;
 for(let j=0;j<12;j++){
   let dj=BigInt(2*j+1);L+=2n*Q*M/(N*dj);U+=ceil(2n*Q*M,N*dj);M*=m2;N*=n2;
 }
 U+=ceil(2n*Q*M*n2,N*25n*(n2-m2));
 return [L,U];
}
const digits=53, mask=(1n<<BigInt(4*digits))-1n;
const sum=a=>a.reduce((x,y)=>x+y,0n);
function pack(a){return BigInt("0x"+a.map(x=>x.toString(16).padStart(digits,"0")).reverse().join(""));}
function conv(a,b,n){
 if(!a.length||!b.length)return [];
 if(sum(a)*sum(b)>mask)throw Error("packed coefficient overflow");
 let z=Array(Math.min(n,a.length+b.length-1)),w=z.length*digits;
 const x=(pack(a)*pack(b)).toString(16).padStart(w,"0").slice(-w);
 for(let i=0;i<z.length;i++)z[i]=BigInt("0x"+x.slice(w-(i+1)*digits,w-i*digits));
 return z;
}
function choose(n,k){
 if(k<0||k>n)return 0n;
 let v=1n;
 for(let i=1;i<=k;i++)v=v*BigInt(n+1-i)/BigInt(i);
 return v;
}
function powers(lower=false){
 const len=B/step+13;
 if(B%step||b%step)throw Error("aligned genuine reciprocal bins");
 let P=Array.from({length:6},()=>Array(len).fill(0n));
 const table=[[[Q],[0n],[0n],[0n],[0n],[0n]]];
 for(let x=b;x<B;x+=step){
   const y=x+step,X=BigInt(x),Y=BigInt(y),[m0,m1]=lg(x,y),i=x/step+1;
   for(let k=0;k<=5;k++){
     const a=Y**BigInt(k),den=eb**BigInt(k);
     let lo=m0*a/den,hi=ceil(m1*a,den);
     for(let j=1;j<=k;j++){
       const n=choose(k,j)*Y**BigInt(k-j)*(Y**BigInt(j)-X**BigInt(j))*Q;
       const d=den*BigInt(j),v=n/d,w=ceil(n,d);
       if(j&1){lo-=w;hi-=v;}else{lo+=v;hi+=w;}
     }
     if(lo>hi)throw Error("moment interval");
     P[k][i]=max(0n,lower?lo:hi);
   }
 }
 for(const x of P)while(x.length&&x.at(-1)===0n)x.pop();
 for(let r=1;r<=10;r++){
   const T=Array.from({length:6},()=>[]);
   for(let k=0;k<=5;k++){
     const a=Array(len).fill(0n),den=BigInt(r)*Q;
     for(let u=0;u<=k;u++){
       const w=choose(k,u),z=conv(table[r-1][u],P[k-u],len);
       for(let t=0;t<z.length;t++)a[t]+=w*z[t];
     }
     T[k]=a.map(v=>lower?v/den:ceil(v,den));
     while(T[k].length&&T[k].at(-1)===0n)T[k].pop();
   }
   table[r]=T;
 }
 return table;
}

function p5(t,up){
 if(t<=0)return Q;
 if(t>=B)return 0n;
 const y=BigInt(E-2*t),den=2n*eb**5n,num=5n*y**3n*eb**2n-3n*y**5n;
 return up?ceil(Q*num,den):Q*num/den;
}
function moment(tab,n,i,y,up){
 let num=0n;
 for(let k=0;k<=n;k++)num+=choose(n,k)*2n**BigInt(k)*y**BigInt(n-k)*eb**BigInt(k)*(tab[k][i]??0n);
 const d=eb**BigInt(n);
 return up?ceil(num,d):num/d;
}
const L=powers(true),U=powers(false);

const rows=[];
let loS=0n,hiS=0n,abs=0n,cross=0;
for(let r=0;r<=10;r++)for(let i=r;i<U[r][0].length;i++){
  let l=i-r,lo=l*step,hi=Math.min(B,i*step),cu=p5(lo,true);
  if(!U[r][0][i]||!cu)continue;
  let ml,mh;
  if(i*step>B){ml=0n;mh=pU(U[r][0][i],cu);cross++;}
  else {
    const y=BigInt(E-2*i*step);
    ml=max(0n,(5n*moment(L[r],3,i,y,false)-3n*moment(U[r],5,i,y,true))/2n);
    mh=ceil(5n*moment(U[r],3,i,y,true)-3n*moment(L[r],5,i,y,false),2n);
    if(mh<ml)throw Error("actual cubic moment orientation");
  }
  let positive=r%2===0;
  loS+=positive?ml:-mh;
  hiS+=positive?mh:-ml;
  abs+=mh;
  rows.push([lo,hi,positive,mh,r]);
}
return {rows,loS,hiS,abs,cross,Q};
})();
const E=1000000,b=48000,
      E0=1000000n,rho=48000n,T=10n**24n,ce=(a,b)=>(a+b-1n)/b,base=999500,trim=50;
const cL=56145948356688516982n,cU=56145948356688516983n,cE=10n**20n;
const nL=T*cL*cL*E0*E0/(cE*cE*rho*rho),nU=ce(T*cU*cU*E0*E0,cE*cE*rho*rho);
const Lcap=(l,u)=>Math.max(0,Math.min(l-250,Math.floor((50*E-206*u-16384)/50),
                                             Math.floor((50*E-142*u-6400-16384)/178),155250));
const Scap=(l,u)=>Math.max(0,Math.min(l-250,Math.floor((50*E-206*u-16384)/50),195250));
const Ccap=(l,u,m)=>Math.max(0,Math.min(155000,l-250,Math.floor((153*E-206*(u+m)-200000)/359)));
const Tcap=l=>Math.max(0,l-250);
const tick=v=>1000*Math.floor(v/1000);
let qRows=new Map, qL=0n,qU=0n,qAbs=0n,zeroSign=0;
let Bk=[0,0,0,0,0];
for(let [key,w] of LEFT.qmap){
 const labels=key?key.split(",").map(Number):[],r=labels.length,hi=4000*labels.reduce((a,b)=>a+b,0),lo=hi-4000*r;
 if(hi>496000)throw Error("literal Q lcm cap");
 let L=0,S=0,C=Ccap(lo,hi,4000*(labels.at(-1)??0));
 for(let k=1;k<1<<r;k++){let h=0,t=0;for(let i=0;i<r;i++)if((k>>i)&1){h+=4000*labels[i];t++;}
  L=Math.max(L,Lcap(h-4000*t,h));S=Math.max(S,Scap(h-4000*t,h));}
 L=tick(L);S=tick(S);C=tick(C);
 qL+=w[0];qU+=w[1];
 function put(p,m){if(m===0n)return; qAbs+=m;const y=[lo,hi,+p,L,S,C].join(",");let z=qRows.get(y);
 if(z)z[7]+=m;else qRows.set(y,[lo,hi,p,L,S,C,Tcap(lo),m]);}
 if(w[0]<0n&&w[1]>0n)zeroSign++;
 put(true,w[1]>0n?w[1]:0n);put(false,w[0]<0n?-w[0]:0n);
}
const aa=[...qRows.values()],bb=RIGHT.rows.map(([l,u,p,m,r])=>[l,u,p,tick(Lcap(l,u)),tick(Scap(l,u)),
                                                           tick(Ccap(l,u,r?u-(r-1)*b:0)),Tcap(l),m]);
console.log(JSON.stringify({qClasses:aa.length,qHists:LEFT.qmap.size,dClasses:bb.length,dCross:RIGHT.cross,
    qL:String(qL),qU:String(qU),qAbs:String(qAbs),sL:String(RIGHT.loS),sU:String(RIGHT.hiS),sAbs:String(RIGHT.abs),zeroSign}));
const Wpos=Array(720001).fill(0n),Wneg=Array(720001).fill(0n),caps=new Map;
let nActive=0,nBase=0,nUp=0,rmin=1e6,rmax=0;
for(let i=0;i<aa.length;i++){
 const [al,au,ap,aL,aS,aC,aT,aw]=aa[i];
 for(let j=0;j<bb.length;j++){
  const [bl,bu,bp,bL,bS,bC,bT,bw]=bb[j];
  if(!aw||!bw)continue;
  const d=tick(Math.max(Math.min(aC,bC),
                      Math.min(Math.max(Math.min(aL,bT),bS),
                               Math.max(Math.min(bL,aT),aS))));
  const D=d>=5000?E+d:base,R=Math.min(720000,D-au-bu-trim);
  if(R<=0)throw Error("actual residual positivity");
  if(d>=5000){nUp++;caps.set(d,(caps.get(d)||0)+1);}else nBase++;
  nActive++;rmin=Math.min(rmin,R);rmax=Math.max(rmax,R);
  if(ap===bp)Wpos[R]+=aw*bw;else Wneg[R]+=aw*bw;
 }
}
let errLo=0n,errHi=0n,mP=0n,mN=0n;
const DHRscale=DHR.T,J=Number(DHR.J);
for(let R=1;R<=720000;R++){
 const P=Wpos[R],N=Wneg[R];if(!P&&!N)continue;
 let up,low;
 if(R<2*b){up=ce(DHR.F[2*J][1]*BigInt(2*b)**2n,BigInt(R)**2n);low=0n;}
 else{const i=Math.min(15*J,Math.floor(R*J/b));up=DHR.F[i][1];low=DHR.G[i][0];}
 let errP=DHRscale>low?DHRscale-low:0n,errN=up>DHRscale?up-DHRscale:0n;
 errLo+=P*errP+N*errN;errHi+=P*errN+N*errP;mP+=P;mN+=N;
}
const scale=LEFT.Q*RIGHT.Q;
const idealLo=nL*qL*RIGHT.loS/scale,idealHi=ce(nU*qU*RIGHT.hiS,scale);
const low=idealLo-ce(nU*errLo,scale*DHRscale),upper=idealHi+ce(nU*errHi,scale*DHRscale);
console.log(JSON.stringify({nActive,nBase,nUp,nCaps:caps.size,rmin,rmax,idealLo:String(idealLo),idealHi:String(idealHi),
    eLower:String(ce(nU*errLo,scale*DHRscale)),eUpper:String(ce(nU*errHi,scale*DHRscale)),lower:String(low),upper:String(upper),
    massPositive:String(mP),massNegative:String(mN)}));

const mixed=[aa.length,bb.length,nActive,nBase,nUp,caps.size,rmin,rmax,idealLo,idealHi,low,upper].map(String);
const want=["49264","2361","116312304","56765","116255539","183","3450","720000",
 "7237799196519140823168342","7237799294143248473507273","7224964426755748614591187","7250634300303547436058511"];
if(JSON.stringify(mixed)!==JSON.stringify(want))throw Error("strict literal mixed replay");
const ma=[0n,0n,0n,0n,0n];
for(const row of LEFT.records){
 const k=row.arr.length,l=row.w[0],u=row.w[1];
 if(k%2===0?l<0n:u>0n)throw Error("finite Q actual signed support");
 ma[k]=[ma[k],l<0n?-l:l,u<0n?-u:u].reduce((a,b)=>a>b?a:b);
}
const gate=[1000n,740n,516n,332n,176n];
if(ma.some((x,k)=>k>0&&x>=gate[k]*T/1000n))throw Error("fixed rational coefficient room");
function choose(n,k){if(k<0n||k>n)return 0n;let f=1n;for(let i=1n;i<=k;i++)f=f*(n+1n-i)/i;return f;}
function fac(n){let x=1n;for(let i=1n;i<=n;i++)x*=i;return x;}
const mn=(a,b)=>a<b?a:b,mx=(a,b)=>a>b?a:b;
function BRank(r){
 const u=E0-mx(0n,r-4n)*rho,f=choose(r,4n);
 const n4=r<4n?0n:u<=248000n?f:mn(f,ce(f*u-choose(r-1n,3n)*E0,u-248000n)+1n);
 const P=1000n+516n*choose(r,2n)+176n*n4,N=740n*r+332n*choose(r,3n)-1000n;
 return [mx(P,N)**2n,1000n**2n];
}
let maxB=0n,angularHigh=0n;
for(let r=2n;r<=20n;r++){
 const [u,v]=BRank(r);
 if(r<=11n){maxB=mx(maxB,ce(u,v));continue;}
 const I=r===12n?89634819089792450n:ce(T*E0*(E0-r*rho)**(r-1n),
  fac(r)*fac(r-1n)*rho**(r-1n)*(E0-(r-1n)*rho));
 angularHigh+=ce(I*u,v);
}
const gapT=2350n,ts=ce(T*2n*E0**2n*565000n*5n*gapT**4n,rho**3n*E0**4n);
const antTop=ce(T*choose(20n,10n)*20n*gapT**3n,E0**3n);
const hiDebit=ce(angularHigh*antTop*1176n,100n*T);
const err=ts*maxB+hiDebit;
const QI=3645261558330138578607287n,QIL=3645261555664505664978817n,
      HI=2097444448131970314161766n,HIU=ce(20991783327115344799321901n,10n);
const TI=QI-HI-T,TIL=QIL-HIU-T;
const SU=ce(2105n*TI,1000n)+err,SL=1867n*TIL/1000n-err;
const jointLo=low-SU,jointUp=upper-SL;
const K=3855891247155459895490053n,HV=5944719253273781444725n,HS=4003718020178361958882558n;
const coupled=K+HV-jointLo,crossing=jointLo-HS,
      robustCoupled=3809192926498283360909527n+HV-jointLo;
const out=[maxB,angularHigh,ts,antTop,hiDebit,err,SU,SL,jointLo,jointUp,coupled,crossing,robustCoupled].map(String);
const witness=["5130","1825263462390600665432","1558103075380678531","47954805470000000000000",
  "1029354614220373412951","9022423390923254276981","1162177440358067450934803","1010514953862273948205069",
  "6062786986397681163656384","6240119346441273487853442","-2200951019988947486721606","2059068966219319204773826","-2247649340646124021302132"];
if(JSON.stringify(out)!==JSON.stringify(witness))throw Error("complete same-Q linked receipts");
console.log(JSON.stringify({mixed,linked:out}));
