const E=1000000n,S=10n**24n,a=157330n,c=499750n,eps=250n,dl=1000n;
const dx=500n,dy=500n,dt=250n;
const ce=(n,d)=>(n+d-1n)/d,max=(a,b)=>a>b?a:b,min=(a,b)=>a<b?a:b;
const cache=new Map();function C(x){if(cache.has(x))return cache.get(x);const z=E-2n*x,d=2n*E**5n,n=(5n*z**3n*E*E-3n*z**5n)*S,o=[n/d,ce(n,d)];cache.set(x,o);return o;}
function Cup(l,h){return l>c?0n:C(l)[1];}function Clo(l,h){return h>c?0n:C(h)[0];}
let tally=[];
for(const one of [true,false]){
 let pos=0n,neg=0n,num=0;
 for(let x=dl;x<a;x+=dx){const xu=min(x+dx,a);
 for(let y=one?a:x;y<(one?334000n:a);y+=dy){const yu=min(y+dy,one?334000n:a);
 for(let t=0n;t<xu+2n*eps;t+=dt){const tu=min(t+dt,xu+2n*eps);
   let z=E-c-yu-tu,zu=E-c-y-t;
   z=max(max(z,y),a);
   let w=max(max(c-xu+t,z),a),wu=min(E-c,c-x+tu);
   zu=min(zu,wu);if(z>zu||w>wu)continue;
   let U=0n,L=0n;
   if(t<2n*eps){
     U=Cup(w,wu);
     if(xu+zu>c)U+=Cup(z,zu);
   }else if(one){
     const pL=max(C(E-c-t)[0],C(yu)[0]+C(zu)[0]-S),pU=max(C(E-c-tu)[1],C(y)[1]+C(z)[1]-S);
     U=Cup(w,wu)-pL;L=Clo(w,wu)-pU;
   }else{
     L=Clo(w,wu)-C(z)[1];U=0n;
   }
   const d=x*y*z*w,v=(xu-x)*(yu-y)*(tu-t)*E;
   pos+=ce(max(0n,U)*v,d);neg+=ce(max(0n,-L)*v,d);num++;
 }}}tally.push([String(pos),String(neg),num]);
}
console.log(JSON.stringify(tally));

// Directed small x tails: logarithm log(a/dl) < 6.
const f=eps+dl;
const term4=ce(5n*((eps+dl)**4n-eps**4n)*S,E*a*a*(c-dl));
const term5num=3n*((eps+2n*dl)**4n-eps**4n)+dl*(8n*(a**3n-dl**3n)+36n*f*(a*a-dl*dl)+72n*f*f*(a-dl)+144n*f**3n);
const term5=ce(20n*S*term5num,24n*E**2n*(c-a-dl)*(E-c-dl));
const term6=ce(40n*(eps+dl)**3n*dl*7n*S,E**2n*(c-a-dl)*(c-dl));
const pos=BigInt(tally[0][0])+BigInt(tally[1][0])+term4+term6;
const neg=BigInt(tally[0][1])+BigInt(tally[1][1])+term4+term5;
const kD=499650n,kN=2000000n;
const norm=ce((kN-kD)*(pos+neg),kD);
console.log([term4,term5,term6,pos,neg,pos+neg,norm,ce(kN*pos,kD),ce(kN*neg,kD),norm+64238863541783073580872n].map(String).join(" "));