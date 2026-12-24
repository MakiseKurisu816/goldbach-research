(()=>{
function record(row){console.log(JSON.stringify(row));}
"use strict";
const T=10n**24n,Q=1000000000n;
const ce=(a,b)=>a<=0n?0n:(a+b-1n)/b;
const fa=n=>{let a=1n;for(let j=2;j<=n;j++)a*=BigInt(j);return a;};
const choose=(n,k)=>fa(n)/(fa(k)*fa(n-k));
let SS; const vden=r=>SS**BigInt(r-1)*fa(r-1)**2n;
const av=(r,t)=>{
 let ans=0n;
 for(let i=0;i<=t;i++)ans+=(i&1?-1n:1n)*choose(r,i)*BigInt(t-i)**BigInt(r-1);
 return ans*vden(r)/fa(r-1);
};
function slvol(r,k,t,h){
 // Density of the cube slice, with the designated subset's offset sum >= h/2.
 if(h<=0)return av(r,t);
 const Dn=Number(SS); if(h>=Dn*k||h>=Dn*t)return 0n;
 if(k<=0||k>=r)throw Error("bad true subset");
 let ans=0n;
 for(let i=0;i<=k;i++)for(let j=0;j<=r-k;j++){
  const A=t-i-j,L=Math.max(0,h-Dn*i);
  if(Dn*A<=L)continue;
  for(let s=0;s<r-k;s++){
   const m=k+s,D=fa(k-1)*fa(r-k-1)*BigInt(m)*(SS**BigInt(m)),DV=vden(r);
   if(DV%D)throw Error("volume lcm");
   const p=BigInt(A),a=BigInt(Dn*A),b=BigInt(L);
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
 const AA=6*L,BB=125-6*r,DD=125*L;SS=BigInt(2*BB);
 const b=0,D=vden(r),allVol=Array.from({length:r},(_,t)=>av(r,t)),nCap=Math.ceil((DD-2*AA)/(2*BB));
 const A=BigInt(AA),B=BigInt(BB),d=BigInt(DD);
 const SV=Array.from({length:r},()=>Array.from({length:r},()=>new Map()));
 const SVat=(k,t,h)=>{const m=SV[k][t];if(!m.has(h))m.set(h,slvol(r,k,t,h));return m.get(h);};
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
 const divS=Q*D,LL=d,rr=BigInt(r),DL=2n*LL,DH=rr*LL,DH5=DH**5n,DL5=DL**5n;
 const nC=Array.from({length:r},(_,t)=>Array.from({length:L},(_,i)=>rr*(A+B*BigInt(i))+B*BigInt(t)));
 const GL=Array.from({length:L},(_,i)=>gn(2n*(A+B*BigInt(i)),DL));
 const GU=Array.from({length:L},(_,i)=>gn(BigInt(Math.min(DD,2*(AA+BB*(i+1)))),DL));
 const HL=Array.from({length:L},(_,i)=>Array.from({length:L},(_,j)=>hn(2n*(A+B*BigInt(i)),2n*(A+B*BigInt(j)),DL)));
 const HU=Array.from({length:L},(_,i)=>Array.from({length:L},(_,j)=>hn(BigInt(Math.min(DD,2*(AA+BB*(i+1)))),BigInt(Math.min(DD,2*(AA+BB*(j+1)))),DL)));
 const GC=nC.map(row=>row.map(x=>gn(x,DH)));
 const GP=nC.map(row=>row.map(x=>gpn(x,DH)));
 const HC=nC.map(row=>row.slice(0,nCap).map(x=>row.slice(0,nCap).map(y=>hn(x,y,DH))));
 const HP=nC.map(row=>row.slice(0,nCap).map(x=>row.slice(0,nCap).map(y=>hpn(x,y,DH))));
 const HX=Array.from({length:nCap},(_,i)=>Array.from({length:nCap},(_,j)=>{
  const x=A+B*BigInt(i),y=A+B*BigInt(j),X=x+B,Y=y+B;
  let P=abs(2n*LL-6n*x-2n*y),Q=abs(2n*LL-6n*X-2n*Y);
  return 192n*Y*Y*(P>Q?P:Q);
 }));
 const HXY=Array.from({length:nCap},(_,i)=>Array.from({length:nCap},(_,j)=>{
  const x=A+B*BigInt(i),y=A+B*BigInt(j),X=x+B,Y=y+B;
  let P=abs(4n*LL-6n*x-6n*y),Q=abs(4n*LL-6n*X-6n*Y);
  return 192n*X*Y*(P>Q?P:Q);
 }));
 const GR=Array(r).fill(0n),HS=Array(r).fill(0n),PD=Array(r).fill(0n),RNN=LL*T*B**BigInt(r-1),FAs=Array.from({length:r+1},(_,i)=>fa(i));
 function evalBox(t){
  boxes++;
  if(2*(AA+BB*a[r-1])>=DD || (r===4&&2*(2*AA+BB*(a[1]+a[2]))>=DD))return 0n;
  supported++;
  for(let s=1;s<n;s++){const v=s&-s,i=31-Math.clz32(v);kc[s]=kc[s-v]+a[i];}
  ci.fill(0);cp.fill(0);GR.fill(0n);HS.fill(0n);
  let con=0,sw=0n,has=false,ds=[];
  function kb(s,lo){
   let ret=DL5;
   for(const i of idx[s][0])ret-=lo?GU[a[i]]:GL[a[i]];
   for(const k of idx[s][1]){
    const [i,j]=pairs[k],x=a[i],y=a[j];
    if(Math.min(DD,2*(AA+BB*(x+1)))+Math.min(DD,2*(AA+BB*(y+1)))>(6*DD)/5)throw Error("K coordinate monotonicity");
    ret+=lo?HL[x][y]:HU[x][y];
   }return ret;
  }
  for(let mask=0;mask<n/2;mask++){
   let s=mask,o=M^mask;
   if(2*(r*(AA*pc[s]+BB*kc[s])+BB*pc[s]*t)>r*DD){s=o;o=mask;}
   const sign=-sg[s];
   con-=sign;for(const i of idx[s][0])ci[i]+=sign;
   for(const k of idx[s][1])cp[k]-=sign;
   const highBoundary=DD-2*(AA*pc[s]+BB*kc[s]);
   if(highBoundary<0)throw Error("center subset on wrong side");
   const V=highBoundary>2*BB*r?0n:SVat(pc[s],t,highBoundary);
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
  S=2n*(S+B*(rr*V-tt*Gsum))+tt*(rr-tt)*rr**4n*K*B*B;
  if(has)switchedBoxes++;
  const ab=up(Q*S,2n*DH5),base=pos(ab)*allVol[t];if(base+sw===0n)return 0n;
  let save=0n;for(const [dt,vv] of ds){let q=(pos(ab)+pos(dt)-pos(ab+dt))*vv;if(q>save)save=q;}
  if(save>base+sw)throw Error("nonnegative actual envelope");
  let den=1n,rep=0,prev=-1;
  for(let i=0;i<r;i++){
   const x=a[i];den*=A+B*BigInt(x);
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
  if(i===r-1){if(S>=lo&&2*(AA+BB*S)<DD){a[i]=S;evalBox(t);}return;}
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


function refine(r, n, base=125, next=250){
 const a=[],co=book(r,base,x=>a.push(x));a.sort((x,y)=>x.gain>y.gain?-1:x.gain<y.gain?1:0);
 const delta=book(r,next,null,a.slice(0,n));
 record([r,co-delta].map(String));return co-delta;
}

const v4=book(4,202);
function refine(r,m,n){
 const marks=[], z=book(r,m,x=>marks.push(x));
 marks.sort((a,b)=>a.gain>b.gain?-1:a.gain<b.gain?1:0);
 return z-book(r,2*m,null,marks.slice(0,n));
}
const v5=refine(5,95,40000),v6=refine(6,89,60000),v7=book(7,83),v8=book(8,77),
      v9=book(9,40),v10=book(10,35);
const vox=[v4,v5,v6,v7,v8,v9,v10];
const tail = (()=>{ 
const S=10n**28n,E=1000000n,H=500n,J=Number(E/H),B=96;
const ce=(n,d)=>n>=0n?(n+d-1n)/d:-((-n)/d);
const fl=(n,d)=>-ce(-n,d), mn=(a,b)=>a<b?a:b,mx=(a,b)=>a>b?a:b, pp=a=>a>0n?a:0n;
const Q=[null],fact=[1n];for(let r=1;r<=20;r++)fact.push(fact[r-1]*BigInt(r));
const comb=(r,k)=>k<0||k>r?0n:fact[r]/(fact[k]*fact[r-k]);
for(let r=1;r<=20;r++){
 const l=Array(J+1).fill(0n),u=Array(J+1).fill(0n),L=Array(J+2).fill(0n),U=Array(J+2).fill(0n);
 const P=r>1?Q[r-1]:null;
 for(let i=r*B;i<=J;i++){
  l[i]=r===1?BigInt(J)*S/BigInt(i+1):P.L[Math.max(0,i-B)]/BigInt(i+1);
  u[i]=r===1?ce(BigInt(J)*S,BigInt(i)):ce(P.U[Math.max(0,i+1-B)],BigInt(i));
  if(u[i]<l[i])throw Error("rank density enclosure");
  L[i+1]=L[i]+l[i];U[i+1]=U[i]+u[i];
 }
 Q.push({l,u,L,U});
}
const gn=(x,d)=>x*x*(24n*d**3n+x*(-72n*d*d+x*(80n*d-32n*x)));
function K(x,y,k){
 const j=BigInt(k),d=j*E,f=d**5n;
 const a= x<=0n?0n: gn(x,d),b=gn(y,d);
 const p=96n*j*(j-1n),h=x**4n*(d-2n*x),H=y**4n*(d-2n*y);
 return [pp(fl((f-j*b+p*h)*S,f)), mn(S,ce((f-j*a+p*H)*S,f))];
}
const gR=[],hR=[];
for(let i=B;i<=J/2;i++){
 const x=BigInt(i)*H,y=x+H;gR[i]=[gn(x,E)*S/(E**4n*y),ce(gn(y,E)*S,E**4n*x)];
 if(i>=2*B){
  const norm=u=>6n*48000n*(u-48000n)*(u-96000n)+(u-96000n)**3n;
  hR[i]=[16n*S*(E-y)*norm(x)/E**4n,ce(16n*S*(E-x)*norm(y),E**4n)];
 }
}
const GK=[null];
function get(a,i){return a[i]??0n;}
function conv(P,A,i,bot){
 if(i<bot)return [0n,0n];
 if(P===null) return A[i]??[0n,0n];
 let l=0n,u=0n;
 for(let x=bot;x<=i;x++){
  let z=i-x,R=A[x],l0=get(P.l,z-1),l1=get(P.l,z),u0=get(P.u,z-1),u1=get(P.u,z);
  l+=R[0]*mn(l0,l1);u+=R[1]*mx(u0,u1);
 }
 return [fl(l,S*BigInt(J)),ce(u,S*BigInt(J))];
}
const bins=J/2;
for(let k=1;k<=10;k++){
 const L=Array(bins).fill(0n),U=Array(bins).fill(0n);
 for(let i=k*B;i<bins;i++){
  const G=conv(Q[k-1],gR,i,B),H0=k>=2?conv(Q[k-2],hR,i,2*B):[0n,0n],p=Q[k];
  const lo=pp(p.l[i]-G[1]+H0[0]), hi=mn(p.u[i],p.u[i]-G[0]+H0[1]);
  if(hi<lo)throw Error("K harmonic enclosure");
  L[i]=lo;U[i]=hi;
 }
 GK.push({l:L,u:U});
}
function integrals(r,k){
 if(k===0)return [Q[r].l[J],Q[r].u[J]];
 if(k>10||k*B>=bins||r-k<1)return [0n,0n];
 const W=GK[k],R=Q[r-k],D=comb(r,k)*S*BigInt(J);let a=0n,b=0n;
 for(let i=k*B;i<bins;i++){
  const jj=J-i-1;
  a+=W.l[i]*R.l[jj];b+=W.u[i]*R.u[jj];
 }
 return [fl(a,D),ce(b,D)];
}
function simple(r,k){
 if(k===0)return Q[r].u[J];
 if(k>10||k*B>=bins||r-k<1)return 0n;
 const W=Q[k],R=Q[r-k],D=comb(r,k)*S*S*BigInt(J);let b=0n;
 for(let i=k*B;i<bins;i++){
  const jj=J-i-1;
  const v=K(BigInt(i)*H,BigInt(i+1)*H,k)[1];
  b+=W.u[i]*R.u[jj]*v;
 }
 return ce(b,D);
}
const tape=[];
for(let r=9;r<=20;r++){
 let a=0n,b=0n;
 const Jt=Array.from({length:r+1},(_,k)=>integrals(r,k));
 for(let j=0;j<=r/2;j+=2){
  const c=comb(r,j)-comb(r,j-1);let upper=0n;
  for(let k=j;k<=r-j;k++)upper+=(k-j)&1?-Jt[k][0]:Jt[k][1];
  const v=simple(r,j);
  a+=c*mn(v,pp(upper));b+=c*v;
 }
 tape.push([String(r),String(a),String(b)]);
}
const sum=tape.reduce((s,r)=>s+BigInt(r[1]),0n);

return tape; })();
const low=vox.reduce((s,x)=>s+x,0n)*10000n+BigInt(tail[2][1]);
const high=tail.slice(3).reduce((s,x)=>s+BigInt(x[1]),0n);
const result={v:vox.map(String),low:String(low),high:String(high),total:String(low+high),p:String(ce(low*3391366285n,1000000000n)+ce(high*4001n,1000n))};
const expected={"v":["30974710209817914179251","60854720175138607627866","16158257513134866443512","17275300326102736237466","5370295440792582032465","4266695010989187575749","345433299209760588183"],"low":"1354919380151805928396525271","high":"181525727460570727204170","total":"1355100905879266499123729441","p":"4595754189175502550906643801"};
const exTail=[["9","182656616649226663514231941","258440733217070335656261150"],["10","26996327722057766667079951","35281328919863419159749147"],["11","2465260399949381551605271","3099670726631196773301810"],["12","173575274875664100056168","193820557641434764930730"],["13","7763286906827392190235","8040442365717424932969"],["14","184924272220725243750","193683923209463280137"],["15","2228944586811703493","2278259926306160529"],["16","12436309308543318","12436309308543318"],["17","24953319362391","24953319362391"],["18","9069818686","9069818686"],["19","193751","193751"],["20","92378","92378"]];
if(JSON.stringify(tail)!==JSON.stringify(exTail))throw Error("true symmetric-chain tail ticks");
if(JSON.stringify(result)!==JSON.stringify(expected))throw Error("true prime-facing high-lcm lower ticks");
console.log(JSON.stringify(result));
})();
