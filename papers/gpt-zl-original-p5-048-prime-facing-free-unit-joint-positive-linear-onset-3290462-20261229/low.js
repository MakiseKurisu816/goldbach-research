
"use strict";
const coeff=[[0,0,1721],[1,13,-12290],[1,14,-9101],[1,15,-6344],[1,16,-4382],[1,17,-3114],[1,18,-1579],[1,19,-1512],[1,20,-1484],[1,21,-1459],[1,22,-1435],[1,23,-1412],[1,24,-1390],[1,25,-1366],[1,26,-1342],[1,27,-1319],[1,28,-1294],[1,29,-1271],[1,30,-1245],[1,31,-1222],[1,32,-1204],[1,33,-1174],[1,34,-1160],[1,35,-1133],[1,36,-1108],[1,37,-1087],[1,38,-1061],[1,39,-1041],[1,40,-1012],[1,41,-994],[1,42,-968],[1,43,-951],[1,44,-920],[1,45,-896],[1,46,-870],[1,47,-841],[1,48,-820],[1,49,-794],[1,50,-766],[1,51,-739],[1,52,-713],[1,53,-689],[1,54,-663],[1,55,-638],[1,56,-616],[1,57,-589],[1,58,-543],[1,59,-532],[1,60,-496],[1,61,-474],[1,62,-453],[1,63,-430],[1,64,-410],[1,65,-390],[1,66,-369],[1,67,-349],[1,68,-331],[1,69,-314],[1,70,-297],[1,71,-280],[1,72,-263],[1,73,-249],[1,74,-234],[1,75,-219],[1,76,-205],[1,77,-190],[1,78,-176],[1,79,-164],[1,80,-152],[1,81,-139],[1,82,-128],[1,83,-118],[1,84,-107],[1,85,-96],[1,86,-87],[1,87,-78],[1,88,-69],[1,89,-60],[1,90,-52],[1,91,-44],[1,92,-37],[1,93,-29],[1,94,-18],[1,95,-1],[1,96,-2],[1,97,-1],[1,98,0],[1,99,0],[1,100,0],[1,101,0],[1,102,0],[1,103,0],[1,104,0],[1,105,0],[1,106,0],[1,107,0],[1,108,0],[1,109,0],[1,110,0],[1,111,0],[1,112,0],[1,113,0],[1,114,0],[1,115,0],[1,116,0],[1,117,0],[1,118,0],[1,119,0],[2,26,107394],[2,27,106839],[2,28,109014],[2,29,110930],[2,30,113988],[2,31,115628],[2,32,118011],[2,33,120999],[2,34,123533],[2,35,126353],[2,36,128833],[2,37,131362],[2,38,133773],[2,39,136092],[2,40,137941],[2,41,139715],[2,42,141396],[2,43,142774],[2,44,144398],[2,45,144720],[2,46,145780],[2,47,145889],[2,48,146033],[2,49,146209],[2,50,145894],[2,51,145481],[2,52,144864],[2,53,144087],[2,54,143071],[2,55,141520],[2,56,140521],[2,57,138835],[2,58,136840],[2,59,135592],[2,60,132790],[2,61,130569],[2,62,128239],[2,63,125309],[2,64,122905],[2,65,119575],[2,66,116748],[2,67,112949],[2,68,108933],[2,69,105438],[2,70,100454],[2,71,95855],[2,72,90922],[2,73,86355],[2,74,80308],[2,75,75100],[2,76,69962],[2,77,65495],[2,78,60648],[2,79,57305],[2,80,52792],[2,81,47596],[2,82,43968],[2,83,40318],[2,84,35813],[2,85,30946],[2,86,26445],[2,87,23184],[2,88,18303],[2,89,13698],[2,90,9962],[2,91,6689],[2,92,2859],[2,93,1597],[2,94,1484],[2,95,217],[2,96,124],[2,97,71],[2,98,22],[2,99,0],[2,100,0],[2,101,0],[2,102,0],[2,103,0],[2,104,0],[2,105,0],[2,106,0],[2,107,0],[2,108,0],[2,109,0],[2,110,0],[2,111,0],[2,112,0],[2,113,0],[2,114,0],[2,115,0],[2,116,0],[2,117,0],[2,118,0],[2,119,0],[3,39,-230545],[3,40,-210961],[3,41,-212209],[3,42,-210542],[3,43,-236676],[3,44,-230044],[3,45,-239547],[3,46,-240268],[3,47,-246848],[3,48,-246368],[3,49,-249858],[3,50,-250751],[3,51,-254785],[3,52,-258303],[3,53,-260224],[3,54,-259109],[3,55,-264388],[3,56,-262707],[3,57,-264701],[3,58,-264961],[3,59,-264463],[3,60,-263469],[3,61,-262390],[3,62,-261318],[3,63,-260139],[3,64,-258435],[3,65,-255496],[3,66,-253452],[3,67,-251048],[3,68,-247330],[3,69,-244142],[3,70,-240661],[3,71,-236330],[3,72,-232680],[3,73,-227981],[3,74,-223010],[3,75,-218750],[3,76,-213033],[3,77,-207736],[3,78,-202393],[3,79,-196652],[3,80,-190198],[3,81,-184119],[3,82,-177631],[3,83,-170861],[3,84,-163842],[3,85,-156576],[3,86,-149458],[3,87,-141258],[3,88,-133279],[3,89,-125958],[3,90,-116825],[3,91,-109553],[3,92,-102062],[3,93,-94191],[3,94,-86560],[3,95,-79490],[3,96,-72179],[3,97,-64955],[3,98,-57241],[3,99,-49223],[3,100,-42285],[3,101,-35662],[3,102,-28483],[3,103,-21217],[3,104,-15086],[3,105,-6928],[3,106,-2530],[3,107,0],[3,108,0],[3,109,0],[3,110,0],[3,111,0],[3,112,0],[3,113,0],[3,114,0],[3,115,0],[3,116,0],[3,117,0],[3,118,0],[3,119,0],[4,52,53825],[4,53,57801],[4,54,85597],[4,55,114112],[4,56,151744],[4,57,184946],[4,58,232534],[4,59,245272],[4,60,256261],[4,61,254604],[4,62,253330],[4,63,256870],[4,64,265244],[4,65,280150],[4,66,295050],[4,67,305529],[4,68,303045],[4,69,305626],[4,70,307451],[4,71,320041],[4,72,324179],[4,73,318649],[4,74,303073],[4,75,312806],[4,76,313992],[4,77,311876],[4,78,304899],[4,79,302339],[4,80,299421],[4,81,294851],[4,82,289994],[4,83,285031],[4,84,278615],[4,85,272689],[4,86,266815],[4,87,260223],[4,88,251819],[4,89,245614],[4,90,238121],[4,91,229844],[4,92,222098],[4,93,214323],[4,94,205335],[4,95,197879],[4,96,189084],[4,97,180820],[4,98,171160],[4,99,161728],[4,100,152510],[4,101,142897],[4,102,132903],[4,103,122974],[4,104,112286],[4,105,102022],[4,106,90942],[4,107,80253],[4,108,73192],[4,109,64309],[4,110,56955],[4,111,48517],[4,112,39178],[4,113,30324],[4,114,20019],[4,115,10373],[4,116,64],[4,117,0],[4,118,0],[4,119,0],[5,65,-49828],[5,66,-49073],[5,67,-47106],[5,68,-43631],[5,69,-36605],[5,70,-27059],[5,71,-23481],[5,72,-19390],[5,73,-19334],[5,74,-25088],[5,75,-34262],[5,76,-42785],[5,77,-58188],[5,78,-74208],[5,79,-92706],[5,80,-110318],[5,81,-129064],[5,82,-148675],[5,83,-167011],[5,84,-183251],[5,85,-196234],[5,86,-207983],[5,87,-213259],[5,88,-222073],[5,89,-220473],[5,90,-225145],[5,91,-222803],[5,92,-226633],[5,93,-228581],[5,94,-231661],[5,95,-230109],[5,96,-226764],[5,97,-229323],[5,98,-226257],[5,99,-223368],[5,100,-220637],[5,101,-217094],[5,102,-211571],[5,103,-203735],[5,104,-194344],[5,105,-182808],[5,106,-170853],[5,107,-158290],[5,108,-152806],[5,109,-147228],[5,110,-142115],[5,111,-136505],[5,112,-130045],[5,113,-123281],[5,114,-116093],[5,115,-108180],[5,116,-99428],[5,117,-89286],[5,118,-77866],[5,119,-64869],[6,78,50008],[6,79,50049],[6,80,50171],[6,81,50429],[6,82,50943],[6,83,51787],[6,84,52642],[6,85,53501],[6,86,54137],[6,87,54434],[6,88,54188],[6,89,53203],[6,90,51416],[6,91,48791],[6,92,45464],[6,93,41594],[6,94,36941],[6,95,32148],[6,96,26773],[6,97,21643],[6,98,17097],[6,99,13143],[6,100,10209],[6,101,8588],[6,102,8064],[6,103,9156],[6,104,11440],[6,105,16479],[6,106,22235],[6,107,28557],[6,108,37189],[6,109,46092],[6,110,55888],[6,111,66792],[6,112,77892],[6,113,88302],[6,114,99095],[6,115,107936],[6,116,115924],[6,117,123143],[6,118,128574],[6,119,132478],[7,91,-50000],[7,92,-49998],[7,93,-49994],[7,94,-49982],[7,95,-49958],[7,96,-49914],[7,97,-49851],[7,98,-49774],[7,99,-49690],[7,100,-49612],[7,101,-49556],[7,102,-49543],[7,103,-49592],[7,104,-49723],[7,105,-49944],[7,106,-50257],[7,107,-50670],[7,108,-51177],[7,109,-51765],[7,110,-52391],[7,111,-53007],[7,112,-53556],[7,113,-53975],[7,114,-54185],[7,115,-54124],[7,116,-53704],[7,117,-52870],[7,118,-51556],[7,119,-49721],[8,104,50000],[8,105,50000],[8,106,50000],[8,107,50001],[8,108,50001],[8,109,50003],[8,110,50006],[8,111,50010],[8,112,50016],[8,113,50022],[8,114,50029],[8,115,50036],[8,116,50040],[8,117,50041],[8,118,50038],[8,119,50028],[9,117,-50000],[9,118,-50000],[9,119,-50000]],A=new Map(coeff.map(([k,s,c])=>[k*200+s,c]));if(A.get(0)!==1721)throw Error("exact free unit");
const f=[1,1,2,6,24,120,720], pop=n=>n===0?0:pop(n>>1)+(n&1);
// Exact microtick lambda vector from the pinned complete relaxed original H obstacle.
const KEY=64, U=10000000000, UB=10000000000n, SCALE=1000000000000000000000000n;
const at=(n,d)=>Math.floor((n+d-1)/d);
const cb=(x,d)=>x>=0n?(x+d-1n)/d:x/d;
const fb=(x,d)=>x>=0n?x/d:-((-x+d-1n)/d);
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
   z[i][s]=[i%2?l:-u,i%2?u:-l,g,rem];
 }
 return z;
}
const euler=[[],[1],[1,1],[1,4,1],[1,11,11,1],[1,26,66,26,1]];


const DQ=10n**12n, dc=new Map, TH=176n,TD=100000n;
const facs=[1n];for(let i=1;i<=8;i++)facs[i]=facs[i-1]*BigInt(i);
function choose(n,k){return k<0||k>n?0n:facs[n]/facs[k]/facs[n-k];}
let sig={};
for(let r=2;r<=6;r++)for(let m=1;m<r;m++){
 let vol=0n,I2=0n;
 for(let q=0;q<m;q++){
  let t=BigInt(m-q),sign=q%2?-1n:1n;
  vol+=sign*choose(r,q)*t**BigInt(r-1); // volume * (r-1)!
  I2+=sign*(2n*choose(r,q)*t**BigInt(r+1)+choose(r-1,q-1)*(2n*BigInt(r+1)*t**BigInt(r)+BigInt(r*(r+1))*t**BigInt(r-1)));
 } // I2*(r+1)!
 const den=BigInt(r*r*r*(r+1))*vol,num=BigInt(r*r)*I2-BigInt(m*m*r*(r+1))*vol;
 if(num<=0n||num*BigInt(r*r)>den*BigInt(m*(r-m)))throw Error('true uniform slice variance');
 sig[r*10+m]=[num,den];
}
if(sig[21][0]*12n!==sig[21][1])throw Error('true rank2 variance');
function rootceil(n){if(n<0n)throw Error("nonnegative variance");if(n<=1n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x)return x*x===n?x:x+1n;x=y;}}
function factor(r,m,dl0,dh0){
 let key=(((r*10+m)*2000+dl0)*2000+dh0);if(dc.has(key))return dc.get(key);
 let R=BigInt(r),M=BigInt(m),dl=BigInt(dl0),dh=BigInt(dh0),D=dl*dh,[sn,sd]=sig[r*10+m];
 const beta=cb(DQ*M*(R-M)*(dh-dl),D),tau=cb(DQ*BigInt(Math.max(m,r-m)),dl);
 if(beta>=DQ||tau>=DQ)throw Error("true positive reciprocal angular factor");
 const nu=cb(R*tau*tau*DQ,2n*(DQ-tau)**2n);
 const mn=cb(R**3n*sn*DQ**3n,sd*2n*dl*dl*(DQ-tau)**2n);
 const mu=cb(DQ*sn*R**4n*(dh-dl)**2n,sd*4n*(R-1n)*D*D);
 if(nu>=DQ)throw Error("reciprocal exponential envelope");
 const uerr=cb(mu*DQ,2n*(DQ-beta)),expmax=DQ+beta+cb(beta*beta,2n*(DQ-beta));
 let fac=DQ+uerr+cb(expmax*mn,DQ-nu),out=[fac,mu];dc.set(key,out);return out;
}
let out=[];
for(let r=2;r<=6;r++){
 let N=1<<r, pc=Array.from({length:N},(_,i)=>pop(i)),masks=Array.from({length:N},(_,i)=>i), preAll=Array.from({length:r},(_,m)=>m?pre(NB,r,m):null);
 let X=Array(r).fill(0), bX=Array(r).fill(0), sub=Array(N).fill(0), code=Array(N).fill(0), sumB=Array(N).fill(0), grad=Array(r).fill(0);
 let ST=[0n], counts=[0,0,0,0];
 function calc(s){
   let m=NB-s, aa=A.get(0);
   for(let v=1;v<N;v++){let i=31-Math.clz32(v), z=v^(1<<i);sumB[v]=sumB[z]+bX[i];if(sumB[v]<=119){let t=A.get(pc[v]*200+sumB[v]);if(t===undefined)throw Error("actual linear divisor");aa+=t;}}
   const qhi=aa*10000,qlo=qhi;counts[0]++;
   if(!Number.isSafeInteger(qhi))throw Error("exact linear score");if(qhi<=0){counts[1]++;return;}
   let dl=r*X[0]+m,dh=r*X[r-1]+m,[fac,varZ]=factor(r,m,dl,dh);
   let ehi=cb(BigInt(qhi)*fac,DQ);

   if(qlo>0){
     let preM=preAll[m], RL=-U,RU=-U,err=0;grad.fill(0);
     for(let j=1;j<N;j++){let i=31-Math.clz32(j),k=j^(1<<i),x=sub[j]=sub[k]+X[i],b=preM[pc[j]][x];
       RL+=b[0];RU+=b[1];err+=b[3];let slope=pc[j]%2?b[2]:-b[2],v=j;while(v){let u=v&-v;grad[31-Math.clz32(u)]+=slope;v-=u;}
     }
     grad.sort((a,b)=>b-a);
     let T=0,B=0,S=0;for(let i=0;i<r;i++){S+=grad[i];if(i<m)T+=grad[i];if(i>=r-m)B+=grad[i];}
     const nh=r*T-m*S,nl=r*B-m*S;if(!Number.isSafeInteger(nh)||!Number.isSafeInteger(nh+NB*r-1)||!Number.isSafeInteger(nl))throw Error('linear exact numerator');
     const linHi=at(nh,NB*r),linLo=Math.floor(nl/(NB*r)),coreLo=RL-err-3,coreHi=RU+err+3,L=coreLo+linLo,H=coreHi+linHi;
     let LBJ=r>=3?Math.max(0,L):0,LBH=r<=3?Number(fb(TH*BigInt(Math.max(0,-H)),TD)):0;
     if(LBJ+LBH>=qhi){counts[2]++;return;}
     const betaN=m*(r-m)*(dh-dl),betaD=dl*dh,crossN=Math.max(linHi,-linLo)*betaN;
     if(betaN>=betaD||!Number.isSafeInteger(crossN)||!Number.isSafeInteger(crossN+betaD-1)||!Number.isSafeInteger(coreLo)||!Number.isSafeInteger(coreHi))throw Error("exact directed cross");
     const crossOld=at(crossN,betaD);let [sn,sd]=sig[r*10+m],g2=0n;
     for(let g of grad)g2+=BigInt(g)**2n;
     const yvar=cb(sn*(BigInt(r)*g2-BigInt(S)**2n),sd*BigInt(r-1)*E*E);
     const cross=Math.min(crossOld,Number(rootceil(cb(yvar*varZ,DQ))));
     function minBound(q,l0,h0,ll,hh){
       let l=l0+ll,u=h0+hh;if(q<=0||u<=0)return 0n;if(l>=q)return BigInt(q);
       let v=0n;
       if(q>=u)v=BigInt(l0-cross);else v=BigInt(l)+fb(BigInt(q-l)*BigInt(l0-cross-l),BigInt(u-l));
       v=v<0n?0n:v>BigInt(q)?BigInt(q):v;
       const c=BigInt(l0-q),r1=cb(c+rootceil(c*c+yvar),2n);
       let v2=BigInt(Math.max(0,l0))-r1-BigInt(cross);
       if(v2>BigInt(q))v2=BigInt(q);
       if(v2>v)v=v2;
       return v;
     }
     let v=0n;
     if(r>=3)v+=minBound(qlo,coreLo,coreHi,linLo,linHi);
     if(r<=3){
       let qh=Number(fb(BigInt(qlo)*TD,TH));if(!Number.isSafeInteger(qh))throw Error('true scaled H cap');
       v+=fb(minBound(qh,-coreHi,-coreLo,-linHi,-linLo)*TH,TD);
     }
     if(v>BigInt(qlo))v=BigInt(qlo);
     ehi-=v;
     let direct=cb(BigInt(Math.max(0,qhi-LBJ-LBH))*fac,DQ);if(direct<ehi)ehi=direct;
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
 out.push({r,counts,ST:ST.map(String)});console.log(JSON.stringify(out.at(-1)));
}

const I=out.reduce((s,x)=>s+BigInt(x.ST[0]),0n);console.log({I:String(I)});
if(JSON.stringify(out)!==JSON.stringify([{"r":2,"counts":[113,5,55,53],"ST":["4934607530831268950"]},{"r":3,"counts":[7740,424,1191,6125],"ST":["11078751471883973057458"]},{"r":4,"counts":[179452,17076,152676,9700],"ST":["1329787210815808440013"]},{"r":5,"counts":[2007139,1844,1572443,432852],"ST":["5712624728794938680342"]},{"r":6,"counts":[12690224,679642,5704145,6306437],"ST":["4267233852020834455565"]}])||I!==22393331871046385902328n)throw Error("actual complete low defect");
const El=I,Eh=6379419095180012280145n,qLower=800718961117650066329543n,Clo=1898517388953548023349698n-5211268700096899564938n,Chi=2071445872400161930443387n+3331755326288094585721n;
const Cden=1000000n,theta=1760n,a0=1721n,Etotal=El+Eh,cost=cb(Etotal*3391366285n,1000000000n),B=qLower-cost;
const PH=fb(Cden*(B+Clo),Cden+theta),PJ=fb(Cden*B-theta*Chi,Cden+theta),PZ=fb(2n*Cden*B+(Cden-theta)*Clo,Cden+theta);
const result={El:String(El),Eh:String(Eh),E:String(Etotal),cost:String(cost),B:String(B),PH:String(PH),PJ:String(PJ),PZ:String(PZ),gammaH:String(Cden+a0)+"/"+String(Cden+theta),gammaJ:String(a0-theta)+"/"+String(Cden+theta),gammaZ:String(Cden-theta+2n*a0)+"/"+String(Cden+theta)};
if(JSON.stringify(result)!==JSON.stringify({"El":"22393331871046385902328","Eh":"6379419095180012280145","E":"28772750966226398182473","cost":"97578937553561380473025","B":"703140023564088685856518","PH":"2591884427225622713665227","PJ":"698259478257556833785005","PZ":"3290462734197794303545694","gammaH":"1001721/1001760","gammaJ":"-39/1001760","gammaZ":"1001682/1001760"}))throw Error("complete joint actual signed affine result");console.log(result);
