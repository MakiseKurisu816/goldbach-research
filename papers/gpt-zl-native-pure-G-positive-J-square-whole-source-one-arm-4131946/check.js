const E=1000000,Q=10n**24n,b=249980,e=5;
const cm=u=>Math.max(0,b-u),cp=u=>u<=b-e?b-u:u>=b+e?0:Math.max(0,b-u)+e;
const scales=[0,0,100,1000,2000,4000,6000];
const out=[];
for(let k=2;k<=6;k++){const L=Array(k),U=Array(k),h=scales[k],mmax=1<<k;
 const sumsL=new Float64Array(mmax),sumsU=new Float64Array(mmax),sgn=new Int8Array(mmax),coord=new Uint8Array(mmax);sgn[0]=1;
 for(let m=1;m<mmax;m++){const bit=m&-m;coord[m]=Math.log2(bit);sgn[m]=-sgn[m-bit];}
 let net=0n,n=0,paid=0;const D=BigInt(b*b),vol=BigInt(h)**BigInt(k-1)*BigInt(E);
 function visit(j,lo,sumL,sumU){
  if(j===k-1){
   L[j]=E-sumU;U[j]=E-sumL;
   if(L[j]<lo)return;
   n++;
   let A=b,B=b;
   for(let m=1;m<mmax/2;m++){
    const a=m-(m&-m),p=coord[m];sumsL[m]=sumsL[a]+L[p];sumsU[m]=sumsU[a]+U[p];
    if(sgn[m]<0){A-=cp(sumsL[m]);B-=cm(sumsU[m]);}else{A+=cm(sumsU[m]);B+=cp(sumsL[m]);}
   }
   for(let m=mmax/2;m<mmax;m++){
    const a=mmax-1-m,lo=E-sumsU[a],hi=E-sumsL[a];
    if(sgn[m]<0){A-=cp(lo);B-=cm(hi);}else{A+=cm(hi);B+=cp(lo);}
   }
   const w=Math.max(0,A,-B);if(!w)return;paid++;
   let q=1n;for(const u of U)q*=BigInt(u);
   net+=Q*BigInt(w*w)*vol/(D*q);
   return;
  }
  for(let x=lo;sumU+(k-j)*(x+h)<=E;x+=h){
   const y=x+h;L[j]=x;U[j]=y;visit(j+1,y,sumL+x,sumU+y);
  }
 }
 visit(0,10000,0,0);out.push([k,n,paid,String(net)]);
}


const S=1000000n,B=249980n,ep=5n,a=143000n,D0=499640n,a0=124910n,m=920n;
const hi=(...p)=>p.reduce((a,b)=>a>b?a:b),lo=(a,b)=>a<b?a:b,up=(a,b)=>(a+b-1n)/b;
const chL=x=>hi(0n,B-x),chU=x=>x<=B-ep?B-x:x>=B+ep?0n:hi(0n,B-x)+ep;
function def(L,U){const h=hi(0n,B-L.reduce((s,x)=>s+chU(x),0n),U.reduce((s,x)=>s+chL(x),0n)-B);return hi(0n,m*B*B-1000n*h*h);}
const w=(num,den)=>up(Q*num,1000n*B*B*den);
let E2=0n,E3=0n,E4=0n,tail=0n,n2=0n,n3=0n,n4=0n;
for(let x=a;x<S/2n;x+=200n){const X=lo(S/2n,x+200n),y=S-X,Y=S-x;E2+=w(def([x,y],[X,Y])*(X-x)*S,x*y);n2++;}
for(let x=a;3n*x<S;x+=1000n){const X=lo(up(S,3n),x+1000n);
 for(let y=x;x+2n*y<S;y+=1000n){const Y=lo(up(S-x,2n),y+1000n),z=hi(y,S-X-Y),Z=S-x-y;E3+=w(def([x,y,z],[X,Y,Z])*(X-x)*(Y-y)*S,x*y*z);n3++;}}
for(let x=a;4n*x<S;x+=1000n){const X=lo(S/4n,x+1000n);
 for(let y=x;x+3n*y<S;y+=1000n){const Y=lo(up(S-x,3n),y+1000n);
  for(let z=y;x+y+2n*z<S;z+=1000n){const Z=lo(up(S-x-y,2n),z+1000n),u=hi(z,S-X-Y-Z),U=S-x-y-z;
  E4+=w(def([x,y,z,u],[X,Y,Z,U])*(X-x)*(Y-y)*(Z-z)*S,x*y*z*u);n4++;}}}
const fac=[1n,1n,2n,6n,24n,120n,720n,5040n];
for(let r=5n;r*a<S;r++){const u=S-r*a;tail+=up(Q*m*u**(r-1n)*S,1000n*fac[Number(r-1n)]*fac[Number(r)]*a**r);}
const I=out.reduce((s,r)=>s+BigInt(r[3]),0n);
const LW=(()=>{const E=1000000n,Q=10n**24n,F=2n*E**5n,c=105000n,delta=273000n,t=E-delta,
Ilo=1683347090285887548016949n,Ihi=1683364000000000000000000n,K=3578000000000000000000000n,
PH=3248121000000000000000000n,D0=499640n,S=20000n,N=Number(12n*S);
const min=(...v)=>v.reduce((a,b)=>a<b?a:b),max=(...v)=>v.reduce((a,b)=>a>b?a:b),ce=(a,b)=>(a+b-1n)/b;
const vL=Array(N+1).fill(Q),vU=Array(N+1).fill(Q),rL=Array(N+1).fill(Q),rU=Array(N+1).fill(Q);
for(let i=Number(S+1n);i<=N;i++){const k=BigInt(i),j=k-S;rL[i]=max(0n,rL[i-1]-ce(rU[i-1-Number(S)],k-1n));rU[i]=rU[i-1]-rL[i-Number(S)]/k;
 if(i>Number(2n*S)){vL[i]=vL[i-1]+vL[i-1-Number(S)]/j;vU[i]=vU[i-1]+ce(vU[i-Number(S)],j-1n);}}
function fLow(n,d){const s=S*n/d;if(s<=2n*S)return 0n;if(s>12n*S)throw Error('delay overflow');return max(0n,S*(vL[Number(s)]-rU[Number(s-S)])/s);}
function FUp(n,d){const s=S*n/d;if(s<=S)throw Error('bad upper level');if(s<=3n*S)return ce(2n*Q*d,n);
if(s>12n*S)throw Error('delay overflow');return ce(S*(vU[Number(s)]+rU[Number(s-S)]),s);}

return {fLow,FUp};})();
const a0fixed=80000n;
const v=x=>lo((S+x)/2n,lo((32n*S-34n*x)/39n,890625n-up(3n*x,2n)));
const H0=LW.fLow(lo(D0,12n*a0fixed),a0fixed)*S/a0fixed;
let H1=0n,nC=0n;
for(let x=a0fixed;x<a;x+=10n){const X=lo(a,x+10n),D=lo(v(x),v(X))-30n;
if(2n*X>=D)throw Error('first mark square');H1+=up(LW.FUp(lo(D-X,12n*X),X)*(X-x)*S,x*x);nC++;}
const H=H0-H1;if(H<=0n)throw Error('same mass net');
const rough=I*H/Q,cChi=up(50000n*Q,12499n),defects=E2+E3+E4+tail,D=up(cChi*defects,Q);
const final=m*(rough-cChi)/1000n-D,sat=m*(3n*H-cChi)/1000n-D;
const r=[I,E2,E3,E4,tail,defects,n2,n3,n4,H0,H1,H,nC,rough,cChi,D,final,sat].map(String);
const complement=(useI)=>{const v=x=>lo((S+x)/2n,lo((32n*S-34n*x)/39n,890625n-up(3n*x,2n)));
function f(d,u){
 if(d<=2n*u)return 0n;
 if(d>4n*u)throw Error('not in the exact linear lower branch');
 const n=d-2n*u;
 let z=0n;
 for(let j=1n;j<16n;j+=2n)z+=4n*u*Q*n**j/(d**(j+1n)*j);
 return z;
}
let gross=0n,cost4=0n,cost5=0n,net=0n,pay=0n,nn=0n,n4=0n,minS=10000000n,top=0n;
for(let x=50000n;x<a;x+=500n){
 const X=x+500n,D=lo(v(x),v(X))-30n,u=hi(172000n,1000n*up(500000n-x,2000n),1000n*up(X+100n,1000n));
 if(x+5n*u<=S+50n||x+u<=B+ep+50n||D-X<=2n*u+40n)continue;
 if(2n*X>=D||u<=X||X>a||u>=B-ep)throw Error('outward marked tests');
 const A0=hi(0n,x+u-B-4n*ep),l=A0*A0;
 const G=useI*f(D-X,u)*l*(X-x)*S/(Q*B*B*u*X);
 let D4=0n,C4=0n;
 for(let y=u;y<B+ep;y+=1500n){const Y=lo(B+ep,y+1500n);
  for(let z=y;z<B+ep;z+=1500n){const Z=lo(B+ep,z+1500n),w=hi(B+ep,z,S-X-Y-Z);
   const A=hi(0n,x+y+z-2n*B-6n*ep),p=hi(0n,l-A*A);
   if(!p)continue;
   D4+=up(Q*p*(X-x)*(Y-y)*(Z-z)*S,B*B*x*y*z*w);C4++;
 }}
 const R=hi(0n,S-x-4n*u);
 const D5=up(Q*l*(X-x)*R**3n*S,B*B*x*144n*u**4n);
 const U4=up(cChi*D4,Q),U5=up(cChi*D5,Q),H=G-U4-U5;
 nn++;
 if(H>0n){pay++;gross+=G;cost4+=U4;cost5+=U5;net+=H;n4+=C4;minS=lo(minS,(D-X)*S/u);top=hi(top,D);}
}

 return [nn,pay,n4,gross,cost4,cost5,net];
};
const comp=complement(3n*Q),compF=complement(I),result=[sat,...comp,sat+comp.at(-1),final,...compF,final+compF.at(-1)].map(String);
console.log(JSON.stringify(out));console.log(JSON.stringify(r));console.log(JSON.stringify(result));

const xExact=[[2,4900,4900,"1699870950223828917635928"],[3,78085,64860,"752526357679802014064988"],[4,748920,429125,"100066196566510034079225"],[5,979636,589652,"55250704197212966799443"],[6,778311,220967,"17597873808443805026683"]];
const rExact=["2625312082475797737606267","217447375884728306669334","337977638905466305779658","124068102214447191260586","35316657965600549363082","714809774970242353072660","1785","27361","559836","7017684328309532020911812","3190316839771779206845457","3827367488537752814066355","6300","10048034111733211767931944","4000320025602048163853109","2859467857309554176624771","2704429101931116339127757","4023771987500759279453508"];
const resultExact=["4023771987500759279453508","186","186","54864","111994813230069275139616","2830305517135052109909","989818518170133074106","108174689194764089955601","4131946676695523369409109","2704429101931116339127757","186","186","54864","98007112115840397493158","2830305517135052109909","989818518170133074106","94186988080535212309143","2798616090011651551436900"];
if(JSON.stringify(out)!==JSON.stringify(xExact)||JSON.stringify(r)!==JSON.stringify(rExact)||JSON.stringify(result)!==JSON.stringify(resultExact))throw Error('directed complete-source correct ledger');
