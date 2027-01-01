"use strict";
const S=10n**24n,Q=10n**6n,F=3n*Q,G=2611151n;
const cd=(n,d)=>(n+d-1n)/d;
function assert(x,msg){if(!x)throw Error(msg);}
function lt(a,b,c,d){assert(a*d<b*c,"rational failed: "+a+"/"+b+"<"+c+"/"+d);}
function test(m,c,k,sNum,sDen,coNum,coDen,hi){m=BigInt(m);k=BigInt(k);let r=m*Q-k*c;
assert(r>=0n && r<c,"k mismatch");
let s=BigInt(sNum),sd=BigInt(sDen),co=BigInt(coNum),cod=BigInt(coDen),h=BigInt(hi);
let num=(c*c*s*s+r*r*sd*sd)*cod+2n*c*s*r*co*sd;
let den=m*m*Q*Q*sd*sd*cod;
lt(num,den,h*h,1000000n);
}
// Directed Machin identity pi=16 atan(1/5)-4 atan(1/239).
function add([n,d],[a,b]){return [n*b+a*d,d*b];}
function mul([n,d],a){return [n*a,d];}
function atanSeries(q,K){let z=[0n,1n];for(let k=0n;k<K;k++)z=add(z,[k%2n?-1n:1n,(2n*k+1n)*q**(2n*k+1n)]);return z;}
let lo=add(mul(atanSeries(5n,8n),16n),mul(atanSeries(239n,3n),-4n));
let hi=add(mul(atanSeries(5n,9n),16n),mul(atanSeries(239n,2n),-4n));
lt(31415n,10000n,lo[0],lo[1]);lt(hi[0],hi[1],31416n,10000n);
// Exact sqrt and conservative cosine endpoints.
// m3 G chi support: co negative -1/2 is exact, k=1.
test(3,G,1,1,1,-1,2,814);
test(4,F,1,1,1,0,1,791);test(4,G,1,1,1,0,1,740);
// sqrt5<2.24, cos(2pi/5)<.31.
lt(5n,1n,224n*224n,10000n);
test(5,F,1,1,1,31,100,818);test(5,G,1,1,1,31,100,811);
// sqrt3<1.7321; cos(3pi/6)=0.
lt(3n,1n,17321n**2n,10000n**2n);
test(6,F,2,17321,10000,0,1,867);test(6,G,2,17321,10000,0,1,766);
// m>=7 direct continuous bound, with m7 alternatively treated sharply below:
// 2 cos(pi/7)<1.803 from cos x<=1-x²/2+x⁴/24, x>3.1415/7;
// cos(3pi/7)<.23 from fourth degree Taylor bound (coarse works? check).
let n=31415n,d=70000n;lt(2n*(24n*d**4n-12n*n*n*d*d+n**4n),24n*d**4n,1803n,1000n);
n=94245n;lt(40320n*d**8n-20160n*n*n*d**6n+1680n*n**4n*d**4n-56n*n**6n*d*d+n**8n,40320n*d**8n,23n,100n);
test(7,F,2,1803,1000,23,100,818);test(7,G,2,1803,1000,23,100,773);
// c sin(pi/c) bound.
lt(3n,1n,25981n**2n*4n,9n*100000000n);
lt(31416n*Q,10000n*G,1204n,1000n);
n=1204n;d=1000n;lt(120n*n*d**4n-20n*n**3n*d*d+n**5n,120n*d**5n,9342n,10000n);
lt(2n,1n,141422n**2n,100000n**2n);
lt(3061n**2n,1000000n,16n*(200000n-141422n),100000n);
lt(25981n*Q+9342n*G,2n*30610n*Q,823n,1000n);
function expHi(n,d){let z=S,p=1n,q=1n;for(let k=1n;k<=30n;k++){p*=n;q*=d*k;z+=S*p/q;}return cd(S*S,z);}
function rec(theta,coef){let t=BigInt(theta);let e=expHi(44n*(100000n-486n*t),10000n*t);return cd(e*BigInt(coef),1000n);}
let out=[[97,907],[99,823],[100,766]].map(([t,c])=>[t,c,rec(t,c).toString()]);let expected=[[97,907,"82472093531073930326699"],[99,823,"82015787254951851033363"],[100,766,"79804681627052441305351"]];
if(JSON.stringify(out)!==JSON.stringify(expected))throw Error("receipt mismatch");
for(let row of out)console.log(row.join("\t"));