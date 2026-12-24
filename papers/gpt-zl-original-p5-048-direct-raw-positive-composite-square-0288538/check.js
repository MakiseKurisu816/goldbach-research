const adaptive=(()=>{
function ceilp(a,b){return (a+b-1n)/b;}
function sqrtdn(n){if(n<=1n)return n;let x=1n<<BigInt((n.toString(2).length+1)>>1);for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
function pos(n){return n>0n?n:0n;}
// Exact central density of the reference box-spline. Endpoints are integer widths
// at the common integer scale G. All piecewise-affine signs are directed separately.
function rhoLower(Q,G,L,U){
 const d=L.length;let z=0n,den=1n,fac=1n;
 for(let i=0;i<d;i++){den*=L[i]>U[i]?L[i]:U[i];if(i)fac*=BigInt(i);}
 for(let mask=0;mask<1<<d;mask++){
  let sl=0n,su=0n,p=0;
  for(let i=0;i<d;i++)if((mask>>i)&1){p^=1;sl+=L[i];su+=U[i];}
  let lo=pos(G-2n*(sl>su?sl:su)),hi=pos(G-2n*(sl<su?sl:su));
  z+=p?-(hi**BigInt(d-1)):lo**BigInt(d-1);
 }
 return pos(z)*G*Q/(fac*(1n<<BigInt(d))*den);
}

const Q=10n**24n,E=1000000n,D=555700n,G=1000n*E,S0=96000n,S1=285500n,MESH=25n;
const A=48000000n,cutA=500000000n,tol=50000n,WZS=13525000000000000000000000n,WS=Q;
const IF=1110492885166144010276676n;
const choices=[155n,160n,165n,170n,175n,180n,185n,190n,195n,200n];
const sign=[1n,-2n,1n],min=(...a)=>a.reduce((x,y)=>x<y?x:y);
function Y(s,l){return l*(E-s)+20000n;}
function integral(s,t,l){
 let lo=0n,hi=0n;
 const vol=(c,upper)=>{
  let z=0n;
  for(let j=0n;j<3n;j++){
   const H0=pos(1000n*s-2n*A-j*(c-A)),H1=pos(1000n*t-2n*A-j*(c-A));
   const n=Q*(H1**2n-H0**2n),d=4n*G*G,sg=sign[Number(j)];
   z+=sg*(upper=== (sg>0n)?ceilp(n,d):n/d);
  }return pos(z);
 };
 const cl=min(Y(t,l)-tol,cutA),cu=min(Y(s,l)-tol,cutA);
 return [vol(cl,false),vol(cu,true)];
}
function widths(s,l){const y=Y(s,l),T=1000n*(E-s);return [1000n*s,T-3n*y,y,y,y];}
function price(s,t,l){
 const T=E-t,T0=E-s,y=Y(t,l);
 const R4=30n*Q*T/E-ceilp(15n*Q*E,T)+15n*Q*s*s/(E*T0)-ceilp(3n*Q*t**3n,E*T*T)+5n*Q*s*E/(T0*T0);
 const rh=rhoLower(Q,G,widths(s,l),widths(t,l));
 return min(60n*Q*T*T*(E-3n*t)/E**3n,
            16n*pos(R4)*y*(1000n*T-y)/G**2n,
            2880n*Q*y*y*(1000n*T-2n*y)/G**3n,
            11520n*rh*y**3n*(1000n*T-3n*y)/G**4n);
}
function loglo(n,d){let s=0n;for(let j=1n;j<=31n;j+=2n)s+=2n*Q*n**j/(j*d**j);return s;}
function cap(v){return min((E+v)/2n,(32n*E-34n*v)/39n,(57n*E-96n*v)/64n);}
function lev(s,t){return [D,min(cap(s),cap(t))-51n,(2n*E+s)/4n-51n].reduce((a,b)=>a>b?a:b);}
function parent(s,t,l){
 const DL=lev(s,t),r=1000n*(DL-t),y=Y(t,l);
 if(1000n*(DL-s)>=4n*Y(s,l)||r<=2n*y)return 0n;
 return 2n*E*loglo(r-2n*y,r)/(DL-s);
}
function omitted(s,t,l){
 const y0=Y(s,l),y1=Y(t,l),T0=1000n*(E-s),T1=1000n*(E-t);
 if(T0>=7n*y0||T1>=7n*y1)throw Error("unpriced rank");
 let u=0n;
 for(const [k,f] of [[5n,2880n],[6n,86400n]]){
   const n=Q*WZS*G*pos(T0-k*y0)**(k-1n);
   const d=WS*f*y1**(k-1n)*(T1-(k-1n)*y1);
   u+=ceilp(n,d);
 }
 return u;
}
let gross=0n,charge=0n,count=0n,minl=1000n,maxl=0n,mins=E,maxs=0n;
const opts2=[];const histogram=choices.map(()=>0n),schedule=[];let minIndex=4n*E,maxIndex=0n,maxSquare=0n,maxFloor=0n,maxLev=0n,ext=0n;
for(let s=S0;s<S1;s+=MESH){
 const t=s+MESH;let options=[{l:0n,i:0n,u:0n,g:0n,c:0n,choice:0}];let B=[0n,0n,0n,-1];
 for(let j=0;j<choices.length;j++){
  const l=choices[j],F=parent(s,t,l);if(F<=0n)continue;
  const [vl,vu]=integral(s,t,l);if(vl<=0n)continue;
  const H=omitted(s,t,l),w=price(s,t,l);
  const gl=vl*w*F*IF/Q**3n,du=ceilp(vu*w*H,Q**2n);
  if(gl>du){let il=ceilp(vu*w*565n*G,1000n*Y(t,l)*Q),ul=ceilp(vu*w*2n*G,Q*min(1000n*(lev(s,t)-t),3n*Y(t,l)));options.push({l:gl-du,i:il,u:ul,g:gl,c:du,choice:Number(l),s:Number(s)});}if(gl-du>B[0])B=[gl-du,gl,du,j];
 }
 if(options.length>1)opts2.push(options);if(B[3]===-1)continue;
 let ll=choices[B[3]];if(ll<minl)minl=ll;if(ll>maxl)maxl=ll;
 histogram[B[3]]++;if(s<mins)mins=s;if(t>maxs)maxs=t;
 const DL=lev(s,t),ii0=1000n*(DL-t)*E/Y(t,ll),ii1=ceilp(1000n*(DL-s)*E,Y(s,ll));
 if(DL>D)ext++;if(DL>maxLev)maxLev=DL;if(ii0<minIndex)minIndex=ii0;if(ii1>maxIndex)maxIndex=ii1;
 const test=1000n*t+Y(s,ll);if(test>maxSquare)maxSquare=test;
 if(Y(s,ll)>maxFloor)maxFloor=Y(s,ll);
 schedule.push([s,t,ll]);
 gross+=B[1];charge+=B[2];count++;
}
return {opts:opts2,rows:[count,mins,maxs,minl,maxl,...histogram,minIndex,maxIndex,maxSquare,maxFloor,ext,maxLev,gross,charge,gross-charge],schedule};

})();
const unchangedC3=(()=>{
function ceilp(a,b){return (a+b-1n)/b;}
function sqrtdn(n){if(n<=1n)return n;let x=1n<<BigInt((n.toString(2).length+1)>>1);for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
function pos(n){return n>0n?n:0n;}
// Exact central density of the reference box-spline. Endpoints are integer widths
// at the common integer scale G. All piecewise-affine signs are directed separately.
function rhoLower(Q,G,L,U){
 const d=L.length;let z=0n,den=1n,fac=1n;
 for(let i=0;i<d;i++){den*=L[i]>U[i]?L[i]:U[i];if(i)fac*=BigInt(i);}
 for(let mask=0;mask<1<<d;mask++){
  let sl=0n,su=0n,p=0;
  for(let i=0;i<d;i++)if((mask>>i)&1){p^=1;sl+=L[i];su+=U[i];}
  let lo=pos(G-2n*(sl>su?sl:su)),hi=pos(G-2n*(sl<su?sl:su));
  z+=p?-(hi**BigInt(d-1)):lo**BigInt(d-1);
 }
 return pos(z)*G*Q/(fac*(1n<<BigInt(d))*den);
}
const E=1000000n,D=555700n,S0=144000n,S1=340000n,MESH=25n;
const Q=10n**24n,G=1000n*E,A=48000000n,tol=50000n;
const WZS=13525000000000000000000000n,WS=Q;
const IF=1110492885166144010276676n;
const a=[1n,-3n,3n,-1n];
const ceil=(n,d)=>(n+d-1n)/d;
const choices=[167n,170n,173n,176n,180n,183n],min=(...x)=>x.reduce((a,b)=>a<b?a:b);function Y(s,l){return l*(E-s)+20000n;}
function Z(s,j,l){return pos(1000n*s-3n*A-j*(Y(s,l)-tol-A));}
function volume(s,t,l){
 let lo=0n,hi=0n;
 for(let j=0n;j<4n;j++){
  const n=Q*(Z(t,j,l)**3n-Z(s,j,l)**3n),d=36n*G*G*E*(1000n+l*j),c=a[Number(j)];
  if(c>0n){lo+=c*(n/d);hi+=c*ceil(n,d);}
  else {lo+=c*ceil(n,d);hi+=c*(n/d);}
 }
 return [pos(lo),pos(hi)];
}
function widths(s,l){const y=Y(s,l),T=1000n*(E-s);return [1000n*s,T-2n*y,y,y];}
function score(s,t,l){
 const y=Y(t,l),T=1000n*(E-t),rh=rhoLower(Q,G,widths(s,l),widths(t,l));
 return [600n*Q-ceilp(1440n*Q*t,E)+720n*Q*t*t/(E*E),
         2880n*Q*y*(T-y)/(G*G),
         11520n*rh*y*y*(T-2n*y)/(G**3n)].reduce((a,b)=>a<b?a:b);
}
function loglo(n,d){
 let s=0n;
 for(let j=1n;j<=31n;j+=2n)s+=2n*Q*n**j/(j*d**j);
 return s;
}
function cap(v){return min((E+v)/2n,(32n*E-34n*v)/39n,(57n*E-96n*v)/64n);}
function lev(s,t){return [D,min(cap(s),cap(t))-51n].reduce((a,b)=>a>b?a:b);}
function rawlower(s,t,l){
 const DL=lev(s,t),r=1000n*(DL-t),y=Y(t,l);
 if(r<=2n*y||1000n*(DL-s)>=4n*Y(s,l))return 0n;
 return 2n*E*loglo(r-2n*y,r)/(DL-s);
}
function high(s,t,l){
 const y0=Y(s,l),y1=Y(t,l),T0=1000n*(E-s),T1=1000n*(E-t);
 let u=0n;
 if(T0>=6n*y0||T1>=6n*y1)throw new Error('unpriced rank');
 for(const [k,f] of [[4n,144n],[5n,2880n]]){
   const n=Q*WZS*G*pos(T0-k*y0)**(k-1n);
   const d=WS*f*y1**(k-1n)*(T1-(k-1n)*y1);
   u+=ceil(n,d);
 }
 return u;
}
const opts3=[];let gross=0n,charge=0n,count=0n,minCut=Q,ext=0n,maxLev=0n,maxFloor=0n,minl=1000n,maxl=0n;
let maxSquare=0n,minIndex=4n*E,maxIndex=0n,smin=E,smax=0n,his=choices.map(()=>0n);
for(let s=S0;s<S1;s+=MESH){
 const t=s+MESH;
 let options=[{l:0n,i:0n,u:0n,g:0n,c:0n,choice:0}];let best=[0n,0n,0n,-1];
 for(let j=0;j<choices.length;j++){
  const l=choices[j],[vl,vu]=volume(s,t,l),F=rawlower(s,t,l);if(vl<=0n||F<=0n)continue;
  const H=high(s,t,l),B=score(s,t,l);
  const gl=vl*B*F*IF/(Q*Q*Q),du=ceil(vu*B*H,Q*Q);
  if(gl>du){let il=ceil(vu*B*565n*G,1000n*Y(t,l)*Q),ul=ceil(vu*B*2n*G,Q*min(1000n*(lev(s,t)-t),3n*Y(t,l)));options.push({l:gl-du,i:il,u:ul,g:gl,c:du,choice:Number(l),s:Number(s)});}if(gl-du>best[0])best=[gl-du,gl,du,j];
 }
 if(options.length>1)opts3.push(options);if(best[3]<0)continue;let l=choices[best[3]],DL=lev(s,t);his[best[3]]++;
 if(DL>D)ext++;if(DL>maxLev)maxLev=DL;if(Y(s,l)>maxFloor)maxFloor=Y(s,l);if(l<minl)minl=l;if(l>maxl)maxl=l;
 const i0=1000n*(DL-t)*E/Y(t,l),i1=ceil(1000n*(DL-s)*E,Y(s,l));
 if(i0<minIndex)minIndex=i0;if(i1>maxIndex)maxIndex=i1;
 const sq=1000n*t+Y(s,l);if(sq>maxSquare)maxSquare=sq;
 if(s<smin)smin=s;if(t>smax)smax=t;
 gross+=best[1];charge+=best[2];count++;
}
return {opts:opts3,rows:[count,smin,smax,minl,maxl,...his,ext,maxLev,maxFloor,maxSquare,minIndex,maxIndex,gross,charge,gross-charge]};

})();



const Q=10n**24n,ce=(a,b)=>(a+b-1n)/b;
const opts=[...adaptive.opts,...unchangedC3.opts],sc=(L,I,U)=>2n*L-ce(I*U,Q);
let sel=opts.map(o=>o.reduce((a,b,j)=>b.l>o[a].l?j:a,0));
let L=0n,I=0n,U=0n;for(let j=0;j<opts.length;j++){const v=opts[j][sel[j]];L+=v.l;I+=v.i;U+=v.u}
const init=[L,I,U,sc(L,I,U)];
const logs=[];
for(let it=0;it<30;it++){let changed=0;for(let j=0;j<opts.length;j++){const old=opts[j][sel[j]], l=L-old.l,i=I-old.i,u=U-old.u;let v=old,best=sel[j],bestS=sc(L,I,U);for(let k=0;k<opts[j].length;k++){const w=opts[j][k],s=sc(l+w.l,i+w.i,u+w.u);if(s>bestS){bestS=s;best=k;v=w}}
if(best!==sel[j]){changed++;sel[j]=best;L=l+v.l;I=i+v.i;U=u+v.u;}}
logs.push([it,changed,String(sc(L,I,U))]);if(!changed)break;}
let piv=[999999999n,0n,0n,0n,0n];let c2=0,c3=0,L2=0n,L3=0n,I2=0n,I3=0n,U2=0n,U3=0n,g2=0n,g3=0n,o2=0n,o3=0n,maxFloor=[0,0],minCut=[999999,999999],maxS=[0,0],minS=[1e6,1e6],hist=[{},{}];
for(let j=0;j<opts.length;j++){let v=opts[j][sel[j]];if(!v.choice)continue;let ix=j<adaptive.opts.length?0:1;if(ix===0){c2++;L2+=v.l;I2+=v.i;U2+=v.u;g2+=v.g;o2+=v.c}else{c3++;L3+=v.l;I3+=v.i;U3+=v.u;g3+=v.g;o3+=v.c}{const E=1000000n,s=BigInt(v.s),t=s+25n,l=BigInt(v.choice),Y0=l*(E-s)+20000n,Y1=l*(E-t)+20000n;const mn=(...a)=>a.reduce((x,y)=>x<y?x:y),mx=(...a)=>a.reduce((x,y)=>x>y?x:y);const vc=x=>mn((E+x)/2n,(32n*E-34n*x)/39n,(57n*E-96n*x)/64n);const D=ix===0?mx(555700n,mn(vc(s),vc(t))-51n,(2n*E+s)/4n-51n):mx(555700n,mn(vc(s),vc(t))-51n);const low=1000n*(D-t)*E/Y1,hi=ce(1000n*(D-s)*E,Y0),square=1000n*t+Y0;if(low<=2n*E||hi>=4n*E||square>=1000n*D||Y0>=195000000n||ix===0&&l<155n||ix===1&&l>183n)throw Error('physical selected wall');piv=[mn(piv[0],low),mx(piv[1],hi),mx(piv[2],square),mx(piv[3],Y0),mx(piv[4],D)]};
minCut[ix]=Math.min(minCut[ix],v.choice);maxFloor[ix]=Math.max(maxFloor[ix],v.choice);minS[ix]=Math.min(minS[ix],v.s);maxS[ix]=Math.max(maxS[ix],v.s+25);hist[ix][v.choice]=(hist[ix][v.choice]||0)+1;}
console.log(JSON.stringify({init:init.map(String),logs,L:String(L),I:String(I),U:String(U),overlap:String(ce(I*U,Q)),final:String(sc(L,I,U)),c2,c3,L2:String(L2),L3:String(L3),I2:String(I2),I3:String(I3),U2:String(U2),U3:String(U3),g2:String(g2),g3:String(g3),o2:String(o2),o3:String(o3),minCut,maxFloor,minS,maxS,hist,wall:piv.map(String)}));
if([L,I,U,ce(I*U,Q),sc(L,I,U),c2,c3,L2,L3,I2,I3,U2,U3,g2,g3,o2,o3].map(String).join(',')!=='170298526827899278314657,203911411096914028360685,255300285745942123446000,52058641519900425049484,288538412135898131579830,6959,3251,167101826656100845929446,3196700171798432385211,196916988849810768459135,6994422247103259901550,245679423233155548458812,9620862512786574987188,168294167310064753716161,4812540699436232759231,1192340653963907786715,1615840527637800374020')throw Error('complete actual positive-square receipt');
