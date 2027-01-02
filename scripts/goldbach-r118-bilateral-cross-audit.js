// R118 exact Bonferroni, principal product and exponent-budget audit.
function choose(n,k){if(k<0||k>n)return 0n;let v=1n;for(let j=1n;j<=BigInt(k);j++)v=v*BigInt(n+1-Number(j))/j;return v;}
function H(r,k,J){let s=0n;for(let j=k;j<=Math.min(J,r);j++)s+=((j-k)%2?-1n:1n)*choose(j-1,k-1)*choose(r,j);return s;}
let cases=0,bad=0,diffbad=0;
for(let r=0;r<=60;r++)for(let k=1;k<=12;k++)for(let J=k;J<=65;J++){let a=H(r,k,J),b=H(r,k,J+1),v=r>=k?1n:0n;let lo=(J-k)%2?a:b,hi=(J-k)%2?b:a;if(lo>v||hi<v||hi<0n)bad++;if(hi-lo!==choose(J,k-1)*choose(r,J+1))diffbad++;cases++;}
function gcd(a,b){if(a<0n)a=-a;while(b){[a,b]=[b,a%b]}return a;}
function R(a,b){let g=gcd(a,b);return[a/g,b/g];}
function mul(x,y){return R(x[0]*y[0],x[1]*y[1]);}
function add(x,y){return R(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);}
function sub(x,y){return add(x,[-y[0],y[1]]);}
function div(x,y){return R(x[0]*y[1],x[1]*y[0]);}
let z=[3n,7n],z2=mul(z,z),s=[0n,1n],t=z;for(let j=0;j<20;j++){s=add(s,mul(t,[2n,BigInt(2*j+1)]));t=mul(t,z2);}
let lnUpper=add(s,div(mul(t,[2n,41n]),sub([1n,1n],z2))),aUpper=R(164n,314n),total=add(aUpper,mul([1n,2n],lnUpper));
let powerCheck=total[0]*1000n<982n*total[1];
let ps=[2n,3n,5n,7n,11n,13n],products=0,pbad=0;for(let mask=0;mask<1<<(ps.length-1);mask++){let lhs=[1n,1n],rhs=[2n,1n];for(let i=0;i<ps.length;i++){let p=ps[i],target=i===0||((mask>>(i-1))&1);if(target)lhs=mul(lhs,[p-1n,p]);else lhs=mul(lhs,[p-2n,p]);rhs=mul(rhs,mul([p-1n,p],[p-1n,p]));if(i>0){rhs=mul(rhs,[p*(p-2n),(p-1n)**2n]);if(target)rhs=mul(rhs,[p-1n,p-2n]);}}if(lhs[0]!==rhs[0]||lhs[1]!==rhs[1])pbad++;products++;}
let cap=490000+2500+2500;
if(cases!==43554||bad||diffbad||products!==32||pbad||!powerCheck||cap>=500000)throw Error("audit mismatch");
console.log(JSON.stringify({cases,bad,diffbad,products,pbad,powerCheck,cap}));