// Native launcher resources: the exact reference crop, not a drawn substitute.
const fs=require('node:fs/promises');
const path=require('node:path');
const sharp=require('sharp');
const source=path.resolve('assets/launcher-reference.png');
const root=path.resolve(process.argv[2]||'android/app/src/main/res');
const densities={ldpi:.75,mdpi:1,hdpi:1.5,xhdpi:2,xxhdpi:3,xxxhdpi:4};
const xml='<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n  <background android:drawable="@color/bb_launcher_bg" />\n  <foreground android:drawable="@mipmap/bb_launcher_art" />\n</adaptive-icon>\n';
(async()=>{
 for(const [density,scale] of Object.entries(densities)){
  const dir=path.join(root,'mipmap-'+density);
  await fs.mkdir(dir,{recursive:true});
  const size=Math.round(48*scale);
  await sharp(source).resize(size,size).png().toFile(path.join(dir,'ic_launcher.png'));
  const circle=Buffer.from(`<svg width="${size}" height="${size}"><circle cx="${size/2}" cy="${size/2}" r="${size/2}" fill="white"/></svg>`);
  await sharp(source).resize(size,size).ensureAlpha().composite([{input:circle,blend:'dest-in'}]).png().toFile(path.join(dir,'ic_launcher_round.png'));
  // Adaptive artwork uses the 66dp safe area inside the 108dp canvas.
  // Copy the original artwork's border outward, rather than clipping its monkey.
  const full=Math.round(108*scale),inner=Math.round(66*scale);
  const margin=Math.floor((full-inner)/2),other=full-inner-margin;
  const resized=await sharp(source).resize(inner,inner).png().toBuffer();
  await sharp(resized).extend({top:margin,bottom:other,left:margin,right:other,extendWith:'copy'}).png().toFile(path.join(dir,'bb_launcher_art.png'));
 }
 const adaptive=path.join(root,'mipmap-anydpi-v26');
 await fs.mkdir(adaptive,{recursive:true});
 await fs.writeFile(path.join(adaptive,'ic_launcher.xml'),xml);
 await fs.writeFile(path.join(adaptive,'ic_launcher_round.xml'),xml);
 const values=path.join(root,'values');
 await fs.mkdir(values,{recursive:true});
 await fs.writeFile(path.join(values,'bb_launcher.xml'),'<?xml version="1.0" encoding="utf-8"?>\n<resources><color name="bb_launcher_bg">#9BDAD4</color></resources>\n');
 console.log('Generated original-art legacy, round and adaptive Android icons.');
})().catch(e=>{console.error(e);process.exitCode=1});
