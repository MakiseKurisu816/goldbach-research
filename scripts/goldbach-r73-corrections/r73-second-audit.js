const fs=require('fs');
function read(p){const src=fs.readFileSync(p,'utf8'),start=src.indexOf('const cap='),end=src.indexOf('\nlet r;'); return new Function(src.slice(start,end)+'\nreturn {score,vol};')();}
let ex=read('goldbach-r59-rank6-correction-selected-offset-worker.js'),old=read('goldbach-r61-rank6-linear-moment-chord-worker.js'),nu=read('goldbach-r73-rank6-second-moment-chord-worker.js');
let Q=new Function('E','g','v','S','volume',nu.score), X=new Function('E','g','v','S',ex.score), L=new Function('E','g','v','S','volume',old.score), vol=new Function('E','g','v','S','n',nu.vol);
let seed=9751,rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
let cases=0,improved=0;
const cmp=(a,b,c,d)=>a*d-c*b;
for(let i=0;i<28;i++){let g=1000+rnd(111),v=g+1+rnd(1112-g),e=2*(2+rnd(8)),Z=new Set();while(Z.size<e)Z.add(v+1+rnd(2499-v-1));let E=[...Z].sort((a,b)=>a-b).map((p,j)=>[p,j%2?1:-1]);let a=Q(E,g,v,10000,vol),b=X(E,g,v,10000),c=L(E,g,v,10000,vol);if(cmp(a[0],a[1],b[0],b[1])>0||cmp(b[0],b[1],a[2],a[3])>0||cmp(a[0],a[1],c[0],c[1])<0||cmp(a[2],a[3],c[2],c[3])>0)throw Error('Containment '+i+' '+[g,v,e]);cases++;if(cmp(a[0],a[1],c[0],c[1])>0||cmp(a[2],a[3],c[2],c[3])<0)improved++;}
console.log(JSON.stringify({cases,improved}));
