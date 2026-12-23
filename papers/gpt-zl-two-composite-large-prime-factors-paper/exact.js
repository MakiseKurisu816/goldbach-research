const Q=10n**24n, E=100000n, D=49980n, J=100n, step=50n;
const ceil=(a,b)=>(a+b-1n)/b, min=(a,b)=>a<b?a:b, max=(a,b)=>a>b?a:b;
const floor=(a,b)=>a>=0n?a/b:-ceil(-a,b);
const F=[1n];for(let i=1n;i<=10n;i++)F.push(i*F.at(-1));
function loglo(n,d){
  let ans=0n;for(let j=1n;j<=59n;j+=2n)ans+=2n*Q*n**j/(j*d**j);
  return ans;
}
function A4(T){
  let out=0n, boxes=0;
  for(let x=T;4n*x<E;x+=step)
    for(let y=x;x+3n*y<E;y+=step)
      for(let z=y;x+y+2n*z<E;z+=step){
        const v=max(z,E-x-y-z-3n*step);
        out+=ceil(Q*step**3n*E,x*y*z*v);
        boxes++;
      }
  return [out,boxes];
}
function A5(T){
  const r=5n,R=5,s=E-r*T,C=J*(E-(r-2n)*T);
  function vol(j){
    let z=0n;
    for(let a=0n;a<=r;a++){
      const u=J-a*j;if(u<=0)break;
      z+=(a%2n===0n?1n:-1n)*F[R]/(F[Number(a)]*F[Number(r-a)])*u**(r-1n);
    }
    return z;
  }
  let out=0n;
  for(let j=0n;j<J;j++){
    const y=T*J+s*j,Y=y+s,h=min(y*(C-y),Y*(C-Y)),v=vol(j+1n)-vol(j);
    out+=ceil(Q*v*s**(r-1n)*E*J**2n,J**(r-1n)*F[R]*F[R-1]*T**(r-2n)*h);
  }
  return out;
}
function P(T){return 12n*T**4n-24n*E*T**3n+14n*E**2n*T*T-2n*E**3n*T;}
for(const [T,symmetric] of [[17210n,false],[16940n,true]]){
  const [a4,boxes]=A4(T),a5=A5(T);
  const I=symmetric
    ? floor(Q*(P(E/2n)-P(T)),E**4n)+2n*loglo(E/2n-T,3n*E/2n-T)
    : 1348168n*Q/1000000n;
  const L=2n*E*I*loglo(D-2n*T,D)/(D*Q);
  const U=ceil(3578n*(a4+a5),1000n);
  const X=L-3248120064534775706549911n-U;
  console.log([T,boxes,a4,a5,I,L,U,X].map(String));
}
