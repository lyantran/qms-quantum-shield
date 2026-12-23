const test=require('node:test'),assert=require('node:assert');
const {isAddr,isHash,pad,fmtUnits,allowanceRisk,txVerdict,decodeMethod,shieldScore,CHAIN}=require('../app.js');
test('chain id',()=>assert.equal(CHAIN,19480));
test('address and hash validation',()=>{assert.ok(isAddr('0x59Ca63b6C1e0B42377edB27d93AA9c1a211f1cb1'));assert.ok(!isAddr('0x123'));assert.ok(isHash('0x'+'a'.repeat(64)))});
test('allowance calldata padding',()=>assert.equal(pad('0x59Ca63b6C1e0B42377edB27d93AA9c1a211f1cb1').length,64));
test('fmtUnits exact',()=>{assert.equal(fmtUnits(1500000n,6),'1.5');assert.equal(fmtUnits(10n**18n,18),'1')});
test('allowance risk levels',()=>{assert.equal(allowanceRisk(0n,100n).level,'SAFE');assert.equal(allowanceRisk(2n**256n-1n,100n).level,'CRITICAL');assert.equal(allowanceRisk(2000n,100n).level,'HIGH');assert.equal(allowanceRisk(50n,100n).level,'LOW')});
test('tx verdicts',()=>{assert.equal(txVerdict(null,null,'0x0',10).level,'NOT FOUND');assert.equal(txVerdict({nonce:'0x5',blockNumber:null},null,'0x2',10).level,'STUCK: NONCE GAP');assert.equal(txVerdict({nonce:'0x2',blockNumber:'0x8'},{status:'0x1'},'0x3',10).level,'CONFIRMED');assert.equal(txVerdict({nonce:'0x2',blockNumber:'0x8'},{status:'0x0'},'0x3',10).level,'REVERTED')});
test('method decode and score',()=>{assert.match(decodeMethod('0x095ea7b3'+'0'.repeat(64)),/approve/);assert.equal(decodeMethod('0x'),'native transfer');assert.equal(shieldScore([100,80,null]),90)});
