const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const path=require('node:path');
const sharp=require('sharp');
const apk=process.argv[2],aapt=process.argv[3];
const res=path.resolve('android/app/src/main/res');
async function rgb(input){return sharp(input).flatten({background:'#9bdad4'}).removeAlpha().raw().toBuffer({resolveWithObject:true})}
(async()=>{
 // Compare the decoded pixels of both normal and round legacy launcher PNGs
 // and the unique adaptive artwork that should be referenced on Android 8+.
 for(const name of ['ic_launcher.png','ic_launcher_round.png','bb_launcher_art.png']){
  const inside=execFileSync('unzip',['-p',apk,'res/mipmap-xxxhdpi-v4/'+name]);
  const actual=await rgb(inside),expected=await rgb(path.join(res,'mipmap-xxxhdpi',name));
  assert.equal(actual.info.width,expected.info.width);
  assert.equal(actual.info.height,expected.info.height);
  // AAPT may round premultiplied RGB at transparent antialiased edges.
  let max=0;for(let i=0;i<actual.data.length;i++)max=Math.max(max,Math.abs(actual.data[i]-expected.data[i]));
  assert.ok(max<=2,name+' differs from expected pixels: '+max);
  console.log('PASS APK launcher pixels:',name,actual.info.width+'x'+actual.info.height);
 }
 const resources=execFileSync(aapt,['dump','resources',apk],{encoding:'utf8',maxBuffer:32*1024*1024});
 const match=resources.match(/resource\s+(0x[0-9a-f]+)\s+[^\n]*mipmap\/bb_launcher_art\b/i);
 assert.ok(match,'Missing unique adaptive launcher resource ID');
 for(const name of ['ic_launcher.xml','ic_launcher_round.xml']){
  const xml=execFileSync(aapt,['dump','xmltree','--file','res/mipmap-anydpi-v26/'+name,apk],{encoding:'utf8'});
  assert.ok(xml.includes(match[1]),name+' does not reference original-art foreground');
  console.log('PASS adaptive icon resource:',name,match[1]);
 }
 const manifest=execFileSync(aapt,['dump','xmltree','--file','AndroidManifest.xml',apk],{encoding:'utf8'});
 for(const [attribute,name] of [['icon','ic_launcher'],['roundIcon','ic_launcher_round']]){
  const r=resources.match(new RegExp('resource\\s+(0x[0-9a-f]+)\\s+[^\\n]*mipmap/'+name+'\\b','i'));
  assert.ok(r, 'Missing Android launcher resource '+name);
  const line=manifest.split('\n').find(l=>l.includes('android:'+attribute+'('));
  assert.ok(line&&line.includes(r[1]),'Manifest uses the wrong '+attribute);
 }
 console.log('PASS AndroidManifest uses the new normal and round icons.');
})().catch(e=>{console.error(e);process.exitCode=1});
