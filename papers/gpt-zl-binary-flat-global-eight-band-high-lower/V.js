const E=1000000n,Q=10n**24n,a=157330n,D=598000n,H=10000n,eps=10n,S=20000n,N=Number(12n*S),min=(...v)=>v.reduce((a,b)=>a<b?a:b),max=(...v)=>v.reduce((a,b)=>a>b?a:b),ce=(a,b)=>(a+b-1n)/b;
const vl=Array(N+1).fill(Q),vu=Array(N+1).fill(Q),rl=Array(N+1).fill(Q),ru=Array(N+1).fill(Q);
for(let i=Number(S+1n);i<=N;i++){const k=BigInt(i),j=k-S;rl[i]=max(0n,rl[i-1]-ce(ru[i-1-Number(S)],k-1n));ru[i]=ru[i-1]-rl[i-Number(S)]/k;
 if(i>Number(2n*S)){vl[i]=vl[i-1]+vl[i-1-Number(S)]/j;vu[i]=vu[i-1]+ce(vu[i-Number(S)],j-1n);}}
const C=x=>{let t=E-2n*x;return 5n*t**3n*E**2n-3n*t**5n},poly=2n*E**5n;
const v=x=>min((E+x)/2n,(32n*E-34n*x)/39n,890625n-ce(3n*x,2n));
const vv=(x,X)=>min(v(x),v(X));const vup=(x,X)=>min(ce(E+X,2n),ce(32n*E-34n*x,39n),890625n-3n*x/2n);const pairL=(x,X,y,Y)=>max(vv(x,X),vv(x+y,X+Y))-eps;const pairU=(x,X,y,Y)=>max(vup(x,X),vup(x+y,X+Y))-eps;
const w=(X,Y,Z)=>{const v=min((66n*E-34n*Z)/107n,(153n*E-96n*Z)/256n,E-2n*Y);return 2n*v>E+X?v:0n;};
const act=(a,b)=>a>b?a:0n;
const safe=(a,b)=>min(D,a)-eps>b?a:0n;const T3=(x,X,y,Y,z,Z)=>min(D,max(vv(x,X),vv(y,Y),vv(x+y,X+Y),vv(x+y+z,X+Y+Z),w(X,Y,Z),w(X,Z,Y),safe(vv(x+z,X+Z),X+2n*Y+Z),safe(vv(y+z,Y+Z),2n*X+Y+Z)))-eps;
const fac=n=>{let f=1n;for(let i=2n;i<=n;i++)f*=i;return f;};
function gap(n,d){const s=S*n/d;
 if(s<=S)return 10n*Q;
 if(s>=12n*S)return ce(288n*Q*d*d,fac(11n)*n*n);
 return ce(2n*S*ru[Number(s-S)],s);}
function fu(n,d){const s=ce(S*n,d);if(s<=2n*S)return 0n;if(s>12n*S)return null;return ce(S*(vu[Number(s)]-rl[Number(s-S)]),s);}
function fl(n,d){const s=S*n/d;if(s<=2n*S)return 0n;if(s>12n*S)return null;return max(0n,S*(vl[Number(s)]-ru[Number(s-S)])/s);}
function Fu(n,d){const s=S*n/d;if(s<=S||s>12n*S)return null;return ce(S*(vu[Number(s)]+ru[Number(s-S)]),s);}
function Fl(n,d){const s=ce(S*n,d);if(s<=S||s>12n*S)return null;return S*(vl[Number(s)]+rl[Number(s-S)])/s;}

let loss=0n,gain=0n,num=0n,num3=0n, chosen2=0n, winnerDiff=0n, f4=0n,c4=0n;
const GS=300n,GZ=1000n;
for(let x=H;x<a;x+=GS){const X=min(a,x+GS);
 for(let y=H;y<X;y+=GS){
  const Y=min(X,y+GS),lo=[vv(x,X)-eps,pairL(x,X,y,Y)],up=[vup(x,X)-eps,pairU(x,X,y,Y)];
  const fupper=fu(D-x-y,y);
  const losses=[],gs=[0n,0n];let cn=[0n,0n];
  for(let b=0;b<2;b++){
    const lower=fl(lo[b]-X-Y,Y);let q=gap(lo[b]-X-Y,Y);
    if(fupper!==null&&lower!==null)q=min(q,max(0n,fupper-lower));
    losses[b]=ce(q*E*(X-x)*(Y-y),(x===y?2n:1n)*x*y*y);
  }
  if(y<x&&(lo[0]>X+3n*Y||lo[1]>X+3n*Y)){
   for(let z=H;z<y;z+=GZ){
    const Z=min(y,z+GZ),T=T3(x,X,y,Y,z,Z);
    if(T<=min(...up))continue;
    const fresh=Fu(T-X-Y-Z,Z);
    if(fresh===null)continue;
    for(let b=0;b<2;b++){
     if(T<=up[b]||lo[b]<=X+3n*Y)continue;
     const old=Fl(up[b]-x-y-z,z);
     if(old!==null&&old>fresh){
      gs[b]+=(old-fresh)*E*(X-x)*(Y-y)*(Z-z)/(X*Y*Z*Z);
      cn[b]++;}}
   }}
  const b=gs[0]-losses[0]>gs[1]-losses[1]?0:1;
  loss+=losses[b];gain+=gs[b];num++;num3+=cn[b];chosen2+=BigInt(b);
  
  winnerDiff+=(gs[b]-losses[b])-(gs[1]-losses[1]);
  if(x>=105000n && y>=65000n && y<x && lo[b]>X+3n*Y){
   for(let z=55000n;z<min(y,120000n);z+=GZ){
    // Match original third grid (H=10000 and GZ=1000), with literal same last box.
    const Z=min(y,z+GZ),T=T3(x,X,y,Y,z,Z);
    let cap=up[b];
    if(T>up[b]){
     const fresh=Fu(T-X-Y-Z,Z),old=Fl(up[b]-x-y-z,z);
     if(fresh!==null&&old!==null&&old>fresh)cap=T;
    }
    for(let r=36000n;r<min(z,90000n);r+=2000n){
     const R=min(z,r+2000n),T4=vv(x+r,X+R)-eps;
     if(T4<=cap||T4<=max(2n*X,X+2n*Y,X+Y+2n*Z,X+Y+Z+3n*R,X+R+2n*Y,X+R+Y+2n*Z))continue;
     const higher=fl(T4-X-Y-Z-R,R);
     const defaultF=fu(cap-x-y-z-r,r);
     if(higher===null||defaultF===null||higher<=defaultF)continue;
     f4+=(higher-defaultF)*E*(X-x)*(Y-y)*(Z-z)*(R-r)/(X*Y*Z*R*R);c4++;
    }
   }
  }
 }}
console.log(["candidates",chosen2.toString(),winnerDiff.toString(),c4.toString(),f4.toString()]);
const base=E*fl(D,a)/a,tail=ce(100n*Q,fac(25n)),Vlow=base-loss-tail+gain+f4;

console.log([base,loss,tail,gain,f4,Vlow].map(String));
