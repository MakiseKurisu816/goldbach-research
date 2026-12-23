const E=1000000n,S=10n**24n,a=157330n,c=499750n,w=500n;
const ce=(p,q)=>(p+q-1n)/q,max=(a,b)=>a>b?a:b,min=(a,b)=>a<b?a:b;
const cache=new Map();function C(x){if(cache.has(x))return cache.get(x);const u=E-2n*x,d=2n*E**5n,p=S*(5n*u**3n*E**2n-3n*u**5n),z=[p/d,ce(p,d)];cache.set(x,z);return z;}
let hi=0n,n=0;
for(let x=a;x<250000n;x+=w){const xu=min(x+w,250000n);
for(let y=x;y<281000n;y+=w){const yu=min(y+w,281000n);
for(let z=y;z<343000n;z+=w){const zu=min(z+w,343000n);
const vl=max(z,E-xu-yu-zu),vu=min(E-c,E-x-y-z);
if(vl>vu)continue;
const L=[x,y,z,vl],H=[xu,yu,zu,vu];let up=-S+L.reduce((s,p)=>s+(p>c?0n:C(p)[1]),0n);
for(let j=1;j<4;j++)for(let i=0;i<j;i++)if(H[i]+H[j]<=c)up-=max(C(H[i]+H[j])[0],C(H[i])[0]+C(H[j])[0]-S);
up=min(38n*S/100n,up);
if(up<0n)throw Error("Negative upper on possible collar");
hi+=ce(up*(xu-x)*(yu-y)*(zu-z)*E,x*y*z*vl);n++;
}}}
const d5=E-5n*a,d6=E-6n*a;
const A5=ce(2112n*S*d5**4n*E,1000n*2880n*a**4n*(E-4n*a));
const A6=ce(91n*S*d6**5n*E,864000n*a**5n*(E-5n*a));
const I=hi+A5+A6;
const Kminus=ce(1500350n*I,499650n);
console.log([n,hi,A5,A6,I,Kminus].map(String).join("\n"));
