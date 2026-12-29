// Exact rational outward ordinary original H2,H3 mass, b=.048.
const E=10n**30n; const ce=(a,b)=>(a+b-1n)/b;
function sq(n){if(n<2n)return n; let a=1n<<BigInt((n.toString(2).length+1)>>1);for(;;){let v=(a+n/a)>>1n;if(v>=a)return a;a=v;}}
// H2 primitive polynomial plus 2 log(238/125) = 4 sum (113/363)^(2k+1)/(2k+1).
const D=250n;const poly=p=>12n*p**4n-24n*p**3n*D+14n*p*p*D*D-2n*p*D**3n;
const pn=poly(125n)-poly(12n),pd=D**4n;
let h2L=pn*E/pd,h2U=ce(pn*E,pd);
if(pn<0n)throw Error('nonpositive primitive difference');
let a=113n,b=363n;
for(let k=0;k<64;k++){let n=BigInt(2*k+1);h2L+=4n*E*a/(n*b);h2U+=ce(4n*E*a,n*b);a*=113n**2n;b*=363n**2n;}
h2U+=ce(4n*E*a*363n**2n,129n*b*(363n**2n-113n**2n));
// H3 first region monotone integrand 20 A(x)^(3/2), x=.048..1/6.
// x_j=(36*N+89*j)/(750*N) with N subdivisions. A=(2pQ-3p^2)/Q^2.
const N=1000000n,Q=750n*N,R=10n**18n;
let lo=0n,hi=0n,prev=-1n;
for(let j=0n;j<=N;j++){let p=36n*N+89n*j,n=2n*p*Q-3n*p*p;let s=sq(n*R*R);if(s<prev||s*s>n*R*R||(s+1n)**2n<=n*R*R)throw Error('square/direction');prev=s;if(j<N)lo+=s**3n;if(j>0n)hi+=(s+1n)**3n;}
const den=Q**4n*R**3n;
const h3L=5n*E/16n+20n*89n*E*lo/den,h3U=5n*E/16n+ce(20n*89n*E*hi,den);
const JL=1111229173761679735399338n*10n**6n,JU=1114286779543707121256672n*10n**6n;
let out={H2:[h2L,h2U],H3:[h3L,h3U],H:[h2L+h3L,h2U+h3U],Z:[h2L+h3L+JL,h2U+h3U+JU],J:[JL,JU]};console.log(JSON.stringify(out,(k,v)=>typeof v==='bigint'?String(v):v));
const expected={H2:["1604248379746347141939682966175","1604248379746347141939682966240"],H3:["493279805125041514476975072584","493280038683252490681522850028"],H:["2097528184871388656416658038759","2097528418429599632621205816268"],Z:["3208757358633068391815996038759","3211815197973306753877877816268"],J:["1111229173761679735399338000000","1114286779543707121256672000000"]};for(const k of Object.keys(expected))for(let i=0;i<2;i++)if(String(out[k][i])!==expected[k][i])throw Error(k+','+i);console.log("ALL EXACT ASSERTIONS PASSED");
