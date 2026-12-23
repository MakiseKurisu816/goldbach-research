const Q=10n**24n,S=10n**48n,E=1000000n,a=157330n,e=E-3n*a,ce=(u,v)=>(u+v-1n)/v;
function isqrt(n){if(n<2n)return n;let z=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let w=(z+n/z)/2n;if(w>=z)return z;z=w;}}
const p=x=>12n*x**4n-24n*E*x**3n+14n*E**2n*x*x-2n*E**3n*x;
let i2=ce((p(E/2n)-p(a))*S,E**4n)+1n;
for(let j=1n;j<=139n;j+=2n)i2+=ce(4n*S*(E-2n*a)**j,j*(3n*E-2n*a)**j);
if(3n*(E-2n*a)>=3n*E-2n*a||4n*9n*S>=8n*141n*3n**141n)throw Error("log tail");
let aSin=0n,bin=1n;
for(let j=0n;j<70n;j++){let k=2n*j+1n;aSin+=ce(S*bin*e**k,4n**j*k*E**k);bin=bin*(2n*j+2n)*(2n*j+1n)/((j+1n)**2n);}
aSin+=ce(S*e**141n,141n*E**139n*(E*E-e*e));
const arc=(t,j,up)=>{let v=0n;for(let k=0n;k<=j;k++){let q=2n*k+1n,d=q*t**q;v+=k%2n===0n?(up?ce(S,d):S/d):-(up?S/d:ce(S,d));}return v;};
let pi=16n*arc(5n,39n,false)-4n*arc(239n,20n,true);
let rad=isqrt((E*E-e*e)*S*S/(E*E))+1n,u=isqrt(3n*S*S);
let z=ce(e*rad*(5n*E*E-2n*e*e),E**3n)+3n*aSin-pi/2n;
let i3=ce(5n*z*S,18n*u),upper=ce((i2+i3)*Q,S);

console.log([i2,i3,i2+i3,upper].map(String));
