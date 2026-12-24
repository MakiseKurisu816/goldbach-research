const S=1000000n,Q=10n**24n,b=249980n,ep=5n,a=200100n,K=4003n;
const lo=(x,y)=>x<y?x:y,hi=(...xs)=>xs.reduce((x,y)=>x>y?x:y),up=(n,d)=>(n+d-1n)/d;
const chiu=x=>x<=b-ep?b-x:x>=b+ep?0n:hi(0n,b-x)+ep;
const sc=(...xs)=>hi(0n,b-xs.reduce((s,x)=>s+chiu(x),0n))**2n;

const suffix=[];
let I2=0n,I3=0n,I4=0n,n2=0n,n3=0n,n4source=0n;
const D0=499640n;
for(let x=200000n;x>=125500n;x-=500n){const X=lo(a,x+500n);
 I2+=Q*sc(x,500000n)*(X-x)*S/(b*b*X*(S-x));n2++;
 for(let y=X;X+2n*(y+1000n)<=S;y+=1000n){const Y=y+1000n,z=S-X-Y,Z=S-x-y;
   I3+=Q*sc(x,y,z)*(X-x)*(Y-y)*S/(b*b*X*Y*Z);n3++;
 }
 for(let y=X;X+3n*(y+1500n)<=S;y+=1500n){const Y=y+1500n;
  for(let z=Y;X+Y+2n*(z+1500n)<=S;z+=1500n){const Z=z+1500n,w=S-X-Y-Z,W=S-x-y-z;
   I4+=Q*sc(x,y,z,w)*(X-x)*(Y-y)*(Z-z)*S/(b*b*X*Y*Z*W);n4source++;
 }}
 const rho=x-100n,d=hi(0n,D0-3n*rho);
 const K0=up(2n*Q*S,D0)+up(2n*Q*S*d*d,rho*D0*(D0-rho));
 suffix.push([x,I2+I3+I4,K0]);
}
const v=x=>lo((S+x)/2n,lo((32n*S-34n*x)/39n,890625n-up(3n*x,2n)));
function f(d,u){
 if(d<=2n*u)return 0n;
 if(d>4n*u)throw Error('not in the exact linear lower branch');
 const n=d-2n*u;
 let z=0n;
 for(let j=1n;j<16n;j+=2n)z+=4n*u*Q*n**j/(d**(j+1n)*j);
 return z;
}

let gross=0n,cost=0n,net=0n,pay=0n,nn=0n,n4=0n,minS=10000000n,top=0n,smin=S,smax=0n;
for(let x=50000n;x<198000n;x+=500n){
 const X=x+500n,D=lo(v(x),v(X))-30n,u=hi(172000n,1000n*up(500000n-x,2000n),1000n*up(X+100n,1000n));
 if(x+5n*u<=S+50n||x+u<=b+ep+50n||D-X<=2n*u+40n)continue;
 if(2n*X>=D||u<=X||X>=a||u>=b-ep)throw Error('outward marked tests');
 const A0=hi(0n,x+u-b-4n*ep),l=A0*A0;
 const g=f(D-X,u)*l*(X-x)*S, den=Q*b*b*u*X;
 let D4=0n,C4=0n;
 for(let y=u;y<b+ep;y+=1500n){const Y=lo(b+ep,y+1500n);
  for(let z=y;z<b+ep;z+=1500n){const Z=lo(b+ep,z+1500n),w=hi(b+ep,z,S-X-Y-Z);
   const A=hi(0n,x+y+z-2n*b-6n*ep),p=hi(0n,l-A*A);
   if(!p)continue;
   D4+=up(Q*p*(X-x)*(Y-y)*(Z-z)*S,b*b*x*y*z*w);C4++;
 }}
 const R=hi(0n,S-x-4n*u);
 const D5=up(Q*l*(X-x)*R**3n*S,b*b*x*144n*u**4n);

 let H=0n,G0=0n,U0=0n,x0=0n;
 for(const [xs,IL,K0] of suffix){if(xs<=X)continue;
  const gg=IL*g/den,uu=up(K0*(D4+D5),Q);
  if(gg-uu>H){H=gg-uu;G0=gg;U0=uu;x0=xs;}
 }
 nn++;if(H>0n){pay++;gross+=G0;cost+=U0;net+=H;n4+=C4;
  minS=lo(minS,(D-X)*S/u);top=hi(top,D);smin=lo(smin,x0);smax=hi(smax,x0);}
}
const both=2n*net, upperCombined=386281935149250345089707n+both;
const receipt=[I2,I3,I4,I2+I3+I4,n2,n3,n4source,suffix.length,nn,pay,n4,minS,top,smin,smax,gross,cost,net,both,upperCombined].map(String);
console.log(JSON.stringify(receipt));

const exact=["231950211003307255540880","260794380623183873252569","37549081513348317449155","530293673139839446242604","150","38213","697172","150","295","272","110316","2105422","592720","125500","186500","32243084456451121330362","12518411473135524668681","19724672983315596661681","39449345966631193323362","425731281115881538413069"];
if(JSON.stringify(receipt)!==JSON.stringify(exact))throw Error('directed actual ordered both-outside bank');
