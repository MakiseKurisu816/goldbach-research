"use strict";
// Usage node audit.js goldbach-r59-rank6-correction-selected-offset-worker.js goldbach-r61-rank6-linear-moment-chord-worker.js
const fs=require("fs");
const src=fs.readFileSync(process.argv[2],"utf8"),tar=fs.readFileSync(process.argv[3],"utf8");
function get(s,n){let i=s.indexOf(n+'="')+n.length+1,j=i+1;if(i<n.length+1)throw Error("missing variable "+n);while(j<s.length){if(s[j]==="\\"){j+=2;continue}if(s[j]==='"')break;j++;}return JSON.parse(s.slice(i,j+1));}
const sc=get(src,"score"),vo=get(src,"vol"),ch=get(src,"chord"),lb=get(tar,"score"),nt=get(tar,"chord"),linear=sc.replaceAll("for(let p of [1,3])","for(let p of [1])");
const exact=new Function("E","g","v","S",sc),lin=new Function("E","g","v","S",linear),vf=new Function("E","g","v","S","n",vo);
const plus=(x,y)=>[x[0]*y[1]+y[0]*x[1],x[1]*y[1]],neg=x=>[-x[0],x[1]],sub=(x,y)=>plus(x,neg(y)),mul=(x,y)=>[x[0]*y[0],x[1]*y[1]],div=(x,y)=>mul(x,[y[1],y[0]]),pow=(x,n)=>[x[0]**BigInt(n),x[1]**BigInt(n)],ge=(x,y)=>x[0]*y[1]>=y[0]*x[1];
let seed=234871;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let n=0,maxE=0,t0=0,t1=0;
for(let i=0;i<120;i++){
 let g=1000+rnd(111),v=g+1+rnd(1112-g),e=(1+rnd(24))*2,E=[],Z=new Set();while(Z.size<e)Z.add(v+1+rnd(2499-v-1));
 E=[...Z].sort((a,b)=>a-b).map((p,j)=>[p,j%2?1:-1]);
 let tic=Date.now(),a=exact(E,g,v,10000);t0+=Date.now()-tic;tic=Date.now();let b=lin(E,g,v,10000);t1+=Date.now()-tic;
 let V=vf(E,g,v,10000,5);if(!V[0])continue;
 let P=[b[2],b[1]],A=[-b[3],b[1]],B=[b[4],b[1]],J=[a[0],a[1]],C=[a[3]-b[3],a[1]],D=[b[4]-a[4],a[1]];
 let clo=mul([4n,675n],div(pow(A,3),pow(V,2))),chi=mul(A,[(10000n-6n*BigInt(g))**2n,300000000n]);
 let dlo=mul([4n,675n],div(pow(B,3),pow(V,2))),dhi=mul(B,[4n*(5000n-4n*BigInt(g))**2n,300000000n]);
 if(!(A[0]>=0n&&B[0]>=0n&&ge(C,clo)&&ge(chi,C)&&ge(D,dlo)&&ge(dhi,D)&&a[2]===b[2]&&a[1]===b[1]))throw Error("component bounds "+JSON.stringify({i,g,v,e}));
 let J0=plus(sub(P,A),B),Jlo=sub(plus(J0,clo),dhi),Jhi=sub(plus(J0,chi),dlo);if(!(ge(Jhi,J)&&ge(J,Jlo)))throw Error("J bounds");
 n++;maxE=Math.max(maxE,e)
}
console.log(JSON.stringify({componentCases:n,maxE,exactMs:t0,linearMs:t1}));
const old=new Function("rows","BASE","END","WANT7","scoreCode","volumeCode","CUT",ch),neu=new Function("rows","BASE","END","WANT7","scoreCode","volumeCode","CUT",nt);
seed=73121;let rows=[];for(let i=0;i<32;i++){let e=8+2*rnd(21),ends=new Set();while(ends.size<e)ends.add(1113+rnd(1385));let a=[...ends].sort((a,b)=>a-b),mask=0n;for(let j=0;j<a.length;j+=2)for(let k=a[j];k<a[j+1];k++)mask|=1n<<BigInt(k-1000);let w=100000000000000000000n+BigInt(1000*rnd(1000));rows.push([mask.toString(16),i%2?"0":String(w),i%2?"0":String(w+10n),i%2?String(w):"0",i%2?String(w+10n):"0"])}
let tot={old:[0n,0n],volume:[0n,0n],linear:[0n,0n],exact:[0n,0n],count:0,improved:0};
for(let row of rows){let a=old([row],1000,1112,true,sc,vo,100),b=neu([row],1000,1112,true,lb,vo,6);
 let ord=z=>z.map(BigInt),base=ord(b.six),vv=ord(b.volumeOnlySix),newer=ord(b.newSix),ex=ord(a.newSix),abase=ord(a.six);
 if(abase[0]!==base[0]||abase[1]!==base[1]||!(base[0]<=vv[0]&&vv[0]<=newer[0]&&newer[0]<=newer[1]&&newer[1]<=vv[1]&&vv[1]<=base[1]))throw Error("intersection");
 let exactIntersection=[ex[0]>vv[0]?ex[0]:vv[0],ex[1]<vv[1]?ex[1]:vv[1]];
 if(!(newer[0]<=exactIntersection[0]&&exactIntersection[0]<=exactIntersection[1]&&exactIntersection[1]<=newer[1]))throw Error("exact chord not contained");
 for(let [i,key] of [[0,"old"],[1,"volume"],[2,"linear"],[3,"exact"]]){let z=[base,vv,newer,ex][i];tot[key][0]+=z[0];tot[key][1]+=z[1];}tot.count++;tot.improved+=b.tightenedOverVolume;
}
for(let k of ["old","volume","linear","exact"])tot[k]=tot[k].map(String);
console.log(JSON.stringify(tot));