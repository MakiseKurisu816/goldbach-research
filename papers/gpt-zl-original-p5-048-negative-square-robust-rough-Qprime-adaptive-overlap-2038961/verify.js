"use strict";
// The fixed singleton microticks are indexed by literal upper angle-bin index.
// The reverse band rates are the exact output of reverse-table.js.
// No proposed floating optimizer, independent arithmetic, or numerical root fit is used.
const coeff=[0,0,0,0,0,0,0,0,0,0,0,0,0,-738788,-720702,-702890,-685350,-668080,-651079,-634346,-617879,-601677,-585738,-570061,-554644,-539486,-524586,-509941,-495551,-481413,-467527,-453890,-440501,-427358,-414461,-401806,-389393,-377221,-365286,-353588,-342125,-330895,-319896,-309128,-298587,-288273,-278183,-268315,-258669,-249242,-240031,-231036,-222255,-213685,-205324,-197171,-189219,-181480,-151153,-111557,-59826,0,0];
const rate=["3669339484642520092836651","3670119749156292629492425","3670265768681388633995099","3669405685620461951760953","3667025470245232849447693","3667505566060633423728132","3667651403529484261793392","3668543003021125335478177","3668159592165936087254846","3668814262735981645841512","3669363539665376346043178","3667322449111955460671730","3655125335693716374145599","3646544518221196658558309","3641085671055676763389629","3640569557551852743097622","3637824574116551352083490","3640937154498321151246045","3645985280781322771248494","3666568092896538220583189","3670998221976074671375441","3670228594168976726338272","3669465386698954951818956","3669776986619036819941024","3670364384684661990142169","3670691793353207009768707","3669743982972995783268199","3668584426041012539199665","3666705156229701278258705","3667400624084740801330186","3666890496549464033289102","3667856534381859635056627","3668273568533211783084264","3669538106766640692451175","3667193292245582667427665","3642650033692047181905080","3637653967919964373566060","3645635813726445162296845","3644365278829625833686003","3636507732305235160192880","3623470259246634218655684","3611307517464488060567738","3602639716326246179604294","3594799987666804733043259","3594799987666804733043259","3594799987666804733043259"].map(BigInt);

function main(rate, singles, ln=293n,ld=250n,step=100){
 const E=1000000n,T=10n**24n;
 const ml=(a,b)=>a<b?a:b, mx=(a,b)=>a>b?a:b;
 const KL=3594799988326329221601761n,KU=3809192926498283360909527n,IQ=3706917102047900170838447n;
 const MS=Array(47).fill(0n),Rs=[...rate,KL],count=[0,0],sel=[0,0];
 function idx(l,u){
   if(l<48000||u>500000||l>u)return 46;
   const j=Math.floor((l-48000)/10000);
   const hi=Math.min(500000,58000+10000*j);
   if(j>=46||u>hi)return 46;
   return j;
 }
 function best(...k){return k.reduce((a,b)=>Rs[a]>=Rs[b]?a:b);}
 function label(t){return singles[Math.floor(t/4000)+1]??0;}
 function H2(t){return 30n*t*t*E**3n-100n*t**3n*E**2n+120n*t**4n*E-48n*t**5n;}
 let I2=0n,I3=0n;
 for(let l=48000;l<500000;l+=step){
   const u=Math.min(500000,l+step), A=E+BigInt(label(l)), L=BigInt(l), U=BigInt(u);
   const prod=U*(E-U),z=ml(T*A*A/prod,T*ln*H2(L)/(ld*E**3n*prod));
   const w=z*BigInt(u-l)/E,k=idx(l,u);
   MS[k]+=w;I2+=w;count[0]++;if(k<46)sel[0]++;
 }
 const S=BigInt(step);
 for(let l=48000;3*(l+step)<=1000000;l+=step){
   const u=l+step,L=BigInt(l),U=BigInt(u),kX=idx(l,u),ax=E+BigInt(label(l));
   for(let m=l;u+2*(m+step)<=1000000;m+=step){
     const v=m+step,M=BigInt(m),V=BigInt(v),N=E-L-M,W=E-U-V;
     const pol=E*E-2n*(L*L+M*M+N*N);
     count[1]++;if(pol<=0n)continue;
     const a=ax+BigInt(label(m)),prod=U*V*W;
     const z=ml(T*a*a*E/prod,T*ln*60n*pol/(ld*E*E));
     const w=z*S*S/(E*E*(l===m?2n:1n));
     const zL=1000000-u-v,zU=1000000-l-m,k=best(kX,idx(m,v),idx(zL,zU),idx(1000000-zU,1000000-zL));
     MS[k]+=w;I3+=w;if(k<46)sel[1]++;
   }
 }
 const I=I2+I3,pZ=MS.reduce((s,m,i)=>s+m*Rs[i]/T,0n);
 const loss=(KU*(IQ-I)+T-1n)/T,hh=(pZ-loss)*ld**2n/ln**2n;
 return {step,lambda:[ln.toString(),ld.toString()],I2:String(I2),I3:String(I3),I:String(I),pZ:String(pZ),loss:String(loss),hh:String(hh),count,sel,by:MS.map(String)};
}

const z=main(rate,coeff,581n,500n,100);
const actual=[z.I2,z.I3,z.I,z.pZ,z.loss,z.hh,...z.count.map(String),...z.sel.map(String)];
const want=["1694758396836665271634826","565105490407568108897735","2259863887244233380532561",
 "8265200845268609784945555","5512104870096728555781614","2038961828507944659753304","4520","6106133","4520","4551452"];
if(JSON.stringify(actual)!==JSON.stringify(want))throw Error("actual robust overlap receipts");
console.log(JSON.stringify({receipts:actual,by:z.by}));
