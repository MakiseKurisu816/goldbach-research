"use strict";
const E=1000000n, xmax=599600n, ymax=E-xmax, eps=100n, ext=521600n;
const out={productWallTicks:String(23n*ext),xmax:String(xmax),ymax:String(ymax),e0After:String((10n*xmax+5n*ymax-8n*E)/2n+2n*eps),e1After:String((11998000n-12n*E)/4n+eps),e2AfterTimes4:String(11998000n-12n*E+eps),symmetricOldFirst:String(2n*ext-E-(2n*ext-E+eps)),skewWallTicks:String(14n*560000n+9n*461800n)};
if(JSON.stringify(out)!==JSON.stringify({productWallTicks:"11996800",xmax:"599600",ymax:"400400",e0After:"-800",e1After:"-400",e2AfterTimes4:"-1900",symmetricOldFirst:"-100",skewWallTicks:"11996200"}))throw Error(JSON.stringify(out));
console.log(out);
