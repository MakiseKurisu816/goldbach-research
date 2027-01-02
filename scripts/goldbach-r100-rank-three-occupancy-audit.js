// R100 rank-three occupancy detector exact integer replay; no numerical rounding.
function choose(n,k) {let v=1n;for(let i=1n;i<=BigInt(k);i++)v=v*BigInt(n+1-Number(i))/i;return v;}
function numerator(x,D,m,h){let s=0n,z=BigInt(D);for(let a=0;a<(1<<x.length);a++){let u=0,k=0;for(let i=0;i<x.length;i++)if(a>>i&1){u+=x[i];k++}if(2*u>D)continue;let y=BigInt(D-2*u),p=0n;for(let j=h;j<=m;j++)p+=choose(m,j)*y**BigInt(j)*(z-y)**BigInt(m-j);s+=(k%2?1n:-1n)*p}return s;}
let tests=0,violations=0,zero=0;
for(let h=3;h<=8;h++){let m=3*h-2;for(let D of [20,40,80])for(let a=1;a<D-1;a++)for(let b=1;b<D-a;b++){let s=numerator([a,b,D-a-b],D,m,h);tests++;if(s<0n)violations++;if(s===0n)zero++;}}
if(tests!==23958||violations!==0||zero!==0)throw Error("rank-three audit");
const checks=[
[[25,25,25,25],7,"209375000000000"],
[[70,10,10,10],7,"-14515200000000"],
[[97,1,1,1],7,"-890507520"],
[[20,20,20,20,20],7,"203840000000000"],
[[52,12,12,12,12],7,"-64210599936000"],
[[52,12,12,12,12],8,"-7084740754538496"],
[[52,12,12,12,12],9,"-646872994299248640"],
[[52,12,12,12,12],10,"-50692905183247073280"],
[[52,12,12,12,12],11,"-3297483037247275008000"],
[[20,20,20,20,20],12,"-430593433600000000000000"]
];
for(let [x,m,want] of checks)if(numerator(x,100,m,3).toString()!==want)throw Error("rank-profile mismatch");
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
let A1=3n,A2=1n;for(let k=1;k<=12;k++){A1*=BigInt(2*k+3);A2*=BigInt(2*k);let g=gcd(A1,A2);A1/=g;A2/=g}
if(A1!==456326325n||A2!==4194304n||A1-105n*A2!==15924405n)throw Error("odd normalization");
console.log(JSON.stringify({tests,violations,zero,rankProfileChecks:checks.length,A12:[String(A1),String(A2)]}));
