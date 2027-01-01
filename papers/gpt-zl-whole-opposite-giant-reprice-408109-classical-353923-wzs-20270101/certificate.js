// Directed rational repricing of the actual opposite-giant semiprime source.
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a<0n?-a:a;};
function F(p,q=1n){p=BigInt(p);q=BigInt(q);if(q<0n){p=-p;q=-q}let g=gcd(p,q);return [p/g,q/g]}
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), sub=(a,b)=>add(a,F(-b[0],b[1])),
 mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]), div=(a,b)=>mul(a,F(b[1],b[0]));
function logBounds(a,n=50){
 if(a[0]<a[1])throw Error('ratio<1');
 const z=div(sub(a,F(1)),add(a,F(1))),z2=mul(z,z);
 let sum=F(0),p=z;
 for(let i=0;i<n;i++){sum=add(sum,div(mul(F(2),p),F(2*i+1)));p=mul(p,z2)}
 return [sum,add(sum,div(mul(F(2),p),mul(F(2*n+1),sub(F(1),z2))))];
}
const one=F(1),k=F(1,1000),h=F(9,10),a=F(1,105),b=F(1,19),c=F(1,12);
const ratio1=div(sub(one,k),h);
const basic=mul(F(4),logBounds(ratio1)[1]),wzs=mul(F(3391366285,1000000000),logBounds(ratio1)[1]);
const FR=t=>div(sub(one,t),sub(F(17),mul(F(36),t)));
const F1=t=>div(add(one,t),sub(one,t));
const F2=t=>div(sub(one,t),sub(F(2),mul(F(3),t)));
const terms=[mul(F(66,19),logBounds(div(FR(a),FR(k)))[1]),
 mul(F(2),logBounds(div(F1(b),F1(a)))[1]),
 mul(F(7),logBounds(div(F2(c),F2(b)))[1]),
 mul(F(4),logBounds(div(sub(one,c),h))[1])];
const refined=terms.reduce(add,F(0));
const S=10n**24n, ceil=x=>(x[0]*S+x[1]-1n)/x[1];
console.log('scale',S);
console.log('classical basic',ceil(basic));console.log('WZS',ceil(wzs));
for(let i=0;i<4;i++)console.log('refined term '+(i+1),ceil(terms[i]));
console.log('classical refined',ceil(refined));
if(ceil(basic)>=417441n*S/1000000n || ceil(wzs)>=353924n*S/1000000n || ceil(refined)>=408110n*S/1000000n)throw Error('upper target');
