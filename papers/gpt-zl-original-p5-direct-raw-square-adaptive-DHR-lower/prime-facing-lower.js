
"use strict";
const E=1e6,RHO=48000,OLD=499990,PAD=100,STEP=5000,ENDU=333450;
const min=Math.min,max=Math.max;
function divlo(a,b){if(b<0){a=-a;b=-b;}const r=a%b;return (a-r)/b-(r<0?1:0);}
function divhi(a,b){return -divlo(-a,b);}
const ce=Math.ceil,fl=Math.floor;
const DET=2**53-1;
let NFM=0,witness=0,tried=0,zused=0,Ucap=0;
function projection(m,T,k,u,U,z){
 const D=T-m[0]-m[1]-m[2];if(D<0)return false;
 const j=(k+1)%3,l=(k+2)%3;
 let rlo=0,rhi=D,lower=[],upper=[];
 let good=true;
 function rtest(a,c){
   if(a>0)rhi=min(rhi,divlo(c,a));
   else if(a<0)rlo=max(rlo,divhi(c,a));
   else if(c<0)good=false;
 }
 function row(A,B,C){
  if(A===0)rtest(B,C);
  else if(A>0)upper.push([A,B,C]);
  else lower.push([A,B,C]);
 }
 // q=m+ r*bare + s*j +(D-r-s)*l, 0<=s<=D-r.
 row(-1,0,0);row(1,1,D);
 function phys(w,Q){
   row(w[j]-w[l],w[k]-w[l],Q-w[0]*m[0]-w[1]*m[1]-w[2]*m[2]-w[l]*D);
 }
 phys([1,0,0],u===0?0:u-PAD);
 phys([0,1,2],E-PAD-2*U);
 phys([32,160,64],64*E-7*E-32*(PAD+U));
 phys([16,73,39],32*E-16*PAD-23*U);
 for(const [a,b,c] of lower)for(const [A,B,C] of upper)rtest(A*b-a*B,A*c-a*C);
 NFM++;
 if(!good||rlo>rhi)return false;
 if(rlo===0)return true;  // empty prefix fits.
 return rhi>=min(D,rlo+z);  // take first residual prefix crossing rlo, or all residual if it never reaches rlo.
}
function shape(p,q,T,z){
 const ms=[];
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){const m=[0,0,0];m[i]+=p;m[j]+=q;ms.push(m);}
 const order=[15,36,1,20,48,55,25,...Array.from({length:67},(_,i)=>i).filter(i=>![15,36,1,20,48,55,25].includes(i))];
 let good=0;
 for(const m of order){
   const lo=m*STEP,hi=min(lo+STEP,ENDU);if(lo>=hi)continue;
   let found=false;
   scan: for(const m of ms)for(let k=0;k<3;k++)if(projection(m,T,k,lo,hi,z)){found=true;break scan;}
   if(!found)return false;
   good++;
 }
 witness+=good;return true;
}

const B=BigInt(E),rho=BigInt(RHO),Q=10n**28n,ceB=(a,b)=>(a+b-1n)/b;
const rows=[[203000,193000,563000],[203000,195000,563000],[205000,191000,573000],[205000,193000,558000],[207000,187000,573000],[207000,189000,573000],[207000,191000,553000],[207000,193000,548000],[209000,185000,568000],[209000,187000,568000],[209000,189000,548000],[209000,191000,548000],[211000,183000,568000],[211000,185000,568000],[211000,187000,568000],[211000,189000,543000],[211000,191000,538000],[213000,181000,563000],[213000,183000,563000],[213000,185000,563000],[213000,187000,563000],[213000,189000,533000],[213000,191000,533000],[215000,177000,558000],[215000,179000,558000],[215000,181000,558000],[215000,183000,558000],[215000,185000,533000],[215000,187000,533000],[215000,189000,523000],[215000,191000,523000],[217000,175000,558000],[217000,177000,558000],[217000,179000,558000],[217000,181000,558000],[217000,183000,528000],[217000,185000,528000],[217000,187000,523000],[219000,173000,553000],[219000,175000,553000],[219000,177000,553000],[219000,179000,553000],[219000,181000,553000],[221000,171000,553000],[221000,173000,553000],[221000,175000,553000],[221000,177000,553000],[221000,179000,553000],[221000,181000,553000],[223000,167000,548000],[223000,169000,548000],[223000,171000,548000],[223000,173000,548000],[223000,175000,548000],[223000,177000,548000],[225000,165000,543000],[225000,167000,543000],[225000,169000,543000],[225000,171000,543000],[225000,173000,543000],[225000,175000,543000],[225000,177000,543000],[227000,163000,543000],[227000,165000,543000],[227000,167000,543000],[227000,169000,543000],[227000,171000,543000],[227000,173000,543000],[227000,175000,543000],[227000,177000,543000],[229000,161000,538000],[229000,163000,538000],[229000,165000,538000],[229000,167000,538000],[229000,169000,538000],[229000,171000,538000],[229000,173000,538000],[229000,175000,538000],[231000,157000,538000],[231000,159000,538000],[231000,161000,538000],[231000,163000,538000],[231000,165000,538000],[231000,167000,538000],[231000,169000,538000],[231000,171000,538000],[233000,155000,533000],[233000,157000,533000],[233000,159000,533000],[233000,161000,533000],[233000,163000,533000],[233000,165000,533000],[233000,167000,533000],[233000,169000,533000],[233000,171000,533000],[235000,153000,528000],[235000,155000,528000],[235000,157000,528000],[235000,159000,528000],[235000,161000,528000],[235000,163000,528000],[235000,165000,528000],[235000,167000,528000],[235000,169000,528000],[235000,171000,528000],[237000,151000,528000],[237000,153000,528000],[237000,155000,528000],[237000,157000,528000],[237000,159000,528000],[237000,161000,528000],[237000,163000,528000],[237000,165000,528000],[237000,167000,528000],[237000,169000,528000],[239000,147000,523000],[239000,149000,523000],[239000,151000,523000],[239000,153000,523000],[239000,155000,523000],[239000,157000,523000],[239000,159000,523000],[239000,161000,523000],[239000,163000,523000],[239000,165000,523000],[239000,167000,523000],[241000,145000,523000],[241000,147000,523000],[241000,149000,523000],[241000,151000,523000],[241000,153000,523000],[241000,155000,523000],[241000,157000,523000],[241000,159000,523000],[241000,161000,523000],[241000,163000,523000],[241000,165000,523000],[241000,167000,523000]];
const logs=new Map(),rf=new Map();
function logU(p,q){
 const key=p+":"+q;if(logs.has(key))return logs.get(key);
 const n=p-q,d=p+q,n2=n*n,d2=d*d;
 if(n<0n)throw Error("log signs");
 let v=n,w=d,U=0n;
 for(let j=1n;j<=39n;j+=2n){U+=ceB(2n*Q*v,j*w);v*=n2;w*=d2;}
 U+=ceB(2n*Q*v*d2,41n*w*(d2-n2));logs.set(key,U);return U;
}
function logL(p,q){
 if(p<q)throw Error('lower log');
 const n=p-q,d=p+q,n2=n*n,d2=d*d;
 let v=n,w=d,z=0n;
 for(let j=1n;j<=39n;j+=2n){z+=2n*Q*v/(j*w);v*=n2;w*=d2;}
 return z;
}
function lowF(r){return r<=2n*rho?0n:2n*B*logL(r-rho,rho)/r;}
function upF(r){return r<=2n*rho?0n:ceB(2n*B*logU(r-rho,rho),r);}
function upper(r){
 if(r<=3n*rho)return ceB(2n*B*Q,r);
 if(r>=4n*rho)throw Error("f upper branch");
 if(rf.has(r))return rf.get(r);
 let v=0n;
 for(let s=3n*rho;s<r;s+=20n){
  const t=(s+20n<r?s+20n:r);
  v+=ceB((t-s)*logU(t-2n*rho,rho),s-rho);
 }
 const result=ceB(2n*B*(Q+v),r);rf.set(r,result);return result;
}
function vOut(lo,hi){
 return min(divhi(E+hi,2),divhi(32*E-34*lo,39),divhi(57*E-96*lo,64));
}
let gain=0n,lowerGain=0n,positive=0,high=0;
const memo=new Set();
for(const [x,y,T] of rows){
 const X=x+2000,Y=y+2000,t=x+y,s=X+Y,oldFull=max(2*x,x+2*y);
 if(memo.has(x+":"+y)||Y>x||s>451990||x%2000!==1000||y%2000!==1000)throw Error("genuine disjoint old cells");
 memo.add(x+":"+y);
 for(const [l,h,req] of [[x,X,oldFull],[y,Y,max(oldFull,y+2*x)],[t,s,oldFull]])
  if(vOut(l,h)>max(OLD,req))throw Error("old cap: possible selected old price");
 if(!shape(X,Y,T,RHO))throw Error("actual HT support: "+[x,y,T]);
 const r0=BigInt(OLD-t),r1=BigInt(T-s);
 if(!(r0>rho&&r0<=3n*rho&&r1>r0))throw Error("indices");
 const d=2n*B*Q/r0-upper(r1);
 if(d<=0n)throw Error("true positive difference");
 const R=B/2n-BigInt(s), C=20n*R**3n*B**2n-48n*R**5n;
 gain+=d*C*2000n**2n/(B**5n*BigInt(X)*BigInt(Y));
 if(r1>=4n*rho)throw Error('lower index');
 const dl=lowF(r1)-upF(r0); if(dl>0n){positive++;lowerGain+=dl*C*2000n**2n/(B**5n*BigInt(X)*BigInt(Y));}
 if(T>high)high=T;
}
const old=21040749799663454127159649000n;
const xlo=-3289185144636353086070468052n+gain;
const J=52447384039098747011093692133n;
const receipt=[rows.length,NFM,witness,high,gain,old-gain,xlo,2n*xlo-J].map(String).join(",");
if(receipt!=="138,113219,9246,573000,12816976713498257973437142,21027932822949955869186211858,-3276368167922854828097030910,-59000120374944456667287753953")throw Error("actual rank-two wider prime upper");
const lower=18674988866319437723970052000n+lowerGain;
const target=40472305601242274880268675000n-2n*lower;
const gap=target+3153758013508652691653087000n;
const lowerReceipt=[positive,lowerGain,lower,target,gap].map(String).join(",");
if(lowerReceipt!=="138,16524129018489643022474885,18691512995337927366992526885,3089279610566420146283621230,6243037624075072837936708230")throw Error("actual 138 lower cubes and direct threshold");
console.log(receipt);console.log(lowerReceipt);
