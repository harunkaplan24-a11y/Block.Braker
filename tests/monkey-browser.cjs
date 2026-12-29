const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const { chromium }=require('playwright-core');
const server=http.createServer((req,res)=>{
  const name=new URL(req.url,'http://localhost').pathname;
  const file=path.resolve('.'+(name==='/'?'/index.html':name));
  if(!file.startsWith(process.cwd()+path.sep)||!fs.existsSync(file)){res.writeHead(404);return res.end()}
  const mime={'.html':'text/html; charset=utf-8','.webp':'image/webp','.svg':'image/svg+xml','.js':'text/javascript','.webmanifest':'application/manifest+json'};
  res.setHeader('Content-Type',mime[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).pipe(res);
});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox']});
 try{
  for(const [width,height] of [[390,844],[360,640],[412,915]]){
   const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,isMobile:true,hasTouch:true});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+': '+r.url())});
   await page.addInitScript(()=>{localStorage.setItem('bb_music','false');localStorage.setItem('bb_sfx','false')});
   await page.goto('http://127.0.0.1:'+server.address().port);
   await page.locator('.btn-easy').click();
   await page.waitForTimeout(2100);
   const rects=await page.evaluate(async()=>{
    const img=new Image();img.src=document.querySelector('#monkey-texture').getAttribute('href');await img.decode();
    const r=id=>document.getElementById(id).getBoundingClientRect().toJSON();
    return {image:[img.naturalWidth,img.naturalHeight],stage:r('orangutan-stage'),monkey:r('orangutan-svg'),board:r('grid'),panel:document.querySelector('.bottom-panel').getBoundingClientRect().toJSON()};
   });
   assert.deepEqual(rects.image,[280,230]);assert.equal(await page.locator('#grid .cell').count(),100);
   assert.ok(rects.monkey.bottom<=rects.board.top+1,'monkey overlaps game board');
   assert.ok(rects.monkey.top>=rects.stage.top-1,'monkey clipped at top');
   assert.ok(rects.panel.bottom<=height+2,'panel off screen: '+JSON.stringify(rects));
   await page.screenshot({path:'monkey-idle-'+width+'.png'});
   await page.evaluate(()=>triggerArmAnim('arms-throw'));await page.waitForTimeout(100);
   let angles=await page.evaluate(()=>[monkeyArms.left.angle,monkeyArms.right.angle]);
   assert.equal(angles[0],0);assert.notEqual(angles[1],0);
   await page.evaluate(()=>triggerArmAnim('arms-throw'));await page.waitForTimeout(100);
   angles=await page.evaluate(()=>[monkeyArms.left.angle,monkeyArms.right.angle]);assert.notEqual(angles[0],0);
   await page.waitForTimeout(450);
   await page.evaluate(()=>triggerArmAnim('arms-celebrate',1800));await page.waitForTimeout(300);
   await page.screenshot({path:'monkey-celebration-'+width+'.png'});
   await page.waitForTimeout(1600);
   assert.deepEqual(await page.evaluate(()=>[monkeyArms.left.angle,monkeyArms.right.angle]),[0,0]);
   assert.deepEqual(errors,[]);console.log('PASS browser '+width+'x'+height); await page.close();
  }
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
