// Exact rational reprice of published inputs; BigInt, no dependencies.
const U=36153272973020999381425151n, T=35861882298212913773301605n; // 1e-24 M
const b=2448134430052124037268574289n, a=7168266620744283365391691385n; // 1e-30
const d=115n*10n**6n;
const gain=2n*b/d, rightG=(2n*a+d-1n)/d, next=U-gain, gap=next-T;
if (U-T!==291390674808085608123546n || gain!==42576250957428244126n ||
 rightG!==124665506447726667225n || next!==36153230396770041953181025n ||
 gap!==291348098557128179879420n) throw Error('receipt mismatch');
for (const [k,v] of Object.entries({gain,rightG,next,gap})) console.log(k,v.toString());