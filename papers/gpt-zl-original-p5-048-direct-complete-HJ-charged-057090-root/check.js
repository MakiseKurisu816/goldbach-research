"use strict";
// Exact conservative director for the actual complete H x J rough-layer upper.
const E=10n**6n,Q=10n**24n,D=570900n,b=48000n,a=157330n,t=190400n;
const Dp=570910n,L=141850n,U=213100n,w=U-L,V=213000n,lp=141900n,up=213050n,step=250n,mesh=100n;
const ceil=(n,d)=>n>=0n?(n+d-1n)/d:-((-n)/d);
const min=(x,y)=>x<y?x:y,max=(x,y)=>x>y?x:y,mp=x=>max(0n,x);
function stop(b,s){if(!b)throw Error(s);}
stop(L>2n*Dp-E&&U*34n+39n*Dp<32n*E&&U*96n+64n*Dp<57n*E,"primary selected window");
stop(V<U&&2n*w>L&&U+2n*L<D&&lp>L&&up<U&&2n*L<499700n,"packing reserves");
stop(3n*t>D&&t<=V,"true terminal linear index");
function cnum(x){const y=E-2n*x;return 5n*y**3n*E**2n-3n*y**5n;}
const CD=2n*E**5n,Anum=x=>CD-cnum(x);
function roughUp(x){
  // D*x units are fixed fractions; F(u)/x = (2/D)(1+int_0^δ log(1+y)/(2+y)dy).
  const n=mp(D-3n*x),d=x;
  // Bound the integrand by (y-y^2/2+y^3/3)*(1/2-y/4+y^2/8).
  // Its integral is δ²/4−δ³/6+5δ⁴/48−7δ⁵/240+δ⁶/144.
  const p=180n*n**2n*d**4n-120n*n**3n*d**3n+75n*n**4n*d**2n-21n*n**5n*d+5n*n**6n;
  const q=720n*d**6n;
  return ceil(2n*E*Q*(q+p),D*q)+penalty;
}
let penalty=0n,np=0;
for(let y=up/2n;y<lp;y+=50n){
 const Y=min(y+50n,lp);
 for(let z=up-Y;z<Y;z+=50n){
  const Z=min(z+50n,Y),cap=min(lp,D-y-3n*z);
  if(cap<=y)continue;
  const p=cap-y,q=cap+y;
  // log(cap/y) <= 2*(p/q)+2*(p/q)^3/(3*(1-(p/q)^2)).
  const ln=6n*p*q*q-4n*p**3n,ld=3n*q*(q*q-p*p);
  penalty+=ceil(562n*Q*ln*E*(Y-y)*(Z-z),1000n*ld*y*z*z);np++;
 }
}
const KU=3717756n*Q/E,KC=988107n*Q/E,KH=3578000n*Q/E;
let layer=0n,ns=0,used=0;
for(let x=a;x<t;x+=step){const X=min(x+step,t),Ku=roughUp(x),v=min(KU,Ku);layer+=ceil((Anum(X)-Anum(x))*v,CD);ns++;if(v<KU)used++;}
const Kraw=ceil(Anum(a)*KU,CD)+layer+ceil(cnum(t)*roughUp(t),CD);
const Kmixed=Kraw+KC;
// Upper I_H2 by its exact elementary antiderivative and a directed log(2(1-b)).
const poly=x=>12n*x**4n-24n*x**3n*E+14n*x**2n*E**2n-2n*x*E**3n;
function logUp(znum,zden){const p=znum-zden,q=znum+zden;let S=0n;for(let i=0n;i<80n;i++){const j=2n*i+1n;S+=ceil(2n*Q*p**j,j*q**j);}
 const j=161n;return S+ceil(2n*Q*p**j*q**2n,j*q**j*(q*q-p*p));}
const IH2=ceil((poly(E/2n)-poly(b))*Q,E**4n)+2n*logUp(2n*(E-b),E);
// Actual ordered negative rank-three score divided by xyz, using outward cells.
let IH3=0n,n3=0;
for(let x=b;3n*x<=E;x+=mesh){
 const X=x+mesh;
 for(let y=x;x+2n*y<=E;y+=mesh){const Y=y+mesh,z=max(b,E-X-Y);
  IH3+=ceil(60n*Q*mp(E**2n-2n*(x*x+y*y+z*z))*mesh*mesh,E**4n);n3++;
 }
}
const IJ=IH2+IH3-984217n*Q/E;
const publicGross=135214231128772509545773n,publicDebit=2107691431997642880758n,
      publicID=806426n*Q/E,publicKD=2478055489205743376567115n,
      KP=4003000n*Q/E;
const PlowPublic=publicGross*Q/publicID-ceil(publicDebit*KP,publicKD);
const gross=ceil(Kmixed*IJ,Q),old=ceil((KC+KH)*IJ,Q);
const results={ns,used,np,penalty,n3,IH2,IH3,IJ,Kraw,old,gross,PlowPublic,
  upperPublic:gross-PlowPublic,gainPublic:old-gross+PlowPublic};
console.log(JSON.stringify(results,(_,v)=>typeof v==="bigint"?String(v):v));
const want="27381461292966571530263,1604248379746347141939828,494650737650352000000000,1114682117396699141939828,3619121671795088432566977,4971329160877585682788334";
stop([penalty,IH2,IH3,IJ,Kraw,gross-PlowPublic].map(String).join(",")===want,"exact same-target receipt");
