const E=1000000n,Q=10n**24n,F=2n*E**6n,c=105000n,delta=173000n,t=E-delta,
Ilo=1683347090285887548016949n,Ihi=1683364000000000000000000n,K=3578000000000000000000000n,
PH=3248121000000000000000000n,D0=499640n,S=20000n,N=Number(12n*S);
const min=(...v)=>v.reduce((a,b)=>a<b?a:b),max=(...v)=>v.reduce((a,b)=>a>b?a:b),ce=(a,b)=>(a+b-1n)/b;
const vL=Array(N+1).fill(Q),vU=Array(N+1).fill(Q),rL=Array(N+1).fill(Q),rU=Array(N+1).fill(Q);
for(let i=Number(S+1n);i<=N;i++){const k=BigInt(i),j=k-S;rL[i]=max(0n,rL[i-1]-ce(rU[i-1-Number(S)],k-1n));rU[i]=rU[i-1]-rL[i-Number(S)]/k;
 if(i>Number(2n*S)){vL[i]=vL[i-1]+vL[i-1-Number(S)]/j;vU[i]=vU[i-1]+ce(vU[i-Number(S)],j-1n);}}
function fLow(n,d){const s=S*n/d;if(s<=2n*S)return 0n;if(s>12n*S)throw Error('delay overflow');return max(0n,S*(vL[Number(s)]-rU[Number(s-S)])/s);}
function FUp(n,d){const s=S*n/d;if(s<=S)throw Error('bad upper level');if(s<=3n*S)return ce(2n*Q*d,n);
if(s>12n*S)throw Error('delay overflow');return ce(S*(vU[Number(s)]+rU[Number(s-S)]),s);}
const C=x=>{if(x>=E/2n)return 0n;const y=E-2n*x;return (E-x)*(5n*y**3n*E**2n-3n*y**5n)};
const dC=delta*F/E,unit=t*F/E,score=x=>max(0n,C(x)-dC),o=x=>min(dC,C(x));
const v=x=>min((E+x)/2n,(32n*E-34n*x)/39n,890625n-ce(3n*x,2n));
const bump=[[155000,165000,21000],[165000,175000,33000],[175000,185000,50000],[185000,195000,71000],[195000,205000,90000],[205000,215000,103000],[215000,225000,98000],[225000,235000,85000],[235000,245000,72000]].map(a=>a.map(BigInt));
const b=(x,y,on)=>{if(!on)return 0n;let z=0n;for(const [l,h,p] of bump)if(l<=x&&y<=h)z=max(z,p);return z*F/E;};
const V=E*fLow(D0,c)/c,lower=t*V*Ilo/(E*Q),prime=ce(t*PH,E);
// Tangent at x=.2 and its lower-endpoint; C'' changes sign once on [c,.2].
const C20=C(200000n),slope=-3188160n; // -3.456 in angle micro-units
if(C(c)*E*E < C20*E*E+slope*(c-200000n)*F)throw Error('tangent at c');
if(E*F+4n*delta*F>=5n*C20*E)throw Error('rank5 floor');
console.log(['V',V,'root',lower,'prime',prime,'Gtick',t*830000n].map(String));
function run(on){
let sc=0n,scCount=0n,mg=0n;
for(let x=c;x<350000n;){let y=min(x+10n,350000n);
 for(const [l,z,p] of bump){if(x<l&&l<y)y=l;if(x<z&&z<y)y=z;}
 let s=score(x)+b(x,y,on);if(s){let D=D0,vg=min(v(x),v(y))-10n;if(vg>2n*y&&vg>D){D=vg;mg++;}
 let rate=min(ce(Ihi*FUp(D-y,c)*E,Q*c),ce(K*564400n,c));
 sc+=ce(rate*s*(y-x),F*x);scCount++;}x=y;
}
if(score(350000n)>0n)throw Error('singleton tail');
let A3=0n,A4=0n,c3=0n,c4=0n;
const h3=125n,h4=500n;
for(let x=c;3n*x<E;x+=h3){const X=min(ce(E,3n),x+h3);
 for(let y=x;x+2n*y<E;y+=h3){const Y=min(ce(E-x,2n),y+h3),z=max(y,E-X-Y),Z=E-x-y;
  const B=unit-score(X)-score(Y)-score(Z),J=o(x)+o(y)+o(z)-dC-C(E-z);
  const g3=120n*x*y*z*max(0n,E*E-2n*(X*X+Y*Y+Z*Z));
  const p=max(0n,min(J,B,B-g3)-b(x,X,on)-b(y,Y,on)-b(z,Z,on));if(!p)continue;
  A3+=ce(Q*p*(X-x)*(Y-y)*E,F*x*y*z);c3++;
 }}
for(let x=c;4n*x<E;x+=h4){const X=min(E/4n,x+h4);
 for(let y=x;x+3n*y<E;y+=h4){const Y=min(ce(E-x,3n),y+h4);
  for(let z=y;x+y+2n*z<E;z+=h4){const Z=min(ce(E-x-y,2n),z+h4),w=max(z,E-X-Y-Z),W=E-x-y-z;
   const B=unit-score(X)-score(Y)-score(Z)-score(W); const J=o(x)+o(y)+o(z)+o(w)-dC-C(min(X+Y,Z+W))-C(min(X+Z,Y+W))-C(min(X+W,Y+Z))+C(E-W); const p=max(0n,min(B,J)-b(x,X,on)-b(y,Y,on)-b(z,Z,on)-b(w,W,on));if(!p)continue;
   A4+=ce(Q*p*(X-x)*(Y-y)*(Z-z)*E,F*x*y*z*w);c4++;
 }}}
const r3=ce(K*A3,Q),r4=ce(K*A4,Q),L=lower-prime-sc-r3-r4;
console.log([on,sc,scCount,mg,A3,A4,c3,c4,r3,r4,L].map(String));return L;
}
const b0=run(true);
const vBin=(l,u)=>min(v(l),v(u));
const gLow=(l,u)=>score(u)+b(l,u,true);
let B2=0n,B3=0n,c2=0n,c3=0n,roof2=0n,roof3=0n,min2=10000000n,min3=10000000n;
for(let x=c;x<165000n;x+=100n){const X=x+100n;
 for(let y=X;y<165000n;y+=100n){const Y=y+100n;
  const D=min(598000n,max(vBin(y,Y),vBin(x+y,X+Y)))-50n;
  if(D<=X+3n*Y+10n)continue;
  const h=max(0n,gLow(x,X)+gLow(y,Y)-unit);if(!h)continue;
  const f=fLow(D-X-Y,Y);if(!f)continue;
  B2+=h*f*E*(X-x)*(Y-y)/(F*X*Y*Y);
  c2++;roof2=max(roof2,D);min2=min(min2,(D-X-Y)*E/Y);
 }}
for(let x=c;x<129500n;x+=250n){const X=x+250n;
 for(let y=X;y<129500n;y+=250n){const Y=y+250n;
  for(let z=Y;z<129500n;z+=250n){const Z=z+250n;
   const D=min(598000n,max(vBin(z,Z),vBin(x+y,X+Y),vBin(x+z,X+Z),vBin(y+z,Y+Z),vBin(x+y+z,X+Y+Z)))-50n;
   if(D<=X+Y+3n*Z+10n)continue;
   const g1=gLow(x,X),g2=gLow(y,Y),g3=gLow(z,Z),h=min(g3,max(0n,g1+g2+g3-unit));if(!h)continue;
   const f=fLow(D-X-Y-Z,Z);if(!f)continue;
   B3+=h*f*E*(X-x)*(Y-y)*(Z-z)/(F*X*Y*Z*Z);
   c3++;roof3=max(roof3,D);min3=min(min3,(D-X-Y-Z)*E/Z);
  }
 }}
const L2=Ilo*B2/Q,L3=Ilo*B3/Q,Lbase=b0;
console.log([B2,B3,L2,L3,Lbase+L2+L3,c2,c3,roof2,roof3,min2,min3].map(String));


if (b0!==1679976189250422215413854n || B2!==10349638306778784119264n ||
    B3!==45564202867453699399n || L2!==17422033529227426239288n ||
    L3!==76700368318124078828n ||
    Lbase+L2+L3!==1697474923147967765731970n)
  throw Error("directed pure negative-square receipt differs");
