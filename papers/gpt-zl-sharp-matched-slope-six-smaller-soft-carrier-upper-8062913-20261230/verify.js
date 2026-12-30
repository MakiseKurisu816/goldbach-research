const S=10n**30n,cb=(a,b)=>(a+b-1n)/b,eta=2499n,den=10000n;
const fact=[1n];for(let i=1n;i<=100n;i++)fact[i]=fact[i-1n]*i;
let G=0n;
for(let k=0n;k<=30n;k++)for(let j=0n;j<=k;j++)for(let m=0n;m<=k-j;m++){
 const r=k+j+2n*m+1n;
 let a=S*6n**(k-j-m)*12n**j*12n**m*eta**r;
 let b=fact[j]*fact[m]*fact[k-j-m]*fact[r]*den**r;
 G+=(k+j)%2n===0n?a/b:-cb(a,b);
}
const tail=cb(S*eta*3n**31n*64n,den*2n**31n*fact[31]*61n);G-=tail;
let e=0n;const n=100000n,lim=24990n;
for(let i=0n;i<lim;i++){
 let t=i+1n; // delta(x)=[693/100*(3/4-x)-6(1-x)^2]_+
 let num=693n*(3n*n-4n*t)*n-2400n*(n-t)**2n;
 if(num<=0n)continue;
 e+=cb(S*num*(lim-i),400n*n**4n);
}
let gn=G-e,K=cb(S*S,gn);
console.log(JSON.stringify({G:String(G),tail:String(tail),e:String(e),gn:String(gn),K:String(K)}));
if(!(K<8063000000000000000000000000000n))throw Error('K');

function ck(b){if(!b)throw Error('pointwise rational')}
ck(693n**2n>48n*100n**2n);
ck(693n**3n*100n>96n*43n*200n**3n);
ck(6n*81n**2n*693n**2n*9n>96n*4n*100n**2n*200n**2n);
ck(G===124048522586081609389057252522n&&tail===10n&&e===23881709848654800000000000n&&gn===124024640876232954589057252522n&&K===8062913893037779725918562085750n);
