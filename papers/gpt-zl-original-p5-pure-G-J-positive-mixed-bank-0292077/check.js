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
let gross=0n,cost4=0n,cost5=0n,net=0n,pay=0n,nn=0n,n4=0n,minS=10000000n,top=0n;
for(let x=50000n;x<198000n;x+=500n){
 const X=x+500n,D=lo(v(x),v(X))-30n,u=hi(172000n,1000n*up(500000n-x,2000n),1000n*up(X+100n,1000n));
 if(x+5n*u<=S+50n||x+u<=b+ep+50n||D-X<=2n*u+40n)continue;
 if(2n*X>=D||u<=X||X>=a||u>=b-ep)throw Error('outward marked tests');
 const A0=hi(0n,x+u-b-4n*ep),l=A0*A0;
 const G=I*f(D-X,u)*l*(X-x)*S/(Q*b*b*u*X);
 let D4=0n,C4=0n;
 for(let y=u;y<b+ep;y+=1500n){const Y=lo(b+ep,y+1500n);
  for(let z=y;z<b+ep;z+=1500n){const Z=lo(b+ep,z+1500n),w=hi(b+ep,z,S-X-Y-Z);
   const A=hi(0n,x+y+z-2n*b-6n*ep),p=hi(0n,l-A*A);
   if(!p)continue;
   D4+=up(Q*p*(X-x)*(Y-y)*(Z-z)*S,b*b*x*y*z*w);C4++;
 }}
 const R=hi(0n,S-x-4n*u);
 const D5=up(Q*l*(X-x)*R**3n*S,b*b*x*144n*u**4n);
 const U4=up(K*D4,1000n),U5=up(K*D5,1000n),H=G-U4-U5;
 nn++;
 if(H>0n){pay++;gross+=G;cost4+=U4;cost5+=U5;net+=H;n4+=C4;minS=lo(minS,(D-X)*S/u);top=hi(top,D);}
}
const receipt=[I2,I3,I4,I,c2,c3,c4,nn,pay,n4,minS,top,gross,cost4,cost5,net,2n*net].map(String);
console.log(JSON.stringify(receipt));

const exact=["1330452927549144923186929","344055437142393577755212","7563322233960271876090","1682071686925498772818231","2999","52934","51488","295","294","118998","2010580","597345","158431931412562164088635","9003252160066969841388","3389767386453667169856","146038911866041527077391","292077823732083054154782"];
if(JSON.stringify(receipt)!==JSON.stringify(exact))throw Error('directed actual composite bank');
