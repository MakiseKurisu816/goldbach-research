const text = (...values) => console.log(...values);

const S=10n**24n,E=1000,EB=1000n, V=10n**10n, B=340n;
const fac=[1,1,2,6,24,120,720];
const EA=[[],[1],[1,1],[1,4,1],[1,11,11,1],[1,26,66,26,1]];
const ce=(a,b)=>(a+b-1n)/b,mi=(a,b)=>a<b?a:b;
const em=1000000n, T=562450n, D=562440n, L=124930n, U=218760n, w=U-L;
const ok=(c,m)=>{if(!c)throw Error(m);};
ok(D<T && 2n*T-em<L && 34n*U+39n*T<32n*em && 32n*(3n*U+2n*T)+7n*em<64n*em,"actual primary critical interval");
ok(6n*w>T && 9n*L<2n*T && U+2n*L<T && 499610n-3n*L>L-w,"actual medium and omitted-square walls");
const cr=3733048509568463897491253n, psLo=1898517388953548023349698n, badPV=5211268700096899564938n;
const psJ=ce(100n*(cr-psLo+badPV),103n),mJ=1110492885166144010276676n;
const noGfreePJ=1945252895664587523775213n;
const coef=3809192926498283360909527n-1867498886631943772397005n,
 tail=15311112742478026201266n;
ok(psJ===1786157659529138615249023n && coef===1941694039866339588512522n,"same original matched inputs");
const src=[];
function h2(x){let n=BigInt(x);return (30n*n*n*EB**3n-100n*n**3n*EB**2n+120n*n**4n*EB-48n*n**5n)*S/EB**5n}
function logL(a,b){if(a<=b)throw Error("log");let x=a-b,y=a+b,s=0n;for(let i=0;i<36;i++){let k=BigInt(2*i+1);s+=(2n*S*x**k)/(k*y**k);}
return s;}
const prof=j=>2n*1000000n*logL(D-BigInt(j)*1000n,BigInt(j)*1000n)/D;
function tailK(j,r){
 let limit=E-r*j;if(limit<2)return 0n;
 let pol=0n;
 let ss=0n;
 for(let k=limit;k>=0;k--){let c=ce(V*EB,BigInt(j+k));pol=(pol<<B)+c;ss+=c;}
 if(ss**BigInt(r)>=(1n<<B))throw Error("packed carry");
 let p=pol**BigInt(r),z=0n;
 const mask=(1n<<B)-1n;
 for(let m=1;m<r;m++){let n=limit-m;if(n<0)continue;z+=BigInt(EA[r-1][m-1])*((p>>(B*BigInt(n)))&mask);}
 return ce(z*S,BigInt(fac[r]*fac[r-1])*EB**BigInt(r-1)*V**BigInt(r));
}
function h3row(j){
 let b=[];
 const X=BigInt(j);
 for(let k=j;j+2*k<E;k++){
    const Y=BigInt(k),Z=EB-X-Y;
    const D=EB*EB-2n*(X*X+Y*Y+Z*Z);
    const t=(D<0n?0n:60n*X*Y*Z*D)*S/EB**5n;
    const z=BigInt(Math.max(k,E-j-k-2));
    const w=ce(S*EB,X*Y*z);
    b.push([t,w]);
 }
 b.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);
 const C=[0n],H=[0n];
 for(let i=0;i<b.length;i++){const[t,w]=b[i];C.push(C[i]+w);H.push(H[i]+(t*w)/S);}
 return {b,C,H};
}
for(let j=143;j<334;j++){
 let r=h3row(j), zz=j<=204?[4,5,6].reduce((x,r)=>x+tailK(j,r),0n):0n;
 src.push({j,...r,l:j<=204?prof(j):0n,zz,h2:h2(j)});
}
function excess(o,c){let l=0,h=o.b.length;while(l<h){let n=(l+h)>>1;if(o.b[n][0]<c)l=n+1;else h=n;}
 let d=ce(c*o.C[l],S)-o.H[l];return d>0n?d:0n;}
function result(cs){
 let a=0n,jpart=0n,r3=0n,rhi=0n;
 for(let i=0;i<src.length;i++){
   const o=src[i],c=cs[Math.min(i,cs.length-1)];
   const d=c-a;
   if(d<0n || c>o.h2)throw Error("pointwise H2");
   if(d>0n){if(o.l===0n)throw Error("price unavailable");jpart+=d*o.l*mJ/(S*S);rhi+=ce(d*o.zz,S);}
   r3+=excess(o,c);a=c;
 }
 return {a,jpart,r3,rhi,pr:ce(a*psJ,S),def:ce((r3+rhi)*coef+a*tail,S),lower:jpart-ce(a*psJ,S)-ce((r3+rhi)*coef+a*tail,S)};
}

const cs=src.map(o=>mi(o.h2,588n*S/1000n));
const a=result(cs);
const fixedCap=a.a, debitAbs=ce(fixedCap*noGfreePJ,S), lowerAbs=a.jpart-a.def-debitAbs;
const exact=[a.a,a.jpart,a.r3,a.rhi,a.pr,a.def,a.lower,debitAbs,lowerAbs];
const goals=[
588000000000000000000000n,2271133450266934084813763n,141193649219353467563900n,
82701182848082864158339n,1050260703803133505766426n,443738195274793207406826n,
777134551189007371640511n,1143808702650777463979826n,683586552341363413427111n];
ok(exact.every((x,i)=>x===goals[i]),"whole selected actual fixed schedule");
const vectorUpper=1765779820857730481926023n;
const vectorDebit=ce(fixedCap*vectorUpper,S), vectorAffine=a.jpart-a.def-vectorDebit;
ok(vectorDebit===1038278534664345523372502n && vectorAffine===789116720327795354034435n,"new immutable vector same-source affine");
const active=cs.map((c,i)=>i===0||c>cs[i-1]?i+143:0).filter(Boolean);
ok(active.length===62 && active[0]===143 && active.at(-1)===204,"true monotone whole layer count");
text(Object.fromEntries(Object.entries({...a,debitAbs,lowerAbs,vectorDebit,vectorAffine}).map(([k,v])=>[k,String(v)])));
