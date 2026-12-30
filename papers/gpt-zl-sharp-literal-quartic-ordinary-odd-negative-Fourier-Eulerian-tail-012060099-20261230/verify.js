
"use strict";
const S=10n**24n, P=10n**30n, PI=3141592653589793238462643383279n;
const Q=128n,q=128,L=4096n,R=10n**12n,BITS=1000n,Mask=(1n<<(BITS*Q))-1n, Digit=(1n<<BITS)-1n;
const ranks=[7,9,11,13,15,17,19,21], finite=ranks.slice(1), E=new Map;
const ceil=(n,d)=>(n+d-1n)/d, fac=n=>{let r=1n;for(let i=2n;i<=BigInt(n);i++)r*=i;return r};
const abs=n=>n<0n?-n:n, min=(a,b)=>a<b?a:b, pow=(a,n)=>a**BigInt(n);
const Z=10n**40n;
function atanBounds(d){
 let lo=0n,hi=0n;
 for(let i=0;i<64;i++){
  const q=BigInt(2*i+1)*pow(d,2*i+1);
  if(i%2===0){lo+=Z/q;hi+=ceil(Z,q);}else{lo-=ceil(Z,q);hi-=Z/q;}
 }
 hi+=ceil(Z,129n*pow(d,129));
 return [lo,hi];
}
const [u0,u1]=atanBounds(5n),[v0,v1]=atanBounds(239n);
if(16n*u0-4n*v1<PI*(Z/P)||16n*u1-4n*v0>(PI+1n)*(Z/P))throw Error("Machin bracket");
function expUp(a,b){
 let ans=0n;
 for(let i=0;i<=100;i++)ans+=ceil(P*pow(a,i),pow(b,i)*fac(i));
 return ans+2n*ceil(P*pow(a,101),pow(b,101)*fac(101));
}
if(expUp(125n,16n)>=2500n*P || expUp(57n,50n)>=31415n*P/10000n)throw Error("exp envelopes");
let siUp=0n;
for(let k=0;k<=8;k++){
 const j=2*k+1,d=BigInt(j)*fac(j)*pow(P,j-1);
 siUp+=k%2===0?ceil(pow(PI+1n,j),d):-pow(PI,j)/d;
}
if(siUp>=1853n*P/1000n)throw Error("sine-integral envelope");
function eulerian(n){let a=[1n];for(let i=2;i<=n;i++){const z=Array(i).fill(0n);for(let j=0;j<i;j++)z[j]=BigInt(j+1)*(a[j]??0n)+BigInt(i-j)*(a[j-1]??0n);a=z;}return a;}
for(let r of ranks)E.set(r,eulerian(r-1));
function sinUp(a,b){
  const yi=P*a/b,k=(2n*yi+PI)/(2n*PI),v=abs(yi-k*PI);
  if(v>2n*P)throw Error("sine radius");
  return v - pow(v,3)/(6n*P**2n)+ceil(pow(v,5),120n*P**4n)
       -pow(v,7)/(5040n*P**6n)+ceil(pow(v,9),362880n*P**8n)+k+1n;
}
function pack(t0,t1){
 let p=0n;
 for(let j=q-1;j>=0;j--){
   let a=BigInt(j), v=R;
   if(a){
    const mid=sinUp((t0+t1)*(2n*a+1n),4n*L*Q);
    const err=ceil(P*(2n*(t1-t0)*(a+1n)+(t0+t1)),4n*L*Q);
    v=min(R,ceil(R*L*Q*min(P,mid+err),P*t1*a));
   }
   if(v<0n||v>R)throw Error("grid ordinate");
   p=(p<<BITS)+v;
 }
 return p;
}
const low=(r,U)=>ceil(S*24n*P*pow(2n,r)*pow(U,r-4),
                            PI*fac(r)*fac(r-1)*BigInt(r-4));
let main=Object.fromEntries(finite.map(r=>[r,low(r,1n)])),cells=0;
for(let t0=L;t0<256n*L;){
 let t1=min(256n*L,ceil(207n*t0,200n)),pack0=pack(t0,t1), p=1n;
 for(let r=1;r<=finite.at(-1);r++){
  p=(p*pack0)&Mask;
  if(finite.includes(r)){
   const eo=E.get(r);let e=0n;
   for(let k=1;k<r;k++)e+=((p>>(BITS*BigInt(q-k)))&Digit)*eo[k-1];
   main[r]+=ceil(S*6n*P*(t1**4n-t0**4n)*pow(2n*t1,r)*L**4n*e,
        PI*t0**4n*t1**4n*pow(L,r)*pow(R,r)*pow(Q,r-1)*fac(r)*fac(r-1));
  }
 }
 t0=t1;cells++;
}
const logLow=693147180559945309417232121458n, logHigh=logLow+1n;
function eta(s){const n=112;let l=0n,h=0n;
 for(let k=0;k<n;k++){
  let c=1n;
  for(let j=0;j<=k;j++){const d=(1n<<BigInt(k+1))*pow(BigInt(j+1),s),num=P*c;
     if(j%2===0){l+=num/d; h+=ceil(num,d);} else{l-=ceil(num,d);h-=num/d;}
     if(j<k)c=c*BigInt(k-j)/BigInt(j+1);
  }
 }
 h+=ceil(P,1n<<BigInt(n));return [l,h];
}
const [qL,qH]=eta(1),[z3L,z3H]=eta(3),[z5L,z5H]=eta(5);
if(qL>logHigh||qH<logLow||8n*qH>=5546n*P/1000n)throw Error("log2 director");
const a2L=(8n*qL+P)/12n,a2H=ceil(8n*qH+P,12n),
      a4L=(2n*z3L+qL)/3n,a4H=ceil(2n*z3H+qH,3n),
      a6L=(2n*z5L+z3L)/3n,a6H=ceil(2n*z5H+z3H,3n);
const I7L=8n*(a6L-ceil((PI+1n)**2n*a4H,6n*P**2n)+PI**4n*a2L/(120n*P**4n)-ceil((PI+1n)**6n,40320n*P**5n));
const I7H=8n*(a6H-PI**2n*a4L/(6n*P**2n)+ceil((PI+1n)**4n*a2H,120n*P**4n)-PI**6n/(40320n*P**5n));
if(I7H>=0n)throw Error("rank7 sign");
const far=(r,U)=>{ // U=256; 4(C+k log U)/k < 300/?? exact =25/...? 4C/k=125/16; plus4logU
 const J=125n*1000n+16n*4n*5546n,K=16000n; const m=r-1;
 let e=0n;for(let i=0;i<=m;i++)e+=pow(J,i)*pow(K,m-i)*(fac(m)/fac(i));
 return ceil(S*12n*P*pow(8n,m)*e, PI*pow(U,4)*pow(25n,m)*pow(K,m)*fac(m));
};
const tail1=finite.reduce((sum,r)=>sum+far(r,256n),0n);
const rstar=23;
const tail2=ceil(S*12n*2500n*P*pow(8n,rstar-1)*625n,
                 PI*pow(25n,rstar-1)*(625n-64n))+2n*low(rstar,4n);
const abs9=Object.values(main).reduce((a,b)=>a+b,0n)+tail1+tail2;
const I3L=8n*(a2L-ceil((PI+1n)**2n,48n*P)), I3H=8n*(a2H-PI**2n/(48n*P));
const I5L=8n*(a4L-ceil((PI+1n)**2n*a2H,6n*P**2n)+PI**4n/(960n*P**3n));
const I5H=8n*(a4H-PI**2n*a2L/(6n*P**2n)+ceil((PI+1n)**4n,960n*P**3n));
const signed9L=3n*P-I3H-I5H-I7H, signed9H=3n*P-I3L-I5L-I7L;
const pos7=ceil(-I7L,P/S);
const signUpper=pos7+ceil(abs9*(P/S)-signed9L,2n*(P/S));
console.log({cells,main:Object.fromEntries(Object.entries(main).map(([r,v])=>[r,v.toString()])),rank3:[String(I3L),String(I3H)],rank5:[String(I5L),String(I5H)],rank7:[I7L.toString(),I7H.toString()], signed9:[String(signed9L),String(signed9H)],tail1:String(tail1),tail2:String(tail2),abs9:String(abs9),negativeAtLeast7:String(signUpper)});
const expected={cells:162,tail1:"8029926078238462721",tail2:"138098213742703448",abs9:"5128753981355430443532",negativeAtLeast7:"12060099034366285891887"};
const rec={cells,tail1:String(tail1),tail2:String(tail2),abs9:String(abs9),negativeAtLeast7:String(signUpper)};
if(JSON.stringify(rec)!==JSON.stringify(expected))throw Error("receipts mismatch");
console.log("ALL ASSERTIONS PASSED");
