"use strict";
const S=10n**24n;
function z(s){let x=String(s),v=x.startsWith("-");if(v)x=x.slice(1);let[a,b=""]=x.split(".");let y=BigInt(a||"0")*S+BigInt((b+"0".repeat(24)).slice(0,24));return v?-y:y;}
const fl=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ce=(a,b)=>-fl(-a,b);
const min=(...a)=>a.reduce((x,y)=>x<y?x:y),max=(...a)=>a.reduce((x,y)=>x>y?x:y);
const I=(a,b=a)=>[z(a),z(b)],R=(a,b)=>[fl(BigInt(a)*S,BigInt(b)),ce(BigInt(a)*S,BigInt(b))];
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],sub=(a,b)=>add(a,neg(b));
function mul(a,b){let x=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]];return[fl(min(...x),S),ce(max(...x),S)];}
function sq(a){if(a[0]<=0n&&a[1]>=0n)return[0n,mul(a,a)[1]];return mul(a,a);}
function isqrt(a){if(a<0n)throw Error("negative");if(a<=1n)return a;let k=1n<<BigInt((a.toString(2).length+1)>>1);while(1){let u=(k+a/k)>>1n;if(u>=k)return k;k=u;}}
function exp(a,i){let p=I(1);while(i--)p=mul(p,a);return p;}
function log(a,b){let x=a-b,y=a+b,l=0n,u=0n; for(let j=1n;j<180n;j+=2n){let n=2n*S*x**j,d=j*y**j;l+=fl(n,d);u+=ce(n,d);}let j=181n;return[l,u+ce(2n*S*x**j*y*y,j*y**j*(y*y-x*x))];}
const b=I(".048"),half=I(".5"),ONE=I(1),TWO=I(2);
function h2poly(x){return sub(add(sub(mul(I(12),exp(x,4)),mul(I(24),exp(x,3))),mul(I(14),exp(x,2))),mul(I(2),x));}
const H2=add(sub(h2poly(half),h2poly(b)),mul(TWO,log(238n,125n)));
const Q=750000n;
let h3lo=0n,h3hi=0n;
function f(j){
 let a=j*(2n*Q-3n*j),den=Q*Q;let l=isqrt(fl(a*S*S,den)),u=l+1n;
 return [fl(a*l,den),ce(a*u,den)];
}
for(let j=36000n;j<125000n;j++){h3lo+=f(j)[0];h3hi+=f(j+1n)[1];}
function hp(x){return add(sub(add(mul(I(135),exp(x,4)),mul(I(75),exp(x,2))),mul(I(180),exp(x,3))),mul(I(-10),x));}
const H3=add([fl(20n*h3lo,Q),ce(20n*h3hi,Q)],sub(hp(R(1,3)),hp(R(1,6))));
const B=I("-.9852783322927378","-.9842173994382605"),T=I("-.9997420047909958","-.9986810719365185");
const H=add(H2,H3),Je=add(H2,mul(half,add(B,T))),J=I("1.111229173761679735399338","1.114286779543707121256672"),Jo=sub(J,Je);

// Ordinary numbered rank measures, only up to rank6, normalized to angle one.
// Let B_j(u)=u*g_{1,j}(u). B_j is increasing; endpoints below floor are zero.

const Msh=8000n,M0=Number(Msh);
function rk(a,b,K){
 const Nmax=Number(ce(a*Msh,b)),mid=Number(fl(a*Msh,b));let lower=new Array(Nmax+1).fill(0n),upper=new Array(Nmax+1).fill(0n);
 for(let i=M0;i<=Nmax;i++)lower[i]=upper[i]=S;const rr=[null,I(1)];
 for(let r=2;r<=K;r++){
  const a=new Array(Nmax+1).fill(0n),b=new Array(Nmax+1).fill(0n);
  for(let i=r*M0+1;i<=Nmax;i++){const j=i-M0-1;a[i]=a[i-1]+fl(lower[j],BigInt(j+1));b[i]=b[i-1]+ce(upper[j+1],BigInt(j));}
  rr[r]=[a[mid],b[Nmax]];lower=a;upper=b;
 }
 return rr;
}
const tb=rk(125n,6n,20),ta=rk(100000n,15733n,6),na2=ta[2],na3=ta[3],naE=add(ta[4],ta[6]),na5=ta[5],n2=tb[2],n3=tb[3],n46=add(tb[4],tb[6]),n2o=sub(n2,na2),n3o=sub(n3,na3);
let no=[0n,0n];for(let i=7;i<=19;i+=2)no=add(no,tb[i]);
function div(a,b){if(b[0]<=0n)throw Error("nonpositive");return mul(a,[fl(S*S,b[1]),ce(S*S,b[0])]);}
const PH=I("2.577385"),PJ=I(".679383"),PZ=add(PH,PJ),J3=add(H3,sub(hp(b),hp(R(1,3))));
const H2a=add(sub(h2poly(half),h2poly(I(".15733"))),mul(TWO,log(84267n,50000n)));
const H3a=sub(I("1.683347090285887548016949","1.683348317120422326519135"),H2a);
const H2o=sub(H2,H2a),H3o=sub(H3,H3a),J3a=add(H3a,sub(hp(I(".15733")),hp(R(1,3)))),J3o=sub(J3,J3a);
const ea=I(".95"),fa=I(2),fh=I(2),ga=I(".5"),nEo=sub(n46,naE);
const Jea=add(I(".0183151816055598",".0183223641663414"),I(".0000002853640000",".0000002859884105")),Jeo=sub(Je,Jea);
const eps=I(0,".000000000000000008221");
const ah=div(add(sub(sub(mul(TWO,H2),PH),mul(ea,H2a)),mul(fa,H3a)),H2o);
const aj=div(sub(add(sub(mul(TWO,Je),PJ),mul(fa,J3a)),mul(ga,Jea)),Jeo),bh=div(H3o,H2o),bj=div(J3o,Jeo);
const denominator=sub(sub(n3o,mul(n2o,bh)),mul(nEo,bj));
const v=div(sub(add(eps,add(mul(ea,na2),add(mul(n2o,ah),add(mul(naE,ga),mul(nEo,aj))))),add(mul(na3,fa),mul(no,fh))),denominator);
const u2=add(ah,mul(v,bh)),u46=add(aj,mul(v,bj));
const Ua=add(ONE,add(na2,add(na3,add(naE,na5))));
const PUa=add(mul(sub(TWO,ea),na2),add(mul(fa,na3),mul(sub(TWO,ga),naE)));
const dUa=sub(Ua,PUa);
const Ih=H,Ij=J,dH=sub(H,PH),dJ=sub(J,PJ);
const IS=I("1.985536288206378520558199","1.985536387167581889667312");
const IV=sub(sub(ONE,IS),B),PV=mul(TWO,IV);
const PS=sub(sub(PH,PJ),PV),ds=sub(IS,PS);
const al=I(".025"),be=mul(al,div(n2,n46)),wH=mul(al,H2),wJ=neg(mul(be,Je)),wS=sub(wH,wJ);
const SS=add(sub(sq(IS),sq(ds)),sq(wS)),RR=sub(SS,mul(TWO,PS));
const HH=add(sub(sq(H),sq(dH)),sq(wH)),JJ=add(sub(sq(J),sq(dJ)),sq(wJ)),HJ=add(sub(mul(H,J),mul(dH,dJ)),mul(wH,wJ)),Ddiag=sub(JJ,HH);
const HS=add(sub(mul(H,IS),mul(dH,ds)),mul(wH,wS)),JS=add(sub(mul(J,IS),mul(dJ,ds)),mul(wJ,wS)),HSPS=add(HS,PS);
function ok(C,a,b){if(C[0]<=z(a)||C[1]>=z(b))throw Error(a+" .. "+b+": "+C);}
ok(v,"1.70","1.96");ok(u2,"1.2","1.44");ok(u46,"1.39","1.55");ok(be,"0",".027");
ok(PUa,"3.404236041179464417215025","3.717755911803635716307513");
const lUa=sub(mul(al,na2),mul(be,naE)),uErr=add(dUa,mul(I(".027"),lUa));
const Uacorr=[sub(Ua,uErr)[0],add(Ua,uErr)[1]];ok(Uacorr,"3.404236041179464417215025","3.717755911803635716307513");
const PHa=add(mul(sub(TWO,ea),H2a),mul(TWO,H3a));ok(PHa,"1.848660611249558816589329","3.248121");
const PJa=add(mul(TWO,J3a),mul(sub(TWO,ga),Jea));
ok(PJ,".679382750589504329143093","1.765779820857730481926023");
ok(PH,"2.572688870842955452927853","3.673594979660637493573635");
ok(PZ,"3.252071621432459782070946","3.258");
ok(HJ,"1.482664013833624366242955","4.027139221116571032569773");
ok(HH,"2.047193930481378745697345","5.68");ok(JJ,".815607179292869801026909","2.018205");
ok(Ddiag,"-3.2","-.882110031812867548840534952773");ok(sub(HJ,HH),"-1.7","-.346580079234255369575083");
ok(PS,"1.8985173889535480233496989","2.0714458724001619304433870");
ok(SS,"3.936395969691278432056708","3.948313127559773892891419");
ok(RR,"-.206495775109045428830066",".151278349652677846192023");
ok(HSPS,"6.097565650548328575036830","6.24011934644127");
ok(JS,"2.153185637784584666474597","2.289066");
if(add(PH,mul(I(".0869"),PJ))[1]>=z("3.812532207543718384590154"))throw Error("joint vector");
const ubu=tb.slice(1).reduce((a,b)=>add(a,b),I(0));ok(ubu,"11.69","11.76");
const rho=rk(96n,19n,5),neR=add(rho[4],I(0)),uR=rho.slice(1).reduce((a,b)=>add(a,b),I(0)),pR=add(add(mul(sub(TWO,ea),rho[2]),mul(TWO,rho[3])),mul(sub(TWO,ga),neR)),dR=sub(uR,pR),wR=sub(mul(al,rho[2]),mul(be,rho[4]));
const rerr=add(dR,mul(I(".027"),wR)),Rocorr=[sub(uR,rerr)[0],add(uR,rerr)[1]];ok(Rocorr,"2.0","3.391366285");
const J5a=exp(I(".21335"),4),Jnat=add(Jea,add(J3a,J5a)),Hnat=add(H2a,H3a),dHa=sub(mul(sub(ea,ONE),H2a),H3a),dJa=add(add(neg(J3a),mul(sub(ga,ONE),Jea)),J5a),wHa=mul(al,H2a),wJa=neg(mul(be,Jea));
const RaRa=add(sub(sq(sub(Jnat,Hnat)),sq(sub(dJa,dHa))),sq(sub(wJa,wHa))),HHnat=add(sub(sq(Hnat),sq(dHa)),sq(wHa)),HHnatP=add(HHnat,mul(I(".721"),PHa));
const PSa=sub(PHa,PJa),PX=sub(sub(PJ,PH),sub(PJa,PHa));ok(RaRa,".5263177082","3.0");ok(HHnatP,"3.020871","5");ok(PX,"0","1.629789");

const Tmin=I(".94"),Tmax=I(".95"),rtlo=rk(235n,12n,19),rthi=rk(475n,24n,19);
let beta=I(0);
for(let k=1;k<=19;k++){
  const B=[rtlo[k][0],rthi[k][1]],density=div(B,[Tmin[0],Tmax[1]]);
  const c=k===1?sub(TWO,u2):k===2?v:k===3||k===5?sub(TWO,u46):k===4?I(0):TWO;
  beta=add(beta,mul(c,density));
}
const hm=log(6n,5n),model=mul(beta,hm),rate=mul(I("11.66"),hm),gap=sub(rate,model);
const aRate=sub(div(R(14,25),I(".048")),div(TWO,mul(I(".4397"),I(40320))));
let hh=I(0); for(let i=1n;i<=1024n;i++)hh=add(hh,R(1n,i));const gU=sub(hh,mul(I(10),log(2n,1n)));
let t=I(1),ps=I(1);for(let k=1;k<=9;k++){t=mul(mul(t,I(".578")),R(1,k));ps=k%2?sub(ps,t):add(ps,t);}
if(gU[1]>=z(".578")||ps[0]<=z(".56"))throw Error("elementary e^-gamma bound");
if(aRate[0]<=z("11.66")||gap[0]<=0n)throw Error("marked separation");

let hz=I(0); for(let i=1n;i<=65536n;i++)hz=add(hz,R(1n,i));
const z0=sub(sub(hz,mul(I(16),log(2n,1n))),R(1,131072)),z1=add(z0,R(1,12n*65536n**2n));
function smallExpNeg(a,terms){let x=I(1),y=I(1);for(let i=1;i<=terms;i++){x=mul(mul(x,a),R(1,i));y=i%2?sub(y,x):add(y,x);}return y;}
const Eul=[smallExpNeg([z1[1],z1[1]],31)[0],smallExpNeg([z0[0],z0[0]],30)[1]];
const err=div(TWO,mul(I(".4397"),I(40320))),gamRate=div(Eul,I(".048"));
const tight=mul([sub(gamRate,err)[0],add(gamRate,err)[1]],hm);
const tightGap=sub(tight,model);if(tightGap[0]<=0n)throw Error("sharp marked separation");
for(const [k,w] of Object.entries({beta,hm,model,rate,gap,aRate,gU,eMinusUpperGammaLower:ps,Eul,err,gamRate,tight,tightGap}))console.log(k,w.map(x=>x.toString()).join(" "));
