'use strict';
// GPT and ZL, Round 41. Directed lower intensities on disjoint genuine nongiant source ranks.
const S=10000,Q=10n**24n,SB=BigInt(S);
function rank3(lo,hi){const a=BigInt(lo),b=BigInt(hi);
return 2n*Q*(b-a)/SB + Q*(b*b-a*a)/(2n*SB**2n)+20n*Q*(b**3n-a**3n)/(9n*SB**3n)+8n*Q*(b**4n-a**4n)/(3n*SB**4n);}

function rank4star(lo,hi){const a=BigInt(lo),b=BigInt(hi),n=36n*SB**3n*(b-a)-99n*SB**2n*(b*b-a*a)-48n*SB*(b**3n-a**3n)+360n*(b**4n-a**4n);
if(n<=0n)throw Error("nonpositive intensity");
return Q*n/(16n*SB**4n);}

function rank4triangle(lo,hi){const T=6n*SB,a=6n*BigInt(lo),b=6n*BigInt(hi),cut=T/6n;
let n=0n;
if(a<cut){const z=b<cut?b:cut;n+=6n*T*(z*z-a*a)-20n*(z**3n-a**3n);}
if(b>cut){const z=a>cut?a:cut;n+=3n*T*T*(b-z)-12n*T*(b*b-z*z)+16n*(b**3n-z**3n);}
if(n<=0n)throw Error("nonpositive intensity");
return Q*n/(2n*T**3n);}

function rank5(lo,hi){hi=Math.min(hi,1250);if(hi<=lo)return 0n;
const a=BigInt(lo),b=BigInt(hi),n=36n*SB**2n*(b-a)-270n*SB*(b*b-a*a)+675n*(b**3n-a**3n);
if(n<=0n)throw Error("nonpositive intensity");
return Q*n/(16n*SB**3n);}
function bank(k,H){let max=4500,logs=[],all=(1<<k)-1,masks=[];for(let a=0;a<=all;a++)for(let b=0;b<=all;b++)if(!(a&b))masks.push([a,b,all^(a|b)]);for(let i=H;i<max;i+=H){let log=0n;for(let p of [1n,3n,5n,7n])log+=2n*Q*BigInt(H)**p/(p*BigInt(2*i+H)**p);logs[i]=log;}
let count=0,total=[0n,0n,0n,0n],initial=0,mins=[Infinity,Infinity,Infinity,Infinity],minE=Infinity,maxE=0,maxp=0,maxWidth=0,maxComp=0;
function rec(xs,E){if(xs.length<k){for(let i=xs.length?xs.at(-1)+H:H;i<max;i+=H){if(E+i+(k-xs.length)*H+11>6000)break;rec([...xs,i],E+i);}return;}if(E<5250||E+k*H+11>6000)return;initial++;
let sums=[0];for(let a=1;a<=all;a++){let b=a&-a;sums[a]=sums[a^b]+xs[31-Math.clz32(b)]+H;}
let iv=[];
for(let [a,b,c] of masks){let t1=sums[a],t2=sums[b],w=sums[c]+11,lo=t1+2,hi=Math.min(2475,Math.floor((S-2-t2-2*w)/2),Math.floor((32*(2*S-2-t1-5*t2-2*w)-7*S)/32),Math.floor((16*(2*S-2-t1)-73*t2-39*w)/23));if(hi<=lo)continue;let slack=[lo-t1,S-(2*hi+t2+2*w),64*S-(7*S+32*(hi+t1+5*t2+2*w)),32*S-(23*hi+16*t1+73*t2+39*w)];if(slack[0]<2||slack[1]<2||slack[2]<64||slack[3]<32||hi>2475||lo<2)throw Error('invalid');for(let u=0;u<4;u++)mins[u]=Math.min(mins[u],slack[u]);iv.push([lo,hi]);}
if(!iv.length)return;iv.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let U=[];for(let p of iv){if(!U.length||U.at(-1)[1]<p[0])U.push(p);else U.at(-1)[1]=Math.max(U.at(-1)[1],p[1]);}
const fs=[rank3,rank4star,rank4triangle,rank5];let I=[0n,0n,0n,0n],W=0;for(let [l,v] of U){for(let j=0;j<4;j++)I[j]+=fs[j](l,v);W+=v-l;}
maxWidth=Math.max(maxWidth,W);maxComp=Math.max(maxComp,U.length);
for(let j=0;j<4;j++){for(let x of xs)I[j]=I[j]*logs[x]/Q;total[j]+=I[j];}count++;minE=Math.min(minE,E);maxE=Math.max(maxE,E+k*H+1);maxp=Math.max(maxp,xs[k-1]+H);
}
rec([],0);console.log({k,initial,count,total:total.map(String),mins,minE,maxE,maxp,maxWidth,maxComp});const expected={4:['79614154693742700740947','54594864991624106487455','6026885537629899286474','36278123905281711297498'],6:['958011154221917767146','454773608346351504879','71572522075079325430','250940464338209617800']}[k];if(count!==(k===4?64173:1316)||total.some((v,j)=>v.toString()!==expected[j]))throw Error('receipt');return total}
const a=bank(4,50),b=bank(6,100);const totals=a.map((v,j)=>v+b[j]);console.log('total by source',totals.map(String));console.log('combined pre-trim',String(totals.reduce((a,b)=>a+b,0n)));