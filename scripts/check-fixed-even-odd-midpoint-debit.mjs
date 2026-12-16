// GPT and ZL. Run: node scripts/check-fixed-even-odd-midpoint-debit.mjs
// Directed positive BigInt rounding; scale 1e20 throughout.
let [vN,vP]=(()=>{
const G=800,S=10n**20n, fac=[1,1,2,6,24,120];
const up=(n,d)=>(n+d-1n)/d;
let vP=0n,vN=0n;
for(let m=1;m<=4;m++){
 const s=G-m, M=[0,1,11,11,1][m];
 for(let a=108;a*5<=s;a++)for(let b=a;a+4*b<=s;b++)for(let c=b;a+b+3*c<=s;c++)for(let d=c;a+b+c+2*d<=s;d++){
  const e=s-a-b-c-d;if(e>=G/2)continue;
  const q=[a,b,c,d,e];
  let lo=0,hi=0;for(let j=0;j<4;j++)for(let k=j+1;k<5;k++){const v=q[j]+q[k];lo+=+(v>=G/2);hi+=+(v+2>G/2);}
  const wp=Math.min(2,Math.max(0,-6+2*hi)),wn=Math.max(0,6-2*lo);
  if(!wp&&!wn)continue;
  let r=1,rep=1;for(let j=1;j<5;j++){if(q[j]===q[j-1])r++;else{rep*=fac[r];r=1;}}rep*=fac[r];
  let vertex=1; for(let j=0;j<5;j++)vertex*=q[j]+(j>=5-m?1:0); const den=BigInt(vertex)*BigInt(24*rep);
  if(wp) vP+=up(S*BigInt(G*M*wp),den);
  if(wn) vN+=up(S*BigInt(G*M*wn),den);

 }
}
return [vN,vP];
})();
const S=10n**20n;
const up=(n,d)=>(n+d-1n)/d;
const mi=(x,y)=>x<y?x:y,ma=(x,y)=>x>y?x:y;
function lg(n,d){
 const x=n-d,y=n+d;if(x<0n||100n*x>=84n*y)throw Error('log '+n+' '+d);
 let lo=x*S/y,hi=up(x*S,y),L=0n,H=0n;
 for(let j=1n;j<=239n;j+=2n){L+=lo*2n/j;H+=up(hi*2n,j);lo=lo*x*x/(y*y);hi=up(hi*x*x,y*y);}
 return [L,H+10000n];
}
const G=8192n,P=10000n,a=1150n,b=2910n,c=197n,cc=200n,d=4999n,td=1150n*G;
let C=0n,J=0n;
for(let i=0n;i<G;i++){
 const l=1549n*i,h=l+1549n;
 C+=up(lg(td+h,td)[1]*1549n,2n*td+l);
 const delta=2698n-a,ul=a*G+delta*i,ur=ul+delta, den=P*G;
 const dl=mi(cc*b*G*ul,c*(b*G-ur)*den);
 const k=lg((d-a)*G-ur,a*G)[0];
 J+=(2n*dl*k*delta)/(cc*b*G*ur*(d*G-ul));
}
const U0=up((S+C)*2n*P,d),U=U0-J;
const g=512n,X=P*g,dt=4900n-a;
let C2=0n,C3=0n;
for(let i=0n;i<g;i++){
 const l=a*g+dt*i,h=l+dt;
 const w=cc*b*g-c*ma(0n,b*g-l);
 C2+=S*w*X*dt/(cc*b*g*h*(X-l));
}
const X3=3n*P*g,T3=2n*X3*g,w3=cc*b*T3;
for(let i=0n;i<g;i++){
 const dt=P-3n*a,lt=3n*a*g+dt*i,ht=lt+dt;
 const tmin=2n*g*lt,tmax=2n*g*ht;
 for(let j=0n;j<g;j++){
  let yl=2n*g*lt+j*(X3-3n*lt),yr=2n*g*ht+(j+1n)*(X3-3n*ht);
  let yl2=2n*g*ht+j*(X3-3n*ht),yr2=2n*g*lt+(j+1n)*(X3-3n*lt);
  let ymin=mi(mi(yl,yr),mi(yl2,yr2)),ymax=ma(ma(yl,yr),ma(yl2,yr2));
  let zmax=ma(ma(T3-tmin-yl,T3-tmax-yr),ma(T3-tmax-yl2,T3-tmin-yr2));
  let w=ma(0n,w3-c*ma(0n,b*T3-P*tmin)-c*ma(0n,b*T3-P*ymin));
  C3+=S*w*(T3-3n*tmax)*T3*T3*dt/(w3*2n*tmax*ymax*zmax*X3*g);
 }
}
function rank3(flo){
 let tt=3n*P*G,delta=P-3n*flo,M=0n;
 for(let i=0n;i<G;i++){
  const l=3n*flo*G+delta*i;
  M+=up(2n*lg(tt-2n*l,l)[1]*delta*tt,l*(tt-l));
 }
 return M;
}
const R3=rank3(3080n);
const M7=up(20n*S*10000n*(10000n-7n*1350n)**6n,5040n*720n*1350n**7n);
const R5n=vN,R5p=vP;
const Chi=231704746362664454000n;
const Clo=C2+C3;
const cap=up(998n*(Chi*R5n+(U-Clo)*(R5p+M7+R3)),1000n*S);
console.log(Object.fromEntries(Object.entries({S,C,U0,J,U,C2,C3,Clo,Chi,M7,R3,R5n,R5p,cap}).map(([k,v])=>[k,String(v)])));
if(cap>20666800000000000000n) throw Error('debit bound');
