// Exact rational outward director for Round 34 high-total macro endpoint.

const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a}
class R{constructor(n,d=1n){if(d<0n){n=-n;d=-d}let g=gcd(n,d);this.n=n/g;this.d=d/g}add(y){return new R(this.n*y.d+y.n*this.d,this.d*y.d)}sub(y){return this.add(new R(-y.n,y.d))}mul(y){return new R(this.n*y.n,this.d*y.d)}div(y){return new R(this.n*y.d,this.d*y.n)}pow(k){return new R(this.n**BigInt(k),this.d**BigInt(k))}lt(y){return this.n*y.d<y.n*this.d}}
const r=(n,d=1)=>new R(BigInt(n),BigInt(d)),zero=r(0),one=r(1),s=r(48,1000),fac=n=>n<=1?1:n*fac(n-1),min=(x,y)=>x.lt(y)?x:y,pos=x=>x.lt(zero)?zero:x, C=10n**15n,ceil=x=>(x.n*C+x.d-1n)/x.d;
function V(j,t){let q=zero;for(let i=0;i<=j;i++)q=q.add(pos(t.sub(s.mul(r(i)))).pow(j).mul(r((-1)**i*fac(j)/(fac(i)*fac(j-i)))));return q.div(r(fac(j)))}
function S2(t){let A=zero;for(let i=0;i<=2;i++)A=A.add(pos(t.sub(s.mul(r(i)))).pow(3).mul(r((-1)**i*fac(2)/(fac(i)*fac(2-i)))));return t.mul(V(2,t)).sub(A.div(r(6)))}
function J(a,l,h){let tl=a.sub(l),th=a.sub(h),ml=min(s,tl),mh=min(s,th);return h.pow(2).mul(r(3)).sub(h.pow(3).mul(r(2))).add(h.mul(one.sub(h)).mul(ml).mul(r(6))).add(one.sub(l.mul(r(2))).mul(ml.pow(2)).mul(r(3,2))).sub(mh.pow(3).mul(r(2,3))).add(one.sub(l.mul(r(2))).mul(V(2,tl)).sub(S2(th)).mul(r(3))).add(V(3,tl).mul(r(2)))}
let result=[];
for(const A of [100,200,300,400,450,470,600,750,900,1000,1200,1400]){let a=r(A,10000),nom=ceil(J(a,zero,zero));for(let j=480;j<A;j++){let l=r(j,10000),h=r(j+1,10000);nom+=ceil(J(a,l,h).div(l).mul(one.add(pos(h.div(s).sub(r(2))))).mul(r(1,10000)))}let S=r(1,2).sub(a).div(s),k=Number(S.sub(one).n/S.sub(one).d);let F=r(562,1000).add(r(2).div(S.mul(r(fac(k))))).div(s);let ref=r(1,10**12);result.push([A,nom.toString(),ceil(new R(nom,C).mul(F).add(ref)).toString()]);} console.log(JSON.stringify(result))
