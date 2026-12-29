const U=1000000n,C=561100n;
let n=0,minL=Infinity,maxL=0,minMargin=Infinity,maxQ=0;
let worst=[-Infinity,-Infinity,-Infinity,-Infinity],evalW=[];
for(let X=562400n;X<574000n;X+=100n)for(let Y=525900n;Y<562400n;Y+=100n){
 const x=X+100n,y=Y+100n,S=x+y;if(S>1123000n||9n*y+2n*x<=5999800n)continue;
 const L=S-U+400n; const M=(a,b)=>a>b?a:b;
 if(X<y)throw 'true larger';
 const US=(250000n<2500000n-3n*x-y-400n)?250000n:2500000n-3n*x-y-400n;
 const LP=M(L,x+3n*y-2000000n+400n);
 if(!(L<US&&LP<=US&&LP<=291500n&&2n*L<291500n&&x<2n*291500n))throw 'actual interval';
 if(!(L-(x-Y)>0n))throw 'short product length';
 if(!(x+3n*y-LP<2000000n&&S+3n*291500n<2000000n&&S-LP<1000000n&&x-LP<Y))throw 'Pouly';
 if(!( X> 525900n && y+500n<=561100n))throw 'external flip';
 n++;minL=Math.min(minL,Number(L));maxL=Math.max(maxL,Number(L));minMargin=Math.min(minMargin,Number(US-LP));maxQ=Math.max(maxQ,Number(y+500n));
 worst=[Math.max(worst[0],Number(3n*x+y+US-2500000n)),Math.max(worst[1],Number(x+3n*y-LP-2000000n)),Math.max(worst[2],Number(S+3n*291500n-2000000n)),Math.max(worst[3],Number(S-LP-1000000n))];
}
if(n!==0)console.log({n,minL,maxL,minMargin,maxQ,worst});

if(n!==16736||minL!==104600||maxL!==123400||minMargin!==5600||maxQ!==561000||String(worst)!=="-400,-400,-2500,-78600")throw "outward wing cells";
const CC=561100n, Q0=479000n,Y0=525900n,P0=249800n,P1=291500n, A0=125000n;
if(!(560500n+3n*Q0<2n*U&&Q0+Y0>U&&CC-Q0<A0&&2n*CC-U<A0)) throw "mixed seam";
if(!(4n*CC-P0<2n*U&&2n*CC+3n*P1<2n*U&&2n*CC-P0<U&&CC-P0<Q0&&P1<Q0))throw "mixed Pouly";
if(!(2n*CC<1125000n&&256n*(3n*CC-1750000n)+7n*U<0n&&256n*(CC-625000n)+7n*U<0n))throw "mixed spectrum";
if(!(2n*A0<P1&&2n*P1>574000n&&574000n/2n<P1))throw "reopened physical labels";
const extra=[560500n+3n*Q0-2n*U,4n*CC-P0-2n*U,2n*CC+3n*P1-2n*U,2n*CC-1125000n].map(String);
if(String(extra)!=="-2500,-5400,-3300,-2800")throw "mixed receipt";
console.log({mixed:extra});