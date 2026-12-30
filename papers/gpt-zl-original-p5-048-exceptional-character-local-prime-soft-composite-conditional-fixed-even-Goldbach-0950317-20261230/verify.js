'use strict';
const Q=10n**30n;
const ph=2617791733950945939323028099311n, ih3=493280038683252490681522850028n;
const up=(n,d)=>(n+d-1n)/d;
const p3=up(3391366285n*ih3,10n**9n), gold=(ph-p3)*1000000n/994298n;
const classical=up(20000n*ih3,4998n), goldClassical=(ph-classical)*1000000n/994298n;
if(!(480n<510n&&510n<528n&&1000n/4n===250n))throw Error('sieve power and band checks');
if(p3!==1672893292253878291039593266043n||gold!==950317150086862940771715153070n||classical!==1973909718620458145984485194190n||goldClassical!==647574485044209878063259611425n)throw Error('directed receipt');
console.log(JSON.stringify({scale:Q.toString(),p3:p3.toString(),gold:gold.toString(),classical:classical.toString(),goldClassical:goldClassical.toString()}));