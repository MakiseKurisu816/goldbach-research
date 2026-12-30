// Actual low-positive receiver reprice for the same even cubic square.
const X=10n**24n, D=2000n, C=133n, N=66;
const up=(n,d)=>n<0n?n/d:(n+d-1n)/d;
const dn=(n,d)=>n>=0n?n/d:-up(-n,d);
const U=(n,d)=>up(n*X,d), L=(n,d)=>dn(n*X,d);
const mn=(...a)=>a.reduce((p,q)=>p<q?p:q),mx=(...a)=>a.reduce((p,q)=>p>q?p:q);
const check=(x,s)=>{if(!x)throw Error(s);};
function atanU(a,b,terms=N){
 let p=a,q=b,h=0n;
 for(let k=0;k<terms;k++){h+=up(2n*p*X,BigInt(2*k+1)*q);p*=a*a;q*=b*b;}
 return h+up(2n*p*b*b*X,BigInt(2*terms+1)*q*(b*b-a*a));
}
const ln2=atanU(1n,3n), LT=4096n, TAB=[];
for(let i=0n;i<=(LT+2n)/3n;i++)TAB.push(atanU(i,LT,13));
const logU=(n,d)=>{
 if(n<=d)return 0n;
 let k=0n;while(n>=2n*d){d*=2n;k++;}
 return k*ln2+TAB[Number(up((n-d)*LT,n+d))];
};
const K2=U(23n,18n)+up(4n*atanU(1n,7n),3n); // log(4/3)
const cf=C*X/D;
const gn=up(8n*(X-cf)*(X-cf),3n*X)
 +up(8n*(logU(D,6n*C)-4n*L(D-6n*C,6n*D)
                     +U(3n*(D*D-36n*C*C),72n*D*D)),3n) + U(4n,27n);
const dt=X/D;
let ext=0n,count=0n;
for(let i=0n;i<C;i++)for(let j=1n;j<=D/2n;j++){
 if(i>j+1n||i+3n*j>D)continue;
 const x=i*dt,y=j*dt,R=X/2n-(i+j+2n)*dt;
 check(R>0n,"fixed residual");
 const B=mn(up(X-x-y,2n),up((X-x)*(X-x),12n*y));
 let F;
 if(B<=y) F=up(B*mx(up(2n*X*X,R),up(2n*X*X,3n*y)),X);
 else F=mx(up(2n*B*X,R),U(2n,3n))+up(2n*logU(mn(B,up(R,3n)),y),3n);
 ext+=up(48n*F,D*D);
 count++;
}
const collar=U(48n,D*(D-4n))+up(16n*(logU(D,2n)+X/2n),D*D); // first y bin
ext+=collar;
const K4=gn+ext, Kp=K2+K4;
const i6=39215545509305544458882n, mnHigh=4855550452903214827165n,
 mpHigh=7809641990343157000000n, K6=2359747832439871761356016n,
 Khigh=7127027832377564935029696n;
const total=up(2n*(Kp*(i6+mnHigh)+mpHigh*(K6+Khigh)),X);
const threshold=24n*X-total;
check(K2<U(167n,100n)&&K4<U(66n,10n)&&total<U(90n,100n),"strict gain");
const out={count,K2,gn,ext,collar,K4,Kp,total,threshold};
const expected={count:77181n,K2:1661353874380152347696820n,gn:3948125366431369791986019n,ext:2612698771273455801592825n,collar:41655092283431470142n,K4:6560824137704825593578844n,Kp:8222178012084977941275664n,total:872897435547767574690480n,threshold:23127102564452232425309520n};
for(const k in expected)check(out[k]===expected[k],k);
console.log(JSON.stringify(out,(k,v)=>typeof v==="bigint"?String(v):v));