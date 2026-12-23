"use strict";
const E=1000n,Q=E**5n;
const F=x=>30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;
const S=x=>[x,E-x], sort=x=>[...x].sort((a,b)=>a<b?-1:a>b?1:0);
const a=[211n,241n,253n,295n],b=a.map(x=>E/2n-x),xyz=[280n,330n,390n];
const types=[[E],xyz,...xyz.map(S),a,sort(b),...a.map(S),...b.map(S)].map(sort);
const key=x=>x.join(',');
if(new Set(types.map(key)).size!==15)throw Error('type supports not disjoint');
for(const t of types){if(t.reduce((s,x)=>s+x,0n)!==E || t.some(x=>x<=200n))throw Error("actual angle scope");}
const d=[2n,1n,-1n,-1n,-1n,...Array(10).fill(0n)];
const e=[...Array(5).fill(0n),1n,-1n,...Array(4).fill(-1n),...Array(4).fill(1n)];
const sum=x=>x.reduce((a,b)=>a+b,0n),abs=x=>x<0n?-x:x,dot=(x,y)=>sum(x.map((v,i)=>v*y[i]));
const P=types.map(x=>x.length===1?1n:0n);
function V(t){const v=Array(500).fill(0n);for(let m=0;m<1<<t.length;m++){let x=0n,sg=1n;for(let i=0;i<t.length;i++)if((m>>i)&1){x+=t[i];sg=-sg;}if(x<500n)v[Number(x)]+=sg;}return v;}
function D(t){const v=Array(500).fill(0n);for(const x of t)if(x<500n)v[Number(x)]++;return v;}
const v=types.map(V),w=types.map(D);
const test=(rows,c)=>{for(let j=0;j<500;j++)if(dot(rows.map(x=>x[j]),c)!==0n)throw Error('null profile');};
test(v,d);test(v,e);test(w,d);test(w,e);
for(let j=1;j<=4;j++)if(dot(types.map(x=>x.length===j?1n:0n),e)!==0n)throw Error('rank null');
if(sum(d)||sum(e)||dot(P,d)!==2n||dot(P,e)!==0n||sum(d.map(abs))!==6n||sum(e.map(abs))!==10n)throw Error('marginal null');
function H(t){
 if(t.some(x=>x<158n))return 0n;
 if(t.length===2)return F(t[0]);
 if(t.length===3){const [x,y,z]=t;const w=E*E-2n*(x*x+y*y+z*z);return w<0n?0n:60n*x*y*z*w;}
 return 0n;
}
const h=types.map(H), k=dot(e,h);
if(k!==631127531520n||dot(d,h)!==-2n*Q)throw Error('native H values');
function matrix(c,r){return c.map((x,i)=>r.map((y,j)=>x*y+r[i]*c[j]));}
function contract(z,g,h){return sum(z.map((r,i)=>g[i]*dot(r,h)));}
function pair(c,DEN,expectHdiff){
 const z=matrix(c,e),p=z.map(r=>r.map(x=>abs(x)+x)),q=z.map(r=>r.map(x=>abs(x)-x));
 if(sum(sumrows(p))!==DEN||sum(sumrows(q))!==DEN||z[0][0]!==0n||p[0][0]!==0n||q[0][0]!==0n)throw Error('mass or G');
 if(sumrows(z).some(x=>x!==0n)||sumrows(p).some((x,i)=>x!==sumrows(q)[i]))throw Error('row marginals');
 const HP=contract(p,P,h),HM=contract(q,P,h);
 if(HP-HM!==expectHdiff)throw Error('prime-H difference');
 return [p,q,HP,HM];
}
function sumrows(a){return a.map(sum);}
const [p,q,A,B]=pair(d,120n,4n*k);
if(sumrows(p)[0]!==20n||A!==11643723224983040n||B!==11641198714856960n)throw Error("probability example");
const ds=d.map((x,i)=>k*x+2n*Q*e[i]),den=120n*k+400n*Q;
const [ps,qs,C,D0]=pair(ds,den,4n*k*k);
if(contract(ps,h,h)!==contract(qs,h,h))throw Error('H-H optional');
console.log(JSON.stringify({scoreNumerator:k.toString(),scoreDenominator:Q.toString(),primeMarginal:["20","120"],P_H_plus:[A.toString(),(120n*Q).toString()],P_H_minus:[B.toString(),(120n*Q).toString()],P_H_difference:[(A-B).toString(),(120n*Q).toString()],optionalDifference:[(C-D0).toString(),(den*Q).toString()]}));
