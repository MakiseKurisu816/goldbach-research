"use strict";
const S=10n**24n;
function z(s){let x=String(s),v=x.startsWith("-");if(v)x=x.slice(1);let[a,b=""]=x.split(".");let y=BigInt(a||"0")*S+BigInt((b+"0".repeat(24)).slice(0,24));return v?-y:y;}
const fl=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ce=(a,b)=>-fl(-a,b);
const min=(...a)=>a.reduce((x,y)=>x<y?x:y),max=(...a)=>a.reduce((x,y)=>x>y?x:y);
const I=(a,b=a)=>[z(a),z(b)],R=(a,b)=>[fl(BigInt(a)*S,BigInt(b)),ce(BigInt(a)*S,BigInt(b))];
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],sub=(a,b)=>add(a,neg(b));
function mul(a,b){let x=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]];return[fl(min(...x),S),ce(max(...x),S)];}
function sq(a){if(a[0]<=0n&&a[1]>=0n)return[0n,mul(a,a)[1]];return mul(a,a);}
function isqrt(a){if(a<0n)throw Error("negative");if(a<=1n)return a;let k=1n<<BigInt((a.toString(2).length+1)>>1);while(1){let u=(k+a/k)>>1n;if(u>=k)return k;k=u;}}
function exp(a,i){let p=I(1);while(i--)p=mul(p,a);return p;}
function log(a,b){let x=a-b,y=a+b,l=0n,u=0n; for(let j=1n;j<180n;j+=2n){let n=2n*S*x**j,d=j*y**j;l+=fl(n,d);u+=ce(n,d);}let j=181n;return[l,u+ce(2n*S*x**j*y*y,j*y**j*(y*y-x*x))];}
const b=I(".048"),half=I(".5"),ONE=I(1),TWO=I(2);
function h2poly(x){return sub(add(sub(mul(I(12),exp(x,4)),mul(I(24),exp(x,3))),mul(I(14),exp(x,2))),mul(I(2),x));}
const H2=add(sub(h2poly(half),h2poly(b)),mul(TWO,log(238n,125n)));
const Q=750000n;
let h3lo=0n,h3hi=0n;
function f(j){
 let a=j*(2n*Q-3n*j),den=Q*Q;let l=isqrt(fl(a*S*S,den)),u=l+1n;
 return [fl(a*l,den),ce(a*u,den)];
}
for(let j=36000n;j<125000n;j++){h3lo+=f(j)[0];h3hi+=f(j+1n)[1];}
function hp(x){return add(sub(add(mul(I(135),exp(x,4)),mul(I(75),exp(x,2))),mul(I(180),exp(x,3))),mul(I(-10),x));}
const H3=add([fl(20n*h3lo,Q),ce(20n*h3hi,Q)],sub(hp(R(1,3)),hp(R(1,6))));
const B=I("-.9852783322927378","-.9842173994382605"),T=I("-.9997420047909958","-.9986810719365185");
const H=add(H2,H3),Je=add(H2,mul(half,add(B,T))),J=I("1.111229173761679735399338","1.114286779543707121256672"),Jo=sub(J,Je);
const cc=I(0,".00000000000000015"),keo=sub(TWO,cc),koo=mul(cc,keo);
const PH=add(mul(TWO,H2),mul(cc,H3)),PJ=add(mul(TWO,Je),mul(cc,Jo)),PZ=add(PH,PJ);
const HH=add(mul(mul(TWO,keo),mul(H2,H3)),mul(koo,sq(H3)));
const JJ=add(mul(mul(TWO,keo),mul(Je,Jo)),mul(koo,sq(Jo)));
const HJ=add(mul(keo,add(mul(H2,Jo),mul(H3,Je))),mul(koo,mul(H3,Jo)));
const DD=sub(JJ,HH),HJHH=sub(HJ,HH);
const Il=I("1.985536288206378520558199","1.985536387167581889667312"),par=I("-.000058",".000058");
const PS=sub(Il,par),SS=sub(sq(Il),sq(par)),RR=sub(SS,mul(TWO,PS));
const dH=sub(mul(sub(ONE,cc),H3),H2),dJ=sub(mul(sub(ONE,cc),Jo),Je);
const HS=sub(mul(Il,H),mul(par,dH)),JS=sub(mul(Il,J),mul(par,dJ)),HSPS=add(HS,PS);
function ok(C,a,b){if(C[0]<=z(a)|| C[1]>=z(b))throw Error("strict interval "+a+" ... "+b+" fails "+C);}
ok(H2,"1.604248379746346","1.604248379746348");ok(H3,".4931",".4935");
ok(Je,".61173821120447",".61279914405897");ok(Jo,".49843002970270",".50254856833925");
ok(PJ,".679382750589504329143093","1.765779820857730481926023");
ok(PH,"2.572688870842955452927853","3.673594979660637493573635");
ok(PZ,"4.43197318190165496","4.43409504761060972");if(PZ[0]<=z("3.252071621432459782070946"))throw Error("latest joint lower");
ok(HJ,"1.482664013833624366242955","4.027139221116571032569773");
ok(HH,"2.047193930481378745697345","5.68");ok(JJ,".815607179292869801026909","2.018205");
ok(DD,"-1.97","-.882110031812867548840534952773");
ok(HJHH,"-1.00","-.346580079234255369575083");
ok(PS,"1.8985173889535480233496989","2.0714458724001619304433870");
ok(SS,"3.936395969691278432056708","3.948313127559773892891419");
ok(RR,"-.206495775109045428830066",".151278349652677846192023");
ok(HSPS,"6.097565650548328575036830","6.24011934644127");if(JS[0]<=z("2.153185637784584666474597"))throw Error("latest same-source JS lower");if(add(PH,mul(I(".0869"),PJ))[1]>=z("3.812532207543718384590154"))throw Error("latest true joint vector upper");
const all={H2,H3,H,Je,Jo,PH,PJ,PZ,HJ,HH,JJ,DD,HJHH,PS,SS,RR,HS,JS,HSPS};
for(const [k,v] of Object.entries(all)) console.log(k,v.map(a=>a.toString()).join(" "));
