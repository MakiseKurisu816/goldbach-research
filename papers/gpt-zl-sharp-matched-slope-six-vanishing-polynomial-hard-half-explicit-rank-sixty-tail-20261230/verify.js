const Q=10n**30n;
function f(n){let p=1n;for(let i=2n;i<=n;i++)p*=i;return p;}
function C(n,m){return f(n)/(f(m)*f(n-m));}
function ce(a,d){return (a+d-1n)/d;}
let B=[],c=[];
for(let j=0n;j<=7n;j++){
 let sum=0n;for(let h=0n;h<=j;h++)sum+=C(8n,h)*C(7n+j-h,7n);
 B.push(sum);c.push(17n*sum-(j>=3n?10192n*B[Number(j-3n)]:0n));
}
if(c.join(',')!=='17,272,2176,1504,-115200,-1144368,-6552960,-27536784')throw Error('matching polynomial');
let L1=0n,D8=0n;
function mon(j,a){
 let S=0n;for(let v=0n;v<=j;v++)S+=C(8n,v);
 L1+=ce(Q*a*f(j)*f(8n),34n*f(j+9n));
 D8+=ce(Q*a*2n**7n*f(8n)*S,17n*(j+1n));
}
for(let j=0n;j<=7n;j++){let a=c[Number(j)];mon(j,a<0n?-a:a);}
mon(0n,17n);mon(3n,10192n);
if(L1>=16n*Q||D8>=4n*10n**14n*Q)throw Error("L1/D8");
const yIntegral=17676n*(16n*21n*15n*50n**3n+16n*404n*(50n**5n-1n)*3n*50n**3n+4n*10n**14n*404n*5n);
const yDen=3n*15n*50n**3n;
if(yIntegral>=5n*10n**15n*yDen)throw Error('Y tail constant');
const Bup=8093354927222295538109283480777n;
function tail(R){
 const ds=25n**(R-1n),dy=3n**R;
 return ce(Bup*(33500n*16n**(R-1n)*dy+5n*10n**15n*ds),ds*dy);
}
let a=tail(60n),b=tail(80n);
console.log(JSON.stringify({c:c.map(String),L1:String(L1),D8:String(D8),r60:String(a),r80:String(b)}));
