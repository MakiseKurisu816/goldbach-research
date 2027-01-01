// Directed rational certificate, pure ECMAScript. Standalone, no external libraries.
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a<0n?-a:a;};
const F=(p,q=1n)=>{p=BigInt(p);q=BigInt(q);if(q<0n){p=-p;q=-q}if(!q)throw Error('zero');const g=gcd(p,q);return [p/g,q/g]};
const A=(x,y)=>F(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),S=(x,y)=>A(x,F(-y[0],y[1])),M=(x,y)=>F(x[0]*y[0],x[1]*y[1]),D=(x,y)=>M(x,F(y[1],y[0])),P=(x,n)=>F(x[0]**BigInt(n),x[1]**BigInt(n));
const lo=(x,y)=>x[0]*y[1]<=y[0]*x[1],sum=(a)=>a.reduce(A,F(0));
const logpos=(x,n=40)=>{let z=D(S(x,F(1)),A(x,F(1))), sl=F(0);
for(let i=0;i<n;i++)sl=A(sl,D(M(F(2),P(z,2*i+1)),F(2*i+1)));
return [sl,A(sl,D(M(F(2),P(z,2*n+1)),M(F(2*n+1),S(F(1),P(z,2)))))]};
const [l2lo,l2hi]=logpos(F(2)),[l43lo,l43hi]=logpos(F(4,3)), aa=F(1,3), cc=F(1,2);
function lower(b){let iup=F(0),jup=F(0),kup=F(0),fac=1n;for(let n=1;n<=9;n++){let s=(n%2?1n:-1n);fac*=BigInt(n);const coeff=M(F(s,fac),P(b,n));let v=s>0n?l43hi:l43lo;
for(let k=1;k<n;k++)v=S(v,D(S(P(cc,k),P(aa,k)),F(k)));
jup=A(jup,M(coeff,v));iup=A(iup,M(coeff,D(P(aa,n),F(n))));kup=A(kup,M(coeff,P(cc,n)))}
return S(F(2),sum([M(b,A(F(1,2),M(F(2,3),l2hi))),M(F(5,18),P(b,2)),kup,M(A(F(2),b),iup),M(F(3),jup)]))};
function lower2(b){const a=F(1,3),c=F(1,2);let pol=[F(0),F(0),F(0),F(0)];let H=[S(M(F(2),c),M(D(b,F(2)),P(c,2))),S(M(b,c),F(2)),M(F(-1,2),b)],U=[F(2),M(F(-1,2),b)];for(let i=0;i<H.length;i++)for(let j=0;j<U.length;j++)pol[i+j]=A(pol[i+j],M(H[i],U[j]));let gain=M(P(b,2),sum(pol.map((v,i)=>M(v,D(P(a,i+1),F(i+1))))));return A(lower(b),gain);}
const scale=10n**18n;for(let [a,d] of [[2,3],[11,16],[69,100]]){let f=lower2(F(a,d));console.log(a+'/'+d+' '+String(f[0]*scale/f[1]));}