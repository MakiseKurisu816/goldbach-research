// GPT and ZL -- complete directed integer certificate
const n=128,W=8192,KS=4096,DS=1e9,Rs=1e8,Qs=1e8,mesh=10000,S=10n**24n;
function fl(a,b){
 if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||b<=0)throw Error('bad division');
 let c=Math.floor(a/b);while((c+1)*b<=a)c++;while(c*b>a)c--;
 if(!Number.isSafeInteger(c*b)||!Number.isSafeInteger((c+1)*b))throw Error('unsafe correction');return c;}
function ce(a,b){return -fl(-a,b)}
function cb(a,b){return (a+b-1n)/b}
function eq(a,b){if(a!==b)throw Error('receipt '+a+' != '+b)}
const E=new Float64Array(32*mesh+1),O=new Float64Array(32*mesh+1);
for(let i=2*mesh+1;i<E.length;i++){let j=i-mesh;
 E[i]=E[i-1]+ce(DS+O[j],j-1);O[i]=O[i-1]+ce(E[j],j-1);}
// Directed natural logarithms for the integrated positive layer.
const LS=100000000,SLS=BigInt(LS);
function lograt(a,b){a=BigInt(a);b=BigInt(b);let lo=0n,hi=0n,A=a,B=b;
 for(let j=1;j<=39;j+=2){let num=2n*SLS*A,dem=BigInt(j)*B;lo+=num/dem;hi+=cb(num,dem);A*=a*a;B*=b*b;}
 hi+=cb(2n*SLS*A*b*b,41n*B*(b*b-a*a));return [lo,hi];}
const [l2l,l2u]=lograt(1,3),ll=new Float64Array(3*W+1),lh=new Float64Array(3*W+1);
for(let t=1;t<ll.length;t++){let k=0,z=1;while(z*2<=t){z*=2;k++;}
 let[a,b]=lograt(t-z,t+z);ll[t]=Number(a+BigInt(k)*l2l);lh[t]=Number(b+BigInt(k)*l2u);}
const lastLog=LS+lh[2*n]-ll[3];
function Fcdf(a,ls,upper){
 if(a<=0){if(a===0&&ls.every(v=>v===0))return KS;return 0;}
 ls=ls.filter(v=>v>0);let sum=ls.reduce((p,v)=>p+v,0);if(a>=sum)return KS;
 let dim=ls.length,den=ls.reduce((p,v,j)=>p*v*(j+1),1),num=0;
 for(let i=0;i<(1<<dim);i++){let t=a,o=0;for(let j=0;j<dim;j++)if(i>>j&1){t-=ls[j];o^=1;}
  if(t>0){let v=dim===3?t*t*t:dim===2?t*t:t;num+=o?-v:v;}}
 if(num<0||num>den||!Number.isSafeInteger(num*KS)||!Number.isSafeInteger(den*KS))throw Error('CDF');
 return upper?ce(num*KS,den):fl(num*KS,den);}
let acc=[0n,0n,0n],cnt=[0,0,0],elig=0,shape=0,maxprod=0n;
for(let i=0;i<n;i++){const d0n=n-i-1,d0d=i+1;
 for(let j=0;j<n;j++){const r0=j*W/n,r1=(j+1)*W/n;
  for(let k=0;k<n;k++){const den=2*n*n,u0=Math.max(0,fl(W*(n*n-(n+2*k+2)*(j+1)),den));
   const u1=Math.min(W/2,ce(W*(n*n-(n+2*k)*j),den));if(u1<0)continue;
   const vv=[n*n+(2*k-n)*j,n*n+(2*k-n)*(j+1),n*n+(2*k+2-n)*j,n*n+(2*k+2-n)*(j+1)];
   const v0=Math.max(0,fl(W*Math.min(...vv),den),fl(W-r1,2)),v1=Math.min(W,ce(W*Math.max(...vv),den),ce(W+r1,2));if(v1<v0)continue;elig++;
   for(let c=0;c<3;c++){const kd=[2,1,3][c],ke=[2,3,1][c];
    let rl=Math.max(W/4,fl(r0,2),v0),rh=W+r1-v0;
    if(i){const dn=n-i;rh=Math.min(rh,ce(2*n*W,5*i),ce(2*dn*W+i*(W+r1-v0),5*i),ce(dn*W,kd*i),ce(dn*W+i*(W+r1-v0),(ke+1)*i));}
    let qh=Math.min(rh,ce(W+r1,2));if(i){const dn=n-i;qh=Math.min(qh,ce(2*dn*W+i*(W+r1),6*i),ce(dn*W+i*(W+r1),(ke+2)*i));}
    if(rh<rl||qh<v0||qh<=0||qh+rh<r0)continue;const ql=Math.max(v0,r0-rh);
    rl=Math.max(rl,r0-qh);if(ql>qh||rl>rh)continue;shape++;
    const kk=Fcdf(W,[u0,v0,ql],true)-Fcdf(W-rh,[u1,v1,qh],false);
    if(kk<0||kk>KS)throw Error('kernel envelope');if(kk===0)continue;
    let dn=d0n,dd=d0d;if(dn*W<kd*rl*dd){dn=kd*rl;dd=W;}if(dn<=0)throw Error('D lower');
    let rho;if(c===1)rho=ce(Rs*dd,dn);else{
      rho=ce(71*W*Rs,250*rl);if(i){let ix=ce((n-i)*W*mesh,i*rl);if(ix<E.length){let top=(c===0?E:O)[ix];rho=Math.min(rho,ce(top*dd,10*dn));}}}
    let qH=Math.max(ce(2*qh*Qs,W),ce(2*r1*Qs,3*W)),lgtick=0,logTop=Math.min(3*qh,r1),logBot=3*ql;
    if(logBot===0){if(j!==n-1)throw Error('zero lower floor outside last R bin');lgtick=lastLog;}
    else if(logTop>logBot)lgtick=Math.max(0,lh[logTop]-ll[logBot]);qH+=ce(2*r1*lgtick,3*W);
    if(rho<=0||qH<=0)continue;const add=12n*BigInt(2*i+1)*BigInt(kk)*BigInt(rho)*BigInt(qH);acc[c]+=add;cnt[c]++;if(add>maxprod)maxprod=add;
}}}}
const totalDen=BigInt(n)**4n*BigInt(KS)*BigInt(Rs)*BigInt(Qs),rates=acc.map(x=>cb(S*x,totalDen));
eq(elig,1166720);eq(shape,1729087);[616422,612337,500039].forEach((x,j)=>eq(cnt[j],x));eq(maxprod,134680171631529067315200n);
[1121003346570487944871190n,937262112246565941109904n,376026734911399277467751n].forEach((x,j)=>eq(rates[j],x));
console.log(JSON.stringify({elig,shape,cnt,rates:rates.map(String),KhiPlus:String(rates[0]),KhiMinus:String(rates[1]+rates[2]),maxprod:String(maxprod)}));
// Exact rank-six gain from the same continuous receiver.
let g1=0n,g2=0n;const mm=10000n;
for(let i=mm/4n;i<mm/2n;i++){let t=4n*i-mm;if(i<2n*mm/5n){let a=3n*i*i-t*t,j=i+1n,b=3n*j*j-(4n*j-mm)**2n,f=a<b?a:b;
 g1+=(S*2n*f*t**3n)/(3n*mm*mm*(mm-2n*i)*i**3n);}else g2+=(S*2n*(mm-2n*i-2n)*t**3n)/(mm*mm*i**3n);}
const p2=52961027786557285501311n,p4=44455133272132143324952n,n4=60744611093552095664450n,n6=39215545509305544458882n,ph=4766314837506817781922n,nh=2222319293326606763602n;
const K2=cb(S,3n),Klo=1514077312076892125172553n,K4m=358145320363408854691664n,K4p=Klo-S/3n,K6old=1620469442043629351497163n,K6=K6old-g1-g2;
eq(g1,72630667008472396059476n);eq(g2,97170529957923472305175n);eq(K6,1450668245077233483132512n);
const map=(a,b)=>cb(a*b,S);
function ledger(KhP,KhM,K6){let p=map(K2,p2+2n*p4+2n*ph)+map(K4p,p4+2n*ph)+map(KhP,ph);
 let m=map(K4m,n4+2n*n6+2n*nh)+map(K6,n6+2n*nh)+map(KhM,nh);
 let l=2n*(map(K4m,p2+p4+ph)+map(Klo,n6+nh)+map(K6+KhM,ph));return [p,m,l,p+m+l];}
const neu=ledger(rates[0],rates[1]+rates[2],K6),old=ledger(3787554936157943354081543n,4951963810952088902295457n,K6old);
[119556755577942436594774n,117691942715262760521835n,225020392445794558525412n,462269090738999755642021n].forEach((x,j)=>eq(neu[j],x));
[132266379984370515782784n,133191791808713931313001n,261325185312442288495850n,526783357105526735591635n].forEach((x,j)=>eq(old[j],x));
const total=36n*S+neu[0]+neu[1],goal=36n*S-neu[2];eq(total,36237248698293205197116609n);eq(goal,35774979607554205441474588n);
console.log(JSON.stringify({g1:String(g1),g2:String(g2),K6:String(K6),ledger:neu.map(String),old:old.map(String),total:String(total),goal:String(goal)}));