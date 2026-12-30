"use strict";
// Genuine sharp giant × original cubic: exact directed common-shell book.
const J=96000,S=10n**20n,bi=BigInt;
const up=(a,b)=>(a+b-1n)/b, min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const RR=up(5n*S,12n*bi(J)**3n), OO=up(S,6n*bi(J)**3n);
let a0=[],a1=[],o0=[],o1=[],b0=S,b1=S;
for(let i=0;i<=1200000;i++){
 if(i<=J){a0[i]=a1[i]=S}else{
 let aa=a0[i-J-1]*bi(J)/bi(i-1),ab=a0[i-J]*bi(J)/bi(i),
     ba=up(a1[i-J-1]*bi(J),bi(i-1)),bb=up(a1[i-J]*bi(J),bi(i));
 a0[i]=max(0n,a0[i-1]-up(ba+bb,2n*bi(J))-RR);
 a1[i]=min(S,a1[i-1]-(aa+ab)/(2n*bi(J))+RR);
 }
 if(i<J){o0[i]=o1[i]=0n}else{
 if(i>2*J){b0=max(S,b0+(o0[i-J-1]+o0[i-J])/(2n*bi(J))-OO);
 b1+=up(o1[i-J-1]+o1[i-J],2n*bi(J))+OO;}
 o0[i]=b0*bi(J)/bi(i);o1[i]=min(S,up(b1*bi(J),bi(i)));
 }
}
const f=j=>max(0n,o0[j]-up(a1[j-J]*bi(J),bi(j)));
const F=j=>min(S,o1[j]+up(a1[j-J]*bi(J),bi(j)));

const Den=1000000n, b=48000n, Ordinary=499990n, Terminal=499980n;
const loc=(r)=> r<2n*b ? up(2n*Den*S,r) : up((F(Number(BigInt(J)*r/b))-f(Number(BigInt(J)*r/b)))*Den,b);
const Cnum=(s)=> {const z=Den/2n-s;return 20n*z**3n*Den**2n-48n*z**5n;};
const Cden=Den**5n;
const right=[];
for(let l=b;l<Terminal;l+=50n){
 const u=min(Terminal,l+50n),nn=Cnum(l);
 const hn=l<2n*b?b:568n,hh=l<2n*b?l:1000n;
 right.push({l,u,h:up(nn*(u-l)*hn*S,Cden*b*hh),CL:Cnum(u),r:loc(Ordinary-u)});
}
const rold=loc(Ordinary)+right.reduce((a,t)=>a+up(t.h*t.r,S),0n);
let joint=0n,unsplit=0n,credit=0n,spans=0,one=0,split=0;
for(let a=0n;a<Den/2n;a+=500n){
 const A=a+500n,mass=2n*(A*A-a*a);
 const p=a-200n,q=min(min(Den-2n*A-100n,(2n*Den-218750n-A-p-100n)/5n),
     min((32n*Den-23n*A-16n*p-3200n)/73n,599800n-p));
 const D=p+q-22n;
 if(p<=0n||q<=0n||D<=Ordinary){joint+=up(rold*mass,Den**2n);unsplit+=up(rold*mass,Den**2n);continue;}
 if(!(p+200n===a&&2n*A+q<=Den-100n&&218750n+A+p+5n*q<=2n*Den-100n
       &&23n*A+16n*p+73n*q<=32n*Den-3200n&&p+q<=599800n))throw Error("physical walls");
 spans++;let acc=loc(D),rb=0n;
 const pm=p-40n,qm=q-20n;
 for(const {l,u,h,CL,r} of right){
    if(u<=pm){acc+=up(h*loc(D-u),S);one++;continue;}
    acc+=up(h*r,S);
    if(u>=D)continue;
    const lo=max(b,u-pm),hi=min(l/2n,qm);
    if(hi<=lo)continue;
    const rNew=loc(D-u);
    if(rNew>=r)continue;
    const hi1=min(hi,2n*b),lo2=max(lo,2n*b);
    let density=0n;
    if(hi1>lo)density+= (u-l)*(hi1-lo)*CL*S/(hi1*(u-hi1)*Cden);
    if(hi>lo2)density+= (u-l)*(hi-lo2)*CL*S/(2n*b*(u-lo2)*Cden);
    rb+=density*(r-rNew)/S;split++;
 }
 unsplit+=up(acc*mass,Den**2n);
 joint+=up((acc-rb)*mass,Den**2n);
 credit+=rb*mass/(Den**2n);
}
const last=34763688960000n; // 11.76*20*(.000020)^3*C(20,10), at 1e20
const crude=rold+last, total=joint+last, wUnsplit=unsplit+last;
const ssLo=17767739075004998170269781n,ssHi=21942990005240279714593171n;
const oldHalf=up((ssHi-ssLo)*S,2n*10n**25n);
const logX=1651n, logD=1000n;let sumExp=0n,fact=1n;for(let j=1n;j<=10n;j++)fact*=j;
let ff=1n;for(let j=0n;j<=10n;j++){if(j>0n)ff*=j;sumExp+=logX**j*logD**(10n-j)*(fact/ff);}
if(24n*sumExp<=125n*logD**10n*fact)throw Error("log upper");
const extA=up(4n*b*b*S,451700n*Den);
const extB=up(8n*b*(2n*logD*451700n+logX*451700n+548300n*logD)*S,Den*logD*451700n);
if(588n*S/100n+extA+extB>=777n*S/100n)throw Error("absolute source cap");
const highI=1585153322173989862839n;  // 1e24, sum of verified high-I ticks
const high=up(highI*777n*S,100n*10n**24n);
const r={rows:right.length,spans,one,split,crude:String(crude),wUnsplit:String(wUnsplit),credit:String(credit),
 total:String(total),oldHalf:String(oldHalf),extA:String(extA),extB:String(extB),high:String(high),linked:String(total+high),scale:"1e20"};
const expected={rows:9040,spans:517,one:3321725,split:1335480,crude:"42137805946865253442",wUnsplit:"14933095851447716487",credit:"1958296348061860761",total:"12974799503385855504",oldHalf:"20876254651176407722",extA:"2040292229355767103",extB:"186810576223156962586",high:"1231664131329190124",linked:"14206463634715045628",scale:"1e20"};
if(JSON.stringify(r)!==JSON.stringify(expected))throw Error("exact directed receipts");
if(typeof console!=="undefined")console.log(JSON.stringify(r));r;
