const S=1000000n,Q=10n**24n,b=249980n,ep=5n,a=200100n,K=4003n;
const lo=(x,y)=>x<y?x:y,hi=(...xs)=>xs.reduce((x,y)=>x>y?x:y),up=(n,d)=>(n+d-1n)/d;
const chiu=x=>x<=b-ep?b-x:x>=b+ep?0n:hi(0n,b-x)+ep;
const sc=(...xs)=>hi(0n,b-xs.reduce((s,x)=>s+chiu(x),0n))**2n;
let I2=0n,I3=0n,I4=0n,c2=0n,c3=0n,c4=0n;
for(let x=a;x<500000n;x+=100n){
 const X=lo(500000n,x+100n),Y=S-x;
 I2+=Q*sc(x,500000n)*(X-x)*S/(b*b*X*Y);c2++;
}
for(let x=a;3n*x<S;x+=500n){const X=x+500n;
 for(let y=X;X+2n*(y+500n)<=S;y+=500n){const Y=y+500n,z=S-X-Y,Z=S-x-y;
 I3+=Q*sc(x,y,z)*(X-x)*(Y-y)*S/(b*b*X*Y*Z);c3++;
 }}
for(let x=a;4n*x<S;x+=1000n){const X=x+1000n;
 for(let y=X;X+3n*(y+1000n)<=S;y+=1000n){const Y=y+1000n;
  for(let z=Y;X+Y+2n*(z+1000n)<=S;z+=1000n){const Z=z+1000n,w=S-X-Y-Z,W=S-x-y-z;
   I4+=Q*sc(x,y,z,w)*(X-x)*(Y-y)*(Z-z)*S/(b*b*X*Y*Z*W);c4++;
 }}}
const I=I2+I3+I4;
const v=x=>lo((S+x)/2n,lo((32n*S-34n*x)/39n,890625n-up(3n*x,2n)));
function f(d,u){
 if(d<=2n*u)return 0n;
 if(d>4n*u)throw Error('not in the exact linear lower branch');
 const n=d-2n*u;
 let z=0n;
 for(let j=1n;j<16n;j+=2n)z+=4n*u*Q*n**j/(d**(j+1n)*j);
 return z;
}

const chiLo=x=>hi(0n,b-x);
const su=(...xs)=>hi(0n,b-xs.reduce((s,x)=>s+chiLo(x),0n))**2n;
let U2=0n,U3=0n,U4=0n,nu2=0,nu3=0,nu4=0;
const ms=[630n,635n,640n,645n,650n],E2=ms.map(()=>0n),E3=ms.map(()=>0n),E4=ms.map(()=>0n);
function defect(out,score,numer,denom){for(let i=0;i<ms.length;i++){
 const v=ms[i]*b*b-1000n*score;
 if(v>0n)out[i]+=up(Q*v*numer,1000n*b*b*denom);
}}
for(let x=a;x<500000n;x+=100n){const X=lo(500000n,x+100n),y=S-X;U2+=up(Q*su(X,S-x)*(X-x)*S,b*b*x*y);defect(E2,sc(x,y),(X-x)*S,x*y);nu2++;}
for(let x=a;3n*x<S;x+=500n){const X=lo(up(S,3n),x+500n);
 for(let y=x;x+2n*y<S;y+=500n){const Y=lo(up(S-x,2n),y+500n),z=hi(y,S-X-Y),Z=S-x-y;
 U3+=up(Q*su(X,Y,Z)*(X-x)*(Y-y)*S,b*b*x*y*z);defect(E3,sc(x,y,z),(X-x)*(Y-y)*S,x*y*z);nu3++;}}
for(let x=a;4n*x<S;x+=500n){const X=lo(S/4n,x+500n);
 for(let y=x;x+3n*y<S;y+=500n){const Y=lo(up(S-x,3n),y+500n);
  for(let z=y;x+y+2n*z<S;z+=500n){const Z=lo(up(S-x-y,2n),z+500n),w=hi(z,S-X-Y-Z),W=S-x-y-z;
   U4+=up(Q*su(X,Y,Z,W)*(X-x)*(Y-y)*(Z-z)*S,b*b*x*y*z*w);defect(E4,sc(x,y,z,w),(X-x)*(Y-y)*(Z-z)*S,x*y*z*w);nu4++;}}}
const IU=U2+U3+U4,a0=124910n,D0=499640n;
if(D0!==4n*a0)throw Error('head formula');
function f4(){let m=0n;for(let j=1n;j<40n;j+=2n)m+=Q/(2n**j*j);return m;}
function F(d,u){if(d<=u||d>5n*u)throw Error('bad exact upper branch');const f0=up(2n*u*Q,d);return d<=3n*u?f0:f0+up(2n*Q*(d-3n*u)**2n,d*(d-u));}
const root=I*f4()*S/(Q*a0);
let harm=0n,nch=0n;
for(let x=a0;x<a;x+=10n){
 const X=lo(a,x+10n),D=lo(v(x),v(X))-30n;
 if(2n*X>=D)throw Error('true first mark square test');
 harm+=up(F(D-X,X)*(X-x)*S,x*x);nch++;
}
const debit=up(IU*harm,Q),net=root-debit,pUpper=3391366285000000000000000n;
const R=(3n*a-2n*b)**2n,md=R*Q/(b*b);
const answer=R*(net-pUpper)/(b*b),both=292077823732083054154782n+answer;
const rec=[U2,U3,U4,IU,nu2,nu3,nu4,root,harm,nch,debit,net,pUpper,R,md,answer,both].map(String);
console.log(JSON.stringify(rec));

const ranked=ms.map((m,i)=>[m,E2[i],E3[i],E4[i],
 up(K*(E2[i]+E3[i]+E4[i]),1000n),m*(net-pUpper)/1000n-up(K*(E2[i]+E3[i]+E4[i]),1000n)]);
console.log(JSON.stringify(ranked.map(v=>v.map(String))));
const w=ranked.find(row=>row[0]===640n), combined=292077823732083054154782n+w[5];
console.log(JSON.stringify([w[5],combined].map(String)));

const expected=["1331278492154386187845744","350609441743930685428966","8664565257783393329558","1690552499156100266604268","2999","53600","457878","7397104417888885143945051","2267290351472467987740574","7519","3832973369994293714706466","3564131047894591429238585","3391366285000000000000000","10068115600","161115627069191057326349","27835103109222209644013","319912926841305263798795"];
const final=["640","0","2491253329285495661621","1597014678551432586635","16365336835371223777769","94204111417167290934925"];
if(JSON.stringify(rec)!==JSON.stringify(expected)||JSON.stringify(w.map(String))!==JSON.stringify(final)||combined!==386281935149250345089707n)throw Error('actual F square with true rank debts');
