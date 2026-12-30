// Exact outward one-row and physical receiver certificate for the true even E_1 square.
const X=10n**24n, D=400n, d2=2n*D, d5=5n*D;
const up=(n,d)=>{if(d<=0n)throw Error("nonpositive denominator");return n<0n?n/d:(n+d-1n)/d;};
const dn=(n,d)=>{if(d<=0n)throw Error("nonpositive denominator");return n>=0n?n/d:-up(-n,d);};
const mn=(...a)=>a.reduce((p,q)=>p<q?p:q), mx=(...a)=>a.reduce((p,q)=>p>q?p:q);
const check=(x,s)=>{if(!x)throw Error(s);};
const U=(n,d)=>up(n*X,d), L=(n,d)=>dn(n*X,d);
const atanh=(a,b,N=66)=>{
  let lo=0n,hi=0n,p=a,q=b;
  for(let k=0;k<N;k++){const den=BigInt(2*k+1)*q;lo+=dn(2n*p*X,den);hi+=up(2n*p*X,den);p*=a*a;q*=b*b;}
  hi+=up(2n*p*b*b*X,BigInt(2*N+1)*q*(b*b-a*a));
  return [lo,hi];
};
const ln2=atanh(1n,3n);
const logb=(n,d)=>{
  if(n===d)return [0n,0n];
  if(n<d){const [lo,hi]=logb(d,n);return [-hi,-lo];}
  let k=0n;while(n>=2n*d){d*=2n;k++;}
  const [l,h]=atanh(n-d,n+d);return [l+k*ln2[0],h+k*ln2[1]];
};
// Exact dyad from below, with a directed atanh table on [0,1/3+1/4096].
const LT=4096n, TAB=[];
for(let i=0n;i<=(LT+2n)/3n;i++)TAB.push(atanh(i,LT,13)[1]);
const logu=(n,d)=>{
  if(n<=d)return 0n;
  let k=0n;while(n>=2n*d){d*=2n;k++;}
  return k*ln2[1]+TAB[Number(up((n-d)*LT,n+d))];
};
const atanBox=(b,m)=>{
  let p=b,l=0n,h=0n;
  for(let i=0;i<m;i++,p*=b*b){let q=BigInt(2*i+1)*p; if(i%2===0){l+=L(1n,q);h+=U(1n,q);}else{l-=U(1n,q);h-=L(1n,q);}}
  let e=U(1n,BigInt(2*m+1)*p);
  return [l-(m%2?e:0n),h+(m%2?0n:e)];
};
const a5=atanBox(5n,64),a239=atanBox(239n,20);
const pil=16n*a5[0]-4n*a239[1], pih=16n*a5[1]-4n*a239[0];
function zeta(k){
  const N=100000n;let l=0n,h=0n;
  for(let n=1n;n<=N;n++){let den=n**k;l+=L(1n,den);h+=U(1n,den);}
  return [l+L(1n,(k-1n)*(N+1n)**(k-1n)),h+U(1n,(k-1n)*N**(k-1n))];
}
const Z3=zeta(3n), Z5=zeta(5n);
// J_1=1+2ln2, J_3=4ln2+(3/2)zeta3, J_5=3zeta3+(15/8)zeta5.
const j1lo=X+2n*ln2[0], j3hi=4n*ln2[1]+up(3n*Z3[1],2n), j5lo=3n*Z3[0]+dn(15n*Z5[0],8n);
const i6=up(pih*pih*j3hi,6n*X*X)-j5lo-dn(pil**4n*j1lo,120n*X**4n);
check(i6<U(4n,100n),"rank six ordinary");
const KposLow=4n*X+6n*logb(3n,1n)[1]+2n*logb(16n,15n)[1];
const Kneg6=U(4n,5n)+3n*logb(125n,81n)[1]+4n*logb(16n,15n)[1];
// Ordinary high bounds: s=w, H=(x+y+z)/w, sqrt-free exact slice measure.
const a=L(284n,1000n), b=L(155n,1000n), c=X-b;
let pos=0n,neg=0n,ordCount=0n;
function F(h){return mx(0n,h)**3n-3n*mx(0n,h-D)**3n+3n*mx(0n,h-2n*D)**3n-mx(0n,h-3n*D)**3n;}
const ordDen=2n*d5*d5*36n*D**3n;
for(let i=0n;i<D;i++){
 const ds=2n*i+1n, il=X*i/d5, ih=X*(i+1n)/d5;
 for(let j=0n;j<D;j++){
  if(i*(5n*D+3n*j)>d5*D)continue;
  const dh=F(3n*(j+1n))-F(3n*j);
  check(dh>=0n,"simplex volume");
  if(dh===0n)continue;
  const hl=3n*j*X/D,hh=3n*(j+1n)*X/D;
  const Wl=mx(4n*X,dn(X*X,ih)-X-hh);
  const Wh=il===0n?null:up(X*X,il)-X-hl;
  let u=mx(X,dn(X*X,2n*ih)-X-hh),k=0n;
  if(u<=3n*X&&(Wh===null||Wh>=u+3n*X)){
   const B=Wh===null?a:mx(0n,a-dn(c*X,Wh-u));
   k=mx(k,up(B*X,u));
  }
  u=mx(3n*X,u);
  if(Wh===null||Wh>=2n*u){
   const g=a+up(b*X,u);
   let kk=up(g*g,X);
   if(Wh!==null){
    const C=up(a*b*Wh,X*X)+up(b*b,X)-X;
    const den=C<0n?up(Wh*Wh,4n*X):dn(u*Wl,2n*X);
    kk=mn(kk,mx(0n,up(a*a,X)+up(C*X,den)));
   }
   k=mx(k,kk);
  }
  pos+=up(48n*ds*dh*up(a*a,X),ordDen);
  neg+=up(48n*ds*dh*k,ordDen);
  ordCount++;
 }
}
// Negative high receiver: actual x*d, s=.5-angle(d), u=x/s.
let KnegHigh=0n, physCount=0n;
const firstLog=X+logu(d2,3n), recDen=2n*d2**3n;
for(let i=0n;i<D;i++){
 const ds=2n*i+1n, il=X*i/d2, ih=X*(i+1n)/d2;
 const Dl=dn(X*X,2n*ih)-X;
 const inv=il===0n?null:up(X*X,il);
 const Du=inv===null?null:up(inv,2n)-X;
 for(let j=0n;j<D;j++){
  const ul=j*X/d2,uh=(j+1n)*X/d2;
  const wl=mx(ul,dn(X-uh,3n));
  let wh=2n*X-3n*ul;
  if(inv!==null)wh=mn(wh,Du,up(inv,5n),up(inv-3n*ul,5n));
  if(wl>wh||wh<=0n)continue;
  let zh=mn(wh,2n*X-2n*ul-wl);
  if(inv!==null)zh=mn(zh,inv-5n*wl-2n*ul);
  const yl=mx(ul,X-uh-2n*wh);
  if(yl>zh||zh<=0n)continue;
  const rl=X-uh,rh=X-ul;
  const recip=mx(up(X*X,mx(Dl,wl)),up(X*X,3n*wl));
  const lbase=mx(up(2n*zh*X,rl),U(2n,3n));
  const lg=j===0n?firstLog:logu(mn(zh,up(rh,3n)),yl);
  const layer=lbase+up(2n*lg,3n);
  KnegHigh+=up(96n*ds*zh*recip*layer,recDen*X*X);
  physCount++;
 }
}
check(ordCount===125611n&&physCount===115313n,"ordinary and physical counts");
check(pos<U(8n,1000n)&&neg<U(6n,1000n),"ordinary high");
check(KnegHigh<U(73n,10n),"physical higher receiver");
const total=up(2n*(KposLow*(i6+neg)+(Kneg6+KnegHigh)*pos),X);
const threshold=24n*X-total;
check(total<U(113n,100n),"actual complete even loss");
const out={ordCount,physCount,i6,pos,neg,KposLow,Kneg6,KnegHigh,total,threshold};
const expect={ordCount:125611n,physCount:115313n,i6:39215545509305544458882n,pos:7809641990343157000000n,neg:4855550452903214827165n,KposLow:10720750774283800491718122n,Kneg6:2359747832439871761356016n,KnegHigh:7127027832377564935029696n,total:1093127115490618204710344n,threshold:22906872884509381795289656n};
for(const k in expect)check(out[k]===expect[k],k);
console.log(JSON.stringify(out,(k,v)=>typeof v==="bigint"?String(v):v));