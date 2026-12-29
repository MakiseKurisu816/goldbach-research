
"use strict";
const coeff=[[0,0,0],[1,13,-5022],[1,14,-133],[1,15,-1],[1,16,0],[1,17,0],[1,18,1],[1,19,0],[1,20,1819],[1,21,1811],[1,22,2245],[1,23,2486],[1,24,2391],[1,25,814],[1,26,1633],[1,27,2059],[1,28,17],[1,29,2],[1,30,3],[1,31,9],[1,32,0],[1,33,2],[1,34,0],[1,35,0],[1,36,0],[1,37,0],[1,38,0],[1,39,0],[1,40,3],[1,41,0],[1,42,1],[1,43,0],[1,44,0],[1,45,0],[1,46,1],[1,47,3],[1,48,0],[1,49,-1],[1,50,2],[1,51,0],[1,52,176],[1,53,19],[1,54,1],[1,55,0],[1,56,17],[1,57,156],[1,58,1],[1,59,1],[1,60,13],[1,61,-1],[1,62,1814],[1,63,2],[1,64,5],[1,65,932],[1,66,2],[1,67,0],[1,68,9070],[1,69,12804],[1,70,43],[1,71,9456],[1,72,20671],[1,73,16301],[1,74,15412],[1,75,36550],[1,76,13908],[1,77,47168],[1,78,55380],[1,79,53627],[1,80,2282],[1,81,44062],[1,82,54639],[1,83,21745],[1,84,326],[1,85,44090],[1,86,18858],[1,87,2],[1,88,348],[1,89,0],[1,90,6],[1,91,1],[1,92,1],[1,93,0],[1,94,0],[1,95,0],[1,96,0],[1,97,0],[1,98,0],[1,99,0],[1,100,0],[1,101,0],[1,102,0],[1,103,0],[1,104,0],[1,105,0],[1,106,0],[1,107,0],[1,108,0],[1,109,0],[1,110,0],[1,111,0],[1,112,0],[2,26,90584],[2,27,73797],[2,28,83991],[2,29,95846],[2,30,99098],[2,31,100386],[2,32,104947],[2,33,112316],[2,34,111486],[2,35,118512],[2,36,120747],[2,37,120983],[2,38,127134],[2,39,127104],[2,40,129543],[2,41,132169],[2,42,138880],[2,43,138578],[2,44,141523],[2,45,144994],[2,46,145899],[2,47,147569],[2,48,148801],[2,49,148048],[2,50,148384],[2,51,149294],[2,52,149952],[2,53,151890],[2,54,149909],[2,55,147904],[2,56,147593],[2,57,146072],[2,58,146191],[2,59,142589],[2,60,141827],[2,61,140494],[2,62,133774],[2,63,132328],[2,64,136506],[2,65,132297],[2,66,123809],[2,67,116979],[2,68,117058],[2,69,109811],[2,70,107216],[2,71,108614],[2,72,100381],[2,73,100643],[2,74,93263],[2,75,89102],[2,76,88076],[2,77,85484],[2,78,76983],[2,79,82498],[2,80,78846],[2,81,74891],[2,82,68627],[2,83,69231],[2,84,61268],[2,85,57824],[2,86,52088],[2,87,51823],[2,88,35086],[2,89,37801],[2,90,21396],[2,91,17604],[2,92,4368],[2,93,8049],[2,94,1068],[2,95,3],[2,96,0],[2,97,1],[2,98,0],[2,99,0],[2,100,0],[2,101,0],[2,102,0],[2,103,0],[2,104,0],[2,105,0],[2,106,0],[2,107,0],[2,108,0],[2,109,0],[2,110,0],[2,111,0],[2,112,0],[3,39,-74568],[3,40,-34186],[3,41,-55860],[3,42,-78861],[3,43,-162930],[3,44,-162869],[3,45,-155530],[3,46,-171147],[3,47,-182831],[3,48,-174750],[3,49,-190998],[3,50,-202865],[3,51,-196503],[3,52,-213435],[3,53,-213792],[3,54,-209676],[3,55,-225228],[3,56,-230887],[3,57,-229038],[3,58,-233437],[3,59,-236321],[3,60,-233012],[3,61,-248760],[3,62,-242384],[3,63,-248083],[3,64,-244090],[3,65,-244570],[3,66,-247102],[3,67,-245089],[3,68,-231114],[3,69,-241011],[3,70,-242045],[3,71,-237689],[3,72,-234991],[3,73,-231170],[3,74,-226732],[3,75,-224101],[3,76,-218052],[3,77,-214648],[3,78,-207172],[3,79,-202091],[3,80,-194152],[3,81,-190367],[3,82,-182759],[3,83,-175047],[3,84,-167573],[3,85,-159092],[3,86,-155419],[3,87,-146588],[3,88,-139470],[3,89,-131525],[3,90,-123065],[3,91,-115926],[3,92,-106745],[3,93,-101893],[3,94,-93997],[3,95,-84910],[3,96,-75534],[3,97,-71039],[3,98,-68405],[3,99,-71982],[3,100,-58729],[3,101,-40454],[3,102,-33237],[3,103,-31212],[3,104,-23230],[3,105,-16669],[3,106,-3994],[3,107,-93],[3,108,0],[3,109,0],[3,110,0],[3,111,0],[3,112,0],[4,52,50122],[4,53,48809],[4,54,48093],[4,55,45870],[4,56,27858],[4,57,28416],[4,58,61598],[4,59,48199],[4,60,52971],[4,61,57842],[4,62,69890],[4,63,79805],[4,64,110659],[4,65,109346],[4,66,128928],[4,67,136756],[4,68,139926],[4,69,164133],[4,70,167674],[4,71,184638],[4,72,189641],[4,73,194569],[4,74,202775],[4,75,202915],[4,76,211098],[4,77,216885],[4,78,218690],[4,79,219568],[4,80,230390],[4,81,220542],[4,82,226449],[4,83,225429],[4,84,226989],[4,85,221777],[4,86,222688],[4,87,222541],[4,88,209538],[4,89,223042],[4,90,213278],[4,91,195204],[4,92,196612],[4,93,198694],[4,94,185565],[4,95,188800],[4,96,165197],[4,97,160105],[4,98,152688],[4,99,133465],[4,100,127254],[4,101,116939],[4,102,114740],[4,103,103117],[4,104,96039],[4,105,88779],[4,106,83949],[4,107,66794],[4,108,71029],[4,109,51435],[4,110,45700],[4,111,34824],[4,112,21432],[5,65,-50019],[5,66,-50118],[5,67,-50345],[5,68,-50719],[5,69,-50929],[5,70,-51002],[5,71,-51571],[5,72,-50670],[5,73,-49720],[5,74,-50830],[5,75,-50375],[5,76,-46446],[5,77,-45143],[5,78,-42443],[5,79,-41731],[5,80,-40983],[5,81,-36924],[5,82,-42358],[5,83,-34616],[5,84,-37226],[5,85,-40185],[5,86,-41394],[5,87,-44559],[5,88,-47970],[5,89,-50671],[5,90,-57549],[5,91,-62265],[5,92,-69091],[5,93,-76081],[5,94,-83262],[5,95,-89877],[5,96,-95897],[5,97,-102415],[5,98,-109216],[5,99,-114495],[5,100,-119927],[5,101,-124679],[5,102,-129501],[5,103,-137093],[5,104,-141014],[5,105,-145157],[5,106,-149979],[5,107,-152667],[5,108,-155349],[5,109,-156448],[5,110,-160192],[5,111,-162935],[5,112,-165660],[6,78,49999],[6,79,49994],[6,80,49981],[6,81,49954],[6,82,49920],[6,83,49884],[6,84,49839],[6,85,49804],[6,86,49796],[6,87,49821],[6,88,49889],[6,89,49994],[6,90,50098],[6,91,50229],[6,92,50365],[6,93,50478],[6,94,50590],[6,95,50636],[6,96,50524],[6,97,50217],[6,98,49737],[6,99,48956],[6,100,47942],[6,101,46741],[6,102,45196],[6,103,42852],[6,104,41178],[6,105,38695],[6,106,35874],[6,107,32772],[6,108,29317],[6,109,25544],[6,110,21575],[6,111,17371],[6,112,12964],[7,91,-50000],[7,92,-50000],[7,93,-50000],[7,94,-50001],[7,95,-50003],[7,96,-50005],[7,97,-50008],[7,98,-50013],[7,99,-50016],[7,100,-50020],[7,101,-50022],[7,102,-50023],[7,103,-50022],[7,104,-50022],[7,105,-50021],[7,106,-50024],[7,107,-50030],[7,108,-50043],[7,109,-50069],[7,110,-50114],[7,111,-50184],[7,112,-50287],[8,104,50000],[8,105,50000],[8,106,50000],[8,107,50000],[8,108,50000],[8,109,50000],[8,110,50000],[8,111,49999],[8,112,49999]],A=new Map(coeff.map(([k,s,c])=>[k*200+s,c]));if(A.get(0)!==0)throw Error('true prime unit zero');
const f=[1,1,2,6,24,120,720], pop=n=>n===0?0:pop(n>>1)+(n&1);
// Exact microtick lambda vector from the pinned complete relaxed original H obstacle.
const KEY=64, U=10000000000, UB=10000000000n, SCALE=1000000000000000000000000n;
const at=(n,d)=>Math.floor((n+d-1)/d);
const cb=(x,d)=>x>=0n?(x+d-1n)/d:x/d;
const fb=(x,d)=>x>=0n?x/d:-((-x+d-1n)/d);
const thresholds=[0];
const NB=250,E=BigInt(NB), BB=12;
function bounds(b,r,i,j,v) {
 let D=BigInt(b*r),S=BigInt(r*j+i*v), P=D-2n*S;
 if(P<=0n)return [0,0];
 let z=2n*D, den=z**5n;
 let cn=(20n*P**3n*z**2n-48n*P**5n)*UB;
 return [Number(fb(cn,den)), Number(cb(cn,den))];
}
function cpd(b,r,i,j,v){
 let D=BigInt(b*r),S=BigInt(r*j+i*v), P=D-2n*S;
 if(P<=0n)return 0;
 let z=2n*D, den=z**4n;
 let dn=(-60n*P**2n*z**2n+240n*P**4n)*UB;
 return Number(fb(dn,den));
}
function cpp(b,t){
 let B=BigInt(b),K=B-2n*BigInt(t),D=2n*B;
 if(K<=0n)return 0n;
 let a=120n*K*D*D-960n*K**3n;return cb(a<0n?-a:a,D**3n);
}
function pre(b,r,m){
 let z=Array.from({length:r+1},()=>[]);
 for(let i=0;i<=r;i++)for(let s=0;s<=b;s++){
   let [l,u]=bounds(b,r,i,s,m),g=cpd(b,r,i,s,m),ll=Math.max(0,m-r+i),ur=Math.min(i,m);
   let L=s+ll,R=s+ur, maxH=cpp(b,L)>cpp(b,R)?cpp(b,L):cpp(b,R);
   // Stationary point y=1/sqrt(24), check using squared integers.
   let k1=Math.max(0,b-2*R),k2=Math.max(0,b-2*L);
   if(6*k1*k1<=b*b && 6*k2*k2>=b*b)maxH=maxH>17n?maxH:17n;
   let w=BigInt(Math.max(i*m-r*ll,r*ur-i*m)), d=BigInt(b*r);
   let rem=Number(cb(maxH*w*w*UB,2n*d*d));
   z[i][s]=[i%2?l:-u,i%2?u:-l,g,rem,Number(maxH)*i*(r-i)];
 }
 return z;
}
const euler=[[],[1],[1,1],[1,4,1],[1,11,11,1],[1,26,66,26,1]];

const DQ=10n**12n, dc=new Map;
function comb(n,k){if(k<0||k>n)return 0n;if(!k||k===n)return 1n;return comb(n-1,k-1)+comb(n-1,k)}
const vs=Array.from({length:7},(_,r)=>Array.from({length:r},(_,m)=>{
 if(!m||r<2)return null;let R=BigInt(r),M=BigInt(m),V=0n,T=0n;
 for(let j=0;j<m;j++){let t=BigInt(m-j),sgn=j%2?-1n:1n;
   V+=sgn*comb(r,j)*t**(R-1n);
   T+=sgn*(2n*comb(r,j)*t**(R+1n)+comb(r-1,j-1)*(2n*(R+1n)*t**R+R*(R+1n)*t**(R-1n)));
 }
 const sn=R*R*T-M*M*R*(R+1n)*V,sd=R**3n*(R+1n)*V;
 if(sn<=0n||sd<=0n)throw Error("uniform slice variance");
 return [sn,sd,sd*BigInt((r-1)*NB*NB)];
}));
if(vs[2][1][0]*12n!==vs[2][1][1])throw Error("variance r=2");
function upRoot(n){
 if(n===0n)return 0n;if(n<0n)throw Error("negative root");let k=Math.ceil(Math.sqrt(Number(n)));if(!Number.isSafeInteger(k)||k<0)throw Error("sqrt seed");
 let q=BigInt(k);while(q*q<n)q++;while(q>0n&&(q-1n)**2n>=n)q--;return q;
}
function factor(r,m,dl0,dh0){
 let key=(((r*10+m)*2000+dl0)*2000+dh0);if(dc.has(key))return dc.get(key);
 let R=BigInt(r),M=BigInt(m),dl=BigInt(dl0),dh=BigInt(dh0),D=dl*dh,[sn,sd]=vs[r][m];
 const beta=cb(DQ*M*(R-M)*(dh-dl),D),tau=cb(DQ*BigInt(Math.max(m,r-m)),dl);
 if(beta>=DQ||tau>=DQ)throw Error("true positive reciprocal angular factor");
 const nu=cb(R*tau*tau*DQ,2n*(DQ-tau)**2n);
 const mn=cb(R**3n*sn*DQ**3n,2n*sd*dl*dl*(DQ-tau)**2n);
 const mu=cb(DQ*sn*R**4n*(dh-dl)**2n,4n*sd*(R-1n)*D*D);
 if(nu>=DQ)throw Error("reciprocal exponential envelope");
 const uerr=cb(mu*DQ,2n*(DQ-beta)), expmax=DQ+beta+cb(beta*beta,2n*(DQ-beta));
 let out=[DQ+uerr+cb(expmax*mn,DQ-nu),mu,beta];dc.set(key,out);return out;
}
let out=[];
for(let r=2;r<=6;r++){
 let N=1<<r, pc=Array.from({length:N},(_,i)=>pop(i)),masks=Array.from({length:N},(_,i)=>i), preAll=Array.from({length:r},(_,m)=>m?pre(NB,r,m):null);
 let X=Array(r).fill(0), bX=Array(r).fill(0), sub=Array(N).fill(0), code=Array(N).fill(0), sumB=Array(N).fill(0), grad=Array(r).fill(0);
 let ST=[0n], counts=[0,0,0,0], Bmax=0, improve=[0,0];
 function calc(s){
   let m=NB-s, aa=0;
   for(let v=1;v<N;v++){let i=31-Math.clz32(v), z=v^(1<<i);sumB[v]=sumB[z]+bX[i];if(sumB[v]<=112){let t=A.get(pc[v]*200+sumB[v]);if(t===undefined)throw Error("actual linear divisor");aa+=t;}}
   const qhi=aa*10000,qlo=qhi;counts[0]++;
   if(!Number.isSafeInteger(qhi))throw Error("exact linear score");if(qhi<=0){counts[1]++;return;}
   let dl=r*X[0]+m,dh=r*X[r-1]+m,[fac,vz,beta]=factor(r,m,dl,dh);
   let ehi=cb(BigInt(qhi)*fac,DQ);
   if(r===2){Bmax=Math.max(Bmax,qhi);}
   if(r>=3&&qlo>0){
     let preM=preAll[m], RL=-U, RU=-U, err=0,hSum=0;grad.fill(0);
     for(let j=1;j<N;j++){let i=31-Math.clz32(j),k=j^(1<<i), x=sub[j]=sub[k]+X[i], b=preM[pc[j]][x];
       RL+=b[0];RU+=b[1];err+=b[3];hSum+=b[4];let slope=pc[j]%2?b[2]:-b[2],v=j;while(v){let u=v&-v;grad[31-Math.clz32(u)]+=slope;v-=u;}
     }
     grad.sort((a,b)=>b-a);
     let T=0,B=0,S=0;for(let i=0;i<r;i++){S+=grad[i];if(i<m)T+=grad[i];if(i>=r-m)B+=grad[i];}
     const nh=r*T-m*S,nl=r*B-m*S;if(!Number.isSafeInteger(nh)||!Number.isSafeInteger(nh+NB*r-1)||!Number.isSafeInteger(nl))throw Error('linear exact numerator');
     const linHi=at(nh,NB*r),linLo=Math.floor(nl/(NB*r)),coreLo=RL-err-3,coreHi=RU+err+3,L=coreLo+linLo,H=coreHi+linHi;
     if(L>=qhi){counts[2]++;return;}
     Bmax=Math.max(Bmax,Math.max(0,qhi-Math.max(0,L)));
     const betaN=m*(r-m)*(dh-dl),betaD=dl*dh,crossN=Math.max(linHi,-linLo)*betaN;
     if(betaN>=betaD||!Number.isSafeInteger(crossN)||!Number.isSafeInteger(crossN+betaD-1)||!Number.isSafeInteger(coreLo)||!Number.isSafeInteger(coreHi))throw Error("exact directed cross");
     let cross=at(crossN,betaD),v=0;
     if(H>0){
       const gd=100000;
       let sds=0;
       for(let i=0;i<r;i++)for(let j=i+1;j<r;j++){const n=grad[i]-grad[j]+gd-1;if(!Number.isSafeInteger(n)||n<0)throw Error("gradient diff");let up=Math.floor(n/gd);if(up*gd>n||(up+1)*gd<=n)throw Error("exact quotient");sds+=up*up;}
       if(!Number.isSafeInteger(sds)||!Number.isSafeInteger(hSum)||hSum<0)throw Error("gradient variance exact integer");
       let [sn,,vd]=vs[r][m],Yvar=cb(sn*BigInt(sds)*BigInt(gd)**2n,vd);
       let vb=upRoot(cb(vz*Yvar,DQ)),cov=Number(vb);
       if(!Number.isSafeInteger(cov))throw Error("covariance root");
       cross=Math.min(cross,cov);
       if(qlo<=L)v=qlo;else if(qlo>=H)v=coreLo-cross;else v=L+Number(fb(BigInt(qlo-L)*BigInt(coreLo-cross-L),BigInt(H-L)));
       v=Math.max(0,Math.min(qlo,v));
       // MEAN Taylor remainder on the true uniform slice, not a worst shift of the center.
       const rem=Number(cb((DQ+beta)*UB*sn*BigInt(hSum),DQ*2n*vd)),Rc=RL-3;
       if(!Number.isSafeInteger(rem)||!Number.isSafeInteger(Rc))throw Error("Taylor mean receipt");
       let Lc=Rc+linLo,Hc=Rc+linHi,u0=0,u1=0;
       if(Lc>=qlo){u0=qlo-rem;u1=u0;}
       else if(Hc>0){
          if(Hc<=qlo)u0=Rc-cross-rem;
          else u0=Lc+Number(fb(BigInt(qlo-Lc)*BigInt(Rc-cross-Lc),BigInt(Hc-Lc)))-rem;
          let t=BigInt(Rc-qlo);
          u1=Math.max(Rc,0)-Number(cb(t+upRoot(t*t+Yvar),2n))-cross-rem;
       }
       if(u0>v)improve[0]++;
       if(u1>Math.max(u0,v))improve[1]++;
       v=Math.max(v,Math.min(qlo,Math.max(0,u0,u1)));
     }
     ehi-=BigInt(v);
     let direct=cb(BigInt(Math.max(0,qhi-Math.max(0,L)))*fac,DQ);if(direct<ehi)ehi=direct;
   }
   if(ehi<0n)throw Error("nonnegative defect envelope");
   if(!ehi){counts[2]++;return;}counts[3]++;
   let den=1n,g=1,prev=-1;
   for(let i=0;i<r;i++){den*=BigInt(r*X[i]+m);if(X[i]===prev)g++;else {den*=BigInt(f[g]);g=1;prev=X[i];}}
   den*=BigInt(f[g]*f[r-1]);let ww=BigInt(euler[r-1][m-1]*NB*r**r)*(SCALE/UB);ST[0]+=cb(ehi*ww,den);
 }
 function run(j,s,dep){
   if(dep===r-1){
      for(let t=Math.max(j,NB-(r-1)-s),a=NB-1-s;t<=a;t++)
          {X[dep]=t;bX[dep]=t+1;calc(s+t);}
      return;
   }
   for(let t=j;t<=Math.floor((NB-1-s)/(r-dep));t++){X[dep]=t;bX[dep]=t+1;run(t,s+t,dep+1);}
 }
 run(BB,0,0);
 out.push({r,counts,ST:ST.map(String),Bmax,improve});console.log(JSON.stringify(out.at(-1)));
}

const I=out.reduce((s,x)=>s+BigInt(x.ST[0]),0n);console.log(JSON.stringify({I:String(I),absoluteMaximum:Math.max(...out.map(x=>x.Bmax))}));

const exact=[
 [2,[113,57,0,56],"9713734166995927088145",553800000,[0,0]],
 [3,[7740,878,130,6732],"54996084989473650433683",1428190000,[1839,147]],
 [4,[179452,175,149296,29981],"10827713729820404877823",1459566723,[29896,10875]],
 [5,[2007139,545,1203877,802717],"22341795207067753022094",3373627155,[800744,170606]],
 [6,[12690224,1059804,1380776,10249644],"17467132239780757875210",5876439744,[10237313,598119]]
];
if(JSON.stringify(out.map(x=>[x.r,x.counts,x.ST[0],x.Bmax,x.improve]))!==JSON.stringify(exact)||I!==115346460333138493296955n||Math.max(...out.map(x=>x.Bmax))!==5876439744)throw Error("actual mean-Taylor rank receipts");
const gross=1098610673821457325617514n,jRate=1941694039866339588512522n,E7=6491187368464796960963n;
const rate=cb(jRate*(I+E7),SCALE),cost=rate+15189579519298285729627n+10785486479772243356533n+11207734527493915179327n;
const lower=gross-cost,gain=lower-815607179292869801026909n;
if(rate!==236571434373537937011727n||cost!==273754234900102381277214n||lower!==824856438921354944340300n||gain!==9249259628485143313391n)throw Error("whole exact source arithmetic");
console.log(JSON.stringify({rate:String(rate),cost:String(cost),lower:String(lower),gain:String(gain)}));
