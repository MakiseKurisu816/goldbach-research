"use strict";
const T=10n**12n;
function floor(n,d){return n>=0n?n/d:-((-n+d-1n)/d);}
function ceil(n,d){return -floor(-n,d);}
function check(x,msg){if(!x)throw Error(msg);}
function add([n,d],[a,b]){return [n*b+a*d,d*b];}
function mul([n,d],a){return [n*a,d];}
function lt(a,b,c,d){check(a*d<c*b,"strict rational bound failed");}
function atanSeries(q,K){let z=[0n,1n];for(let k=0n;k<K;k++)z=add(z,[k%2n?-1n:1n,(2n*k+1n)*q**(2n*k+1n)]);return z;}
let piLo=[314159265358979n,10n**14n],piHi=[314159265358980n,10n**14n];
let lo=add(mul(atanSeries(5n,12n),16n),mul(atanSeries(239n,5n),-4n));
let hi=add(mul(atanSeries(5n,13n),16n),mul(atanSeries(239n,4n),-4n));
// Need enough arctan terms for 14 decimal digits: 5^-25~3.3e-18.
lt(piLo[0],piLo[1],lo[0],lo[1]);lt(hi[0],hi[1],piHi[0],piHi[1]);
function cosSeries(n,d,K){let fact=1n,z=[1n,1n];for(let k=1n;k<=K;k++){fact*=(2n*k-1n)*(2n*k);z=add(z,[(k%2n?-1n:1n)*n**(2n*k),d**(2n*k)*fact]);}return z;}
function cosI(m,s){let [a,b]=cosSeries(2n*s*piHi[0],m*piHi[1],13n);let [c,d]=cosSeries(2n*s*piLo[0],m*piLo[1],14n);return [floor(T*a,b),ceil(T*c,d)];}
let cases=[
[1000000n,3000000n,2611151n,5,2986103n,2282816n],
[1000000n,3000000n,2611151n,7,2645255n,2608980n],
[1000000n,3000000n,2611151n,9,2591101n,2627981n],
[3000000n,8000000n,7498959n,5,2725766n,2149765n],
[3000000n,8000000n,7498959n,7,2427410n,2411881n],
[3000000n,8000000n,7498959n,9,2393819n,2409597n]];
function prove([Q,F,G,M,A,B]){let m=BigInt(M), v=[[0n,0n],[F,0n],[F,G-F/2n],[0n,G]];let co=[];for(let s=1n;s<=m/2n;s++)co.push(cosI(m,s));let min=null,idx=-1;
for(let n=1;n<4**M;n++){let s=n,ds=[],f=0n,g=0n,c=0n;for(let j=0;j<M;j++){let [x,y]=v[s%4];s=Math.floor(s/4);let d=x-y;ds.push(d);f+=x;g+=y;c+=d*d;}
let C=c*T;for(let l=1;l<=co.length;l++){let r=0n;for(let j=0;j<M;j++)r+=ds[j]*ds[(j+l)%M];C+=2n*r*co[l-1][r>=0n?1:0];}
// 2C/(m²Q²T) <= (Af+Bg)/(mQ*1e6).
let margin=(A*f+B*g)*m*Q*T-2n*C*1000000n;
if(min===null||margin<min){min=margin;idx=n;}if(margin<0n)throw Error("vertex "+M+" "+n+" "+margin);}
return [Q.toString(),M,A.toString(),B.toString(),(A+B).toString(),min.toString(),idx,co.map(c=>c.map(String))];}

let out=cases.map(prove);
const expected=[
["1000000",5,"2986103","2282816","5268919","59944437767290022500000000",79,[["309016994374","309016994375"],["-809016994375","-809016994374"]]],
["1000000",7,"2645255","2608980","5254235","174861395708114149756000000",1343,[["623489801858","623489801859"],["-222520933957","-222520933956"],["-900968867903","-900968867902"]]],
["1000000",9,"2591101","2627981","5219082","242879411365132813240000000",21759,[["766044443118","766044443119"],["173648177666","173648177667"],["-500000000001","-499999999999"],["-939692620786","-939692620785"]]],
["3000000",5,"2725766","2149765","4875531","582280149520574822500000000",79,[["309016994374","309016994375"],["-809016994375","-809016994374"]]],
["3000000",7,"2427410","2411881","4839291","1146930103979350919036000000",1343,[["623489801858","623489801859"],["-222520933957","-222520933956"],["-900968867903","-900968867902"]]],
["3000000",9,"2393819","2409597","4803416","2538437039179293824440000000",21759,[["766044443118","766044443119"],["173648177666","173648177667"],["-500000000001","-499999999999"],["-939692620786","-939692620785"]]]];
check(JSON.stringify(out)===JSON.stringify(expected),"exact receipt mismatch");
// m2 pair and m3 exact constants, rational coefficient proof from all vertices.
for(let [Q,F,G] of [[1000000n,3000000n,2611151n],[3000000n,8000000n,7498959n]]){
 const v=[[0n,0n],[F,0n],[F,G-F/2n],[0n,G]];
 for(let M of [2,3])for(let n=0;n<4**M;n++){let s=n,ds=[],f=0n,g=0n;for(let j=0;j<M;j++){let [x,y]=v[s%4];s=Math.floor(s/4);ds.push(x-y);f+=x;g+=y;}
 if(M===2){let d=ds[0]-ds[1];check(d*d<= (F+2n*G)*f+G*g,"m2");}
 else {let D=(ds[0]-ds[1])**2n+(ds[1]-ds[2])**2n+(ds[2]-ds[0])**2n;
 check(D*F<=2n*(F*F+G*G)*f+2n*F*F*g,"m3");}
 }
}
for(let r of out)console.log(JSON.stringify(r));