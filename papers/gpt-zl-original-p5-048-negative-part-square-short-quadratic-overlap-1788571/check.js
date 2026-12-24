'use strict';
/* All arithmetic is integer. I2,I3 and coeff have scale 10^26.
   b is the original rough floor; bc,eta are the auxiliary profile. */
const E=1000000n,S=10n**26n,h2=10n,h3=100n,b=48000n,bc=249980n,eta=5n,
      ep=2n,ed=5n;
const rows=[[5n,4n],[32n,25n],[133n,100n]].map(([p,q])=>({p,q,I2:0n,I3:0n}));
const min=(a,b)=>a<b?a:b, pos=x=>x>0n?x:0n;
const cd0=ed*bc**2n,cd02=cd0**2n;
const CU=(x)=>{const m=x-eta;return m>=bc?0n:(bc-m)*(ed*bc-ep*m);};
const hpden=2n*E**5n;
let n2=0,n3=0,n3p=0;
for(let x=b;x+h2<=E/2n;x+=h2){
  const X=x+h2,v=E-2n*x;
  const hp=hpden-5n*v**3n*E**2n+3n*v**5n;
  const j=pos(cd0-CU(x));
  const den=X*(E-X);
  const jl=S*h2*E*j**2n/(cd02*den),hn=S*h2*E*hp,hd=hpden*den;
  for(const r of rows) r.I2+=min(jl,hn*r.p/(hd*r.q));
  n2++;
}
const hn0=60n*S*h3*h3,hd0=E**4n,jn0=S*h3*h3*E;
for(let x=b;x<E/3n;x+=h3){
  const X=x+h3, xx=X*X, jx=CU(x), Ymax=(E-X)/2n;
  for(let y=X;y+h3<=Ymax;y+=h3){
    const Y=y+h3,Z=E-x-y;
    const delta=E*E-2n*(xx+Y*Y+Z*Z);
    n3++;
    if(delta<=0n)continue;
    const j=pos(cd0-jx-CU(y));
    if(j===0n)continue;
    const jl=jn0*j**2n/(cd02*X*Y*Z),hn=hn0*delta;
    for(const r of rows) r.I3+=min(jl,hn*r.p/(hd0*r.q));
    n3p++;
  }
}
// Exact upper (1+eps²/3)/bc + 2 eps(1+eps) eta²/bc³,
// using dimensionless bc/E and eta/E, evaluated as one rational.
const cd=3n*ed*ed*bc**3n;
const cu=E*((3n*ed*ed+ep*ep)*bc**2n+6n*ep*(ed+ep)*eta**2n);
const cout=(cu*S+cd-1n)/cd;
const results=rows.map(r=>{
  const I=r.I2+r.I3;
  if(I>=4n*S)throw Error("directed I lower must be below the true c>4");
  const C=(2n*cu*cd*I-cu*cu*S)*r.q**2n/(cd**2n*r.p**2n);
  return {lambda:[String(r.p),String(r.q)],I2:String(r.I2),I3:String(r.I3),
    I:String(I), coeff:String(C),g:[String(r.q**2n),String(r.p**2n)]};
});
console.log(JSON.stringify({S:String(S),c_upper:String(cout),n2,n3,n3p,results}));
