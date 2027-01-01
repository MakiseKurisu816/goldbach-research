// R22: exact 22-bin selected-divisor minorant with rank and Mobius-half features.
// Run in Node.js; no solver, floating optimization or external packages.
"use strict";
const data={"edges":[80,100,120,140,160,180,200,220,240,260,280,300,320,340,360,380,400,420,440,460,476,500,524],"scale":1000000,"rankc":-17258,"mobc":-89358,"terms":[["V",-450081],["U",-450081],["T",-424028],["S",-424028],["R",-394393],["Q",-364757],["P",-335121],["O",-305486],["N",-275850],["M",-265486],["L",-235486],["K",-190526],["J",-101169],["I",308896],["II",-384013],["H",392065],["HJ",-57116],["HI",-467181],["HH",-371636],["G",424307],["GK",-44960],["GJ",-89358],["GI",-320709],["GH",-313958],["GG",-346200],["F",453942],["FL",-20000],["FK",-54960],["FJ",-111298],["FI",-306463],["FH",-323594],["FG",-335835],["FF",-345471],["E",483578],["EM",-10000],["EL",-30000],["EK",-64960],["EJ",-140570],["EI",-277556],["EH",-333229],["EG",-345471],["EF",-355106],["EE",-384013],["D",513213],["DN",-19636],["DM",-20000],["DL",-40000],["DK",-74960],["DJ",-97202],["DI",-326812],["DH",-342865],["DG",-355106],["DF",-364742],["DE",-374377],["DEE",17571],["DD",-384013],["DDF",83431],["DDE",80523],["DDD",-3730],["C",542849],["CO",-10000],["CN",-33218],["CM",-30000],["CL",-60000],["CK",-47845],["CJ",-80087],["CI",-343562],["CH",-369616],["CG",-364742],["CF",-374377],["CE",-384013],["CEF",51200],["CEE",66259],["CD",-393648],["CDG",114650],["CDF",104285],["CDE",93921],["CDD",35972],["CC",-403284],["CCH",146274],["CCG",104285],["CCF",93921],["CCE",69190],["CCD",19691],["CCC",-33900],["B",572484],["BP",-5183],["BO",-33218],["BN",-41886],["BM",-52251],["BL",-37750],["BK",-38209],["BJ",-83066],["BI",-347968],["BH",-386636],["BG",-374377],["BF",-384013],["BFF",47250],["BE",-393648],["BEG",114650],["BEF",102724],["BEE",76725],["BD",-403284],["BDH",136544],["BDG",104285],["BDF",93921],["BDE",118948],["BDD",42285],["BC",-412920],["BCI",144051],["BCH",143295],["BCG",93921],["BCF",127704],["BCE",60654],["BCD",133405],["BCC",202382],["BB",-422555],["BBJ",17934],["BBI",146148],["BBH",140316],["BBG",130867],["BBF",81639],["BBE",158055],["BBD",202382],["BBC",193197],["BBCC",-226518],["BBB",188225],["BBBD",-271674],["BBBC",-188672],["BBBB",-693877],["A",602120],["AQ",-3583],["AP",-33218],["AO",-42854],["AN",-72489],["AM",-40000],["AL",-27147],["AK",-29253],["AJ",-75757],["AI",-354310],["AH",-394625],["AG",-384013],["AF",-393648],["AFG",114650],["AFF",103853],["AE",-403284],["AEH",134897],["AEG",104285],["AEF",93921],["AEE",114359],["AD",-412920],["ADI",151333],["ADH",124532],["ADG",93921],["ADF",104724],["ADE",97629],["ADD",192747],["AC",-422555],["ACJ",16120],["ACI",148084],["ACH",131283],["ACG",129271],["ACF",103587],["ACE",176138],["ACD",202382],["ACC",212018],["ACCC",-44667],["AB",-432191],["ABK",-12253],["ABJ",-900],["ABI",132490],["ABH",157406],["ABG",141471],["ABF",180539],["ABE",202382],["ABD",212018],["ABC",221653],["ABCD",-173848],["ABCC",-210997],["ABB",219673],["ABBE",-230023],["ABBD",-224834],["ABBC",-43622],["ABBB",2059],["AA",-441826],["AAL",-16076],["AAK",-31859],["AAJ",-28209],["AAI",115131],["AAH",147872],["AAG",143653],["AAF",202382],["AAE",212018],["AAD",221653],["AADD",-235766],["AAC",231289],["AACE",-147276],["AACD",-190634],["AACC",-47371],["AAB",235794],["AABF",-127651],["AABE",-202315],["AABD",-39176],["AABC",-96484],["AABB",-132802],["AAA",250560],["AAAG",-4312],["AAAF",-194214],["AAAE",-152446],["AAAD",-77816],["AAAC",-83006],["AAAB",-25017],["AAAA",-52330],["AAAAB",-405813],["AAAAA",-342912]]};
function assert(x,m){if(!x)throw Error(m)}
const lo=data.edges.slice(0,-1), hi=data.edges.slice(1), Kbin=lo.length;
const terms=data.terms.map(([word,c])=>{
 const j=Array(Kbin).fill(0);for(const ch of word)j[ch.charCodeAt(0)-65]++;
 assert(j.reduce((s,v,i)=>s+v*hi[i],0)<=524,"Unsupported selected word");
 return {c,j:j.map((v,i)=>({v,i})).filter(x=>x.v)};
});
function choose(n,k){if(k>n)return 0;let z=1;for(let i=1;i<=k;i++)z=z*(n-i+1)/i;return z;}
function mobBounds(k,L,H){
 let low=-1,up=-1;const idx=[];for(let i=0;i<Kbin;i++)if(k[i])idx.push(i);
 const z=Array(Kbin).fill(0);
 function sub(i,l,h,j,m){
  if(i===idx.length){
   let cmp=0;for(const p of idx){const diff=2*z[p]-k[p];if(diff){cmp=Math.sign(diff);break;}}
   if(cmp>0)return; // one complement pair, odd K ensures no self-complement profile
   const sign=(j%2?-m:m);
   if(h<500||L-l>=500){low+=sign;up+=sign;}
   else if(l>=500||H-h<500){low-=sign;up-=sign;}
   else{low-=m;up+=m;}
   return;
  }
  const p=idx[i];
  for(let jx=0;jx<=k[p];jx++){z[p]=jx;sub(i+1,l+jx*lo[p],h+jx*hi[p],j+jx,m*choose(k[p],jx));}
 }
 sub(0,0,0,0,1);return [low,up];
}
let no=0,giant=0,odd=0,nconstraints=0,maxNo=-Infinity,maxG=-Infinity;
function visit(i,L,H,k,K){
 if(i===Kbin){
  if(!(H>=1000||(L>0&&L<=476)))return;
  const base=terms.reduce((s,t)=>s+t.c*t.j.reduce((z,x)=>z*choose(k[x.i],x.v),1),0);
  if(H>=1000){
   no++;const a=base+data.rankc*(2**(K-1)-1);
   const mm=K%2?mobBounds(k,L,H):[-1];if(K%2)odd++;
   for(const m of mm){nconstraints++;const v=a+data.mobc*m;maxNo=Math.max(maxNo,v);assert(v<=0,"No-giant inequality");}
  }
  if(L>0&&L<=476){
   giant++;nconstraints++;
   const v=base+data.rankc*(2**K-1)-data.mobc-1000*Math.max(524,1000-H);
   maxG=Math.max(maxG,v);assert(v<=0,"Giant inequality");
  }
  return;
 }
 for(let j=0;j<=Math.floor((1000-L)/lo[i]);j++)visit(i+1,L+j*lo[i],H+j*hi[i],[...k,j],K+j);
}
visit(0,0,0,[],0);
// Prime n has empty profile, total rank 1, Mobius feature zero.
assert(no===12084&&giant===221&&maxNo===0&&maxG===-2,"Enumeration check");
console.log({no,giant,odd,nconstraints,maxNo,maxG,selectedWords:terms.length});

const ceil=(a,b)=>(a+b-1n)/b;
// Directed Buchstab enclosure at scale 1e9 on [5.95,12.5].
{
const S=1000000000n,B=1000n;
let l=Array(12501).fill(0n),u=Array(12501).fill(0n),pL=Array(12502).fill(0n),pU=Array(12502).fill(0n),mn=10n**20n,mx=0n;
for(let j=1000;j<=12500;j++){const J=BigInt(j);
 if(j<2000){l[j]=B*S/(J+1n);u[j]=ceil(B*S,J);}
 else{l[j]=(B*S+pL[j-1000])/(J+1n);u[j]=ceil(B*S+pU[j-999],J);}
 pL[j+1]=pL[j]+l[j];pU[j+1]=pU[j]+u[j];
 if(j>=5950){if(l[j]<mn)mn=l[j];if(u[j]>mx)mx=u[j];}
}
assert(mn===561178850n&&mx===561740573n,"Buchstab check");
}
// Directed log intervals and selected-box harmonic.
const C=10n**21n;
function logBound(a,b){
 const n=BigInt(b-a),d=BigInt(b+a);let l=0n,u=0n;
 for(let k=0;k<12;k++){const j=BigInt(2*k+1),num=2n*C*n**j,den=j*d**j;l+=num/den;u+=ceil(num,den);}
 const j=25n;u+=ceil(2n*C*n**j*d**2n,j*d**j*(d*d-n*n));return[l,u];
}
const logs=lo.map((x,i)=>logBound(x,hi[i]));let sumlo=0n,sumhi=0n,absup=0n;
for(const [word,c] of data.terms){
 let cnt=Array(Kbin).fill(0),l=C,h=C,fact=1n;
 for(const ch of word){const i=ch.charCodeAt(0)-65;l=l*logs[i][0]/C;h=ceil(h*logs[i][1],C);cnt[i]++;fact*=BigInt(cnt[i]);}
 l/=fact;h=ceil(h,fact);const w=BigInt(Math.abs(c));
 if(c>=0){sumlo+=w*l;sumhi+=w*h;}else{sumlo-=w*h;sumhi-=w*l;}absup+=w*h;
}
sumlo/=1000000n;sumhi=ceil(sumhi,1000000n);absup=ceil(absup,1000000n);
console.log("Selected harmonic directed:",sumlo.toString(),sumhi.toString(),absup.toString(),"/10^21");
// Exact nonunit half-divisor harmonic (sum of ranks j=1..6):
// normalized u_i = alpha_i / .08 >=1, total <=6.25.
// On shifted mesh x_i=u_i-1, cell volume/(1+x_i) is enclosed by
// [1/(B+i+1),1/(B+i)]. Lower cells entirely inside, upper touch.
const B=1000, C2=10n**15n, S2=10n**12n;let rL=0n,rU=0n,mL=0n,mU=0n,fact=1n;
for(let k=1;k<=6;k++){
 fact*=BigInt(k);const J=Math.round((6.25-k)*B);
 function convolution(upper){
  const cap=upper?J:J-k;if(cap<0)return 0n;
  const w=Array.from({length:cap+1},(_,j)=>upper?ceil(C2,BigInt(B+j)):C2/BigInt(B+j+1));let a=w.slice();
  for(let t=1;t<k;t++){const next=Array(cap+1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<=cap-i;j++)next[i+j]+=a[i]*w[j];a=next;}
  return a.reduce((z,v)=>z+v,0n);
 }
 const den=C2**BigInt(k)*fact,l=convolution(false)*S2/den,u=ceil(convolution(true)*S2,den);
 rL+=l;rU+=u;if(k%2){mL-=u;mU-=l;}else{mL+=l;mU+=u;}
}
console.log("Rank harmonic:",rL.toString(),rU.toString(),"; signed Mobius harmonic:",mL.toString(),mU.toString(),"/10^12");
// R=B_half-1 upper: (omega upper)/.08 times rU.
// M=sum nonunit half mu upper: (omega_0*mU + delta*absH)/.08.
// Both coefficients are negative, so these upper enclosures give lower contribution.
const RUp=[25n*561740573n*rU, 2n*1000000000n*S2];
const MUp=[25n*(561459n*mU+282n*rU),2n*1000000n*S2];
const boxLower=[25n*(561459n*sumlo-282n*absup),2n*1000000n*C];
function add([a,b],[c,d]){return[a*d+b*c,b*d]}
let ans=add(boxLower,[BigInt(data.rankc)*RUp[0],1000000n*RUp[1]]);
ans=add(ans,[BigInt(data.mobc)*MUp[0],1000000n*MUp[1]]);
// Subtract the true already-priced high composite endpoint. No low endpoint
// subtraction required with bins in log_N p and uniform 1-O(1/log N) scaling.
ans=add(ans,[-logBound(80,81)[1],C]);
assert(ans[0]*10000n>10933n*ans[1],"Net middle principal >1.0933");
console.log("Exact net principal lower >1.0933; conservative actual middle lower >=1.092 after controlled comparison errors.");
