"use strict";
const M=100000n,m=Number(M),S=10n**16n,b=4800,a=15733,dh=20;
const ce=(n,d)=>(n+d-1n)/d,mn=(a,b)=>a<b?a:b,mx=(a,b)=>a>b?a:b;
const C=[new BigUint64Array(m/2+1),new BigUint64Array(m/2+1)];
for(let t=0;t<=m/2;t++){const q=M-2n*BigInt(t),v=S*q**3n*(5n*M*M-3n*q*q),den=2n*M**5n;C[0][t]=v/den;C[1][t]=ce(v,den);}
const c=(i,t)=>t>=m/2?0n:C[i][t];
function raw(floor){
 const lo=[null,new BigUint64Array(m)],hi=[null,new BigUint64Array(m)],ed=[null,[S,S]];
 for(let i=floor;i<m;i++){lo[1][i]=S*M/BigInt(i+1);hi[1][i]=ce(S*M,BigInt(i));}
 for(let j=2;j<=6;j++){let l=0n,u=0n;lo[j]=new BigUint64Array(m);hi[j]=new BigUint64Array(m);
  for(let t=floor;t<m;t++){u+=hi[j-1][t-floor];if(t>=j*floor){const v=l/BigInt(t+1),w=ce(u,BigInt(t));lo[j][t]=v;hi[j][t]=w;if(hi[j][t]!==w)throw Error("g over");}l+=lo[j-1][t-floor];}
  ed.push([l/M,ce(u,M)]);
 }
 const R=[null,null];
 for(let r=2;r<=6;r++){let l=-ed[r][1],u=-ed[r][0];
  for(let j=1;j<r;j++){let p=0n,q=0n;for(let t=j*floor;t<m/2;t++){const z=m-t-1;if(z<(r-j)*floor)break;p+=c(0,t+1)*lo[j][t]*lo[r-j][z];q+=c(1,t)*hi[j][t]*hi[r-j][z];}p/=M*S*S;q=ce(q,M*S*S);if(j%2){l+=p;u+=q;}else{l-=q;u-=p;}}
  R.push([l,u]);
 }
 return {lo,hi,R};
}
const B=raw(b).R;
function one(floor,H){
 const {lo,hi,R}=raw(floor);
 const ll=[null],hu=[null];
 for(let j=1;j<=5;j++){
  ll[j]=[lo[j]];hu[j]=[hi[j]];
  for(let k=1;k<=6;k++){
   const shift=1<<(k-1),x=new BigUint64Array(m),y=new BigUint64Array(m),p=ll[j][k-1],q=hu[j][k-1];
   for(let i=0;i<m;i++){const l=i+shift<m?i+shift:m-1;x[i]=mn(p[i],p[l]);y[i]=mx(q[i],q[l]);}
   ll[j].push(x);hu[j].push(y);
  }
 }
 const lev=Array(2*H+1).fill(0);for(let i=2;i<lev.length;i++)lev[i]=lev[i>>1]+1;
 function g(j,l,u){if(l<0)l=0;if(u>m)u=m;if(l>=u)return [0n,0n];const h=lev[u-l],n=1<<h;return [mn(ll[j][h][l],ll[j][h][u-n]),mx(hu[j][h][l],hu[j][h][u-n])];}
 const V=[null,null];
 for(let r=2;r<=6;r++){
  const k=r-1;let unL=0n,unU=0n;const jl=Array(k).fill(0n),ju=Array(k).fill(0n);
  for(let x=b;x<floor;x+=H){
   const X=Math.min(x+H,floor),w=BigInt(X-x),[g0,g1]=g(k,m-X,m-x);
   unL+=w*(S-c(1,x))*g0/BigInt(X);unU+=ce(w*(S-c(0,X))*g1,BigInt(x));
   for(let j=1;j<k;j++){
    for(let t=j*floor;t<m/2&&t<m-x-(k-j)*floor;t+=H){
     const T=Math.min(t+H,m/2),v=BigInt(T-t);
     const [b0,b1]=g(j,t,T),[d0,d1]=g(k-j,m-X-T,m-x-t);
     if(d1===0n)continue;
     let loC,hiC;
     if(floor===a){loC=mx(0n,c(0,T)-c(1,T+x));hiC=mx(0n,c(1,t)-c(0,t+X));}
     else{loC=mx(0n,c(0,T)-c(1,t+x));hiC=mx(0n,c(1,t)-c(0,T+X));}
     jl[j]+=w*v*b0*d0*loC/BigInt(X);
     ju[j]+=ce(w*v*b1*d1*hiC,BigInt(x));
    }
   }
  }
  let l=-ce(unU,S),u=-(unL/S);
  for(let j=1;j<k;j++){const p=jl[j]/(M*S*S),q=ce(ju[j],M*S*S);if(j%2){l+=p;u+=q;}else{l-=q;u-=p;}}
  V.push([l,u]);
 }
 const mass=R.map((r,j)=>j<3?null:[mx(0n,B[j][0]-r[1]-V[j][1]),B[j][1]-r[0]-V[j][0]]);
 return {floor,mass,V};
}
const out=one(a,dh);
const expected=['1092630657027750,1153078892322717','3483963548013228,3547540235612402','2857513548245763,2896520323981956','586625294038947,607215731909991'];
for(let r=3;r<=6;r++)if(out.mass[r].map(String).join(',')!==expected[r-3])throw Error('rank mass '+r);
console.log(JSON.stringify({scale:S,out},(_k,v)=>typeof v==="bigint"?String(v):v));
