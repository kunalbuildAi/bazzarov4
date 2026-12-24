import assert from 'node:assert/strict';
import fs from 'node:fs';
const manifest = JSON.parse(fs.readFileSync('lib/data/cardThumbnailManifest.json'));
const html = fs.readFileSync('dist/shop/index.html','utf8');
for (const [src, photo] of Object.entries(manifest)) {
  const img = [...html.matchAll(/<img\b[^>]*>/g)].map(x=>x[0]).find(tag=>tag.includes('src="'+src+'"') && tag.toLowerCase().includes('srcset='));
  assert.ok(img, 'shop card missing responsive primary: '+src);
  assert.ok(img.includes(src+' '+photo.width+'w'));
  for (const v of photo.variants) {
    assert.ok(img.includes(v.src+' '+v.width+'w'));
    assert.equal(fs.statSync('dist'+v.src).size, v.bytes);
  }
}
assert.match(html, /sizes="\(max-width: 1023px\) 50vw,/);
console.log('All '+Object.keys(manifest).length+' shop primary photos retain correct responsive variants.');
