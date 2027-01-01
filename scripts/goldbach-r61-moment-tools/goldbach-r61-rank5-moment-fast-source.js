'use strict';
return function rank5ProductMoment(E,g,v,S=10000,k=1){
 if(k!==0&&k!==1)throw Error('implemented k=0,1');
 if(!Number.isInteger(S)||S%2||!(0<=g&&g<v&&E.every(([x,c])=>Number.isInteger(x)&&x>=v&&[1,-1].includes(c))))throw Error('geometry');
 const B=BigInt,SS=B(S),H=B(S/2),Q=60n,degree=5*k+3;
 const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a, fac=n=>{let a=1n;for(let i=2;i<=n;i++)a*=B(i);return a};
 const D1=fac(4*(k+1)-1), LC=Array.from({length:degree+1},(_,i)=>B(i+1)).reduce((a,b)=>a/gcd(a,b)*b), D2=LC*Q**B(2*degree+2), D=D1*D2;
 const trim=p=>{while(p.length>1&&p.at(-1)===0n)p.pop();return p}, sum=(p,q)=>trim(Array.from({length:Math.max(p.length,q.length)},(_,i)=>(p[i]||0n)+(q[i]||0n))), scale=(p,n)=>p.map(x=>x*n), mul=(p,q)=>{const r=Array(p.length+q.length-1).fill(0n);p.forEach((x,i)=>q.forEach((y,j)=>r[i+j]+=x*y));return trim(r)}, pow=(p,n)=>{let q=[1n];for(let i=0;i<n;i++)q=mul(q,p);return q}, neg=p=>scale(p,-1n), sub=(p,q)=>sum(p,neg(q));
 const af=(s,c)=>[B(c),B(s)], eval2=(p,x)=>p[0]*Q*2n+(p[1]||0n)*x, mid=(l,u)=>l+u;
 const root=p=>{if(!p[1])return null;const n=-(p[0]||0n)*Q,d=p[1];if(n%d!==0n)throw Error('bad root denominator');return n/d};
 const splits=(polys)=>{let xs=[B(g)*Q,B(v)*Q];for(let p of polys){const x=root(p);if(x!==null&&x>xs[0]&&x<xs[1])xs.push(x)}return [...new Set(xs)].sort((a,b)=>a<b?-1:a>b?1:0)};
 const integ=(p,l,u,den)=>{if(D1%den)throw Error('bad inner denominator '+den);let out=0n;for(let i=0;i<p.length;i++){if(!p[i])continue;if(i>degree)throw Error('degree');const de=B(i+1)*Q**B(i+1);if(D2%de)throw Error('bad outer denom');out+=p[i]*(u**B(i+1)-l**B(i+1))*(D2/de)}return out*(D1/den)};
 const aw=k?[0n,1n]:[1n], bin=(n,r)=>fac(n)/(fac(r)*fac(n-r));
 function make(holes){
  let ends=[[1,0,1],...holes.map(([c,s])=>[0,c,s])];
  let lev=[new Map([['0,0,0',{s:0,c:0,o:0,p:[1n]}]])];
  for(let n=1;n<=3;n++){
   let m=new Map();
   for(let z of lev[n-1].values())for(let [s,c,h]of ends){
    if(z.c+c+(z.s+s+1)*g>=S)continue;
    for(let j=0;j<=k;j++){
     let o=z.o+j+1,key=[z.s+s,z.c+c,o].join(','),p=scale(mul(z.p,k&&j===0?af(s,c):[1n]),B(h)),r=m.get(key);
     if(r)r.p=sum(r.p,p);else m.set(key,{s:z.s+s,c:z.c+c,o,p})
    }
   }
   for(let [key,z]of m)if(z.p.every(x=>!x))m.delete(key);lev.push(m)
  }
  return lev
 }

 function prefixGroups(map){
  let inGroup=new Map;
  for(let C of map.values()){let key=C.s+','+C.o,a=inGroup.get(key);if(!a)inGroup.set(key,a=[]);a.push(C)}
  return [...inGroup.values()].map(A=>{
   A.sort((a,b)=>a.c-b.c);
   let E=Math.max(...A.map(x=>x.p.length)),P=Array.from({length:E},()=>Array.from({length:degree+2},()=>[0n]));
   for(let C of A)for(let e=0;e<E;e++){let t=C.p[e]||0n;for(let d=0;d<=degree+1;d++){let x=P[e][d];x.push(x.at(-1)+t*B(C.c)**B(d))}}
   return {s:A[0].s,o:A[0].o,cs:A.map(x=>B(x.c)),P,E}
  })
 }
 function query(C,e,qn,qd,p){let l=0,u=C.cs.length;while(l<u){let m=(l+u)>>1;if(C.cs[m]*qd<qn)l=m+1;else u=m}if(!l)return 0n;let z=0n;
 for(let j=0;j<p.length;j++){if(j>degree+1)throw Error('prefix degree');z+=p[j]*C.P[e][j][l]}return z}
 function aggregate(p,outer,C,K,L,l,u,den){
  if(D1%den)throw Error('denominator');if(L<0)throw Error('slope negative');
  let z=0n,K0=B(K),L0=B(L),base=[K0,-1n];
  for(let e=0;e<C.E;e++)for(let i=0;i<outer.length;i++){const a=outer[i];if(!a)continue;let d=i+e;if(d+p>degree)throw Error('outer degree');
   if(L===0){let v=query(C,e,K0,1n,pow(base,p)),D0=B(d+1)*Q**B(d+1);if(D2%D0)throw Error('zero slope denominator');z+=a*v*(u**B(d+1)-l**B(d+1))*(D2/D0);continue}
   for(let r=0;r<=d;r++){let w=p+r+1,poly=pow(base,d-r),low=Q*K0-L0*l,high=Q*K0-L0*u;
    let ql=query(C,e,low,Q,mul(poly,pow([low,-Q],w))),qu=query(C,e,high,Q,mul(poly,pow([high,-Q],w))),D0=L0**B(d+1)*B(w)*Q**B(w);
    if(D2%D0)throw Error('slope denom '+D0);
    z+=a*(r%2?-1n:1n)*bin(d,r)*(ql-qu)*(D2/D0)
   }
  }
  return z*(D1/den)
 }
 function pair(lev,prefix,r,theta_s,theta_c,all=false){let z=0n;
  for(let A of lev[r].values()){
   let x=af(theta_s-A.s,theta_c-A.c),ss=all?[B(g)*Q,B(v)*Q]:splits([x]),outer=mul(aw,A.p),m=A.o-1;
   for(let C of prefix[4-r]){let n=C.o-1;
    for(let i=0;i+1<ss.length;i++){let l=ss[i],u=ss[i+1];
     if(all||eval2(x,mid(l,u))<=0n)z+=aggregate(m+n+1,outer,C,S-A.c,1+A.s+C.s,l,u,fac(m+n+1));
     else for(let j=0;j<=m;j++)z+=aggregate(n+j+1,mul(outer,pow(x,m-j)),C,S-theta_c,1+theta_s+C.s,l,u,fac(m-j)*fac(n+j+1))
    }
   }
  }return z
 }
 function values(holes){let lev=make(holes),prefix=lev.map(prefixGroups),t=pair(lev,prefix,2,0,0,true),l1=4n*pair(lev,prefix,1,-1,S/2),l2=6n*pair(lev,prefix,2,0,S/2),giant=4n*pair(lev,prefix,1,0,S/2);return [t,l1,l2,giant]}
 let F=values([]),G=values(E),[T,L1,L2,giant]=F.map((x,i)=>x-G[i]),pos=3n*T-L2,negv=L1-giant;
 if(T<0n||L1<0n||L2<0n||giant<0n||pos<0n||negv<0n||giant>L1||pos>3n*T||L1>T||negv>T)throw Error('score geometry');
 return {T,L1,L2,giant,pos,neg:negv,den:24n*D*SS**B(5*k+4)}
}