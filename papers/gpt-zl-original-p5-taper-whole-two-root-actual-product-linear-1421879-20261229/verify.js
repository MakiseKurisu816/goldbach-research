function run(){
const J=6000, TOP=40, X=1000000, V=100, DV=2, EPS=20, B=48000;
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
 const ks=74n*b2*160n+dd[2]+41n*S/10n, ko=74n*t2*160n+U(74n*b2,rt[0])+rt[2];
 const eo=74n*t2*240n+U(74n*b2,rt[1])+rt[3];
 const f=up(5n*3n**4n*S,10n**4n);
 if(2n*(U(ks,ko)+U(eo,U(f,b2)))>=31n*S/100000n)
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

const T0=340000, T1=420000, TDen=big((T1-T0)*V), TDen7=TDen**7n;
function taper(t){
 if(t<=T0*V)return 0n;
 if(t>=T1*V)return TDen7;
 const a=big(t-T0*V);
 return a**4n*(35n*TDen**3n-84n*TDen**2n*a+70n*TDen*a*a-20n*a**3n);
}
const MD=big(X*V);
function topC(t){
 const a=max(zz,MD/2n-big(t));
 return [20n*a**3n*MD**2n-48n*a**5n,MD**5n];
}
function filtC(t,short){
 const [p,q]=topC(t);
 return [p*(short?TDen7-taper(t):taper(t)),q*TDen7];
}
function lowerF(t,short){const [p,q]=filtC(t,short);return p*S/q;}
function upperF(t,short){const [p,q]=filtC(t,short);return up(p*S,q);}
function extraD(l,r,v,w){
 const [h0,h1]=hFloor(v,w,l,r);
 if(h1<=T0*V)return dBox(l,r,v,w);
 const t0=M/2-r*w,t1=M/2-l*v;
 if(t0>=T1*V)return 0n;
 if(t0<B*V)throw 'taper reaches original short psi';
 const u=upperF(t0,true)-lowerF(h1,true);
 // A second independently valid upper: old delta, minus the guaranteed
 // tapered-away delta on the same box. Both complete profiles are monotone.
 const [C0,CD]=topC(t1),[C1]=topC(h0);
 const drop= C0*taper(t0)*S/(CD*TDen7)
            -up(C1*taper(h1)*S,CD*TDen7);
 return max(zz,min(u,dBox(l,r,v,w)-drop));
}
function natD(lo,hi) {
 const [p,q]=topC(lo);
 return up(p*taper(hi)*S,q*TDen7);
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
const A=[];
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
   const wd=U(width,extraD(l,r,v,w))*big(DV);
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

// Original b-rough rows retain precisely the negative tapered-away
// divisor polynomial. Their odd mark is positive; their even mark is negative.
let native=0;
for(let v=V;v<8*V;v+=DV){
 const w=v+DV,lo=M/2-B*(w-V),hi=M/2-B*(v-V);
 if(hi<=T0*V)continue;
 const d=natD(lo,hi);
 if(d===0n)continue;
 const loS=Math.max(J,Math.floor(X*J/(2*B))-(w-V)*J/V);
 const hiS=Math.ceil(X*J/(2*B))-(v-V)*J/V;
 const j=(v-V)*J/V-J/1000,qJ=Math.floor(X*J/(2*B))+(v-V)*J/V;
 const wp=up(d*fUpper(loS)*big(DV)*big(X),2n*S*big(B)*big(V));
 const wm=up(d*fHi(hiS)*big(DV)*big(X),2n*S*big(B)*big(V));
 const [ep,em]=getErr(j,qJ),term=j<J/4;
 if(term){terminal++;tplus+=wp;tminus+=wm;}
 A.push({lo,hi,l:B,r:B,v,u:false,qp:qJ,term,wp,wm,ep,em});native++;
}

const D=553400, D2=577800, MINHI=285000, HIbin=950, Xbin=900;
const Hmap=new Map();
const L=0,U0=1; let rows=0;
for(const a of A){
 if(a.term||a.hi<MINHI*V)continue;
 const native=a.l===B&&a.r===B;
 if(native&&a.hi>432400*V)continue;
 const j=a.u?Math.floor(D*J/a.r)-J
      :Math.floor((D-X/2)*J/a.r)+(a.v-V)*J/V;
 if(j<J)continue;
 const strong=(native ? a.hi<=409300*V : a.hi-a.l*V<=409300*V);
 const j2=a.u?Math.floor(D2*J/a.r)-J
      :Math.floor((D2-X/2)*J/a.r)+(a.v-V)*J/V;
 const opt=cut.findIndex(([D,L,R])=>a.lo>=L*V&&a.hi<=R*V);
 const key=[native?1:0,strong?1:0,opt,Math.floor(a.r/Xbin),Math.floor(a.hi/(HIbin*V))].join(',');
 let g=Hmap.get(key);
 if(!g){g={opt,strong,ell:a.lo,hh:a.hi,P:zz,M:zz,ep:a.ep,em:a.em,F:zz,f:S,F2:zz,f2:S,ol:S,ou:zz,o:[],n:0};Hmap.set(key,g);}
 g.ell=Math.max(g.ell,a.lo);g.hh=Math.min(g.hh,a.hi);g.P+=a.wp;g.M+=a.wm;g.n++;rows++;
 g.ep=min(g.ep,a.ep);g.em=min(g.em,a.em);
 g.F=max(g.F,fUpper(j));g.f=min(g.f,fLo(j));if(strong){g.F2=max(g.F2,fUpper(j2));g.f2=min(g.f2,fLo(j2));}
 g.ol=min(g.ol,max(zz,EG0-dtail(a.qp)));g.ou=max(g.ou,EG1+dtail(a.qp));
 for(let k=0;k<cut.length;k++){
   const Dk=cut[k][0];
   const qj=a.u?Math.floor(Dk*J/a.r)-J
        :Math.floor((Dk-X/2)*J/a.r)+(a.v-V)*J/V;
   const E=getErr(qj,a.qp);
   if(g.o[k]===undefined)g.o[k]=E;
   else {g.o[k][0]=min(g.o[k][0],E[0]);g.o[k][1]=min(g.o[k][1],E[1]);}
 }
}
const G=Array.from(Hmap.values());
let plus=zz,minus=zz,paired=0,n0=0, n1=0, sameL=zz,oppU=zz;
for(let i=0;i<G.length;i++){
 const a=G[i];
 for(let j=0;j<=i;j++){
   const b=G[j];
   let ep=min(a.ep,b.ep), em=min(a.em,b.em);
   if(a.opt>=0&&b.hh<=a.ell-200*V){ep=min(ep,b.o[a.opt][0]); em=min(em,b.o[a.opt][1]);}
   if(b.opt>=0&&a.hh<=b.ell-200*V){ep=min(ep,a.o[b.opt][0]); em=min(em,a.o[b.opt][1]);}
   ep=ep*5615n/10000n;em=em*5615n/10000n;
   const str=a.strong&&b.strong;
   const Fa=str?a.F2:a.F, Fb=str?b.F2:b.F, fa=str?a.f2:a.f, fb=str?b.f2:b.f;
   const lo=max(zz,up(a.ou*b.ou,S)-fa*fb/S+up((Fa-fa)*(Fb-fb),S));
   const hi=max(zz,up(Fa*Fb,S)-a.ol*b.ol/S);
   const dp=max(zz,ep-lo),dm=max(zz,em-hi);
   if(dp+dm===0n)continue;
   paired++;
   const sc=i===j?1n:2n, ps=sc*(a.P*b.P+a.M*b.M), ms=sc*(a.P*b.M+a.M*b.P);
   if(dp>0n)n0++;if(dm>0n)n1++;
   sameL+=dp*ps;oppU+=dm*ms;
   plus+=dp*ps+dm*ms;minus+=dm*ps+dp*ms;
 }
}
const gL=plus/(S*S),gU=minus/(S*S);
const Q=10n**4n,oldSLo=3936395969691278432056708n,oldSHi=3948313127559773892891419n;
const PSlo=19002512744844835050118956n,PShi=20696616063218637419693385n;
const ssL=oldSLo+gL*Q,ssH=oldSHi-gU*Q;
const rdLo=ssL*10n-2n*PShi,rdHi=ssH*10n-2n*PSlo;
return {bands,n:A.length,terminal,native,rows,groups:G.length,paired,n0,n1,
 sameL:(sameL/(S*S)).toString(),oppU:(oppU/(S*S)).toString(),
 gL:gL.toString(),gU:gU.toString(),ssL:ssL.toString(),ssH:ssH.toString(),raw:[rdLo.toString(),rdHi.toString()]};
}
const got=run();
const expected={"bands":330,"n":145535,"terminal":13,"native":167,"rows":77941,"groups":9455,"paired":2015404,"n0":1993244,"n1":2011566,"sameL":"71902892888863915","oppU":"70285008467845845","gL":"142187901356709760","gU":"142187901356676461","ssL":"3937817848704845529656708","ssH":"3946891248546207128281419","raw":["-2015053639388819542819690","1463886995772401182576278"]};
if(JSON.stringify(got)!==JSON.stringify(expected))throw Error('paired-taper exact replay mismatch');
console.log(JSON.stringify(got,null,2));
