// Directed exact certificates. Run with Node.js; integers only.
const Q=10n**24n,E=3000000n,a=471990n,c=1499250n,start=1000000n,h=3n;
const min=(a,b)=>a<b?a:b,ce=(a,b)=>(a+b-1n)/b;
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){const y=(x+n/x)/2n;if(y>=x)return x;x=y;}}
function inner(K){
 const b=(E-K)*(3n*K-E),r=isqrt(b*Q*Q);
 const lo=min((K-2n*a)*Q/(2n*E),r/(2n*E));
 const hi=min(ce((K-2n*a)*Q,2n*E),ce(r+1n,2n*E));
 return [(3n*b*lo*Q*Q-4n*lo**3n*E**2n)/(3n*E**2n*Q**2n),
   ce(3n*b*hi*Q*Q-4n*lo**3n*E**2n,3n*E**2n*Q**2n)];
}
let glo=0n,ghi=0n;
for(let x=start;x<c;x+=h){const y=min(c,x+h);glo+=60n*inner(x)[0]*(y-x)/E;ghi+=ce(60n*inner(y)[1]*(y-x),E);}
const A3=662019384973581615000000n,LH=1848660611249558816589329n;
const IHlo=1683347999932646175745665n,IHhi=1683348317120422326519135n;
const K=3391366285n,Kden=10n**9n,cap=1186640000000000000000000n;
const high=ce(K*ghi,Kden)-A3;
const ans={IgLower:glo,IgUpper:ghi,necessaryNoG:LH-A3,meanUpper:IHhi-A3,
           entireHighUpper:high,headSufficient:cap-high,headMeanLower:IHlo-ghi};
const exp={IgLower:"84917536192759852954401",IgUpper:"84918859567168866478783",
  necessaryNoG:"1186641226275977201589329",meanUpper:"1021328932146840711519135",
  entireHighUpper:"-374028427676835428322188",headSufficient:"1560668427676835428322188",
  headMeanLower:"1598429140365477309266882"};
for(const [k,v] of Object.entries(ans)){ if(String(v)!==exp[k])throw Error(k+":"+String(v));console.log(k+": "+v); }
