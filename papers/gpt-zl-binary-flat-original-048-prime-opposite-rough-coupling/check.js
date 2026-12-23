"use strict";
const text=x=>console.log(JSON.stringify(x));

const T=10n**25n,E=1000000n,J=20000n,jn=Number(J),Th=499650n,K=999000n,a=157330n,end=200000n;
const min=(...q)=>q.reduce((a,b)=>a<b?a:b),max=(...q)=>q.reduce((a,b)=>a>b?a:b);
function fl(a,b){return a>=0n?a/b:-((-a+b-1n)/b);}
function ce(a,b){return -fl(-a,b);}
const Rl=[],Ru=[],Sl=[0n],Su=[0n],Bl=[],Bu=[],Ol=[],Ou=[];
const pad=ce(T,4n*J**3n),cv=ce(3n*T,8n*J**2n);
for(let i=0;i<=15*jn;i++){const z=BigInt(i);
 Ru[i]=i<=jn?T:ce(Su[i]-Su[i-jn],z);
 Rl[i]=i<=jn?T:max(0n,fl(Sl[i]-Sl[i-jn+1],z-1n));
 Su[i+1]=Su[i]+Ru[i];Sl[i+1]=Sl[i]+Rl[i];
 Bu[i]=i<=2*jn?T:Bu[i-1]+ce(Bu[i-jn-1],2n*(z-J-1n))+ce(Bu[i-jn],2n*(z-J))+pad;
 Bl[i]=i<=2*jn?T:Bl[i-1]+fl(Bl[i-jn-1],2n*(z-J-1n))+fl(Bl[i-jn],2n*(z-J))-pad;
 if(i>=jn){Ol[i]=fl(J*Bl[i],z);Ou[i]=ce(J*Bu[i],z);}
}
function rr(L,U,d){return [fl(Rl[Number(ce((U-d)*J,d))]*d,U),ce(Ru[Number(fl((L-d)*J,d))]*d,L)];}
function oo(L,U,d){
 let x=Number(fl(L*J,d)),y=Number(ce(U*J,d)),l=Ol[x],u=Ou[x];
 for(let i=x+1;i<=y;i++){if(Ol[i]<l)l=Ol[i];if(Ou[i]>u)u=Ou[i];}
 return [l-cv,u+cv];
}
const mul=(a,b)=>{const p=a.flatMap(x=>b.map(y=>x*y));return [fl(min(...p),T),ce(max(...p),T)];};
const sum=(a,b)=>[a[0]+b[0],a[1]+b[1]], sub=(a,b)=>[a[0]-b[1],a[1]-b[0]];
const p2=a=>mul(a,a);
const int=(a,n,d)=>[fl(a[0]*n,d),ce(a[1]*n,d)];
const c=[56145948356687n*T/10n**14n,56145948356690n*T/10n**14n],c2=p2(c);
const h2=x=>2n*E**5n-(5n*(E-2n*x)**3n*E**2n-3n*(E-2n*x)**5n);
const g=(l,u,d)=>sub(sub(p2(oo(l,u,d)),p2(rr(l,u,d))),c2);
const w=(l,u,d)=>{const o=oo(l,u,d),r=rr(l,u,d);return int(mul(r,sum(o,r)),2n,1n);};


const A=48000n,U=249825n,th=499640n,step=80n;
const fro=oo(th,th,A),rro=rr(th,th,A);
const P0=fl(max(0n,fro[0]-rro[1])*E,A);
const vv=(x,X)=>min((E+x)/2n,(32n*E-34n*X)/39n,57n*E/64n-ce(3n*X,2n))-100n;
let D=0n,count=0n,margin=E,minS=10n**50n,maxS=0n;
for(let x=A;x<U;x+=step){
 const X=min(U,x+step),d=vv(x,X),B=d-X;
 if(d<499650n||d>=600000n||d<=2n*X+100n||B<x)throw Error('physical WZS one marked upper');
 const s=fl(B*E,x);
 const o=oo(B,B,x),r=rr(B,B,x);
 const tar=o[1]+r[1];
 D+=ce(tar*E*(X-x),x*x);count++;
 margin=min(margin,d-2n*X);minS=min(minS,s);maxS=max(maxS,s);
}

const c3=1000000n,step3=40n,P3=10n**26n;
function logU(n,d){
 const a=n-d,b=n+d,K=12n; if(a<0n||b<=a)throw Error("atanh");
 let S=0n; for(let j=0n;j<K;j++){const k=2n*j+1n;S+=ce(2n*P3*a**k,k*b**k);}
 const k=2n*K+1n;return S+ce(2n*P3*a**k,k*b**(k-2n)*(b*b-a*a));
}
let I3=0n,n3=0n;
for(let x=U;3n*x<E;x+=step3){
 const X=min(x+step3,ce(E,3n));
 I3+=ce(T*logU(E-2n*x,x)*(X-x)*E,P3*x*(E-x));n3++;
}
const I4=ce(T*(E-4n*U)**3n*E,144n*U**4n);
const prop=3391366285n,price=ce(prop*(I3+I4),1000000000n);
const remain=P0-D-price;
const H=30n*U**2n*E**3n-100n*U**3n*E**2n+120n*U**4n*E-48n*U**5n;
const W=fl(remain*H,E**5n);
const high=1148191267529498056734730n+213219415030n-7455930709462510071683806n-2860722120617553838997n;
const PAup=10035194212820027139494060n;
const r2=P0-D-PAup-high;
const out=[P0,D,P0-D,count,margin,minS,maxS,I3,I4,n3,price,remain,W,high,r2].map(String);
if(out.join(',')!=='116970725373111853685680583,108601229379112210695705312,8369495993999642989975271,2523,16137,1064870,9912916,1479425342147184508589879,6114881476548723,2088,5017273247270353926444366,3352222746729289063530905,2460137887712350550025470,-6310600164053416349373043,4644901945233032199854254')throw Error('prime-opposite true rough calibration');
text(out);
