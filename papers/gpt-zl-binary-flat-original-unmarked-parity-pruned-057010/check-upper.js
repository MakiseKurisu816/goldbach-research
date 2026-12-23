"use strict";
const E=1000000n,Q=10n**24n,a=157330n,z=116000n,D=570100n,B=212420n;
const min=(x,y)=>x<y?x:y,ce=(x,y)=>(x+y-1n)/y;
function logUp(r,s){let l=0n;if(r<0n||r>=s)throw Error("log domain");
 for(let j=1n;j<=27n;j+=2n)l+=ce(2n*Q*r**j,j*s**j);
 return l+ce(2n*Q*r**29n,29n*s**27n*(s*s-r*r));
}
function logLo(r,s){let l=0n;if(r<0n||r>=s)throw Error("lower log domain");
 for(let j=1n;j<=31n;j+=2n)l+=2n*Q*r**j/(j*s**j);return l;
}
const S=ce(D*E,z);if(S>=5n*E)throw Error("range of upper F");
let I=0n;
for(let x=3n*E;x<S;x+=10n){const y=min(x+10n,S),p=y-E,r=y-3n*E;I+=ce(logUp(r,p)*(y-x),p);}
const U=ce(2n*E*(Q+I),D),cap=(x,y)=>min(498650n+x/2n,888500n-ce(3n*y,2n))-20n;
let debit=0n,guard=0n;
for(let x=z+20n;x<a;x+=10n){const y=min(x+10n,a),d=cap(x,y)-y,r=y+1n;
 if(d<=2n*r||d>=4n*r)throw Error("lower f in actual marked range");
 debit+=2n*E*logLo(d-2n*r,d)*(y-x)/(y*d);
}
for(let x=B/2n;x<z;x+=5n){const y=min(x+5n,z),l=logUp(z-x,z+x);
 guard+=ce(562n*l*E*(2n*y-B)*(y-x),1000n*x*(B-y)*y);
}
console.log([S,U,debit,guard,U-debit+guard].map(String));
