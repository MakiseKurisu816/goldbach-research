"use strict";
(()=>{
"use strict";
// Directed arithmetic only; fixed-N transport is proved separately.
const T=10n**25n,E=1000000n,J=20000n,jn=Number(J),a=157330n,b=48000n,theta=499990n,ref=598000n,tailCut=498000n;
const min=(...q)=>q.reduce((a,b)=>a<b?a:b),max=(...q)=>q.reduce((a,b)=>a>b?a:b);
const fl=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ce=(a,b)=>-fl(-a,b);
const Rl=[],Ru=[],Sl=[0n],Su=[0n],Bl=[],Bu=[],Ol=[],Ou=[];
const pad=ce(T,4n*J**3n),cv=ce(3n*T,8n*J**2n);
for(let i=0;i<=12*jn;i++){const z=BigInt(i);
 Ru[i]=i<=jn?T:ce(Su[i]-Su[i-jn],z);
 Rl[i]=i<=jn?T:max(0n,fl(Sl[i]-Sl[i-jn+1],z-1n));
 Su[i+1]=Su[i]+Ru[i];Sl[i+1]=Sl[i]+Rl[i];
 Bu[i]=i<=2*jn?T:Bu[i-1]+ce(Bu[i-jn-1],2n*(z-J-1n))+ce(Bu[i-jn],2n*(z-J))+pad;
 Bl[i]=i<=2*jn?T:Bl[i-1]+fl(Bl[i-jn-1],2n*(z-J-1n))+fl(Bl[i-jn],2n*(z-J))-pad;
 if(i>=jn){Ol[i]=fl(J*Bl[i],z);Ou[i]=ce(J*Bu[i],z);}
}


const d=499990n,iEnd=157330n;
function hn(x,E){const y=E-2n*x;return (E*E-y*y)*(E**3n-y**3n)}
function rate(l,u){
 if(3n*l>=d)return ce(2n*E*T,d);
 const i=min(12n*J,fl(d*J,u));
 const z=Number(i);
 return ce(E*(Ou[z]+ce(J*Ru[z-jn],i)),l);
}
let K=ce(hn(b,E)*rate(b,b),E**5n),n=0n;
for(let x=b;x<iEnd;x+=50n){
 const y=min(iEnd,x+50n);
 const v=rate(x,y);K+=ce((hn(y,E)-hn(x,E))*v,E**5n);n++;
}
const GP=hn(19n,96n),CP=96n**5n,ga=hn(iEnd,E),DE=E**5n;
const H0=37177559118036357163075130n,H1=3391366285n*T/1000000000n;
K+=ce((GP*DE-ga*CP)*H0,CP*DE)+ce((CP-GP)*H1,CP);
if(K!==46036993881685867007893523n||n!==2187n)throw Error('actual least-angle tariff');
console.log([K,n].map(String));

})();
(()=>{
const expected=[["4","250","117697","117697","1326","22908153559872512293072","740110902425386595098","78971032032225799409","23569293430265673088132"],["5","125","119081","119081","27970","33838439496153011702794","4364754217654138280983","2336667266135779125199","35866526447671370846542"],["5","250","40000","728757","32486786279576312405232","27373444407386916186856","5113341872189396218376","39514"],["5","30753184575481974628166"],["6","125","457778","457778","205323","31179874601373487870877","3589380619566504193231","650283269987157582147","34118971950952834375158"],["6","250","60000","3123616","19663164483049975830307","14028144313947073021253","5635020169102902809054","60000"],["6","28483951781849931566104"],["82806429787597579282402","381215910149588008534712"]];let seen=0;
function record(row){if(JSON.stringify(row)!==JSON.stringify(expected[seen++]))throw Error('actual angular receipt '+JSON.stringify(row));console.log(row);}
"use strict";
const T=10n**24n,Q=1000000000n;
const ce=(a,b)=>a<=0n?0n:(a+b-1n)/b;
const fa=n=>{let a=1n;for(let j=2;j<=n;j++)a*=BigInt(j);return a;};
const choose=(n,k)=>fa(n)/(fa(k)*fa(n-k));
const vden=r=>(1n<<BigInt(r-1))*fa(r-1)**2n;
const av=(r,t)=>{
 let ans=0n;
 for(let i=0;i<=t;i++)ans+=(i&1?-1n:1n)*choose(r,i)*BigInt(t-i)**BigInt(r-1);
 return ans*vden(r)/fa(r-1);
};
function slvol(r,k,t,h){
 // Density of the cube slice, with the designated subset's offset sum >= h/2.
 if(h<=0)return av(r,t);
 if(h>=2*k||h>=2*t)return 0n;
 if(k<=0||k>=r)throw Error("bad true subset");
 let ans=0n;
 for(let i=0;i<=k;i++)for(let j=0;j<=r-k;j++){
  const A=t-i-j,L=Math.max(0,h-2*i);
  if(2*A<=L)continue;
  for(let s=0;s<r-k;s++){
   const m=k+s,D=fa(k-1)*fa(r-k-1)*BigInt(m)*(1n<<BigInt(m)),DV=vden(r);
   if(DV%D)throw Error("volume lcm");
   const p=BigInt(A),a=BigInt(2*A),b=BigInt(L);
   ans+=((i+j+s)&1?-1n:1n)*choose(k,i)*choose(r-k,j)*choose(r-k-1,s)*
     p**BigInt(r-k-1-s)*(a**BigInt(m)-b**BigInt(m))*(DV/D);
  }
 }
 if(ans<0n||ans>av(r,t))throw Error("directed positive partial volume");
 return ans;
}
const pos=x=>x>0n?x:0n;
const abs=x=>x<0n?-x:x;
const up=(a,b)=>a>=0n?(a+b-1n)/b:-((-a)/b);
const gn=(x,d)=>x*x*(24n*d**3n+x*(-72n*d*d+x*(80n*d-32n*x)));
const gpn=(x,d)=>x*(48n*d**3n+x*(-216n*d*d+x*(320n*d-160n*x)));
const hn=(x,y,d)=>192n*x*x*y*y*(d-x-y);
const hpn=(x,y,d)=>192n*x*y*y*(2n*d-3n*x-2n*y);
function book(r,L,emit=null,seed=null){
 if(6*L%125)throw Error("true .048 grid");
 const b=6*L/125,D=vden(r),allVol=Array.from({length:r},(_,t)=>av(r,t));
 const SV=Array.from({length:r},(_,k)=>Array.from({length:r},(_,t)=>
  Array.from({length:2*r+1},(_,j)=>j>2*k?0n:slvol(r,k,t,j))));
 const n=1<<r,M=n-1,idx=[],pairs=[],sg=new Int8Array(n),pc=new Int8Array(n);
 for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)pairs.push([i,j]);
 for(let s=0;s<n;s++){
  const ix=[],px=[];for(let i=0;i<r;i++)if(s>>i&1)ix.push(i);
  for(let j=0;j<pairs.length;j++){const [a,b]=pairs[j];if((s>>a&1)&&(s>>b&1))px.push(j);}
  idx[s]=[ix,px];pc[s]=ix.length;sg[s]=ix.length&1?-1:1;
 }
 const kc=new Int16Array(n),ci=new Int16Array(r),cp=new Int16Array(pairs.length),a=new Int16Array(r);
 const gi=new Int16Array(r),runs=new Int16Array(r),hB=Array(r).fill(0n),hU=Array(r).fill(0n);
 let boxes=0,switchedBoxes=0,angular=0n,centerTicks=0n,switchTicks=0n,supported=0,saveTicks=0n;
 const divS=Q*D,LL=BigInt(L),rr=BigInt(r),DL=2n*LL,DH=rr*LL,DH5=DH**5n,DL5=DL**5n;
 const nC=Array.from({length:r},(_,t)=>Array.from({length:L},(_,i)=>rr*BigInt(i)+BigInt(t)));
 const GL=Array.from({length:L},(_,i)=>gn(2n*BigInt(i),DL));
 const GU=Array.from({length:L},(_,i)=>gn(BigInt(Math.min(L,2*i+2)),DL));
 const HL=Array.from({length:L},(_,i)=>Array.from({length:L},(_,j)=>hn(2n*BigInt(i),2n*BigInt(j),DL)));
 const HU=Array.from({length:L},(_,i)=>Array.from({length:L},(_,j)=>hn(BigInt(Math.min(L,2*i+2)),BigInt(Math.min(L,2*j+2)),DL)));
 const GC=nC.map(row=>row.map(x=>gn(x,DH)));
 const GP=nC.map(row=>row.map(x=>gpn(x,DH)));
 const HC=nC.map(row=>row.slice(0,Math.ceil(L/2)).map(x=>row.slice(0,Math.ceil(L/2)).map(y=>hn(x,y,DH))));
 const HP=nC.map(row=>row.slice(0,Math.ceil(L/2)).map(x=>row.slice(0,Math.ceil(L/2)).map(y=>hpn(x,y,DH))));
 const HX=Array.from({length:Math.ceil(L/2)},(_,i)=>Array.from({length:Math.ceil(L/2)},(_,j)=>{
  const x=BigInt(i),y=BigInt(j),X=x+1n,Y=y+1n;
  let A=abs(2n*LL-6n*x-2n*y),B=abs(2n*LL-6n*X-2n*Y);
  return 192n*Y*Y*(A>B?A:B);
 }));
 const HXY=Array.from({length:Math.ceil(L/2)},(_,i)=>Array.from({length:Math.ceil(L/2)},(_,j)=>{
  const x=BigInt(i),y=BigInt(j),X=x+1n,Y=y+1n;
  let A=abs(4n*LL-6n*x-6n*y),B=abs(4n*LL-6n*X-6n*Y);
  return 192n*X*Y*(A>B?A:B);
 }));
 const GR=Array(r).fill(0n),HS=Array(r).fill(0n),PD=Array(r).fill(0n),RNN=LL*T,FAs=Array.from({length:r+1},(_,i)=>fa(i));
 function evalBox(t){
  boxes++;
  if(2*a[r-1]>=L)return 0n;
  supported++;
  for(let s=1;s<n;s++){const v=s&-s,i=31-Math.clz32(v);kc[s]=kc[s-v]+a[i];}
  ci.fill(0);cp.fill(0);GR.fill(0n);HS.fill(0n);
  let con=0,sw=0n,has=false,ds=[];
  function kb(s,lo){
   let ret=DL5;
   for(const i of idx[s][0])ret-=lo?GU[a[i]]:GL[a[i]];
   for(const k of idx[s][1]){
    const [i,j]=pairs[k],x=a[i],y=a[j];
    if(Math.min(L,2*x+2)+Math.min(L,2*y+2)>(6*L)/5)throw Error("K coordinate monotonicity");
    ret+=lo?HL[x][y]:HU[x][y];
   }return ret;
  }
  for(let mask=0;mask<n/2;mask++){
   let s=mask,o=M^mask;
   if(2*(r*kc[s]+pc[s]*t)>r*L){s=o;o=mask;}
   const sign=sg[s];
   con-=sign;for(const i of idx[s][0])ci[i]+=sign;
   for(const k of idx[s][1])cp[k]-=sign;
   const highBoundary=L-2*kc[s];
   if(highBoundary<0)throw Error("center subset on wrong side");
   const V=highBoundary>2*r?0n:SV[pc[s]][t][highBoundary];
   if(V!==0n){
    has=true;
    const de=sign===1?(kb(s,false)+(r&1?kb(o,false):-kb(o,true))):
                       (-kb(s,true)+(r&1?-kb(o,true):kb(o,false)));
    const dt=up(de*Q,DL5);sw+=pos(dt)*V;ds.push([dt,V]);
   }
  }
  let S=BigInt(con)*DH5;
  for(let i=0;i<r;i++){
   const q=BigInt(ci[i]),x=a[i];S+=q*GC[t][x];GR[i]+=q*GP[t][x];
   HS[i]+=48n*LL**3n*abs(q);
  }
  for(let k=0;k<pairs.length;k++){
   const q=BigInt(cp[k]);if(!q)continue;
   const [i,j]=pairs[k],x=a[i],y=a[j],qq=abs(q);
   S+=q*HC[t][x][y];GR[i]+=q*HP[t][x][y];GR[j]+=q*HP[t][y][x];
   let m=qq*HXY[x][y];
   HS[i]+=m+qq*HX[x][y];
   HS[j]+=m+qq*HX[y][x];
  }
  PD.splice(0,r,...GR);PD.sort((x,y)=>x<y?-1:x>y?1:0);
  let V=0n,Gsum=0n,K=0n;
  for(let i=0;i<r;i++){Gsum+=GR[i];if(HS[i]>K)K=HS[i];if(i>=r-t)V+=PD[i];}
  const tt=BigInt(t);
  const bare=pos(up(Q*S,DH5));
  S=2n*(S+rr*V-tt*Gsum)+tt*(rr-tt)*rr**4n*K;
  if(has)switchedBoxes++;
  const ab=up(Q*S,2n*DH5),base=pos(ab)*allVol[t];if(base+sw===0n)return 0n;
  let save=0n;for(const [dt,vv] of ds){let q=(pos(ab)+pos(dt)-pos(ab+dt))*vv;if(q>save)save=q;}
  if(save>base+sw)throw Error("nonnegative actual envelope");
  let den=1n,rep=0,prev=-1;
  for(let i=0;i<r;i++){
   const x=a[i];den*=BigInt(x);
   if(x!==prev){den*=FAs[rep];rep=0;prev=x;}rep++;
  }
  den*=FAs[rep]*divS;
  centerTicks+=ce(RNN*base,den);switchTicks+=ce(RNN*sw,den);saveTicks+=RNN*save/den;
  const cost=ce(RNN*(base+sw-save),den);
  angular+=cost;
  if(emit){const pseudo=RNN*bare*allVol[t]/den,gain=cost>pseudo?cost-pseudo:0n;if(gain>0n)emit({a:Array.from(a),t,cost,gain});}
  return cost;
 }
 function rec(i,lo,S,t){
  if(i===r-1){if(S>=lo&&2*S<L){a[i]=S;evalBox(t);}return;}
  for(let x=lo;x*(r-i)<=S;x++){a[i]=x;rec(i+1,x,S-x,t);}
 }
 let oldChosen=0n,newChosen=0n,won=0;
 if(seed){
  for(const P of seed){
   let finer=0n;
   for(let mask=0;mask<(1<<r);mask++){
    let u=2*P.t,yes=true;
    for(let i=0;i<r;i++){
     const x=mask>>i&1;
     a[i]=2*P.a[i]+x;u-=x;
     if(i&&a[i]<a[i-1]){yes=false;break;}
    }
    if(yes&&u>0&&u<r)finer+=evalBox(u);
   }
   oldChosen+=P.cost;newChosen+=P.cost<finer?P.cost:finer;if(finer<P.cost)won++;
  }
  const recNew=[r,L,seed.length,boxes,oldChosen,newChosen,oldChosen-newChosen,won].map(String);
  record(recNew);
  return oldChosen-newChosen;
 }
 for(let t=1;t<r;t++)rec(0,b,L-t,t);
 const rec0=[r,L,boxes,supported,switchedBoxes,centerTicks,switchTicks,saveTicks,angular].map(String);
 record(rec0);
 return angular;
}

const c4=book(4,250);
function refine(r,n){
 const a=[],co=book(r,125,x=>a.push(x));a.sort((x,y)=>x.gain>y.gain?-1:x.gain<y.gain?1:0);
 const delta=book(r,250,null,a.slice(0,n));
 record([r,co-delta].map(String));
 return co-delta;
}
const c5=refine(5,40000),c6=refine(6,60000);
const K=46036993881685867007893523n;
record([c4+c5+c6,ce((c4+c5+c6)*K,10n**25n)].map(String));

if(seen!==expected.length)throw Error('missing directed receipts');
})();
