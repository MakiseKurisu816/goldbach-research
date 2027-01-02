// R100 independent disjoint shifted-grid audit, 2 January 2027.
// Based on pinned collaborator verifier at 1214cce; preserve its branch selections.
// Only subcells whose old R45 five-grid lower sum <5250 survive.
// Directed physical five-macro wall bank. Floating scores select valid chart endpoints only;
// every power condition, multiplicity, interval area and directed magnitude is verified in integers.
'use strict';
const S=10000,H=50,START=20,MAX=4900,MAXSUM=5960,MINSUM=5250,xi=1,A0=4950;
const Q=10n**24n,BS=BigInt(S),B2=BS**2n,B5=BS**5n;
const facts=[1n];for(let k=1;k<=25;k++)facts[k]=facts[k-1]*BigInt(k);
const muls=[];for(let i=START;i+H<=MAX;i+=H){const h=BigInt(H),d=BigInt(2*i+H);
 muls[i]=[2n*h*(15n*d**4n+5n*h*h*d*d+3n*h**4n),15n*d**5n];
}
const groups=[];for(let a=0;a<32;a++){let r=31^a;for(let b=r;;b=(b-1)&r){groups.push([a,b,r^b]);if(!b)break;}}
const bitIndex=[0,0,1,0,2,0,0,0,3,0,0,0,0,0,0,0,4];
function cut(a,b,l,v){if(!(a<b))return [];if(!(l<v))return [[a,b]];let o=[];if(l>a)o.push([a,Math.min(b,l)]);if(v<b)o.push([Math.max(a,v),b]);return o.filter(z=>z[1]>z[0]);}
function p2(x){return x>0?x*x:0;}
function twiceArea(F){let t=0;for(const[a,b]of F)for(const[c,d]of F)t+=p2(A0-a-c)-p2(A0-b-c)-p2(A0-a-d)+p2(A0-b-d);return t;}
function shapeParts(B,I){const [l,v]=I;
  const F=B?cut(xi,A0-xi,B.l,B.v):[[xi,A0-xi]];
  const P=B?cut(l,v,B.l,B.v):[[l,v]];
  const G=F.flatMap(([a,b])=>cut(a,b,l,v));
  return {P,area2:twiceArea(F)-twiceArea(G)};
}
const anti=x=>{x/=S;return x*x-x-Math.log(1-x);};
function giantScore(B,I){let {P,area2}=shapeParts(B,I);return P.reduce((a,[l,v])=>a+anti(v)-anti(l),0)+3*area2/(2*S*S);}
function Jscore(s,l,v){const lambda=2*(v-l)/(v+l),upper=(v-l)/l;let f=1,t=0;for(let j=1;j<=2*s-1;j++){f*=lambda/j;if(j>=s)t+=6*(j*v/S)*(1-j*v/S)*f*(j===2*s-1?1:1-upper);}return t;}
const jcache=new Map(),icache=new Map();
function Jfloor(B){
 if(!B)return 0n;const {s,l,v}=B,key=(s*S+l)*S+v;if(jcache.has(key))return jcache.get(key);
 if(!(2*s*l>S&&(2*s-1)*v<S&&2*l>v&&v>l))throw Error('bad actual B');
 let sum=0n;
 for(let j=s;j<=2*s-1;j++){
  const k=BigInt(j),vl=BigInt(v),ll=BigInt(l);
  let n=6n*k*vl*(BS-k*vl)*BigInt(2*(v-l))**k,
      d=B2*BigInt(v+l)**k*facts[j];
  if(j!==2*s-1){n*=2n*ll-vl;d*=ll;}
  if(n<=0n)throw Error('nonpositive scalar');sum+=n*Q/d;
 }
 jcache.set(key,sum);return sum;
}
function Ifloor(B,I){
 if(!I)return 0n;const key=(B?B.l+':'+B.v:'-')+';'+I.join(':');if(icache.has(key))return icache.get(key);
 let {P,area2}=shapeParts(B,I),num=0n; if(area2<0)throw Error('negative actual union area');
 for(const[l,v]of P){const a=BigInt(l),b=BigInt(v);
  num+=90n*BS**3n*(b*b-a*a)+20n*BS*BS*(b**3n-a**3n)+15n*BS*(b**4n-a**4n)+12n*(b**5n-a**5n);}
 const mag=Q*num/(60n*B5)+3n*BigInt(area2)*Q/(2n*B2);icache.set(key,mag);return mag;
}

const logsOld=new Map;
function Hfloor(a,b){let key=a+':'+b;if(logsOld.has(key))return logsOld.get(key);
 let h=BigInt(b-a),d=BigInt(b+a),v=Q*2n*h*(15n*d**4n+5n*h*h*d*d+3n*h**4n)/(15n*d**5n);logsOld.set(key,v);return v}
function comps(x){return x===20?[[20,30,20],[30,40,30],[40,50,40],[50,70,50]]:[[x,x+30,x-20],[x+30,x+50,x+30]]}
let separate=0,bySum={};
// Labels are temporarily ordered within each original repeated bin. Splitting
// them multiplies a count vector by its multinomial coefficient. Dividing by
// original bin factorial produces exactly the subcell unordered factorials.
// Every multiplication rounds down at Q; all weights are nonnegative.
let strictCount=0,Jslo=0n,Islo=0n,byStrict={};
function Cdisjoint(xs){let D=new Map([[0,Q]]),rep=1n,div=1n;
 for(let i=0;i<xs.length;i++){let x=xs[i],T=new Map;for(let [key,v]of D){let old=Math.floor(key/10000),low=key%10000;for(let[a,b,t]of comps(x)){let zo=old+t,zl=low+a;if(zo>=5250)continue;let k=10000*zo+zl;T.set(k,(T.get(k)||0n)+v*Hfloor(a,b)/Q);}}D=T;if(i&&x===xs[i-1]){rep++;div*=rep;}else rep=1n;}
 let h=0n,hs=0n;for(let[key,v]of D){h+=v;if(key%10000>=5241)hs+=v;}return [h/div,hs/div];}
let all=0,accepted=0,nb=0,ni=0,both=0,total=0n,jtotal=0n,itotal=0n,mins=[Infinity,Infinity,Infinity,Infinity],emin=Infinity,emax=0;
let counts=Array(13).fill(0);
const sums=new Int32Array(32),capAt=new Map();
function margins(ch,l,v){
 const {A,B,C}=ch;
 const m=[l-A,S-(2*v+B+2*C),64*S-(7*S+32*(v+A+5*B+2*C)),32*S-(23*v+16*A+73*B+39*C)];
 if(m[0]<2||m[1]<2||m[2]<64||m[3]<32)throw Error('power margin lost');
 for(let j=0;j<4;j++)mins[j]=Math.min(mins[j],m[j]);
}
for(let a=START;a+5*H<=MAXSUM;a+=H)
for(let b=a;a+4*b+5*H<=MAXSUM;b+=H)
for(let c=b;a+b+3*c+5*H<=MAXSUM;c+=H)
for(let d=c;a+b+c+2*d+5*H<=MAXSUM;d+=H)
for(let e=d;a+b+c+d+e+5*H<=MAXSUM&&e+H<=MAX;e+=H){
 const es=a+b+c+d+e;
 if(es<5000||es>=5250)continue; all++;
 const x=[a,b,c,d,e],y=x.map(z=>z+H);
 sums[0]=0;for(let k=1;k<32;k++){const lo=k&(-k);sums[k]=sums[k^lo]+y[bitIndex[lo]];}
 capAt.clear();
 for(const [i,j,k]of groups){
  const A=sums[i],B=sums[j],C=sums[k]+11;
  const cap=Math.min(4990,Math.floor((S-2-B-2*C)/2),
    Math.floor((32*(2*S-2-A-5*B-2*C)-7*S)/32),
    Math.floor((16*(2*S-2-A)-73*B-39*C)/23));
  if(cap<=A+2)continue;const old=capAt.get(A);
  if(!old||cap>old.cap)capAt.set(A,{A,B,C,cap,i,j,k});
 }
 let bestB=null,bestJ=0,bestG=0,bestI=null,giantCh=null;
 for(const ch of capAt.values()){
  const base=ch.A+2;
  for(let s=2;s<=12;s++){
    const l=Math.max(base,Math.floor(S/(2*s))+2),v=Math.min(ch.cap,Math.floor(S/(2*s-1))-2);
    if(v<=l)continue;const score=Jscore(s,l,v);
    if(score>bestJ){bestJ=score;bestB={s,l,v,ch};}
  }
 }
 for(const ch of capAt.values()){
   const I=[Math.max(xi,ch.A+2),Math.min(2475,ch.cap)];
   if(I[1]<=I[0])continue;const v=giantScore(bestB,I);
   if(v>bestG){bestG=v;bestI=I;giantCh=ch;}
 }
 if(!bestB&&!bestI)continue;accepted++;
 if(bestB){nb++;counts[bestB.s]++;margins(bestB.ch,bestB.l,bestB.v);}
 if(bestI){ni++;margins(giantCh,bestI[0],bestI[1]);}
 if(bestB&&bestI)both++;
 if(es<5000||es>=5250||es+5*H>MAXSUM||e+H>MAX||a<START)throw Error('support');
 emin=Math.min(emin,es);emax=Math.max(emax,es+5*H);
 let Cn=1n,Cd=1n,rep=1;
 for(let i=0;i<5;i++){const [n,d]=muls[x[i]];Cn*=n;Cd*=d;
  if(i&&x[i]===x[i-1]){rep++;Cd*=BigInt(rep);}else rep=1;}
 const fJ=Jfloor(bestB),fI=Ifloor(bestB,bestI);
 const [h,hs]=Cdisjoint(x);if(hs){strictCount++;let j=hs*fJ/Q,i=hs*fI/Q;Jslo+=j;Islo+=i;let rr=byStrict[es]??=[0,0n,0n];rr[0]++;rr[1]+=j;rr[2]+=i;} const vJ=h*fJ/Q,vI=h*fI/Q; if(h){separate++; let r=bySum[es]??=[0,0n,0n];r[0]++;r[1]+=vJ;r[2]+=vI} jtotal+=vJ;itotal+=vI;total+=vJ+vI;
}
const report={visited:all,accepted,wholeMarks:nb,giantNoB:ni,both,byS:counts.slice(2),
 margins:mins,minimumE:emin,maximumE:emax,Jfloor:jtotal.toString(),Ifloor:itotal.toString(),totalFloor:total.toString(),scale:Q.toString()};
report.nonempty=separate;report.bySum=Object.fromEntries(Object.entries(bySum).map(([k,v])=>[k,v.map(String)]));report.strict={count:strictCount,L:(Jslo+Islo).toString(),Jlo:Jslo.toString(),Ilo:Islo.toString(),bySum:Object.fromEntries(Object.entries(byStrict).map(([k,v])=>[k,v.map(String)]))};
if(total!==156882752493467783309269n||strictCount!==57527||Jslo+Islo!==11000435668664812618017n)throw Error('R103 labeled support receipt');
if(typeof text==='function')text(report);else console.log(JSON.stringify(report,null,2));