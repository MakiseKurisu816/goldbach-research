"use strict";
// Exact rational arithmetic for the displayed complete high cutoff, seven-interval
// witness, complete b-fiber and symmetric adaptive rectangular cutoff.
const abs=a=>a<0n?-a:a;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t;}return a||1n;}
function R(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
function dec(s){s=String(s);let [a,b=""]=s.split(".");let sign=a.startsWith("-")?-1n:1n;let aa=a.replace("-","")||"0";return R(sign*BigInt(aa+b),10n**BigInt(b.length))}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],min=(...a)=>a.reduce((a,b)=>cmp(a,b)<=0n?a:b),max=(...a)=>a.reduce((a,b)=>cmp(a,b)>=0n?a:b);
const S=(...a)=>a.reduce(add,R(0)),c=dec,two=R(2),three=R(3),four=R(4),five=R(5),theta=R(7,32),sig=c(".00060"),H=add(R(1,3),c(".00075")),one=R(1);
const scale=(a,k)=>mul(a,R(k)),eq=(a,b,m)=>{if(cmp(a,b)!==0n)throw Error(m);},le=(a,b,m)=>{if(cmp(a,b)>0n)throw Error(m);},lt=(a,b,m)=>{if(cmp(a,b)>=0n)throw Error(m);};
const show=x=>x[0].toString()+"/"+x[1].toString();
function interval(v,i,j){
 const all=S(...v),q1=S(...i.map(k=>v[k])),q2=S(...j.map(k=>v[k])),q3=sub(sub(all,q1),q2);
 return [add(q1,sig),min(div(sub(sub(c(".998"),q2),scale(q3,2)),two),
 sub(sub(sub(sub(c("1.996"),theta),q1),scale(q2,5)),scale(q3,2)),
 div(sub(sub(sub(c("1.996"),q1),mul(sub(five,scale(theta,2)),q2)),mul(add(two,scale(theta,2)),q3)),add(one,scale(theta,2))))];
}
const v=[".18352",".20798",".10410",".05327"].map(c),assign=[ [[],[1]],[[3],[1]],[[2],[1]],[[2,3],[1]],[[1],[0]],[[0,3],[1]],[[0,2],[1]] ];
const expected=[[".00060",".05412"],[".05387",".10739"],[".10470",".15822"],[".15797",".21149"],[".20858",".24987"],[".23739",".29091"],[".28822",".34174"]];
let rows=assign.map(([i,j],k)=>{let [l,r]=interval(v,i,j);eq(l,c(expected[k][0]),"witness left "+k);eq(r,c(expected[k][1]),"witness right "+k);return [l,r]});
let reach=c(".009"),gap=c("1");
for(const [l,r] of rows){le(l,reach,"witness missing interval");gap=min(gap,sub(reach,l));reach=max(reach,r);}
le(H,reach,"witness misses upper h");eq(gap,c(".00025"),"smallest overlap");
const D=c(".51137"),xl=c(".15734"),yl=c(".190"),yu=c(".222"),Kmax=c(".392");
const first=S(scale(D,3),neg(xl),neg(scale(yl,2)),scale(sig,2));
eq(first,c(".99797"),"cumulative first wall");
const f2=S(scale(D,4),neg(scale(xl,2)),neg(scale(yl,3)),c("-.17880"));
eq(f2,c(".98200"),"cumulative second first-wall case");
const f3=S(c(".588"),Kmax,scale(sig,2));eq(f3,c(".98120"),"cumulative third first-wall case");
lt(add(scale(H,2),yu),c(".891"),"cumulative edge first wall");
const f5=S(scale(D,2),neg(yl),scale(sig,2));eq(f5,c(".83394"),"cumulative baseline");
const ss1=S(theta,mul(c("2.5"),D),neg(mul(c(".5"),xl)),mul(c("2.5"),yu),sig);
const ss2=S(theta,scale(D,3),neg(xl),scale(yu,2),c("-.090"),sig);
const ss3=S(theta,D,scale(Kmax,2),scale(yu,2),sig);
const ss4=S(theta,D,scale(yu,4),H),ss5=S(theta,scale(D,2),scale(yu,3),sig);
eq(ss1,c("1.974105"),"cumulative correlated second wall 1");eq(ss2,c("1.95012"),"cumulative second wall 2");eq(ss3,c("1.95872"),"cumulative second wall 3");lt(ss4,c("1.953"),"cumulative second wall4");eq(ss5,c("1.90809"),"cumulative second wall5");
function wall3(D,y,e){return S(mul(add(two,scale(theta,2)),D),mul(sub(three,scale(theta,4)),y),mul(add(one,scale(theta,2)),e));}
lt(wall3(D,yu,c(".09160")),c("1.852"),"cumulative last");
eq(wall3(c(".540"),c(".23466"),c(".09160")),c("1.9465775"),"b fiber last");
const X=c(".178"),Y=c(".188"),KK=add(X,Y);
const Bcap=min(X,sub(c(".540"),add(KK,c(".060"))),sub(sub(c(".37840"),X),div(Y,two)),div(S(c(".99680"),neg(scale(X,2)),neg(Y)),four),
 div(S(c("1.996"),neg(theta),c("-.18060"),neg(scale(X,2)),neg(scale(Y,5))),two),
 div(S(c("1.996"),neg(theta),c("-.06060"),neg(scale(X,2)),neg(scale(Y,5))),three),
 S(c("1.996"),neg(theta),c("-.06060"),neg(scale(X,3)),neg(scale(Y,5))),
 S(c("1.996"),neg(theta),neg(H),neg(X),neg(scale(Y,5)),c("-.060")));
eq(Bcap,c(".10640"),"b fiber cap");lt(c(".10630"),Bcap,"b band inset");
eq(S(KK,c(".060"),c(".10630")),c(".53230"),"b fiber low modulus");
const scbase=S(c("1.996"),neg(theta),neg(sig));eq(scbase,c("1.77665"),"adaptive constant");
function s(x,y){const K=add(x,y);return min(c(".070"),div(sub(c(".555"),K),three),div(S(c(".99680"),neg(scale(x,2)),neg(y)),R(8)),div(S(scbase,neg(scale(x,2)),neg(scale(y,5))),R(7)),div(S(scbase,neg(scale(x,3)),neg(scale(y,5))),three));}
const x=v[0],y=v[1],s0=s(x,y),corner=S(x,y,scale(s0,3));
eq(s0,c(".05272250"),"adaptive intermediate");eq(corner,c(".54966750"),"actual adaptive point");
const Xopt=div(c("5.7004"),R(31)),Yopt=sub(Kmax,Xopt),sopt=s(Xopt,Yopt),Dopt=S(Kmax,scale(sopt,3));
eq(Dopt,div(c("34.0903"),R(62)),"adaptive closure optimum");
eq(S(c(".3738"),mul(c(".25"),c(".167")),mul(c(".625"),c(".167"))),c(".519925"),"broad adaptive minimum");
eq(wall3(c(".555"),c(".23466"),c(".07060")),c("1.95295250"),"adaptive third wall");
const outputs={witness:rows.map(r=>r.map(show)),minOverlap:show(gap),cumulativeFirst:show(first),bCap:show(Bcap),bFiberLow:"0.53230",broadCornerMin:"0.519925",adaptivePoint:show(corner),adaptiveClosure:show(Dopt)};
console.log(JSON.stringify(outputs,null,2));