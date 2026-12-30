
"use strict";
const B=BigInt,A=12000n,E=1000000000n,Q=10n**24n,RS=10n**12n, H=E/2n;
const up=(a,b)=>{if(a<0n||b<=0n)throw Error("ceil");return(a+b-1n)/b};
const mn=(...a)=>a.reduce((x,y)=>x<y?x:y),mx=(...a)=>a.reduce((x,y)=>x>y?x:y);
const lo=i=>B(i)*E/A, hi=i=>up(B(i+1)*E,A);
const ck=(x,m)=>{if(!x)throw Error(m)};
function logUpper(a,b){
 let z=a-b,w=a+b,p=z,q=w,s=0n;ck(z>=0n&&2n*z<=w,"log range");
 for(let k=0n;k<32n;k++){s+=up(2n*Q*p,q*(2n*k+1n));p*=z*z;q*=w*w;}
 return s+up(2n*Q*p*w*w,q*65n*(w*w-z*z));
}
ck(logUpper(3n,1n)*3n<4n*Q,"log3<4/3");
const table=[[25n,8n,6424n],[13n,4n,6237n],[7n,2n,5982n],[15n,4n,5829n],[4n,1n,5738n],[9n,2n,5653n],[5n,1n,5627n]];
let sum=0n,j=4000n,receipts=[];
for(const [sn,sd,k] of table){
 let endpoint=2000n*(sn-sd)/sd;
 while(j<endpoint){j++;sum+=up(logUpper(j-2000n,2000n),j);}
 let f=up(2n*(Q+sum)*sd,sn);
 ck(f*10000n<=k*Q,"F1 cap");
 receipts.push([String(sn)+"/"+String(sd),f.toString()]);
}
const vv=(tL,tH)=>mn((E+tL)/2n,(32n*E-34n*tH)/39n,57n*E/64n-3n*tH/2n)-100n;
function options(tL,tH){
 let ds=[{R:H-tH,c:E}];
 let V=vv(tL,tH);
 if(V>H&&V>2n*tH+100n)ds.push({R:V-tH,c:E});
 if(tH<=233000000n)ds.push({R:538900000n-100n-tH,c:154900000n});
 return ds;
}
function rateOne(R,c){
 ck(R>0n&&c>0n,"rate domain");
 if(3n*c>=R)return up(2n*RS*E,R);
 let a=up(2n*RS*E,3n*c);
 for(const [sn,sd,k] of table){if(R*sd>=sn*c)a=mn(a,up(k*RS*E,10000n*c));else break;}
 return a;
}
function rate(ds,c){return mn(...ds.map(o=>rateOne(o.R,mn(c,o.c))))}
let T=0n,U=0n,V=0n,W=0n,ct2=0,ctB=0,ctL=0,ctN=0;
const n=Number(A);
// exact upper on the two-mark piece (only x<.1), fixed total-mark bin
let pr=[];
for(let s=0;s<n/5+2;s++)pr.push(rate(options(lo(s),hi(s+1)),E));
for(let i=0;i<n/10;i++){
 const xL=lo(i),xH=hi(i);
 for(let j=i;j<n/8+1;j++){
  const yL=lo(j),yH=hi(j);
  if(yL>(H-xL)/4n||yH<xL)continue;
  const weight=mx(0n,9n*(E-xL-yL)-4n*E);
  T+=weight*pr[i+j];ct2++;
 }
}
// exactly one actual least mark and complete moving-y layer
for(let i=0;i<n/4;i++){
 const xL=lo(i),xH=hi(i),ds=options(xL,xH);
 const yL=mx(xL,(H-xH)/4n),yH=mx(xH,up(H-xL,4n)),pH=up(5n*E,18n)-xL/2n;
 const wt=yH*mx(0n,9n*(E-xL-yL)-4n*E);
 U+=wt*rate(ds,yL);ctB++;
 for(let j=Math.floor(Number(yL*A/E));j<Number(up(pH*A,E));j++){
  const uL=mx(yL,lo(j)),uH=hi(j);
  if(uH<yL||uL>pH)continue;
  const weight=mx(0n,9n*(E-xL-2n*uL)-4n*E);
  if(weight===0n)continue;
  V+=weight*rate(ds,uL);ctL++;
 }
}
// every non-giant true rank3 (with the cap at y=x if x>1/4)
for(let i=0;i<n/3;i++){
 const xL=lo(i),xH=hi(i),aL=E-2n*xH,aH=E-2n*xL,ds=options(xL,xH);
 const c=mx(xL,H-xH);
 let score=up(aH,4n);
 if(xL>=E/4n){
   const reduction=(9n*aL-E)*aL*(4n*xL-E)/(8n*E*xH);
   score=mx(0n,score-reduction);
 }
 W+=score*rate(ds,c);ctN++;
}
const pieces=[up(T*Q,E*RS*A*A),up(U*Q,E*E*RS*A),up(V*Q,E*RS*A*A),up(W*Q,E*RS*A)];
let K=pieces.reduce((a,b)=>a+b,0n);
const oldK5=1940994692555748264453088n,HIGH=2921686087754630816875462n,IP=20782326542508858767070n;
const D=8n*up((K+oldK5+HIGH)*IP,Q),goal=20n*Q-D;
const oldI=26087988804326045144292n,newI=19933340493632937479615n;
const dOld=8n*up((K+oldK5+HIGH)*oldI,Q),dNew=8n*up((K+oldK5+HIGH)*newI,Q);
console.log(JSON.stringify({receipts,ct:[ct2,ctB,ctL,ctN],pieces,K,D,goal,dOld,dNew},(k,x)=>typeof x==="bigint"?x.toString():x));

function same(x,y){if(String(x)!==String(y))throw Error("receipt "+x+" != "+y)}
[901500,3000,2807179,4000].forEach((x,i)=>same([ct2,ctB,ctL,ctN][i],x));
["112637744307317314291461","428640232159344845677987","97195175264635993762966","244183798729816994221328"].forEach((x,i)=>same(pieces[i],x));
same(K,"882656950461115147953742");same(D,"955211878543120321058360");same(goal,"19044788121456879678941640");
same(dOld,"1199074451179509977642424");same(dNew,"916190185907076781068168");
["642315607402244908114260","623628720171630274756520","598086190859745895351550","582786238044471357649662","573639215337668155459511","565125212640230317050483","562464114660809560627915"].forEach((x,i)=>same(receipts[i][1],x));
console.log("All exact receipts passed.");
