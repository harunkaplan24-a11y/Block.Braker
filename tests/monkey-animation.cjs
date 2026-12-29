// Run with node tests/monkey-animation.cjs. Deterministic animation-clock test.
const assert=require('node:assert/strict');
const fs=require('node:fs'), vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
new vm.Script(script); // syntax check of the complete game
const armCode=script.slice(script.indexOf('const monkeyArms='),script.indexOf('function triggerBananaEffect'));
let now=0,id=0;
const pending=new Map(),elements=new Map();
const ctx=vm.createContext({
  document:{getElementById(key){if(!elements.has(key))elements.set(key,{key,attrs:{},setAttribute(k,v){this.attrs[k]=v}});return elements.get(key)}},
  performance:{now:()=>now},
  requestAnimationFrame(cb){pending.set(++id,cb);return id},
  cancelAnimationFrame(key){pending.delete(key)}
});
vm.runInContext(armCode,ctx);
const run=s=>vm.runInContext(s,ctx);
function advance(ms){for(let i=0;i<ms;i+=10){now+=10;const cbs=[...pending.values()];pending.clear();cbs.forEach(cb=>cb(now))}}
const angles=()=>Array.from(run('[monkeyArms.left.angle,monkeyArms.right.angle]'));
assert.deepEqual(angles(),[0,0]);
assert.equal(run("triggerArmAnim('arms-throw').el.key"),'monkey-arm-right');
advance(100);assert.equal(angles()[0],0);assert.notEqual(angles()[1],0);
assert.equal(run("triggerArmAnim('arms-throw').el.key"),'monkey-arm-left');
advance(110);assert.notEqual(angles()[0],0);assert.notEqual(angles()[1],0);
advance(500);assert.deepEqual(angles(),[0,0]);assert.equal(pending.size,0);
run("triggerArmAnim('arms-celebrate',1800)");advance(300);
assert.ok(angles()[0]>80);assert.ok(angles()[1]>10);
advance(1600);assert.deepEqual(angles(),[0,0]);assert.equal(pending.size,0);
run("triggerArmAnim('arms-move')");advance(120);assert.notEqual(angles()[0],0);assert.notEqual(angles()[1],0);
run("triggerArmAnim('arms-throw')");advance(600);assert.deepEqual(angles(),[0,0]);
assert.equal((html.match(/id="orangutan-svg"/g)||[]).length,1);
assert.ok(!html.includes('animation:monkeyThrow'));
assert.match(html,/href="assets\/monkey-from-user-reference.webp"/);
assert.ok(fs.statSync('assets/monkey-from-user-reference.webp').size>10000);
console.log('PASS: independent arms, alternating throws, celebration, motion, interruption, rest pose, source image, full JavaScript syntax.');
