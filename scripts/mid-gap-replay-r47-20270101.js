// Standalone invocation: new Function('maskCode','projectCode','priceCode',text)(maskCode,projectCode,priceCode)
const m=new Function(maskCode)();
if(JSON.stringify(m.counts)!=='{"three":882889,"five":695531,"sevenA":184495,"sevenB":40070,"even2":209,"even4":64173,"even6":1316,"nineA":45925,"nineB":3521}'||JSON.stringify(m.hcounts)!=='{"three":119526,"five":249577,"sevenA":12480,"even4":18115,"even6":1025,"nineA":647}'||m.masks.length!==26761||Object.keys(m.skipped).length)throw Error('mask receipt');
const p=new Function('rows','H',projectCode)(m.masks,5);
if(p.sumL!==-4740078676387537866301353723n||p.sumU!==-4740078676387537854887024665n||p.checkBL!==-864951881391508902864774095745n||p.checkBU!==-864951881391508900831836409067n||p.gapCount!==51473||p.nn1!==4800||p.nn2!==165908)throw Error('projection receipt');
const r=new Function('P',priceCode)(p);
if(r.net.join('/')!=='148641060597800366450/168787052398185384804'||r.S1.join('/')!=='-529587736568373031494/-510881048492610730786'||r.S2.join('/')!=='-77835267311558093074/-76395963586935374680')throw Error('price receipt');
return r;