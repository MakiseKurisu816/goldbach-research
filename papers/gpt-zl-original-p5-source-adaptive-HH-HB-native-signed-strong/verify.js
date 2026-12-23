const E=1000000n,Q=10n**24n,F=2n*E**5n,a=157330n,D=279000n,K=3578000000000000000000000n,IHlo=1683348317120422326519134n,IHhi=1683348317120422326519135n,IBlo=IHlo-84934739897397105812436n,IBhi=IHhi-84901657105417011007264n,
c=212000n,c3=232000n,cut=490000n,mid=500000n,V=3404236041179464417215025n; 
const min=(...x)=>x.reduce((a,b)=>a<b?a:b),max=(...x)=>x.reduce((a,b)=>a>b?a:b),ce=(a,b)=>(a+b-1n)/b;
const C=x=>{if(x>=mid)return 0n;const t=E-2n*x;return 5n*t**3n*E**2n-3n*t**5n;};
const delta=D*F/E,unit=(E-D)*F/E,score=x=>max(0n,C(x)-delta),o=x=>min(delta,C(x));
const taps=[];
const bonus=(l,h)=>{let a=null;for(const [j,k,v] of taps){if(j<=l&&h<=k)a=a===null?v:min(a,v);}return (a??0n)*F/E;};
const v0=x=>min((E+x)/2n,(32n*E-34n*x)/39n,890625n-ce(3n*x,2n)),prod=ce(K*564400n,a);
let sc=0n,scB=0n;
for(let x=a;x<mid;){const y=min(x+5n,x<c?c:x<c3?c3:x<cut?cut:mid);
 let d=499000n;
 const vg=min(v0(x),v0(y))-10n;if(vg>2n*y&&vg>d)d=vg;
 const rate=x<cut?min(prod,ce(2n*E*IHhi,d-y)):prod,rateB=x<cut?min(prod,ce(2n*E*IBhi,d-y)):prod;
 sc+=ce(rate*(score(x)+bonus(x,y))*(y-x),F*x);scB+=ce(rateB*(score(x)+bonus(x,y))*(y-x),F*x);x=y;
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
const r3=ce(K*A3,Q),r4=ce(K*A4,Q);
const L=(E-D)*V*IHlo/(E*Q)-sc-r3-r4,LB=(E-D)*V*IBlo/(E*Q)-scB-r3-r4;
const P=3248121000000000000000000n;
const HH=L-ce((E-D)*P,E),HB=LB-ce((E-D)*P,E);
const DA=ce(K*(21332926615026785112258n+80883014231848371216088n),Q)+ce(3717755911803635716307513n,1000000n)-HB;

const SS=HH-152658422857131674263319n;
const out=[sc,scB,A3,A4,r3,r4,cc3,cc4,L,LB,HH,HB,SS,DA].map(String);
if(out.join(",")!=="580148693088262983295802,550888209735065262293502,108919524767973092377489,39398322571164950968790,389714059619807724526656,140967198159628194566331,2249173,1309139,3020871372063402142718169,2841663427564908645116374,678976131063402142718169,499768186564908645116374,526317708206270468454850,-134035832458877532137835")throw Error(out.join(","));
console.log(out.join(" "));
