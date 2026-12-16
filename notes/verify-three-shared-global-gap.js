// GPT and ZL. Directed check for the low-p three-shared-prime box.
const Q=10n**24n;
const up=(n,d)=>(n+d-1n)/d;
function logs(n,d){
 const r=n-d,s=n+d,rr=r*r,ss=s*s;
 let a=r,b=s,sum=0n;
 for(let j=1n;j<=97n;j+=2n){sum+=2n*Q*a/(j*b);a*=rr;b*=ss;}
 return [sum,sum+49n+up(2n*Q*a,99n*(b/ss)*(ss-rr))];
}
const [p0,p1]=logs(120n,115n),[r0,r1]=logs(218n,178n),[q0,q1]=logs(1450n,1351n);
const F=200000000n*logs(1999n,1700n)[0]/(3798n*7070n);
const V=266038080869n*10n**12n;
const net=998n*(F-V)/1000n;
const Pi=p0*r0*q0/(Q*Q),PiHi=up(p1*r1*q1,Q*Q);
const W=((985n*(5n*r0+40n*p0))/(291n*1000n)-up(97n*p1*r1,100n*Q))*q0/Q;
const count=net*Pi/Q, weighted=net*W/Q;
console.log([F,net,Pi,PiHi,W,count,weighted].map(String).join(" "));
if(count<=5727n*10n**17n || PiHi>=611n*10n**18n || weighted<=5474n*10n**16n)throw Error("scale or enclosure");
if((count-up(PiHi,1000n))/2n<=286n*10n**18n)throw Error("pair threshold");
