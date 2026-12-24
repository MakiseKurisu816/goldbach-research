// Same-source bookkeeping: original public marked.js ead76a4d and subsequent verify.js 4f163cb9f.
// Only restrict the true largest-bin upper endpoint in the independently verified old gain count.
{
"use strict";
const text=x=>console.log(JSON.stringify(x));


{

const T=10n**25n,E=1000000n,J=20000n,jn=Number(J),Th=499650n,K=999000n,a=157330n,end=200000n;
const min=(...q)=>q.reduce((a,b)=>a<b?a:b),max=(...q)=>q.reduce((a,b)=>a>b?a:b);
function fl(a,b){return a>=0n?a/b:-((-a+b-1n)/b);}
function ce(a,b){return -fl(-a,b);}
const Rl=[],Ru=[],Sl=[0n],Su=[0n],Bl=[],Bu=[],Ol=[],Ou=[];
const pad=ce(T,4n*J**3n),cv=ce(3n*T,8n*J**2n);
for(let i=0;i<=15*jn;i++){const z=BigInt(i);
 Ru[i]=i<=jn?T:ce(Su[i]-Su[i-jn],z);
 Rl[i]=i<=jn?T:max(0n,fl(Sl[i]-Sl[i-jn+1],z-1n));
 Su[i+1]=Su[i]+Ru[i];Sl[i+1]=Sl[i]+Rl[i];
 Bu[i]=i<=2*jn?T:Bu[i-1]+ce(Bu[i-jn-1],2n*(z-J-1n))+ce(Bu[i-jn],2n*(z-J))+pad;
 Bl[i]=i<=2*jn?T:Bl[i-1]+fl(Bl[i-jn-1],2n*(z-J-1n))+fl(Bl[i-jn],2n*(z-J))-pad;
 if(i>=jn){Ol[i]=fl(J*Bl[i],z);Ou[i]=ce(J*Bu[i],z);}
}
function rr(L,U,d){return [fl(Rl[Number(ce((U-d)*J,d))]*d,U),ce(Ru[Number(fl((L-d)*J,d))]*d,L)];}
function oo(L,U,d){
 let x=Number(fl(L*J,d)),y=Number(ce(U*J,d)),l=Ol[x],u=Ou[x];
 for(let i=x+1;i<=y;i++){if(Ol[i]<l)l=Ol[i];if(Ou[i]>u)u=Ou[i];}
 return [l-cv,u+cv];
}
const mul=(a,b)=>{const p=a.flatMap(x=>b.map(y=>x*y));return [fl(min(...p),T),ce(max(...p),T)];};
const sum=(a,b)=>[a[0]+b[0],a[1]+b[1]], sub=(a,b)=>[a[0]-b[1],a[1]-b[0]];
const p2=a=>mul(a,a);
const int=(a,n,d)=>[fl(a[0]*n,d),ce(a[1]*n,d)];

const vn=new Int32Array(600001);
for(let a=0;a<vn.length;a++){
 const x=BigInt(a);
 vn[a]=Number(min((E+x)/2n,(32n*E-34n*x)/39n,(57n*E-96n*x)/64n));
}
const profile=new Map();
function pr(t){
 if(profile.has(t))return profile.get(t);
 const x=BigInt(t);
 if(x<48000n)throw Error("marked residual s");
 const r=rr(x,x,48000n),o=oo(x,x,48000n);
 const row=[o[0]+r[0],o[1]+r[1],max(0n,o[0]-r[1]),max(0n,o[1]-r[0])];
 profile.set(t,row);return row;
}
const mm=[192000],part=mm.map(()=>[0n,0n]); const rows=[];let totalL=0n,totalU=0n;
for(let k=2;k<=7;k++){
 let aim=[0n,0n],n=0,nn=[0,0],cover=0;
 const step=k<=3?1000:k<=4?2000:3000;
 const xs=Array(k),us=Array(k),K=BigInt(k);const w0=BigInt(step)**K*E;
 function visit(z,sum,end){
  if(z===k){
   const SU=sum+k*step,ref=499990-sum;
   let sq=0,SM=0;for(const v of us){SM=Math.max(SM,sq+2*v);sq+=v;}
   let cap=0;n++;
   for(let mask=1;mask<(1<<k);mask++){
    let L=0,U=0,V=0,OM=0;
    for(let j=0;j<k;j++){
     const v=us[j];
     if(mask>>j&1){L+=xs[j];U+=v;}
     else{OM=Math.max(OM,V+2*v);V+=v;}
    }
    const D=Math.min(vn[L],vn[U])-51;
    if(D>cap&&D>Math.max(SM,U+OM))cap=D;
   }
   if(cap-SU<=ref)return;
   cover++;
   const old0=pr(ref),new0=pr(cap-SU);
   const L=k%2?old0[0]-new0[1]:new0[2]-old0[3];
   const H=k%2?new0[2]-old0[3]:old0[0]-new0[1];
   if(L<=0n&&H<=0n)return;
   const X=BigInt(SU),R=E-2n*X;
   const C=fl(T*(5n*R**3n*E**2n-3n*R**5n),2n*E**5n);
   const den=T*48000n*us.reduce((a,b)=>a*BigInt(b),1n);
   for(let i=0;i<mm.length;i++) if(us[0]<=mm[i]){part[i][0]+=L>0n?fl(C*L*w0,den):0n;part[i][1]+=H>0n?fl(C*H*w0,den):0n;}
   if(L>0n){aim[0]+=fl(C*L*w0,den);nn[0]++;}
   if(H>0n){aim[1]+=fl(C*H*w0,den);nn[1]++;}
   return;
  }
  const left=k-z-1;
  for(let y=48000;y<=end;y+=step){
   if(y+sum+left*48000+k*step>451990)break;
   xs[z]=y;us[z]=y+step;visit(z+1,sum+y,y-step);
  }
 }
 visit(0,0,451990);rows.push([k,step,n,cover,...nn,...aim.map(String)]);
 totalL+=aim[0];totalU+=aim[1];
}
const L=17767779075004998170269781n+totalL,U=21942950005240279714593171n-totalU;
const native=76893130492781465526424540n;
const aH=10035194212820027139494060n;
const tot=[totalL,totalU,L,U,L*10n-native,L*10n-native-10n*aH].map(String);
if(tot.join(",")!=="652259480652851668579838,649902997654640790961045,18420038555657849838849619,21293047007585638923632126,107307255063797032862071650,6955312935596761467131050")throw Error("whole actual selected-divisor marked cubic replay");
if(part.flat().map(String).join(',')!=='337181250109791726250889,337377793534097220272540')throw Error('old .192 same-book partial');
text({old:part.map(a=>a.map(String))});
}
}
{
"use strict";
const text=x=>console.log(JSON.stringify(x));


{

const T=10n**25n,E=1000000n,J=20000n,jn=Number(J),Th=499650n,K=999000n,a=157330n,end=200000n;
const min=(...q)=>q.reduce((a,b)=>a<b?a:b),max=(...q)=>q.reduce((a,b)=>a>b?a:b);
function fl(a,b){return a>=0n?a/b:-((-a+b-1n)/b);}
function ce(a,b){return -fl(-a,b);}
const Rl=[],Ru=[],Sl=[0n],Su=[0n],Bl=[],Bu=[],Ol=[],Ou=[];
const pad=ce(T,4n*J**3n),cv=ce(3n*T,8n*J**2n);
for(let i=0;i<=15*jn;i++){const z=BigInt(i);
 Ru[i]=i<=jn?T:ce(Su[i]-Su[i-jn],z);
 Rl[i]=i<=jn?T:max(0n,fl(Sl[i]-Sl[i-jn+1],z-1n));
 Su[i+1]=Su[i]+Ru[i];Sl[i+1]=Sl[i]+Rl[i];
 Bu[i]=i<=2*jn?T:Bu[i-1]+ce(Bu[i-jn-1],2n*(z-J-1n))+ce(Bu[i-jn],2n*(z-J))+pad;
 Bl[i]=i<=2*jn?T:Bl[i-1]+fl(Bl[i-jn-1],2n*(z-J-1n))+fl(Bl[i-jn],2n*(z-J))-pad;
 if(i>=jn){Ol[i]=fl(J*Bl[i],z);Ou[i]=ce(J*Bu[i],z);}
}
function rr(L,U,d){return [fl(Rl[Number(ce((U-d)*J,d))]*d,U),ce(Ru[Number(fl((L-d)*J,d))]*d,L)];}
function oo(L,U,d){
 let x=Number(fl(L*J,d)),y=Number(ce(U*J,d)),l=Ol[x],u=Ou[x];
 for(let i=x+1;i<=y;i++){if(Ol[i]<l)l=Ol[i];if(Ou[i]>u)u=Ou[i];}
 return [l-cv,u+cv];
}
const mul=(a,b)=>{const p=a.flatMap(x=>b.map(y=>x*y));return [fl(min(...p),T),ce(max(...p),T)];};
const sum=(a,b)=>[a[0]+b[0],a[1]+b[1]], sub=(a,b)=>[a[0]-b[1],a[1]-b[0]];
const p2=a=>mul(a,a);
const int=(a,n,d)=>[fl(a[0]*n,d),ce(a[1]*n,d)];

const vn=new Int32Array(600001);
for(let a=0;a<vn.length;a++){
 const x=BigInt(a);
 vn[a]=Number(min((E+x)/2n,(32n*E-34n*x)/39n,(57n*E-96n*x)/64n));
}
const profile=new Map();
function pr(t){
 if(profile.has(t))return profile.get(t);
 const x=BigInt(t);
 if(x<48000n)throw Error("marked residual s");
 const r=rr(x,x,48000n),o=oo(x,x,48000n);
 const row=[o[0]+r[0],o[1]+r[1],max(0n,o[0]-r[1]),max(0n,o[1]-r[0])];
 profile.set(t,row);return row;
}
const mm=[192000],part=mm.map(()=>[0n,0n]);
function wide(){
const rows=[];let totalL=0n,totalU=0n;
for(let k=1;k<=9;k++){
 let aim=[0n,0n],n=0,nn=[0,0],cover=0;
 const step=k===1?200:k<=3?1000:k<=4?2000:3000;
 const xs=Array(k),us=Array(k),K=BigInt(k);const w0=BigInt(step)**K*E;
 function visit(z,sum,end){
  if(z===k){
   const SU=sum+k*step,ref=499990-sum;
   let sq=0,SM=0;for(const v of us){SM=Math.max(SM,sq+2*v);sq+=v;}
   let cap=0;n++;
   for(let mask=1;mask<(1<<k);mask++){
    let L=0,U=0,V=0,OM=0;
    for(let j=0;j<k;j++){
     const v=us[j];
     if(mask>>j&1){L+=xs[j];U+=v;}
     else{OM=Math.max(OM,V+2*v);V+=v;}
    }
    const D=Math.min(vn[L],vn[U])-51;
    if(D>cap&&D>Math.max(SM,U+OM))cap=D;
   }
   if(cap-SU<=ref)return;
   cover++;
   const old0=pr(ref),new0=pr(cap-SU);
   const L=k%2?old0[0]-new0[1]:new0[2]-old0[3];
   const H=k%2?new0[2]-old0[3]:old0[0]-new0[1];
   if(L<=0n&&H<=0n)return;
   const X=BigInt(SU),R=E-2n*X;
   const C=fl(T*(5n*R**3n*E**2n-3n*R**5n),2n*E**5n);
   const den=T*48000n*us.reduce((a,b)=>a*BigInt(b),1n);
   for(let i=0;i<mm.length;i++) if(us[0]<=mm[i]){part[i][0]+=L>0n?fl(C*L*w0,den):0n;part[i][1]+=H>0n?fl(C*H*w0,den):0n;}
   if(L>0n){aim[0]+=fl(C*L*w0,den);nn[0]++;}
   if(H>0n){aim[1]+=fl(C*H*w0,den);nn[1]++;}
   return;
  }
  const left=k-z-1;
  for(let y=z===0&&k>1?200000+step:48000;y<=(z===0?298000:end);y+=step){
   if(y+sum+left*48000+k*step>451990)break;
   xs[z]=y;us[z]=y+step;visit(z+1,sum+y,y-step);
  }
 }
 visit(0,0,451990);rows.push([k,step,n,cover,...nn,...aim.map(String)]);
 totalL+=aim[0];totalU+=aim[1];
}

return [rows,totalL,totalU];
}
function tail(){
const rows=[];let totalL=0n,totalU=0n;
for(let k=2;k<=9;k++){
 let aim=[0n,0n],n=0,nn=[0,0],cover=0;
 const step=k===2?1000:k===3?1500:k===4?3000:4000;
 const xs=Array(k),us=Array(k),K=BigInt(k);const w0=BigInt(step)**K*E;
 function visit(z,sum,end){
  if(z===k){
   const SU=sum+k*step,ref=499990-sum;
   let sq=0,SM=0;for(const v of us){SM=Math.max(SM,sq+2*v);sq+=v;}
   if(sum<451990||SU>500000)return;
   let cap=0;n++;
   for(let mask=1;mask<(1<<k);mask++){
    let L=0,U=0,V=0,OM=0;
    for(let j=0;j<k;j++){
     const v=us[j];
     if(mask>>j&1){L+=xs[j];U+=v;}
     else{OM=Math.max(OM,V+2*v);V+=v;}
    }
    const D=Math.min(vn[L],vn[U])-51;
    if(D>cap&&D>Math.max(SM,U+OM))cap=D;
   }
   if(cap-SU<=48000)return;
   cover++;
   const new0=pr(cap-SU);
   const oldUp=sum>=499990?2n*T*E/48000n:min(2n*T*48000n/BigInt(499990-sum),2n*T*E/48000n);
   const L=k%2?oldUp-new0[1]:new0[2];
   const H=k%2?new0[2]:oldUp-new0[1];
   if(L<=0n&&H<=0n)return;
   const X=BigInt(SU),R=E-2n*X;
   const C=fl(T*(5n*R**3n*E**2n-3n*R**5n),2n*E**5n);
   const den=T*48000n*us.reduce((a,b)=>a*BigInt(b),1n);
   for(let i=0;i<mm.length;i++) if(us[0]<=mm[i]){part[i][0]+=L>0n?fl(C*L*w0,den):0n;part[i][1]+=H>0n?fl(C*H*w0,den):0n;}
   if(L>0n){aim[0]+=fl(C*L*w0,den);nn[0]++;}
   if(H>0n){aim[1]+=fl(C*H*w0,den);nn[1]++;}
   return;
  }
  const left=k-z-1;
  for(let y=48000;y<=(z===0?280000:end);y+=step){
   if(y+sum+left*48000+k*step>500000)break;
   xs[z]=y;us[z]=y+step;visit(z+1,sum+y,y-step);
  }
 }
 visit(0,0,451990);rows.push([k,step,n,cover,...nn,...aim.map(String)]);
 totalL+=aim[0];totalU+=aim[1];
}

return [rows,totalL,totalU];
}
const A=wide(),B=tail();
const Lo=18420038555657849838849619n+A[1]+B[1], Hi=21293047007585638923632126n-A[2]-B[2];
const R2=41032870859703619335631774n-2n*Lo, k=526317708206270468454850n*10n-R2;
const lambdaMin=17887712925655563021715817n-k;
const fields=[A[1],A[2],B[1],B[2],Lo,Hi,R2,k,lambdaMin].map(String);
const want="251281239537328175295673,249407625278108487383858,3669071124259709824760,2889582644076309088619,18674988866319437723970052,21040749799663454127159649,3682893127064743887691670,1580283954997960796856830,16307428970657602224858987";
if(fields.join(",")!==want)throw Error("extended literal original .048 frozen divisor profile");
if(part.flat().map(String).join(',')!=='1395917250341611242755,1772594454779807124964')throw Error('extended .192 same-book partial');
text({extended:part.map(a=>a.map(String))});
}

}
