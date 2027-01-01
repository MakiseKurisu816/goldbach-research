
'use strict';
const S=10000,Q=10n**24n,SB=BigInt(S);
// Directed tick lower density = sum disjoint R41 non-giant rank3 / rank4 star & triangle / rank5 shapes.
function density(l){const a=BigInt(l),b=a+1n;
let R=2n*Q*(b-a)/SB+Q*(b*b-a*a)/(2n*SB**2n)+20n*Q*(b**3n-a**3n)/(9n*SB**3n)+8n*Q*(b**4n-a**4n)/(3n*SB**4n);
let n=36n*SB**3n*(b-a)-99n*SB**2n*(b*b-a*a)-48n*SB*(b**3n-a**3n)+360n*(b**4n-a**4n);
R+=Q*n/(16n*SB**4n);
const T=6n*SB,aa=6n*a,bb=6n*b,cut=T/6n;
let m=0n;if(aa<cut){const z=bb<cut?bb:cut;m+=6n*T*(z*z-aa*aa)-20n*(z**3n-aa**3n);}if(bb>cut){const z=aa>cut?aa:cut;m+=3n*T*T*(bb-z)-12n*T*(bb*bb-z*z)+16n*(bb**3n-z**3n);}
R+=Q*m/(2n*T**3n);
if(l<1250){n=36n*SB**2n*(b-a)-270n*SB*(b*b-a*a)+675n*(b**3n-a**3n);R+=Q*n/(16n*SB**3n);}
return R;}
const DIFF=Array.from({length:2476},()=>0n);
function bank(k,H){let max=4500,logs=[],all=(1<<k)-1,masks=[];for(let a=0;a<=all;a++)for(let b=0;b<=all;b++)if(!(a&b))masks.push([a,b,all^(a|b)]);for(let i=H;i<max;i+=H){let log=0n;for(let p of [1n,3n,5n,7n])log+=2n*Q*BigInt(H)**p/(p*BigInt(2*i+H)**p);logs[i]=log;}
let count=0,initial=0,mins=[Infinity,Infinity,Infinity,Infinity],minE=Infinity,maxE=0,maxp=0,maxWidth=0,maxComp=0;
function rec(xs,E){if(xs.length<k){for(let i=xs.length?xs.at(-1)+H:H;i<max;i+=H){if(E+i+(k-xs.length)*H+11>6000)break;rec([...xs,i],E+i);}return;}if(E<5250||E+k*H+11>6000)return;initial++;
let sums=[0];for(let a=1;a<=all;a++){let b=a&-a;sums[a]=sums[a^b]+xs[31-Math.clz32(b)]+H;}
let iv=[];
for(let [a,b,c] of masks){let t1=sums[a],t2=sums[b],w=sums[c]+11,lo=t1+2,hi=Math.min(2475,Math.floor((S-2-t2-2*w)/2),Math.floor((32*(2*S-2-t1-5*t2-2*w)-7*S)/32),Math.floor((16*(2*S-2-t1)-73*t2-39*w)/23));if(hi<=lo)continue;let slack=[lo-t1,S-(2*hi+t2+2*w),64*S-(7*S+32*(hi+t1+5*t2+2*w)),32*S-(23*hi+16*t1+73*t2+39*w)];if(slack[0]<2||slack[1]<2||slack[2]<64||slack[3]<32||hi>2475||lo<2)throw Error('invalid');for(let u=0;u<4;u++)mins[u]=Math.min(mins[u],slack[u]);iv.push([lo,hi]);}
if(!iv.length)return;iv.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let U=[];for(let p of iv){if(!U.length||U.at(-1)[1]<p[0])U.push(p);else U.at(-1)[1]=Math.max(U.at(-1)[1],p[1]);}
let W=0;for(let [l,v] of U)W+=v-l;
maxWidth=Math.max(maxWidth,W);maxComp=Math.max(maxComp,U.length);
let C=Q;for(let x of xs)C=C*logs[x]/Q;for(let [l,v] of U){DIFF[l]+=C;DIFF[v]-=C;}count++;minE=Math.min(minE,E);maxE=Math.max(maxE,E+k*H+1);maxp=Math.max(maxp,xs[k-1]+H);
}
rec([],0);console.log({k,initial,count,mins,minE,maxE,maxp,maxWidth,maxComp});return count}

const total=bank(4,50)+bank(6,100);
const P=[0n];let C=0n;for(let x=0;x<2475;x++){C+=DIFF[x];P.push(P.at(-1)+(C>0n?C*density(x)/Q:0n));}

const a=90,b=376,m=13,R=111n,raw=P[b]-P[a],fixedPenalty=10n**18n,bankNet=raw-fixedPenalty;
if(a*Number(R)>S||a*(Number(R)+1)<=S||m*b>4900||raw<=fixedPenalty)throw Error("scope");
let A=1n,B=R+1n;const den=(R-1n)**BigInt(m);
for(let k=2;k<=m;k++){let n=2n*(R+1n)*B-(R-1n)**2n*A;A=B;B=n;}
const cp=B+den,cm=B-den;
if(cm<=0n||cp*100000n>cm*140125n)throw Error("Chebyshev range");
const adverse=bankNet*cm/cp;
console.log("full R41 four source polynomial",P.at(-1).toString());
console.log("selected raw",raw.toString(),"penalty",fixedPenalty.toString(),"bank",bankNet.toString(),"Chebyshev cap numerator",cp.toString(),"cap denominator",cm.toString(),"adverse before tiny moment",adverse.toString());
if(raw!==66079231935591356347756n||adverse!==47156786745966244408836n)throw Error("receipt mismatch");

let fac99=1n;for(let j=2n;j<=99n;j++)fac99*=j;
const momentNum=65489n*100n*10001n*16n**13n*2n**14n*2n;
if(momentNum*10n**120n>=fac99)throw Error("moment bound");
console.log("all polynomial weighted moment bank < 10^-120 M",momentNum.toString());
