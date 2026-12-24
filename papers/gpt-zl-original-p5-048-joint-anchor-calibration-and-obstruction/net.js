"use strict";
// Pass the three JSON outputs from the tariffs, angles, and small semiprime directors.
function calculate(A,k,sm){
 const P=10n**28n,S=10n**16n,ce=(n,d)=>(n+d-1n)/d;
 const rank=[4,3,5,2,6,1,0];let wide=0n;
 for(let j=0;j<6;j++){
  const c=A.result[rank[j]],d=A.result[rank[j+1]];
  const dp=BigInt(d.upper)-BigInt(c.upper),dn=BigInt(c.lower)-BigInt(d.lower);
  if(dp<0n||dn<0n)throw Error("wrong tariff order");
  wide+=(dp*BigInt(k.rp[j])+dn*BigInt(k.rm[j]))/S;
 }
 const I=6786912252717087n*(P/S); // true upper B_b minus true lower B_a from the rank-six CDF check
 const Im=BigInt(A.r2[1])+BigInt(k.triOut.nu)*(P/S);
 const Ua=BigInt(A.result[0].upper),La=BigInt(A.result[0].lower);
 const Ub=21994462165367486205622221000n,Lb=17716322952833621151382084000n;
 const small=BigInt(sm.total),ta=ce(43n*BigInt(A.tail),20n),tb=12544n*10n**19n;
 const aCap=ce(Ua*I+(Ua-La)*Im,P)-wide-small+ta;
 const bCap=ce(Ub*I+(Ub-Lb)*Im,P)+tb;
 // True complete high-even angular positive and negative sums, originally at 10^24.
 const si=[270039244711782181032n,13257415709688235004n,10425663794504593n,5441560789429380n,99531910401n,13550n,336n].reduce((x,y)=>x+y,0n);
 const sj=[1298487844916297018923n,3300837401363913279n,46670450421302674n,5441560789429380n,99531910401n,13550n,336n].reduce((x,y)=>x+y,0n);
 const hCap=ce(1176n*(23n*si+20n*sj)*10n**4n,2000n);
 const target=1528436271601467312156238n*1000n,cap=aCap+bCap+hCap;
 const got=[wide,small,Im,aCap,bCap,hCap,cap,cap-target].map(String);
 const expected="2917141243132642370655306740,765516992006579870030304211,4150124345913901334735933100,35552917489101583187622955427,16703054886320070473722288866,191411663677093349748447840,52447384039098747011093692133,50918947767497279698937454133";
 if(got.join(",")!==expected)throw Error(got.join(","));
 return {scale:String(P),wide:String(wide),small:String(small),Iminus:String(Im),aCap:String(aCap),bCap:String(bCap),highCap:String(hCap),cap:String(cap),target:String(target),conditionalPrimeRequired:String(cap-target)};
}
if(typeof process!=="undefined"&&process.argv.length===5){
 const fs=require("node:fs");console.log(JSON.stringify(calculate(...process.argv.slice(2).map(f=>JSON.parse(fs.readFileSync(f,"utf8"))))));
}
