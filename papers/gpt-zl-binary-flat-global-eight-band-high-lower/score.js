const E=1000000n,Q=10n**24n,F=2n*E**5n,a=157330n,D=78000n,K=3391366285000000000000000n,
c=212000n,c3=232000n,cut=490000n,mid=500000n,V=3404236041179464417215025n; 
const min=(...x)=>x.reduce((a,b)=>a<b?a:b),max=(...x)=>x.reduce((a,b)=>a>b?a:b),ce=(a,b)=>(a+b-1n)/b;
const C=x=>{if(x>=mid)return 0n;const t=E-2n*x;return 5n*t**3n*E**2n-3n*t**5n;};
const delta=D*F/E,unit=(E-D)*F/E,score=x=>max(0n,C(x)-delta),o=x=>min(delta,C(x));
const taps=[[157330,170000,9000],[170000,180000,14000],[180000,190000,20000],[190000,200000,29000],[200000,210000,31000],[210000,220000,35000],[220000,230000,40000],[230000,240000,26000]].map(w=>w.map(BigInt));
const bonus=(l,h)=>{let a=null;for(const [j,k,v] of taps){if(j<=l&&h<=k)a=a===null?v:min(a,v);}return (a??0n)*F/E;};
const v0=x=>min((E+x)/2n,(32n*E-34n*x)/39n,890625n-ce(3n*x,2n)),prod=ce(K*564400n,a);
let sc=0n;
for(let x=a;x<mid;){const y=min(x+5n,x<c?c:x<c3?c3:x<cut?cut:mid);
 let d=499000n;
 const vg=min(v0(x),v0(y))-10n;if(vg>2n*y&&vg>d)d=vg;
 const rate=x<cut?min(prod,ce(2n*E*Q,d-y)):prod;
 sc+=ce(rate*(score(x)+bonus(x,y))*(y-x),F*x);x=y;
}
let A3=0n,A4=0n,cc3=0n,cc4=0n;
for(let x=a;3n*x<E;x+=100n){const X=min(ce(E,3n),x+100n);
 for(let y=x;x+2n*y<E;y+=100n){const Y=min(ce(E-x,2n),y+100n),z=max(y,E-X-Y),Z=E-x-y;
  const B=unit-score(X)-score(Y)-score(Z),J=o(x)+o(y)+o(z)-delta-C(E-z);
  const h3=120n*x*y*z*max(0n,E*E-2n*(X*X+Y*Y+Z*Z));
  const p=max(0n,min(J,B,B-h3)-bonus(x,X)-bonus(y,Y)-bonus(z,Z));if(!p)continue;
  A3+=ce(Q*p*(X-x)*(Y-y)*E,F*x*y*z);cc3++;
 }}
for(let x=a;4n*x<E;x+=650n){const X=min(E/4n,x+650n);
 for(let y=x;x+3n*y<E;y+=650n){const Y=min(ce(E-x,3n),y+650n);
 for(let z=y;x+y+2n*z<E;z+=650n){const Z=min(ce(E-x-y,2n),z+650n),w=max(z,E-X-Y-Z),W=E-x-y-z;
  const p=max(0n,unit-score(X)-score(Y)-score(Z)-score(W)-bonus(x,X)-bonus(y,Y)-bonus(z,Z)-bonus(w,W));if(!p)continue;
  A4+=ce(Q*p*(X-x)*(Y-y)*(Z-z)*E,F*x*y*z*w);cc4++;
 }}}
const r3=ce(K*A3,Q),r4=ce(K*A4,Q),L=(E-D)*V/E-sc-r3-r4,I=1683348317120422326519135n;
console.log([sc,A3,A4,r3,r4,cc3,cc4,L,L-I,(L*L-I*I)/Q].map(String));