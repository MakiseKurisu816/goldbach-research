
"use strict";
const coeff=[[0,0,0],[1,13,-15125],[1,14,-6532],[1,15,1492],[1,16,8221],[1,17,14236],[1,18,19401],[1,19,24615],[1,20,29733],[1,21,33305],[1,22,38156],[1,23,42959],[1,24,46504],[1,25,51902],[1,26,54416],[1,27,57100],[1,28,61079],[1,29,62630],[1,30,65415],[1,31,67832],[1,32,69387],[1,33,72783],[1,34,74526],[1,35,77996],[1,36,75261],[1,37,79685],[1,38,81116],[1,39,83480],[1,40,85257],[1,41,88023],[1,42,87344],[1,43,92135],[1,44,92664],[1,45,94555],[1,46,95852],[1,47,98911],[1,48,100509],[1,49,100395],[1,50,105177],[1,51,104229],[1,52,108670],[1,53,109794],[1,54,114237],[1,55,110868],[1,56,119597],[1,57,115393],[1,58,119349],[1,59,120287],[1,60,123579],[1,61,121586],[1,62,121205],[1,63,120221],[1,64,114335],[1,65,111918],[1,66,115656],[1,67,111439],[1,68,110791],[1,69,107893],[1,70,106495],[1,71,104590],[1,72,100355],[1,73,94319],[1,74,89245],[1,75,85196],[1,76,77207],[1,77,77727],[1,78,70552],[1,79,68954],[1,80,63109],[1,81,57747],[1,82,53278],[1,83,48636],[1,84,46101],[1,85,45855],[1,86,43373],[1,87,42113],[1,88,36446],[1,89,35777],[1,90,36179],[1,91,34317],[1,92,30805],[1,93,28326],[1,94,22887],[1,95,20269],[1,96,13955],[1,97,10231],[1,98,5798],[1,99,592],[1,100,293],[1,101,68],[1,102,347],[1,103,119],[1,104,219],[1,105,275],[1,106,17],[1,107,109],[1,108,334],[1,109,287],[1,110,122],[1,111,782],[1,112,815],[2,26,78072],[2,27,84418],[2,28,86901],[2,29,88524],[2,30,90517],[2,31,91048],[2,32,87040],[2,33,90692],[2,34,88611],[2,35,89424],[2,36,86440],[2,37,86125],[2,38,84087],[2,39,81622],[2,40,80444],[2,41,79577],[2,42,77828],[2,43,79337],[2,44,76917],[2,45,75420],[2,46,74080],[2,47,71514],[2,48,70376],[2,49,68471],[2,50,66282],[2,51,66188],[2,52,62067],[2,53,59896],[2,54,57876],[2,55,52681],[2,56,52337],[2,57,48387],[2,58,45435],[2,59,43171],[2,60,39865],[2,61,35111],[2,62,33226],[2,63,26621],[2,64,24693],[2,65,21015],[2,66,17379],[2,67,9358],[2,68,7766],[2,69,2533],[2,70,-851],[2,71,-5007],[2,72,-9577],[2,73,-11753],[2,74,-16671],[2,75,-19064],[2,76,-23453],[2,77,-23694],[2,78,-27761],[2,79,-29045],[2,80,-31326],[2,81,-31550],[2,82,-34216],[2,83,-30844],[2,84,-34890],[2,85,-32220],[2,86,-32332],[2,87,-27063],[2,88,-26770],[2,89,-23430],[2,90,-22439],[2,91,-19602],[2,92,-18489],[2,93,-13686],[2,94,-9785],[2,95,-9156],[2,96,-4810],[2,97,-865],[2,98,-29],[2,99,-146],[2,100,-43],[2,101,-5],[2,102,6],[2,103,-74],[2,104,-7],[2,105,-7],[2,106,0],[2,107,9],[2,108,10],[2,109,17],[2,110,3],[2,111,40],[2,112,-7],[3,39,-59688],[3,40,-8749],[3,41,-33489],[3,42,-90139],[3,43,-94687],[3,44,-134978],[3,45,-141005],[3,46,-169111],[3,47,-179445],[3,48,-176664],[3,49,-185163],[3,50,-187939],[3,51,-183962],[3,52,-190537],[3,53,-189132],[3,54,-189442],[3,55,-191783],[3,56,-192009],[3,57,-191903],[3,58,-192059],[3,59,-189974],[3,60,-186850],[3,61,-186199],[3,62,-184917],[3,63,-181942],[3,64,-178241],[3,65,-173969],[3,66,-171238],[3,67,-167528],[3,68,-162278],[3,69,-158991],[3,70,-153582],[3,71,-148610],[3,72,-143928],[3,73,-139447],[3,74,-133979],[3,75,-129504],[3,76,-122633],[3,77,-117294],[3,78,-111151],[3,79,-104633],[3,80,-98849],[3,81,-92114],[3,82,-84847],[3,83,-78093],[3,84,-70904],[3,85,-66365],[3,86,-59232],[3,87,-54300],[3,88,-48995],[3,89,-43391],[3,90,-37115],[3,91,-31634],[3,92,-27035],[3,93,-23371],[3,94,-18300],[3,95,-14844],[3,96,-10884],[3,97,-7252],[3,98,-4873],[3,99,-1100],[3,100,-1662],[3,101,-814],[3,102,-22],[3,103,-98],[3,104,26],[3,105,-41],[3,106,-8],[3,107,-5],[3,108,-4],[3,109,-5],[3,110,4],[3,111,2],[3,112,-2],[4,52,2295],[4,53,-290],[4,54,-5164],[4,55,-5840],[4,56,-54611],[4,57,-273],[4,58,15099],[4,59,34177],[4,60,31888],[4,61,68403],[4,62,74674],[4,63,93186],[4,64,114441],[4,65,117769],[4,66,130573],[4,67,136065],[4,68,147197],[4,69,154410],[4,70,162918],[4,71,170286],[4,72,178144],[4,73,181763],[4,74,188493],[4,75,192959],[4,76,190507],[4,77,200304],[4,78,198053],[4,79,198179],[4,80,200425],[4,81,196155],[4,82,191108],[4,83,190614],[4,84,186681],[4,85,179105],[4,86,177424],[4,87,168680],[4,88,161914],[4,89,161626],[4,90,154123],[4,91,143943],[4,92,140330],[4,93,131985],[4,94,119476],[4,95,115504],[4,96,100731],[4,97,93687],[4,98,84039],[4,99,69807],[4,100,60482],[4,101,55519],[4,102,51112],[4,103,45353],[4,104,44608],[4,105,37103],[4,106,33889],[4,107,27042],[4,108,24393],[4,109,17475],[4,110,12161],[4,111,6876],[4,112,9418],[5,65,-2004],[5,66,-2220],[5,67,-2818],[5,68,-3247],[5,69,-3059],[5,70,-3158],[5,71,-3143],[5,72,-2808],[5,73,-414],[5,74,362],[5,75,2785],[5,76,4039],[5,77,4364],[5,78,6370],[5,79,6203],[5,80,7239],[5,81,7336],[5,82,5398],[5,83,2513],[5,84,-1036],[5,85,-8173],[5,86,-14746],[5,87,-20565],[5,88,-25652],[5,89,-31425],[5,90,-38674],[5,91,-44749],[5,92,-53572],[5,93,-61484],[5,94,-69044],[5,95,-77027],[5,96,-85169],[5,97,-92683],[5,98,-101041],[5,99,-110029],[5,100,-116014],[5,101,-116826],[5,102,-118690],[5,103,-119437],[5,104,-118326],[5,105,-117859],[5,106,-115679],[5,107,-114933],[5,108,-112962],[5,109,-109472],[5,110,-105893],[5,111,-104447],[5,112,-99812],[6,78,2000],[6,79,1993],[6,80,1968],[6,81,1930],[6,82,1910],[6,83,1885],[6,84,1857],[6,85,1827],[6,86,1867],[6,87,1887],[6,88,1941],[6,89,1996],[6,90,1916],[6,91,1799],[6,92,1559],[6,93,1199],[6,94,655],[6,95,-135],[6,96,-1312],[6,97,-2821],[6,98,-4836],[6,99,-7244],[6,100,-10074],[6,101,-13163],[6,102,-16695],[6,103,-20588],[6,104,-24798],[6,105,-29478],[6,106,-34449],[6,107,-39723],[6,108,-45245],[6,109,-51094],[6,110,-56964],[6,111,-63091],[6,112,-69494],[7,91,-2000],[7,92,-2000],[7,93,-2001],[7,94,-2002],[7,95,-2004],[7,96,-2006],[7,97,-2008],[7,98,-2011],[7,99,-2013],[7,100,-2016],[7,101,-2020],[7,102,-2026],[7,103,-2039],[7,104,-2061],[7,105,-2098],[7,106,-2155],[7,107,-2237],[7,108,-2353],[7,109,-2514],[7,110,-2730],[7,111,-3012],[7,112,-3369],[8,104,2000],[8,105,2000],[8,106,2000],[8,107,2000],[8,108,2000],[8,109,2000],[8,110,2000],[8,111,2000],[8,112,1999]],A=new Map(coeff.map(([k,s,c])=>[k*200+s,c]));if(A.get(0)!==0)throw Error('true prime unit zero');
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
   if(r>=2&&qlo>0){
     let preM=preAll[m], RL=-U, RU=-U, err=0,hSum=0;grad.fill(0);
     for(let j=1;j<N;j++){let i=31-Math.clz32(j),k=j^(1<<i), x=sub[j]=sub[k]+X[i], b=preM[pc[j]][x];
       RL+=b[0];RU+=b[1];err+=b[3];hSum+=b[4];let slope=pc[j]%2?b[2]:-b[2],v=j;while(v){let u=v&-v;grad[31-Math.clz32(u)]+=slope;v-=u;}
     }
     if(r<=3&&RL+RU<0){let tl=RL;RL=-RU;RU=-tl;for(let zi=0;zi<r;zi++)grad[zi]=-grad[zi];}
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


const expected=[[2,[113,15,98,0],"0",0,[0,0]],[3,[7740,91,4358,3291],"99278260135995571143750",1572009762,[3288,167]],[4,[179452,0,104463,74989],"37561773452989694667529",4196274988,[74674,17606]],[5,[2007139,1732,1651572,353835],"2747032246015038060537",3563791256,[349880,204416]],[6,[12690224,641646,4617700,7430878],"2812196141411196545378",5376470000,[7387549,3267630]]];
if(JSON.stringify(out.map(x=>[x.r,x.counts,x.ST[0],x.Bmax,x.improve]))!==JSON.stringify(expected)||I!==142399261976411500417194n)throw Error('all complete exact Z-low rank receipts');
