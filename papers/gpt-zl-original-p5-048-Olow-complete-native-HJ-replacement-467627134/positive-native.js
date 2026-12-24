"use strict";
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

const Q=10n**24n,E=1000000n,D=555700n,G=1000n*E,S0=96000n,S1=280000n,MESH=25n;
const A=48000000n,cutA=157330000n,tol=50000n,WZS=4280000000000000000000000n,WS=Q;
const IF=20387074208386100000000n;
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
const histogram=choices.map(()=>0n),schedule=[];let minIndex=4n*E,maxIndex=0n,maxSquare=0n,maxFloor=0n,maxLev=0n,ext=0n;
for(let s=S0;s<S1;s+=MESH){
 const t=s+MESH;let B=[0n,0n,0n,-1];
 for(let j=0;j<choices.length;j++){
  const l=choices[j],F=parent(s,t,l);if(F<=0n)continue;
  const [vl,vu]=integral(s,t,l);if(vl<=0n)continue;
  const H=omitted(s,t,l),w=price(s,t,l);
  const gl=vl*w*F*IF/Q**3n,du=ceilp(vu*w*H,Q**2n);
  if(gl-du>B[0])B=[gl-du,gl,du,j];
 }
 if(B[3]===-1)continue;
 let ll=choices[B[3]];if(ll<minl)minl=ll;if(ll>maxl)maxl=ll;
 histogram[B[3]]++;if(s<mins)mins=s;if(t>maxs)maxs=t;
 const DL=lev(s,t),ii0=1000n*(DL-t)*E/Y(t,ll),ii1=ceilp(1000n*(DL-s)*E,Y(s,ll));
 if(DL>D)ext++;if(DL>maxLev)maxLev=DL;if(ii0<minIndex)minIndex=ii0;if(ii1>maxIndex)maxIndex=ii1;
 const test=1000n*t+Y(s,ll);if(test>maxSquare)maxSquare=test;
 if(Y(s,ll)>maxFloor)maxFloor=Y(s,ll);
 schedule.push([s,t,ll]);
 gross+=B[1];charge+=B[2];count++;
}
return {rows:[count,mins,maxs,minl,maxl,...histogram,minIndex,maxIndex,maxSquare,maxFloor,ext,maxLev,gross,charge,gross-charge],schedule};

})();

const J1=(()=>{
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


const E=1000000n,G=1000n*E,Q=10n**24n,a=157330n,b=48000n,maxx=139000n,maxy=197500n,step=125n;
const IF=20387074208386100000000n,WZS=4280000000000000000000000n;
const choices=[155n,160n,165n,170n,175n,180n,185n,190n,195n,200n],mn=(...x)=>x.reduce((a,b)=>a<b?a:b),mx=(...x)=>x.reduce((a,b)=>a>b?a:b);
function v(x){return mn((E+x)/2n,(32n*E-34n*x)/39n,(57n*E-96n*x)/64n);}
function loglo(n,d){let s=0n;for(let j=1n;j<=23n;j+=2n)s+=2n*Q*n**j/(j*d**j);return s;}
const out=Array(20).fill(0n),hist=Array(10).fill(0n);
out[4]=E*10n;out[6]=E*10n;out[8]=E*10n;out[15]=E*10n;
for(let x=b;x<maxx;){
 const X=mn(x+step,maxx);
 for(let y=a+20n;y<maxy;){
  const Y=mn(y+step,maxy);
  const s=x+y,S=X+Y,t0=E-s,t1=E-S,T0=1000n*t0,T1=1000n*t1;
  const B0=mx(mn(v(s),v(S)),mn(v(y),v(Y)))-60n;
  // Both full and complementary explicit mark-only bounds are tested together.
  if(S+Y+20n<B0&&S<300000n){
   let best=[0n,0n,0n,-1,0n,0n,0n];
   for(let i=0;i<choices.length;i++){
    const l=choices[i],h=mx(1000n*(Y+50n),l*t0+20000n);
    const r0=1000n*(B0-S),r1=1000n*(B0-s);
    if(r0<=2n*h||r1>=4n*h||7n*h<=T0)continue;
    const F=2n*E*loglo(r0-2n*h,r0)/(B0-s);
    if(F<=0n)continue;
    const rho=rhoLower(Q,G,[1000n*s,T1-3n*h,h,h,h],[1000n*S,T0-3n*h,h,h,h]);
    const w3=60n*Q*t1*t1*(E-3n*S)/E**3n;
    const c4=30n*Q*t1/E-ceilp(15n*Q*E,t1)+15n*Q*s*s/(E*t0)-ceilp(3n*Q*S**3n,E*t1*t1)+5n*Q*s*E/(t0*t0);
    const w4=16n*pos(c4)*h*(T1-h)/G**2n,w5=2880n*Q*h*h*(T1-2n*h)/G**3n,w6=11520n*rho*h**3n*(T1-3n*h)/G**4n;
    const w=mn(w3,w4,w5,w6);
    if(w<=0n)continue;
    let over=0n;
    for(const [k,f] of [[5n,2880n],[6n,86400n]])if(T0>k*h){
      if(T1<=(k-1n)*h)throw Error("overflow small denominator");
      over+=ceilp(WZS*G*(T0-k*h)**(k-1n),f*h**(k-1n)*(T1-(k-1n)*h));
    }
    const area=(X-x)*(Y-y);
    const gl=area*w*F*IF/(Q**2n*E**2n);
    const du=ceilp(area*w*over,Q*E**2n);
    if(gl-du>best[0])best=[gl-du,gl,du,i,h,r0*E/h,ceilp(r1*E,h)];
   }
   if(best[3]>=0){
    out[0]+=best[0];out[1]+=best[1];out[2]+=best[2];out[3]++;
    out[4]=mn(out[4],x);out[5]=mx(out[5],X);out[6]=mn(out[6],y);out[7]=mx(out[7],Y);out[8]=mn(out[8],s);out[9]=mx(out[9],S);
    out[10]=mx(out[10],S+Y);out[11]=mx(out[11],B0);out[12]=mx(out[12],best[4]);out[15]=mn(out[15],best[5]);out[16]=mx(out[16],best[6]);hist[best[3]]++;
    if(best[2]===0n)out[17]++;
   }
  }
  y=Y;
 }
 x=X;
}
return [out,hist];

})();
const C2=adaptive.rows.join(","), CJ=J1[0].join(","), CJh=J1[1].join(",");
if(C2!=="7360,96000,280000,170,200,0,0,0,3641,167,170,1642,1128,567,45,2013206,2990892,424025000,153700000,6739,597586,3014353782748524248898,108205814345141939022,2906147968403382309876")throw Error(C2);
if(CJ!=="89781534136510427939,89781534300279206371,163768778432,43338,48000,106000,157350,180600,205350,263475,420950,590177,180650000,0,0,2000149,2392097,43038,0,0"||CJh!=="43338,0,0,0,0,0,0,0,0,0")throw Error(CJ+";"+CJh);
const Q=10n**24n, Iup=21332926615026785112258n, KC=988106128594584087374604n;
const C=(KC*Iup+Q-1n)/Q, positive=adaptive.rows.at(-1)+J1[0][0], signed=positive-C;
const gain=signed+59171629897245790761833n;
const whole=-48592926397943435963287990000n+10000n*gain;
const fin=[C,positive,signed,gain,whole].join(",");
if(fin!=="21079195529166481955987,2995929502539892737815,-18083266026626589218172,41088363870619201543661,-48182042759237243947851380000")throw Error(fin);
console.log(C2);console.log(CJ);console.log(CJh);console.log(fin);
