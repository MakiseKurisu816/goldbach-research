// Exact finite native BB residual director, original fixed b=.048.
const ce=(a,b)=>(a+b-1n)/b;
const ck=(n,a,b)=>{if(a!==b)throw Error(n+":"+a+" != "+b)};
function positive(){
 const Q=10n**15n,J=120000,S=125*J/12;
 let dl=Array(J+1).fill(Q),du=Array(J+1).fill(Q),RU=new Float64Array(S+1);
 for(let i=0;i<=J;i++)RU[i]=Number(Q);
 for(let i=J;i<S;i++){
  const c=i%(J+1),n=(i+1)%(J+1),a=(i-J)%(J+1),b=(i+1-J)%(J+1);
  let l=dl[c]-ce(du[a],BigInt(i)),u=du[c]-dl[b]/BigInt(i+1);
  if(l<0n)l=0n;if(u<0n)u=0n;if(u>Q)u=Q;if(l>u)throw Error('Dickman crossing');
  dl[n]=l;du[n]=u;RU[i+1]=Number(u);
 }
 let O=Array(J+1).fill(0n),OL=new Float64Array(S+1),hup=ce(Q,BigInt(J));
 for(let i=J;i<=2*J;i++){O[i%(J+1)]=Q*BigInt(J)/BigInt(i);OL[i]=Number(O[i%(J+1)]);}
 for(let i=2*J;i<S;i++){
  const c=i%(J+1),n=(i+1)%(J+1),a=(i-J)%(J+1);
  const lower=O[a]>hup?O[a]-hup:0n;
  O[n]=(BigInt(i)*O[c]+lower)/BigInt(i+1);OL[i+1]=Number(O[n]);
 }
 let sum=0n,den=125n*BigInt(J),den3=den**3n;
 const kfloor=i=>{const t=6n*BigInt(i);return Q*(3n*t*den*den-8n*t*t*den+4n*t**3n)/den3};
 for(let i=J;i<S-2*J;i++){
  let x=BigInt(OL[i])-hup;if(x<0n)x=0n;
  const sj=S-i-1;
  let o=BigInt(OL[sj])-hup;if(o<0n)o=0n;
  const rt=ce(BigInt(RU[sj-J])*BigInt(J),BigInt(sj));
  let f=o-rt;if(f<0n)f=0n;
  const a=kfloor(i),bb=kfloor(i+1),k=a<bb?a:bb;
  sum+=k*x*f;
 }
 const lower=125n*sum/(6n*BigInt(J)*Q*Q);
 ck('positive marked integral',lower,12099437493979904n);
 return lower;
}
const Q=10n**27n,J=25000,bj=1200,marked=positive()*10n**12n,IZ=3208757358633068391815996038n;
const raw=marked*IZ/Q;ck('positive marked paired lower',raw,38824159094128869100325655068n);
let Wu=[null],Wl=[null],rm=[];
for(let r=1;r<=20;r++){
 let L=Array(J+1).fill(0n),U=Array(J+1).fill(0n);
 for(let i=r*bj;i<J;i++){
  const du=r===1?ce(Q,BigInt(i)):ce(Wu[r-1][i+1-bj],BigInt(i));
  const dl=r===1?Q/BigInt(i+1):Wl[r-1][i-bj]/BigInt(i+1);
  U[i+1]=U[i]+du;L[i+1]=L[i]+dl;
 }
 Wu.push(U);Wl.push(L);rm.push(r===1?Q:Wu[r-1][J-bj]);
}
const knownrm=["1000000000000000000000000000","2987759739870028387695573619","3691937003892294363795265296","2539025040214267988638274512","1095426156320235806088430648","315210511921894789463525485","62526014883989678906934250","8686861819221570107292137","848116832871118906628418","57747689670469678269998","2691117414638424656822","83134111632941207101","1620801421563022690","18522784871996527","110886459209358","290995364281","247393080","41222","2200","1000"].map(BigInt);
for(let i=0;i<20;i++)ck('rank mass '+(i+1),rm[i],knownrm[i]);
const density=(r,i)=>r===1?[Q*BigInt(J)/BigInt(i+1),ce(Q*BigInt(J),BigInt(i))]:i<r*bj?[0n,0n]:[Wl[r-1][i-bj]*BigInt(J)/BigInt(i+1),ce(Wu[r-1][i+1-bj]*BigInt(J),BigInt(i))];
const kval=i=>{let z=BigInt(i),j=BigInt(J);return Q*(3n*z*j*j-8n*z*z*j+4n*z*z*z)/(j*j*j)};
const ints=[];
for(let r=2;r<=5;r++){
 let arr=[];
 for(let k=1;k<r;k++){
  let su=0n,sl=0n;
  for(let i=bj;i<J/2;i++){
   if(i<k*bj||J-i-1<(r-k)*bj)continue;
   const [a,b]=density(k,i),[c,d]=density(r-k,J-i-1),v=kval(i),w=kval(i+1);
   const kl=v<w?v:w,ku=(v>w?v:w)+ce(2n*Q,BigInt(J*J))+1n;
   sl+=a*c*kl;su+=b*d*ku;
  }
  arr.push([sl/(Q*Q*BigInt(J)),ce(su,Q*Q*BigInt(J))]);
 }
 ints.push(arr);
}
const exints=[[["668469403640187122709306475","668832790926235784014993521"]],[["1827175878514200242957361049","1828738328691344727372416971"],["659249287268714775252232538","659968867541525877389255028"]],[["2000058984853688595499637367","2002665712687397815315680953"],["1733833853256551449325272427","1736290764739987167380566499"],["244576578482221471668097687","245096184971683688180776129"]],[["1180444392077799463769846304","1182694399783427004913617703"],["1793296364989186080984467186","1796699012103922305269033878"],["622403046067560941331360732","623939384638473803216969747"],["42911548650123956421142070","43068845384752601115518629"]]];
for(let i=0;i<ints.length;i++)for(let j=0;j<ints[i].length;j++)for(let k=0;k<2;k++)ck('integral '+i+','+j+','+k,ints[i][j][k],BigInt(exints[i][j][k]));
const neg2=ints[0][0][1],neg3=297165210280305443936937000n,
neg4=ints[2][0][1]+ints[2][2][1]-ints[2][1][0],
neg5=ints[3][1][1]+ints[3][3][1]-ints[3][0][0]-ints[3][2][0];
ck('negative2',neg2,668832790926235784014993521n);
ck('negative4',neg4,513928044402530054171184655n);
ck('negative5',neg5,36920419343314501283345471n);
const choose=(n,k)=>{let z=1n;for(let j=1;j<=k;j++)z=z*BigInt(n-j+1)/BigInt(j);return z};
let m68=0n,m9=0n,max=0n;
for(let r=6;r<=20;r++){
 const n=BigInt(r),U=r%2===0?ce(2n*Q*choose(r-2,Math.floor((r-2)/2)),n)+ce(24n*Q*choose(r-4,Math.floor((r-4)/2)),n**3n):ce(4n*Q*choose(r-3,Math.floor((r-3)/2)),n*n);
 const v=ce(U*rm[r-1],Q);
 if(r<=8){m68+=v;if(U>max)max=U;}else m9+=v;
}
const low=neg2+neg3+neg4+neg5+m68;
ck('rank6-8 mass',m68,776970280135595355492294816n);
ck('rank>=9 mass',m9,1683644792823111489205751n);
ck('pointwise cap',max,5281250000000000000000000000n);
ck('low mass',low,2293816745087981138898755463n);
const K=6025185252164280613069972000n,Ep=15311112742478026201266000n;
const deb=ce(K*low,Q)+ce(Ep*max,Q)+ce(1176n*m9,100n),native=raw-deb;
ck('whole debit',deb,13921332300606388888688661858n);
ck('complete native net',native,24902826793522480211636993210n);
console.log('positive integral, paired raw, low/high negative mass, cap, debit, native net',String(marked),String(raw),String(low),String(m9),String(max),String(deb),String(native));
