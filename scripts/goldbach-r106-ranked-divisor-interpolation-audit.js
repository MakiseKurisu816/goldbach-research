// R106 integer interpolation and literal subset-score replay; no floating point arithmetic.
function choose(n,k){let v=1n;for(let j=1n;j<=BigInt(k);j++)v=v*BigInt(n+1-Number(j))/j;return v;}
function coeffs(K){return Array.from({length:K+1},(_,j)=>{let i=j+1;return (i%2?1n:-1n)*(2n*choose(K+1,i)-BigInt(i)*choose(K+2,i+1));});}
function aj(c,j){return c.reduce((s,v,i)=>s+v*(-BigInt(i+1))**BigInt(j),0n);}
function fac(n){let s=1n;for(let k=2n;k<=BigInt(n);k++)s*=k;return s;}
function firstAdverse(K){return 2n-2n**BigInt(K+1)+BigInt(K)*fac(K+1);}
function score(x,D,A,B,acs,h,m){let den=BigInt(D*(B-2*A)),s=0n;for(let mask=0;mask<(1<<x.length);mask++){let u=0,k=0;for(let i=0;i<x.length;i++)if(mask>>i&1){u+=x[i];k++;}let p=0n;if(2*u<D){if(u*B<=A*D)p=den**BigInt(m);else{let y=BigInt((D-2*u)*B);for(let j=h;j<=m;j++)p+=choose(m,j)*y**BigInt(j)*(den-y)**BigInt(m-j);}}s+=acs[k]*p;}return s;}
function* parts(D,k,min=1,p=[]){if(k===1){if(D>=min)yield [...p,D];return;}for(let a=min;a*k<=D;a++)yield* parts(D-a,k-1,a,[...p,a]);}
let coeffCases=0,coeffBad=0,giantCases=0,giantBad=0,low=0,lowBad=0,rank2=0,rank2Bad=0,firstGiant=0,firstGiantBad=0;
for(let K=2;K<=15;K++){let c=coeffs(K);for(let j=0;j<=K;j++){coeffCases++;if(aj(c,j)!==(j===0?1n:-1n))coeffBad++;}let g=c.reduce((s,v,i)=>s+v*(-BigInt(i))**BigInt(K+1),0n);giantCases++;if(g!==firstAdverse(K)||g<=0n)giantBad++;}
for(let K=2;K<=6;K++){let c=coeffs(K),acs=Array.from({length:K+3},(_,j)=>aj(c,j)),h=K+4,m=3*h-2;for(let D of [17,23,29])for(let r=2;r<=K+1;r++)for(const x of parts(D,r))for(const [A,B] of [[2,5],[9,20]]){let v=score(x,D,A,B,acs,h,m);if(r===2){if(x[0]*B<=A*D){rank2++;if(v!==0n)rank2Bad++;}}else{low++;if(v>0n)lowBad++;}}let D=100,x=Array(K+1).fill(1).concat(100-K-1),A=2,B=5,v=score(x,D,A,B,acs,h,m);firstGiant++;if(v!==firstAdverse(K)*BigInt(D*(B-2*A))**BigInt(m))firstGiantBad++;}
if(coeffCases!==133||coeffBad||giantCases!==14||giantBad||low!==11142||lowBad||rank2!==280||rank2Bad||firstGiant!==5||firstGiantBad)throw Error("audit mismatch");
console.log(JSON.stringify({coeffCases,coeffBad,giantCases,giantBad,low,lowBad,rank2,rank2Bad,firstGiant,firstGiantBad}));