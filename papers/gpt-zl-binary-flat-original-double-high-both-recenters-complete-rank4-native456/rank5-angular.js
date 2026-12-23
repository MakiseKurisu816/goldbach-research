const E=1000000n,S=10n**24n,a=157330n,c=499750n,w=1000n;
const ce=(p,q)=>(p+q-1n)/q,max=(a,b)=>a>b?a:b,min=(a,b)=>a<b?a:b;
const z=0n,one=S;
const cache=new Map();function C(x){if(cache.has(x))return cache.get(x);const u=E-2n*x,d=2n*E**5n,p=S*(5n*u**3n*E**2n-3n*u**5n),k=[p/d,ce(p,d)];cache.set(x,k);return k;}
const F3=(l,h,i,j)=>[max(0n,S-C(l[i])[1]-C(l[j])[1]+C(h[i]+h[j])[0]),max(0n,S-C(h[i])[0]-C(h[j])[0]+C(l[i]+l[j])[1])];
function tri(l,h,J){
 let H=h.slice();for(const i of J)H[i]=min(h[i],c-J.reduce((t,j)=>t+(j===i?0n:l[j]),0n));
 let L=2n*S,U=2n*S;
 for(const i of J){L-=C(l[i])[1];U-=C(H[i])[0];}
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){const q=F3(l,H,J[i],J[j]);L-=q[1];U-=q[0];}
 return [max(0n,L),min(573n*S/1000n,U)];
}
let pos=0n,neg=0n,n=0;
for(let x=a;x<200000n;x+=w){const xu=min(x+w,200000n);
for(let y=x;y<210668n;y+=w){const yu=min(y+w,210668n);
for(let z=y;z<228447n;z+=w){const zu=min(z+w,228447n);
for(let t=z;t<264005n;t+=w){const tu=min(t+w,264005n);
const vl=max(t,E-xu-yu-zu-tu),vu=min(E-4n*a,E-x-y-z-t);
if(vl>vu)continue;
const L=[x,y,z,t,vl],H=[xu,yu,zu,tu,vu];
let lo=-S+H.reduce((s,p)=>s+C(p)[0],0n),up=-S+L.reduce((s,p)=>s+C(p)[1],0n);
for(let j=1;j<5;j++)for(let i=0;i<j;i++){
 let Lr=0n,Ur=0n;const J=[0,1,2,3,4].filter(k=>k!==i&&k!==j);
 if(L[i]+L[j]<=c)Ur=max(Ur,max(C(L[i]+L[j])[1],C(L[i])[1]+C(L[j])[1]-S));
 if(H[i]+H[j]<=c)Lr=max(Lr,max(C(H[i]+H[j])[0],C(H[i])[0]+C(H[j])[0]-S));
 if(J.reduce((t,i)=>t+L[i],0n)<=c){const q=tri(L,H,J);Ur=max(Ur,q[1]);if(J.reduce((t,i)=>t+H[i],0n)<=c)Lr=max(Lr,q[0]);}
 lo-=Ur;up-=Lr;
}
const u=(xu-x)*(yu-y)*(zu-z)*(tu-t)*E,d=x*y*z*t*vl;
pos+=ce(max(0n,up)*u,d);neg+=ce(max(0n,-lo)*u,d); n++;
}}}}
console.log([n,pos,neg,pos+neg].map(String).join("\n"));
