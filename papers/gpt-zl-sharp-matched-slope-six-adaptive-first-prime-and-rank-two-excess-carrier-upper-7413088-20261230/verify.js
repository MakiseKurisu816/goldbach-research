'use strict';
const S=10n**30n, CD=(a,b)=>(a+b-1n)/b;
const R=(a,b)=>a*S/b, RU=(a,b)=>CD(a*S,b), ML=(a,b)=>a*b/S,MU=(a,b)=>CD(a*b,S);
const DL=(a,b)=>a*S/b,DU=(a,b)=>CD(a*S,b);
const cl=561459483549455679991050531884n,
      cu=561459483584315672776236460064n;

const DT=R(570850n,1000000n), Db=R(499800n,1000000n),
      type2=57n*S/32n, dreserve=R(40n,1000000n);
function ee(t){
 if(t<0n||t>3n*S)throw Error('exponential domain');
 let lo=S,up=S,a=S,b=S;
 for(let i=1n;i<=42n;i++){a=a*t/(S*i);b=CD(b*t,S*i);lo+=a;up+=b;}
 return [lo,up+CD(b,13n)];
}
const GL=t=>6n*t-6n*MU(t,t)+2n*ML(t,ML(t,t)),
      GU=t=>6n*t-6n*ML(t,t)+2n*MU(t,MU(t,t)),
      FL=t=>{const a=6n*ML(t,ML(S-t,S-t)),b=693n*ML(t,3n*S/4n-t)/100n;return a>b?a:b;},
      FU=t=>{const a=6n*MU(t,MU(S-t,S-t)),b=CD(693n*MU(t,3n*S/4n-t),100n);return a>b?a:b;},
      gL=t=>DL(S-FU(t),t),gU=t=>DU(S-FL(t),t),
      mn=(a,b)=>a<b?a:b,mx=(a,b)=>a>b?a:b;
const dL=t=>mn(S-t,type2-5n*t)/2n-dreserve,
      dU=t=>CD(mn(S-t,type2-5n*t),2n)-dreserve;
const K0=7617191336247359674293167683610n;
const km=3470451949765296265504977164801n,
p6=103895121666362766058500000000n, d6=698591075200000000000000000n,
I6L=-204973402618804243680852322703n,I6U=-204973402618804243680852309186n;
function regime(J){
 const endU=RU(J,3000000n), PP=dL(endU),
       qm=mn(R(570850n,3000000n),PP/2n), m=PP/6n;
 const att=DU(S,ee(18n*m+30n*ML(m,m)-2n*MU(m,MU(m,m)))[0]);
 const np=800n, nu=256n;
 let extra=0n,pc=0n;
 function yval(x,j){
   const c=2n*S*(nu-j)+x*(4n*j-nu);
   return [c/(3n*nu),CD(c,3n*nu)];
 }
 for(let i=0n;i<np;i++){const a=R(np+i,2n*np), b=RU(np+i+1n,2n*np);
   for(let j=0n;j<nu;j++){
    const u0=yval(a,j),u1=yval(a,j+1n),u2=yval(b,j),u3=yval(b,j+1n),
      y=[u0[0],u1[0],u2[0],u3[0]].reduce(mn);
    const p=ML(qm,a),q=ML(qm,y);
    const z=MU(S-FL(p),MU(S-FL(q),ee(GU(q))[1]))-att;
    if(z<=0n) continue;
    extra+=CD(MU(DU(z,ML(a,ML(y,y))),CD(4n*b-2n*S,3n)),2n*np*nu);pc++;
   }
 }
 const Lcost=att+extra;
 const nt=1200n,nv=256n,step=J-570850n,Den=3000000n*nt;
 let lead=0n,bad=0n,bc=0n;
 for(let i=0n;i<nt;i++){
   const tL=R(570850n*nt+i*step,Den), tU=RU(570850n*nt+(i+1n)*step,Den);
   const qL=mn(tL,dL(tU)/2n), qU=mn(tU,CD(dU(tL),2n));
   const L=ee(GL(qL))[0]-Lcost;
   if(L<=0n)throw Error('lost positivity');
   lead+=ML(gL(tU),ML(DL(cl,qU),L))*step/Den;
   if(tU<=dL(tU)/2n)continue;
   const w=tU-qL;
   for(let j=0n;j<nv;j++){
     const yL=(qL*(nv-j)+tL*j)/nv,
       yU=CD(qU*(nv-j-1n)+tU*(j+1n),nv),d=Db-tU-yU;
     if(d<=0n)throw Error('bad residual');
     const h=DU(2n*ee(GU(CD(d,3n)))[1],d);
     bad+=CD(MU(gU(tL),MU(w,MU(gU(yL),h)))*step,Den*nv);bc++;
   }
 }
 const K=K0-lead+bad, seam=MU(K,d6),net=MU(K-km,p6)+seam,
       L6=-MU(K,-I6L)-net,U6=-ML(km,-I6U)+net;
 const q3min=PP+R(20n,1000000n) - (J===668670n?RU(1n,3n):S/4n);
 // q3 uses D_pack-t-s+epsilon_1, here conservatively ignore positive epsilon_1.
 if(q3min<10000000000000000000000n)throw Error('insufficient last group reserve');
 return Object.fromEntries(Object.entries({J,PP,qm,att,extra,pc,Lcost,lead,bad,bc,K,q3min,seam,L6,U6}).map(([k,v])=>[k,v.toString()]));
}
const result=[regime(668670n),regime(731700n)];
const expected=[{
 J:'668670', PP:'333360000000000000000000000000', qm:'166680000000000000000000000000',
 att:'335429194296089244529999878796', extra:'25371740148689850145193187403', pc:'137507', Lcost:'360800934444779094675193066199',
 lead:'226151460439920539447145923660', bad:'22048379661524784489869545935', bc:'235520',
 K:'7413088255468963919335891305885', q3min:'46666666666666666666666666',
 seam:'5178717294940555784638866378', L6:'-1934285319599211242280961989549', U6:'-296550948806214140029154241922'
},{
 J:'731700', PP:'280835000000000000000000000000', qm:'140417500000000000000000000000',
 att:'403320600773111822375439006014', extra:'27819985097493914981813246571', pc:'145309', Lcost:'431140585870605737357252252585',
 lead:'314586350132060426639156059627', bad:'73039623614237337059595644786', bc:'263680',
 K:'7375644609729536584713607268769', q3min:'30855000000000000000000000000',
 seam:'5152559498204041343912814786', L6:'-1922693998199081225900944837070', U6:'-300467318732680643217409350077'
}];
for(let i=0;i<2;i++) for(const [k,v] of Object.entries(expected[i])) if(result[i][k]!==v) throw Error(i+': '+k+': '+result[i][k]);
console.log(JSON.stringify(result,null,2));
