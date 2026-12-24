import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
const registry = JSON.parse(fs.readFileSync('lib/data/releasedProductPhotos.json'));
const manifest = JSON.parse(fs.readFileSync('lib/data/cardThumbnailManifest.json'));
const sha = path => createHash('sha256').update(fs.readFileSync(path)).digest('hex');
test('every released product primary has its own verified, smaller image variants', () => {
  assert.deepEqual(Object.keys(manifest).sort(), Object.values(registry).map(p => p.primary).sort());
  assert.equal(Object.keys(manifest).length, Object.keys(registry).length);
  let originals = 0, smaller = 0;
  for (const [src, photo] of Object.entries(manifest)) {
    const source = 'public' + src;
    assert.equal(sha(source), photo.sourceSha256, src);
    assert.equal(fs.statSync(source).size, photo.sourceBytes);
    assert.equal(photo.variants.length, 2, src);
    assert.deepEqual(photo.variants.map(t => t.width), [480, 768]);
    for (const v of photo.variants) {
      assert.ok(v.src.startsWith('/images/card-thumbnails/'));
      assert.equal(v.height, Math.round(photo.height * v.width / photo.width));
      assert.equal(sha('public' + v.src), v.sha256);
      assert.equal(fs.statSync('public' + v.src).size, v.bytes);
      assert.ok(v.bytes < photo.sourceBytes);
    }
    originals += photo.sourceBytes;
    smaller += photo.variants[0].bytes;
  }
  assert.ok(smaller < originals * .35, '480px aggregate must save at least 65%');
});
