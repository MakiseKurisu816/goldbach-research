
const Q=10n**12n;
function read(s){s=String(s);let neg=s.startsWith('-');if(neg)s=s.slice(1);let [i,f='']=s.split('.');let z=BigInt(i||'0')*Q+BigInt((f+'000000000000').slice(0,12));return neg?-z:z}
function R(a,b=a){return [read(a),read(b)]}
let floor=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ceil=(a,b)=>-floor(-a,b);
let add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],sub=(a,b)=>add(a,neg(b));
let mul=(a,b)=>{let z=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]];let lo=z.reduce((x,y)=>x<y?x:y),hi=z.reduce((x,y)=>x>y?x:y);return [floor(lo,Q),ceil(hi,Q)]};
let div=(a,b)=>{if(b[0]<=0n)throw Error('positive divisor');let z=[floor(a[0]*Q,b[0]),floor(a[0]*Q,b[1]),floor(a[1]*Q,b[0]),floor(a[1]*Q,b[1])],w=[ceil(a[0]*Q,b[0]),ceil(a[0]*Q,b[1]),ceil(a[1]*Q,b[0]),ceil(a[1]*Q,b[1])];return [z.reduce((x,y)=>x<y?x:y),w.reduce((x,y)=>x>y?x:y)]};
let pow=(a,k)=>{let v=R('1');for(let i=0;i<k;i++)v=mul(v,a);return v}, sq=a=>a[0]>=0n?mul(a,a):a[1]<=0n?mul(neg(a),neg(a)):[0n,(-a[0]>a[1]?ceil(a[0]*a[0],Q):ceil(a[1]*a[1],Q))];
let P=R('1'),zero=R('0'); function print(name,v){console.log(name+' '+v.map(String).join(','))}
function check(v,l,u,label){if(l!==null&&v[0]<read(l))throw Error(label+' lower '+v);if(u!==null&&v[1]>read(u))throw Error(label+' upper '+v);print(label,v)}
// elementary outward H2 primitive, log(1.68534) by positive atanh
let a=R('.15733'),half=R('.5'),z=R('1.68534'),t=div(sub(z,P),add(z,P)),sum=zero;
for(let k=0;k<20;k++)sum=add(sum,div(mul(R('2'),pow(t,2*k+1)),R(String(2*k+1))));
let tail=div(mul(R('2'),pow(t,41)),mul(R('41'),sub(P,sq(t))));
let log=[sum[0],sum[1]+tail[1]];
function prim(x){return sub(add(sub(mul(R('12'),pow(x,4)),mul(R('24'),pow(x,3))),mul(R('14'),sq(x))),mul(R('2'),x))}
let H2=add(sub(prim(half),prim(a)),mul(R('2'),log));check(H2,'1.348167','1.348170','H2 exact');
let mH=R('1.683347','1.683364'),dH=add(sub(mH,mul(R('2'),H2)),R('-.000001','.000001'));
let mRa=R('-1.662909','-1.662873'),dRa=R('.996789','.996827'),mRl=R('-.985279','-.984217'),dRl=R('.998680','.999744');
let mSa=R('2.662758','2.663024'),dSa=sub(P,dRa),mSb=R('1.983147','1.987925'),dSb=R('-.000001','.000058');
let mR= sub(P,mSb),dR=sub(P,dSb);
let mX=sub(mRl,mRa),dX=sub(dRl,dRa);
let mD=R('.806425','.816086'),dD=R('-.020463','-.002097');
let mC=R('.414097','.415013'),mJ1=R('.279685','.282420');let mV=sub(mJ1,mC),dV=sub(dX,dD);
let mJ=add(mH,mRa), dJ=sub(add(dH,dRa),zero); // Ra=J-H, dJ=dRa+dH
let mG3=R('.084901','.084935'),dG3=add(mG3,R('-.000001','.000001')),mB=sub(mH,mG3),dB=sub(dH,dG3);
let pi=(m1,d1,m2,d2)=>sub(mul(m1,m2),mul(d1,d2));
let native=pi(mRa,dRa,mRa,dRa),low=pi(mRl,dRl,mRl,dRl),full=pi(mR,dR,mR,dR);
let O=sub(low,native),Ofull=sub(full,native);
check(O,'-1.804','-1.797','O_low');
check(O,'-5.902576',null,'O_low stronger actual lower compatibility');
check(Ofull,'-1.807','-1.793','O_full');
check(sub(Ofull,O),'-.052',null,'high change');
check(native,'.526',null,'native square');
let PH=pi(P,P,mH,dH),HH=pi(mH,dH,mH,dH),PB=pi(P,P,mB,dB),HB=pi(mH,dH,mB,dB);
check(PH,null,'3.248121','P H');
check(add(HH,mul(R('.721'),PH)),'3.020871',null,'HH + .721 PH');
check(add(HB,mul(R('.721'),PB)),'2.841663',null,'HB + .721 PB');
check(mul(R('2'),pi(mH,dH,mJ,dJ)),null,'.1526584','both HJ');
check(pi(P,P,mSb,dSb),'1.867498','2.104075','P Sb');
check(pi(P,P,mSa,dSa),'1.694172','3.481978','P Sa');
check(pi(mSb,dSb,mSb,dSb),'3.781464','4.050144','Sb self');
check(pi(mX,dX,mX,dX),'-1.147907',null,'XX');
check(pi(mRa,dRa,mX,dX),'-2.960089',null,'Ra X');
check(pi(mV,dV,mV,dV),'-.557136',null,'VV');
check(pi(mRa,dRa,mV,dV),'-1.030680',null,'Ra V');
check(pi(mD,dD,mD,dD),'.1331065',null,'D2 D2');
check(pi(mX,dX,mD,dD),'-.528150',null,'X D2');
print('Ra D2',pi(mRa,dRa,mD,dD));
print('P D2',pi(P,P,mD,dD));
print('Sa D2',pi(mSa,dSa,mD,dD));
check(mul(R('2'),pi(P,P,mX,dX)),null,'3.259578','both P X');
check(pi(mSa,dSa,mX,dX),null,'3.555292','Sa X');
check(sub(mul(R('2'),pi(P,P,mX,dX)),R('5.244739')),null,null,'coarse lower book');
check(sub(O,sub(mul(R('2'),pi(P,P,mX,dX)),R('5.2447384'))),'0',null,'O satisfies old complete prime anchor lower');
