function run(){
const J=6000, TOP=40, X=1000000, V=100, DV=2, EPS=50, B=48000;
const S=10n**20n, EG0=56145948356688516982n, EG1=EG0+1n;
const zz=0n, min=(a,b)=>a<b?a:b, max=(a,b)=>a>b?a:b, big=(a)=>BigInt(a);
const up=(n,d)=>(n+d-1n)/d, U=(a,b)=>up(a*b,S);
const lg=(n,d)=>big(n)*S/big(d), hg=(n,d)=>up(big(n)*S,big(d));
const Fct=[1n]; for(let j=1;j<=TOP+2;j++)Fct[j]=Fct[j-1]*big(j);

// Verify the only transcendental input with rational Euler--Maclaurin,
// rational atanh series for log, and the alternating exponential series.
function verifyEuler(){
 const T=10n**33n,n=1000n;
 function logAtanh(m){
  let lo=0n,hi=0n;
  for(let j=0;j<45;j++){
   const d=big(2*j+1)*m**big(2*j+1);
   lo+=2n*T/d;hi+=up(2n*T,d);
  }
  return [lo,hi+up(3n*T,m**91n)];
 }
 const a=logAtanh(3n), b=logAtanh(9n);
 let H0=0n,H1=0n;
 for(let k=1n;k<=n;k++){H0+=T/k;H1+=up(T,k);}
 const t1=2n*n,t2=12n*n*n,t3=120n*n**4n,t4=252n*n**6n,t5=240n*n**8n;
 const g0=H0-9n*a[1]-3n*b[1]-up(T,t1)+T/t2-up(T,t3)+T/t4-up(T,t5);
 const g1=H1-9n*a[0]-3n*b[0]-T/t1+up(T,t2)-T/t3+up(T,t4);
 function expBracket(g){
   let lo=T,hi=T;
   for(let j=1;j<=40;j++){
     const p=g**big(j),d=Fct[j]*T**big(j-1);
     if(j&1){lo-=up(p,d);hi-=p/d;}else{lo+=p/d;hi+=up(p,d);}
   }
   lo-=up(g**41n,Fct[41]*T**40n);
   return [lo,hi];
 }
 if(g0<=0n || g1>=T || expBracket(g1)[0]<EG0*(T/S)
                     || expBracket(g0)[1]>EG1*(T/S))throw 'Euler constant';
}
verifyEuler();
const isqrt=n=>{
 if(n===0n)return 0n;
 let x=1n<<big((n.toString(2).length+1)>>1);
 for(;;){const y=(x+n/x)>>1n;if(y>=x)return x;x=y;}
};
const Ttail=10n**50n;
const sqrtUp=n=>{let r=isqrt(n*Ttail);return r*r===n*Ttail?r:r+1n;};
function verifyTails(){
 function box(j){
  const e=up(3n*Ttail,big(j-2)*Fct[j-3]),q=sqrtUp(e), v=big((j+1)**2);
  return [v*q,v*e,up(6n*q,big(j)),up(6n*e,big(j))];
 }
 const d=[up(64n*sqrtUp(8n*Ttail),3n),up(512n*Ttail,3n),0n,0n];
 const r=[0n,0n,0n,0n];
 for(let j=4;j<=40;j++){
  let q=box(j);if(j===40)q=q.map(e=>up(5n*e,4n));
  for(let k=0;k<4;k++){
   if(k<2||j>=10)d[k]+=q[k];
   if(j>=26)r[k]+=q[k];
  }
 }
 let dd=[160n*Ttail,240n*Ttail,8n*Ttail/1000n,51n*Ttail/1000000n];
 let rt=[3n*Ttail/10n**9n,Ttail/10n**19n,Ttail/10n**12n,Ttail/10n**20n];
 if(d.some((e,k)=>e>=dd[k])||r.some((e,k)=>e>=rt[k]))throw 'analytic tail integrals';
  dd=dd.map(q=>up(q*S,Ttail));rt=rt.map(q=>up(q*S,Ttail));
 const b=hg(B,X), t=hg(EPS,X), b2=U(b,b), t2=U(t,t);
 const ks=30n*b2*160n+dd[2], ko=30n*t2*160n+U(30n*b2,rt[0])+rt[2];
 const e1=30n*b2*240n+dd[3], eo=30n*t2*240n+U(30n*b2,rt[1])+rt[3];
 const f=up(5n*13n**4n*S,2n*10n**4n);
 if(2n*(U(ks,ko)+U(eo,U(f,b2))+U(e1,U(f,t2)))>=3n*S/10000n)
  throw 'whole analytic tail';
}
verifyTails();
const r0=[],r1=[],o0=[],o1=[];
const RR=up(5n*S,12n*big(J)**3n), OO=up(S,6n*big(J)**3n);
let b0=S,b1=S;
for(let i=0;i<=TOP*J;i++){
  if(i<=J){r0[i]=r1[i]=S;}
  else {
    let aa=r0[i-J-1]*big(J)/big(i-1), ab=r0[i-J]*big(J)/big(i);
    let ba=up(r1[i-J-1]*big(J),big(i-1)), bb=up(r1[i-J]*big(J),big(i));
    r0[i]=max(zz,r0[i-1]-up(ba+bb,2n*big(J))-RR);
    r1[i]=min(S,r1[i-1]-(aa+ab)/(2n*big(J))+RR);
  }
  if(i<J){o0[i]=o1[i]=zz;}
  else{
    if(i>2*J){
      b0=max(S,b0+(o0[i-J-1]+o0[i-J])/(2n*big(J))-OO);
      b1+=up(o1[i-J-1]+o1[i-J],2n*big(J))+OO;
    }
    o0[i]=b0*big(J)/big(i);o1[i]=min(S,up(b1*big(J),big(i)));
  }
}
function dtail(j){
 if(j<J)return S;
 const k=Math.floor((j-J)/J);
 if(k>=TOP+1)return 1n;
 return up(S*big(J),big(j)*Fct[k]);
}
function fLo(j){
 if(j<2*J)return zz;
 if(j>TOP*J)return max(zz,EG0-2n*dtail(j));
 return max(zz,o0[j]-up(r1[j-J]*big(J),big(j)));
}
function fHi(j){
 if(j<2*J)return zz;
 if(j>TOP*J)return EG1;
 return min(EG1,o1[j]-r0[j-J]*big(J)/big(j));
}
function fUpper(j){
 if(j< J)throw 'invalid sieve index';
 if(j<=3*J)return up(2n*S*big(J),big(j));
 if(j>TOP*J)return EG1+2n*dtail(j);
 return min(S,o1[j]+up(r1[j-J]*big(J),big(j)));
}
function dUnit(x){
 const m=big(X), u=big(x), n=m/2n-u, b=big(B);
 return up(S*(m**5n-20n*n**3n*m**2n+48n*n**5n),m**5n)
       +up(S*198553634n*u*(b-u)**4n,100000000n*m*b**4n);
}
const M=X*V;
function dBox(l,r,v,w){
 const den=big(M), rp=big(r), lp=big(l), z=big(v), Z=big(w), Vb=big(V);
 if(M/2-r*w<B*V)return hg(6*r,X);
 const a=Z**3n-max(zz,Z-Vb)**3n, b=z**5n-max(zz,z-Vb)**5n;
 return min(hg(6*r,X),
    up(S*20n*rp**3n*a,den**3n)-S*48n*lp**5n*b/den**5n);
}
function getErr(j,quit){
 if(j<J/4)return [16n*S,16n*S];
 const qe=dtail(quit);
 let ep,em;
 if(j<J){ep=EG1+qe;em=up(2n*S*big(J),big(j))-(EG0-qe);}
 else{
   ep=max(zz,EG1+qe-fLo(j));
   em=max(zz,fUpper(j)-(EG0-qe));
 }
 if(j>=2*J){
   ep=min(ep,2n*dtail(j)); em=min(em,2n*dtail(j));
 }
 return [ep,em];
}
function hFloor(v,w,l,r) {
 if(v>=V) return [M/2-r*(w-V),M/2-l*(v-V)];
 if(w<=V) return [M/2-l*(w-V),M/2-r*(v-V)];
 return [M/2-r*(w-V),M/2-r*(v-V)];
}
const cut=[];
for(let D=597000;D>=501000;D-=4000){
  const L=Math.ceil((5*D+218750+700-2*X)/3), R=Math.min(485400,X-D-400);
  if(L<=R)cut.push([D,L,R]);
}
for(const [D,hl,hr] of cut){
 const q1=hl-100,q2=D-q1;
 if(hr+D+100>=X || 7*X+32*(hl+q1+5*q2)>=64*X ||
    23*hl+16*q1+73*q2+230>=32*X)throw 'optics wall';
}
const A=[], Zplus=[], Zminus=[];
let bands=0,terminal=0,tplus=zz,tminus=zz;
let x=EPS;
while(x<B){
 const l=x,r=Math.min(B,x+Math.min(220,Math.max(2,Math.floor(x/24)))); x=r; bands++;
 const width=up(S*big(X*(r-l)),big(l*r));
 let un=dUnit(r), wu=U(width,un);
 const vqu=Math.floor(X*J/r)-J;
 const ju=Math.floor(X*J/(2*r))-J-J/1000;
 const esU=getErr(ju,vqu);
 A.push({lo:l*V,hi:r*V,l,r,v:0,u:true,ep:esU[0],em:esU[1],qp:vqu,wp:wu,wm:zz,term:false});
 for(let v=0;v<26*V;v+=DV){
   const w=v+DV;
   if(M/2<=l*(v+V))continue;
   const loS=Math.max(J,Math.floor(X*J/(2*r))-w*J/V);
   const hiS=Math.ceil(X*J/(2*l))-v*J/V;
   const wd=U(width,dBox(l,r,v,w))*big(DV);
   const wp=up(wd*fHi(hiS),2n*S*big(V));
   const wm=up(wd*fUpper(loS),2n*S*big(V));
   if(wp+wm===0n)continue;
   const qJ=Math.floor(X*J/(2*r))+(v-V)*J/V;
   const j=(v-V)*J/V-J/1000;
   const [ep,em]=getErr(j,qJ), term=j<J/4;
   const [lo,hi]=hFloor(v,w,l,r);
   const a={lo:Math.max(2*l*V,lo),hi,l,r,v,u:false,ep,em,qp:qJ,wp,wm,term};
   if(term){terminal++;tplus+=wp;tminus+=wm;}
   A.push(a);
 }
}
function cost(key, same){
 let res=zz, sp=zz, sm=zz;
 const B=A.slice().sort((a,b)=>a[key]>b[key]?-1:a[key]<b[key]?1:0);
 for(const a of B){
   let p=a.wp,m=a.wm;
   res+=a[key]*(same ? (p*p+m*m+2n*(p*sp+m*sm)) : (2n*(p*m+p*sm+m*sp)));
   sp+=p;sm+=m;
 }
 return res-16n*S*(same?tplus*tplus+tminus*tminus:2n*tplus*tminus);
}
const basP=cost('em',true), basM=cost('ep',false);
const sortedHi=A.slice().sort((a,b)=>a.hi-b.hi);
const lists=cut.map(()=>[]);
let nDir=0,nComp=0;
for(const a of A){
 let ix=cut.findIndex(([D,L,R])=>a.lo>=L*V&&a.hi<=R*V);
 if(ix>=0){a.gate=a.lo;lists[ix].push(a);nDir++;continue;}
 if(a.lo>=(X-485400)*V){
  const l=X*V-a.hi,h=X*V-a.lo;
  ix=cut.findIndex(([D,L,R])=>l>=L*V&&h<=R*V);
  if(ix>=0){a.gate=l;lists[ix].push(a);nComp++;}
 }
}
function gains(D,O,key,same){
 const rows=sortedHi.map(a=>{
   const j=a.u?Math.floor(D*J/a.r)-J
      : Math.floor((D-X/2)*J/a.r)+(a.v-V)*J/V;
   const e=getErr(j,a.qp)[key==='ep'?0:1];
   return [a,max(zz,min(a[key],e))];
 });
 const arr=[...new Set([...rows.map(a=>a[0][key]),...rows.map(a=>a[1])])].sort((a,b)=>a<b?-1:a>b?1:0);
 const ord=new Map(arr.map((e,i)=>[e,i+1])), ll=arr.length;
 const p0=Array(ll+1).fill(zz),p1=Array(ll+1).fill(zz),m0=Array(ll+1).fill(zz),m1=Array(ll+1).fill(zz);
 function bit(wp,wm,e,z){
   const a=z*wp,b=z*wm,c=a*e,d=b*e;
   for(let i=ord.get(e);i<=ll;i+=i&-i){p0[i]+=a;p1[i]+=c;m0[i]+=b;m1[i]+=d;}
 }
 function costU(e,wp,wm){
   let l=0,h=ll;
   while(l<h){let m=(l+h)>>1;if(arr[m]<=e)l=m+1;else h=m;}
   let a=zz,b=zz,c=zz,d=zz;
   for(let i=l;i>0;i-=i&-i){a+=p0[i];b+=p1[i];c+=m0[i];d+=m1[i];}
   // total signed mass of the tree is identically zero
   const P=b-a*e, M=d-c*e;
   return (same?wp*P+wm*M:wp*M+wm*P);
 }
 let k=0,res=zz;
 for(const out of O.slice().sort((a,b)=>a.gate-b.gate)){
   while(k<rows.length && rows[k][0].hi<=out.gate-200*V){
     const [a,e]=rows[k++];if(e!==a[key]){bit(a.wp,a.wm,a[key],1n);bit(a.wp,a.wm,e,-1n);}
   }
   res+=2n*costU(out[key],out.wp,out.wm);
 }
 return res;
}
let gp=zz,gm=zz;const gs=[];
for(let a=0;a<cut.length;a++){
 const bp=gains(cut[a][0],lists[a],'em',true), bm=gains(cut[a][0],lists[a],'ep',false);
 gs.push([lists[a].length,up(bp,S*S).toString(),up(bm,S*S).toString()]);
 gp+=bp;gm+=bm;
}
const done=(p)=>up(p,S*S).toString();
const numerical=up((basP+basM-gp-gm)*5615n,10000n*S*S);
const termAbs=up(2n*S*(5n*big(B)**2n*13n**4n)**2n,(2n*big(X)**2n*10n**4n)**2n);
const epsTail=3n*S/10000n;
const bound=numerical+termAbs+epsTail;
const I=1985536387167581889667312n, Escale=10n**24n;
const ss=up(I*I,Escale)+bound*(Escale/S); // (c-I_S)^2 + 2cI_S - c^2 = I_S^2.
const raw=ss-2n*1898517388953548023349698n;
return {nDir,nComp,bands,n:A.length,terminal,tc:[tplus.toString(),tminus.toString()],
 old:[done(basP),done(basM)],gs,new:[done(basP-gp),done(basM-gm)],
 num:numerical.toString(), termAbs:termAbs.toString(), epsTail:epsTail.toString(),
 bound:bound.toString(),newSS:ss.toString(),newRaw:raw.toString()};
}
const got=run();
const expect={"bands":315,"n":336988,"terminal":19845,"nDir":150911,"nComp":3575,"old":["7020406403260536283","6672903993893609260"],"new":["2311126077289026677","2080144187389509066"],"num":"2465698253616997819","termAbs":"54127975138099200","epsTail":"30000000000000000","bound":"2549826228755097019","newSS":"3967853007054044618691419","newRaw":"170818229146948571992023"};
for(const k of Object.keys(expect)) if(JSON.stringify(got[k])!==JSON.stringify(expect[k])) throw new Error('receipt '+k);
console.log(JSON.stringify(got,null,2));
