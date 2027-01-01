// Pure ECMAScript; exact rational directed certificate.
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a<0n?-a:a;};
const F=(p,q=1n)=>{p=BigInt(p);q=BigInt(q);if(q<0n){p=-p;q=-q}if(!q)throw Error('zero');const g=gcd(p,q);return [p/g,q/g]};
const A=(x,y)=>F(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),S=(x,y)=>A(x,F(-y[0],y[1])),M=(x,y)=>F(x[0]*y[0],x[1]*y[1]),D=(x,y)=>M(x,F(y[1],y[0])),P=(x,n)=>F(x[0]**BigInt(n),x[1]**BigInt(n));
const sum=(a)=>a.reduce(A,F(0)), binom=(n,k)=>{let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x};
const logpos=(x,n=40)=>{let z=D(S(x,F(1)),A(x,F(1))), sl=F(0);for(let i=0;i<n;i++)sl=A(sl,D(M(F(2),P(z,2*i+1)),F(2*i+1)));return [sl,A(sl,D(M(F(2),P(z,2*n+1)),M(F(2*n+1),S(F(1),P(z,2)))))]};
const [,l2hi]=logpos(F(2)), aa=F(1,3), cc=F(1,2), K=F(678273257,200000000);
function lower(b){let iup=F(0),kup=F(0),fac=1n,co=[F(0)];for(let n=1;n<=9;n++){fac*=BigInt(n);let coeff=M(F(n%2?1n:-1n,fac),P(b,n));co.push(coeff);iup=A(iup,M(coeff,D(P(aa,n),F(n))));kup=A(kup,M(coeff,P(cc,n)))}
let J=F(0);for(let i=1;i<=9;i++)for(let j=1;j<=9;j++){let integ=F(0);for(let k=0;k<j;k++)integ=A(integ,M(F((k%2?-1n:1n)*binom(j-1,k),i+k),S(P(cc,i+k),P(aa,i+k))));J=A(J,M(M(co[i],co[j]),integ))}
let pol=[F(0),F(0),F(0),F(0)];let H=[S(M(F(2),cc),M(D(b,F(2)),P(cc,2))),S(M(b,cc),F(2)),M(F(-1,2),b)],U=[F(2),M(F(-1,2),b)];for(let i=0;i<H.length;i++)for(let j=0;j<U.length;j++)pol[i+j]=A(pol[i+j],M(H[i],U[j]));let gain=M(P(b,2),sum(pol.map((v,i)=>M(v,D(P(aa,i+1),F(i+1))))));return A(S(F(2),sum([M(b,A(F(1,2),M(F(2,3),l2hi))),M(F(5,18),P(b,2)),kup,M(A(F(2),b),iup),D(M(K,J),b)])),gain)}
const scale=10n**18n;for(let [a,d] of [[78,100],[785,1000],[788,1000]]){let f=lower(F(a,d));if(f[0]<=0n)throw Error('nonpositive endpoint');console.log(a+'/'+d+' '+String(f[0]*scale/f[1]));}