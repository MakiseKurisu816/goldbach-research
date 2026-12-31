// GPT and ZL. Directed rational verification for the original positive rank-four debit.
const abs=x=>x<0n?-x:x, gcd=(a,b)=>b?gcd(b,a%b):abs(a), R=(p,q=1n)=>{p=BigInt(p);q=BigInt(q);if(q<0n){p=-p;q=-q}if(!q)throw Error("denominator");let g=gcd(p,q);return [p/g,q/g]};
const add=(x,y)=>R(x[0]*y[1]+y[0]*x[1],x[1]*y[1]), neg=x=>[-x[0],x[1]], sub=(x,y)=>add(x,neg(y)), mul=(x,y)=>R(x[0]*y[0],x[1]*y[1]), div=(x,y)=>R(x[0]*y[1],x[1]*y[0]), lt=(x,y)=>x[0]*y[1]<y[0]*x[1], sq=x=>mul(x,x), one=R(1), two=R(2), half=R(1,2);
function logSmall(x){let v=div(sub(x,one),add(x,one)),w=sq(v),term=v,sum=R(0);for(let i=0;i<24;i++){sum=add(sum,div(term,R(2*i+1)));term=mul(term,w)}let lo=mul(two,sum),err=div(mul(two,term),mul(R(49),sub(one,w)));return [lo,add(lo,err)]}
const l2=logSmall(two);
function logPos(x){if(lt(x,one))throw Error("expect x>=1");let m=0;while(!lt(x,two)){m++;x=div(x,two)}let l=logSmall(x);return l.map((y,i)=>add(y,mul(R(m),l2[i])))}
const s=R(1,1000), A=sub(half,s), al=div(add(half,s),R(3)), e=R(13,1000), V=R(1004,1000), K=R(7515,10000000), Ls=logPos(div(half,s)), La=logPos(div(half,al)), Lr=logPos(div(al,s));
// (Amin+2s)/(Amin-2s) bound uniform in the two-small-label domain.
const Amin=sub(A,al), collar=logPos(div(add(Amin,mul(two,s)),sub(Amin,mul(two,s))));
if(!lt(collar[1],e))throw Error("endpoint collar");
const j0=(x,L)=>mul(x,add(add(L,one),e)), j1=(x,L)=>mul(mul(half,sq(x)),add(add(L,half),e));
const jmhi=add(mul(half,sub(sq(Ls[1]),sq(La[0]))),mul(e,Lr[1]));
const term1=div(add(mul(V,j0(s,Ls[1])),mul(K,jmhi)),A);
const term2=div(add(mul(V,j1(s,Ls[1])),mul(K,sub(j0(al,La[1]),j0(s,Ls[0])))),mul(A,Amin));
const up=mul(div(R(4),A),add(term1,term2)), rank3=R(4,249001), giant=mul(R(4),logPos(R(10,9))[1]), remain=sub(sub(sub(one,up),rank3),giant);
const cut=R(355949,1000000), remainCut=R(22259,100000);
if(!lt(up,cut)||!lt(remainCut,remain))throw Error("endpoint verification");
const M=10n**12n;
console.log("Rank four upper (scaled 1e12, ceiling):",(up[0]*M+up[1]-1n)/up[1]+"");
console.log("Ranks two or >=5 residual lower at nu=.1 (scaled 1e12, floor):",remain[0]*M/remain[1]+"");