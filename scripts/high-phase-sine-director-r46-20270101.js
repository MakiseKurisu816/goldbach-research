const assert=(v,m)=>{if(!v)throw Error(m)};
let maxnum=0n,maxden=1n,idx=0;
// sin(x)<=x-x³/6+x⁵/120-x⁷/5040+x⁹/362880 on [0,1.571]
// for x<=.5 ratio sin²(x)/x <=.5; x>=1.57 ratio <=1/1.57 <.637.
// each interval [i/1000,(i+1)/1000], i=500,...,1569 has monotone sin.
const d=1000n;
for(let i=500n;i<1570n;i++){let n=i+1n;let N=362880n*n*d**8n-60480n*n**3n*d**6n+3024n*n**5n*d**4n-72n*n**7n*d*d+n**9n,D=362880n*d**9n;
let num=N*N*1000n,den=D*D*i;
assert(num*10000n<7265n*den,"sin²/x upper "+i);
if(num*maxden>maxnum*den){maxnum=num;maxden=den;idx=Number(i);}
}
assert(7265n*10000n<2313n*31415n,"k bound"); // .7265 / 3.1415 < .2313?
assert(idx===1164,"grid receipt index");
for(let [m,c] of [[10n,957n],[16n,938n],[32n,929n]]){
 let D=6000n*m*m,N=D-9870n;
 assert(9252n*D*D*1000n<c*N*N*10000n,"sinc bound");
}
console.log("sine grid 1070 intervals, maximum upper at i=1164; all high-m factor tests verified");