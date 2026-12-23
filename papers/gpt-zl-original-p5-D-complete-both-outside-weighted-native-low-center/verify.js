const Q=10n**24n,E=1000000n,a=157330n;
const ce=(x,y)=>(x<0n?x:x+y-1n)/y,fl=(x,y)=>(x<0n?x-y+1n:x)/y;
function C(x,d){if(2n*x>=d)return 0n;const t=d-2n*x;return ce(Q*(5n*t**3n*d*d-3n*t**5n),2n*d**5n);}
if(3n*C(a,E)+C(3n*a,E)>=2n*Q||2880n*Q/3125n>=Q||
 5n*C(a,E)+C(E-5n*a,E)+10n*C(3n*a,E)-15n*(C(1n,3n)-1n)>=1977n*Q/1000n)throw Error("native J<=1");
const A3=662019384973581615000000n,J=21332926615026785112258n,H=1683347090285887548016949n,K=3391366285000000000000000n,BH=3578n*Q/1000n,BU=3717755911803635716307513n,P=165801873799017237694871n,N=Q/1000000n;
const outUP=ce((J-H-Q)*A3+(K+BH)*P+BU*N,Q);
const inLO=fl((H-J)*A3-BH*P-BU*N,Q);
if(outUP!==-606767272423739063467303n||inLO!==507042772241969374519519n)throw Error("directed p5 D partition");
console.log([outUP,inLO].map(String).join(" "));
