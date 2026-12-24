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


const b=48000n,h=200n;
const C=x=>{if(x>=E/2n)return 0n; const q=E-2n*x;return 5n*q**3n*E**2n-3n*q**5n;}; const F=2n*E**5n;
let v1l=0n,v1u=0n,negL=0n,negU=0n,posL=0n,posU=0n;
for(let x=b;x<a;x+=h){
 const X=min(a,x+h);
 const o=oo(E-X,E-x,a);
 negL+=fl((F-C(x))*o[0]*(X-x)*E,F*X*a);
 negU+=ce((F-C(X))*o[1]*(X-x)*E,F*x*a);
 for(let t=a;t<E/2n;t+=h){
  const U=min(t+h,E/2n);
  const r=rr(t,U,a),om=oo(E-X-U,E-x-t,a);
  const wl=max(0n,C(U)-C(U+x)),wu=C(t)-C(t+X);
  posL+=fl(wl*r[0]*om[0]*(X-x)*(U-t)*E,F*T*X*a*a);
  posU+=ce(wu*r[1]*om[1]*(X-x)*(U-t)*E,F*T*x*a*a);
 }
}
v1l=posL-negU;v1u=posU-negL;
const D2L=-9852783322927378n*10n**9n+16628734112050492n*10n**9n-v1u;
const D2U=-9842173994382605n*10n**9n+16629086247099692n*10n**9n-v1l;
const ans=[negL,negU,posL,posU,v1l,v1u,D2L,D2U].join(",");if(ans!=="8111566597088045278883339,8154827068544654895504361,6780884241876832940973223,6823262528814717607361346,-1373942826667821954531138,-1288304068273327671521993,8064254857396441671521993,8160855079384908954531138")throw Error(ans);console.log(ans);
