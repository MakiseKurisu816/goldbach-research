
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

function options2(xL,xH,yL,yH){
 const low=xL+yL, high=xH+yH,ds=options(low,high);
 const dx=vv(xL,xH),dy=vv(yL,yH);
 if(dx>H&&dx>2n*xH+100n&&dx>xH+2n*yH+100n)ds.push({R:dx-high,c:E});
 if(dy>H&&dy>2n*yH+100n&&dy>yH+2n*xH+100n)ds.push({R:dy-high,c:E});
 return ds;
}
let sumK=0n,ct=0;const n=Number(A);
for(let j=1;j<n/4;j++){
 const yL=lo(j),yH=hi(j);
 const bound=mn(B(j+1),A-4n*B(j));
 for(let i=0;i<=Number(bound);i++){
  const xL=lo(i),xH=hi(i);
  if(xL>yH||xL+4n*yL>E)continue;
  const delta=mx(0n,4n*(xL+yL)-E);
  const score=mx(0n,8n*E-E*delta*delta/(3n*xH*yH));
  if(score===0n)continue;
  sumK+=score*rate(options2(xL,xH,yL,yH),yL);ct++;
 }
}
const tiny=up(16n*Q,3n*A),raw=up(sumK*Q,E*RS*A*A),K5=tiny+raw;
const K3=882656950461115147953742n,Khi=2502912669492620316634584n,I=19933340493632937479615n;
const debit=8n*up((K3+K5+Khi)*I,Q),threshold=20n*Q-debit;
const rec={receipts,ct,tiny,raw,K5,debit,threshold};console.log(JSON.stringify(rec,(k,x)=>typeof x==="bigint"?x.toString():x));

function same(x,y){if(String(x)!==String(y))throw Error("receipt "+x+" != "+y)}
same(ct,3605398);same(tiny,"444444444444444444445");same(raw,"1408898066128166720602479");
same(K5,"1409342510572611165046924");same(debit,"764628929078660850197872");same(threshold,"19235371070921339149802128");
["642315607402244908114260","623628720171630274756520","598086190859745895351550","582786238044471357649662","573639215337668155459511","565125212640230317050483","562464114660809560627915"].forEach((x,i)=>same(receipts[i][1],x));
console.log("All exact receipts passed.");
